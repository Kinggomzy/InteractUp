import { useMemo, useState } from 'react';
const OPTS: [string, string][] = [
  ['Completed a weekly fluency debate session', 'This week I completed my weekly Fluency Debate Session at InteractUp. Thinking on my feet for 10 minutes taught me that clarity beats volume every time. What I practised: structure my point first, then speak.'],
  ['Unlocked a verified Streak Rewards certificate', 'Proud to share that I unlocked a verified Streak Rewards certificate at InteractUp, with a verification ID anyone can check. Consistency compounds: small wins, every week, on a real stage.'],
  ['Solved a corporate case-study challenge', 'Just solved a corporate case-study challenge with a multi-discipline InteractUp team. We framed the problem, tested assumptions and pitched in a tight time box. Real constraints teach what textbooks cannot.'],
  ['Shared a wellness milestone in Connect Circle', 'A quiet milestone: I opened up in my Connect Circle at InteractUp. A small group of peers who listen changes how you show up everywhere else. Grateful for people who make hard weeks lighter.'],
  ['Pitched a co-created startup idea', 'I pitched a co-created startup idea at the InteractUp startup hub this weekend. Co-founders from engineering, law and design pulled it apart and made it better. Feedback is the cheapest funding there is.']
];
export default function LinkedInBuilder() {
  const [i, setI] = useState(0); const [gen, setGen] = useState(false); const [copied, setCopied] = useState(false);
  const post = useMemo(() => `${OPTS[i][1]}\n\nOpen to everyone, and free to join.\n\n#InteractUp #PublicSpeaking #Leadership #SoftSkills #Community`, [i]);
  return (
    <div className="panel">
      <div className="split" style={{ alignItems: 'start' }}>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="h3" style={{ marginBottom: 16 }}>What did you achieve?</legend>
          <div className="opts">{OPTS.map(([l], k) => <label className="opt" key={l}><input type="radio" name="ach" checked={i === k} onChange={() => { setI(k); setGen(false); setCopied(false); }} />{l}</label>)}</div>
          <button className="btn btn-accent" style={{ marginTop: 20 }} onClick={() => setGen(true)}>Generate post</button>
        </fieldset>
        <div>
          <p className="note" style={{ marginBottom: 8 }}>Your draft</p>
          <div className="post-out" aria-live="polite">{gen ? post : 'Pick an achievement and generate a ready-to-edit LinkedIn post.'}</div>
          <div className="row" style={{ marginTop: 14 }}>
            <button className="btn btn-ghost btn-sm" disabled={!gen} onClick={() => navigator.clipboard.writeText(post).then(() => setCopied(true))}>{copied ? 'Copied' : 'Copy post'}</button>
            <a className="btn btn-ghost btn-sm" href="https://www.linkedin.com/feed/" target="_blank" rel="noopener">Open LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  );
}
