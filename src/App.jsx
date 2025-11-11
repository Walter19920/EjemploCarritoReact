import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import products from "./data/products";
import "./index.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [notification, setNotification] = useState({ show: false, message: "", type: "" });

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
  };

  const closeNotification = () => {
    setNotification({ show: false, message: "", type: "" });
  };

  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(item => item.id === product.id);
      if (found) {
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const increase = (id) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decrease = (id) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter(item => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const buy = () => {
    if (cart.length === 0) {
      showNotification("No puedes comprar porque el carrito está vacío", "error");
      return;
    }

    showNotification("¡Compra realizada con éxito!", "success");
    setCart([]);
  };

  const cancel = () => setCart([]);

  return (
    <div>
      <Header />
      <div className="container">
        <ProductList products={products} addToCart={addToCart} />
        <Cart 
          cart={cart} 
          increase={increase} 
          decrease={decrease} 
          removeFromCart={removeFromCart}
          buy={buy}
          cancel={cancel}
        />
      </div>

      {/* Notificación personalizada */}
      {notification.show && (
        <div className="notification-overlay">
          <div className={`notification-modal ${notification.type}`}>
            <div className="notification-icon-wrapper">
              <div className="notification-icon">
                {notification.type === "success" ? "✓" : "!"}
              </div>
              <div className="icon-circle"></div>
              <div className="icon-circle-2"></div>
            </div>
            
            <h2 className="notification-title">
              {notification.type === "success" ? "¡Excelente!" : "¡Atención!"}
            </h2>
            
            <p className="notification-message">{notification.message}</p>
            
            <button className="notification-button" onClick={closeNotification}>
              Aceptar
            </button>
            
            <div className="particle particle-1"></div>
            <div className="particle particle-2"></div>
            <div className="particle particle-3"></div>
            <div className="particle particle-4"></div>
          </div>
        </div>
      )}
    </div>
  );
}