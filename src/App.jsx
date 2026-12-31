import React from 'react';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>AMIT DASHBOARD</h1>
        <p>WELCOME TO THE ULTIMATE PANEL</p>
      </header>

      <main className="container">
        <section className="hero">
          <h2>POWERFUL GAMING PANEL</h2>
          <p>Manage your products, wallet and orders.</p>
          <button>GET STARTED</button>
        </section>

        <section className="categories">
          <h2>OUR CATEGORIES</h2>
          {[
            'ROOT PANEL',
            'NON ROOT PANEL',
            'IPHONE PANEL',
            'PC PANEL',
            'OTHER'
          ].map((category) => (
            <div className="category" key={category}>
              {category}
            </div>
          ))}
        </section>
      </main>

      <footer>© 2026 AMIT DASHBOARD</footer>
    </div>
  );
}

export default App;
