import React, { useState } from "react";

function JoinUsForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("Form gönderildi!");
  };

  return (
    <>
      {/* Orta kısım */}
      <div 
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "150px",
          minHeight: "80vh",
          background: "#fafafa",
          padding: "40px"
        }}
      >
      <div>
  <video
    src="yoga.mp4"
    autoPlay
    loop
    muted
    playsInline
    style={{
      width: "400px",         // genişlik
      height: "680px",        // yükseklik
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      objectFit: "cover",     // boşlukları kırp
      display: "block"        // kenarlardaki inline boşlukları yok et
    }}
  />
</div>


        {/* Sağ: Form */}
        <div 
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            gap: "20px",
            background: "#f2f2f2",
            padding: "40px",
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            maxWidth: "400px",
            
            width: "100%"
          }}
        >
          <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#4f2911ff" }}>
            Bize Katılmak İster Misin? 
          </h1>

          <form 
            onSubmit={handleSubmit} 
            style={{ display: "flex", flexDirection: "column", gap: "15px", width: "100%" }}
          >
            <input
              type="text"
              name="firstName"
              placeholder="Adınız"
              value={formData.firstName}
              onChange={handleChange}
              style={{
                padding: "10px",
                fontSize: "16px",
                borderRadius: "8px",
                border: "1px solid #ccc"
              }}
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Soyadınız"
              value={formData.lastName}
              onChange={handleChange}
              style={{
                padding: "10px",
                fontSize: "16px",
                borderRadius: "8px",
                border: "1px solid #ccc"
              }}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="E-postanız"
              value={formData.email}
              onChange={handleChange}
              style={{
                padding: "10px",
                fontSize: "16px",
                borderRadius: "8px",
                border: "1px solid #ccc"
              }}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Şifreniz"
              value={formData.password}
              onChange={handleChange}
              style={{
                padding: "10px",
                fontSize: "16px",
                borderRadius: "8px",
                border: "1px solid #ccc"
              }}
              required
            />
            <button
              type="submit"
              style={{
                padding: "12px",
                fontSize: "16px",
                background: "#ef8949f5",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Kaydol
            </button>
          </form>

          <p>
            Zaten üye misiniz?  
            <button
              style={{
                marginLeft: "10px",
                padding: "8px 16px",
                background: "#62a8c4d4",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Giriş Yap
            </button>
          </p>
        </div>
      </div>

      <>
  <footer style={{ padding: "30px", textAlign: "center", background: "#f5f5f5ff", marginTop: "50px", borderTop: "1px solid #ddd" }}>
  <h3 style={{ marginBottom: "15px", color: "#333" }}>Bizimle İletişime Geçin</h3>

  {/* E-posta */}
  <p style={{ marginBottom: "10px" }}>
    <a href="mailto:info@sirketiniz.com" style={{ color: "#e36719ff", textDecoration: "none" }}>
      info@sirketiniz.com
    </a>
  </p>

  {/* Telefon */}
  <p style={{ marginBottom: "10px" }}>
    <a href="tel:+905370000000" style={{ color: "#e36719ff", textDecoration: "none" }}>
      +90 537 000 00 00
    </a>
  </p>

  {/* Sosyal Medya */}
  <div style={{ marginTop: "15px" }}>
    <a href="https://instagram.com/sirketiniz" target="_blank" rel="noopener noreferrer" style={{ margin: "0 10px", color: "#e36719ff", textDecoration: "none" }}>
      Instagram
    </a>
    |
    <a href="https://twitter.com/sirketiniz" target="_blank" rel="noopener noreferrer" style={{ margin: "0 10px", color: "#e36719ff", textDecoration: "none" }}>
      Twitter
    </a>
  </div>

  {/* Telif Hakkı */}
  <p style={{ fontSize: "14px", color: "gray", marginTop: "25px" }}>
    © 2025 Tüm Hakları Saklıdır.
  </p>
</footer>

</>
<div id="joinUs">
  <JoinUsForm />
</div>

    </>
  );
}

export default JoinUsForm;
