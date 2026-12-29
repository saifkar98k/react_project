import "./Homepage.css";
import HeroSlider from "../../component/Hero/HeroSlider.jsx";
import Vehicles from "../Vehicles/Vehicles.jsx";

function Homepage() {
  return (
    <>
      <HeroSlider />

      <section id="vehicles-section">
        <Vehicles />
      </section>
    </>
  );
}

export default Homepage;