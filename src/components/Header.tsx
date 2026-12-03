import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";

const menuItems = [
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Livros", href: "/#livros" },
  { label: "Sobre", href: "/sobre" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4 md:h-20">
          <Link to="/" aria-label="crIAtivo — página inicial">
            <Logo size="small" />
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
            {menuItems.map((item) => (
              <a key={item.href} href={item.href} className="font-bold text-foreground transition-colors hover:text-primary-dark">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button variant="ghost" size="sm" className="font-bold">
              Entrar
            </Button>
            <Button asChild size="default">
              <a href="/#caminhos">Começar</a>
            </Button>
          </div>

          <button
            className="-mr-2 p-2 text-foreground md:hidden"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="border-t border-border py-4 md:hidden">
            <nav className="flex flex-col gap-1" aria-label="Principal">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-2 py-3 font-bold text-foreground hover:bg-muted"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col gap-2 pt-3">
                <Button variant="outline" size="lg">
                  Entrar
                </Button>
                <Button asChild size="lg">
                  <a href="/#caminhos" onClick={() => setIsMenuOpen(false)}>
                    Começar
                  </a>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
