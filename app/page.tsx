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
<section className="research-orbits" aria-label="연구 분야"><fieldset className="orbit-field" aria-label="연구 분야 선택"><label className="orbit-node orbit-measure"><input type="radio" name="research-orbit" id="orbit-measure" aria-controls="orbit-panel-measure" /><span>측정·계량심리학</span></label><label className="orbit-node orbit-crime"><input type="radio" name="research-orbit" id="orbit-crime" aria-controls="orbit-panel-crime" /><span>범죄심리학</span></label><label className="orbit-node orbit-phys"><input type="radio" name="research-orbit" id="orbit-phys" aria-controls="orbit-panel-phys" /><span>생리심리학</span></label><label className="orbit-node orbit-org"><input type="radio" name="research-orbit" id="orbit-org" aria-controls="orbit-panel-org" /><span>산업·조직심리학</span></label></fieldset><div className="orbit-results"><p className="orbit-hint">분야를 누르면 관련 논문을 볼 수 있어요.</p><div className="orbit-panel" id="orbit-panel-measure" role="region" aria-label="측정·계량심리학 논문"><a href={"https://doi.org/10.1007/s10865-025-00625-3"}>{"잠재변화 모형 연구"}</a> <a href={"https://doi.org/10.15820/khjss.2025.51.2.004"}>성향점수매칭</a> <a href={"https://doi.org/10.1177/21582440251381692"}>스토킹 유형 연구</a></div><div className="orbit-panel" id="orbit-panel-crime" role="region" aria-label="범죄심리학 논문"><a href={"https://doi.org/10.16881/jss.2026.01.37.1.197"}>{"청소년 비행 자료 연구"}</a> <a href={"https://doi.org/10.1177/21582440251381692"}>스토킹 유형 연구</a></div><div className="orbit-panel" id="orbit-panel-phys" role="region" aria-label="생리심리학 논문"><a href={"https://kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003335710"}>진실성과 동공</a> <a href={"https://doi.org/10.1007/s10484-026-09780-y"}>1분 우울 선별</a> <a href={"https://doi.org/10.14814/phy2.70793"}>{"동공 반응과 정서가 연구"}</a></div><div className="orbit-panel" id="orbit-panel-org" role="region" aria-label="산업·조직심리학 논문"><a href={"https://doi.org/10.21181/KJPC.2023.32.2.101"} aria-label={"학대 사건 대응 전문성 강화를 위한 학대예방경찰관의 역량모형 질적 연구"}>{"학대예방경찰관 역량모형 연구"}</a></div></div></section>
</main>
<footer><span><span className={"wordmark"}>{"QnFP Lab"}</span>{" since 2020"}</span></footer>
<HomeMenuBehavior />
    </>
  );
}
