
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Statistics from "@/components/Statistics/Statistics";
import Services from "@/components/Services/Services";
import Portfolio from "@/components/Portfolio/Portfolio";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main id="home">
        <Hero />
        <About />
        <Statistics />
        <Services />
        <Portfolio />
      </main>

      <Footer />
    </>
  );
}
