import { Button } from "@/components/ui/button";
import { ArrowRight, Pencil, Heart, Sparkles, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import DrawingShowcase from "./DrawingShowcase";

const benefits = [
  {
    icon: Pencil,
    title: "Desenhe",
    description: "Feito pela criança",
    iconClass: "text-primary",
    bgClass: "bg-primary/15",
  },
  {
    icon: Sparkles,
    title: "O personagem ganha vida",
    description: "Sem perder sua identidade",
    iconClass: "text-accent",
    bgClass: "bg-accent/15",
  },
  {
    icon: Heart,
    title: "Vivam uma aventura",
    description: "Em um livro só de vocês",
    iconClass: "text-secondary-dark",
    bgClass: "bg-secondary/25",
  },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden hero-gradient">
      <div className="container mx-auto px-4 pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/30 text-secondary-foreground text-sm font-bold">
            <Sparkles className="w-4 h-4" />
            Uma aventura para criar em família
          </span>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.1]">
            Veja o desenho do seu filho{" "}
            <span className="text-primary">ganhar vida</span>.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            O crIAtivo revela o personagem que já existe na imaginação da criança
            e o transforma em uma história ilustrada para vocês guardarem juntos.
          </p>

          <div className="pt-3">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[.16em] text-muted-foreground">
              Escolha como quer começar
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                to="/create"
                className="group rounded-3xl border-2 border-primary bg-white p-5 text-left shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-primary text-white shadow-md">
                  <Pencil size={24} />
                </span>
                <span className="block font-display text-xl font-extrabold text-foreground">
                  Dar vida a um desenho
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  A IA transforma o desenho da criança em personagem e aventura.
                </span>
                <span className="mt-4 inline-flex items-center font-extrabold text-primary">
                  Criar com um desenho
                  <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={18} />
                </span>
              </Link>

              <Link
                to="/familia"
                className="group relative overflow-hidden rounded-3xl border-2 border-accent bg-white p-5 text-left shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="absolute right-4 top-4 rounded-full bg-accent/15 px-3 py-1 text-xs font-black uppercase tracking-wide text-accent-dark">
                  Novo
                </span>
                <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-accent text-white shadow-md">
                  <UsersRound size={25} />
                </span>
                <span className="block font-display text-xl font-extrabold text-foreground">
                  Criar meu elenco
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  Monte adultos, crianças e pets como em um criador de personagens.
                </span>
                <span className="mt-4 inline-flex items-center font-extrabold text-accent-dark">
                  Montar personagens
                  <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={18} />
                </span>
              </Link>
            </div>
            <a href="#como-funciona" className="mt-4 inline-flex text-sm font-bold text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
              Entenda como o crIAtivo funciona
            </a>
          </div>
        </div>

        {/* Demonstração visual: desenho → personagem → livro */}
        <div className="mt-12 md:mt-16 max-w-5xl mx-auto">
          <DrawingShowcase />
        </div>

        {/* Benefícios rápidos */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex items-center gap-3 bg-card rounded-2xl border border-border p-4 shadow-sm"
              >
                <div className={`p-3 rounded-full shrink-0 ${benefit.bgClass}`}>
                  <Icon className={`w-6 h-6 ${benefit.iconClass}`} />
                </div>
                <div className="text-left">
                  <h2 className="font-display font-bold text-foreground leading-tight">
                    {benefit.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;
