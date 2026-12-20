import type { Metadata } from "next";
import { chakra } from "../fonts";

export const metadata: Metadata = { title: "Research · QnFP Lab" };

export default function Page() {
  return (
    <>
      <style>{"\n#research-page { min-height: 100svh; padding-block: clamp(54px, 9svh, 80px) 14px; }\n#research-list { display: grid; gap: clamp(3px, 0.75svh, 9px); line-height: 1.42; }\n#research-list > p { margin-block: 0; }\n#research-back { margin-top: clamp(8px, 2.2svh, 24px); }\n@media (max-width: 640px) {\n  #research-page { padding: 68px 16px 18px; }\n  #research-list { gap: 6px; }\n  #research-back { margin-top: 12px; }\n}\n"}</style>
<main id="research-page" className={"min-h-screen max-w-4xl mx-auto px-8 py-24 flex flex-col"}><div className={chakra.className + " fixed left-8 top-8 z-10 text-3xl font-[600] tracking-wide text-black"}>{"QnFP Lab"}</div><div className={"flex-1 flex flex-col justify-center"}><section aria-label={"연구 프로젝트"} className={"text-lg leading-relaxed space-y-8 text-center"}><div id="research-list" className={"space-y-4 text-sm leading-relaxed"}><p>{"2026 · 집회시위 패러다임 변환에 따른 대화경찰 활동 효과성 검증"}</p>
<p>{"2026 · 치안 AI 총괄관리체계 구축 연구"}</p>
<p>{"2026 · 경찰관 정신건강 케어 모델 고도화 연구"}</p>
<p>{"2024 · 대화경찰 군중심리 대처 역량 강화 프로그램 운영"}</p>
<p>{"2023 · LS ELECTRIC 윤리경영 설문지 개정"}</p>
<p>{"2023 · 수사단계에서 스토킹 가해자 상담교정프로그램 실효성 분석 및 운영모델 연구"}</p>
<p>{"2023 · 대화경찰 직무환경 분석 및 정책적 지원방안 연구용역"}</p>
<p>{"2023 · 대화경찰 군중심리 대처 역량 강화 프로그램 운영"}</p>
<p>{"2022 · 집회시위 등 공공갈등 현장에서의 군중심리 및 변화기제 연구"}</p>
<p>{"2022 · 아동학대 대응 단계별 대화 면담기법 개발 및 현장 활용방안 연구"}</p>
<p>{"2022 · 대화경찰 군중심리 대처 역량 강화 프로그램 운영"}</p>
<p>{"2022 · 남북하나재단 전문상담사 인사평가"}</p>
<p>{"2022 · 교정공무원 심리검사를 통한 정신건강 실태분석"}</p>
<p>{"2021 · 폐업 소상공인 정신건강 수준 진단 체크리스트 개발"}</p>
<p>{"2021 · 성폭력사범 심리치료 프로그램 효과성 평가 척도개발 및 타당화 연구"}</p>
<p>{"2021 · 남북하나재단 콜상담센터 개편 운영"}</p>
<p>{"2021 · 남북하나재단 전문상담사 인사평가"}</p>
<p>{"2020 · 사기범죄 발생 및 증가원인 분석 및 경찰대응방안 연구 용역"}</p>
<p>{"2020 · 교정공무원 심리검사를 통한 정신건강 실태분석"}</p>
</div></section>
</div><div id="research-back" className={"flex justify-center mt-24"}><a className={"group flex flex-col items-center"} aria-label={"Back to Home"} href={"/"}><span className={chakra.className + " font-[300] text-sm text-gray-500 mb-2 opacity-0 group-hover:opacity-100 transition"}>{"Back to Home"}</span><span className={"text-4xl group-hover:scale-110 transition"}>{"🏡"}</span></a></div></main>
    </>
  );
}
