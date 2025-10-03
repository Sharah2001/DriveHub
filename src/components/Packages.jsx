import React, { useContext } from "react";
import { LanguageContext } from "../Context/LanguageContext";
import { useAuth } from "../Context/AuthContext"; 
import { useNavigate } from "react-router-dom";

function Packages() {
  const { t } = useContext(LanguageContext);
  const { addToCart } = useAuth();
  const navigate = useNavigate();

  const handleBookNow = (pkg)=>{
    console.log("Adding to cart:" , pkg);
    addToCart(pkg);
    navigate("/cart");
  };

  return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1 style={{ marginBottom: "20px", color: "#333" }}>
          {t("packages_title")}
        </h1>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {t("packages").map((pkg) => (
            <div
              key={pkg.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "20px",
                width: "300px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              }}
            >
              <h2 style={{ color: "#444" }}>{pkg.name}</h2>
              <h3 style={{ color: "#888" }}>{pkg.price}</h3>

              <ul
                style={{
                  textAlign: "left",
                  paddingLeft: "20px",
                  marginTop: "10px",
                }}
              >
                {pkg.features.map((feature, index) => (
                  <li
                    key={index}
                    style={{
                      marginBottom: "8px",
                      lineHeight: "1.5",
                      color: "#555",
                    }}
                  >
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleBookNow(pkg)}
                style={{ marginTop: "10px", padding: "10px 15px", backgroundColor: "#003366", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}
              >
                {t("book_now")}
              </button>
            </div>
          ))}
        </div>
      </div>
  );
}

export default Packages;
