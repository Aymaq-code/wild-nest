import "@/styles/components/home/hero.css";
import Navbar from "../ui/NavbarClien";
import HomeTitles from "./HeroTitles";
import HeroFooter from "./HeroFooter";

export default function Hero() {
  return (
    <div className="hero">
      <Navbar />
      <HomeTitles />
      <HeroFooter />
    </div>
  );
}
