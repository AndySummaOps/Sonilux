import type { Metadata } from "next"
import { Download } from "lucide-react"
import { assetPath } from "@/lib/asset-path"
import { termsArticles, termsIntro } from "@/lib/terms"

// Zelfde adres als op de oude website, zodat bestaande links blijven werken.
export const metadata: Metadata = {
  title: "Algemene voorwaarden",
  description:
    "De algemene voorwaarden van Sonilux en Sonilux Verhuur voor offertes, diensten en de verhuur van materialen.",
}

export default function AlgemeneVoorwaardenPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">Voorwaarden</p>
      <h1 className="mt-4 text-balance font-heading text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
        Algemene voorwaarden
      </h1>
      <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">{termsIntro}</p>
      <a
        href={assetPath("/documenten/algemene-voorwaarden-sonilux.pdf")}
        download
        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
      >
        <Download className="size-4" aria-hidden="true" />
        Download als pdf
      </a>

      <nav aria-label="Inhoudsopgave" className="mt-12 rounded-lg border border-border bg-card/40 p-6">
        <h2 className="text-sm font-semibold text-foreground">Inhoud</h2>
        <ol className="mt-4 grid gap-x-8 gap-y-2.5 text-sm text-muted-foreground sm:grid-cols-2">
          {termsArticles.map((article) => (
            <li key={article.number} className="flex gap-2">
              <span className="w-5 shrink-0 tabular-nums">{article.number}.</span>
              <a
                href={`#artikel-${article.number}`}
                className="transition-colors hover:text-foreground"
              >
                {article.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-12 flex flex-col gap-12">
        {termsArticles.map((article) => (
          <section
            key={article.number}
            id={`artikel-${article.number}`}
            className="flex scroll-mt-28 flex-col gap-4"
          >
            <h2 className="font-heading text-xl font-semibold text-foreground">
              Artikel {article.number}. {article.title}
            </h2>
            {article.intro && (
              <p className="text-pretty leading-relaxed text-muted-foreground">{article.intro}</p>
            )}
            {article.clauses.map((clause) => (
              <div key={clause.number} className="flex gap-3 leading-relaxed text-muted-foreground">
                <span className="w-12 shrink-0 tabular-nums text-foreground">{clause.number}</span>
                <p className="min-w-0 text-pretty wrap-break-word">{clause.text}</p>
              </div>
            ))}
          </section>
        ))}
      </div>

      <p className="mt-12 border-t border-border/60 pt-6 text-sm text-muted-foreground">
        Algemene voorwaarden gedeponeerd bij de Kamer van Koophandel.
      </p>
    </div>
  )
}
