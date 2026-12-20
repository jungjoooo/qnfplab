import pageStyle from "./preview-style";
import type { Metadata } from "next";
import HomeMenuBehavior from "./components/HomeMenuBehavior";

export const metadata: Metadata = { title: "QnFP Lab" };

export default function Page() {
  return (
    <>
<style>{pageStyle}</style>
<header className={"top"}><details className={"menu-toggle"}><summary><svg width={"18"} height={"18"} viewBox={"0 0 18 18"} aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.3"} strokeLinecap={"round"}><path d={"M2.5 5h13M2.5 9h13M2.5 13h13"} /></svg>{"Menu"}</summary><nav aria-label={"Main menu"}><a href={"/research"}>{"Research"}</a><a href={"/members"}>{"Members"}</a><a href={"/publications"}>{"Publications"}</a><a href={"/alumni"}>{"Alumni"}</a></nav>
</details><a className={"contact-link"} href={"/contact"}><span className={"mailbox"} aria-hidden={"true"}>{"📮"}</span>{"Contact"}</a></header>
<main><section className={"hero"} aria-labelledby={"home"}><p className={"over"}>{"Quantitative and Forensic Psychology Lab"}</p>
<h1 id={"home"}>{"QnFP Lab"}</h1><p className={"line"}>{"사람의 마음과 행동을 어떻게 측정하고 설명할까요?"}</p>
</section>
<section className={"welcome"} id={"research-questions"} aria-label={"연구 분야"}><div className={"papers"}><article><h4>{"계량심리학"}</h4><p>{"두 번의 점수가 다를 때, 실제 변화와 측정오차는 어떻게 구분할까요?"}</p>
<a href={"https://doi.org/10.1007/s10865-025-00625-3"}>{"잠재변화 모형 연구"}</a></article>
<article><h4>{"범죄심리학"}</h4><p>{"비행 경험이 ‘0회’라는 응답이 많은 자료는 어떻게 분석할까요?"}</p>
<a href={"https://doi.org/10.16881/jss.2026.01.37.1.197"}>{"청소년 비행 자료 연구"}</a></article>
<article><h4>{"생리데이터측정"}</h4><p>{"동공 반응을 볼 때 화면의 복잡성과 각성은 왜 함께 고려할까요?"}</p>
<a href={"https://doi.org/10.14814/phy2.70793"}>{"동공 반응과 정서가 연구"}</a></article>
<article><h4>{"조직·직무분석"}</h4><p>{"학대 사건에 대응하는 경찰관에게 어떤 역량이 필요할까요?"}</p>
<a href={"https://doi.org/10.21181/KJPC.2023.32.2.101"} aria-label={"학대 사건 대응 전문성 강화를 위한 학대예방경찰관의 역량모형 질적 연구"}>{"학대예방경찰관 역량모형 연구"}</a></article>
</div></section>
</main>
<footer><span><span className={"wordmark"}>{"QnFP Lab"}</span>{" since 2020"}</span></footer>
<HomeMenuBehavior />
    </>
  );
}
