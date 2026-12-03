import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import livro from "@/assets/exemplos/dragao-no-livro.webp";

const LivroFisico = () => (
  <section id="livros" className="scroll-mt-24 py-16 md:py-24">
    <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <div className="folha -rotate-1 p-3">
        <img
          src={livro}
          alt="Desenho original preso na parede ao lado do livro impresso aberto, com o dragão voando sobre uma vila"
          width={1600}
          height={900}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover"
        />
      </div>
      <div className="max-w-lg">
        <p className="inline-block -rotate-2 bg-secondary px-3 py-1 font-display text-lg font-bold">Em breve</p>
        <h2 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">
          Do papel pra <span className="giz-sublinhado">estante.</span>
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          As histórias também vão virar livro impresso, de capa dura, para guardar, presentear e reler quantas vezes a
          criança pedir.
        </p>
        <Button asChild variant="outline" size="lg" className="mt-8">
          <Link to="/contato">Quero saber quando chegar</Link>
        </Button>
      </div>
    </div>
  </section>
);

export default LivroFisico;
