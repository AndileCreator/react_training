import "./App.css";
import Header from "./components/Header";
import Hero2 from "./components/Hero2";
import Search from "./components/Search";
import Appointments from "./components/Appointments";
import Services from "./components/Services";
import Template from "./UI/Template";
import BottomNav from "./components/BottomNav";

function App() {
  return (
    <section>
      <div>
        <Header />
        <Hero2 />
        <Search />
        <Appointments />
        <Services />
        <Template
          photo="https://tse3.mm.bing.net/th/id/OIP.6YiZB2e8aoJuLUBj38B7UwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
          name="Dr. John Doe"
          rating="4"
          typeOfDoctor="Cardiologist"
        />
        <Template
          photo="https://tse1.mm.bing.net/th/id/OIP.xvDUCrFbzX4MhwwqAfeN-wAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
          name="Dr. Andile Doe"
          rating="4.8"
          typeOfDoctor="Dentist"
        />
        <Template
          photo="https://tse1.mm.bing.net/th/id/OIP.TUz_eSABXV1JCjwysh_4qgHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
          name="Dr. Qiniso Xulu"
          rating="3.8"
          typeOfDoctor="Pediatrician"
        />
        <Template
          photo="https://tse4.mm.bing.net/th/id/OIP.P1IfJNdtz7GmKkfPqR2yNAHaIO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
          name="Dr. Tshepo Mthembu"
          rating="4.8"
          typeOfDoctor="Dermatologist"
        />
        <BottomNav />
      </div>
    </section>
  );
}

export default App;
