function fakeHash(id) {
  const seed = id * 2654435761;
  let h = (seed >>> 0).toString(16).padStart(8, "0");
  while (h.length < 24) h += ((seed * h.length) >>> 0).toString(16);
  return h.slice(0, 24);
}

export default function ProductCard({ product, sold, onOpen }) {
  const hash = fakeHash(product.onChainId);

  return (
    <div className="card" onClick={onOpen}>
      <img className="card-img" src={product.image} alt={product.title} loading="lazy" />
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h3 className="card-title">{product.title}</h3>
        <div className="hash-strip">
          {hash.split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
        <div className="card-footer">
          <span className="price">{product.priceEth} ETH</span>
          <span className={`status-pill ${sold ? "sold" : "available"}`}>
            {sold ? "продано" : "в наличии"}
          </span>
        </div>
      </div>
    </div>
  );
}
