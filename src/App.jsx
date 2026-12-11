import "./App.css";
import Header from "./components/Header";
import Hero2 from "./components/Hero2";
import Search from "./components/Search";
import Appointments from "./components/Appointments";
import Services from "./components/Services";

function App() {
  return (
    <section>
      <div>
        <Header/>
        <Hero2/>
        <Search/>
        <Appointments/>
        <Services />
      </div>
    </section>
  );
}

export default App;
