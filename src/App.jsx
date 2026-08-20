import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Solutions from "./components/Solutions";
import Statistics from "./components/Statistics";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7fbf5]">

      <Navbar />

      <main>
        <Hero />

        <Features />

        <About />

        <Solutions />

        <Statistics />

        <Testimonials />

        <CTA />

        <Contact />
      </main>

      <Footer />

    </div>
  );
}

export default App;