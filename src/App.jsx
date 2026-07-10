import { useState } from "react";
import ProductList from "./Productlist";
import Cart from "./Cart";
import Checkout from "./Checkout";

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
      image:
        "https://tse1.mm.bing.net/th/id/OIP.o1lTQQJt2RuBgkHEKYhrdQHaLH?r=0&pid=Api&P=0&h=180"
    },

    {
      id: 2,
      name: "Smart Phone",
      price: 25000,
      image:
        "https://tse2.mm.bing.net/th/id/OIP.bqT4KibhOXppVcKvaXPO0wHaJ3?r=0&pid=Api&P=0&h=180"
    },

    {
      id: 3,
      name: "Headphones",
      price: 3000,
      image:
        "https://tse3.mm.bing.net/th/id/OIP.MWnd4tXGdHrgSk6DlezZ2QHaJ3?r=0&pid=Api&P=0&h=180"
    },

    {
      id: 4,
      name: "Smart Watch",
      price: 7000,
      image:"https://tse1.mm.bing.net/th/id/OIP._X_eEf69DMlgCb6gHFFuSwHaJ3?r=0&pid=Api&P=0&h=180"
    }
  ];

  const [cart, setCart] = useState([]);
  const [checkout, setCheckout] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="container">
      <h1 style={{ fontFamily: "Goudy Old Style" }}>Smart Shopie 𖠩</h1>

      {!checkout ? (
        <>
          <ProductList
            products={products}
            addToCart={addToCart}
          />

          <Cart
            cart={cart}
            total={total}
            removeItem={removeItem}
            setCheckout={setCheckout}
          />
        </>
      ) : (
        <Checkout total={total} />
      )}
    </div>
  );
}

export default App;