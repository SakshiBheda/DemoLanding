import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Features from "@/components/Features";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import ForBusinesses from "@/components/ForBusinesses";
import SuccessStories from "@/components/SuccessStories";
import DigitalAdvantage from "@/components/DigitalAdvantage";
import PremiumProducts from "@/components/PremiumProducts";
import FlexibleFinancing from "@/components/FlexibleFinancing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Products />
        <Features />
        <ForBusinesses />
        <SuccessStories />
        <Features />
        <DigitalAdvantage />
        <PremiumProducts />
        <FlexibleFinancing />
        <About />
        <FAQ />
        {/* <Contact /> */}
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Index;
