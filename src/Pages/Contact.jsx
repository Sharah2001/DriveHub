import React, { useContext } from "react";
import Layout from "../components/Layout";
import { LanguageContext } from "../Context/LanguageContext";

function Contact() {
  const{t} = useContext(LanguageContext);
  const pageStyle = {
    padding: "20px",
    textAlign: "center",
  };

  const headingStyle = {
    color: "#003366",
    fontSize: "28px",
  };

  const infoStyle = {
    fontSize: "18px",
    margin: "10px 0",
    color: "#285581ff",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "20px",
  };

  const inputStyle = {
    margin: "5px",
    padding: "10px",
    width: "250px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    
  };

  const buttonStyle = {
    background: "#003366",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "10px",
  };
  

  return (
    
    <div style={pageStyle}>
      <h1 style={headingStyle}>Contact Us</h1>
      <p style={infoStyle}>📧{t("contact_page.email")} : dh@drivehubswiss.ch</p>
      <p style={infoStyle}>📞{t("contact_page.phone")} : +41 763 992 352</p>
      <p style={infoStyle}>📍 {t("contact_page.location")} : Zurich, Switzerland</p>

      <form style={formStyle}>
        <input type="text" placeholder={t("contact_page.name")} style={inputStyle} />
        <input type="email" placeholder={t("contact_page.Email")} style={inputStyle} />
        <textarea
          placeholder={t("contact_page.message")}
          rows="4"
          style={{ ...inputStyle, height: "100px" }}
        ></textarea>
        <button type="submit" style={buttonStyle}>{t("contact_page.button")}</button>
      </form>
    </div>
 
  );
}

export default Contact;
