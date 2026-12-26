import type { Metadata } from "next";
import Link from "next/link";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import { OG_IMAGE_PT } from "@/lib/og-image";

export const metadata: Metadata = {
  title: "Jogos com DLSS 5: 4 disponíveis e lista de anunciados",
  description:
    "NBA 2K27, Hogwarts Legacy, War Thunder e Where Winds Meet já têm DLSS 5 na RTX 50. Veja o driver de cada jogo e a lista dos anunciados.",
  alternates: {
    canonical: "/pt/dlss-5-jogos",
    languages: {
      en: "https://www.dlss5.net/dlss-5-games",
      "pt-BR": "https://www.dlss5.net/pt/dlss-5-jogos",
      de: "https://www.dlss5.net/de/dlss-5-spiele",
      "x-default": "https://www.dlss5.net/dlss-5-games",
    },
  },
  openGraph: {
    images: [OG_IMAGE_PT],
    title: "Jogos com DLSS 5: 4 disponíveis e lista de anunciados",
    description:
      "NBA 2K27, Hogwarts Legacy, War Thunder e Where Winds Meet já têm DLSS 5 na RTX 50. Veja o driver de cada jogo e a lista dos anunciados.",
    url: "https://www.dlss5.net/pt/dlss-5-jogos",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Jogos com DLSS 5: 4 disponíveis e lista de anunciados",
    description:
      "NBA 2K27, Hogwarts Legacy, War Thunder e Where Winds Meet já têm DLSS 5 na RTX 50. Veja o driver de cada jogo e a lista dos anunciados.",
  },
};

const NVIDIA_ANNOUNCEMENT = "https://nvidianews.nvidia.com/news/nvidia-dlss-5-delivers-ai-powered-breakthrough-in-visual-fidelity-for-games";
const NBA_SUPPORT = "https://support.nba2k.com/hc/en-us/articles/55077998389267-NBA-2K27-NVIDIA-DLSS-5";
const NBA_DRIVER = "https://www.nvidia.com/en-in/geforce/news/nba-2k27-dlss-5-3d-guided-neural-rendering-geforce-game-ready-driver/";

const RTX_GAMES_LIST = "https://www.nvidia.com/en-us/geforce/news/nvidia-rtx-games-engines-apps/";

type GameRow = { name: string; live?: boolean; platform?: string; driver?: string; source?: { label: string; href: string } };

const LIVE_PLATFORM = "PC local: RTX 50 desktop/notebook e RTX Spark. Na nuvem: GeForce NOW Ultimate.";

