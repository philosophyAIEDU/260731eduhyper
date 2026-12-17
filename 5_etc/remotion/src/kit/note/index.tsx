import React from 'react';
import type { CSSProperties } from 'react';
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, count, draw, float, mx, pop, prog, spr, up } from '../anim';
import { type IconName, iconSvg } from '../icons';
import { N } from './palette';
import './fonts';
import './note.css';

// ────────────────────────────────────────────────────────────────────────────────
// 노트 테마 (Note) — 흰 노트 위에 한 문장씩 써 내려가는 설명형 모션그래픽
//
//   · 한 화면 = 위쪽 한 문장 + 그림 요소 1~3개. 핵심어는 굵게 + 형광펜이 그어짐.
//   · 손글씨 메모는 '써지듯이' 왼쪽부터 나타나고, 밑줄·동그라미·화살표는 펜으로 그려짐.
//   · 색은 네이비 + 황금색만. 글자는 진한 네이비(N.ink).
//   · 필로소피 캐릭터는 화면 가장자리에서 고개를 내밀고 말풍선/감정 표시로 반응.
//
// 모든 컴포넌트는 t(초, 영상 전체 기준)를 받아 그 순간의 모습을 그립니다 (CSS 애니메이션 금지).
// ────────────────────────────────────────────────────────────────────────────────

export { N };
type Box = { x: number; y: number; w?: number; h?: number };
type P = { style?: CSSProperties };

/** 장면: s~e 초. Studio 타임라인에 블록으로 보이고, 앞뒤 0.3초 페이드. children 은 t(전체 기준 초)를 받는 함수. */
export const NScene: React.FC<{ s: number; e: number; name?: string; children: (t: number) => React.ReactNode }> = ({ s, e, name, children }) => {
  const { fps } = useVideoConfig();
  const from = Math.round(s * fps);
  return (
    <Sequence from={from} durationInFrames={Math.max(1, Math.round(e * fps) - from)} name={name} layout="none">
      <SceneBody s={s} e={e} from={from}>{children}</SceneBody>
    </Sequence>
  );
};
const SceneBody: React.FC<{ s: number; e: number; from: number; children: (t: number) => React.ReactNode }> = ({ s, e, from, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame + from) / fps;
  const o = prog(t, s, 0.3, E.p2) * (1 - prog(t, e - 0.3, 0.3, E.p2in));
  const lift = prog(t, e - 0.3, 0.3, E.p2in);
  return <AbsoluteFill style={{ opacity: o, transform: lift ? `translateY(${-18 * lift}px)` : undefined }}>{children(t)}</AbsoluteFill>;
};

/** 배경 종이: 따뜻한 흰색 + 아주 옅은 노트 점 격자 + 구석의 은은한 네이비·황금 빛. */
export const Paper: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill className="nt-paper">
    <div className="nt-glow" style={{ left: -260 + 30 * Math.sin(t / 7), top: -300, background: `radial-gradient(circle, ${N.goldSoft} 0%, rgba(255,233,168,0) 68%)` }} />
    <div className="nt-glow" style={{ right: -320, bottom: -360 + 30 * Math.cos(t / 8), background: 'radial-gradient(circle, rgba(46,85,150,.14) 0%, rgba(46,85,150,0) 68%)' }} />
  </AbsoluteFill>
);

/** 문장 조각: 그냥 문자열 · { b: '핵심어' } 굵게+형광펜 · { g: '단어' } 황금색 글자. */
export type Part = string | { b: string } | { g: string };

/** 위쪽 한 문장 (레퍼런스의 장점: 말하는 문장이 곧 디자인). 핵심어에 형광펜이 그어집니다. */
export const Headline: React.FC<{ t: number; at: number; parts: Part[]; y?: number; size?: number }> = ({ t, at, parts, y = 96, size = 68 }) => {
  const hl = prog(t, at + 0.35, 0.55, E.p2io);
  return (
    <div className="nt-head" style={{ top: y, fontSize: size, ...mx(up(t, at, 18)) }}>
      {parts.map((p, i) => typeof p === 'string' ? <span key={i}>{p}</span>
        : 'b' in p ? <b key={i} className="nt-mark" style={{ backgroundSize: `${100 * hl}% 42%` }}>{p.b}</b>
          : <span key={i} style={{ color: N.goldDeep, fontWeight: 800 }}>{p.g}</span>)}
    </div>
  );
};

/** 손글씨 메모 — 왼쪽부터 써지듯 나타남 (글자 수에 비례한 시간). */
export const Pen: React.FC<P & Box & { t: number; at: number; text: string; size?: number; color?: string; align?: 'left' | 'center' | 'right'; rotate?: number }> =
  ({ t, at, text, x, y, w = 1200, size = 58, color = N.ink, align = 'center', rotate = -1.5, style }) => {
    const d = Math.min(1.4, 0.18 + text.length * 0.045);
    const r = prog(t, at, d, E.linear);
    const left = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
    return (
      <div className="nt-pen" style={{ left, top: y, width: w, fontSize: size, color, textAlign: align, transform: `rotate(${rotate}deg)`,
        clipPath: `inset(-20% ${100 - 100 * r}% -20% -2%)`, opacity: r > 0 ? 1 : 0, ...style }}>{text}</div>
    );
  };

