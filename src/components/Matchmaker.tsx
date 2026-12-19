import { useState } from 'react';
import { quiz } from '../data/site';
import { picksFor, paceFor } from '../lib/matchmaker';
import { url } from '../lib/url';
const QS = [{ k: 'profile', t: 'Which best describes you?', o: quiz.profile }, { k: 'priority', t: 'What matters most right now?', o: quiz.priority }, { k: 'commit', t: 'How much time can you give?', o: quiz.commit }] as const;
export default function Matchmaker() {
  const [step, setStep] = useState(0); const [a, setA] = useState<Record<string, string>>({});
  const done = step >= QS.length; const q = QS[step];
  const picks = done ? picksFor(a.priority) : [];
  const pace = paceFor(a.commit);
  return (
    <div className="panel" style={{ maxWidth: 820, marginInline: 'auto' }}>
      <div className="progress-dots" aria-hidden="true">{QS.map((_, i) => <i key={i} className={i <= step ? 'on' : ''} />)}</div>
      {!done ? (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }} key={q.k}>
          <legend className="q-title"><span className="sr-only">Question {step + 1} of 3. </span>{q.t}</legend>
          <div className="opts">{q.o.map((o) => <label className="opt" key={o}><input type="radio" name={q.k} value={o} checked={a[q.k] === o} onChange={() => { setA({ ...a, [q.k]: o }); setTimeout(() => setStep((s) => s + 1), 260); }} />{o}</label>)}</div>
          {step > 0 && <button className="restart" onClick={() => setStep(step - 1)}>Back</button>}
        </fieldset>
      ) : (
        <div aria-live="polite">
          <h2 className="q-title">Your curated initiatives match</h2>
          <p className="muted" style={{ marginBottom: 20 }}>Profile: {a.profile}. Priority: {a.priority}. Best pace: {pace.toLowerCase()}.</p>
          <div className="result-list">{picks.map(([t, d, h]) => <a key={t} href={url(h)} className="card" style={{ textDecoration: 'none' }}><h3 className="h3">{t}</h3><p>{d}</p></a>)}</div>
          <div className="row" style={{ marginTop: 24 }}><a className="btn btn-accent" href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0" target="_blank" rel="noopener">Meet active peers on WhatsApp</a><button className="btn btn-ghost" onClick={() => { setStep(0); setA({}); }}>Restart quiz</button></div>
        </div>
      )}
    </div>
  );
}
