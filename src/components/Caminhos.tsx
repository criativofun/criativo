import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import desenhoDragao from "@/assets/exemplos/desenho-dragao.webp";
import familia from "@/assets/exemplos/familia-figurinhas.webp";

const Caminhos = () => (
  <section id="caminhos" className="scroll-mt-24 py-16 md:py-24">
    <div className="container mx-auto px-4">
      <h2 className="mx-auto max-w-2xl text-center text-4xl font-extrabold md:text-5xl">
        Por onde vocês querem começar?
      </h2>

      <div className="mx-auto mt-12 grid max-w-6xl gap-10 md:grid-cols-2 md:gap-8">
        {/* Caminho 1 — folha de caderno */}
        <Link
          to="/desenho"
          className="caderno group relative flex flex-col overflow-hidden rounded-sm p-6 pl-16 shadow-[0_14px_30px_-12px_hsl(30_45%_25%/0.3)] transition-transform duration-300 hover:-rotate-1 md:p-8 md:pl-20"
        >
          <span className="absolute left-4 top-0 flex h-full flex-col justify-evenly md:left-6" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="h-4 w-4 rounded-full bg-background shadow-inner" />
            ))}
          </span>
          <div className="relative mb-6 rotate-[-2deg] bg-card p-2 shadow-md">
            <span className="fita -top-3 left-1/2 -translate-x-1/2 rotate-2" aria-hidden="true" />
            <img
              src={desenhoDragao}
              alt="Foto de um desenho de giz de cera feito por uma criança: um dragão laranja com asas azuis"
              width={1000}
              height={750}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <h3 className="text-3xl font-extrabold md:text-4xl">Do desenho à história</h3>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
            A criança desenha, vocês fotografam e o personagem ganha vida numa aventura só dele.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 font-extrabold text-primary-dark">
            Dar vida a um desenho
            <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
          </span>
        </Link>

        {/* Caminho 2 — álbum de figurinhas */}
        <Link
          to="/elenco"
          className="group relative flex flex-col rounded-2xl border-[10px] border-[hsl(8_55%_42%)] bg-[hsl(38_70%_90%)] p-6 shadow-[0_14px_30px_-12px_hsl(30_45%_25%/0.3)] outline-dashed outline-2 -outline-offset-[18px] outline-[hsl(8_45%_60%/0.5)] transition-transform duration-300 hover:rotate-1 md:p-8"
        >
          <div className="relative mb-6 overflow-hidden rounded-lg">
            <img
              src={familia}
              alt="Figurinhas ilustradas de uma família: mãe, pai, criança e cachorrinho"
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <h3 className="text-3xl font-extrabold md:text-4xl">A família vira história</h3>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
            Montem a família com personagens prontos, de adultos a pets, e escolham uma das histórias da nossa estante.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 font-extrabold text-primary-dark">
            Montar a família
            <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
          </span>
        </Link>
      </div>
    </div>
  </section>
);

export default Caminhos;
