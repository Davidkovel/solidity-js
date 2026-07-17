import { useState } from "react";
import { parseEther } from "ethers";
import { useWeb3 } from "../Web3Context";

const STEPS = ["Просмотр", "Заказ", "Оплата"];

export default function ProductDetail({ product, sold, onBack, onPurchased }) {
  const { account, connect, getContract } = useWeb3();
  const [stepIndex, setStepIndex] = useState(product && sold ? 2 : 0);
  const [paying, setPaying] = useState(false);
  const [txHash, setTxHash] = useState(null);
  const [error, setError] = useState(null);
  const [done, setDone] = useState(sold);

  const handleOrder = () => {
    setError(null);
    setStepIndex(1);
  };

  const handlePay = async () => {
    setError(null);

    if (!account) {
      await connect();
      return;
    }

    setPaying(true);
    setStepIndex(2);
    try {
      const contract = await getContract();

      const tx = await contract.buyItem(product.onChainId, {
        value: parseEther(product.priceEth),
      });
      setTxHash(tx.hash);

      await tx.wait();

      setDone(true);
      onPurchased?.(product.onChainId);
    } catch (e) {
      const msg = e?.shortMessage || e?.reason || e?.message || "Транзакция отклонена";
      setError(msg);
      setStepIndex(1);
    } finally {
      setPaying(false);
    }
  };

  return (
    <div>
      <button className="back-link" onClick={onBack}>
        ← Назад в каталог
      </button>

      <div className="detail">
        <img className="detail-img" src={product.image} alt={product.title} />

        <div>
          <span className="card-category">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="detail-blurb">{product.blurb}</p>

          <div className="detail-price-row">
            <span className="detail-price">{product.priceEth} ETH</span>
            <span className="detail-price-usd">лот #{product.onChainId} · Marketplace.sol</span>
          </div>

          <div className="step-list">
            {STEPS.map((_, i) => (
              <div key={i} className={`step ${i <= stepIndex ? "done" : ""}`} />
            ))}
          </div>

          {done ? (
            <div className="order-box">
              <div className="order-row">
                <span>Статус</span>
                <b style={{ color: "var(--success)" }}>Куплено ✓</b>
              </div>
              {txHash && (
                <div className="tx-log">
                  <div className="ok">tx подтверждена</div>
                  <div>{txHash}</div>
                </div>
              )}
            </div>
          ) : stepIndex === 0 ? (
            <button className="btn btn-primary" onClick={handleOrder}>
              Оформить заказ
            </button>
          ) : (
            <div className="order-box">
              <div className="order-row">
                <span>Товар</span>
                <b>{product.title}</b>
              </div>
              <div className="order-row">
                <span>Сумма к оплате</span>
                <b>{product.priceEth} ETH</b>
              </div>
              <div className="order-row">
                <span>Получатель</span>
                <b>адрес продавца в контракте</b>
              </div>
              <div className="order-row">
                <span>Способ оплаты</span>
                <b>MetaMask → buyItem()</b>
              </div>

              <div className="order-actions">
                <button className="btn btn-amber" onClick={handlePay} disabled={paying}>
                  {paying
                    ? "Ждём подтверждения в MetaMask…"
                    : account
                    ? "Оплатить через MetaMask"
                    : "Подключить кошелёк и оплатить"}
                </button>
              </div>

              {error && (
                <div className="tx-log">
                  <span className="err">{error}</span>
                </div>
              )}
              {txHash && !done && (
                <div className="tx-log">
                  <div>tx отправлена, ждём подтверждения…</div>
                  <div>{txHash}</div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
