import React from "react";
import Carousel from "react-bootstrap/Carousel";

function UncontrolledExample() {
  return (
    <div
      style={{
        marginTop: "150px",
        width: "100%",            // tam ekran genişliği
        display: "flex",
        justifyContent: "center", // yatay ortala
        alignItems: "center",     // dikey ortala
        margin: "center",
      }}
    >
      <div style={{ width: "90%", maxWidth: "1000px", height: "auto" }}> {/* responsive genişlik */}
        <Carousel>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="1.png"
              alt="First slide"
              style={{ width: "100%", height: "400px", objectFit: "cover" }}
            />
            <Carousel.Caption>
              <p style={{ fontSize: "18px", color: "#e67026b6" }}>
                Küçük adımlar, seni büyük başarıların kapısına götürür.
              </p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100"
              src="2.png"
              alt="Second slide"
              style={{ width: "100%", height: "400px", objectFit: "cover" }}
            />
            <Carousel.Caption>
              <p style={{ fontSize: "18px", color: "#e67026b6" }}>
                İç dünyanı tanıdıkça, gerçek potansiyelini ortaya çıkarırsın.
              </p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100"
              src="3.png"
              alt="Third slide"
              style={{ width: "100%", height: "400px", objectFit: "cover" }}
            />
            <Carousel.Caption>
              <p style={{ fontSize: "18px", color: "#e67026b6" }}>
                Hayat boyu öğrenmek, geleceğe en değerli yatırımındır.
              </p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </div>
    </div>
  );
}

export default UncontrolledExample;
