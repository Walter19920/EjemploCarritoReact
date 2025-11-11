import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import products from "./data/products";
import "./index.css";

export default function App() {
  const [cart, setCart] = useState([]);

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
    alert("✅ Compra realizada con éxito");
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
    </div>
  );
}