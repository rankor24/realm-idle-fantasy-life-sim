import React, { useEffect, useRef, useState } from 'react';

/**
 * Scene — a first-person "rolling small-world" viewport (CSS/SVG, no 3D engine).
 *
 * The rolling look comes from drawing the ground as a giant dome (a huge
 * ellipse): the horizon bows and the path crests over it toward the camera.
 * Forward motion = the cobble path texture scrolls + scenery sprites grow and
 * slide outward via a tiny pinhole projection (depth → scale + screen pos).
 * Distant sprites fade into a treeline so nothing floats.
 *
 * Hands (sword + torch) are fixed foreground viewmodels that bob while walking;
 * in combat the sword swings once per landed hit (attackProgress wrap).
 */

type Biome = 'woods' | 'cave';
type Mode = 'idle' | 'travel' | 'gather' | 'combat';
type Kind = 'tree' | 'bush' | 'rock';

interface Props {
  biome: Biome;
  mode: Mode;
  attackProgress?: number;
}

// --- projection constants (fractions of the viewport) ---
const HORIZON = 0.42;
const FOCAL = 0.6;
const EYE = 0.92;
const Z_NEAR = 0.9;
const Z_FAR = 7;
const SPEED = 2.2;
const COUNT = 16;
const NEAR_BIAS = 2.1; // >1 packs more sprites into the near foreground
const CURVE = 0.42; // how much the dome dips at the sides (the "small world" bow)

interface Prop {
  wx: number;
  z: number;
  h: number;
  v: number;
  kind: Kind;
}

const META: Record<Kind, { wh: number; bh: number }> = {
  tree: { wh: 1.0, bh: 184 },
  bush: { wh: 0.3, bh: 72 },
  rock: { wh: 0.55, bh: 120 },
};

const palette = (biome: Biome) =>
  biome === 'woods'
    ? {
        skyTop: '#222a32',
        skyHorizon: '#56636d',
        crest: '#3a4a37',
        grass: '#2a3a2c',
        grassDark: '#19241b',
        mtn: '#27332f',
        mtnFar: '#39454a',
        pathLo: '#3f3526',
        pathHi: '#6a5b42',
        treeCore: '#16241a',
        treeHi: '#33502f',
        glow: 'rgba(255,150,60,0.3)',
      }
    : {
        skyTop: '#07060a',
        skyHorizon: '#241b15',
        crest: '#2a2018',
        grass: '#1f1812',
        grassDark: '#120d09',
        mtn: '#181310',
        mtnFar: '#2a211a',
        pathLo: '#2c2519',
        pathHi: '#4c4334',
        treeCore: '#100c0a',
        treeHi: '#2c241c',
        glow: 'rgba(255,140,50,0.5)',
      };

/** dome horizon height at a given horizontal fraction (bows down at the sides) */
const horizonAt = (xFrac: number) => HORIZON + CURVE * (xFrac - 0.5) * (xFrac - 0.5);

// ---------------------------------------------------------------- scenery art

const Mountains: React.FC<{ fill: string; opacity: number }> = ({ fill, opacity }) => (
  <svg viewBox="0 0 240 60" preserveAspectRatio="none" width="100%" height="100%" style={{ opacity }}>
    <path d="M0,60 L0,40 L24,18 L42,34 L66,10 L92,32 L118,16 L146,36 L172,12 L200,30 L224,20 L240,38 L240,60 Z" fill={fill} />
  </svg>
);

const Treeline: React.FC<{ fill: string }> = ({ fill }) => {
  const W = 240,
    baseY = 40,
    trunk = 30,
    peaks = 26;
  let d = `M0,${baseY} L0,${trunk} `;
  for (let i = 0; i < peaks; i++) {
    const xMid = ((i + 0.5) * W) / peaks;
    const xEnd = ((i + 1) * W) / peaks;
    const hgt = 5 + ((i * 11) % 17);
    d += `L${xMid.toFixed(1)},${hgt} L${xEnd.toFixed(1)},${trunk} `;
  }
  d += `L${W},${baseY} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${baseY}`} preserveAspectRatio="none" width="100%" height="100%">
      <path d={d} fill={fill} />
    </svg>
  );
};

