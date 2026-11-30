
(() => {
const $ = id => document.getElementById(id);
let mode = new URLSearchParams(location.search).get("test") === "1";
const route = () => "/odyssey?dual=1&intake=final" + (mode ? "&test=1" : "");
let participant = null, view = null, frame = 0, pending = false;
const choose = demo => {
  if (participant && !participant.closed) return;
  mode = demo;
  $("mode").textContent = mode ? "시연 · 아이트래커 없이 진행 · 실험 데이터 저장 안 함" : "실험 · 연구실 PC에 저장";
  $("open").onclick();
  if (participant) { $("choose").hidden = true; $("open").hidden = false; }
};
$("demo").onclick = () => choose(true);
$("study").onclick = () => choose(false);
function command(command, extra = {}) {
  if (!participant || participant.closed) { $("error").textContent = "참가자 창을 먼저 열어 주세요."; return; }
  const target = ["launch","practice","main","debrief"].includes(command) ? participant.frames[0] : participant;
  target?.postMessage({channel:"cit-examiner", command, ...extra}, location.origin);
}
$("open").onclick = () => {
  if (participant && !participant.closed) { participant.focus(); return; }
  participant = window.open(route(), "_blank", "popup,width=1200,height=800");
  $("error").textContent = participant ? "" : "팝업을 허용한 뒤 다시 열어 주세요.";
};
window.setInterval(() => {
  if (!participant?.closed) return;
  participant = null; view = null; pending = false;
  $("choose").hidden = false; $("open").hidden = true;
  $("intake").reset(); $("intake").hidden = true; $("mirror").hidden = true;
  $("controls").replaceChildren();
  $("status").textContent = "참가자 창이 닫혔습니다. 모드를 선택해 다시 시작해 주세요.";
}, 500);
function button(label, fn, disabled = false) {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = label; b.onclick = fn; b.disabled = disabled;
  $("controls").appendChild(b);
}
$("intake").onsubmit = e => {
  e.preventDefault();
  if (pending || !view?.allocationReady) return;
  const profile = Object.fromEntries(new FormData(e.currentTarget));
  pending = true;
  $("launch").disabled = true;
  command("launch", {profile});
};
const stageLabels = {ready:"시작 대기",baseline:"회색 베이스라인",intro:"회차 시작 안내",fixation:"십자 응시",question:"이미지·질문 제시",intertrial:"다음 시행 대기",outro:"회차 종료 안내",rest:"휴식 중",complete:"검사 완료"};
function render() {
  const v = view;
  $("controls").replaceChildren();
  $("intake").hidden = true;
  $("mirror").hidden = v.phase !== "exam";
  $("status").textContent = v.error ? "진행 상태를 확인해 주세요." : "참가자 화면 연결됨";
  $("error").textContent = v.error || "";
  if (v.phase === "intake") {
    $("status").textContent = mode ? "테스트 집단을 선택해 주세요." : v.allocationReady ? "배정표 확인 완료 · 참가자 정보를 입력해 주세요." : "연구실 저장 프로그램과 40명 배정표를 확인해 주세요.";
    if (mode) {
      button("보석 집단", () => command("launch",{condition:"gem"}));
      button("금화 집단", () => command("launch",{condition:"coins"}));
    } else {
      $("intake").hidden = false;
      $("launch").disabled = pending || !v.allocationReady;
    }
  } else if (v.phase === "handoff") {
    $("status").textContent = "보물찾기 완료";
    button("예비검사로 이동", () => command("practice"));
  } else if (v.phase === "practiceComplete") {
    $("status").textContent = v.citFinished ? "본검사 완료" : "예비검사 완료";
    if (v.citFinished) button("항해 종료", () => command("debrief"));
    else button("장비 착용 후 본검사로 이동", () => command("main"));
  } else if (v.phase === "debrief") {
    $("status").textContent = "과제 종료";
    button("새 참가자 준비", () => {
      $("intake").reset(); pending = false; view = null;
      $("controls").replaceChildren();
      $("status").textContent = "참가자 화면을 준비하고 있습니다.";
      participant.location.href = route();
    });
  } else if (v.phase === "exam") {
    const name = v.practice ? "예비검사" : "본검사";
    const trial = v.stage === "question" ? " · " + (v.index+1) + "/" + v.total + " · " + (v.candidate?.id || "") : "";
    $("status").textContent = name + " · " + (v.block || 1) + "회차 · " + (stageLabels[v.stage] || "") + trial;
    const image = $("image"), asset = v.candidate?.asset;
    image.hidden = v.stage !== "question" || !/^\/cit-(stimuli|practice)\/[\w.-]+\.(svg|png)$/.test(asset || "");
    if (!image.hidden) { image.src = asset; image.alt = v.candidate.label; }
    else image.removeAttribute("src");
    $("question").textContent = v.question || v.message || "+";
    if (v.stage === "ready") {
      if (!mode && !v.practice) button("Pupil Capture 연결 다시 확인", () => command("check"));
      button(name + " 시작", () => command("start"), !mode && !v.practice && !v.connected);
    }
    if (v.stage === "rest") button((v.block+1)+"회차 시작", () => command("resume"), !v.restReady);
    if (v.stage === "complete") button("저장 후 항해로 돌아가기", () => command("finish"));
  } else $("status").textContent = "참가자 보물찾기 진행 중";
  cancelAnimationFrame(frame);
  const phase = v.phase === "exam" ? ({fixation:["스페이스바 준비",2500,0],question:["스페이스바 누르고 유지",5000,2500],intertrial:[v.hasNextInRound === false ? "회차 종료 안내 대기" : "다음 시행 대기",v.hasNextInRound === false ? 15000 : 12500,7500]})[v.stage] : null;
  $("timing").hidden = !phase;
  $("release-tip").hidden = true;
  if (phase) {
    const [label, duration, start] = phase;
    const waiting = v.stage === "intertrial";
    const finalInRound = v.hasNextInRound === false;
    const gap = finalInRound ? 15000 : 12500;
    const total = 7500 + gap;
    const prepEdge = 2500 / total * 100, holdEdge = 7500 / total * 100;
    const deadline = waiting && Number.isFinite(v.waitUntil) ? v.waitUntil : v.phaseStartedAt + duration;
    $("ruler").style.background = "linear-gradient(to right,#bac9d5 "+prepEdge+"%,#28649a "+prepEdge+"% "+holdEdge+"%,#d7e1e9 "+holdEdge+"%)";
    $("segments").style.gridTemplateColumns = "2.5fr 5fr " + gap / 1000 + "fr";
    $("wait-segment").textContent = finalInRound ? "종료 안내 대기 15초" : "다음 시행 대기 12.5초";
    $("cue").textContent = label;
    const animate = () => {
      const now = performance.timeOrigin + performance.now();
      const remaining = Math.max(0, Math.min(duration, deadline - now));
      $("release-tip").hidden = !waiting || now >= v.phaseStartedAt + 2500;
      $("arrow").style.left = (start + duration - remaining) / total * 100 + "%";
      $("seconds").textContent = (Math.ceil(remaining / 100) / 10).toFixed(1) + "초";
      if (remaining > 0) frame = requestAnimationFrame(animate);
    };
    animate();
  }
}
window.addEventListener("message", e => {
  if (e.origin !== location.origin || !participant || e.data?.channel !== "cit-participant") return;
  let matches = e.source === participant;
  try { matches ||= e.source?.top === participant; } catch {}
  if (!matches) return;
  if (e.data.phase === "exam" && e.source !== participant) return;
  if (e.data.error || e.data.phase !== "intake") pending = false;
  if (e.data.phase !== "intake") $("intake").reset();
  view = e.data;
  render();
});
})();
