import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { BrowserProvider, Contract, formatEther } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "./contractConfig";

const Web3Ctx = createContext(null);

export function Web3Provider({ children }) {
  const [account, setAccount] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [balance, setBalance] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | connecting | error
  const [error, setError] = useState(null);

  const hasMetaMask = typeof window !== "undefined" && Boolean(window.ethereum);

  // provider пересоздаём при смене аккаунта ИЛИ сети.
  // Важно: BrowserProvider по умолчанию кэширует network при первом запросе
  // и бросает ошибку "network changed: X => Y", если сеть в MetaMask
  // поменялась, а сам provider остался старым (например, ты переключился
  // с Mainnet на локальный Ganache 1337 уже после того, как provider был
  // создан). Передаём "any" вторым аргументом — это явно разрешает
  // ethers переживать смену сети вместо того, чтобы падать с ошибкой.
  const provider = useMemo(() => {
    if (!hasMetaMask) return null;
    return new BrowserProvider(window.ethereum, "any");
  }, [hasMetaMask, chainId]);

  const getContract = useCallback(async () => {
    if (!provider) throw new Error("MetaMask не найден");
    const signer = await provider.getSigner();
    return new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  }, [provider]);

  const refreshBalance = useCallback(
    async (addr) => {
      if (!provider || !addr) return;
      const raw = await provider.getBalance(addr);
      setBalance(formatEther(raw));
    },
    [provider]
  );

  const connect = useCallback(async () => {
    if (!hasMetaMask) {
      setError("MetaMask не установлен в этом браузере.");
      setStatus("error");
      return;
    }
    try {
      setStatus("connecting");
      setError(null);
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      const network = await window.ethereum.request({ method: "eth_chainId" });
      setAccount(accounts[0]);
      setChainId(network);
      await refreshBalance(accounts[0]);
      setStatus("idle");
    } catch (e) {
      setError(e?.message ?? "Не удалось подключить кошелёк");
      setStatus("error");
    }
  }, [hasMetaMask, refreshBalance]);

  const disconnect = useCallback(() => {
    setAccount(null);
    setBalance(null);
  }, []);

  // Подписка на смену аккаунта/сети в самом MetaMask, чтобы UI не рассинхронился
  useEffect(() => {
    if (!hasMetaMask) return;
    const onAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        disconnect();
      } else {
        setAccount(accounts[0]);
        refreshBalance(accounts[0]);
      }
    };
    const onChainChanged = (id) => setChainId(id);

    window.ethereum.on("accountsChanged", onAccountsChanged);
    window.ethereum.on("chainChanged", onChainChanged);
    return () => {
      window.ethereum.removeListener("accountsChanged", onAccountsChanged);
      window.ethereum.removeListener("chainChanged", onChainChanged);
    };
  }, [hasMetaMask, disconnect, refreshBalance]);

  const value = {
    hasMetaMask,
    account,
    chainId,
    balance,
    status,
    error,
    connect,
    disconnect,
    getContract,
    refreshBalance,
  };

  return <Web3Ctx.Provider value={value}>{children}</Web3Ctx.Provider>;
}

export function useWeb3() {
  const ctx = useContext(Web3Ctx);
  if (!ctx) throw new Error("useWeb3 должен использоваться внутри Web3Provider");
  return ctx;
}
