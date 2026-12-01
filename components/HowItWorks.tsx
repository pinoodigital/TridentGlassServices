'use client';

import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, Camera, FileCheck2, Pause, Play, Wrench } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const steps = [
  { icon: Camera, title: 'Call or send photos', text: 'Ring us any time, or send photos through the quote form.' },
  { icon: FileCheck2, title: 'Get a free quote', text: 'The right glass, a clear price and a time that suits you.' },
  { icon: Wrench, title: 'Fixed and fitted', text: 'We make it safe, then repair or install with a tidy finish.' },
];
const SCENE_MS = 4800;
const OR = '#FC6E08';
const NAVY = '#001736';
const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- shared bits ---------- */
function WindowFrame({ children }: { children?: React.ReactNode }) {
  return (
    <g>
      <rect x="40" y="40" width="170" height="180" rx="10" fill="#0E2A52" />
      <rect x="52" y="52" width="146" height="156" rx="4" fill="#0A2244" />
      {children}
      <rect x="40" y="40" width="170" height="180" rx="10" fill="none" stroke="#2A4A78" strokeWidth="4" />
      <line x1="125" y1="52" x2="125" y2="208" stroke="#2A4A78" strokeWidth="5" />
    </g>
  );
}
const Crack = ({ d = 0 }: { d?: number }) => (
  <motion.path
    d="M90 95 L105 112 L96 128 L114 140 L104 160 M105 112 L122 104 M96 128 L78 136 M114 140 L120 155"
    fill="none"
    stroke="#9CC3E8"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    initial={{ pathLength: 0 }}
    animate={{ pathLength: 1 }}
    transition={{ duration: 0.7, delay: d, ease }}
  />
);

/* ---------- scene 1: photo sent ---------- */
function SceneSend() {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <WindowFrame>
        <rect x="56" y="56" width="66" height="148" fill="#16365F" />
        <rect x="128" y="56" width="66" height="148" fill="#16365F" />
        <Crack d={0.1} />
      </WindowFrame>
      {/* phone */}
      <motion.g initial={{ x: 120, y: 40, rotate: 12, opacity: 0 }} animate={{ x: 0, y: 0, rotate: -6, opacity: 1 }} transition={{ delay: 0.5, duration: 0.7, ease }} style={{ transformOrigin: '235px 150px' }}>
        <rect x="190" y="80" width="90" height="160" rx="16" fill="#fff" />
        <rect x="197" y="94" width="76" height="118" rx="6" fill="#0A2244" />
        <rect x="203" y="100" width="64" height="106" rx="3" fill="#16365F" />
        <path d="M222 130 L232 142 L226 152 L238 160" fill="none" stroke="#9CC3E8" strokeWidth="1.6" strokeLinecap="round" />
        {/* focus corners */}
        <motion.g stroke={OR} strokeWidth="2.5" fill="none" strokeLinecap="round" initial={{ opacity: 0, scale: 1.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 0.4 }} style={{ transformOrigin: '235px 152px' }}>
          <path d="M210 118 v-8 h8 M252 110 h8 v8 M260 186 v8 h-8 M218 194 h-8 v-8" />
        </motion.g>
        <circle cx="235" cy="226" r="7" fill={OR} />
        <rect x="222" y="86" width="26" height="4" rx="2" fill="#D9E2EE" />
      </motion.g>
      {/* flash */}
      <motion.rect x="0" y="0" width="400" height="260" fill="#fff" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.85, 0] }} transition={{ delay: 1.7, duration: 0.45, times: [0, 0.2, 1] }} />
      {/* photo flies */}
      <motion.g initial={{ x: 0, y: 0, scale: 1, opacity: 0 }} animate={{ x: [0, 0, 105], y: [0, 0, -95], scale: [1, 1, 0.55], opacity: [0, 1, 1] }} transition={{ delay: 2.2, duration: 1.1, times: [0, 0.15, 1], ease }} style={{ transformOrigin: '235px 152px' }}>
        <rect x="203" y="100" width="64" height="106" rx="6" fill="#fff" />
        <rect x="208" y="105" width="54" height="80" rx="3" fill="#16365F" />
        <path d="M222 125 L232 137 L226 147 L238 155" fill="none" stroke="#9CC3E8" strokeWidth="1.6" strokeLinecap="round" />
      </motion.g>
      {/* sent bubble */}
      <motion.g initial={{ opacity: 0, y: 10, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 3.2, type: 'spring', stiffness: 300, damping: 18 }} style={{ transformOrigin: '345px 112px' }}>
        <rect x="300" y="95" width="88" height="34" rx="17" fill={OR} />
        <path d="M316 112 l6 6 l11 -12" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="341" y="117" fill="#fff" fontSize="13" fontWeight="700" fontFamily="inherit">Sent</text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- scene 2: quote ---------- */
