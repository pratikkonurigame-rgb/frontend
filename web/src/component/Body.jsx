import React, { useState } from "react";
import "./Body.css";

export default function App() {
  const [cart, setCart] = useState([]);

  const addCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div>
      <header>
        <h2>👔 Men's Fashion</h2>
        <div className="home">
          <h2>🏡 Home</h2>
        </div>
      </header>

      <div className="products">
        
        {/* Shirt */}
        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSaGNOjpWKzgK6nD6dowRm8gGKdgA-mg5Uw5d8iJOPVBPNOlsUNMzzOlIdRdvzg1g2pOglSoWFrlm8Nvt0wiLnON8IpPPQi9R4IrL2DAFgny8R11vXrItSr"
            alt="Shirt"
          />
          <h3>Shirt</h3>
          <p>₹499</p>
          <button onClick={() => addCart("Shirt")}>
            Add to Cart
          </button>
        </div>

        {/* T-Shirt */}
        <div className="card">
          <img
            src="data:image/jpeg;base64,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"
            alt="T-Shirt"
          />
          <h3>T-Shirt</h3>
          <p>₹299</p>
          <button onClick={() => addCart("T-Shirt")}>
            Add to Cart
          </button>
        </div>

        {/* Jeans */}
        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAHz2Dfk9bC5Mosl0r0ddqCF01a7vpUX8Kfg&s"
            alt="Jeans"
          />
          <h3>Jeans</h3>
          <p>₹999</p>
          <button onClick={() => addCart("Jeans")}>
            Add to Cart
          </button>
        </div>
        <div className="card">
          <img
            src="data:image/jpeg;base64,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"
            alt="Watch"
          />
          <h3>Watch</h3>
          <p>₹499</p>
          <button onClick={() => addCart("Watch")}>
            Add to Cart
          </button>
        </div>

        {/* T-Shirt */}
        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSaGNOjpWKzgK6nD6dowRm8gGKdgA-mg5Uw5d8iJOPVBPNOlsUNMzzOlIdRdvzg1g2pOglSoWFrlm8Nvt0wiLnON8IpPPQi9R4IrL2DAFgny8R11vXrItSr"
            alt="T-Shirt"
          />
          <h3>T-Shirt</h3>
          <p>₹299</p>
          <button onClick={() => addCart("T-Shirt")}>
            Add to Cart
          </button>
        </div>

        {/* Jeans */}
        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSaGNOjpWKzgK6nD6dowRm8gGKdgA-mg5Uw5d8iJOPVBPNOlsUNMzzOlIdRdvzg1g2pOglSoWFrlm8Nvt0wiLnON8IpPPQi9R4IrL2DAFgny8R11vXrItSr"
            alt="Jeans"
          />
          <h3>Jeans</h3>
          <p>₹999</p>
          <button onClick={() => addCart("Jeans")}>
            Add to Cart
          </button>
        </div>
         <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSaGNOjpWKzgK6nD6dowRm8gGKdgA-mg5Uw5d8iJOPVBPNOlsUNMzzOlIdRdvzg1g2pOglSoWFrlm8Nvt0wiLnON8IpPPQi9R4IrL2DAFgny8R11vXrItSr"
            alt="Shirt"
          />
          <h3>Shirt</h3>
          <p>₹499</p>
          <button onClick={() => addCart("Shirt")}>
            Add to Cart
          </button>
        </div>

        {/* T-Shirt */}
        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSaGNOjpWKzgK6nD6dowRm8gGKdgA-mg5Uw5d8iJOPVBPNOlsUNMzzOlIdRdvzg1g2pOglSoWFrlm8Nvt0wiLnON8IpPPQi9R4IrL2DAFgny8R11vXrItSr"
            alt="T-Shirt"
          />
          <h3>T-Shirt</h3>
          <p>₹299</p>
          <button onClick={() => addCart("T-Shirt")}>
            Add to Cart
          </button>
        </div>

        {/* Jeans */}
        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAHz2Dfk9bC5Mosl0r0ddqCF01a7vpUX8Kfg&s"
            alt="Jeans"
          />
          <h3>Jeans</h3>
          <p>₹999</p>
          <button onClick={() => addCart("Jeans")}>
            Add to Cart
          </button>
        </div>
        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSaGNOjpWKzgK6nD6dowRm8gGKdgA-mg5Uw5d8iJOPVBPNOlsUNMzzOlIdRdvzg1g2pOglSoWFrlm8Nvt0wiLnON8IpPPQi9R4IrL2DAFgny8R11vXrItSr"
            alt="Shirt"
          />
          <h3>Shirt</h3>
          <p>₹499</p>
          <button onClick={() => addCart("Shirt")}>
            Add to Cart
          </button>
        </div>

        {/* T-Shirt */}
        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSaGNOjpWKzgK6nD6dowRm8gGKdgA-mg5Uw5d8iJOPVBPNOlsUNMzzOlIdRdvzg1g2pOglSoWFrlm8Nvt0wiLnON8IpPPQi9R4IrL2DAFgny8R11vXrItSr"
            alt="T-Shirt"
          />
          <h3>T-Shirt</h3>
          <p>₹299</p>
          <button onClick={() => addCart("T-Shirt")}>
            Add to Cart
          </button>
        </div>

        {/* Jeans */}
        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSaGNOjpWKzgK6nD6dowRm8gGKdgA-mg5Uw5d8iJOPVBPNOlsUNMzzOlIdRdvzg1g2pOglSoWFrlm8Nvt0wiLnON8IpPPQi9R4IrL2DAFgny8R11vXrItSr"
            alt="Jeans"
          />
          <h3>Jeans</h3>
          <p>₹999</p>
          <button onClick={() => addCart("Jeans")}>
            Add to Cart
          </button>
        </div>

      </div>

      <div className="cart">
        <h3>🛒 Cart</h3>
        <ul>
          {cart.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}