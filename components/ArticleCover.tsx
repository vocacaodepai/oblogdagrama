import type { Article } from "@/lib/types";
import { type CoverTheme, articleStore, articleTheme, isNewArticle } from "@/lib/coverTheme";
import { CoverImage } from "./CoverImage";
import { CoverIcon } from "./CoverIcon";

/** Selo da seção, na cor dela (mesmo selo em toda capa do site). */
export function SectionChip({ theme, size = "md" }: { theme: CoverTheme; size?: "sm" | "md" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md font-semibold uppercase tracking-[0.08em] text-white shadow-sm ${
        size === "sm" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-1 text-[11px]"
      }`}
      style={{ backgroundColor: theme.color }}
    >
      <CoverIcon name={theme.icon} className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} strokeWidth={2.2} />
      {theme.label}
    </span>
  );
}

export function ScoreBadge({ score }: { score: number }) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-md bg-ink/85 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm"
      title="Nota editorial de 0 a 10"
    >
      <span className="text-[#BEF264]">★</span>
      {score.toFixed(1).replace(".", ",")}
    </span>
  );
}

function StoreBadge({ store }: { store: "amazon" | "shopee" }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-semibold text-[#1f2937] shadow-sm">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: store === "shopee" ? "#EE4D2D" : "#FF9900" }}
      />
      {store === "shopee" ? "Shopee" : "Amazon"}
    </span>
  );
}

export function NewBadge() {
  return (
    <span className="inline-flex items-center rounded-md bg-[#BEF264] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#1a2e05] shadow-sm">
      Novo
    </span>
  );
}

/**
 * Capa padronizada de um artigo: caixa 16:9, um dos três moldes (foto, vitrine de produto ou
 * ilustrada) e os selos de sempre nos mesmos cantos: seção em cima à esquerda, nota em cima à
 * direita, loja e "Novo" embaixo à esquerda.
 */
export function ArticleCover({
  article,
  size = "card",
  priority = false,
  sizes,
  alt = "",
  badges = true,
  className = "",
}: {
  article: Article;
  /** card/hero: selos completos; thumb: sem selos (miniatura). */
  size?: "card" | "hero" | "thumb";
  priority?: boolean;
  sizes?: string;
  alt?: string;
  badges?: boolean;
  className?: string;
}) {
  const theme = articleTheme(article);
  const score = article.review?.score ?? article.productScore;
  const store = articleStore(article);
  const fresh = isNewArticle(article);
  const show = badges && size !== "thumb";

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <CoverImage
        query={article.imageQuery}
        seed={article.seed}
        alt={alt}
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        priority={priority}
        sizes={sizes}
        showCredit={false}
        override={article.coverImage}
        label={show ? undefined : theme.label}
        theme={theme}
      />
      {show && (
        <>
          <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5">
            <SectionChip theme={theme} size={size === "hero" ? "md" : "sm"} />
          </span>
          {typeof score === "number" && (
            <span className="pointer-events-none absolute right-3 top-3">
              <ScoreBadge score={score} />
            </span>
          )}
          {(store || fresh) && size !== "hero" && (
            <span className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5">
              {fresh && <NewBadge />}
              {store && <StoreBadge store={store} />}
            </span>
          )}
        </>
      )}
    </div>
  );
}

export { StoreBadge };
