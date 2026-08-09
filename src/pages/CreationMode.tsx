import { ArrowLeft, ArrowRight, BookOpen, Check, Pencil, Sparkles, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import DrawingShowcase from "@/components/DrawingShowcase";
import drawingModeImage from "@/assets/mode-drawing-ai.webp";
import familyModeImage from "@/assets/mode-family-cast-2d.webp";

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
    <div className="min-h-screen bg-[#f7f8fc]">
      <Header />
      <main>
        <section className="container mx-auto px-4 py-9 md:py-14">
          <Link to="/" className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary">
            <ArrowLeft size={17} /> Voltar para as opções
          </Link>
          <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black uppercase tracking-[.15em] text-primary shadow-sm">
                <Icon size={17} /> {config.eyebrow}
              </span>
              <h1 className="mt-6 font-display text-4xl font-black leading-[1.08] md:text-5xl">{config.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{config.description}</p>
              <div className="mt-7 space-y-3">
                {config.highlights.map((highlight) => <p key={highlight} className="flex items-center gap-3 font-bold"><span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary"><Check size={15} /></span>{highlight}</p>)}
              </div>
              <Link to={config.startHref} className="mt-8 inline-flex items-center rounded-full bg-primary px-7 py-4 font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-primary-dark">
                {config.startLabel}<ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
            <div className="overflow-hidden rounded-[2rem] shadow-2xl">
              <img src={config.image} alt="" className="aspect-[16/10] h-full w-full object-cover" />
            </div>
          </div>
        </section>

        <section className="border-y bg-white py-14 md:py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-black uppercase tracking-[.18em] text-accent">Como funciona</p>
              <h2 className="mt-2 font-display text-3xl font-black md:text-4xl">Uma experiência simples para criar juntos</h2>
            </div>
            <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
              {config.steps.map((step, index) => <article key={step.title} className="rounded-3xl border bg-[#f9fafc] p-6 shadow-sm"><span className="grid h-10 w-10 place-items-center rounded-full bg-secondary text-lg font-black">{index + 1}</span><h3 className="mt-5 font-display text-xl font-black">{step.title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p></article>)}
            </div>
          </div>
        </section>

        {config.drawing && <section className="container mx-auto px-4 py-14 md:py-20"><div className="mx-auto max-w-5xl"><DrawingShowcase /></div></section>}

        <section className="container mx-auto px-4 pb-16 pt-14 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-lg"><BookOpen /></span>
          <h2 className="mt-5 font-display text-3xl font-black">Prontos para começar?</h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">Vocês poderão testar, voltar e mudar as escolhas antes de finalizar a aventura.</p>
          <Link to={config.startHref} className="mt-7 inline-flex items-center rounded-full bg-primary px-7 py-4 font-extrabold text-white shadow-lg hover:bg-primary-dark">{config.startLabel}<Sparkles className="ml-2" size={19} /></Link>
        </section>
      </main>
    </div>
  );
}

export const DrawingMode = () => <CreationMode config={drawingConfig} />;
export const CastMode = () => <CreationMode config={castConfig} />;
