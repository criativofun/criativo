import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import dragaoSaindo from "@/assets/exemplos/dragao-saindo-do-papel.webp";
import nuvenzinha from "@/assets/brand/nuvenzinha.webp";

const Hero = () => (
  <section className="relative overflow-hidden">
    <div className="container mx-auto grid items-center gap-12 px-4 py-12 md:py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-10 lg:py-20">
      <div className="max-w-xl">
        <h1 className="text-5xl font-extrabold leading-[1.05] text-foreground md:text-6xl lg:text-7xl">
          Todo desenho tem uma <span className="giz-sublinhado text-primary">história.</span>
        </h1>
        <p className="mt-7 text-lg leading-relaxed text-muted-foreground md:text-xl">
          Transforme os desenhos do seu filho em personagens e livros ilustrados, feitos em família.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="xl">
            <Link to="/desenho">
              Dar vida a um desenho
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="xl" variant="outline">
            <Link to="/elenco">Criar com a família</Link>
          </Button>
        </div>
      </div>

      <div className="relative mx-auto mt-6 w-full max-w-2xl lg:mt-0">
        <figure className="folha relative rotate-[1.5deg] p-3 pb-4 md:p-4 md:pb-5">
          <span className="fita -left-5 top-4 -rotate-[38deg]" aria-hidden="true" />
          <span className="fita -right-5 top-4 rotate-[38deg]" aria-hidden="true" />
          <img
            src={dragaoSaindo}
            alt="Desenho de giz de um dragãozinho laranja saindo do papel e ganhando vida"
            width={1800}
            height={1012}
            className="aspect-[16/9] w-full object-cover"
          />
          <figcaption className="mt-3 font-display text-base font-bold text-muted-foreground md:text-lg">
            Um dragão de giz ganhando vida.
          </figcaption>
        </figure>
        <img
          src={nuvenzinha}
          alt=""
          aria-hidden="true"
          className="absolute -top-12 right-2 z-10 w-20 rotate-6 drop-shadow-sm md:-top-16 md:-right-6 md:w-28"
        />
      </div>
    </div>
  </section>
);

export default Hero;
