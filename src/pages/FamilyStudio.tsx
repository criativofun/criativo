import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Baby,
  Bone,
  Check,
  ChevronLeft,
  ChevronRight,
  Dices,
  Glasses,
  Heart,
  Palette,
  Plus,
  Save,
  Shirt,
  Sparkles,
  UserRound,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type CharacterKind = "adult" | "child" | "pet";
type EditorCategory = "base" | "colors" | "hair" | "outfit" | "accessory";

type Character = {
  id: string;
  name: string;
  kind: CharacterKind;
  body: number;
  skin: string;
  hair: string;
  hairStyle: number;
  outfit: string;
  outfitStyle: number;
  accessory: number;
};

const skinColors = ["#f5c9a7", "#dfaa80", "#b9774f", "#75452f", "#4b2d22"];
const furColors = ["#f4d8aa", "#d69a62", "#9a6546", "#5e4438", "#d9d9d9"];
const hairColors = ["#2c211f", "#6b4331", "#b97537", "#f0c35a", "#cf6b67", "#6f5aa8"];
const outfitColors = ["#278cf5", "#f18472", "#ffc94b", "#36b9a4", "#7859c8", "#26324a"];

const emptyCharacter = (): Character => ({
  id: crypto.randomUUID(),
  name: "",
  kind: "adult",
  body: 1,
  skin: skinColors[1],
  hair: hairColors[0],
  hairStyle: 1,
  outfit: outfitColors[0],
  outfitStyle: 1,
  accessory: 0,
});

const categories: Array<{ value: EditorCategory; label: string; icon: typeof Palette }> = [
  { value: "base", label: "Base", icon: UserRound },
  { value: "colors", label: "Cores", icon: Palette },
  { value: "hair", label: "Cabelo", icon: Sparkles },
  { value: "outfit", label: "Roupa", icon: Shirt },
  { value: "accessory", label: "Acessório", icon: Glasses },
];

