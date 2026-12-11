import "./App.css";
import Header from "./components/Header";
import Hero2 from "./components/Hero2";
import Search from "./components/Search";
import Appointments from "./components/Appointments";

function App() {
  return (
    <section>
      <div>
        <Header/>
        <Hero2/>
        <Search/>
        <Appointments/>
      </div>
    </section>
  );
}

export default App;
