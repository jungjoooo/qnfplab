"use client";

import { useEffect } from "react";

export default function HomeMenuBehavior() {
  useEffect(() => {
    const menu = document.querySelector<HTMLDetailsElement>(".menu-toggle");
    if (!menu) return;
    function onClick(event: MouseEvent) {
      if (!menu?.open || !(event.target instanceof Element)) return;
      if (!menu.contains(event.target) || event.target.closest("nav a")) menu.open = false;
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape" || !menu?.open) return;
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  return null;
}
