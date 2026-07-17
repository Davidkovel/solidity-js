import { useWeb3 } from "../Web3Context";

function short(addr) {
  return addr ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : "";
}

export default function ConnectButton() {
  const { account, balance, status, connect, hasMetaMask } = useWeb3();

  if (!hasMetaMask) {
    return (
      <a
        className="btn btn-ghost"
        href="https://metamask.io/download/"
        target="_blank"
        rel="noreferrer"
      >
        Установить MetaMask
      </a>
    );
  }

  if (account) {
    return (
      <div className="wallet-chip">
        <span className="wallet-dot" />
        {short(account)}
        {balance !== null && (
          <span style={{ color: "var(--text-muted)" }}>
            · {Number(balance).toFixed(3)} ETH
          </span>
        )}
      </div>
    );
  }

  return (
    <button className="btn btn-primary" onClick={connect} disabled={status === "connecting"}>
      {status === "connecting" ? "Подключение…" : "Подключить кошелёк"}
    </button>
  );
}
