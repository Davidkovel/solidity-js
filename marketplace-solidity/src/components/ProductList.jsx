import ProductCard from "./ProductCard";

export default function ProductList({ products, soldMap, onOpen }) {
  return (
    <>
      <section className="hero">
        <div className="eyebrow">on-chain checkout · Sepolia testnet</div>
        <h1>Каждая покупка — это транзакция, а не запись в чужой базе.</h1>
        <p>
          Оплата проходит напрямую продавцу через смарт-контракт Marketplace.sol.
          Никакого посредника, который держит деньги — только твой кошелёк и код.
        </p>
      </section>

      <div className="grid">
        {products.map((p) => (
          <ProductCard
            key={p.onChainId}
            product={p}
            sold={Boolean(soldMap[p.onChainId])}
            onOpen={() => onOpen(p)}
          />
        ))}
      </div>
    </>
  );
}
