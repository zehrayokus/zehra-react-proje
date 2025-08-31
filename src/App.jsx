import React from "react";
import Navbar from "./components/Navbar";
import UncontrolledExample from "./components/UncontrolledExample.jsx";
import Boxes from "./components/Boxes";
import JoinUs from "./components/JoinUs";
import Makaleler from "./components/Makaleler";
import Hakkında from "./components/Hakkında";
import Hizmetler from "./components/Hizmetler";

function App() {
  return (
    <div>
      <Navbar />
      <UncontrolledExample />
      <Boxes />

      {/* Hakkında */}
      <section id="hakkinda">
        <Hakkında />
      </section>

      {/* Hizmetler */}
      <section id="hizmetler">
        <Hizmetler />
      </section>

      {/* Makaleler */}
      <section id="makaleler">
        <Makaleler />
      </section>

      <JoinUs />
    </div>
  );
}

export default App;