function SceneQuote() {
  const rows = [0, 1, 2];
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <motion.g initial={{ y: 60, opacity: 0, rotate: -4 }} animate={{ y: 0, opacity: 1, rotate: -2 }} transition={{ duration: 0.7, ease }} style={{ transformOrigin: '170px 140px' }}>
        <rect x="80" y="28" width="180" height="214" rx="16" fill="#fff" />
        <rect x="80" y="28" width="180" height="44" rx="16" fill={NAVY} />
        <rect x="80" y="56" width="180" height="16" fill={NAVY} />
        <text x="98" y="56" fill="#fff" fontSize="14" fontWeight="800" fontFamily="inherit">QUOTE</text>
        <rect x="200" y="44" width="44" height="14" rx="7" fill={OR} />
        {rows.map((r) => (
          <g key={r}>
            <motion.circle cx="104" cy={100 + r * 34} r="10" fill="#FFF1E6" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 + r * 0.35, type: 'spring', stiffness: 400, damping: 15 }} style={{ transformOrigin: `104px ${100 + r * 34}px` }} />
            <motion.path d={`M99 ${100 + r * 34} l4 4 l7 -8`} fill="none" stroke={OR} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.75 + r * 0.35, duration: 0.3 }} />
            <motion.rect x="122" y={95 + r * 34} height="10" rx="5" fill="#D9E2EE" initial={{ width: 0 }} animate={{ width: [110, 90, 100][r] }} transition={{ delay: 0.7 + r * 0.35, duration: 0.5, ease }} />
          </g>
        ))}
        <line x1="98" y1="196" x2="242" y2="196" stroke="#E6ECF3" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="98" y="208" width="60" height="10" rx="5" fill="#D9E2EE" />
      </motion.g>
      {/* FREE stamp */}
      <motion.g initial={{ scale: 2.2, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: -14 }} transition={{ delay: 1.9, type: 'spring', stiffness: 260, damping: 14 }} style={{ transformOrigin: '235px 205px' }}>
        <rect x="190" y="186" width="90" height="38" rx="10" fill="none" stroke={OR} strokeWidth="3.5" />
        <text x="235" y="212" textAnchor="middle" fill={OR} fontSize="19" fontWeight="900" fontFamily="inherit">FREE</text>
      </motion.g>
      {/* calendar chip */}
      <motion.g initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 2.7, duration: 0.6, ease }}>
        <rect x="282" y="70" width="104" height="58" rx="14" fill="#fff" />
        <rect x="294" y="82" width="34" height="34" rx="8" fill={NAVY} />
        <rect x="294" y="82" width="34" height="10" rx="4" fill={OR} />
        <text x="311" y="111" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800" fontFamily="inherit">9</text>
        <text x="336" y="96" fill={NAVY} fontSize="11" fontWeight="800" fontFamily="inherit">Booked</text>
        <text x="336" y="112" fill="#6B7A90" fontSize="10" fontWeight="600" fontFamily="inherit">9:00 am</text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- scene 3: fixed ---------- */
function SceneFixed() {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <WindowFrame>
        <defs>
          <clipPath id="pane-l"><rect x="56" y="56" width="66" height="148" /></clipPath>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#CFE6FA" />
            <stop offset="1" stopColor="#8DBDE6" />
          </linearGradient>
        </defs>
        <rect x="128" y="56" width="66" height="148" fill="url(#glass)" opacity="0.9" />
        <g clipPath="url(#pane-l)">
          {/* old cracked pane slides out */}
          <motion.g initial={{ y: 0 }} animate={{ y: 170 }} transition={{ delay: 0.5, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
            <rect x="56" y="56" width="66" height="148" fill="#16365F" />
            <path d="M74 95 L86 112 L79 128 L94 140 L85 160" fill="none" stroke="#9CC3E8" strokeWidth="2" strokeLinecap="round" />
          </motion.g>
          {/* new pane drops in */}
          <motion.g initial={{ y: -170 }} animate={{ y: 0 }} transition={{ delay: 1.3, duration: 0.8, ease }}>
            <rect x="56" y="56" width="66" height="148" fill="url(#glass)" />
          </motion.g>
          {/* shine */}
          <motion.rect x="40" y="40" width="22" height="200" fill="#fff" opacity="0.55" transform="skewX(-18)" initial={{ x: -40 }} animate={{ x: 200 }} transition={{ delay: 2.2, duration: 0.8, ease: 'easeInOut' }} />
        </g>
      </WindowFrame>
      {/* sparkles */}
      {[
        [64, 44, 0],
        [210, 70, 0.15],
        [196, 214, 0.3],
      ].map(([x, y, d], i) => (
        <motion.path
          key={i}
          d={`M${x} ${(y as number) - 9} L${(x as number) + 3} ${(y as number) - 3} L${(x as number) + 9} ${y} L${(x as number) + 3} ${(y as number) + 3} L${x} ${(y as number) + 9} L${(x as number) - 3} ${(y as number) + 3} L${(x as number) - 9} ${y} L${(x as number) - 3} ${(y as number) - 3}Z`}
          fill={OR}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 1] }}
          transition={{ delay: 2.6 + (d as number), duration: 0.5 }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      ))}
      {/* done badge */}
      <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 3, type: 'spring', stiffness: 300, damping: 15 }} style={{ transformOrigin: '305px 130px' }}>
        <circle cx="305" cy="118" r="46" fill={OR} />
        <circle cx="305" cy="118" r="46" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="6" />
        <path d="M285 118 l13 13 l24 -26" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="262" y="176" width="86" height="30" rx="15" fill="#fff" />
        <text x="305" y="196" textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="800" fontFamily="inherit">All done!</text>
      </motion.g>
    </motion.g>
  );
}

