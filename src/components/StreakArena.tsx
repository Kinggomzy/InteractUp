import { useState } from 'react';
import { LEVELS, initialStreak, levelFor, applyWin, applyLoss } from '../lib/streak';
export default function StreakArena() {
  const [s, setS] = useState(initialStreak);
  const [msg, setMsg] = useState('Welcome to the Streak Simulator. Win a match to start climbing.');
  const lv = levelFor(s.streak); const idx = LEVELS.indexOf(lv); const next = LEVELS[idx + 1];
  const win = () => { const r = applyWin(s); setS(r.state); setMsg(r.message); };
  const lose = () => { const r = applyLoss(s); setS(r.state); setMsg(r.message); };
  const reset = () => { setS(initialStreak); setMsg('Simulator reset.'); };
  return (
    <div className="split" style={{ alignItems: 'stretch' }}>
      <div className="panel">
        <div className="badge3d" aria-hidden="true"><div className="coin">{s.streak}</div></div>
        <p className="center" style={{ fontWeight: 650, fontSize: '1.5rem', letterSpacing: '-.03em' }}>{lv.n}{s.paused && ' (paused)'}</p>
        <p className="center note">{next ? `${next.at - s.streak} more ${next.at - s.streak === 1 ? 'win' : 'wins'} to ${next.n}` : 'Top of the ladder'}</p>
        <div className="row" style={{ justifyContent: 'center', marginTop: 24 }}>
          <button className="btn btn-accent" onClick={win}>Win match</button>
          <button className="btn btn-ghost" onClick={lose}>Lose match</button>
          <button className="btn btn-ghost" onClick={reset}>Reset</button>
        </div>
        <p className="feed" role="status" aria-live="polite">{msg}</p>
        <p className="note" style={{ marginTop: 12 }}>This is a demo of how the ladder behaves. Level names here are illustrative.</p>
      </div>
      <div>
        <h3 className="h3" style={{ marginBottom: 18 }}>Streak rewards ladder</h3>
        <ol className="ladder" aria-label="Streak levels">
          {LEVELS.map((l, i) => <li key={l.n} className={`rung ${i < idx ? 'done' : ''} ${i === idx ? 'now' : ''}`} aria-current={i === idx ? 'step' : undefined}><span className="dot" aria-hidden="true" /><strong>{l.n}</strong><span className="note">{l.at === 0 ? 'Start' : `${l.at} wins`}</span></li>)}
        </ol>
        <p className="note" style={{ marginTop: 14 }}>Wins: {s.wins} · Losses: {s.losses}</p>
      </div>
    </div>
  );
}
