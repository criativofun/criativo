import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Caminhos from "@/components/Caminhos";
import HowItWorks from "@/components/HowItWorks";
import LivroFisico from "@/components/LivroFisico";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Header />
    <main>
      <Hero />
      <Caminhos />
      <HowItWorks />
      <LivroFisico />
    </main>
    <Footer />
  </div>
);

export default Index;
