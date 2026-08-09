import { ArrowRight, Pencil, Sparkles, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import drawingModeImage from "@/assets/mode-drawing-ai.webp";
import familyModeImage from "@/assets/mode-family-cast-2d.webp";

const creationModes = [
  {
    eyebrow: "A partir de um desenho",
    title: "Dê vida à imaginação",
    description: "Transforme o desenho da criança em um personagem único e uma aventura ilustrada.",
    action: "Conhecer este modo",
    href: "/desenho",
    image: drawingModeImage,
    icon: Pencil,
    color: "bg-primary",
  },
  {
    eyebrow: "Com personagens editáveis",
    title: "Crie seu próprio elenco",
    description: "Monte adultos, crianças e pets como em um game e coloque todos dentro da história.",
    action: "Conhecer este modo",
    href: "/elenco",
    image: familyModeImage,
    icon: UsersRound,
    color: "bg-accent",
  },
];

const Hero = () => (
  <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#f7f8fc]">
    <div className="pointer-events-none absolute -left-24 top-12 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
    <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

    <div className="container relative mx-auto px-4 py-12 md:py-16">
      <div className="mx-auto mb-9 max-w-3xl text-center md:mb-12">
        <span className="inline-flex items-center gap-2 rounded-full bg-secondary/30 px-4 py-1.5 text-sm font-extrabold text-secondary-foreground">
          <Sparkles className="h-4 w-4" />
          Histórias para criar em família
        </span>
        <h1 className="mt-5 font-display text-4xl font-black leading-[1.08] text-foreground md:text-6xl">
          Escolha como a sua próxima aventura vai começar.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          No crIAtivo, vocês podem revelar um personagem que nasceu no papel ou montar todo o elenco do seu jeito.
        </p>
      </div>

      <div id="modos" className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 md:gap-7">
        {creationModes.map((mode) => {
          const Icon = mode.icon;
          return (
            <Link
              key={mode.href}
              to={mode.href}
              className="group relative min-h-[430px] overflow-hidden rounded-[2rem] bg-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl md:min-h-[520px]"
            >
              <img
                src={mode.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-left text-white md:p-8">
                <span className={`mb-4 grid h-12 w-12 place-items-center rounded-2xl ${mode.color} shadow-lg`}>
                  <Icon size={24} />
                </span>
                <p className="text-xs font-black uppercase tracking-[.18em] text-white/70">{mode.eyebrow}</p>
                <h2 className="mt-2 font-display text-3xl font-black leading-tight md:text-4xl">{mode.title}</h2>
                <p className="mt-3 max-w-md leading-relaxed text-white/80">{mode.description}</p>
                <span className="mt-5 inline-flex items-center font-extrabold text-white">
                  {mode.action}
                  <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={19} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <p className="mt-8 text-center text-sm font-bold text-muted-foreground">
        As duas experiências foram pensadas para adultos e crianças criarem juntos.
      </p>
    </div>
  </section>
);

export default Hero;
