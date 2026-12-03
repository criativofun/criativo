import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import nuvenzinha from "@/assets/brand/nuvenzinha.webp";

const Footer = () => (
  <footer className="border-t border-border/70 bg-foreground text-card">
    <div className="container mx-auto flex flex-col items-center gap-8 px-4 py-14 text-center md:flex-row md:justify-between md:text-left">
      <div className="flex flex-col items-center gap-5 md:flex-row">
        <img src={nuvenzinha} alt="" aria-hidden="true" className="w-28 -rotate-6" loading="lazy" />
        <p className="font-display text-3xl font-extrabold leading-tight md:text-4xl">
          Vamos criar uma
          <br />
          história hoje?
        </p>
      </div>
      <Button asChild size="xl">
        <a href="/#caminhos">Começar</a>
      </Button>
    </div>
    <div className="border-t border-card/15">
      <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-card/75 md:flex-row">
        <p>© {new Date().getFullYear()} crIAtivo. Criado por crianças, construído com IA.</p>
        <nav className="flex gap-6" aria-label="Rodapé">
          <Link to="/sobre" className="hover:text-card">Sobre</Link>
          <Link to="/contato" className="hover:text-card">Contato</Link>
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
