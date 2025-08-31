import React from "react";

function Boxes() {
  return (
    <div style={{ textAlign: "center" }}>
      {/* Kutular */}
      <div
        style={{
          display: "flex",
          justifyContent: "center", // yatay ortala
          alignItems: "center",
          gap: "50px",              // kutular arası boşluk
          margin: "0 auto",
          padding: "20px",
          marginTop:"80px",
        }}
      >
        {/* Kutu 1 */}
        <div
          style={{
            borderRadius: "12px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",
            padding: "10px",
            position: "relative",
          }}
        >
<img src="boxes1.png" alt="" style={{
            width: "380px",
            height: "430px",
            borderRadius: "12px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",

          }}/>
        </div>

        {/* Kutu 2 */}
        <div
          style={{
            borderRadius: "12px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",
            padding: "10px",
          }}
        >
        <img src="boxes2.png" alt="" style={{
            width: "380px",
            height: "430px",
            borderRadius: "12px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",

          }}/>
        </div>

        {/* Kutu 3 */}
        <div
          style={{
            borderRadius: "12px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",
            padding: "10px",
          }}
        >
         <img src="boxes3.png" alt="" style={{
            width: "380px",
            height: "430px",
            borderRadius: "12px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",

          }}/>
        </div>
      </div>

      {/* Fotoğraf */}
      <div style={{ marginTop: "20px", display: "flex", justifyContent: "center" }}>
        <img src="/ok.png" alt="Fotoğraf" style={{ width: "100%", maxWidth: "1000px", height: "auto", borderRadius: "12px" }} />
      </div>
    </div>
    
  );
}

export default Boxes;
