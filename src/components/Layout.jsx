import React from "react";

function Layout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        width:"100%"   ,    
        display: "flex",          
        flexDirection: "column",  
        justifyContent: "center", 
        alignItems: "center",     
        padding: "20px",
        margin: "0",
        backgroundColor: "#fff",
      }}
    >
      {children}
    </div>
  );
}

export default Layout;
