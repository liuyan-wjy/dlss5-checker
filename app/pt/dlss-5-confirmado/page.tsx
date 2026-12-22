import type { Metadata } from "next";
import Link from "next/link";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import ComparisonSlider, { type ComparisonSliderProps } from "@/components/ComparisonSlider";
import FpsChart from "@/components/FpsChart";
import { HOGWARTS_COMPARISONS, WHERE_WINDS_MEET_COMPARISONS } from "@/lib/comparisons";
import { OG_IMAGE_PT } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/pt/dlss-5-confirmado";
const TITLE = "O que é DLSS 5? Como funciona, placas e jogos";
const DESCRIPTION =
  "DLSS 5 usa IA para refazer a luz e os materiais do jogo em tempo real. Veja imagens com e sem, quanto custa em FPS e quais placas e jogos funcionam.";
const REVIEWED = "2026-12-22";

const SOURCES = {
  nvidia: "https://www.nvidia.com/pt-br/geforce/news/dlss-5-3d-guided-neural-rendering/",
  games: "https://www.nvidia.com/en-us/geforce/news/nvidia-rtx-games-engines-apps/",
  dsoHogwarts: "https://www.dsogaming.com/articles/hogwarts-legacy-nvidia-dlss-5-benchmarks-comparisons/",
  tomsGuide:
    "https://www.tomsguide.com/computing/gpus/i-tested-dlss-5-on-two-graphically-demanding-games-the-results-are-impressive-but-theres-a-huge-tradeoff",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/pt/dlss-5-confirmado",
    languages: {
      en: "https://www.dlss5.net/dlss-5-neural-rendering",
      "pt-BR": PAGE_URL,
    },
  },
  openGraph: {
    images: [OG_IMAGE_PT],
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    locale: "pt_BR",
    url: PAGE_URL,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE_PT.url] },
};

function ptSlider(base: ComparisonSliderProps, scene: string, caption: string): ComparisonSliderProps {
  return {
    ...base,
    locale: "pt",
    beforeLabel: "Sem DLSS 5",
    afterLabel: "Com DLSS 5",
    beforeAlt: `${scene}, sem DLSS 5`,
    afterAlt: `${scene}, com DLSS 5`,
    caption,
    attribution: {
      ...base.attribution,
      sourceLabel: "NVIDIA (imagem oficial de divulgação)",
      date: "5 de novembro de 2026",
      gpu: "GeForce RTX Série 50",
      copyrightNotice: "© 2026 NVIDIA Corporation e respectivas editoras. Imagens oficiais reproduzidas sem alteração.",
    },
  };
}

const hogwarts = ptSlider(
  HOGWARTS_COMPARISONS[0],
  "Praça de Hogsmeade em Hogwarts Legacy",
  "Hogwarts Legacy, praça de Hogsmeade: repare nas pedras do chão, que ganham contorno, e no céu atrás dos telhados, que deixa de estourar no branco.",
);
const winds = ptSlider(
  WHERE_WINDS_MEET_COMPARISONS[1],
  "Floresta de bambu com pedras cobertas de musgo em Where Winds Meet",
  "Where Winds Meet, floresta de bambu: as folhas ganham sombra própria em vez de virar uma mancha verde, e a névoa atrás das pedras diminui.",
);

const steps = [
  { title: "O jogo desenha o quadro", text: "Personagens, cenário, texturas e luz saem do motor do jogo, como sempre." },
  { title: "A IA recebe esse quadro", text: "Ela lê as cores da imagem e os vetores de movimento, que dizem para onde cada coisa está indo." },
  { title: "Luz e materiais são refeitos", text: "Pele, cabelo, tecido, pedra e folhas recebem uma iluminação mais realista." },
  { title: "O quadro final vai para a tela", text: "O modelo usa o movimento do jogo para manter a imagem estável de um quadro para o outro." },
];