// 손으로 그린 듯한 선들 — viewBox 안의 path 를 pathLength=1 로 그려 나갑니다.
const Stroke: React.FC<Box & { t: number; at: number; d?: number; vb: string; paths: string[]; color?: string; sw?: number }> =
  ({ t, at, d = 0.55, x, y, w = 300, h = 100, vb, paths, color = N.gold, sw = 7 }) => (
    <svg className="nt-abs" style={{ left: x, top: y, width: w, height: h, overflow: 'visible' }} viewBox={vb} preserveAspectRatio="none">
      {paths.map((p, i) => (
        <path key={i} d={p} pathLength={1} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray="1 1" vectorEffect="non-scaling-stroke" style={draw(t, at + i * d * 0.8, d)} />
      ))}
    </svg>
  );
/** 물결 밑줄 */
export const Underline: React.FC<Box & { t: number; at: number; color?: string }> = (p) =>
  <Stroke {...p} h={p.h ?? 40} vb="0 0 300 40" paths={['M4 26 C 60 14, 110 34, 170 22 S 260 14, 296 20']} />;
/** 손으로 그린 동그라미 (살짝 겹쳐서 끝남) */
export const Circle: React.FC<Box & { t: number; at: number; color?: string }> = (p) =>
  <Stroke {...p} d={0.7} vb="0 0 300 200" paths={['M168 14 C 80 6, 12 44, 14 104 C 16 168, 110 196, 190 184 C 262 172, 298 128, 286 76 C 274 26, 200 6, 120 22']} />;
/** 휘어진 화살표 (from 왼쪽 아래 → to 오른쪽 위 방향, flip 으로 좌우 반전) */
export const Arrow: React.FC<Box & { t: number; at: number; color?: string; flip?: boolean }> = ({ flip, ...p }) =>
  <Stroke {...p} vb="0 0 200 120" paths={flip
    ? ['M190 110 C 150 60, 90 30, 20 24', 'M44 6 L 18 24 L 42 46']
    : ['M10 110 C 50 60, 110 30, 180 24', 'M156 6 L 182 24 L 158 46']} />;
/** 세로 구분선 (손으로 그은 느낌) */
export const Divider: React.FC<Box & { t: number; at: number; color?: string }> = (p) =>
  <Stroke {...p} w={p.w ?? 24} d={0.6} vb="0 0 24 400" paths={['M12 4 C 9 100, 15 200, 11 300 S 13 380, 12 396']} />;

/** 아이콘 타일 — 네이비 면 + 황금 아이콘 (또는 글자). 아래에 손글씨 이름. */
export const Tile: React.FC<Box & { t: number; at: number; icon?: IconName; text?: string; label?: string; size?: number; tone?: 'navy' | 'gold' | 'mist' }> =
  ({ t, at, x, y, icon, text, label, size = 190, tone = 'navy' }) => {
    const bg = tone === 'navy' ? N.navy : tone === 'gold' ? N.gold : N.mist;
    const fg = tone === 'navy' ? N.gold : tone === 'gold' ? N.ink : N.navy;
    return (
      <div className="nt-abs" style={{ left: x - size / 2, top: y - size / 2, width: size, ...mx(pop(t, at), float(t, 4, 3.6, at)) }}>
        <div className="nt-tile" style={{ width: size, height: size, borderRadius: size * 0.26, background: bg }}>
          {icon ? <span className="nt-ico" style={{ width: size * 0.5, height: size * 0.5 }} dangerouslySetInnerHTML={{ __html: iconSvg(icon, fg) }} />
            : <span style={{ color: fg, fontSize: size * 0.36, fontWeight: 900 }}>{text}</span>}
        </div>
        {label && <div className="nt-pen nt-tile-label" style={{ fontSize: Math.round(size * 0.27), opacity: prog(t, at + 0.25, 0.3) }}>{label}</div>}
      </div>
    );
  };

/** 휴대폰 화면 — 말풍선이 차례로 올라옵니다. me: 내가 보낸 말(황금), 아니면 상대(흰색). */
export type Bubble = { at: number; text: string; me?: boolean };
export const Phone: React.FC<Box & { t: number; at: number; title: string; bubbles: Bubble[]; scale?: number }> = ({ t, at, x, y, title, bubbles, scale = 1 }) => {
  const { v } = spr(t, at, 0.7, 9);
  return (
    <div className="nt-abs nt-phone" style={{ left: x - 200, top: y, transform: `translateY(${(1 - v) * 260}px) scale(${scale})`, transformOrigin: '50% 0', opacity: prog(t, at, 0.25) }}>
      <div className="nt-phone-bar"><span className="nt-phone-dot" />{title}</div>
      <div className="nt-phone-body">
        {bubbles.map((b, i) => (
          <div key={i} className={`nt-bub ${b.me ? 'me' : ''}`} style={mx(up(t, b.at, 14))}>{b.text}</div>
        ))}
      </div>
    </div>
  );
};

