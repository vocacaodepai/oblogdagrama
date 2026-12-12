/**
 * Padrão de capa dos artigos (dezembro/2026).
 *
 * Toda capa sai de um dos três moldes, escolhido sozinho pelo conteúdo do artigo:
 * - "foto": foto do assunto (Wikimedia, Pexels, Pixabay) preenchendo a caixa 16:9;
 * - "vitrine": arte de produto (`/images/products/`) inteira, numa vitrine clara com a cor da seção;
 * - "ilustrada": sem foto, a capa da marca com a cor e o ícone da seção.
 * Sobre os três vão os mesmos selos: seção (na cor dela), nota, loja e "Novo".
 * As rotinas não precisam fazer nada: basta preencher `coverImage` como antes.
 */
import type { Article } from "@/lib/types";
import { categories } from "@/lib/types";
import { isComparativo } from "@/lib/articles";

export type CoverIcon =
  | "bag"
  | "scale"
  | "blades"
  | "sprout"
  | "drop"
  | "bug"
  | "turf"
  | "tree"
  | "bulb";

export type CoverTheme = {
  key: string;
  label: string;
  /** Cor da seção: fundo do selo (texto branco, contraste AA) e da capa ilustrada. */
  color: string;
  /** Cor clara para a vitrine de produto e brilhos. */
  tint: string;
  icon: CoverIcon;
};

const THEMES: Record<string, Omit<CoverTheme, "key" | "label">> = {
  produtos: { color: "#B45309", tint: "#FDE9C8", icon: "bag" },
  comparativos: { color: "#9A3412", tint: "#FBDCCB", icon: "scale" },
  tipos: { color: "#15803D", tint: "#D3F3DC", icon: "blades" },
  plantio: { color: "#7C4A1E", tint: "#F1E0CC", icon: "sprout" },
  cuidados: { color: "#0E7490", tint: "#CDEFF6", icon: "drop" },
  problemas: { color: "#B91C1C", tint: "#FBD9D9", icon: "bug" },
  sintetica: { color: "#4D7C0F", tint: "#E3F5C2", icon: "turf" },
  paisagismo: { color: "#0F766E", tint: "#CCF1EC", icon: "tree" },
  "guias-e-dicas": { color: "#6D28D9", tint: "#E7DDFB", icon: "bulb" },
};

const FALLBACK = THEMES.tipos;

export function themeFor(key: string, label?: string): CoverTheme {
  const t = THEMES[key] ?? FALLBACK;
  const cat = categories.find((c) => c.slug === key);
  return { key, label: label ?? cat?.label ?? key, ...t };
}

/** Tema da capa de um artigo: comparativo tem tema próprio; os demais seguem a categoria. */
export function articleTheme(a: Article): CoverTheme {
  if (isComparativo(a)) return themeFor("comparativos", "Comparativo");
  return themeFor(a.category);
}

/** Loja do artigo de produto (para o selo da capa). */
export function articleStore(a: Article): "amazon" | "shopee" | undefined {
  if (a.store) return a.store;
  if (a.category !== "produtos") return undefined;
  if (a.content.includes("amazon.com.br/")) return "amazon";
  if (a.content.includes("s.shopee.com.br/") || a.content.includes("shopee.com.br/")) return "shopee";
  return undefined;
}

/** Publicado há até 2 dias (conta a partir do build, que roda a cada publicação). */
export function isNewArticle(a: Article, now = Date.now()): boolean {
  const t = Date.parse(`${a.date}T12:00:00-03:00`);
  return Number.isFinite(t) && now - t < 2.5 * 24 * 60 * 60 * 1000 && now >= t - 24 * 60 * 60 * 1000;
}

/** Molde da capa (o "ilustrada" também entra quando a foto do banco de imagens não vem). */
export function coverMold(a: Article): "foto" | "vitrine" {
  return a.coverImage?.url.startsWith("/images/products/") ? "vitrine" : "foto";
}
