import pageStyle from "./preview-style";
import type { Metadata } from "next";
import { chakra } from "../fonts";

export const metadata: Metadata = { title: "Contact · QnFP Lab" };

export default function Page() {
  return (
    <>
<style>{pageStyle}</style>
<main className={"min-h-screen max-w-4xl mx-auto px-8 py-24 flex flex-col"}><div className={chakra.className + " fixed left-8 top-8 z-10 text-3xl font-[600] tracking-wide text-black contact-brand"}>{"QnFP Lab"}</div><div className={"flex-1 flex flex-col justify-center"}><section aria-label={"문의"} className={"text-lg leading-relaxed space-y-8 text-center"}><div className={"space-y-8 leading-relaxed"}><p>{"✉️ qnfplab@gmail.com"}</p>
<div className={"flex justify-center my-8"}><div className={"w-[420px] aspect-[3/2] rounded-[5rem] overflow-hidden bg-white"}><iframe src={"https://www.google.com/maps?q=동국대학교%20만해관&output=embed"} className={"w-full h-full border-0"} loading={"eager"} title={"동국대학교 만해관 지도"} referrerPolicy={"no-referrer-when-downgrade"}></iframe></div></div><div className={"space-y-2 text-sm"}><p>{"📍 동국대학교 만해관 1층 B116호"}</p>
<p>{"🚌 충무로역 1번 출구 · 동대입구역 6번 출구"}</p>
</div></div></section>
</div><div className={"flex justify-center mt-24"}><a className={"group flex flex-col items-center"} aria-label={"Back to Home"} href={"/"}><span className={chakra.className + " font-[300] text-sm text-gray-500 mb-2 opacity-0 group-hover:opacity-100 transition"}>{"Back to Home"}</span><span className={"text-4xl group-hover:scale-110 transition"}>{"🏡"}</span></a></div></main>
    </>
  );
}
