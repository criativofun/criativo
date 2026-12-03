import desenho from "@/assets/exemplos/desenho-dragao.webp";
import personagem from "@/assets/exemplos/estilo-ilustracao.webp";
import livro from "@/assets/exemplos/dragao-no-livro.webp";

const moments = [
  {
    src: desenho,
    label: "O desenho",
    caption: "Feito à mão, do jeitinho dele",
    alt: "Desenho de giz de cera de um dragão laranja com asas azuis",
    tilt: "-rotate-2",
  },
  {
    src: personagem,
    label: "O personagem",
    caption: "Mesmas formas, mesmas cores",
    alt: "O mesmo dragão ilustrado em aquarela, com os mesmos olhos, dentes e asas",
    tilt: "rotate-1 sm:mt-6",
  },
  {
    src: livro,
    label: "O livro",
    caption: "Uma aventura só de vocês",
    alt: "Livro aberto com o dragão voando sobre uma vila",
    tilt: "-rotate-1",
  },
];

const DrawingShowcase = () => (
  <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-5 lg:gap-8">
    {moments.map((moment, index) => (
      <figure key={moment.label} className={`folha relative p-3 ${moment.tilt}`}>
        <span className="fita -top-3 left-1/2 -translate-x-1/2" aria-hidden="true" />
        <img
          src={moment.src}
          alt={moment.alt}
          loading={index === 0 ? "eager" : "lazy"}
          className="aspect-square w-full object-cover"
        />
        <figcaption className="pt-3">
          <span className="block font-display text-xl font-extrabold">
            {index + 1}. {moment.label}
          </span>
          <span className="text-sm text-muted-foreground">{moment.caption}</span>
        </figcaption>
      </figure>
    ))}
  </div>
);

export default DrawingShowcase;
