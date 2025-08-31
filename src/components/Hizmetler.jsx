import React from "react";

function Hizmetler() {
  const hizmetler = [
    {
      baslik: "Bireysel Danışmanlık",
      aciklama: "Kendi iç dünyanızı keşfetmenize ve duygusal dengeyi sağlamanıza yardımcı oluyoruz. Uzman psikologlarımız, kişisel ihtiyaçlarınıza odaklanarak sizi dinler, anlayış gösterir ve uygun yöntemlerle destek verir. Bireysel seanslar sayesinde kendinizi daha iyi tanır, stres ve kaygıyı yönetmeyi öğrenirsiniz."
    },
    {
      baslik: "Grup Terapisi",
      aciklama: "Benzer deneyimleri paylaşan kişilerle güvenli ve destekleyici bir ortamda bir araya gelirsiniz. Grup terapisi, yalnız olmadığınızı fark etmenizi sağlar, sosyal destek sunar ve yeni bakış açıları kazanmanıza yardımcı olur. Burada birbirinizden güç alarak gelişirsiniz."
    },
    {
      baslik: "Stres ve Kaygı Yönetimi",
      aciklama: "Günlük yaşamın getirdiği baskılarla başa çıkmayı öğrenin. Nefes teknikleri, farkındalık çalışmaları ve zihinsel egzersizler ile stresinizi azaltın, kaygınızı kontrol altına alın ve yaşam kalitenizi artırın."
    },
    {
      baslik: "Motivasyon ve Hedef Belirleme",
      aciklama: "Hayatta neyi başarmak istediğinizi keşfedin ve adım adım hedeflerinize ulaşın. Motivasyonel yöntemler ve kişisel yol haritaları ile kendinize güveninizi artırın, kararlarınızı bilinçli şekilde alın ve hayatınızı aktif olarak yönlendirin."
    },
    {
      baslik: "Farkındalık ve Meditasyon",
      aciklama: "Zihinsel farkındalığınızı güçlendirin ve anı yaşayın. Meditasyon ve mindfulness teknikleri ile düşüncelerinizi sakinleştirin, duygusal dengenizi koruyun ve ruhsal sağlığınızı destekleyin."
    }
  ];

  return (
    <section style={{ padding: "0px 20px 100px", maxWidth: "900px", margin: "auto", fontFamily: "'Arial', sans-serif" }}>
      <h2 style={{ textAlign: "center", fontSize: "34px", color: "#672810ff", marginBottom: "40px" ,fontFamily: "abril fatface",  }}>Hizmetlerimiz</h2>
      <div style={{ display: "grid", gap: "30px" }}>
        {hizmetler.map((h, index) => (
          <div 
            key={index} 
            style={{ 
              padding: "17px", 
              borderRadius: "12px", 
              boxShadow: "0 4px 12px rgba(138, 0, 0, 0.1)", 
              backgroundColor: "#f6efe9ad" // kutuların yeni rengi
            }}
          >
            <h3 style={{ fontSize: "24px", color: "#3c1601ff", marginBottom: "10px" }}>{h.baslik}</h3>
            <p style={{ color: "#6f2700ff", lineHeight: "1.6", fontSize: "19px" }}>{h.aciklama}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hizmetler;
