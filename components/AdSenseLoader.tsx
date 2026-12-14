"use client";

import { useEffect } from "react";
import { useConsent } from "@/lib/consent";

/**
 * O script do AdSense fica no <head> (app/layout.tsx). Aqui só se aplica a escolha
 * feita no aviso de cookies: quem recusa continua com anúncios não personalizados.
 */
export function AdSenseLoader({ client }: { client: string | undefined }) {
  const consent = useConsent();

  useEffect(() => {
    if (!client || !consent) return;
    const queue = (window.adsbygoogle = window.adsbygoogle || []);
    queue.requestNonPersonalizedAds = consent.ads ? 0 : 1;
  }, [client, consent]);

  return null;
}
