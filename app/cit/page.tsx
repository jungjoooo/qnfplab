import Link from "next/link";
import CitClient from "./cit-client";

export default async function CitPage({ searchParams }: { searchParams: Promise<{ test?: string; practice?: string; dual?: string }> }) {
  const params = await searchParams;
  const testMode = params.test === "1";
  const practice = params.practice === "1";
  return (
    <main className="cit-type min-h-screen bg-[#e8edf0] text-slate-800">
      <link rel="stylesheet" href="/fonts/cit-paperlogy.css" precedence="default" />{params.dual !== "1" && <header className="flex h-12 items-center justify-between border-b border-slate-300 bg-white px-4 text-sm sm:px-6">
        <Link href={testMode ? "/odyssey?test=1" : "/odyssey"} className="font-semibold text-slate-600 transition hover:text-slate-900">← 보물찾기로 돌아가기</Link>
        <span className="font-medium text-slate-500">{practice ? "CIT 예비검사" : "CIT 본검사"}</span>
      </header>}
      <CitClient testMode={testMode} practice={practice} dual={params.dual === "1"} />
    </main>
  );
}
