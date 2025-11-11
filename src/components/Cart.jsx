import CartItem from "./CartItem";

export default function Cart({ cart, increase, decrease, removeFromCart, buy, cancel }) {
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="cart">
      <h2>🛍 Carrito</h2>

      {cart.length === 0 && <p className="empty">Tu carrito está vacío</p>}

      {cart.map(item => (
        <CartItem 
          key={item.id} 
          item={item} 
          increase={increase} 
          decrease={decrease} 
          removeFromCart={removeFromCart} 
        />
      ))}

      <h3 className="total">Total: S/ {total}</h3>

      <button className="buy" onClick={buy}>Comprar</button>
      <button className="cancel" onClick={cancel}>Cancelar</button>
    </div>
  );
}
