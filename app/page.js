import Benefits from "./components/Benefits";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Notification from "./components/Notification";
import RoadMap from "./components/RoadMap";
import Services from "./components/Services";
import Sphere from "./components/Sphere";
import ButtonGradient from "./svg/ButtonGradient";

export default function Home() {
  return (
    <div>
        <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
            <Header/>
            <Hero />
            <Benefits />
            <Services />
            <RoadMap />
            <Footer />
        </div>
        <Notification />
        <ButtonGradient/>
    </div>
  );
}
