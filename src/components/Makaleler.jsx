import React, { useState } from "react";

function Makaleler() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const articles = [
    {
      id: 1,
      title: "• İleri Yetişkinlerde Bellek Performansı",
      content: "Yaşlanmanın bilimsel olarak çalışılması uzun süre göz ardı edilmiş olsa da dünya nüfusunun yaşlanmasıyla birlikte artık yaşlanma sürecini tüm boyutları ile anlamak önem kazanmıştır. Yaşlanma çok boyutlu bir değişim sürecidir. Bu makalede bilişsel yaşlanma boyutuna odaklanılmış, bellek performansı ölçümlerinde kalıp yargı tehdidinin ve bilginin duygu değerinin etkisi vurgulanmıştır. Yaşa bağlı ayrımcılık olarak nitelendirilen toplumun yaşlanmaya karşı önyargılı ve ayrımcı tutumu, ileri yetişkinlerin öz yeterliklerinin düşmesine ve bellek performanslarının olabileceğinden daha düşük olarak ölçülmesine sebep olmaktadır. Bilimsel bulgular, ileri yetişkinlerin bellek performansının, ölçüm esnasında sosyal açıdan tehditkâr bir ortamın yaratıldığı koşullarda, tehdidin azaltıldığı koşullara kıyasla daha düşük olduğunu göstermiştir. Kalıp yargı tehdidinin bellek performansı üzerindeki olumsuz etkisi, nöral bozulma tanısı koymakta sıkça kullanılan testlerde dahi görülmektedir. Testlerin yaş farkı göstermediğinin vurgulanarak tehdidin azaltılması, ileri yetişkinlerin predemans tanısı alma olasılığını ve test sonuçlarında gözlemlenen yaş farklarını azaltmaktadır. Kalıp yargı tehdidinin yanında, ölçüm araçlarının duygu değeri de ileri yetişkinlerin bellek performansını etkilemektedir. İleri yetişkinlerin dikkati pozitif duygu değeri olan bilgiye doğru yönelmektedir. Yaşlanmaya bağlı performans düşüşlerinin beklenebileceği bellek ölçümlerinde pozitif duygu değeri olan bilgilerin kullanılması, nötr veya negatif duygu değeri olan bilgilerin kullanıldığı koşullara kıyasla ileri yetişkinlerin bellek performansını artırmaktadır. Bellek performansının bir durumdan diğerine sosyal ve duygusal faktörlerin kontrolü ile değişebiliyor olması, bellek ölçümlerinin sadece nöral temeldeki değişimleri yansıtmadığını ortaya koymaktadır. Yaşlanma ile gerçekleşen sosyal, duygusal, biyolojik ve fiziksel değişimler dikkate alınmadığında, bilişsel yaşlanma bulguları yanlı olmaya açıktır. Yaşa bağlı ayrımcılığa sebebiyet verebilen bilişsel yaşlanma ile ilgili yanlı bakış açılarının üstesinden gelmek, yansız bilimsel bulguların topluma aktarılması ve bu aktarımlarda önyargıyı tetiklemeyen dil kullanımı ile sağlanabilir."
    },
    {
      id: 2,
      title: "• Kentsel ve Kırsal Yoksullukta Yaşam Koşulları",
      content: "Yoksulluk, çocukların gelişimi için birçok alanda önemli bir risk faktörüdür. Ancak, kentsel ve kırsal yoksulluk, yaşam koşulları açısından farklılık gösterdiği için farklı risk faktörleri ile ilişkilidir. Bu çalışmanın amacı, kentsel ve kırsal yoksullukta yaşam koşullarının, ebeveynlik davranışlarının ve çocukların günlük aktivitelerinin karşılaştırılmasıdır. Çalışmanın katılımcıları, kentsel ve kırsal alanların dezavantajlı bölgelerinde yaşayan 275 anneden oluşmaktadır. Çalışma verisi, anketler ve açık uçlu sorular ile toplanmıştır. Çalışma bulgularına göre, kentsel yoksullukta gelirihtiyaç oranı, baba eğitim seviyesi, gıda güvencesizliği, ev ortamının uyarıcılığı (eğitici materyal ve aktiviteler), mahallenin fiziksel imkânları (market, kreş, sağlık merkezi gibi), mahalle stresi (kavga, gürültü vb.) ve annelerin çocuklarının eğitimine dair beklentileri daha fazla; kırsal yoksullukta ise mahalledeki sosyal ilişkiler ve fiziksel özellikler (güvenlik, temizlik) ile komşulardan alınan sosyal destek daha fazladır. Ayrıca, kırsal bölgelerde yaşayan anneler yaşadıkları mahallenin imkanlarının (örn., çocuk parkı) çocuk gelişimindeki önemini daha sık rapor etmişlerdir. Sohbetlerinin içerikleri incelendiğinde ise, kentsel yoksulluktaki anneler nasihat verme ve eğitici aktiviteler hakkında çocukları ile daha fazla konuşurken, kırsal yoksullukta yaşayan anneler ise gelecek ve ev işleri hakkında çocukları ile daha fazla sohbet etmektedirler. Ayrıca, kentsel bölgelerde yaşayan çocuklar tabletlerle, kırsal bölgelerdeki çocuklar ise hayvanlarla ve tarlada daha sık zaman geçirmektedirler. Çalışma bulguları, Türkiye’de kentsel ve kırsal yoksulluğun çocuk yetiştirme koşulları ve ebeveynlik açısından benzerlik ve farklılıklarını göstermesi açısından önemlidir. Elde edilen bulguların, kentsel ve kırsal yoksulluğun çocuklar üzerindeki etkilerini inceleyen çalışmalar için yol gösterici olması beklenmektedir."
    },
    {
      id: 3,
      title: "• Dil ve Benlik İlişkisi",
      content: "Geleneksel yaklaşım, dil ve zihin arasında bir örtüşme olduğunu kabul etmektedir. Bu yaklaşım dilin zihnin aynası olduğunu savunmaktadır. Alternatif bir yaklaşım ise dilin zihnin aynası olmadığını, ancak onun en önemli özelliği olduğunu öne sürmektedir. Zihin ile bu denli bağlantılı olan dil kavramını, benlik kavramından ayrı düşünmek oldukça zordur. Bu çalışma, dil ve benlik arasındaki ilişkiye odaklanmaktadır. İnsan benliği ve dil yetisi, yaşamsal süreç içerisinde oluşmaktadır. Bu nedenle dil ve benlik konusu gelişimsel olarak değerlendirilmeye ihtiyaç duymaktadır. Bu derlemenin amacı, dil ile benlik arasındaki ilişkiyi edinilmiş bir dil bozukluğu olan afazi üzerinden aydınlatmaya çalışmaktır. Dil, insanın dünyayı, kendisini ve diğerlerini anlamasında kilit bir role sahiptir. Dil ve benlik arasındaki ilişki dilin bu kilit rolüne vurgu yapılarak açıklanmaktadır. Dil dünyadaki nesneleri adlandırmaya ve olayları temsil etmeye imkan sağlar. İnsanların dil ile anlamlandırdıkları dünya hem insanların içerisinde bulundukları bir varoluş alanı hem de diğerleri ile bağ kurabildikleri bir ilişkiler ağı olarak tanımlanmaktadır. Dil sentaks, semantik ve pragmatik bileşenlerini içeren geniş kapsamlı bir konu olarak ele alınmaktadır. Benlik ise bilinç, özbilinç ve sosyal ilişki çerçevesinde anlaşılabilecek bir kavram olarak değerlendirilmektedir. Çalışmada, dilin söz konusu üç bileşeni ile benliğin üç bileşeni arasında bir paralellik olduğu ortaya konmaktadır. Bu kapsamda, bir dil bozukluğu olan afazinin sentaks, semantik ve pragmatik üzerindeki etkileri incelenerek, bunların sırasıyla insanın dünyaya, kendi benliğine ve diğerleri ile ilişkisine dair farkındalığında nasıl olumsuzluklar yarattığı gösterilmiştir. Dil ve benlik arasındaki ilişkinin sorgulandığı bu çalışmada, dünyanın deneyimlenmesinde, insanın kendini tanımasında ve öteki ile ilişkisinde dil nasıl bir rol oynar; afazideki dil kaybı benliği nasıl etkiler gibi önemli sorular cevaplanmaya çalışılmıştır."
    },
    {
      id: 4,
      title: "• Stres Yönetimi Eğitimi",
      content: "Üniversite öğrencileri akademik stres, gelecek kaygısı ve kariyer planlaması gibi çeşitli stres kaynaklarını deneyimlemeleri sebebiyle olumsuz sağlık sonuçları açısından riskli bir grubu oluşturmaktadır. Yapılan çalışmalar üniversite öğrencilerinin zaman zaman yaşadıkları stres ve kaygı ile baş etmekte zorlandıklarını, öte yandan bu durumlarda desteklenmelerinin önem taşıdığına dikkat çekmektedir. Öğrencilere stres yönetimi becerilerinin kazandırılması hem mevcut problemleriyle daha sağlıklı baş edebilmeleri hem de strese bağlı oluşabilen psikolojik/fiziksel sağlık sorunlarını önleme açısından önemlidir. Bu çalışmanın amacı 8 haftalık teorik ve uygulamalı stres yönetimi eğitiminin üniversite öğrencilerinin stres, kaygı ve öz etkinlik inançlarına etkisinin incelenmesidir. Araştırmada 200 katılımcı, deney ve kontrol olmak üzere iki grupta yer almıştır. Deney grubuna 8 hafta süreyle, içeriğinde stresin etkileri, stresle baş etme yöntemleri ve sosyal destek konularına dair psiko eğitimi içeren teorik ve uygulamalı (gevşeme egzersizleri, bilinçli farkındalık temelli gevşeme, imgeleme gibi) eğitim verilmiştir. Kontrol grubuna ise herhangi bir uygulama yapılmamıştır. Her iki grubun algılanan stres, kaygı ve öz etkinlik inançları eğitimin öncesinde ve 8 hafta sonrasında ölçülmüştür. Bağımsız gruplar T-Testi ve İki Faktörlü Tekrarlı Ölçümler Anova analizi sonuçları, verilen eğitimin öğrencilerin kaygı ve stres düzeylerinde düşüş meydana getirdiğini, bu değişimin kaygı değişkeni için istatistiksel olarak anlamlı olurken, stres için anlamlılık seviyesinin marjinal düzeyde kaldığı görülmüştür. Ayrıca, deney grubundaki öğrencilerin streslerini yönetmek için gerekli becerilere sahip olduklarına dair öz etkinlik inançlarının kontrol grubundaki öğrencilere kıyasla eğitim sonunda anlamlı düzeyde arttığı bulgulanmıştır. Bu bağlamda araştırmanın, öğrencilerin sağlıklarına yönelik önleyici/koruyucu etkisinin yanı sıra uygulanabilecek stres yönetimi eğitimlerinin geliştirilmesi doğrultusunda literatüre katkı sağlayacağı düşünülmektedir."
    },
    {
      id: 5,
      title: "• Kimlik Krizi ve Kişilik Bozuklukları",
      content: "Bu çalışmanın amacı Erikson’un Psikososyal Kişilik Kuramına göre hayat boyu devam eden kimlik inşasının kişilik bozuklukları ile olan ilişkisinde kişinin kendi kimliğine uygun hareket edebilme kapasitesi olarak tarif edilebilecek otantikliğin aracı rolünü incelemektir. Yaş aralığı 18-79 (Ort.= 34.83, SS. = 11.71) olan 230’u kadın (%53.6) ve 199’u erkek (%46.4) olmak üzere toplam 429 kişinin katıldığı çalışma, kesitsel bir tarama çalışmasıdır. Analiz sonuçlarına göre tüm değişkenler birbirleriyle anlamlı ve güçlü ilişkiler gösterirken bağlılık temel gücü ile kişilik bozukluğu kümeleri arasındaki ilişkide otantikliğin kısmi aracı etkisi olduğu bulunmuştur. Bulgular, Erikson’un yaşam boyu devam eden kimlik ve kişilik gelişimi iddiası ile varoluşçu yaklaşımdaki dinamik otantiklik anlayışının birbirini tamamlar nitelikte olduklarını ve bunların sağlıklı bir şekilde gerçekleşmemesi durumunda ise patolojinin ortaya çıktığını göstermektedir. Bu çalışmanın amacı Erikson’un Psikososyal Kişilik Kuramına göre hayat boyu devam eden kimlik inşasının kişilik bozuklukları ile olan ilişkisinde kişinin kendi kimliğine uygun hareket edebilme kapasitesi olarak tarif edilebilecek otantikliğin aracı rolünü incelemektir. Yaş aralığı 18-79 olan 230’u kadın ve 199’u erkek olmak üzere toplam 429 kişinin katıldığı çalışma, kesitsel bir tarama çalışmasıdır. Analiz sonuçlarına göre tüm değişkenler birbirleriyle anlamlı ve güçlü ilişkiler gösterirken bağlılık temel gücü ile kişilik bozukluğu kümeleri arasındaki ilişkide otantikliğin kısmi aracı etkisi olduğu bulunmuştur. Bulgular, Erikson’un yaşam boyu devam eden kimlik ve kişilik gelişimi iddiası ile varoluşçu yaklaşımdaki dinamik otantiklik anlayışının birbirini tamamlar nitelikte olduklarını ve bunların sağlıklı bir şekilde gerçekleşmemesi durumunda ise patolojinin ortaya çıktığını göstermektedir."
    },
    {
      id: 6,
      title: "• Kaybettiğimiz değer: Empati",
      content: "Dünyada kıyasıya var olma mücadelesinin verildiği, insani değerlerin yerini mekanik değerlerin almaya başladığı başladığı çağımızda gitgide doğal yeteneklerimizi kaybetmeye başladık. Bireyselleşme, globalleşme ve yalnızlaşma bencilliği de beraberinde getirdi. Öteki kavramından hızla uzaklaşıp “varsa yoksa ben” ya da eskilerin tabiriyle “Rabbena hebbe na” mantığına doğru koşar adım gidiyoruz. Arkadaşlık, dostluk, yoldaşlık kavramları bir bir unutuldu. Bu yüzden günümüz insanı mutsuz ve umutsuz. Bu noktada kaybettiğimiz bazı değerleri tekrar kazanmanın yolunu bulmak hayati öneme sahip. İşte bu değerlerin başında “empati” geliyor. “Empati” ya da “eşduyum” karşımızdaki kişinin davranışlarındaki motivasyon unsurlarını anlayabilme, onun yaşadığı duyguları içselleştirebilme ve kendi sorunumuzmuş gibi algılayabilme yeteneğidir. Araştırmalar empati yeteneğinin sağlıklı her insanda var olduğunu, ancak zamanla yaşanan olumsuz olaylar veya etkenler yüzünden kaybedilebildiğini ortaya koyuyor. Beynin ön bölgesindeki “ayna nöronlar”ın empatiden sorumlu olduğunu, insanın hem kendisinin hem de başkalarının duygularını anlayabilme becerisini geçici veya kalıcı olarak ortadan kaldırabiliyor. Otizm ve zeka gerilikleri gibi zihinsel hastalıklarda doğuştan, travmaya bağlı bazı rahatsızlıklarda, narsisistik kişilik bozukluğu gibi kişilik bozukluklarında ve şizofreni gibi ruhsal rahatsızlıklarda da sonradan empati yeteneği zayıflayabiliyor. Bu tür rahatsızlıklarda kişi bir başkası kavramından uzaklaşıyor ve kendi dünyasıyla başbaşa kalmaya başlıyor. O yüzden bu tür rahatsızlıkları “iletişimsizlik hastalıkları” diye de adlandırabiliyoruz. Empati becerisi bazen anlık da kaybolabiliyor. Mesela öfkeli ve aşırı korkulu durumlarda kişi bu yeteneği geçici olarak kaybedebiliyor. Öfke anında beyinde geçici bir blokaj yaşanıyor ve bu blokajın sonucunda da karşısındakinin duygularını anlama, kendi duygularını ifade edebilme becerisi kayboluyor. Kişi geçici bir süre iletişim açısından kör ve sağır bir hale geliyor. Kişi kendisini karşıdaki insanın yerine koyabilmeli, kısa bir süre olaya onun gözüyle bakabilmeli ve sonra o rolden çıkıp kendi rolüne dönebilmelidir."
    },
  ];

  return (
    <div id="makaleler" style={{ padding: "80px",  marginLeft:"100px" }}>
      <h2 style={{ color: "#4a230bff", fontSize:"xx-large", marginBottom: "10px" }}>📚 Makaleler</h2>
      
      <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
        {/* Sol: Makaleler */}
        <div style={{ flex: "1 1 400px" }}>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {articles.map((article) => (
              <li key={article.id} style={{ margin: "10px 0" }}>
                <button
                  onClick={() => setSelectedArticle(article)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#a84204ff",
                    fontSize: "20px",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  {article.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Sağ: Video */}
      <div style={{ flex: "0 0 400px" , marginTop: "-80px" , marginRight:"100px"}}>
  <img 
    src="makalefoto.png"
    width="400"   // burayı istediğin piksele değiştir
    height="490"  // istersen yüksekliği de ayarla
    style={{ borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }} 
  />
</div>


      </div>

      {/* Modal */}
      {selectedArticle && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.6)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 2000
        }}>
          <div style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "600px",
            maxWidth: "90%",
            maxHeight: "80vh",
            overflowY: "auto",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
          }}>
            <h3 style={{ color: "#602501ff", marginBottom: "15px", marginTop:"10px" }}>{selectedArticle.title}</h3>
            <p style={{ lineHeight: "1.6", marginLeft:"5px", color:"#6f2700ff" }}>
              {selectedArticle.content}
            </p>
            <button
              onClick={() => setSelectedArticle(null)}
              style={{
                marginTop: "15px",
                background: "#fd7826",
                border: "none",
                color: "white",
                padding: "10px 15px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Kapat
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Makaleler;
