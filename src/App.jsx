import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import About from "./sections/About";
import Team from "./sections/Team";
import Testimonials from "./sections/Testimonials";
import FAQ from "./sections/FAQ";
import Footer from "./sections/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
function App() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <About />
      <Team />
      <Testimonials />
      <FAQ />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;