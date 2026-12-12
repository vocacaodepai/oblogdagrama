"use client";

import { useEffect, useState } from "react";

/**
 * Barra de compra fixa no rodapé (celular e tablet) dos reviews de produto único.
 * Aparece só depois que o leitor passou do veredito e some perto do fim da página; pode ser fechada.
 * O link é o mesmo do veredito (afiliado, rel="sponsored").
 */
export function StickyBuyBar({
  url,
  product,
  score,
  store,
  affiliate,
  watchId,
}: {
  url: string;
  product: string;
  score: number;
  store?: "amazon" | "shopee";
  affiliate?: boolean;
  /** id do bloco do veredito: a barra aparece quando ele sai da tela por cima. */
  watchId: string;
}) {
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const el = document.getElementById(watchId);
    if (!el) return;
    const onScroll = () => {
      const passed = el.getBoundingClientRect().bottom < 0;
      const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 900;
      setVisible(passed && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [watchId]);

  if (closed) return null;
  const storeName = store === "shopee" ? "Shopee" : store === "amazon" ? "Amazon" : undefined;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.25)] backdrop-blur-md transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-3xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 font-display text-[13px] font-semibold leading-tight">{product}</p>
          <p className="mt-0.5 text-xs text-muted">
            Nota <span className="font-semibold text-foreground">{score.toFixed(1).replace(".", ",")}</span>/10
          </p>
        </div>
        <a
          href={url}
          target="_blank"
          rel={affiliate ? "sponsored nofollow noopener" : "nofollow noopener"}
          tabIndex={visible ? 0 : -1}
          className="inline-flex h-10 shrink-0 items-center gap-1 rounded-lg bg-cta px-3 text-[13px] font-semibold text-cta-foreground transition hover:opacity-90"
        >
          {storeName ? `Comprar na ${storeName}` : "Ver oferta"} <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          onClick={() => setClosed(true)}
          tabIndex={visible ? 0 : -1}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-muted transition hover:bg-surface-2 hover:text-foreground"
          aria-label="Fechar barra de compra"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