const games: GameRow[] = [
  { name: "NBA 2K27", live: true, platform: LIVE_PLATFORM, driver: "616.64 WHQL ou mais novo. Ative em Features → Video Settings → DLSS Neural Rendering.", source: { label: "Guia oficial 2K", href: NBA_SUPPORT } },
  { name: "Hogwarts Legacy", live: true, platform: LIVE_PLATFORM, driver: "621.14 WHQL ou mais novo. Disponível desde 5 de novembro.", source: { label: "NVIDIA (novembro)", href: "https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/" } },
  { name: "War Thunder", live: true, platform: LIVE_PLATFORM, driver: "621.14 WHQL ou mais novo. Disponível desde 12 de novembro.", source: { label: "NVIDIA (War Thunder)", href: "https://www.nvidia.com/en-us/geforce/news/war-thunder-dlss-5-3d-guided-neural-rendering-out-now/" } },
  { name: "Where Winds Meet", live: true, platform: LIVE_PLATFORM, driver: "621.24 WHQL ou mais novo. Disponível desde 23 de novembro (24 fora da América do Norte).", source: { label: "NVIDIA (Where Winds Meet)", href: "https://www.nvidia.com/en-us/geforce/news/where-winds-meet-dlss-5-3d-guided-neural-rendering-out-now/" } },
  { name: "Metro 2033 Redux e Metro: Last Light Redux", live: true, platform: "PC local: RTX 50. DLSS 5 no GeForce NOW ainda não confirmado.", driver: "Disponível desde 22 de outubro. Nas opções de vídeo, escolha DLSS e ative DLSS-NR.", source: { label: "TweakTown", href: "https://www.tweaktown.com/news/114252/metro-2033-redux-adds-official-dlss-5-support-as-part-of-its-next-gen-update/index.html" } },
  { name: "Assetto Corsa Rally", live: true, platform: "PC local: RTX 50. DLSS 5 no GeForce NOW ainda não confirmado.", driver: "Disponível desde 19 de novembro. Procure nas opções gráficas.", source: { label: "FramesGames", href: "https://framesgames.com/dlss-5-assetto-corsa-rally/" } },
  { name: "Assetto Corsa EVO", live: true, platform: "RTX 50 e, segundo o Notebookcheck, também RTX Spark e GeForce NOW Ultimate.", driver: "Disponível desde 9 de dezembro. Opções gráficas, seção Neural Rendering.", source: { label: "FramesGames", href: "https://framesgames.com/dlss-5-assetto-corsa-evo/" } },
  { name: "Atomic Heart: The CUBE", platform: "Anunciado para RTX 50, RTX Spark e GeForce NOW.", driver: "Anunciado em 10 de dezembro. O jogo ainda não tem data de lançamento.", source: { label: "NVIDIA (dezembro)", href: "https://www.nvidia.com/en-us/geforce/news/atomic-heart-the-cube-exodus-demo-geforce-rtx-geforce-now-rtx-spark-dlss/" } },
  { name: "AION 2" },
  { name: "Assassin's Creed Shadows" },
  { name: "Black State" },
  { name: "CINDER CITY" },
  { name: "Delta Force" },
  { name: "Justice" },
  { name: "NARAKA: BLADEPOINT" },
  { name: "NTE: Neverness to Everness" },
  { name: "Phantom Blade Zero" },
  { name: "Resident Evil Requiem" },
  { name: "Sea of Remnants" },
  { name: "Starfield" },
  { name: "The Elder Scrolls IV: Oblivion Remastered" },
];

const faqItems = [
  {
    question: "Quais jogos vão ter DLSS 5?",
    answer:
      "Oito jogos já têm DLSS 5 na RTX 50. A lista da NVIDIA traz quatro: NBA 2K27, Hogwarts Legacy, War Thunder e Where Winds Meet. Os estúdios também incluíram o recurso em Metro 2033 Redux, Metro: Last Light Redux, Assetto Corsa Rally e Assetto Corsa EVO. A NVIDIA também anunciou Starfield, Resident Evil Requiem, Assassin's Creed Shadows, Phantom Blade Zero, Delta Force e, em 10 de dezembro, Atomic Heart: The CUBE. Nenhum desses tem data para receber o recurso.",
  },
  {
    question: "DLSS 5 já está disponível nesses jogos?",
    answer:
      "Sim, em oito jogos com RTX 50: NBA 2K27, Metro 2033 Redux e Metro: Last Light Redux (22 de outubro), Hogwarts Legacy (5 de novembro), War Thunder (12 de novembro), Assetto Corsa Rally (19 de novembro), Where Winds Meet (23/24 de novembro, driver 621.24 WHQL) e Assetto Corsa EVO (9 de dezembro). Nos demais títulos anunciados, trate como anunciado ou pendente de verificação até aparecerem patch notes, driver e opção de menu.",
  },
  {
    question: "Um jogo com DLSS 5 funciona em qualquer RTX?",
    answer:
      "Não necessariamente. Suporte do jogo e suporte da GPU são coisas diferentes. Um jogo pode receber integração com DLSS 5, mas a opção pode depender da geração da placa e do driver.",
  },
];

