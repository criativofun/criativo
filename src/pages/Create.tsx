import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Camera,
  ImagePlus,
  Trash2,
  Check,
  RefreshCw,
  ShieldCheck,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import Header from "@/components/Header";
import { CharacterStyle, generateCharacterInterpretations } from "@/lib/ai";
import { generateStorybook, Storybook } from "@/lib/story";
import nuvenzinha from "@/assets/brand/nuvenzinha.webp";
import estiloIlustracao from "@/assets/exemplos/estilo-ilustracao.webp";
import estilo3d from "@/assets/exemplos/estilo-3d.webp";
import estiloGiz from "@/assets/exemplos/estilo-giz.webp";

const TOTAL_STEPS = 5;
const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png"];

const loadingMessages = [
  "Observando cada detalhe...",
  "Descobrindo formas e cores...",
  "Imaginando quem vive nesse desenho...",
];

const characterStyles: Array<{
  value: CharacterStyle;
  image: string;
  label: string;
  description: string;
}> = [
  { value: "2d", image: estiloIlustracao, label: "Ilustração", description: "Aquarela de livro infantil" },
  { value: "3d", image: estilo3d, label: "3D fofinho", description: "Como pelúcia de filme de animação" },
  { value: "crayon", image: estiloGiz, label: "Giz de cera", description: "Traço de giz, colorido e rabiscado" },
];

const adventures = [
  { value: "espaco", emoji: "🚀", label: "Espaço", description: "Planetas, foguetes e estrelas" },
  { value: "floresta", emoji: "🌲", label: "Floresta", description: "Árvores gigantes e amigos escondidos" },
  { value: "dinossauros", emoji: "🦕", label: "Dinossauros", description: "Pegadas enormes e muita coragem" },
  { value: "mar", emoji: "🌊", label: "Fundo do mar", description: "Peixes coloridos e tesouros" },
  { value: "surpresa", emoji: "🎁", label: "Surpresa", description: "Deixe a história escolher" },
];

