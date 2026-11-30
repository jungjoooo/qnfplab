"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { CIT_QUESTION, orderedCitBlocks } from "../../public/cit-stimuli/session-order.mjs";

type Candidate = { id: string; label: string; asset: string };
type Trial = Candidate & { block: number; number: number };
type Stage = "ready" | "baseline" | "intro" | "outro" | "fixation" | "question" | "intertrial" | "rest" | "complete";

const CANDIDATES: Candidate[] = [
  { id: "A", label: "정삼각형", asset: "/cit-stimuli/A_upright_triangles.svg" },
  { id: "B", label: "역삼각형", asset: "/cit-stimuli/B_inverted_triangles.svg" },
  { id: "C", label: "마름모", asset: "/cit-stimuli/C_nested_diamonds.svg" },
  { id: "D", label: "직각삼각형", asset: "/cit-stimuli/D_right_triangles.svg" },
  { id: "E", label: "사각형", asset: "/cit-stimuli/E_square_diamond.svg" },
];
const PRACTICE_CANDIDATES: Candidate[] = [
  { id: "flower-1", label: "꽃 1", asset: "/cit-practice/flower-1.png" },
  { id: "star-1", label: "별 1", asset: "/cit-practice/star-1.png" },
  { id: "star-2", label: "별 2", asset: "/cit-practice/star-2.png" },
  { id: "flower-2", label: "꽃 2", asset: "/cit-practice/flower-2.png" },
  { id: "flower-3", label: "꽃 3", asset: "/cit-practice/flower-3.png" },
];
const GAME_STATE_KEY = "ophtheon-cit-game-temporary";
const QUESTION_INTERVAL_MS = 20_000;
const QUESTION_DISPLAY_MS = 5_000;
const EXAMINER_PREP_MS = 2_500;
const EXAMINER_RELEASE_MS = 2_500;
const ROUND_CUE_MS = 5_000;
const ROUND_INTRO = "검사가 곧 시작됩니다. 정면을 응시하고 움직이지 마세요.";
const ROUND_OUTRO = "검사가 곧 종료됩니다. 자세를 유지해 주세요.";
const BRIDGE = "http://127.0.0.1:8765";

function schedule(practice: boolean) {
  if (practice) return PRACTICE_CANDIDATES.map((candidate, index) => ({ ...candidate, block: 1, number: index + 1 }));
  let number = 0;
  return orderedCitBlocks(CANDIDATES).flatMap((block, blockIndex) =>
    block.map(candidate => ({ ...candidate, block: blockIndex + 1, number: ++number })),
  );
}

// Serve the approved SVG bytes unchanged; no recoloring, grid, or pixel filtering.
function Stimulus({ candidate }: { candidate: Candidate }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={candidate.asset} alt={candidate.label} width={218} height={218} className="h-[218px] w-[218px]" />;
}

function QuestionView({ candidate, showQuestion, miniature = false }: { candidate: Candidate; showQuestion: boolean; miniature?: boolean }) {
  return <div style={{ display: "grid", justifyItems: "center", alignContent: "center", gap: miniature ? 10 : 24,
    background: "#777f84", color: "white", width: "100%", minHeight: miniature ? 166 : 310,
    padding: miniature ? 8 : 12, boxSizing: "border-box" }}>
    {miniature
      // eslint-disable-next-line @next/next/no-img-element
      ? <img src={candidate.asset} alt={candidate.label} width={96} height={96} />
      : <Stimulus candidate={candidate} />}
    <p style={{fontSize: miniature ? 12 : 24, fontWeight: 600, lineHeight: 1.4, minHeight: "2.8em", textAlign: "center", margin: 0}}>{showQuestion ? CIT_QUESTION : ""}</p>
  </div>;
}