function CharacterAvatar({ character, small = false }: { character: Character; small?: boolean }) {
  const isPet = character.kind === "pet";
  const isChild = character.kind === "child";
  const bodyScale = [0.88, 1, 1.12][character.body];
  const skin = character.skin;
  const outfit = character.outfit;
  const uid = character.id.replaceAll("-", "");

  if (isPet) {
    return (
      <svg viewBox="0 0 260 330" className={small ? "h-full w-full" : "h-[350px] w-full md:h-[430px]"} role="img" aria-label={`Avatar de ${character.name || "pet"}`}>
        <defs>
          <filter id={`shadow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodOpacity=".16" />
          </filter>
        </defs>
        <ellipse cx="130" cy="298" rx="76" ry="16" fill="#25304a" opacity=".12" />
        <g filter={`url(#shadow-${uid})`}>
          <path d="M72 129C37 99 44 61 78 43l29 54M188 129c35-30 28-68-6-86l-29 54" fill={skin} stroke="#303044" strokeWidth="6" strokeLinejoin="round" />
          <ellipse cx="130" cy="154" rx="78" ry="75" fill={skin} stroke="#303044" strokeWidth="6" />
          <path d="M74 201c-19 28-24 67-7 91h126c17-24 12-63-7-91-30 21-82 21-112 0Z" fill={outfit} stroke="#303044" strokeWidth="6" />
          <ellipse cx="101" cy="148" rx="9" ry="12" fill="#242435" />
          <ellipse cx="159" cy="148" rx="9" ry="12" fill="#242435" />
          <path d="M119 170q11 11 22 0" fill="none" stroke="#303044" strokeWidth="5" strokeLinecap="round" />
          <path d="M129 157l-12 8 13 6 13-6-14-8Z" fill="#40302c" />
          <path d="M61 233c-25-1-33-23-16-34 14-9 31 1 29 15" fill="none" stroke="#303044" strokeWidth="7" strokeLinecap="round" />
          {character.accessory === 1 && <path d="M91 183l39 22 39-22-14 45h-50l-14-45Z" fill="#ffc94b" stroke="#303044" strokeWidth="4" />}
          {character.accessory === 2 && <path d="M76 125q54-40 108 0" fill="none" stroke="#f18472" strokeWidth="14" strokeLinecap="round" />}
          {character.accessory === 3 && <><circle cx="101" cy="148" r="24" fill="none" stroke="#303044" strokeWidth="5" /><circle cx="159" cy="148" r="24" fill="none" stroke="#303044" strokeWidth="5" /><path d="M125 148h10" stroke="#303044" strokeWidth="5" /></>}
        </g>
      </svg>
    );
  }

  const torsoWidth = (isChild ? 52 : 64) * bodyScale;
  return (
    <svg viewBox="0 0 260 400" className={small ? "h-full w-full" : "h-[350px] w-full md:h-[430px]"} role="img" aria-label={`Avatar de ${character.name || "personagem"}`}>
      <defs>
        <filter id={`shadow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="9" stdDeviation="8" floodOpacity=".16" />
        </filter>
      </defs>
      <ellipse cx="130" cy="372" rx="64" ry="14" fill="#25304a" opacity=".12" />
      <g filter={`url(#shadow-${uid})`}>
        <path d={`M${130 - torsoWidth} 210q${torsoWidth} -29 ${torsoWidth * 2} 0l13 111H${117 + torsoWidth}l-5-54-5 54H${143 - torsoWidth}Z`} fill={outfit} stroke="#303044" strokeWidth="6" strokeLinejoin="round" />
        <path d="M92 314l-8 48h35l11-48M168 314l8 48h-35l-11-48" fill="#f2f3f7" stroke="#303044" strokeWidth="6" strokeLinejoin="round" />
        <path d="M88 222l-35 63M172 222l35 63" stroke={skin} strokeWidth={isChild ? 18 : 21} strokeLinecap="round" />
        <circle cx="130" cy={isChild ? 139 : 130} r={isChild ? 69 : 65} fill={skin} stroke="#303044" strokeWidth="6" />
        <path d="M65 132q9-75 65-75 61 1 66 75-19-22-38-38-38 31-93 38Z" fill={character.hair} stroke="#303044" strokeWidth="6" strokeLinejoin="round" />
        {character.hairStyle === 2 && <path d="M74 95Q53 164 81 202M186 95q21 69-7 107" fill="none" stroke={character.hair} strokeWidth="26" strokeLinecap="round" />}
        {character.hairStyle === 3 && <path d="M82 77q48-47 97 1-5-55-50-55-42 0-47 54Z" fill={character.hair} stroke="#303044" strokeWidth="6" />}
        <ellipse cx="106" cy={isChild ? 143 : 134} rx="8" ry="11" fill="#242435" />
        <ellipse cx="154" cy={isChild ? 143 : 134} rx="8" ry="11" fill="#242435" />
        <path d={`M107 ${isChild ? 169 : 160}q23 18 46 0`} fill="none" stroke="#303044" strokeWidth="5" strokeLinecap="round" />
        {character.outfitStyle === 2 && <path d="M96 228h68M130 205v116" stroke="#fff" strokeWidth="6" opacity=".9" />}
        {character.outfitStyle === 3 && <path d="M91 230q39 30 78 0" fill="none" stroke="#ffc94b" strokeWidth="13" />}
        {character.accessory === 1 && <><circle cx="105" cy={isChild ? 143 : 134} r="23" fill="none" stroke="#303044" strokeWidth="5" /><circle cx="155" cy={isChild ? 143 : 134} r="23" fill="none" stroke="#303044" strokeWidth="5" /><path d={`M128 ${isChild ? 143 : 134}h4`} stroke="#303044" strokeWidth="5" /></>}
        {character.accessory === 2 && <path d="M83 70q47-39 94 0l-9-27-38-14-38 14-9 27Z" fill="#ffc94b" stroke="#303044" strokeWidth="5" />}
        {character.accessory === 3 && <path d="M107 181q23 20 46 0-2 38-23 38t-23-38Z" fill={character.hair} stroke="#303044" strokeWidth="5" />}
      </g>
    </svg>
  );
}

function ChoiceButton({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative min-h-20 rounded-2xl border-2 px-3 py-3 text-sm font-extrabold transition-all ${active ? "border-primary bg-primary/10 text-primary shadow-md -translate-y-0.5" : "border-border bg-white text-foreground hover:border-primary/40"}`}
    >
      {active && <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-primary text-white"><Check size={13} /></span>}
      {children}
    </button>
  );
}

const FamilyStudio = () => {
  const [character, setCharacter] = useState<Character>(emptyCharacter);
  const [category, setCategory] = useState<EditorCategory>("base");
  const [cast, setCast] = useState<Character[]>([]);
  const [showStory, setShowStory] = useState(false);

  const colorSet = character.kind === "pet" ? furColors : skinColors;
  const displayName = character.name.trim() || (character.kind === "pet" ? "Meu pet" : "Novo personagem");
  const storyCast = useMemo(() => cast.length ? cast : [{ ...character, name: displayName }], [cast, character, displayName]);

  const update = <K extends keyof Character>(key: K, value: Character[K]) => {
    setCharacter((current) => ({ ...current, [key]: value }));
  };

  const changeKind = (kind: CharacterKind) => {
    setCharacter((current) => ({
      ...current,
      kind,
      skin: kind === "pet" ? furColors[1] : skinColors[1],
      accessory: 0,
    }));
  };

  const randomize = () => {
    const kinds: CharacterKind[] = ["adult", "child", "pet"];
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    const skins = kind === "pet" ? furColors : skinColors;
    setCharacter((current) => ({
      ...current,
      kind,
      body: Math.floor(Math.random() * 3),
      skin: skins[Math.floor(Math.random() * skins.length)],
      hair: hairColors[Math.floor(Math.random() * hairColors.length)],
      hairStyle: 1 + Math.floor(Math.random() * 3),
      outfit: outfitColors[Math.floor(Math.random() * outfitColors.length)],
      outfitStyle: 1 + Math.floor(Math.random() * 3),
      accessory: Math.floor(Math.random() * 4),
    }));
  };

  const saveCharacter = () => {
    const saved = { ...character, name: displayName };
    setCast((current) => [...current.filter((item) => item.id !== saved.id), saved]);
    setCharacter(emptyCharacter());
    setCategory("base");
  };

  return (
    <div className="min-h-screen bg-[#f6f8fc] text-foreground">
      <Header />
      <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-9">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Link to="/" className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary">
              <ArrowLeft size={17} /> Voltar ao início
            </Link>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-[#7267e8] text-white shadow-lg"><UsersRound /></span>
              <div>
                <p className="text-xs font-black uppercase tracking-[.2em] text-primary">Experiência experimental</p>
                <h1 className="font-display text-3xl font-black md:text-4xl">Crie seu elenco</h1>
              </div>
            </div>
            <p className="mt-3 max-w-xl text-muted-foreground">Monte os personagens como em um game. Depois, escolha quem vai viver cada aventura.</p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border bg-white p-2 shadow-sm">
            <span className="px-3 text-sm font-extrabold">Meu elenco</span>
            <div className="flex -space-x-2">
              {cast.slice(0, 4).map((item) => <div key={item.id} className="h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-primary/10"><CharacterAvatar character={item} small /></div>)}
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-dashed border-primary/40 bg-primary/5 text-sm font-black text-primary">{cast.length}</span>
            </div>
          </div>
        </div>

        {!showStory ? (
          <div className="grid gap-4 lg:grid-cols-[110px_minmax(380px,1fr)_minmax(330px,.82fr)]">
            <nav className="order-2 flex gap-2 overflow-x-auto rounded-3xl border bg-white p-3 shadow-sm lg:order-1 lg:flex-col">
              {categories.map((item) => {
                const Icon = item.icon;
                return <button key={item.value} type="button" onClick={() => setCategory(item.value)} className={`flex min-w-20 flex-col items-center gap-2 rounded-2xl px-2 py-3 text-xs font-extrabold transition ${category === item.value ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:bg-primary/10 hover:text-primary"}`}><Icon size={22} /><span>{item.label}</span></button>;
              })}
            </nav>

            <section className="relative order-1 min-h-[520px] overflow-hidden rounded-[2.2rem] border bg-gradient-to-b from-[#eaf5ff] via-white to-[#fff4db] shadow-sm lg:order-2">
              <div className="absolute left-5 top-5 z-10 rounded-full border bg-white/90 px-4 py-2 text-sm font-black shadow-sm backdrop-blur">{displayName}</div>
              <div className="absolute right-5 top-5 z-10 flex gap-2">
                <Button variant="outline" size="sm" onClick={randomize} className="gap-2 rounded-full bg-white"><Dices size={17} /> Surpreenda-me</Button>
              </div>
              <div className="absolute inset-x-0 bottom-16 h-24 bg-[radial-gradient(ellipse_at_center,rgba(39,140,245,.12),transparent_65%)]" />
              <div className="flex h-full min-h-[520px] items-end justify-center px-12 pb-5 pt-16"><CharacterAvatar character={character} /></div>
              <button className="absolute left-5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border bg-white shadow-md" aria-label="Opção anterior"><ChevronLeft /></button>
              <button className="absolute right-5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border bg-white shadow-md" aria-label="Próxima opção"><ChevronRight /></button>
            </section>

            <section className="order-3 flex min-h-[520px] flex-col rounded-[2.2rem] border bg-white p-5 shadow-sm md:p-7">
              <div className="mb-6">
                <p className="text-xs font-black uppercase tracking-[.2em] text-accent">Personalização</p>
                <h2 className="mt-1 font-display text-2xl font-black">{categories.find((item) => item.value === category)?.label}</h2>
              </div>

              <div className="flex-1 space-y-6">
                {category === "base" && <>
                  <div><p className="mb-3 text-sm font-extrabold">Quem vamos criar?</p><div className="grid grid-cols-3 gap-2">
                    <ChoiceButton active={character.kind === "adult"} onClick={() => changeKind("adult")}><UserRound className="mx-auto mb-2" />Adulto</ChoiceButton>
                    <ChoiceButton active={character.kind === "child"} onClick={() => changeKind("child")}><Baby className="mx-auto mb-2" />Criança</ChoiceButton>
                    <ChoiceButton active={character.kind === "pet"} onClick={() => changeKind("pet")}><Bone className="mx-auto mb-2" />Pet</ChoiceButton>
                  </div></div>
                  <div><p className="mb-3 text-sm font-extrabold">Biotipo</p><div className="grid grid-cols-3 gap-2">{["Leve", "Médio", "Forte"].map((label, index) => <ChoiceButton key={label} active={character.body === index} onClick={() => update("body", index)}>{label}</ChoiceButton>)}</div></div>
                </>}

                {category === "colors" && <>
                  <div><p className="mb-3 text-sm font-extrabold">{character.kind === "pet" ? "Cor do pelo" : "Tom de pele"}</p><div className="flex flex-wrap gap-3">{colorSet.map((color) => <button key={color} type="button" onClick={() => update("skin", color)} className={`grid h-12 w-12 place-items-center rounded-full border-4 shadow-sm transition ${character.skin === color ? "scale-110 border-primary" : "border-white"}`} style={{ backgroundColor: color }}>{character.skin === color && <Check size={18} className="text-white drop-shadow" />}</button>)}</div></div>
                  {character.kind !== "pet" && <div><p className="mb-3 text-sm font-extrabold">Cor do cabelo</p><div className="flex flex-wrap gap-3">{hairColors.map((color) => <button key={color} type="button" onClick={() => update("hair", color)} className={`h-12 w-12 rounded-full border-4 shadow-sm transition ${character.hair === color ? "scale-110 border-primary" : "border-white"}`} style={{ backgroundColor: color }} />)}</div></div>}
                </>}

                {category === "hair" && <div><p className="mb-3 text-sm font-extrabold">{character.kind === "pet" ? "Formato das orelhas" : "Estilo do cabelo"}</p><div className="grid grid-cols-3 gap-2">{["Curto", "Longo", "Volume"].map((label, index) => <ChoiceButton key={label} active={character.hairStyle === index + 1} onClick={() => update("hairStyle", index + 1)}><span className="mb-1 block text-2xl">{["●", "◒", "✦"][index]}</span>{label}</ChoiceButton>)}</div></div>}

                {category === "outfit" && <>
                  <div><p className="mb-3 text-sm font-extrabold">Cor principal</p><div className="flex flex-wrap gap-3">{outfitColors.map((color) => <button key={color} type="button" onClick={() => update("outfit", color)} className={`h-12 w-12 rounded-2xl border-4 shadow-sm transition ${character.outfit === color ? "scale-110 border-primary" : "border-white"}`} style={{ backgroundColor: color }} />)}</div></div>
                  <div><p className="mb-3 text-sm font-extrabold">Modelo</p><div className="grid grid-cols-3 gap-2">{["Básico", "Clássico", "Aventura"].map((label, index) => <ChoiceButton key={label} active={character.outfitStyle === index + 1} onClick={() => update("outfitStyle", index + 1)}>{label}</ChoiceButton>)}</div></div>
                </>}

                {category === "accessory" && <div><p className="mb-3 text-sm font-extrabold">Toque final</p><div className="grid grid-cols-2 gap-2">{["Nenhum", "Óculos", "Chapéu", character.kind === "pet" ? "Coleira" : "Barba"].map((label, index) => <ChoiceButton key={label} active={character.accessory === index} onClick={() => update("accessory", index)}>{label}</ChoiceButton>)}</div></div>}
              </div>

              <div className="mt-6 border-t pt-5">
                <label className="mb-2 block text-sm font-extrabold">Como se chama?</label>
                <div className="flex gap-2"><Input value={character.name} onChange={(event) => update("name", event.target.value)} maxLength={30} placeholder="Digite um nome" className="h-12 rounded-xl" /><Button onClick={saveCharacter} variant="playful" className="h-12 gap-2 rounded-xl px-5"><Save size={18} />Salvar</Button></div>
              </div>
            </section>
          </div>
        ) : (
          <section className="overflow-hidden rounded-[2.2rem] border bg-white shadow-xl">
            <div className="grid lg:grid-cols-[.85fr_1.15fr]">
              <div className="relative min-h-[580px] bg-gradient-to-br from-[#26324a] via-[#33456e] to-[#7859c8] p-8 text-white md:p-12">
                <button type="button" onClick={() => setShowStory(false)} className="mb-12 inline-flex items-center gap-2 text-sm font-bold text-white/70 hover:text-white"><ArrowLeft size={17} />Voltar ao editor</button>
                <p className="text-sm font-black uppercase tracking-[.24em] text-[#ffc94b]">Primeira aventura</p>
                <h2 className="mt-4 max-w-md font-display text-4xl font-black leading-tight md:text-5xl">O mapa das estrelas</h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">Uma história demonstrativa que troca automaticamente os personagens pelo elenco que você criou.</p>
                <div className="absolute inset-x-0 bottom-0 flex h-72 items-end justify-center overflow-hidden px-4">
                  {storyCast.slice(0, 3).map((item, index) => <div key={item.id} className={`h-64 w-48 ${index ? "-ml-16" : ""}`}><CharacterAvatar character={item} small /></div>)}
                </div>
              </div>
              <div className="p-8 md:p-12">
                <div className="flex items-center justify-between"><div><p className="text-sm font-black text-primary">PÁGINA 1 DE 8</p><h3 className="mt-1 font-display text-2xl font-black">Uma luz na janela</h3></div><span className="grid h-12 w-12 place-items-center rounded-full bg-secondary/30 text-2xl">⭐</span></div>
                <div className="my-8 h-64 overflow-hidden rounded-3xl bg-gradient-to-br from-[#dff2ff] to-[#fff0cc]">
                  <div className="flex h-full items-end justify-center">{storyCast.slice(0, 2).map((item, index) => <div key={item.id} className={`h-56 w-40 ${index ? "-ml-8" : ""}`}><CharacterAvatar character={item} small /></div>)}</div>
                </div>
                <p className="text-lg leading-8 text-foreground">Numa noite tranquila, <strong>{storyCast[0]?.name}</strong> encontrou um pequeno mapa brilhando perto da janela. Cada estrela parecia apontar para um lugar diferente — e uma delas piscava como se estivesse chamando todo o elenco para uma aventura.</p>
                <div className="mt-9 flex items-center justify-between"><Button variant="outline" className="rounded-full" disabled><ChevronLeft size={18} />Anterior</Button><div className="flex gap-1">{Array.from({ length: 8 }).map((_, index) => <span key={index} className={`h-2 rounded-full ${index === 0 ? "w-7 bg-primary" : "w-2 bg-muted"}`} />)}</div><Button className="rounded-full">Próxima<ChevronRight size={18} /></Button></div>
              </div>
            </div>
          </section>
        )}

        {!showStory && <section className="mt-5 rounded-3xl border bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div><p className="text-xs font-black uppercase tracking-[.2em] text-accent">Personagens salvos</p><h2 className="font-display text-2xl font-black">Quem vai viver a aventura?</h2></div>
            <Button variant="playful" size="lg" disabled={!cast.length} onClick={() => setShowStory(true)} className="gap-2 rounded-2xl"><Sparkles size={19} />Ver história demonstrativa</Button>
          </div>
          <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
            {cast.map((item) => <div key={item.id} className="min-w-28 rounded-2xl border-2 border-primary/20 bg-primary/5 p-2 text-center"><div className="mx-auto h-24 w-20"><CharacterAvatar character={item} small /></div><p className="truncate text-sm font-black">{item.name}</p></div>)}
            <button type="button" onClick={() => { setCharacter(emptyCharacter()); setCategory("base"); }} className="grid min-h-32 min-w-28 place-items-center rounded-2xl border-2 border-dashed border-primary/30 text-primary hover:bg-primary/5"><span><Plus className="mx-auto mb-2" /><span className="text-xs font-black">Novo personagem</span></span></button>
          </div>
        </section>}

        <div className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground"><Heart size={16} className="text-accent" />Protótipo sem geração por IA e sem custo por personagem.</div>
      </main>
    </div>
  );
};

export default FamilyStudio;
