"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ContactForm } from "@/app/contact/ContactForm";
import { questions, questionsFor, resultFor, type Answers, type QuestionId, type Result } from "@/content/grantCheck";

type Step = QuestionId | "result";

export function GrantCheck({ canSend }: { canSend: boolean }) {
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState<Step>(questions[0].id);
  const [result, setResult] = useState<Result | null>(null);
  const [path, setPath] = useState({ index: 0, total: questions.length - 2 });
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Na elke stap naar de nieuwe vraag of de uitslag, ook voor schermlezers.
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest(".check-card")?.scrollIntoView({ block: "nearest" });
  }, [step]);

  function show(next: Step, a: Answers) {
    const list = questionsFor(a, new Date());
    moved.current = true;
    if (next !== "result") setPath({ index: list.findIndex((q) => q.id === next), total: list.length });
    setStep(next);
  }

  function choose(id: QuestionId, value: string) {
    const today = new Date();
    // Antwoorden op latere vragen vervallen, want die kunnen door dit antwoord veranderen.
    const at = questions.findIndex((q) => q.id === id);
    const next: Answers = { ...Object.fromEntries(questions.slice(0, at).map((q) => [q.id, answers[q.id]])), [id]: value };
    setAnswers(next);
    const outcome = resultFor(next, today);
    setResult(outcome);
    const list = questionsFor(next, today);
    show(outcome ? "result" : list[list.findIndex((q) => q.id === id) + 1].id, next);
  }

  function back() {
    const list = questionsFor(answers, new Date());
    const answered = list.filter((q) => answers[q.id]);
    const at = step === "result" ? answered.length : list.findIndex((q) => q.id === step);
    show(list[at - 1].id, answers);
  }

  function restart() {
    setAnswers({});
    setResult(null);
    show(questions[0].id, {});
  }

  if (step === "result" && result) {
    return <Outcome result={result} heading={heading} canSend={canSend} onBack={back} onRestart={restart} />;
  }

  const question = questions.find((q) => q.id === step) ?? questions[0];
  return (
    <section className="check-card" aria-labelledby="grant-question">
      <div className="check-bar" aria-hidden="true"><span style={{ width: `${((path.index + 1) / path.total) * 100}%` }} /></div>
      <p className="kicker">Question {path.index + 1} of {path.total}</p>
      <h2 id="grant-question" ref={heading} tabIndex={-1}>{question.title}</h2>
      {question.help && <p className="check-help">{question.help}</p>}
      <div className="check-options">
        {question.options.map((o) => (
          <button key={o.value} type="button" aria-pressed={answers[question.id] === o.value} onClick={() => choose(question.id, o.value)}>{o.label}</button>
        ))}
      </div>
      <div className="check-foot">
        {path.index > 0 && <button type="button" className="text-link" onClick={back}>Back</button>}
        <small>We don&rsquo;t save your answers.</small>
      </div>
    </section>
  );
}

const titles = { likely: "You're likely to qualify", check: "Let's check this together", unlikely: "This grant probably isn't for you" };

function Outcome({ result, heading, canSend, onBack, onRestart }: {
  result: Result; heading: React.RefObject<HTMLHeadingElement | null>; canSend: boolean; onBack: () => void; onRestart: () => void;
}) {
  const [sending, setSending] = useState(false);
  const { outcome, amount, reasons, summary } = result;
  const message = ["Grant check: " + titles[outcome], "", ...summary.map((s) => `${s.question} ${s.answer}`)].join("\n");

  return (
    <section className="check-card" aria-labelledby="grant-result">
      <p className="kicker">Your result</p>
      <h2 id="grant-result" ref={heading} tabIndex={-1}>{titles[outcome]}</h2>
      {outcome === "likely" && (
        <>
          <p className="check-amount"><strong>{amount}</strong> off an air-to-water or ground source heat pump</p>
          <p>From what you&rsquo;ve told us, your property fits the main rules of the Boiler Upgrade Scheme. The grant comes straight off your quote.</p>
        </>
      )}
      {outcome === "check" && <p>You may be able to get {amount} off, but there is something to look at first.</p>}
      {reasons.length > 0 && <ul className="check-reasons">{reasons.map((r) => <li key={r}>{r}</li>)}</ul>}
      {outcome === "unlikely" && <p>You can still have a heat pump without this grant. Our quick estimate shows what it could cost.</p>}

      <div className="btns">
        <Link className="btn btn-cta" href="/quote">Get a quick estimate</Link>
        {outcome !== "unlikely" && <Link className="btn btn-ghost" href="/survey-guide">Get ready for your survey</Link>}
        {canSend && !sending && <button type="button" className="btn btn-ghost" onClick={() => setSending(true)}>Send us your answers</button>}
      </div>
      {sending && <ContactForm subject="Grant check" message={message} />}

      <p className="check-note">
        This is a first check, not a decision. We check your answers, an MCS certified installer applies for you and Ofgem
        decides. Read the full rules on <a href="https://www.gov.uk/apply-boiler-upgrade-scheme">GOV.UK</a>.
      </p>
      <details className="check-answers">
        <summary>Your answers</summary>
        <dl>{summary.map((s) => <div key={s.question}><dt>{s.question}</dt><dd>{s.answer}</dd></div>)}</dl>
      </details>
      <div className="check-foot">
        <button type="button" className="text-link" onClick={onBack}>Change my last answer</button>
        <button type="button" className="text-link" onClick={onRestart}>Start again</button>
      </div>
    </section>
  );
}
