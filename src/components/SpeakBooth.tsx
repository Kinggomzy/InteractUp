import { useEffect, useRef, useState } from 'react';
import { scoreSpeech, type Result } from '../lib/speech';

const TOPICS = ['Would you rather lose your phone or your wallet for a month?', 'Your city just announced a four-day work week. Convince a sceptic.', 'Explain the internet to someone from 1950.', 'Pitch a new national holiday and why it deserves a day off.', 'Is failing in public better than succeeding in private?', 'Sell a pen to a person who only uses voice notes.', 'What would you teach every 15-year-old in India?', 'Defend pineapple on pizza as a serious business idea.', 'Your best friend moves abroad. Give a farewell toast.', 'Make the case for studying something you are bad at.'];
const DURATION = 30;
type Phase = 'idle' | 'recording' | 'done';
const micMessage = (e: unknown) => {
  const name = (e as DOMException)?.name;
  if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) return 'This page cannot use a microphone here. Open it over https in an up-to-date browser. You will be timed without audio.';
  if (name === 'NotAllowedError' || name === 'SecurityError') return 'Microphone access is blocked. Click the lock icon in the address bar, allow the microphone, then try again. Meanwhile you will be timed without audio.';
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'No microphone was found. Plug one in and try again. Meanwhile you will be timed without audio.';
  if (name === 'NotReadableError' || name === 'AbortError') return 'Your microphone is in use by another app. Close it and try again. Meanwhile you will be timed without audio.';
  return 'The microphone could not start. You will be timed without audio.';
};

type RecognitionResult = { isFinal: boolean; 0: { transcript: string } };
type RecognitionEvent = { resultIndex: number; results: ArrayLike<RecognitionResult> };
interface Recognition { lang: string; continuous: boolean; interimResults: boolean; onresult: ((e: RecognitionEvent) => void) | null; onerror: (() => void) | null; start(): void; stop(): void }
type RecognitionCtor = new () => Recognition;
const w = typeof window !== 'undefined' ? (window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }) : null;
const SR: RecognitionCtor | null = w ? w.SpeechRecognition || w.webkitSpeechRecognition || null : null;

