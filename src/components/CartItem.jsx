export default function CartItem({ item, increase, decrease, removeFromCart }) {
  return (
    <div className="cart-item">
      <div className="info">
        <strong>{item.name}</strong>
        <span>S/ {item.price}</span>
      </div>

      <div className="qty-controls">
        <button onClick={() => decrease(item.id)}>-</button>
        <span>{item.qty}</span>
        <button onClick={() => increase(item.id)}>+</button>
      </div>

      <button className="remove" onClick={() => removeFromCart(item.id)}>X</button>
    </div>
  );
}