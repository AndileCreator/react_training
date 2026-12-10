import "./App.css";
import Bottom from "./components/Bottom";
import Hero from "./components/Hero";

import Navbar from "./components/Navbar";
function App() {
  return (
    <section >
      <div>
        <Navbar />
        <Hero />
        <Bottom />
        <Card />
      </div>
    </section>
  );
}

export default App;
