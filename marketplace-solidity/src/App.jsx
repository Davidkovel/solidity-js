import { useState } from "react";
import { Web3Provider, useWeb3 } from "./Web3Context";
import ConnectButton from "./components/ConnectButton";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import Cabinet from "./components/Cabinet";
import { PRODUCTS } from "./data/products";
import "./App.css";

function Shell() {
  const [view, setView] = useState("catalog"); // catalog | product | cabinet
  const [activeProduct, setActiveProduct] = useState(null);
  const [soldMap, setSoldMap] = useState({});
  const { hasMetaMask } = useWeb3();

  const openProduct = (p) => {
    setActiveProduct(p);
    setView("product");
  };

  const markPurchased = (onChainId) => {
    setSoldMap((m) => ({ ...m, [onChainId]: true }));
  };

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => setView("catalog")}>
          <span className="brand-mark" />
          XGENIOUS
        </button>

        <nav className="nav">
          <button
            className={`nav-btn ${view === "catalog" ? "active" : ""}`}
            onClick={() => setView("catalog")}
          >
            Каталог
          </button>
          <button
            className={`nav-btn ${view === "cabinet" ? "active" : ""}`}
            onClick={() => setView("cabinet")}
          >
            Личный кабинет
          </button>
        </nav>

        <div className="wallet-area">
          <ConnectButton />
        </div>
      </header>

      <main>
        {!hasMetaMask && (
          <div className="notice warn">
            MetaMask не обнаружен — установи расширение, чтобы оформлять покупки.
          </div>
        )}

        {view === "catalog" && (
          <ProductList products={PRODUCTS} soldMap={soldMap} onOpen={openProduct} />
        )}

        {view === "product" && activeProduct && (
          <ProductDetail
            product={activeProduct}
            sold={Boolean(soldMap[activeProduct.onChainId])}
            onBack={() => setView("catalog")}
            onPurchased={markPurchased}
          />
        )}

        {view === "cabinet" && <Cabinet />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Web3Provider>
      <Shell />
    </Web3Provider>
  );
}
