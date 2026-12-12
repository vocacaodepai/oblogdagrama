import type React from "react";
import Link from "next/link";
import { type Article } from "@/lib/articles";
import { articleTheme, coverMold } from "@/lib/coverTheme";
import { formatDate, readingTime } from "@/lib/seo";
import { ArticleCover, SectionChip } from "./ArticleCover";

type Variant = "default" | "featured" | "horizontal" | "compact";

/**
 * Card de artigo em 4 variantes, todas com a capa padronizada (ArticleCover, caixa 16:9):
 * - default: vertical (grids)
 * - featured: destaque grande da home. Com foto, o texto fica sobre a foto; com arte de produto ou
 *   capa ilustrada, o texto vai num painel abaixo, para nunca cobrir o produto.
 * - horizontal: capa à esquerda + texto (secundários do hero, listas)
 * - compact: miniatura + título (sidebar)
 */
export function ArticleCard({
  article,
  variant = "default",
  priority = false,
  headingLevel = "h3",
  showExcerpt = true,
  className = "",
}: {
  article: Article;
  variant?: Variant;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
  showExcerpt?: boolean;
  className?: string;
}) {
  const Heading = headingLevel;
  const href = `/artigos/${article.slug}`;
  const theme = articleTheme(article);
  const minutes = readingTime(article.content);
  const meta = `${formatDate(article.date, "short")} · ${minutes} min de leitura`;

  if (variant === "featured") {
    const overlay = coverMold(article) === "foto" && !!article.coverImage;
    if (overlay) {
      return (
        <article
          className={`group relative isolate flex flex-col overflow-hidden rounded-2xl border border-border bg-ink text-white card-hover ${className}`}
        >
          <Link href={href} className="absolute inset-0 z-10" aria-label={article.title} />
          <div className="aspect-[4/3] flex-1 sm:aspect-[16/9] lg:aspect-auto lg:min-h-[22rem]">
            <ArticleCover article={article} size="hero" priority={priority} sizes="(max-width: 1024px) 100vw, 66vw" />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1a11]/95 via-[#0c1a11]/45 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 [text-shadow:0_1px_8px_rgb(0_0_0/0.45)] sm:p-8">
            <Heading className="max-w-3xl font-display text-2xl font-bold leading-[1.1] tracking-tight sm:text-4xl">
              {article.title}
            </Heading>
            {showExcerpt && (
              <p className="mt-3 hidden max-w-2xl text-sm leading-relaxed text-white/85 sm:line-clamp-2 sm:block sm:text-base">
                {article.excerpt}
              </p>
            )}
            <p className="mt-4 text-xs text-white/75">{meta}</p>
          </div>
        </article>
      );
    }
    return (
      <article
        className={`group relative isolate flex flex-col overflow-hidden rounded-2xl border border-border bg-surface card-hover ${className}`}
      >
        <Link href={href} className="absolute inset-0 z-10" aria-label={article.title} />
        <div className="aspect-[16/9] w-full lg:aspect-auto lg:min-h-[16rem] lg:flex-1">
          <ArticleCover article={article} size="hero" priority={priority} sizes="(max-width: 1024px) 100vw, 66vw" />
        </div>
        <div className="border-t-4 p-5 sm:p-7" style={{ borderTopColor: theme.color }}>
          <Heading className="max-w-3xl font-display text-2xl font-bold leading-[1.1] tracking-tight transition group-hover:text-accent sm:text-3xl">
            {article.title}
          </Heading>
          {showExcerpt && (
            <p className="mt-2.5 line-clamp-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{article.excerpt}</p>
          )}
          <p className="mt-3 text-xs text-muted">{meta}</p>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="group flex gap-3">
        <Link
          href={href}
          className="relative block aspect-[16/9] w-24 shrink-0 overflow-hidden rounded-lg border border-border"
          tabIndex={-1}
          aria-hidden="true"
        >
          <ArticleCover article={article} size="thumb" sizes="96px" />
        </Link>
        <div className="min-w-0">
          <span className="theme-ink text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ "--t": theme.color } as React.CSSProperties}>
            {theme.label}
          </span>
          <Heading className="mt-0.5 line-clamp-2 font-display text-[15px] font-semibold leading-snug">
            <Link href={href} className="transition hover:text-accent">
              {article.title}
            </Link>
          </Heading>
          <p className="mt-1 text-[11px] text-muted">{minutes} min</p>
        </div>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="group grid grid-cols-[42%_1fr] overflow-hidden rounded-xl border border-border bg-surface card-hover">
        <Link href={href} className="relative block h-full min-h-[120px] overflow-hidden" tabIndex={-1} aria-hidden="true">
          <ArticleCover article={article} size="thumb" sizes="(max-width: 1024px) 42vw, 170px" />
        </Link>
        <div className="flex flex-col justify-center gap-1.5 p-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <SectionChip theme={theme} size="sm" />
          </div>
          <Heading className="line-clamp-3 font-display text-base font-semibold leading-snug">
            <Link href={href} className="transition group-hover:text-accent">
              {article.title}
            </Link>
          </Heading>
          <p className="text-[11px] text-muted">
            {formatDate(article.date, "short")} · {minutes} min
          </p>
        </div>
      </article>
    );
  }

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface card-hover"
      data-product-category={article.productCategory ?? article.guideSubcategory}
      data-product-subcategory={article.productSubcategory}
      data-review-tool={article.review?.tool}
    >
      <Link href={href} className="relative block aspect-[16/9] w-full overflow-hidden" tabIndex={-1} aria-hidden="true">
        <ArticleCover
          article={article}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <Heading className="line-clamp-3 font-display text-lg font-semibold leading-snug tracking-tight">
          <Link href={href} className="transition after:absolute after:inset-0 group-hover:text-accent">
            {article.title}
          </Link>
        </Heading>
        {showExcerpt && <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>}
        <p className="text-xs text-muted">{meta}</p>
      </div>
    </article>
  );
}
