"use client";

import { useEffect, useRef } from "react";

function installPublicationSearch(root: HTMLElement) {
  const form = root.querySelector(".pub-search");
  const field = root.querySelector("#pub-search-input");
  const statusNode = root.querySelector(".pub-search-status");
  const clearNode = root.querySelector(".pub-search-clear");
  if (!(form instanceof HTMLFormElement) || !(field instanceof HTMLInputElement) || !statusNode || !clearNode) return;
  const input = field;
  const status = statusNode;
  const clear = clearNode;
  const normalize = (text: string) => text.normalize("NFKC").toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const groups = Array.from(root.querySelectorAll(".pub-year-panel"), panel => ({
    panel,
    label:panel.querySelector(".pub-count"),
    entries:Array.from(panel.querySelectorAll(".pub-entry"), entry => ({entry,key:normalize(entry.textContent ?? "")})),
  }));
  function render() {
    const terms = input.value.trim().split(/\s+/).map(normalize).filter(Boolean);
    const searching = terms.length > 0;
    let total = 0;
    root.toggleAttribute("data-searching", searching);
    clear.toggleAttribute("hidden", input.value.length === 0);
    for (const {panel,label,entries} of groups) {
      let matched = 0;
      for (const {entry,key} of entries) {
        const match = !searching || terms.every(term => key.includes(term));
        entry.toggleAttribute("hidden", !match);
        if (match) matched++;
      }
      panel.toggleAttribute("data-search-match", searching && matched > 0);
      if (label) {
        const year = panel.id.slice(-4);
        label.textContent = year + " · " + (searching ? matched : entries.length) + "편";
      }
      total += matched;
    }
    status.toggleAttribute("hidden", !searching);
    status.textContent = !searching ? "" : total ? "검색 결과 " + total + "편" : "일치하는 논문이 없어요.";
  }
  function onSubmit(event: Event) { event.preventDefault(); render(); }
  function onClear() { input.value = ""; render(); input.focus(); }
  function onYear(event: Event) {
    if (event.target instanceof Element && event.target.closest(".pub-year-filter") && input.value) {
      input.value = ""; render();
    }
  }
  form.addEventListener("submit", onSubmit);
  input.addEventListener("input", render);
  clear.addEventListener("click", onClear);
  root.addEventListener("click", onYear);
  root.addEventListener("change", onYear);
  render();
  return () => {
    form.removeEventListener("submit", onSubmit);
    input.removeEventListener("input", render);
    clear.removeEventListener("click", onClear);
    root.removeEventListener("click", onYear);
    root.removeEventListener("change", onYear);
  };
}

export default function PublicationSearch() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = box.current?.closest<HTMLElement>(".publication-years");
    if (root) return installPublicationSearch(root);
  }, []);
  return (<div className="pub-search-box" ref={box}><form className="pub-search" role="search" aria-label="전체 논문 검색"><label className="pub-search-icon" htmlFor="pub-search-input" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" focusable="false"><circle cx="10.5" cy="10.5" r="5.5"></circle><path d="m15 15 4 4"></path></svg></label><input id="pub-search-input" type="search" aria-label="논문 검색" aria-describedby="pub-search-hint" autoComplete="off" /><button className="pub-search-clear" type="button" hidden>지우기</button></form><p id="pub-search-hint">제목이나 저자, 학술지를 검색합니다.</p><p className="pub-search-status" role="status" hidden></p></div>);
}
