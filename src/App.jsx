import React, { useState } from "react";
import { categories, products, resellerPrice, minimumDeposit } from "./data";

function App() {
  const [category, setCategory] = useState("ALL");
  const [wallet, setWallet] = useState(0);

  const filteredProducts = category === "ALL"
    ? products
    : products.filter(p => p.category === category);

  return (
    <div className="app">
      <header className="header">
        <h1>AMIT DASHBOARD</h1>
        <p>ULTIMATE GAMING PANEL</p>
      </header>

      <main className="container">
        <section className="hero">
          <h2>WELCOME TO AMIT DASHBOARD</h2>
          <p>Your Digital Gaming Panel</p>
          <h3>Wallet Balance: ₹{wallet}</h3>
        </section>

        <section className="categories">
          <h2>PRODUCT CATEGORIES</h2>
          <button onClick={() => setCategory("ALL")}>ALL</button>
          {categories.map(item => (
            <button key={item} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </section>

        <section className="categories">
          <h2>AVAILABLE PRODUCTS</h2>
          {filteredProducts.map(product => (
            <div className="category" key={product.id}>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p>Price: ₹{product.price}</p>
              <button onClick={() => alert("Please deposit money into your wallet first.")}>
                BUY NOW
              </button>
            </div>
          ))}
        </section>

        <section className="category">
          <h2>RESELLER PLAN</h2>
          <p>One Time Price: ₹{resellerPrice}</p>
          <button onClick={() => alert("Reseller payment setup pending.")}>
            BECOME RESELLER
          </button>
        </section>

        <section className="category">
          <h2>ADD MONEY</h2>
          <p>Minimum Deposit: ₹{minimumDeposit}</p>
          <button onClick={() => alert("UPI payment setup pending.")}>
            DEPOSIT NOW
          </button>
        </section>
      </main>

      <footer>© 2026 AMIT DASHBOARD</footer>
    </div>
  );
}

export default App;
