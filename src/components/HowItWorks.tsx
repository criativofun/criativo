import desenho from "@/assets/exemplos/desenho-dragao.webp";
import estilo from "@/assets/exemplos/estilo-ilustracao.webp";
import livro from "@/assets/exemplos/dragao-no-livro.webp";

const steps = [
  {
    title: "Desenhe",
    description: "A criança desenha do jeito dela, no papel, como sempre faz.",
    image: desenho,
    alt: "Desenho de giz de um dragão laranja",
    tilt: "-rotate-2",
  },
  {
    title: "Dê vida",
    description: "Vocês fotografam e o crIAtivo transforma o desenho em personagem, sem perder nenhum detalhe.",
    image: estilo,
    alt: "O mesmo dragão ilustrado em aquarela",
    tilt: "rotate-1",
  },
  {
    title: "Leiam juntos",
    description: "O personagem vira protagonista de uma história ilustrada, feita para a família.",
    image: livro,
    alt: "Livro aberto com o dragão voando sobre uma vila",
    tilt: "-rotate-1",
  },
];

const HowItWorks = () => (
  <section id="como-funciona" className="scroll-mt-24 border-y border-border/70 bg-card/60 py-16 md:py-24">
    <div className="container mx-auto px-4">
      <h2 className="text-center text-4xl font-extrabold md:text-5xl">Como funciona</h2>

      <ol className="mx-auto mt-12 grid max-w-6xl gap-12 md:grid-cols-3 md:gap-8">
        {steps.map((step, index) => (
          <li key={step.title} className="text-center">
            <div className={`folha mx-auto max-w-xs p-2 ${step.tilt}`}>
              <img src={step.image} alt={step.alt} loading="lazy" className="aspect-square w-full object-cover" />
            </div>
            <h3 className="mt-7 flex items-center justify-center gap-3 text-2xl font-extrabold md:text-3xl">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-[3px] border-foreground bg-secondary text-xl">
                {index + 1}
              </span>
              {step.title}
            </h3>
            <p className="mx-auto mt-3 max-w-xs leading-relaxed text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorks;
