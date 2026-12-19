import { useState } from 'react';
import { estimateCohort, formatRupees } from '../lib/cohort';
export default function CohortEstimator() {
  const [n, setN] = useState(30); const [d, setD] = useState(3);
  const total = estimateCohort(n, d); const fmt = formatRupees;
  return (
    <div className="panel" id="estimator">
      <div className="split" style={{ alignItems: 'center' }}>
        <div style={{ display: 'grid', gap: 28 }}>
          <label className="f" htmlFor="students">Students in the cohort: <output>{n}</output><input id="students" type="range" min={20} max={200} step={5} value={n} onChange={(e) => setN(+e.target.value)} /></label>
          <label className="f" htmlFor="days">Days in New Delhi: <output>{d}</output><input id="days" type="range" min={2} max={7} value={d} onChange={(e) => setD(+e.target.value)} /></label>
        </div>
        <div aria-live="polite"><p className="note">Starting estimate</p><p className="est">{fmt(total)}</p><p className="note" style={{ marginTop: 10 }}>{n} students × {d} days × ₹3,000. Final pricing is customised per department, so request a proposal.</p>
          <a className="btn btn-accent" style={{ marginTop: 20 }} href={`https://wa.me/918383848516?text=${encodeURIComponent(`Hi InteractUp, we would like a proposal for a University Immersion: ${n} students, ${d} days in New Delhi.`)}`} target="_blank" rel="noopener">Request proposal</a></div>
      </div>
    </div>
  );
}