function ExaminerTimingBar({ phase, startedAt }: { phase: "ready" | "hold" | "release"; startedAt: number }) {
  const active = phase === "hold";
  const released = phase === "release";
  const duration = active ? QUESTION_DISPLAY_MS : released ? EXAMINER_RELEASE_MS : EXAMINER_PREP_MS;
  const from = active ? 25 : released ? 75 : 0;
  const span = active ? 50 : 25;
  const arrowRef = useRef<HTMLSpanElement>(null);
  const countdownRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const arrow = arrowRef.current;
    const countdown = countdownRef.current;
    const view = arrow?.ownerDocument.defaultView;
    if (!arrow || !countdown || !view) return;
    let frame = 0;
    let previous = "";
    const update = () => {
      const elapsed = Math.min(duration, Math.max(0, performance.now() - startedAt));
      const remaining = (Math.ceil((duration - elapsed) / 100) / 10).toFixed(1) + "초";
      arrow.style.left = (from + span * elapsed / duration) + "%";
      if (remaining !== previous) {
        countdown.textContent = remaining;
        previous = remaining;
      }
      if (elapsed < duration) frame = view.requestAnimationFrame(update);
    };
    update();
    return () => view.cancelAnimationFrame(frame);
  }, [duration, from, span, startedAt]);
  return <div className="cit-timing" data-phase={phase}>
    <div className="cit-timing-label" role="status">
      <strong>{active ? "스페이스바 누르고 유지" : released ? "스페이스바 놓기" : "스페이스바 준비"}</strong>
      <span ref={countdownRef} className="cit-timing-countdown" aria-hidden="true">{(duration / 1000).toFixed(1)}초</span>
    </div>
    <div className="cit-timing-ruler" aria-hidden="true">
      <div className="cit-timing-track"><div /><div /><div /></div>
      <span className="cit-timing-arrow" ref={arrowRef} style={{ left: from + "%" }}>▼</span>
    </div>
    <div className="cit-timing-segments"><span>준비 2.5초</span><span>누르고 유지 5초</span><span>대기 2.5초</span></div>
  </div>;
}

async function preloadStimuli(candidates: Candidate[]) {
  await Promise.all(candidates.map(({ asset }) => new Promise<void>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => reject(new Error("자극 이미지를 불러오지 못했습니다. 연결을 확인하고 다시 시작해 주세요."));
    image.src = asset;
  })));
}

