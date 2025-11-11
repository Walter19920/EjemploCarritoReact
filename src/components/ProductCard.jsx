export default function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <img src={product.img} alt={product.name} />
      <h3>{product.name}</h3>
      <p>S/ {product.price}</p>
      <button onClick={() => addToCart(product)}>Agregar</button>
    </div>
  );
}