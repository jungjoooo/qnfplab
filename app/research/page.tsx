import type { Metadata } from "next";
import { chakra } from "../fonts";

export const metadata: Metadata = { title: "Research · QnFP Lab" };

const projectsByYear = [
  {
    "year": "2026",
    "titles": [
      "집회시위 패러다임 변환에 따른 대화경찰 활동 효과성 검증",
      "치안 AI 총괄관리체계 구축 연구",
      "경찰관 정신건강 케어 모델 고도화 연구"
    ]
  },
  {
    "year": "2024",
    "titles": [
      "대화경찰 군중심리 대처 역량 강화 프로그램 운영"
    ]
  },
  {
    "year": "2023",
    "titles": [
      "LS ELECTRIC 윤리경영 설문지 개정",
      "수사단계에서 스토킹 가해자 상담교정프로그램 실효성 분석 및 운영모델 연구",
      "대화경찰 직무환경 분석 및 정책적 지원방안 연구용역",
      "대화경찰 군중심리 대처 역량 강화 프로그램 운영"
    ]
  },
  {
    "year": "2022",
    "titles": [
      "집회시위 등 공공갈등 현장에서의 군중심리 및 변화기제 연구",
      "아동학대 대응 단계별 대화 면담기법 개발 및 현장 활용방안 연구",
      "대화경찰 군중심리 대처 역량 강화 프로그램 운영",
      "남북하나재단 전문상담사 인사평가",
      "교정공무원 심리검사를 통한 정신건강 실태분석"
    ]
  },
  {
    "year": "2021",
    "titles": [
      "폐업 소상공인 정신건강 수준 진단 체크리스트 개발",
      "성폭력사범 심리치료 프로그램 효과성 평가 척도개발 및 타당화 연구",
      "남북하나재단 콜상담센터 개편 운영",
      "남북하나재단 전문상담사 인사평가"
    ]
  },
  {
    "year": "2020",
    "titles": [
      "사기범죄 발생 및 증가원인 분석 및 경찰대응방안 연구 용역",
      "교정공무원 심리검사를 통한 정신건강 실태분석"
    ]
  }
];

export default function Page() {
  return (
    <>
      <style>{"\n#research-page { min-height:100svh; width:min(100%, 820px); padding:clamp(92px, 12svh, 130px) 32px 32px; }\n#research-page > div:first-child { position:absolute; }\n.research-timeline { --year-width:5.125rem; --rail:#dce2e6; margin:0; padding:0; list-style:none; }\n.research-era { position:relative; display:grid; grid-template-columns:var(--year-width) minmax(0,1fr); }\n.research-era::before { content:\"\"; position:absolute; inset-block:.76rem -.76rem; inset-inline-start:var(--year-width); width:1px; background:var(--rail); }\n.research-era:last-child::before { inset-block-end:.2rem; background:linear-gradient(var(--rail) 82%,transparent); }\n.research-era::after { content:\"\"; position:absolute; inset-block-start:.76rem; inset-inline-start:var(--year-width); width:9px; height:9px; transform:translate(-4px,-50%); border:1px solid #738893; border-radius:50%; background:#fff; }\n.research-era:first-child::after { background:#304a5a; border-color:#304a5a; }\n.research-year { margin:0; padding-inline-end:12px; font-size:.91rem; font-weight:600; line-height:1.52rem; color:#354853; font-variant-numeric:tabular-nums; }\n.research-projects { display:grid; gap:12px; margin:0; padding:0 0 34px 24px; list-style:none; font-size:.95rem; line-height:1.6; color:#1a2228; overflow-wrap:anywhere; }\n.research-era:last-child .research-projects { padding-bottom:0; }\n#research-back { margin-top:38px; }\n@media (max-width:640px) {\n  #research-page { padding:88px 20px 24px; }\n  .research-timeline { --year-width:3.3rem; }\n  .research-year { font-size:.83rem; }\n  .research-projects { gap:10px; padding:0 0 28px 16px; font-size:.9rem; }\n  #research-back { margin-top:30px; }\n}\n"}</style>
<main id="research-page" className={"qnfp-public min-h-screen max-w-4xl mx-auto px-8 py-24 flex flex-col"}><div className={chakra.className + " fixed left-8 top-8 z-10 text-3xl font-[600] tracking-wide text-black"}>{"QnFP Lab"}</div><section className="flex-1" aria-label="연구 프로젝트 및 용역">
  <ol className="research-timeline" role="list">
    {projectsByYear.map(({ year, titles }) => (
      <li key={year} className="research-era">
        <h2 className="research-year"><time dateTime={year}>{year}</time></h2>
        <ul className="research-projects" role="list">
          {titles.map((title) => <li key={title}>{title}</li>)}
        </ul>
      </li>
    ))}
  </ol>
</section>
<div id="research-back" className={"flex justify-center mt-24"}><a className={"group flex flex-col items-center"} aria-label={"Back to Home"} href={"/"}><span className={"font-[300] text-sm text-gray-500 mb-2 opacity-0 group-hover:opacity-100 transition"}>{"Back to Home"}</span><span className={"text-4xl group-hover:scale-110 transition"}>{"🏡"}</span></a></div></main>
    </>
  );
}
