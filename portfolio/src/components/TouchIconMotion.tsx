"use client";

import { useEffect } from "react";

// Le icone kubai si animano con il passaggio del mouse; al tocco la libreria si affida a
// click.pointerType, che iOS Safari non valorizza, e i link interni cambiano pagina prima
// che l'animazione si veda. Qui il tocco simula un passaggio del mouse sull'elemento che fa
// da trigger e i link interni partono quando il movimento è quasi completo.
const MOTION_MS = 460;
const HOLD_MS = MOTION_MS + 240;
const NAV_DELAY_MS = 340;

const hostOf = (target: EventTarget | null) => {
  const el = target instanceof Element ? target : null;
  // Prima il trigger esplicito: le icone con trigger="parent" ascoltano lì, non sull'svg.
  return el?.closest<Element>("[data-kubai-trigger]") ?? el?.closest<Element>("svg.kubai-icon") ?? null;
};

export function TouchIconMotion() {
  useEffect(() => {
    const timers = new Map<Element, number>();
    let lastPointer = "mouse";

    const play = (host: Element) => {
      const pending = timers.get(host);
      if (pending) window.clearTimeout(pending);
      else host.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
      timers.set(host, window.setTimeout(() => {
        timers.delete(host);
        host.dispatchEvent(new PointerEvent("pointerleave", { pointerType: "mouse" }));
      }, HOLD_MS));
    };

    const onDown = (event: PointerEvent) => { lastPointer = event.pointerType || "mouse"; };
    // pointerup e non click: su iOS il click delegato non arriva dagli elementi non interattivi
    // (i verbi del testo); uno scroll invece termina con pointercancel e non anima nulla.
    const onUp = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      const host = hostOf(event.target);
      if (host) play(host);
    };
    const onClick = (event: MouseEvent) => {
      if (lastPointer === "mouse" || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!hostOf(event.target) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download") || link.origin !== location.origin) return;
      const url = new URL(link.href);
      if (url.pathname === location.pathname && url.search === location.search) return;
      event.preventDefault();
      window.setTimeout(() => location.assign(link.href), NAV_DELAY_MS);
    };

    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("pointerup", onUp, true);
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("pointerup", onUp, true);
      document.removeEventListener("click", onClick, true);
      timers.forEach(timer => window.clearTimeout(timer));
    };
  }, []);
  return null;
}
