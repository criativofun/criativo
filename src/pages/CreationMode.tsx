import { ArrowLeft, ArrowRight, Check, Pencil, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DrawingShowcase from "@/components/DrawingShowcase";
import drawingModeImage from "@/assets/exemplos/dragao-saindo-do-papel.webp";
import familyModeImage from "@/assets/exemplos/familia-figurinhas.webp";

type ModeConfig = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  startHref: string;
  startLabel: string;
  icon: typeof Pencil;
  steps: Array<{ title: string; description: string }>;
  highlights: string[];
  drawing?: boolean;
};

const drawingConfig: ModeConfig = {
  eyebrow: "Modo desenho",
  title: "O desenho continua sendo da criança. Só que agora ele pode viver uma aventura.",
  description: "Fotografe uma criação feita no papel, escolha um estilo e conheça a versão daquele personagem que estava escondida na imaginação.",
  image: drawingModeImage,
  startHref: "/create",
  startLabel: "Dar vida a um desenho",
  icon: Pencil,
  drawing: true,
  steps: [
    { title: "Envie o desenho", description: "Tire uma foto ou escolha uma imagem com a ajuda de um adulto." },
    { title: "Conheça o personagem", description: "Escolha o acabamento e veja formas, cores e detalhes ganharem vida." },
    { title: "Crie a aventura", description: "Dê um nome, conte um pouco sobre ele e escolha onde a história acontece." },
  ],
  highlights: ["Preserva as ideias marcantes do desenho", "Personagem e história personalizados", "Criação acompanhada por um adulto"],
};

const castConfig: ModeConfig = {
  eyebrow: "Modo elenco",
  title: "Monte os protagonistas da história como em um criador de personagens de game.",
  description: "Crie adultos, crianças e pets, escolha cada detalhe visual e reúna todo mundo em um elenco que poderá participar de várias aventuras.",
  image: familyModeImage,
  startHref: "/familia",
  startLabel: "Criar meu elenco",
  icon: UsersRound,
  steps: [
    { title: "Escolha uma base", description: "Comece por um adulto, uma criança ou um pet." },
    { title: "Personalize", description: "Troque biotipo, cores, cabelo, roupa e acessórios instantaneamente." },
    { title: "Reúna o elenco", description: "Salve os personagens e escolha quem participa de cada história." },
  ],
  highlights: ["Personagens editáveis e reutilizáveis", "Resultado consistente em todas as páginas", "Sem custo de geração por personagem"],
};

function CreationMode({ config }: { config: ModeConfig }) {
  const Icon = config.icon;
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="container mx-auto px-4 py-9 md:py-14">
          <Link to="/" className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground">
            <ArrowLeft size={17} /> Voltar para as opções
          </Link>
          <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="inline-flex -rotate-2 items-center gap-2 bg-secondary px-3 py-1 font-display text-lg font-bold">
                <Icon size={18} /> {config.eyebrow}
              </p>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] md:text-5xl">{config.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{config.description}</p>
              <div className="mt-7 space-y-3">
                {config.highlights.map((highlight) => <p key={highlight} className="flex items-center gap-3 font-bold"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-foreground bg-secondary"><Check size={15} strokeWidth={3} /></span>{highlight}</p>)}
              </div>
              <Button asChild size="xl" className="mt-9">
                <Link to={config.startHref}>{config.startLabel}<ArrowRight /></Link>
              </Button>
            </div>
            <div className="folha relative rotate-1 p-3">
              <span className="fita -left-5 top-4 -rotate-[38deg]" aria-hidden="true" />
              <span className="fita -right-5 top-4 rotate-[38deg]" aria-hidden="true" />
              <img src={config.image} alt="" className="aspect-[16/10] h-full w-full object-cover" />
            </div>
          </div>
        </section>

        <section className="border-y border-border/70 bg-card/60 py-14 md:py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-4xl font-extrabold md:text-5xl">Como funciona</h2>
            </div>
            <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
              {config.steps.map((step, index) => <article key={step.title} className="folha p-6"><span className="grid h-11 w-11 place-items-center rounded-full border-[3px] border-foreground bg-secondary font-display text-xl font-extrabold">{index + 1}</span><h3 className="mt-5 text-2xl font-extrabold">{step.title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p></article>)}
            </div>
          </div>
        </section>

        {config.drawing && <section className="container mx-auto px-4 py-14 md:py-20"><div className="mx-auto max-w-5xl"><DrawingShowcase /></div></section>}

      </main>
      <Footer />
    </div>
  );
}

export const DrawingMode = () => <CreationMode config={drawingConfig} />;
export const CastMode = () => <CreationMode config={castConfig} />;