const Create = () => {
  const [step, setStep] = useState(1);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState("");
  const [generationError, setGenerationError] = useState("");
  const [consent, setConsent] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null);
  const [generatedCharacters, setGeneratedCharacters] = useState<string[]>([]);
  const [characterStyle, setCharacterStyle] = useState<CharacterStyle>("2d");
  const [characterData, setCharacterData] = useState({
    name: "",
    personality: "",
    likes: "",
    dreams: "",
    details: "",
  });
  const [selectedAdventure, setSelectedAdventure] = useState("");
  const [story, setStory] = useState<Storybook | null>(null);
  const [isWritingStory, setIsWritingStory] = useState(false);
  const [storyError, setStoryError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isThinking) return;
    setMessageIndex(0);
    const interval = window.setInterval(() => {
      setMessageIndex((i) => Math.min(i + 1, loadingMessages.length - 1));
    }, 1400);
    return () => {
      window.clearInterval(interval);
    };
  }, [isThinking]);

  const generateCharacters = async () => {
    if (!uploadedImage) return;
    setGenerationError("");
    setSelectedCharacter(null);
    setIsThinking(true);

    try {
      const images = await generateCharacterInterpretations(uploadedImage, characterStyle);
      setGeneratedCharacters(images);
      setSelectedCharacter("0");
      setStep(2);
    } catch (error) {
      setGenerationError(
        error instanceof Error ? error.message : "Não foi possível dar vida ao desenho agora.",
      );
    } finally {
      setIsThinking(false);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError("");
    setGenerationError("");

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setUploadError("Escolha uma imagem no formato JPG ou PNG.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setUploadError("A imagem precisa ter no máximo 10 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => setUploadedImage(e.target?.result as string);
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const removeDrawing = () => {
    setUploadedImage(null);
    setUploadError("");
    setSelectedCharacter(null);
    setGeneratedCharacters([]);
  };

  const goBack = () => setStep((s) => Math.max(1, s - 1));

  const createStory = async () => {
    if (!selectedAdventure) return;
    const characterImage = selectedCharacter !== null
      ? generatedCharacters[Number(selectedCharacter)]
      : null;
    if (!characterImage) {
      setStoryError("Escolha o personagem que vai viver esta aventura.");
      return;
    }
    setStoryError("");
    setIsWritingStory(true);

    try {
      const adventure = adventures.find((item) => item.value === selectedAdventure)?.label
        ?? selectedAdventure;
      const result = await generateStorybook({ character: characterData, adventure, characterImage });
      setStory(result);
      setStep(5);
    } catch (error) {
      setStoryError(error instanceof Error ? error.message : "Não foi possível escrever a história.");
    } finally {
      setIsWritingStory(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto mb-8">
          <div className="flex justify-between items-center mb-3">
            <Button variant="ghost" onClick={goBack} className="gap-2 font-bold" disabled={step === 1}>
              <ArrowLeft size={18} />
              Voltar
            </Button>
            <span className="text-sm font-bold text-muted-foreground">
              Passo {step} de {TOTAL_STEPS}
            </span>
          </div>
          <ol className="flex items-center" aria-label={`Passo ${step} de ${TOTAL_STEPS}`}>
            {Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1).map((n) => (
              <li key={n} className="flex flex-1 items-center last:flex-none">
                <span
                  className={`h-5 w-5 shrink-0 rounded-full border-[3px] border-foreground transition-colors ${
                    n <= step ? "bg-primary" : "bg-card"
                  }`}
                />
                {n < TOTAL_STEPS && (
                  <span className={`mx-1 h-[3px] flex-1 rounded-full ${n < step ? "bg-primary" : "bg-foreground/25"}`} />
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className={`mx-auto ${step === 1 ? "max-w-5xl" : "max-w-2xl"}`}>
          {/* Passo 1 — Mostre o desenho */}
          {step === 1 && !isThinking && (
            <section className="space-y-8" aria-labelledby="passo-1-titulo">
              <h1 id="passo-1-titulo" className="text-center text-4xl font-extrabold md:text-5xl">
                Mostre o <span className="giz-sublinhado">desenho</span>
              </h1>

              <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.1fr]">
                {/* Folha com o desenho */}
                <div className="folha relative -rotate-1 p-5 md:p-6">
                  <span className="fita -left-5 top-3 -rotate-[38deg]" aria-hidden="true" />
                  <span className="fita -right-5 top-3 rotate-[38deg]" aria-hidden="true" />
                  {uploadedImage ? (
                    <div className="space-y-4">
                      <img
                        src={uploadedImage}
                        alt="Pré-visualização do desenho enviado"
                        className="max-h-80 w-full rounded-md object-contain"
                      />
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <Button
                          variant="outline"
                          size="lg"
                          className="flex-1"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <RefreshCw />
                          Trocar desenho
                        </Button>
                        <Button variant="ghost" size="lg" className="text-destructive" onClick={removeDrawing}>
                          <Trash2 />
                          Remover
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex min-h-72 flex-col items-center justify-center gap-5 rounded-lg border-[3px] border-dashed border-foreground/40 p-6 text-center">
                      <Camera className="h-14 w-14 text-primary" strokeWidth={1.75} aria-hidden="true" />
                      <p className="font-display text-2xl font-bold">Tire uma foto ou escolha uma imagem</p>
                      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                        <Button size="lg" onClick={() => cameraInputRef.current?.click()}>
                          <Camera />
                          Usar a câmera
                        </Button>
                        <Button variant="outline" size="lg" onClick={() => fileInputRef.current?.click()}>
                          <ImagePlus />
                          Escolher imagem
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">JPG ou PNG, até 10 MB</p>
                    </div>
                  )}
                </div>

                {/* Dica da Nuvenzinha + estilos */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <img src={nuvenzinha} alt="" aria-hidden="true" className="w-24 shrink-0 -rotate-6 md:w-28" />
                    <p className="relative rounded-[1.75rem] border-[3px] border-foreground bg-card px-5 py-3 font-display text-lg font-bold leading-snug">
                      Uma foto bem de cima, com luz, fica perfeita!
                    </p>
                  </div>

                  <fieldset>
                    <legend className="mb-4 font-display text-2xl font-extrabold">Escolha um estilo</legend>
                    <div className="grid grid-cols-3 gap-3">
                      {characterStyles.map((style) => {
                        const selected = characterStyle === style.value;
                        return (
                          <button
                            key={style.value}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setCharacterStyle(style.value)}
                            className={`relative rounded-xl border-[3px] bg-card p-1.5 text-left transition-all ${
                              selected
                                ? "border-primary shadow-[0_4px_0_hsl(var(--primary-dark))]"
                                : "border-transparent shadow-sm hover:border-foreground/30"
                            }`}
                          >
                            <img
                              src={style.image}
                              alt=""
                              className="aspect-square w-full rounded-lg object-cover"
                            />
                            <span className="block px-1 pt-2 font-display text-base font-extrabold leading-tight md:text-lg">
                              {style.label}
                            </span>
                            <span className="hidden px-1 pb-1 text-xs text-muted-foreground sm:block">
                              {style.description}
                            </span>
                            {selected && (
                              <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground shadow">
                                <Check size={16} strokeWidth={3} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
                onChange={handleImageUpload}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/jpeg,image/png"
                capture="environment"
                className="hidden"
                onChange={handleImageUpload}
              />

              {uploadError && (
                <p
                  role="alert"
                  className="mx-auto max-w-2xl rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-bold text-destructive"
                >
                  {uploadError}
                </p>
              )}

              <div className="mx-auto max-w-2xl space-y-4">
                <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-card/80 p-4">
                  <Checkbox
                    checked={consent}
                    onCheckedChange={(value) => setConsent(value === true)}
                    className="mt-0.5"
                  />
                  <span className="text-sm text-muted-foreground">
                    Sou o responsável e autorizo o uso deste desenho para criar o personagem e o livro.
                  </span>
                </label>

                <Button
                  onClick={generateCharacters}
                  disabled={!uploadedImage || !consent}
                  size="xl"
                  className="w-full"
                >
                  Dar vida ao desenho
                </Button>

                <p className="flex items-start justify-center gap-2 text-center text-xs text-muted-foreground">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  Uso acompanhado por um adulto. O desenho só é usado depois do consentimento do responsável.
                </p>

                {generationError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-bold text-destructive"
                  >
                    {generationError}
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Processando */}
          {isThinking && (
            <div className="folha mx-auto max-w-2xl rounded-lg px-6 py-16 text-center" role="status">
              <img src={nuvenzinha} alt="" aria-hidden="true" className="mx-auto w-32 animate-bounce-gentle" />
              <p className="mt-6 font-display text-2xl font-bold md:text-3xl">{loadingMessages[messageIndex]}</p>
              <p className="mt-2 text-muted-foreground">Isso leva só alguns segundos.</p>
            </div>
          )}

          {/* Passo 2 — Conheça o personagem */}
          {step === 2 && !isThinking && (
            <Card className="border-2 border-accent/20 shadow-xl rounded-3xl">
              <CardHeader className="text-center">
                <CardTitle className="font-display text-2xl md:text-3xl font-extrabold">
                  Seu desenho ganhou vida!
                </CardTitle>
                <p className="text-muted-foreground">
                  Confira o resultado. Se quiser, você pode criar outra versão.
                </p>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="mx-auto max-w-sm">
                  {generatedCharacters.slice(0, 1).map((image, index) => (
                    <div
                      key={`personagem-${index}`}
                      className="relative rounded-3xl border-2 border-primary bg-primary/5 p-3 shadow-lg"
                    >
                      <img
                        src={image}
                        alt="Personagem criado a partir do desenho"
                        width={512}
                        height={512}
                        loading="lazy"
                        className="w-full aspect-square object-cover rounded-2xl"
                      />
                      <span className="absolute top-5 right-5 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md">
                        <Check size={18} />
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="outline" size="lg" className="gap-2" onClick={generateCharacters}>
                    <RefreshCw size={18} />
                    Criar outra versão
                  </Button>
                  <Button
                    size="lg"
                    className="flex-1"
                    disabled={!selectedCharacter}
                    onClick={() => setStep(3)}
                  >
                    Continuar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Passo 3 — Conte quem ele é */}
          {step === 3 && (
            <Card className="border-2 border-secondary/30 shadow-xl rounded-3xl">
              <CardHeader className="text-center">
                <CardTitle className="font-display text-2xl md:text-3xl font-extrabold">
                  Conte quem ele é
                </CardTitle>
                <p className="text-muted-foreground">
                  Nome, personalidade, gostos, sonhos e detalhes importantes.
                </p>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-bold">Nome</Label>
                  <Input
                    id="name"
                    placeholder="Ex: Pipoca, Luna, Dragãozinho..."
                    value={characterData.name}
                    onChange={(e) => setCharacterData({ ...characterData, name: e.target.value })}
                    className="h-14 text-base"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="personality" className="font-bold">Personalidade</Label>
                  <Textarea
                    id="personality"
                    placeholder="Ex: corajoso, brincalhão, adora ajudar os amigos"
                    value={characterData.personality}
                    onChange={(e) => setCharacterData({ ...characterData, personality: e.target.value })}
                    className="min-h-20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="likes" className="font-bold">Do que ele mais gosta</Label>
                  <Textarea
                    id="likes"
                    placeholder="Ex: sorvete de morango, correr no parque"
                    value={characterData.likes}
                    onChange={(e) => setCharacterData({ ...characterData, likes: e.target.value })}
                    className="min-h-20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dreams" className="font-bold">Sonhos</Label>
                  <Textarea
                    id="dreams"
                    placeholder="Ex: aprender a voar mais alto que as nuvens"
                    value={characterData.dreams}
                    onChange={(e) => setCharacterData({ ...characterData, dreams: e.target.value })}
                    className="min-h-20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="details" className="font-bold">Detalhes importantes (opcional)</Label>
                  <Textarea
                    id="details"
                    placeholder="Ex: tem uma asa azul e outra verde, nunca sai sem o chapéu"
                    value={characterData.details}
                    onChange={(e) => setCharacterData({ ...characterData, details: e.target.value })}
                    className="min-h-20"
                  />
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" size="lg" className="flex-1" onClick={goBack}>
                    Voltar
                  </Button>
                  <Button
                    size="lg"
                    className="flex-1"
                    disabled={!characterData.name || !characterData.personality}
                    onClick={() => setStep(4)}
                  >
                    Continuar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Passo 4 — Escolha a aventura */}
          {step === 4 && (
            <Card className="border-2 border-primary/20 shadow-xl rounded-3xl">
              <CardHeader className="text-center">
                <CardTitle className="font-display text-2xl md:text-3xl font-extrabold">
                  Escolha a aventura
                </CardTitle>
                <p className="text-muted-foreground">
                  Espaço, floresta, dinossauros, fundo do mar ou surpresa.
                </p>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {adventures.map((adventure) => (
                    <button
                      key={adventure.value}
                      type="button"
                      onClick={() => setSelectedAdventure(adventure.value)}
                      className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition-all ${
                        selectedAdventure === adventure.value
                          ? "border-primary bg-primary/5 shadow-md"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="text-3xl" aria-hidden="true">{adventure.emoji}</span>
                      <span>
                        <span className="block font-bold text-foreground">{adventure.label}</span>
                        <span className="block text-sm text-muted-foreground">{adventure.description}</span>
                      </span>
                    </button>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" size="lg" className="flex-1" onClick={goBack}>
                    Voltar
                  </Button>
                  <Button
                    size="lg"
                    variant="playful"
                    className="flex-1"
                    disabled={!selectedAdventure || isWritingStory}
                    onClick={createStory}
                  >
                    {isWritingStory ? "Escrevendo a aventura..." : "Criar a história"}
                  </Button>
                </div>
                {storyError && (
                  <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-bold text-destructive">
                    {storyError}
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Passo 5 — História */}
          {step === 5 && story && (
            <Card className="border-2 border-accent/20 shadow-xl rounded-3xl">
              <CardHeader className="text-center">
                <CardTitle className="font-display text-2xl md:text-3xl font-extrabold">
                  {story.title}
                </CardTitle>
                <p className="text-muted-foreground">
                  {story.summary}
                </p>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="rounded-3xl border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-accent/10 p-6 text-center">
                  {selectedCharacter !== null && generatedCharacters[Number(selectedCharacter)] && (
                    <img
                      src={generatedCharacters[Number(selectedCharacter)]}
                      alt={`Personagem ${characterData.name}`}
                      className="mx-auto mb-4 aspect-square w-44 rounded-2xl object-cover shadow-lg"
                    />
                  )}
                  <p className="text-sm font-bold uppercase tracking-wide text-primary">Mensagem da aventura</p>
                  <p className="mt-2 font-display text-lg font-bold text-foreground">{story.message}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    <span className="font-bold text-foreground">Nosso personagem: </span>
                    {story.characterDescription}
                  </p>
                </div>

                <div className="space-y-4">
                  {story.pages.map((page) => (
                    <article key={page.page} className="rounded-2xl border-2 border-border bg-background p-5 shadow-sm">
                      <p className="mb-2 text-sm font-extrabold text-primary">Página {page.page}</p>
                      <p className="leading-relaxed text-foreground">{page.text}</p>
                    </article>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="outline" size="lg" className="gap-2" onClick={() => setStep(4)}>
                    <RefreshCw size={18} />
                    Criar outra história
                  </Button>
                  <Button size="lg" variant="playful" className="flex-1 gap-2" disabled>
                    <BookOpen size={18} />
                    Ilustrações em breve
                  </Button>
                </div>

                <Button variant="ghost" className="w-full text-destructive gap-2" onClick={() => { removeDrawing(); setStep(1); }}>
                  <Trash2 size={16} />
                  Remover o desenho e começar de novo
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Create;