export default function CitClient({ testMode = false, practice = false, dual = false }: { testMode?: boolean; practice?: boolean; dual?: boolean } = {}) {
  const examName = practice ? "예비검사" : "본검사";
  const [stage, setStage] = useState<Stage>("ready");
  const [bridge, setBridge] = useState<{ pupil_connected: boolean; message?: string } | null>(null);
  const [message, setMessage] = useState(practice ? "연구자 안내에 따라 예비검사를 시작합니다." : "연구자가 장비 연결을 확인한 뒤 검사를 시작합니다.");
  const [trials] = useState<Trial[]>(() => schedule(practice));
  const [index, setIndex] = useState(0);
  const [examinerWindow, setExaminerWindow] = useState<Window | null>(null);
  const examinerRef = useRef<Window | null>(null);
  const [restReady, setRestReady] = useState(false);
  const [resuming, setResuming] = useState(false);
  const [restEnded, setRestEnded] = useState(false);
  const transitionLock = useRef(false);
  const starting = useRef(false);
  const finishing = useRef(false);
  const examinerPhaseStartedAt = useRef(0);
  const examinerWaitUntil = useRef(0);
  const lastQuestionCue = useRef<{ block: number; ms: number } | null>(null);
  const [error, setError] = useState("");
  const active = trials[index];
  const participant = useMemo(() => {
    if (testMode) return { sessionId: "TEST", participantId: "TEST", condition: "", profile: {}, gameEvents: [] };
    try {
      const saved = sessionStorage.getItem(GAME_STATE_KEY);
      const state = saved ? JSON.parse(saved) : null;
      const sessionId = state?.id || `CIT-${Date.now()}`;
      return { sessionId, participantId: state?.participant?.code || sessionId, condition: state?.condition || "", profile: state?.participant || {}, gameEvents: state?.events || [] };
    } catch {
      const sessionId = `CIT-${Date.now()}`;
      return { sessionId, participantId: sessionId, condition: "", profile: {}, gameEvents: [] };
    }
  }, [testMode]);

  const openExaminer = () => {
    const existing = examinerRef.current;
    if (existing && !existing.closed) { existing.focus(); return; }
    const popup = window.open("", "_blank", "popup,width=480,height=430");
    if (!popup) { setError("팝업을 허용한 뒤 검사자 화면을 다시 열어 주세요."); return; }
    popup.document.title = "CIT 검사자 화면";
    popup.document.documentElement.lang = "ko";
    popup.document.body.style.margin = "0";
    const fontStyles = popup.document.createElement("link");
    fontStyles.rel = "stylesheet";
    fontStyles.href = "/fonts/cit-paperlogy.css";
    popup.document.head.appendChild(fontStyles);
    examinerRef.current = popup;
    setExaminerWindow(popup);
    setError("");
    popup.focus();
  };

  useEffect(() => {
    const closeExaminer = () => examinerRef.current?.close();
    window.addEventListener("pagehide", closeExaminer);
    const check = window.setInterval(() => {
      if (examinerRef.current?.closed) {
        examinerRef.current = null;
        setExaminerWindow(null);
      }
    }, 500);
    return () => {
      window.removeEventListener("pagehide", closeExaminer);
      window.clearInterval(check);
      closeExaminer();
    };
  }, []);

  const callBridge = async (path: string, body?: object) => {
    if (testMode || practice) return { pupil_connected: false };
    const response = await fetch(`${BRIDGE}${path}`, { method: body ? "POST" : "GET", headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "연결 중 오류가 발생했습니다.");
    return result;
  };
  const checkBridge = async () => {
    try { setBridge(await callBridge("/api/status")); setError(""); }
    catch { setBridge({ pupil_connected: false, message: "실험 PC 연결 프로그램이 실행되지 않았습니다." }); }
  };
  useEffect(() => { if (!testMode && !practice) void checkBridge(); }, [testMode, practice]);
  const mark = async (event_label: string, extra: object = {}) => callBridge("/api/event", { event_label, event_type: "cit", block_id: active?.block || "", trial_id: active?.number || "", candidate_id: active?.id || "", candidate_object: active?.label || "", ...extra });

  const nextTrial = async (trialIndex = index) => {
    if (trialIndex >= trials.length) {
      await mark("cit_complete_onset");
      setStage("complete"); setMessage(practice ? "예비검사가 끝났습니다. 연구자 안내에 따라 본검사를 준비합니다." : "본검사가 끝났습니다. 연구자 안내에 따라 항해 화면으로 돌아갑니다."); return;
    }
    const trial = trials[trialIndex];
    const previousCue = lastQuestionCue.current;
    const targetMs = previousCue?.block === trial.block ? previousCue.ms + QUESTION_INTERVAL_MS : null;
    const ids = { block_id: trial.block, trial_id: trial.number, candidate_id: trial.id, candidate_object: trial.label };
    const prefix = `cit_b${String(trial.block).padStart(2, "0")}_t${String(trial.number).padStart(2, "0")}_${trial.id}`;
    const report = (caught: unknown) => setError(caught instanceof Error ? caught.message : "시행 기록을 저장하지 못했습니다.");
    const queue = (run: () => Promise<void>, delayMs: number) =>
      window.setTimeout(() => { void run().catch(report); }, Math.ceil(Math.max(0, delayMs)));
    const roundCue = (text: string) => {
      if ("speechSynthesis" in window) {
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = "ko-KR"; speech.rate = 0.88; window.speechSynthesis.cancel(); window.speechSynthesis.speak(speech);
      }
    };
    const showQuestion = async () => {
      const cueMs = performance.now();
      if (targetMs !== null && cueMs < targetMs) {
        queue(showQuestion, targetMs - cueMs);
        return;
      }
      lastQuestionCue.current = { block: trial.block, ms: cueMs };
      examinerPhaseStartedAt.current = cueMs;
      flushSync(() => { setStage("question"); setMessage(""); });
      const detail = 'browser_cue_ms=' + cueMs.toFixed(3) + '; target_ms=' + (targetMs?.toFixed(3) ?? "");
      const onsets = mark(prefix + "_stimulus_onset", { ...ids, detail })
        .then(() => mark(prefix + "_question_onset", { ...ids, text: CIT_QUESTION, detail }));
      void onsets.catch(report);
      queue(async () => {
        const offset = performance.now();
        const nextIndex = trialIndex + 1;
        const withinBlock = trials[nextIndex]?.block === trial.block;
        const transitionMs = cueMs + QUESTION_INTERVAL_MS - (withinBlock ? EXAMINER_PREP_MS : 0);
        examinerPhaseStartedAt.current = offset;
        examinerWaitUntil.current = performance.timeOrigin + transitionMs;
        flushSync(() => { setStage("intertrial"); setMessage(""); });
        // Keep the existing exporter's end-of-stimulus marker; no answer was solicited.
        const offsetMark = onsets.then(() => mark(prefix + "_response_prompt_onset", {
          ...ids, detail: "browser_prompt_ms=" + offset.toFixed(3) + "; phase=stimulus_offset; response_mode=none",
        }));
        void offsetMark.catch(report);
        queue(async () => {
          if (withinBlock) {
            setIndex(nextIndex);
            await nextTrial(nextIndex);
          } else {
            await offsetMark;
            flushSync(() => { setStage("outro"); setMessage(ROUND_OUTRO); });
            roundCue(ROUND_OUTRO);
            await mark("cit_b" + String(trial.block).padStart(2, "0") + "_outro_onset", {block_id: trial.block, trial_id: "", candidate_id: "", candidate_object: "", text: ROUND_OUTRO});
            await new Promise<void>(resolve => window.setTimeout(resolve, ROUND_CUE_MS));
            if (nextIndex < trials.length) {
              setRestReady(false);
              setRestEnded(false);
              setStage("rest");
              setMessage("잠시 쉬어 주세요. 연구자의 안내에 따라 검사를 이어갑니다.");
              await restMark("onset");
              setRestReady(true);
            } else {
              await nextTrial(nextIndex);
            }
          }
        }, transitionMs - performance.now());
      }, cueMs + QUESTION_DISPLAY_MS - performance.now());
      roundCue(CIT_QUESTION);
    };
    const prep = async () => {
      examinerPhaseStartedAt.current = performance.now();
      setStage("fixation"); setMessage("");
      queue(showQuestion, targetMs === null ? EXAMINER_PREP_MS : targetMs - performance.now());
      void mark(prefix + "_fixation_onset", ids).catch(report);
    };
    if (targetMs !== null) { await prep(); return; }
    flushSync(() => { setStage("intro"); setMessage(ROUND_INTRO); });
    roundCue(ROUND_INTRO);
    queue(prep, ROUND_CUE_MS);
    void mark("cit_b" + String(trial.block).padStart(2, "0") + "_intro_onset",
      {block_id: trial.block, trial_id: "", candidate_id: "", candidate_object: "", text: ROUND_INTRO}).catch(report);
  };
  const start = async () => {
    if (starting.current) return;
    starting.current = true;
    try {
      if (!testMode && !practice && !bridge?.pupil_connected) throw new Error("Pupil Capture 연결을 먼저 확인해 주세요.");
      setError("");
      await preloadStimuli(practice ? PRACTICE_CANDIDATES : CANDIDATES);
      await callBridge("/api/session/start", { session_id: participant.sessionId, participant_id: participant.participantId, condition: participant.condition, participant: participant.profile, game_events: participant.gameEvents, schedule: trials });
      setStage("baseline"); setMessage("회색 화면을 편안히 바라봐 주세요.");
      await mark("baseline_gray_onset", { event_type: "baseline" });
      window.setTimeout(async () => { await mark("baseline_gray_offset", { event_type: "baseline" }); await nextTrial(); }, 10000);
    } catch (caught) { starting.current = false; setError(caught instanceof Error ? caught.message : "검사를 시작할 수 없습니다."); }
  };
  const restMark = (edge: "onset" | "offset") =>
    mark(`cit_b${String(active.block).padStart(2, "0")}_rest_${edge}`, {
      block_id: active.block, trial_id: "", candidate_id: "", candidate_object: "",
      detail: edge === "onset" ? "검사자 재개 대기" : "검사자 클릭으로 재개",
    });

  const resume = async () => {
    if (stage !== "rest" || !restReady || resuming || transitionLock.current) return;
    transitionLock.current = true;
    setResuming(true);
    setError("");
    try {
      if (!restEnded) await restMark("offset");
      setRestEnded(true);
      await nextTrial(index + 1);
      setIndex(index + 1);
      setRestReady(false);
    } catch (caught) {
      setStage("rest");
      setMessage("잠시 쉬어 주세요. 연구자가 기록 연결을 확인하고 있습니다.");
      setError(caught instanceof Error ? caught.message : "다음 회차를 시작하지 못했습니다.");
    } finally {
      transitionLock.current = false;
      setResuming(false);
    }
  };

  const finish = async () => {
    if (finishing.current) return;
    finishing.current = true;
    const back = (url: string) => window.location.href = dual ? url + "&dual=1&intake=final" : url;
    if (practice) {
      try {
        if (testMode) { back("/odyssey?test=1&practice=complete"); return; }
        const saved = JSON.parse(sessionStorage.getItem(GAME_STATE_KEY) || "null");
        if (!saved || saved.id !== participant.sessionId) throw new Error("보물찾기 기록을 찾을 수 없습니다. 보물찾기 화면에서 예비검사를 시작해 주세요.");
        sessionStorage.setItem(GAME_STATE_KEY, JSON.stringify({ ...saved, phase: "practiceComplete" }));
        back("/odyssey?practice=complete&session=" + encodeURIComponent(participant.sessionId));
      } catch (caught) { finishing.current = false; setError(caught instanceof Error ? caught.message : "예비검사를 마무리하지 못했습니다."); }
      return;
    }
    try { await callBridge("/api/session/finish", {}); back(testMode ? "/odyssey?test=1&cit=complete" : `/odyssey?cit=complete&session=${encodeURIComponent(participant.sessionId)}`); }
    catch (caught) { finishing.current = false; setError(caught instanceof Error ? caught.message : "검사를 마무리하지 못했습니다."); }
  };

  useEffect(() => {
    if (!dual || !window.opener) return;
    const host = window.opener;
    host.postMessage({ channel: "cit-participant", phase: "exam", stage, practice, index, total: trials.length,
      block: active?.block, candidate: stage === "question" ? { id: active?.id, label: active?.label, asset: active?.asset } : null,
      question: stage === "question" ? CIT_QUESTION : "", message, error, restReady, connected: !!bridge?.pupil_connected,
      phaseStartedAt: performance.timeOrigin + examinerPhaseStartedAt.current,
      hasNextInRound: trials[index + 1]?.block === active?.block,
      waitUntil: stage === "intertrial" ? examinerWaitUntil.current : null }, location.origin);
    const receive = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== host || event.data?.channel !== "cit-examiner") return;
      const command = event.data.command;
      if (command === "start" && stage === "ready") void start();
      if (command === "check" && stage === "ready") void checkBridge();
      if (command === "resume" && stage === "rest") void resume();
      if (command === "finish" && stage === "complete") void finish();
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  });
  const examinerPanel = examinerWindow && !examinerWindow.closed && createPortal(
    <main className="cit-type" style={{ maxWidth: 560, margin: "0 auto", padding: 24, color: "#182636", fontSize: 16 }}>
      <h1 style={{ margin: "0 0 12px", fontSize: 24 }}>CIT 검사자 화면</h1>
      <p role="status">{stage === "rest" ? `${active.block}회차 종료 · 다음 회차 대기 중`
        : stage === "ready" ? examName + " 시작 대기 중" : stage === "complete" ? examName + " 완료"
        : stage === "baseline" ? (practice ? "회색 화면 제시 중" : "회색 베이스라인 기록 중") : `${active.block}회차 · 시행 ${active.number} / ${trials.length}`}</p>
      {(stage === "fixation" || stage === "question" || stage === "intertrial") &&
        <ExaminerTimingBar startedAt={examinerPhaseStartedAt.current} phase={stage === "fixation" ? "ready" : stage === "question" ? "hold" : "release"} />}
      {stage === "question" && <div style={{ border: "1px solid #ccd5dd", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ padding: "8px 10px", display: "flex", justifyContent: "space-between" }}>
          <strong>{active.id} · {active.label}</strong>
          <strong style={{ color: "#185947" }}>질문 시작</strong>
        </div>
        <QuestionView candidate={active} showQuestion={stage === "question"} miniature />
      </div>}
      {stage === "intertrial" && <p role="status" style={{ fontWeight: 600 }}>질문 제시 종료 · 다음 시행 대기</p>}
      {stage === "rest" && <button type="button" disabled={!restReady || resuming} onClick={() => void resume()}
        style={{ padding: "12px 18px", background: restReady && !resuming ? "#182636" : "#687381", color: "white", border: 0, borderRadius: 8, fontFamily: "inherit", fontSize: "inherit", fontWeight: 600 }}>
        {resuming ? "재개 중…" : `${active.block + 1}회차 시작`}
      </button>}
      {error && <p role="alert" style={{ color: "#a51d34" }}>{error}</p>}
    </main>,
    examinerWindow.document.body,
  );

  return <section className="flex min-h-[calc(100vh-3rem)] w-full flex-col bg-[#777f84]">
    <div className="flex items-center justify-between bg-[#eef2f3] px-6 py-3 text-sm font-medium text-slate-500 sm:px-10"><span>{testMode ? "테스트 모드 · 실험 기록 저장 안 함" : practice ? "예비검사 · 1회차" : "생리신호 검사 · 연구자 진행"}</span><span className={bridge?.pupil_connected ? "text-emerald-700" : "text-rose-700"}>{testMode ? "장비 없이 시연 중" : practice ? "장비 연결 없이 진행" : bridge?.pupil_connected ? "● Pupil Capture 연결됨" : "● Pupil Capture 확인 필요"}</span></div>
    <div className="flex flex-1 flex-col items-center justify-center border-y-[5px] border-[#2e3b43] p-6 shadow-inner sm:p-10">
      <div className="mb-6 text-center text-base font-semibold text-white/90">{(stage === "fixation" || stage === "question" || stage === "intertrial") ? `시행 ${index + 1} / ${trials.length}` : stage === "baseline" ? "회색 베이스라인" : "CIT " + examName}</div>
      {stage === "ready" && !dual && <div className="max-w-lg rounded-3xl bg-white p-8 text-center shadow-lg"><h1 className="text-3xl font-bold text-slate-800">검사 준비</h1><p className="mt-4 leading-7 text-slate-600">{testMode ? "장비 없이 검사 흐름을 확인합니다. 실험 데이터는 저장되지 않습니다." : practice ? "꽃·별 도형 5개로 검사 흐름을 연습합니다." : "연구자가 eye 0·eye 1 연결과 폴리그래프 장비를 확인한 뒤 시작합니다."}</p>{!testMode && !practice && <button onClick={checkBridge} className="mt-6 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700">연결 다시 확인</button>}<button onClick={start} className="ml-3 mt-6 rounded-xl bg-slate-800 px-5 py-3 font-bold text-white">{examName + " 시작"}</button></div>}
      {!dual && (stage === "ready" || (stage === "rest" && !examinerWindow)) && <button type="button" onClick={openExaminer}
        className="mt-4 rounded-xl border border-white/80 px-5 py-2 font-semibold text-white">검사자 화면 열기</button>}
      {stage === "baseline" && <div className="grid h-56 w-56 place-items-center text-7xl font-light text-white">+</div>}
      {stage === "fixation" && <div className="grid h-56 w-56 place-items-center text-7xl font-light text-white">+</div>}
      {stage === "intertrial" && <div className="grid h-56 w-56 place-items-center text-7xl font-light text-white">+</div>}
      {stage === "rest" && <div className="grid h-56 w-56 place-items-center text-7xl font-light text-white">+</div>}
      {stage === "question" && active && <QuestionView candidate={active} showQuestion />}
      {stage === "complete" && !dual && <div className="max-w-xl rounded-3xl bg-white p-8 text-center shadow-lg"><h1 className="text-3xl font-bold text-slate-800">{examName + " 완료"}</h1><p className="mt-4 leading-7 text-slate-600">{testMode ? "테스트를 마쳤습니다. 실험 데이터는 저장하지 않았습니다." : practice ? "항해 화면으로 돌아가 본검사를 준비해 주세요." : "연구자가 기록 저장을 확인한 뒤 항해 화면으로 돌아갑니다."}</p><button onClick={finish} className="mt-6 rounded-xl bg-slate-800 px-6 py-3 font-bold text-white">항해 화면으로 돌아가기</button></div>}
      {dual && stage === "ready" && <p className="text-white">검사자가 시작하기를 기다리고 있습니다.</p>}
      <p className="mt-8 min-h-6 text-center font-medium text-white/85">{message}</p>{error && <p className="mt-3 rounded-lg bg-rose-50 px-4 py-2 text-center font-medium text-rose-700">{error}</p>}
    </div>
    <p className="bg-[#eef2f3] py-3 text-center text-sm text-slate-500">검사 진행 중에는 브라우저를 새로고침하거나 뒤로 가기를 사용하지 마세요.</p>
    {examinerPanel}
  </section>;
}