/** Layered low-poly pine with a lit left edge. viewBox 64x184, base at bottom. */
const Pine: React.FC<{ core: string; hi: string; variant: number }> = ({ core, hi, variant }) => {
  const k = variant % 2 === 0 ? 0 : 3;
  const fronds = [
    { y: 96, w: 26, t: 0 },
    { y: 62, w: 21, t: 34 },
    { y: 32, w: 16, t: 64 },
    { y: 10, w: 11, t: 88 },
  ];
  return (
    <svg viewBox="0 0 64 184" width="64" height="184" preserveAspectRatio="none">
      <ellipse cx="32" cy="178" rx="28" ry="7" fill="rgba(0,0,0,0.5)" />
      <rect x="28" y="150" width="8" height="30" fill="#1d130d" />
      {fronds.map((f, i) => {
        const left = 32 - f.w - (i === 0 ? k : 0);
        const right = 32 + f.w + (i === 0 ? k : 0);
        const bottom = f.t + 64;
        return (
          <g key={i}>
            <polygon points={`32,${f.t} ${left},${bottom} ${right},${bottom}`} fill={core} />
            <polygon points={`32,${f.t} ${left},${bottom} ${32 - f.w * 0.35},${bottom}`} fill={hi} opacity={0.5} />
          </g>
        );
      })}
    </svg>
  );
};

/** Clumped shrub. viewBox 64x72, base at bottom. */
const Bush: React.FC<{ core: string; hi: string }> = ({ core, hi }) => (
  <svg viewBox="0 0 64 72" width="64" height="72" preserveAspectRatio="none">
    <ellipse cx="32" cy="68" rx="26" ry="6" fill="rgba(0,0,0,0.45)" />
    {[
      [18, 50, 14],
      [34, 44, 17],
      [48, 52, 13],
    ].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill={core} />
    ))}
    {[
      [16, 44, 6],
      [33, 36, 8],
      [47, 46, 5],
    ].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill={hi} opacity={0.5} />
    ))}
  </svg>
);

/** Jagged rock pillar with a lit face. viewBox 64x120, base at bottom. */
const Rock: React.FC<{ core: string; hi: string; variant: number }> = ({ core, hi, variant }) => {
  const j = variant % 2 === 0 ? 1 : -1;
  return (
    <svg viewBox="0 0 64 120" width="64" height="120" preserveAspectRatio="none">
      <ellipse cx="32" cy="116" rx="26" ry="6" fill="rgba(0,0,0,0.5)" />
      <polygon points={`32,6 ${18 + 4 * j},60 ${24 - 3 * j},92 16,118 48,118 ${40 - 3 * j},94 ${46 + 4 * j},56`} fill={core} />
      <polygon points={`32,6 ${18 + 4 * j},60 ${28},66 ${30},10`} fill={hi} opacity={0.45} />
    </svg>
  );
};

// ------------------------------------------------------------ hand viewmodels

const Flame: React.FC = () => (
  <div className="animate-torch" style={{ position: 'relative', width: 52, height: 72, transformOrigin: 'bottom center' }}>
    <div style={{ position: 'absolute', bottom: 0, left: 8, width: 36, height: 68, background: 'radial-gradient(ellipse at 50% 78%,#ffd877 0%,#ff9a3c 36%,#e85a1c 64%,rgba(150,40,10,0) 82%)', borderRadius: '50% 50% 48% 48% / 70% 70% 30% 30%', filter: 'blur(0.5px)' }} />
    <div style={{ position: 'absolute', bottom: 9, left: 17, width: 18, height: 42, background: 'radial-gradient(ellipse at 50% 72%,#fff6cf 0%,#ffd877 55%,rgba(255,180,80,0) 80%)', borderRadius: '50% 50% 45% 45% / 70% 70% 30% 30%' }} />
    {[0, 0.6, 1.2].map((d, i) => (
      <div key={i} className="animate-ember" style={{ position: 'absolute', bottom: 40, left: 18 + i * 7, width: 3, height: 3, background: '#ffbf66', borderRadius: '50%', ['--ex' as string]: `${(i - 1) * 9}px`, animationDelay: `${d}s` }} />
    ))}
  </div>
);

