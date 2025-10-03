import React from "react";

function Footer() {
  const footerStyle = {
    textAlign: "center",
    padding: "10px",
    background: "#003366",
    color: "white",
    marginTop: "20px",
    width:"100%",
  };

  return (
    <footer style={footerStyle}>
      <p>© 2025 DriveHub | All rights reserved</p>
    </footer>
  );
}

export default Footer;