const scenes = [SceneSend, SceneQuote, SceneFixed];

export default function HowItWorks() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-80px' });
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [cycle, setCycle] = useState(0);
  const running = inView && playing && !reduce;
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (inView) setStarted(true);
  }, [inView]);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => {
      setStep((s) => (s + 1) % steps.length);
      setCycle((c) => c + 1);
    }, SCENE_MS);
    return () => clearTimeout(t);
  }, [step, running]);

  const Scene = scenes[step];
  const go = (i: number) => {
    setStep(i);
    setCycle((c) => c + 1);
  };

  return (
    <div className="container mt-16 sm:mt-20">
      <div ref={ref} className="overflow-hidden rounded-[2rem] bg-navy text-white">
        <div className="grid lg:grid-cols-12">
          {/* stage */}
          <div className="relative lg:col-span-7">
            <div className="relative h-full min-h-[260px] overflow-hidden bg-gradient-to-br from-[#0A2244] to-navy-900 sm:min-h-[320px]">
              <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:20px_20px]" />
              <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brand/25 blur-[90px]" />
              <svg viewBox="0 0 400 260" className="relative mx-auto block h-full w-full max-w-[620px] p-4 font-display" role="img" aria-label={`Animation: ${steps[step].title}`}>
                <AnimatePresence mode="wait">
                  {(started || reduce) && <Scene key={`${step}-${cycle}`} />}
                </AnimatePresence>
              </svg>
              {/* caption + controls */}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                <AnimatePresence mode="wait">
                  <motion.span key={step} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -6, opacity: 0 }} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                    Step {step + 1} · {steps[step].title}
                  </motion.span>
                </AnimatePresence>
                {!reduce && (
                  <button onClick={() => setPlaying((p) => !p)} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 backdrop-blur transition-colors hover:bg-brand" aria-label={playing ? 'Pause animation' : 'Play animation'}>
                    {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* steps */}
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <span className="eyebrow">How it works</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Three simple steps<span className="text-brand">.</span>
            </h2>
            <ol className="mt-6 grid gap-2">
              {steps.map((s, i) => {
                const on = i === step;
                return (
                  <li key={s.title}>
                    <button onClick={() => go(i)} className={`group relative flex w-full items-start gap-4 overflow-hidden rounded-2xl p-3.5 text-left transition-colors ${on ? 'bg-white/[.07]' : 'hover:bg-white/[.04]'}`} aria-current={on ? 'step' : undefined}>
                      <span className={`font-display text-2xl font-black tabular-nums leading-none transition-colors ${on ? 'text-brand' : 'text-white/25 group-hover:text-white/50'}`}>0{i + 1}</span>
                      <span className="min-w-0">
                        <span className={`block font-display text-base font-bold transition-colors ${on ? 'text-white' : 'text-white/70'}`}>{s.title}</span>
                        <span className={`block text-sm leading-relaxed transition-colors ${on ? 'text-white/65' : 'text-white/40'}`}>{s.text}</span>
                      </span>
                      {on && (
                        <span className="absolute inset-x-3.5 bottom-0 h-0.5 overflow-hidden rounded-full bg-white/10">
                          <motion.span
                            key={`${cycle}-${running}`}
                            className="block h-full bg-brand"
                            initial={{ width: running ? '0%' : '100%' }}
                            animate={{ width: '100%' }}
                            transition={{ duration: running ? SCENE_MS / 1000 : 0, ease: 'linear' }}
                          />
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
            <a href="/#quote" className="group mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-white/80 transition-colors hover:text-brand">
              Get started <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