const SKIN = '#c2895a';
const SKIN_HI = '#d8a273';
const SLEEVE = '#2a2620';
const BRACER = '#5a3f28';

/** Left forearm + fist gripping a sword pointing up-right. */
const SwordArm: React.FC = () => (
  <svg viewBox="0 0 220 280" width="100%" height="100%" preserveAspectRatio="xMinYMax meet">
    {/* sword */}
    <polygon points="92,150 168,24 182,32 104,166" fill="#c2c9d1" />
    <polygon points="168,24 182,32 175,30" fill="#eef2f6" />
    <polygon points="92,150 104,166 96,158" fill="#8b929a" />
    <polygon points="74,150 132,178 124,192 66,164" fill="#6a5736" />
    <polygon points="118,176 126,172 120,200 112,196" fill="#caa24a" />
    {/* forearm */}
    <polygon points="0,280 0,236 70,196 108,214 96,240 40,280" fill={SLEEVE} />
    {/* rolled sleeve cuff */}
    <polygon points="62,202 112,178 122,200 74,224" fill={BRACER} />
    {/* fist */}
    <polygon points="92,188 138,166 150,190 110,214" fill={SKIN} />
    <polygon points="96,184 132,166 138,178 104,196" fill={SKIN_HI} opacity={0.5} />
    {/* knuckles */}
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={104 + i * 9} y={172 + i * 4} width="8" height="9" rx="3" transform={`rotate(-26 ${108 + i * 9} ${176 + i * 4})`} fill="#a9764c" />
    ))}
  </svg>
);

/** Right forearm + fist gripping a torch. */
const TorchArm: React.FC = () => (
  <svg viewBox="0 0 220 280" width="100%" height="100%" preserveAspectRatio="xMaxYMax meet">
    {/* handle */}
    <polygon points="120,96 144,86 182,250 152,264" fill="#2c2017" />
    <polygon points="120,96 132,91 168,256 152,264" fill="#42301f" />
    {/* wrapped head */}
    <polygon points="104,98 152,74 162,98 118,124" fill="#4a3522" />
    {/* forearm */}
    <polygon points="220,280 220,236 150,196 112,214 124,240 180,280" fill={SLEEVE} />
    <polygon points="158,202 108,178 98,200 146,224" fill={BRACER} />
    {/* fist */}
    <polygon points="128,188 82,166 70,190 110,214" fill={SKIN} />
    <polygon points="124,184 88,166 82,178 116,196" fill={SKIN_HI} opacity={0.5} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={104 - i * 9} y={172 + i * 4} width="8" height="9" rx="3" transform={`rotate(26 ${108 - i * 9} ${176 + i * 4})`} fill="#a9764c" />
    ))}
  </svg>
);

// --------------------------------------------------------------------- scene

