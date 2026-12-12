import type React from "react";
import { getPexelsImage } from "@/lib/pexels";
import { getPixabayImage } from "@/lib/pixabay";
import { type CoverTheme, themeFor } from "@/lib/coverTheme";
import { CoverIcon } from "./CoverIcon";

export type CoverOverride = {
  url: string;
  width: number;
  height: number;
  credit: string;
  creditUrl: string;
  /** Legado: toda capa preenche a caixa (object-cover). Foto de produto precisa chegar enquadrada em 16:9. */
  fit?: "cover" | "contain";
};

/**
 * Capa ilustrada (molde "ilustrada"): sem foto adequada, a capa leva a cor e o ícone da seção,
 * com a linha de grama da marca no rodapé. Antes era um gradiente escuro vazio.
 */
function FallbackCover({
  seed,
  className,
  label,
  theme,
}: {
  seed: number;
  className?: string;
  label?: string;
  theme?: CoverTheme;
}) {
  const t = theme ?? themeFor("tipos", label);
  const id = `cover-${t.key}-${seed}`;
  // Linha de grama: lâminas de alturas variadas, sempre iguais para o mesmo artigo.
  const blades = Array.from({ length: 34 }, (_, i) => {
    const h = 18 + ((seed * 7 + i * 13) % 23);
    const x = i * 12 - 4;
    return `M${x} 240 Q${x + 3} ${240 - h * 0.6} ${x + 6 + ((i + seed) % 3)} ${240 - h} Q${x + 7} ${240 - h * 0.5} ${x + 10} 240Z`;
  }).join(" ");
  return (
    <div
      className={`relative overflow-hidden ${className ?? ""}`}
      style={{ backgroundColor: t.color }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={id} cx="78%" cy="18%" r="85%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
          </radialGradient>
        </defs>
        <rect width="400" height="240" fill={`url(#${id})`} />
        <path d={blades} transform="translate(0 -15)" fill="#000000" fillOpacity="0.14" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <CoverIcon name={t.icon} className="h-[42%] w-auto text-white/90 drop-shadow-sm" strokeWidth={1.3} />
      </div>
      {label && (
        <span className="absolute bottom-[7%] left-[5%] font-display text-[11px] font-semibold sm:text-xs uppercase tracking-[0.14em] text-white/80">
          {label}
        </span>
      )}
    </div>
  );
}

/**
 * Capa do artigo: Pexels → Pixabay → gradiente. Sempre com width/height
 * (evita CLS) e crédito visível da foto (licença). `priority` marca a imagem
 * principal da página (LCP).
 */
export async function CoverImage({
  query,
  seed,
  alt,
  className,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  showCredit = true,
  creditPlacement = "overlay",
  label,
  override,
  theme,
}: {
  query: string;
  seed: number;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  showCredit?: boolean;
  /** Crédito sobre a foto (cards) ou abaixo dela (página de artigo, para não parecer anúncio). */
  creditPlacement?: "overlay" | "below";
  /** Texto pequeno impresso no fallback (ex.: categoria). */
  label?: string;
  /** Foto real do produto (self-hosted), usada no lugar do banco de imagens quando presente. */
  override?: CoverOverride;
  /** Cor e ícone da seção (capa ilustrada e vitrine de produto). */
  theme?: CoverTheme;
}) {
  const photo = override ?? (await getPexelsImage(query, seed)) ?? (await getPixabayImage(query, seed));

  if (!photo) {
    const fb = <FallbackCover seed={seed} className={creditPlacement === "below" ? "aspect-[16/9] w-full rounded-xl" : className} label={label} theme={theme} />;
    return creditPlacement === "below" ? <div className={className ?? ""}>{fb}</div> : fb;
  }

  // Molde "vitrine": arte de produto (capa de comparativo, foto do fabricante ou do anúncio) aparece inteira,
  // sem corte nem zoom, como um quadro sobre um fundo claro na cor da seção. Assim toda capa de produto
  // tem o mesmo enquadramento, qualquer que seja a cor de fundo da arte.
  const productArt = !!override && override.url.startsWith("/images/products/");
  const vt = theme ?? themeFor("produtos");
  const imgProps = {
    src: photo.url,
    width: photo.width,
    height: photo.height,
    sizes,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    fetchPriority: priority ? ("high" as const) : ("auto" as const),
    decoding: priority ? ("sync" as const) : ("async" as const),
  };
  const img = productArt ? (
    <div
      className="vitrine relative flex h-full w-full items-center justify-center p-[4%]"
      style={{ "--tint": vt.tint, "--t": vt.color } as React.CSSProperties}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        {...imgProps}
        alt={alt}
        className="relative max-h-full w-auto max-w-full rounded-[6px] object-contain shadow-[0_10px_24px_-12px_rgb(15_42_26/0.45)]"
      />
    </div>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...imgProps} alt={alt} className="h-full w-full object-cover" />
  );
  const creditText = override ? `Foto: ${override.credit}` : `Foto: ${(photo as { photographer: string; source: string }).photographer} / ${(photo as { photographer: string; source: string }).source}`;
  const creditHref = override ? override.creditUrl : (photo as { photographerUrl: string }).photographerUrl;
  const credit = showCredit ? (
    <a
      href={creditHref}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className={
        creditPlacement === "below"
          ? "mt-2 block font-mono text-[11px] text-muted transition hover:text-foreground"
          : "absolute bottom-1.5 right-2 rounded bg-ink/60 px-1.5 py-0.5 font-mono text-[10px] text-white/75 backdrop-blur-sm transition hover:text-white"
      }
    >
      {creditText}
    </a>
  ) : null;

  if (creditPlacement === "below") {
    return (
      <figure className={className ?? ""}>
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-surface-2">{img}</div>
        {credit && <figcaption>{credit}</figcaption>}
      </figure>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-surface-2 ${className ?? ""}`}>
      {img}
      {credit}
    </div>
  );
}

/** Só a URL da foto (para JSON-LD e Open Graph), sem renderizar nada. */
export async function getCoverPhoto(query: string, seed: number, override?: CoverOverride) {
  return override ?? (await getPexelsImage(query, seed)) ?? (await getPixabayImage(query, seed));
}
