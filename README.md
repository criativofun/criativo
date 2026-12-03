# crIAtivo

Todo desenho tem uma história.

O crIAtivo transforma desenhos infantis em personagens e livros ilustrados para
as famílias criarem e guardarem juntas. Site: [criativo.fun](https://criativo.fun).

## Dois caminhos

- **Do desenho à história** (`/desenho` → `/create`): a criança desenha, o
  adulto fotografa, a IA transforma o desenho em personagem (estilos
  Ilustração, 3D fofinho ou Giz de cera) e escreve uma história guiada pela
  aventura escolhida.
- **A família vira história** (`/elenco` → `/familia`): a família é montada com
  personagens prontos (adultos, crianças e pets) e entra em histórias já
  escritas, trocando só os personagens.

## Rodar localmente

```bash
npm install
cp .env.example .env   # preencha VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

`npm run build` gera a versão de produção em `dist/`. Todo push na `main`
publica o site no GitHub Pages (`.github/workflows/deploy-pages.yml`).

## Estrutura

- `src/pages/`: páginas (home, modos, fluxo de criação, estúdio da família)
- `src/components/`: seções da home, cabeçalho, rodapé e componentes de UI
- `src/assets/brand/`: logo e a Nuvenzinha, mascote da marca
- `src/assets/exemplos/`: imagens de exemplo (o dragão de giz e a família)
- `src/lib/`: chamadas para as funções de IA
- `supabase/functions/`: funções `generate-character` e `generate-story`
- `docs/`: estratégia, experiência e arquitetura do produto

## Identidade

- Cores: papel creme `#FBF3E8`, azul-marinho `#0E1A55`, laranja `#D93912`,
  amarelo `#F7B21A`, azul `#1F6FEB` (tokens em `src/index.css`)
- Fontes: Shantell Sans (títulos) e Nunito (texto)
- Mascote: Nuvenzinha

## Estilos de personagem

O front envia `2d` (Ilustração), `3d` (3D fofinho) ou `crayon` (Giz de cera)
para `generate-character`. Depois de mudar os estilos, publique a função de novo:

```bash
supabase functions deploy generate-character
```