export const Scene: React.FC<Props> = ({ biome, mode, attackProgress }) => {
  const c = palette(biome);
  const moving = mode === 'travel';

  const rootRef = useRef<HTMLDivElement>(null);
  const propEls = useRef<(HTMLDivElement | null)[]>([]);
  const props = useRef<Prop[]>([]);
  const dims = useRef({ w: 640, h: 360 });

  if (props.current.length === 0) {
    const half = COUNT / 2;
    for (let i = 0; i < COUNT; i++) {
      const side = i < half ? -1 : 1;
      const slot = i % half;
      const t = Math.pow((slot + Math.random() * 0.7) / half, NEAR_BIAS);
      const kind: Kind = biome === 'cave' ? 'rock' : slot % 3 === 1 ? 'bush' : 'tree';
      props.current.push({
        wx: side * (kind === 'bush' ? 0.42 + Math.random() * 0.3 : 0.6 + Math.random() * 0.4),
        z: Z_NEAR + (Z_FAR - Z_NEAR) * t,
        h: 0.82 + Math.random() * 0.4,
        v: i % 4,
        kind,
      });
    }
  }

  const [swingId, setSwingId] = useState(0);
  const prevAtk = useRef(0);
  useEffect(() => {
    if (mode !== 'combat' || attackProgress == null) {
      prevAtk.current = attackProgress ?? 0;
      return;
    }
    if (attackProgress < prevAtk.current - 0.01) setSwingId((id) => id + 1);
    prevAtk.current = attackProgress;
  }, [attackProgress, mode]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ro = new ResizeObserver(() => {
      dims.current = { w: root.clientWidth, h: root.clientHeight };
    });
    ro.observe(root);
    dims.current = { w: root.clientWidth, h: root.clientHeight };

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const { w, h } = dims.current;

      for (let i = 0; i < props.current.length; i++) {
        const p = props.current[i];
        if (moving) {
          p.z -= SPEED * dt;
          if (p.z < Z_NEAR) {
            p.z += Z_FAR - Z_NEAR;
            const bush = p.kind === 'bush';
            p.wx = Math.sign(p.wx) * (bush ? 0.42 + Math.random() * 0.3 : 0.6 + Math.random() * 0.4);
            p.h = 0.82 + Math.random() * 0.4;
            p.v = (p.v + 1) % 4;
          }
        }
        const el = propEls.current[i];
        if (!el) continue;
        const m = META[p.kind];
        const scale = FOCAL / p.z;
        const xFrac = 0.5 + p.wx * scale;
        const baseYFrac = horizonAt(xFrac) + EYE * scale; // follow the dome
        const s = (m.wh * p.h * scale * h) / m.bh;
        const fog = Math.max(0, Math.min(1, (1 - p.z / Z_FAR) * 1.6));
        el.style.left = `${xFrac * w}px`;
        el.style.top = `${baseYFrac * h}px`;
        el.style.transform = `translate(-50%,-100%) scale(${s})`;
        el.style.opacity = `${biome === 'cave' ? fog * 0.92 : fog}`;
        el.style.zIndex = `${Math.round((Z_FAR - p.z) * 100)}`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [moving, biome]);

  const weaponAnim = moving ? 'animate-weapon-bob' : 'animate-weapon-sway';
  const hpct = HORIZON * 100;

  return (
    <div ref={rootRef} className="absolute inset-0 z-0 overflow-hidden" style={{ filter: 'saturate(0.9)' }}>
      {/* sky */}
      <div className="absolute inset-0" style={{ background: `linear-gradient(180deg,${c.skyTop} 0%,${c.skyHorizon} ${hpct}%, ${c.skyHorizon} 100%)` }} />

      {/* distant mountains, peeking above the dome crest */}
      <div className="absolute inset-x-0" style={{ top: `${hpct - 11}%`, height: '13%' }}>
        <Mountains fill={c.mtnFar} opacity={0.5} />
      </div>
      <div className="absolute inset-x-0" style={{ top: `${hpct - 7}%`, height: '11%' }}>
        <Mountains fill={c.mtn} opacity={0.85} />
      </div>

      {/* the rolling ground dome (a giant ellipse) */}
      <div
        className="absolute"
        style={{
          left: '-60%',
          top: `${hpct - 2}%`,
          width: '220%',
          height: '170%',
          borderRadius: '50%',
          background: `radial-gradient(ellipse at 50% 0%, ${c.crest} 0%, ${c.grass} 32%, ${c.grassDark} 70%)`,
          boxShadow: `inset 0 6px 0 rgba(255,255,255,0.04)`,
        }}
      />

      {/* distant treeline hugging the crest */}
      <div className="absolute inset-x-0" style={{ top: `${hpct - 3}%`, height: '13%', opacity: 0.85, filter: 'blur(0.5px)' }}>
        <Treeline fill={biome === 'woods' ? '#1d2a20' : '#15110d'} />
      </div>

      {/* cobble path cresting over the dome toward the horizon */}
      <div
        className={moving ? 'animate-ground' : undefined}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: `${hpct}%`,
          bottom: 0,
          clipPath: 'polygon(47% 0, 53% 0, 60% 34%, 72% 100%, 28% 100%, 40% 34%)',
          background: `
            linear-gradient(180deg, ${c.pathLo} 0%, ${c.pathHi} 100%),
            repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0 2px, rgba(0,0,0,0) 2px 20px),
            repeating-linear-gradient(180deg, rgba(0,0,0,0.28) 0 3px, rgba(0,0,0,0) 3px 18px)`,
          backgroundBlendMode: 'multiply',
        }}
      />

      {/* scenery sprites (trees / bushes / rocks) */}
      {props.current.map((_, i) => {
        const p = props.current[i];
        const m = META[p.kind];
        return (
          <div
            key={i}
            ref={(el) => (propEls.current[i] = el)}
            style={{ position: 'absolute', width: 64, height: m.bh, transformOrigin: 'bottom center', willChange: 'transform, opacity' }}
          >
            {p.kind === 'tree' ? (
              <Pine core={c.treeCore} hi={c.treeHi} variant={p.v} />
            ) : p.kind === 'bush' ? (
              <Bush core={c.treeCore} hi={c.treeHi} />
            ) : (
              <Rock core={c.treeCore} hi={c.treeHi} variant={p.v} />
            )}
          </div>
        );
      })}

      {/* horizon fog veil */}
      <div className="absolute inset-x-0" style={{ top: `${hpct - 5}%`, height: '15%', background: `linear-gradient(180deg,rgba(0,0,0,0) 0%,${c.skyHorizon} 55%,rgba(0,0,0,0) 100%)`, opacity: biome === 'cave' ? 0.45 : 0.55, filter: 'blur(6px)', zIndex: 1000 }} />

      {/* warm torch light over the lower-right */}
      <div className="animate-glow absolute" style={{ right: '-6%', bottom: '-10%', width: '70%', height: '80%', background: `radial-gradient(circle at 70% 80%,${c.glow},transparent 65%)`, zIndex: 1001, pointerEvents: 'none' }} />

      {/* enclosing darkness */}
      <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 62%,transparent ${biome === 'cave' ? 26 : 46}%,rgba(0,0,0,${biome === 'cave' ? 0.84 : 0.52}) 100%)`, zIndex: 1002, pointerEvents: 'none' }} />

      {/* film grain */}
      <div
        className="animate-grain absolute"
        style={{
          inset: '-6%',
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          opacity: 0.06,
          mixBlendMode: 'overlay',
          zIndex: 1003,
          pointerEvents: 'none',
        }}
      />

      {/* viewmodel: torch (right hand) */}
      <div className={`absolute ${weaponAnim}`} style={{ right: '-2%', bottom: 0, width: '44%', height: '70%', zIndex: 1010, pointerEvents: 'none', transformOrigin: 'bottom right' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <TorchArm />
        </div>
        <div style={{ position: 'absolute', right: '30%', top: '4%' }}>
          <Flame />
        </div>
      </div>

      {/* viewmodel: sword (left hand) — swings on landed hits in combat */}
      <div
        key={mode === 'combat' ? `s${swingId}` : 'sword'}
        className={`absolute ${mode === 'combat' ? 'animate-weapon-swing' : weaponAnim}`}
        style={{ left: '-2%', bottom: 0, width: '46%', height: '76%', zIndex: 1010, pointerEvents: 'none', transformOrigin: 'bottom left' }}
      >
        <SwordArm />
      </div>
    </div>
  );
};
