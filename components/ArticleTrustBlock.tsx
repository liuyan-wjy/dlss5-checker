import Link from "next/link";

interface ArticleTrustBlockProps {
  locale?: "en" | "pt";
  reviewedAt: string;
}

const copy = {
  en: {
    title: "Sources, review status, and related pages",
    byline: "Author: ",
    lastChecked: "Last checked",
    reviewNote: "Reviewed against primary NVIDIA sources and corrected when launch documentation changes.",
    primarySources: "Primary sources",
    changeTitle: "What would change this answer",
    change:
      "A new NVIDIA launch post, driver note, game patch note, or official supported-hardware table can change the status labels on this page.",
    related: "Related pages",
    sourceOne: "NVIDIA DLSS 5 release and setup guide",
    sourceTwo: "NVIDIA DLSS technology and supported hardware",
    evidence: "DLSS 5 Evidence Tracker",
    cards: "Supported GPU list",
  },
  pt: {
    title: "Fontes, revisão e páginas relacionadas",
    byline: "Autor: ",
    lastChecked: "Última verificação em",
    reviewNote: "Revisado contra fontes primárias da NVIDIA e corrigido quando a documentação muda.",
    primarySources: "Fontes principais",
    changeTitle: "O que mudaria esta resposta",
    change:
      "Uma nova publicação da NVIDIA, nota de driver, patch de jogo ou tabela oficial de hardware pode mudar os status desta página.",
    related: "Páginas relacionadas",
    sourceOne: "Lançamento e configuração do NVIDIA DLSS 5",
    sourceTwo: "Tecnologia DLSS e hardware suportado",
    evidence: "O que é DLSS 5 e como funciona",
    cards: "Lista de GPUs suportadas",
  },
} as const;

export default function ArticleTrustBlock({ locale = "en", reviewedAt }: ArticleTrustBlockProps) {
  const t = copy[locale];
  const reviewDate = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${reviewedAt}T00:00:00Z`));
  const evidenceHref = locale === "pt" ? "/pt/dlss-5-confirmado" : "/dlss-5-evidence-tracker";
  const cardsHref = locale === "pt" ? "/pt/dlss-5-quais-placas" : "/dlss-5-supported-cards";

  return (
    <section className="mt-12 rounded-lg border border-border p-5 text-sm">
      <h2 className="mb-2 text-xl font-bold">{t.title}</h2>
      <p className="author mb-1 font-medium text-foreground/90">
        {t.byline}
        <Link href="/about" rel="author" title="About the author, liuyan-wjy" className="text-blue-400 hover:underline">
          liuyan-wjy
        </Link>
      </p>
      <p className="mb-5 text-muted-foreground">
        {t.lastChecked} <time dateTime={reviewedAt}>{reviewDate}</time>. {t.reviewNote}
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <h3 className="mb-2 font-semibold">{t.primarySources}</h3>
          <div className="sm:space-y-2">
            <a
              href="https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/"
              className="flex min-h-11 items-center text-blue-400 hover:underline sm:block sm:min-h-0"
            >
              {t.sourceOne}
            </a>
            <a
              href="https://www.nvidia.com/en-us/geforce/technologies/dlss/"
              className="flex min-h-11 items-center text-blue-400 hover:underline sm:block sm:min-h-0"
            >
              {t.sourceTwo}
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-2 font-semibold">{t.changeTitle}</h3>
          <p className="leading-relaxed text-muted-foreground">{t.change}</p>
        </div>

        <div>
          <h3 className="mb-2 font-semibold">{t.related}</h3>
          <div className="sm:space-y-2">
            <Link href={evidenceHref} className="flex min-h-11 items-center text-blue-400 hover:underline sm:block sm:min-h-0">
              {t.evidence}
            </Link>
            <Link href={cardsHref} className="flex min-h-11 items-center text-blue-400 hover:underline sm:block sm:min-h-0">
              {t.cards}
            </Link>
            <Link href="/editorial-policy" className="flex min-h-11 items-center text-blue-400 hover:underline sm:block sm:min-h-0">
              {locale === "pt" ? "Política editorial (em inglês)" : "Editorial Policy"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
