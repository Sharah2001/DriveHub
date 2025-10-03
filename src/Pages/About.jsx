import React, { useCallback, useContext } from "react";
import Layout from "../components/Layout";
import { LanguageContext } from "../Context/LanguageContext";

function About() {
  const {t} = useContext(LanguageContext);

  const pageStyle = {
    padding: "20px",
    textAlign: "center",
  };

  const headingStyle = {
    color: "#003366",
    fontSize: "28px",
  };

  const textStyle = {
    fontSize: "18px",
    lineHeight: "1.6",
    maxWidth: "600px",
    margin: "0 auto",
    color:"#1f5f9eff"
    
  };

  return (
    
    <div style={pageStyle}>
      <h1 style={headingStyle}>About Us</h1>
      <strong>At DriveHub </strong>
      <p style={textStyle}>{t("about_text")}
        
      </p>
    </div>
    
  );
}

export default About;