export default function SpeakBooth() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [topic, setTopic] = useState('');
  const [left, setLeft] = useState(DURATION);
  const [text, setText] = useState('');
  const [res, setRes] = useState<Result | null>(null);
  const [err, setErr] = useState('');
  const [mic, setMic] = useState(true);
  const [support, setSupport] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);
  const refs = useRef<{ stream?: MediaStream; ctx?: AudioContext; raf?: number; rec?: Recognition; timer?: number; text: string; voiced: number; frames: number; topic: string }>({ text: '', voiced: 0, frames: 0, topic: '' });

  const stopAll = () => { const r = refs.current; if (r.raf) cancelAnimationFrame(r.raf); if (r.timer) clearInterval(r.timer); try { r.rec?.stop(); } catch {} r.stream?.getTracks().forEach((t) => t.stop()); r.ctx?.close().catch(() => {}); r.stream = undefined; r.ctx = undefined; };
  useEffect(() => stopAll, []);
  useEffect(() => {
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) setSupport('Your browser or connection cannot record audio on this page. You can still take the 30-second challenge as a timer.');
    else if (!SR) setSupport('Live transcription needs Chrome or Edge. In this browser we will score your voice activity only.');
  }, []);

  const draw = (an?: AnalyserNode) => {
    const c = canvas.current; if (!c) return; const g = c.getContext('2d')!; const dpr = devicePixelRatio || 1;
    c.width = c.clientWidth * dpr; c.height = c.clientHeight * dpr;
    const data = new Uint8Array(an ? an.fftSize : 0);
    const loop = () => {
      const r = refs.current; r.raf = requestAnimationFrame(loop);
      g.clearRect(0, 0, c.width, c.height); const mid = c.height / 2; let amp = 0.04;
      if (an) { an.getByteTimeDomainData(data); let s = 0; for (const v of data) s += Math.abs(v - 128); amp = s / data.length / 128; r.frames++; if (amp > 0.02) r.voiced++; }
      const bars = 64, bw = c.width / bars; const grad = g.createLinearGradient(0, 0, c.width, 0); grad.addColorStop(0, '#C2B067'); grad.addColorStop(1, '#EFBF04'); g.fillStyle = grad;
      for (let i = 0; i < bars; i++) { const wave = Math.sin(i * 0.5 + performance.now() / 260) * 0.5 + 0.55; const hh = Math.max(3 * dpr, Math.min(mid * 1.8, amp * 5 * mid * wave + 3 * dpr)); g.beginPath(); g.roundRect(i * bw + bw * 0.2, mid - hh / 2, bw * 0.6, hh, bw * 0.3); g.fill(); }
    };
    loop();
  };

  const start = async () => {
    setErr(''); setRes(null); setText('');
    const t = TOPICS[Math.floor(Math.random() * TOPICS.length)]; setTopic(t); refs.current = { text: '', voiced: 0, frames: 0, topic: t };
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new AudioContext(); const an = ctx.createAnalyser(); an.fftSize = 512; ctx.createMediaStreamSource(stream).connect(an);
      Object.assign(refs.current, { stream, ctx }); setMic(true); draw(an);
    } catch (e) { setMic(false); setErr(micMessage(e)); draw(); }
    if (SR) { try { const rec = new SR(); rec.lang = 'en-IN'; rec.continuous = true; rec.interimResults = true; let fin = ''; rec.onresult = (e) => { let interim = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const tx = e.results[i][0].transcript; if (e.results[i].isFinal) fin += tx + ' '; else interim += tx; } refs.current.text = fin + interim; setText(fin + interim); }; rec.onerror = () => {}; rec.start(); refs.current.rec = rec; } catch {} }
    setPhase('recording'); setLeft(DURATION); const t0 = Date.now();
    refs.current.timer = window.setInterval(() => { const l = Math.max(0, DURATION - Math.floor((Date.now() - t0) / 1000)); setLeft(l); if (l <= 0) finish(); }, 250);
  };

  const finish = () => {
    const r = refs.current; const spoken = r.text.trim(); stopAll();
    setRes(scoreSpeech({ spoken, topic: r.topic, voiced: r.voiced, frames: r.frames, duration: DURATION })); setPhase('done');
  };
  const tip = (r: Result) => !mic ? 'No audio was captured, so these scores are not meaningful. Allow the microphone and try again.' : !r.heard ? 'We could not capture a transcript in this browser, so only your voice activity was scored. Chrome or Edge give the full diagnostic.' : r.fillers > 3 ? 'Swap filler words for a silent pause. A pause sounds confident.' : r.wpm < 110 ? 'Pick up the pace a little. 130 to 160 words per minute feels natural.' : r.wpm > 170 ? 'Slow down and let key points land.' : 'Strong, steady delivery. Try a tougher topic next.';
  const shareText = res ? encodeURIComponent(`I just scored ${res.fluency}/100 fluency on the InteractUp 30-second Speaker Booth. Try it free: https://interactup.in/booth`) : '';

  return (
    <div className="panel panel-dark" data-booth>
      <div className="split" style={{ alignItems: 'start', gap: 32 }}>
        <div>
          <p className="note" style={{ marginBottom: 10 }}>Your impromptu topic</p>
          <p className="topic" aria-live="polite">{topic || 'Press start and we will hand you a topic.'}</p>
          <div className="row" style={{ marginTop: 28 }}>
            {phase !== 'recording' && <button className="btn btn-accent" onClick={start}>{phase === 'done' ? 'Try again' : 'Start 30s challenge'}</button>}
            {phase === 'recording' && <button className="btn btn-ghost" onClick={finish}>Finish early</button>}
          </div>
          {support && !err && phase === 'idle' && <p className="note" style={{ marginTop: 16 }}>{support}</p>}
          {err && <p className="note" role="alert" style={{ marginTop: 16, color: '#EFBF04' }}>{err}</p>}
        </div>
        <div style={{ display: 'grid', placeItems: 'center' }}>
          <div className="timer-ring" style={{ ['--p' as any]: phase === 'recording' ? ((DURATION - left) / DURATION) * 100 : phase === 'done' ? 100 : 0 }} role="timer" aria-label={`${left} seconds left`}><b>{left}</b></div>
        </div>
      </div>
      <div style={{ marginTop: 28 }}><canvas ref={canvas} className="wave" aria-label="Live voice waveform" role="img" /></div>
      <div className="transcript" style={{ marginTop: 18 }} aria-live="off"><span className="note">Live transcript</span><p style={{ marginTop: 6 }}>{text || (phase === 'recording' && !SR ? 'Live transcription is not supported in this browser. Keep talking, you are being timed.' : 'Your words will appear here as you speak.')}</p></div>
      {res && (
        <div style={{ marginTop: 32 }} role="region" aria-label="Your up-skilling diagnostic" aria-live="polite">
          <h3 className="h3" style={{ marginBottom: 18 }}>Your up-skilling diagnostic</h3>
          <div className="scoregrid">
            <div className="score"><b>{res.fluency}</b><span>Fluency score</span><div className="bar"><i style={{ ['--v' as any]: res.fluency }} /></div></div>
            <div className="score"><b>{res.heard ? res.relevance : '–'}</b><span>Topic relevance</span><div className="bar"><i style={{ ['--v' as any]: res.relevance }} /></div></div>
            <div className="score"><b>{res.heard ? res.wpm : '–'}</b><span>Pace, words per minute</span><div className="bar"><i style={{ ['--v' as any]: Math.min(100, res.wpm / 1.8) }} /></div></div>
            <div className="score"><b>{res.heard ? res.fillers : '–'}</b><span>Filler words</span><div className="bar"><i style={{ ['--v' as any]: Math.max(0, 100 - res.fillers * 12) }} /></div></div>
          </div>
          <p className="note" style={{ marginTop: 18 }}>{tip(res)}</p>
          <div className="row" style={{ marginTop: 18 }}>
            <a className="btn btn-ghost btn-sm" href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noopener">Share on WhatsApp</a>
            <a className="btn btn-ghost btn-sm" href="https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t" target="_blank" rel="noopener">Join the speaking group</a>
          </div>
        </div>
      )}
      <p className="note" style={{ marginTop: 22 }}>Audio is analysed in your browser and is never uploaded. {!mic && 'Microphone unavailable.'}</p>
    </div>
  );
}
