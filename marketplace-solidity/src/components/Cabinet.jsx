import { useEffect, useState } from "react";
import { useWeb3 } from "../Web3Context";
import { PRODUCTS } from "../data/products";

function findProduct(id) {
  return PRODUCTS.find((p) => p.onChainId === Number(id));
}

export default function Cabinet() {
  const { account, connect, getContract } = useWeb3();
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);

  const load = async () => {
    if (!account) return;
    setLoading(true);
    setLoadError(null);
    try {
      const contract = await getContract();
      const myPurchases = await contract.getMyPurchases();
      setPurchases(myPurchases.map((id) => Number(id)));
    } catch (e) {
      setLoadError(
        "Не удалось прочитать данные с контракта."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account]);

  if (!account) {
    return (
      <div className="empty-state">
        <p style={{ marginBottom: 14 }}>Личный кабинет привязан к адресу кошелька.</p>
        <button className="btn btn-primary" onClick={connect}>
          Подключить кошелёк
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="cabinet-head">
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 28 }}>Личный кабинет</h1>
        <span className="wallet-chip">{account}</span>
      </div>

      <h2 className="section-title">Мои покупки</h2>
      {loading ? (
        <div className="empty-state">Загрузка с контракта…</div>
      ) : loadError ? (
        <div className="empty-state">{loadError}</div>
      ) : purchases.length === 0 ? (
        <div className="empty-state">
          Пока пусто
        </div>
      ) : (
        <div className="grid">
          {purchases.map((id) => {
            const p = findProduct(id);
            return (
              <div className="card" key={id} style={{ cursor: "default" }}>
                {p && <img className="card-img" src={p.image} alt={p.title} />}
                <div className="card-body">
                  <span className="card-category">лот #{id}</span>
                  <h3 className="card-title">{p ? p.title : `Item #${id}`}</h3>
                  <span className="status-pill sold">куплено</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
