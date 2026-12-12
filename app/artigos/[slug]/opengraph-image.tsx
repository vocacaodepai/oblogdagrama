import { articleBadge, articles, getArticleBySlug } from "@/lib/articles";
import { author } from "@/lib/author";
import { articleTheme } from "@/lib/coverTheme";
import { OG_SIZE, renderOgImage } from "@/lib/og";
import { formatDate } from "@/lib/seo";

export const alt = "Capa do artigo no Blog da Grama";
export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamic = "force-static";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  const title = article?.title ?? "O Blog da Grama";
  const theme = article ? articleTheme(article) : undefined;
  const label = article ? articleBadge(article).label : undefined;
  const eyebrow = article?.kind === "review" ? "Review" : label;
  const byline = article
    ? `Por ${article.author ?? author.name} · ${formatDate(article.date, "short")}`
    : undefined;

  return renderOgImage({ title, eyebrow, byline, color: theme?.color });
}