export default function PtDlss5JogosPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="max-w-5xl mx-auto px-4 py-12">
        <nav className="text-sm text-muted-foreground mb-6">
          <Link href="/pt" className="hover:text-foreground transition-colors">
            DLSS 5 Checker
          </Link>
          <span className="mx-2">/</span>
          <span>Jogos</span>
        </nav>

        <header className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-blue-400 mb-3">
            Lista revisada em 26 de dezembro de 2026
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Jogos com DLSS 5: 4 disponíveis e lista de anunciados
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A lista oficial da NVIDIA traz quatro jogos com DLSS 5, e outros quatro receberam o recurso direto dos estúdios. Veja abaixo quais são, o driver que cada um pede e quais
            títulos a NVIDIA anunciou, mas ainda não receberam o recurso.
          </p>
        </header>

        <section className="mb-10 rounded-lg border border-green-500/30 bg-green-500/5 p-5">
          <h2 className="text-2xl font-bold mb-3">Resposta rápida</h2>
          <p className="text-foreground/80 leading-relaxed">
            Oito jogos têm DLSS 5 hoje. Na lista da NVIDIA estão NBA 2K27, Hogwarts Legacy, War Thunder e Where Winds Meet. Metro 2033 Redux, Metro: Last Light Redux, Assetto Corsa Rally e Assetto Corsa EVO também já têm. Você precisa de uma
            RTX 50 e de um driver recente: o 621.24 WHQL ou mais novo serve para os quatro da lista da NVIDIA. Os outros jogos da
            lista foram anunciados, mas ainda não receberam o recurso.
          </p>
          <p className="mt-3 text-foreground/80 leading-relaxed">
            Atualização de outubro de 2026: em 16 de outubro, a NVIDIA levou ao NBA 2K27 um
            modelo de DLSS 5 mais rápido, para RTX 50, notebooks RTX Spark e GeForce NOW. Segundo
            a NVIDIA, ele usa cerca de metade do tempo de GPU do modelo de setembro e cerca de 20%
            menos VRAM em 4K. Hogwarts Legacy recebeu DLSS 5 em 5 de novembro, War Thunder em 12 de novembro
            e Where Winds Meet em 23 de novembro. A RTX 40 continua sem data. <a href="https://www.nvidia.com/en-us/geforce/news/dlss-5-faster-ai-model-hogwarts-legacy-rtx-spark-laptops/" className="text-blue-400 hover:underline">Fonte: NVIDIA (outubro)</a>, <a href="https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/" className="text-blue-400 hover:underline">NVIDIA (novembro)</a>, <Link href="/games/hogwarts-legacy-dlss-5" className="text-blue-400 hover:underline">guia de Hogwarts Legacy (em inglês)</Link>.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Jogos com DLSS 5: disponíveis e anunciados</h2>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            A plataforma abaixo se refere ao DLSS 5, não a todas as versões do jogo.
            Em 26 de dezembro, conferimos todos os títulos na{" "}
            <a href={RTX_GAMES_LIST} className="text-blue-400 hover:underline">lista de jogos RTX da NVIDIA</a>{" "}
            (atualizada em 10 de dezembro): ela marca quatro jogos com DLSS 5. Os outros quatro disponíveis vêm dos próprios estúdios.
          </p>
          <p className="mb-2 text-sm text-muted-foreground">Deslize na horizontal para ver plataforma, driver e fontes. No teclado, coloque o foco na tabela e use as setas.</p>
          <div className="overflow-x-auto rounded-lg border border-border" tabIndex={0} role="region" aria-label="Tabela de jogos DLSS 5, role na horizontal para ver os detalhes">
            <table className="w-full min-w-[800px] text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th scope="col" className="sticky left-0 z-10 bg-background px-4 py-3 text-left font-semibold">Jogo</th>
                  <th className="px-4 py-3 text-left font-semibold">Status atual</th>
                  <th className="px-4 py-3 text-left font-semibold">Plataforma / GPU</th>
                  <th className="px-4 py-3 text-left font-semibold">Patch / driver</th>
                  <th className="px-4 py-3 text-left font-semibold">Fonte / verificação</th>
                </tr>
              </thead>
              <tbody>
                {games.map((game, index) => (
                  <tr key={game.name} className={`border-b border-border/50 ${index % 2 ? "bg-muted/15" : ""}`}>
                    <td className="sticky left-0 z-10 bg-background px-4 py-3 font-medium">{game.name}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full border px-2.5 py-1 text-xs ${game.live ? "border-green-500/30 bg-green-500/10 text-green-300" : "border-yellow-500/30 bg-yellow-500/10 text-yellow-300"}`}>
                        {game.live ? "Disponível em RTX 50" : "Anunciado"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{game.platform ?? "Versão para PC anunciada; placas ainda não detalhadas."}</td>
                    <td className="px-4 py-3 text-muted-foreground">{game.driver ?? "Ainda sem atualização com DLSS 5 e sem data."}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <a href={game.source?.href ?? NVIDIA_ANNOUNCEMENT} className="text-blue-400 hover:underline">{game.source?.label ?? "Anúncio NVIDIA"}</a>
                      {game.name === "NBA 2K27" && <> · <a href={NBA_DRIVER} className="text-blue-400 hover:underline">Driver</a></>}
                      <p className="mt-1"><time dateTime="2026-12-26">26 dez. 2026</time></p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10 rounded-lg border border-border p-5">
          <h2 className="text-2xl font-bold mb-4">Como verificar um jogo com DLSS 5</h2>
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <h3 className="font-semibold mb-1">1. Anúncio</h3>
              <p className="text-sm text-muted-foreground">
                A NVIDIA ou o estúdio cita o jogo publicamente.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">2. Patch notes</h3>
              <p className="text-sm text-muted-foreground">
                O jogo documenta o recurso em uma atualização.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">3. Driver</h3>
              <p className="text-sm text-muted-foreground">
                Driver ou NVIDIA App expõe o caminho de suporte.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">4. Configuração</h3>
              <p className="text-sm text-muted-foreground">
                O menu gráfico mostra a opção e a placa compatível.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Perguntas frequentes</h2>
          <div className="space-y-5">
            {faqItems.map((item) => (
              <div key={item.question}>
                <h3 className="font-semibold mb-1">{item.question}</h3>
                <p className="text-sm text-foreground/80 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Links úteis</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href="/games/nba-2k27-dlss-5"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">Guia do NBA 2K27</div>
              <p className="text-sm text-muted-foreground">
                Veja driver, caminho do menu, função do F9, RTX 40 e GeForce NOW no guia em inglês.
              </p>
            </Link>
            <Link
              href="/pt/dlss-5-quais-placas"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">Placas compatíveis</div>
              <p className="text-sm text-muted-foreground">
                Confirme se sua GPU entra no grupo confirmado, planejado, sem suporte oficial ou sem DLSS.
              </p>
            </Link>
            <Link
              href="/pt/dlss-5-confirmado"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">O que é DLSS 5?</div>
              <p className="text-sm text-muted-foreground">
                Compare imagens com e sem DLSS 5 e veja quanto ele custa em FPS.
              </p>
            </Link>
          </div>
        </section>

        <section className="text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-xl font-bold text-foreground mb-3">Fonte principal</h2>
          <p>
            Esta página usa o{" "}
            <a
              href="https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/"
              className="text-blue-400 hover:underline"
            >
              anúncio oficial do DLSS 5
            </a>{" "}
            e a{" "}
            <a
              href="https://www.nvidia.com/en-in/geforce/news/nba-2k27-dlss-5-3d-guided-neural-rendering-geforce-game-ready-driver/"
              className="text-blue-400 hover:underline"
            >
              nota do driver do NBA 2K27
            </a>{" "}
            como base; evita tratar vídeos de demonstração
            como comportamento final de cada jogo.
          </p>
        </section>
        <ArticleTrustBlock locale="pt" reviewedAt="2026-12-22" />
      </main>
    </>
  );
}
