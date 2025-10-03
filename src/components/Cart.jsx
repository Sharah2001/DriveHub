import React from "react";
import { useAuth } from "../Context/AuthContext";

function Cart() {
  const { cart = [], setCart } = useAuth();

  const cartStyle = {
    padding: "20px",
    textAlign: "center",
  };

  const handleRemove = (index) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  };

  return (
    <div style={cartStyle}>
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p style={{ color: "gray" }}>No items yet.</p>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            marginTop: "20px",
            alignItems: "center",
          }}
        >
          {cart.map((item, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "20px",
                width: "350px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                textAlign: "left",
              }}
            >
              <h2 style={{ color: "#310696ff" }}>{item.name}</h2>
              <p>
                <strong style={{color:"#191030ff"}}>{item.price}</strong>
              </p>
              <ul style={{ paddingLeft: "20px", marginTop: "10px", color:"#3606a5ff" }}>
                {item.features.map((feature, i) => (
                  <li key={i} style={{ marginBottom: "6px" }}>
                    ✔ {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleRemove(index)}
                style={{
                  marginTop: "10px",
                  padding: "8px 12px",
                  backgroundColor: "#003366",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;