/** 큰 숫자 — 황금색으로 세어 올라감. */
export const BigNum: React.FC<Box & { t: number; at: number; n: number; suffix?: string; label?: string; d?: number }> = ({ t, at, x, y, n, suffix = '', label, d = 1.4 }) => (
  <div className="nt-abs nt-big" style={{ left: x - 700, top: y, width: 1400, ...mx(up(t, at, 20)) }}>
    <span className="nt-big-n">{count(t, at, d, n).toLocaleString('ko-KR')}</span><span className="nt-big-s">{suffix}</span>
    {label && <div className="nt-big-l" style={{ opacity: prog(t, at + d * 0.6, 0.4) }}>{label}</div>}
  </div>
);

/** 체크 / 엑스 표시가 붙은 한 줄 (비교 화면용). */
export const Mark: React.FC<Box & { t: number; at: number; ok?: boolean; text: string; size?: number }> = ({ t, at, x, y, ok = true, text, size = 46 }) => (
  <div className="nt-abs nt-mark-row" style={{ left: x, top: y, fontSize: size, ...mx(up(t, at, 14)) }}>
    <span className="nt-mark-ico" style={{ background: ok ? N.gold : N.mist }} dangerouslySetInnerHTML={{ __html: iconSvg(ok ? 'check' : 'x', ok ? N.ink : N.muted) }} />
    <span>{text}</span>
  </div>
);

/** 필로소피 캐릭터 — 화면 가장자리에서 고개를 내밀고, 말풍선(say)이나 감정(emote)으로 반응. */
export const Philosopher: React.FC<{ t: number; at: number; side?: 'left' | 'right'; size?: number; out?: number;
  say?: { at: number; text: string }; emote?: { at: number; mark: '!' | '?' | '♪' } }> = ({ t, at, side = 'right', size = 430, out, say, emote }) => {
  const inn = spr(t, at, 0.62, 8).v;
  const leave = out === undefined ? 0 : prog(t, out, 0.45, E.p2in);
  const dy = (1 - inn) * 520 + leave * 520;
  const tilt = (side === 'right' ? -1 : 1) * (4 * (1 - inn) + 1.5 * Math.sin(t * 1.3));
  const pos: CSSProperties = side === 'right' ? { right: 70 } : { left: 70 };
  return (
    <>
      <div className="nt-abs nt-phil" style={{ ...pos, bottom: -40, width: size, transform: `translateY(${dy}px) rotate(${tilt}deg)` }}>
        <Img src={staticFile('characters/philosophy.png')} style={{ width: '100%', transform: side === 'left' ? 'scaleX(-1)' : undefined }} />
        {emote && <div className="nt-emote" style={{ [side === 'right' ? 'left' : 'right']: 10, ...mx(pop(t, emote.at)) }}>{emote.mark}</div>}
      </div>
      {say && (
        <div className="nt-abs nt-say" style={{ ...(side === 'right' ? { right: 70 + size * 0.78 } : { left: 70 + size * 0.78 }), bottom: size * 0.95 - dy,
          ...mx(pop(t, say.at)), opacity: prog(t, say.at, 0.2) * (1 - leave) }}>
          <span className="nt-pen" style={{ position: 'static', fontSize: 48 }}>{say.text}</span>
        </div>
      )}
    </>
  );
};

/** 챕터 표시 — 왼쪽 위 작은 네이비 칩 (번호는 황금색). 장면이 바뀌어도 같은 챕터면 그대로. */
export const Chapter: React.FC<{ t: number; at: number; no: string; label: string }> = ({ t, at, no, label }) => (
  <div className="nt-chap" style={mx(up(t, at, 10))}>
    <span className="nt-chap-no">{no}</span><span>{label}</span>
  </div>
);

/** 채널 서명 — 오른쪽 위 작게. */
export const Brand: React.FC<{ text?: string }> = ({ text = '필로소피 AI 교육' }) => <div className="nt-brand"><i />{text}</div>;

/** 챕터 전환 — 황금 붓질이 화면을 한 번 쓸고 지나갑니다 (at 에서 0.8초). */
export const InkWipe: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const p = prog(t, at, 0.8, E.p2io);
  if (p <= 0 || p >= 1) return null;
  const x = -60 + 220 * p; // % 단위 이동
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 50 }}>
      <div style={{ position: 'absolute', top: -200, bottom: -200, left: `${x - 60}%`, width: '60%', transform: 'skewX(-14deg)',
        background: `linear-gradient(90deg, rgba(212,160,23,0) 0%, ${N.gold} 18%, ${N.gold} 70%, ${N.navy} 70%, ${N.navy} 100%)` }} />
    </AbsoluteFill>
  );
};
