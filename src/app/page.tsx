"use client";
import { useState } from "react";

type Step = { text: string; correct: boolean };

export default function Home() {
  const [problem, setProblem] = useState("Solve: 2x + 6 = 14. Find x.");
  const [aiAnswer, setAiAnswer] = useState("Step 1: 2x + 6 = 14\nStep 2: 2x = 14 - 6 = 8\nStep 3: x = 8 / 2 = 4");
  const [steps, setSteps] = useState<Step[]>([
    { text: "2x + 6 = 14 — Given", correct: true },
    { text: "2x = 14 - 6 = 8 — Subtract 6 both sides, correct", correct: true },
    { text: "x = 8 / 2 = 4 — Divide by 2, correct", correct: true },
  ]);
  const [scores, setScores] = useState({ correctness: 5, reasoning: 5, clarity: 5, completeness: 5 });
  const [verdict, setVerdict] = useState("Correct — All steps valid");

  const total = scores.correctness + scores.reasoning + scores.clarity + scores.completeness;

  const checkExampleError = () => {
    setAiAnswer("Step 1: 2x + 6 = 14\nStep 2: 2x = 14 + 6 = 20\nStep 3: x = 10");
    setSteps([
      { text: "2x + 6 = 14 — Given", correct: true },
      { text: "2x = 14 + 6 = 20 — WRONG: Should subtract 6, not add. First wrong step.", correct: false },
      { text: "x = 10 — Follows from wrong Step 2, so also wrong", correct: false },
    ]);
    setScores({ correctness: 2, reasoning: 2, clarity: 4, completeness: 3 });
    setVerdict("Incorrect — First error at Step 2");
  };

  const resetCorrect = () => {
    setAiAnswer("Step 1: 2x + 6 = 14\nStep 2: 2x = 14 - 6 = 8\nStep 3: x = 8 / 2 = 4");
    setSteps([
      { text: "2x + 6 = 14 — Given", correct: true },
      { text: "2x = 14 - 6 = 8 — Subtract 6 both sides, correct", correct: true },
      { text: "x = 8 / 2 = 4 — Divide by 2, correct", correct: true },
    ]);
    setScores({ correctness: 5, reasoning: 5, clarity: 5, completeness: 5 });
    setVerdict("Correct — All steps valid");
  };

  const slider = (label: string, val: number, set: (v: number) => void) => (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><b>{label}</b><span style={{ background: "#EFF6FF", padding: "2px 10px", borderRadius: 20 }}>{val}/5</span></div>
      <input type="range" min={1} max={5} value={val} onChange={(e) => set(Number(e.target.value))} style={{ width: "100%" }} />
    </div>
  );

  const input = { width: "100%", padding: 12, borderRadius: 8, border: "1px solid #CBD5E1", fontSize: 14 } as const;

  return (
    <main style={{ fontFamily: "system-ui", background: "#F8FAFC", minHeight: "100vh", color: "#0F172A" }}>
      <header style={{ background: "#7C3AED", color: "white", padding: "16px 32px", display: "flex", justifyContent: "space-between" }}>
        <div><b style={{ fontSize: 22 }}>MathProof AI</b><div style={{ fontSize: 12, opacity: 0.9 }}>Step-by-Step Maths Evaluation • By Natashia Medley, PhD</div></div>
        <div style={{ background: "white", color: "#7C3AED", padding: "8px 16px", borderRadius: 20, fontWeight: 800, fontSize: 13 }}>{verdict}</div>
      </header>

      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "24px 32px" }}>
        <div style={{ background: "white", padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h3 style={{ marginTop: 0 }}>1. Maths Problem</h3>
          <textarea value={problem} onChange={(e) => setProblem(e.target.value)} rows={2} style={input} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ background: "white", padding: 20, borderRadius: 12 }}>
            <h3 style={{ marginTop: 0 }}>AI Answer to Grade</h3>
            <textarea value={aiAnswer} onChange={(e) => setAiAnswer(e.target.value)} rows={6} style={input} />
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button onClick={checkExampleError} style={{ background: "#DC2626", color: "white", padding: "10px 14px", borderRadius: 8, border: "none", cursor: "pointer", flex: 1, fontWeight: 700 }}>Try Wrong Example</button>
              <button onClick={resetCorrect} style={{ background: "#16A34A", color: "white", padding: "10px 14px", borderRadius: 8, border: "none", cursor: "pointer", flex: 1, fontWeight: 700 }}>Try Correct Example</button>
            </div>
          </div>

          <div style={{ background: "white", padding: 20, borderRadius: 12 }}>
            <h3 style={{ marginTop: 0 }}>Step-by-Step Check</h3>
            {steps.map((s, i) => (
              <div key={i} style={{ padding: "10px 0", borderBottom: "1px solid #F1F5F9", display: "flex", gap: 8 }}>
                <span style={{ fontSize: 18 }}>{s.correct ? "✅" : "❌"}</span>
                <div><b>Step {i + 1}</b><div style={{ color: s.correct ? "#475569" : "#DC2626", fontSize: 13 }}>{s.text}</div></div>
              </div>
            ))}
            <h4>Rubric</h4>
            {slider("Correctness", scores.correctness, (v) => setScores({ ...scores, correctness: v }))}
            {slider("Reasoning", scores.reasoning, (v) => setScores({ ...scores, reasoning: v }))}
            {slider("Clarity", scores.clarity, (v) => setScores({ ...scores, clarity: v }))}
            {slider("Completeness", scores.completeness, (v) => setScores({ ...scores, completeness: v }))}
            <div style={{ fontSize: 22, fontWeight: 900 }}>Total: {total}/20 — {Math.round((total / 20) * 100)}%</div>
            <div style={{ marginTop: 8, background: total >= 16 ? "#DCFCE7" : "#FEE2E2", padding: 10, borderRadius: 8, fontWeight: 700 }}>{verdict}</div>
          </div>
        </div>

        <div style={{ background: "white", padding: 20, borderRadius: 12, marginTop: 16 }}>
          <h3 style={{ marginTop: 0 }}>How an Expert Grades Maths (Natashia&apos;s Method)</h3>
          <p style={{ color: "#475569", lineHeight: 1.7, fontSize: 14 }}>1. Check each step in isolation — is this step valid on its own? &nbsp; 2. Find the FIRST wrong step — everything after it is suspect, even if arithmetic is right. &nbsp; 3. Don&apos;t give credit for a correct final answer from wrong reasoning. &nbsp; 4. Check for hidden assumptions, division by zero, sign errors, and missing cases.</p>
        </div>
      </section>
    </main>
  );
}