const versions = [
  { name: "DLSS 4.5", goal: "Mais FPS", how: "Aumenta a resolução e cria quadros extras", cards: "Toda RTX tem ao menos parte dos recursos" },
  { name: "DLSS 5", goal: "Imagem mais realista", how: "Refaz luz e materiais de cada quadro", cards: "RTX 50 e RTX Spark" },
];

const cards = [
  { name: "RTX 50 (desktop e notebook)", status: "Funciona", tone: "text-green-400", note: "Da RTX 5050 à RTX 5090." },
  { name: "Notebooks RTX Spark", status: "Funciona", tone: "text-green-400", note: "Suporte incluído em outubro de 2026." },
  { name: "RTX 40", status: "Planejado", tone: "text-yellow-300", note: "Está nos planos da NVIDIA, sem data." },
  { name: "RTX 30 e RTX 20", status: "Não", tone: "text-red-400", note: "Continuam com outros recursos do DLSS." },
  { name: "GTX, AMD e Intel", status: "Não", tone: "text-red-400", note: "O DLSS exige uma placa GeForce RTX." },
];

const liveGames = [
  { name: "NBA 2K27", since: "4 de setembro de 2026" },
  { name: "Hogwarts Legacy", since: "5 de novembro de 2026" },
  { name: "War Thunder", since: "12 de novembro de 2026" },
  { name: "Where Winds Meet", since: "24 de novembro de 2026" },
];

const faqItems = [
  {
    question: "O DLSS 5 aumenta o FPS?",
    answer:
      "Não. Ele melhora a imagem e reduz o FPS. Em testes publicados em 4K, a queda foi de 42% a 43% em três jogos com placas RTX 5080 e 5090. Quem aumenta o FPS são o Super Resolution e o Multi Frame Generation, que podem ficar ligados junto com o DLSS 5.",
  },
  {
    question: "O DLSS 5 é só um filtro de imagem?",
    answer:
      "Não é um filtro comum de nitidez ou brilho. Ele usa os vetores de movimento do jogo, trata materiais diferentes de formas diferentes e precisa ser incluído pelo estúdio, que controla a intensidade e as áreas onde o efeito aparece.",
  },
  {
    question: "O DLSS 5 já foi lançado?",
    answer:
      "Sim. Ele chegou em 4 de setembro de 2026 no Brasil, junto com o NBA 2K27. Hoje também está em Hogwarts Legacy, War Thunder e Where Winds Meet.",
  },
  {
    question: "Minha RTX 4060 vai rodar DLSS 5?",
    answer:
      "Ainda não roda. A NVIDIA diz que pretende levar o DLSS 5 à Série 40, mas em 22 de dezembro de 2026 não havia data. Enquanto isso, a RTX 4060 usa DLSS 4.5 com Super Resolution e geração de quadros.",
  },
  {
    question: "Preciso baixar o DLSS 5?",
    answer:
      "Não existe um instalador separado. O recurso vem na atualização do jogo e precisa de um driver recente da NVIDIA. Depois é só ativar a opção Neural Rendering no menu gráfico.",
  },
];

