import React, { useContext, useState } from "react";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { LanguageContext } from "../Context/LanguageContext";

function Login() {
  const { t } = useContext(LanguageContext);
  const { login, redirectPackage } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    login();
    if (redirectPackage) {
      navigate("/cart");
    } else {
      navigate("/");
    }
  };

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "50vh",
    marginBottom:"150PX",
    padding: "20px",
  };

  const headingStyle = {
    fontSize: "28px",
    color: "#003366",
    marginBottom: "20px",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    width: "300px",
    gap: "15px",
  };

  const inputStyle = {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  };

  const buttonStyle = {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#003366",
    color: "#fff",
    cursor: "pointer",
  };

  return (
      <div style={containerStyle}>
        {/* <h2 style={headingStyle}>{t("login_page.heading")}</h2> */}
        <form style={formStyle} onSubmit={handleLogin}>
          <input
            type="email"
            placeholder={t("login_page.emaill")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            required
          />
          <input
            type="password"
            placeholder={t("login_page.password")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            required
          />
          <button type="submit" style={buttonStyle}>
            {t("login_page.button")}
          </button>
        </form>
      </div>
  );
}

export default Login;
