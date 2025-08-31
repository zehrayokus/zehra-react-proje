import React from "react";

function Navbar() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#fd7826b6",
      padding: "10px 20px",
      height: "105px", 
      color: "white",
      zIndex: 1000,
    }}>
      {/* Logo */}
      <img 
        src="/logo.png" 
        alt="Logo" 
        style={{ width: "100px", height: "auto", borderRadius: "100px", marginLeft:"50px" }} 
      />

      {/* Menü */}
      <ul style={{
        display: "flex",
        listStyle: "none",
        gap: "25px",
        margin: 0,
        padding: 0,
      }}>
        <li>
          <a 
            href="#"
            onClick={(e) => { e.preventDefault(); scrollToSection("hakkinda"); }}
            style={{ color: "#4f2911ff", fontFamily:"bold", fontSize:"20px" }}
          >
            Hakkında▸
          </a>
        </li>

        <li>
          <a 
            href="#"
            onClick={(e) => { e.preventDefault(); scrollToSection("hizmetler"); }}
            style={{ color: "#4f2911ff", fontFamily:"bold", fontSize:"20px" }}
          >
            Hizmetler▸
          </a>
        </li>

        <li>
          <a 
            href="#"
            onClick={(e) => { e.preventDefault(); scrollToSection("makaleler"); }}
            style={{ color: "#4f2911ff", fontFamily:"bold", fontSize:"20px" }}
          >
            Makaleler▸
          </a>
        </li>

        <li>
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); scrollToSection("joinUs"); }}
            style={{ color: "#4f2911ff", fontFamily:"bold", fontSize:"20px" }}
          >
            Giriş Yap▸
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