export default function PtOQueEDlss5Page() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      inLanguage: "pt-BR",
      dateModified: REVIEWED,
      mainEntityOfPage: PAGE_URL,
      image: [`https://www.dlss5.net${OG_IMAGE_PT.url}`, `https://www.dlss5.net${hogwarts.afterSrc}`, `https://www.dlss5.net${winds.afterSrc}`],
      author: { "@type": "Person", name: "liuyan-wjy", url: "https://www.dlss5.net/about" },
      publisher: { "@type": "Organization", name: "DLSS 5 Checker", url: "https://www.dlss5.net" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "DLSS 5 Checker", item: "https://www.dlss5.net/pt" },
        { "@type": "ListItem", position: 2, name: "O que é DLSS 5", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <nav aria-label="Navegação estrutural" className="mb-6 text-sm text-muted-foreground">
        <Link href="/pt" className="hover:text-foreground">DLSS 5 Checker</Link>
        <span className="mx-2">/</span>
        <span>O que é DLSS 5</span>
      </nav>

      <header className="mb-8">
        <p className="mb-3 text-sm font-semibold text-blue-400">
          Atualizado em <time dateTime={REVIEWED}>22 de dezembro de 2026</time>
        </p>
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          O que é DLSS 5 e o que ele muda nos seus jogos
        </h1>
        <p className="text-lg leading-relaxed text-foreground/85">
          <strong>DLSS 5 é a tecnologia da NVIDIA que usa inteligência artificial para refazer a luz e os materiais de um
          jogo em tempo real.</strong> As versões anteriores serviam para ganhar FPS. Esta serve para deixar a imagem mais
          realista, e custa FPS. Funciona em placas RTX 50 e notebooks RTX Spark, em quatro jogos.
        </p>
        <nav aria-label="Nesta página" className="mt-5 flex flex-wrap gap-2 text-sm">
          {[
            ["#imagens", "Com e sem DLSS 5"],
            ["#como-funciona", "Como funciona"],
            ["#fps", "Quanto custa em FPS"],
            ["#placas", "Placas"],
            ["#jogos", "Jogos"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 hover:border-blue-400 hover:text-blue-400">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section id="imagens" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">A diferença na imagem: com e sem DLSS 5</h2>
        <p className="leading-relaxed text-foreground/80">
          Arraste a barra para comparar. As cenas foram escolhidas pela NVIDIA, então mostram o recurso em um bom momento.
        </p>
        <ComparisonSlider {...hogwarts} priority />
        <ComparisonSlider {...winds} />
        <p className="leading-relaxed text-foreground/80">
          Medimos os pixels dessas duas cenas: o detalhe fino subiu 33% em Hogsmeade e 26% na floresta, e as áreas mais
          claras ficaram menos estouradas. O brilho médio quase não mudou. De longe a diferença é bem menor. Veja mais cenas
          e mapas de calor na{" "}
          <Link href="/dlss-5-comparison" className="text-blue-400 hover:underline">comparação completa (em inglês)</Link>.
        </p>
      </section>

      <section id="como-funciona" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">Como o DLSS 5 funciona</h2>
        <p className="mb-5 leading-relaxed text-foreground/80">
          O nome oficial é Renderização Neural Guiada por 3D. A IA não inventa a cena a partir de um texto: ela parte do
          quadro que o jogo já desenhou.
        </p>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-lg border border-border p-4">
              <span aria-hidden="true" className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/15 text-sm font-bold text-blue-400">
                {index + 1}
              </span>
              <h3 className="mb-1 font-semibold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 leading-relaxed text-foreground/80">
          O estúdio decide a intensidade e pode proteger áreas como o rosto dos personagens. Em Where Winds Meet, o próprio
          jogador também ajusta tom, estrutura e personagens.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">DLSS 5 e DLSS 4.5: qual a diferença?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {versions.map((version) => (
            <div key={version.name} className="rounded-lg border border-border p-5">
              <h3 className="mb-3 text-lg font-bold">{version.name}</h3>
              <dl className="space-y-2 text-sm leading-relaxed">
                <div><dt className="inline font-semibold">Objetivo: </dt><dd className="inline text-foreground/80">{version.goal}</dd></div>
                <div><dt className="inline font-semibold">O que faz: </dt><dd className="inline text-foreground/80">{version.how}</dd></div>
                <div><dt className="inline font-semibold">Placas: </dt><dd className="inline text-foreground/80">{version.cards}</dd></div>
              </dl>
            </div>
          ))}
        </div>
        <p className="mt-4 leading-relaxed text-foreground/80">
          Um não substitui o outro. Dá para ligar o DLSS 5 pela imagem e usar o DLSS 4.5 para recuperar parte do FPS.{" "}
          <Link href="/pt/dlss-5-vs-dlss-4-5" className="text-blue-400 hover:underline">Veja a comparação entre as versões</Link>.
        </p>
      </section>

      <section id="fps" className="mb-12 scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-bold">Quanto FPS o DLSS 5 tira</h2>
        <p className="leading-relaxed text-foreground/80">
          Nestes três testes, o jogo perdeu pouco mais de 40% do FPS. É muito, e por isso faz mais sentido em jogos em que
          você tem FPS sobrando.
        </p>
        <FpsChart
          chart={{
            caption: "Testes publicados em 4K, DLSS Qualidade, sem geração de quadros",
            unit: "FPS",
            offLabel: "Sem DLSS 5",
            onLabel: "Com DLSS 5",
            rows: [
              { label: "Hogwarts Legacy, área inicial · RTX 5090", off: 173, on: 100 },
              { label: "Where Winds Meet · RTX 5080", off: 113, on: 66 },
              { label: "War Thunder · RTX 5080", off: 98, on: 56 },
            ],
          }}
        />
        <p className="text-sm leading-relaxed text-muted-foreground">
          Fontes: <a href={SOURCES.dsoHogwarts} className="text-blue-400 hover:underline">DSOGaming</a> (Hogwarts Legacy) e{" "}
          <a href={SOURCES.tomsGuide} className="text-blue-400 hover:underline">Tom&apos;s Guide</a> (Where Winds Meet e War
          Thunder). Os testes são desses sites, não nossos.
        </p>
      </section>

      <section id="placas" className="mb-12 scroll-mt-24">
        <h2 className="mb-4 text-2xl font-bold">Quais placas rodam DLSS 5</h2>
        <ul className="divide-y divide-border rounded-lg border border-border">
          {cards.map((card) => (
            <li key={card.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 p-4">
              <span className="font-medium">{card.name}</span>
              <strong className={card.tone}>{card.status}</strong>
              <span className="w-full text-sm text-muted-foreground">{card.note}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 leading-relaxed text-foreground/80">
          Sem uma RTX 50, dá para jogar pela nuvem no plano GeForce NOW Ultimate, que roda em servidores da NVIDIA.{" "}
          <Link href="/pt/dlss-5-quais-placas" className="text-blue-400 hover:underline">Procure a sua placa na lista completa</Link>.
        </p>
      </section>

      <section id="jogos" className="mb-12 scroll-mt-24">
        <h2 className="mb-4 text-2xl font-bold">Jogos que já têm DLSS 5</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {liveGames.map((game) => (
            <li key={game.name} className="rounded-lg border border-border p-4">
              <strong className="block">{game.name}</strong>
              <span className="text-sm text-muted-foreground">Desde {game.since}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 leading-relaxed text-foreground/80">
          O driver Game Ready 621.24 WHQL ou mais novo serve para os quatro. Starfield, Resident Evil Requiem e outros foram
          anunciados, mas ainda não receberam o recurso.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/pt/como-ativar-dlss-5" className="inline-flex min-h-11 items-center rounded-md bg-blue-600 px-4 font-semibold text-white hover:bg-blue-700">
            Como ativar em cada jogo
          </Link>
          <Link href="/pt/dlss-5-jogos" className="inline-flex min-h-11 items-center rounded-md border border-border px-4 font-semibold hover:border-blue-400">
            Lista de jogos com DLSS 5
          </Link>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Perguntas frequentes</h2>
        <div className="space-y-5">
          {faqItems.map((item) => (
            <div key={item.question}>
              <h3 className="mb-1 font-semibold">{item.question}</h3>
              <p className="leading-relaxed text-foreground/80">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-sm leading-relaxed text-muted-foreground">
        Fontes oficiais:{" "}
        <a href={SOURCES.nvidia} className="text-blue-400 hover:underline">lançamento do DLSS 5 (NVIDIA Brasil)</a> e{" "}
        <a href={SOURCES.games} className="text-blue-400 hover:underline">lista de jogos RTX da NVIDIA</a>.
      </p>
      <ArticleTrustBlock locale="pt" reviewedAt={REVIEWED} />
    </main>
  );
}
