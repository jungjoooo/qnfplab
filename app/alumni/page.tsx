import type { Metadata } from "next";
import { chakra } from "../fonts";

export const metadata: Metadata = { title: "Alumni · QnFP Lab" };

export default function Page() {
  return (
    <>
<main className={"min-h-screen max-w-4xl mx-auto px-8 py-24 flex flex-col"}><div className={chakra.className + " fixed left-8 top-8 z-10 text-3xl font-[600] tracking-wide text-black"}>{"QnFP Lab"}</div><div className={"flex-1 flex flex-col justify-center"}><section className={"text-lg leading-relaxed space-y-8 text-center"}><div className={"grid grid-cols-[160px_1fr] gap-x-10 py-6 border-b border-black/10 text-base"}><div className={"space-y-2"}><p>{"박수진 석사"}</p>
<p className={"text-xs text-black/60"}>{"~ 2021.08"}</p>
</div><div className={"space-y-2"}><p className={"text-black/80"}>{"<내적 일치도 계수의 비교: 알파와 오메가>"}</p>
<p className={"text-xs text-black/60"}>{"LS 인사팀 재직"}</p>
</div></div><div className={"grid grid-cols-[160px_1fr] gap-x-10 py-6 border-b border-black/10 text-base"}><div className={"space-y-2"}><p>{"이나라 박사"}</p>
<p className={"text-xs text-black/60"}>{"~ 2025.02"}</p>
</div><div className={"space-y-2"}><p className={"text-black/80"}>{"<성범죄자의 분류 및 재범 위험성 예측을 위한 특성 분석>"}</p>
<p className={"text-xs text-black/60"}>{"명지전문대 객원조교수 재직"}</p>
</div></div></section>
</div><div className={"flex justify-center mt-24"}><a className={"group flex flex-col items-center"} aria-label={"Back to Home"} href={"/"}><span className={chakra.className + " font-[300] text-sm text-gray-500 mb-2 opacity-0 group-hover:opacity-100 transition"}>{"Back to Home"}</span><span className={"text-4xl group-hover:scale-110 transition"}>{"🏡"}</span></a></div></main>
    </>
  );
}
