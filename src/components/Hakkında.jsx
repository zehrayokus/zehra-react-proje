import React from "react";

function Hakkında() {
  return (
    <div 
      id="Hakkında"  
      style={{ 
        width: "1220px", 
        fontFamily: "abril fatface", 
        fontSize:"23px", 
        color:"#9d3e03", 
        fontWeight: "bold", 
        padding:"100px",
        margin: "0 auto"   // tüm bölümü ortala
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "40px" }}>- 📝 Hakkında -</h2>

      <p  
        style={{ 
          width: "1000px", 
          fontFamily: "abril fatface", 
          fontSize:"21px", 
          color:"#9d3e03", 
          fontWeight: "bold", 
          lineHeight: "1.6", 
          margin: "0 auto 40px auto"  // yazıyı ortala, araya boşluk koy
        }}
      >
        ➪ Zihinsel ve duygusal yolculuğunuzda size rehberlik etmek için buradayız. 
        Her bireyin kendine özgü bir dünyası olduğuna inanıyor, sizi anlamak ve 
        desteklemek için yanınızda oluyoruz. Burada kendinizi keşfedecek, içsel 
        dengelerinizi bulacak ve yaşamınızda pozitif değişimler başlatacaksınız. 
        Bizimle birlikte, stres ve kaygıyı yönetmeyi, motivasyonunuzu yükseltmeyi 
        ve daha bilinçli bir hayat sürmeyi öğrenebilirsiniz.
      </p>

      <p 
        style={{ 
          width: "1000px", 
          fontFamily: "abril fatface", 
          fontSize:"21px", 
          color:"#9d3e03", 
          fontWeight: "bold", 
          lineHeight: "1.6", 
          margin: "0 auto 40px auto"
        }}
      >
        ➪ İnsan zihni karmaşık ve eşsizdir. Biz, bu karmaşıklığı anlamanız ve yönetmeniz 
        için size güvenli ve samimi bir alan sunuyoruz. Psikolojik destek, sadece 
        sorunları çözmek değil; aynı zamanda kendinizi daha derinlemesine tanımak, 
        güçlü yönlerinizi keşfetmek ve hayatınızı daha bilinçli bir şekilde yönlendirmek 
        anlamına gelir. Yolculuğunuz boyunca motivasyon, farkındalık ve huzur kazanmanız 
        bizim önceliğimizdir.
      </p>

      <p  
        style={{ 
          width: "1000px", 
          fontFamily: "abril fatface", 
          fontSize:"21px", 
          color:"#9d3e03", 
          fontWeight: "bold", 
          lineHeight: "1.6", 
          margin: "0 auto 40px auto"
        }}
      >
        ➪ Burada, zihinsel sağlığınızı güçlendirmek, stres ve kaygıyı azaltmak ve iç huzuru 
        bulmak için çeşitli yöntemler sunuyoruz. Kendinizi tanıma sürecinde, sizinle birlikte 
        çalışıyor ve yol gösteriyoruz. Her adımda, duygularınızı anlamanıza, hedeflerinize 
        odaklanmanıza ve yaşamınızı daha dengeli bir şekilde sürdürmenize yardımcı oluyoruz.
      </p>
    </div>
  );
}

export default Hakkında;
