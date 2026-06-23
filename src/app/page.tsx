import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import CTA from "./sections/CTA";
import FAQ from "./sections/FAQ"
import Location from "./sections/Location"

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <CTA/>
      <FAQ/>
      <Location/>
      <Footer />
    </div>
  );
}
