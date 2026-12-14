import React from 'react';
import type { CSSProperties } from 'react';
import { Img, staticFile } from 'remotion';
import { E, mx, pop, prog, spr } from '../../kit/anim';
import { GOLD, Icon } from './gfx';
import type { IconName } from '../../kit/icons';

// 모션 장면에서 쓰는 작은 UI 모형들 (창 · 앱 아이콘 · 커서 · 화살표). 모두 t 의 순수 함수.

export const box = (x: number, y: number, w?: number, h?: number): CSSProperties => ({ position: 'absolute', left: x, top: y, width: w, height: h });

/** 어두운 유리 창 + 제목 줄. */
export const Win: React.FC<{ title: string; style?: CSSProperties; children?: React.ReactNode; light?: boolean }> = ({ title, style, children, light }) => (
  <div className={`mwin${light ? ' light' : ''}`} style={style}>
    <div className="mwin-h"><i /><i /><i /><span>{title}</span></div>
    <div className="mwin-b">{children}</div>
  </div>
);

/** 실제 녹화에서 뽑은 아티팩트 화면. */
export const ArtifactShot: React.FC<{ style?: CSSProperties }> = ({ style }) => (
  <Img src={staticFile('claude-artifact-app/artifact.jpg')} alt="" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '0 0', ...style }} />
);

/** 금색 앱 아이콘 + 이름. */
export const AppIcon: React.FC<{ t: number; at: number; x: number; y: number; size?: number; label?: string; icon?: IconName }> = ({ t, at, x, y, size = 190, label = 'AI 과제 설계 도구', icon = 'app' }) => (
  <div style={{ ...box(x, y, size), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, ...mx(pop(t, at)) }}>
    <div className="appicon" style={{ width: size, height: size, borderRadius: size * 0.24 }}>
      <Icon name={icon} color="#1a1420" size={size * 0.55} />
    </div>
    {label && <div style={{ fontSize: size * 0.17, fontWeight: 800, whiteSpace: 'nowrap', color: '#fff', textShadow: '0 4px 16px rgba(0,0,0,.7)' }}>{label}</div>}
  </div>
);

/** 화살표 커서: path = [[초, x, y], …] 사이를 부드럽게 움직이고, clicks 초마다 물결이 퍼진다. */
export const Cursor: React.FC<{ t: number; path: [number, number, number][]; clicks?: number[]; show?: number }> = ({ t, path, clicks = [], show = path[0][0] }) => {
  let x = path[0][1];
  let y = path[0][2];
  for (let i = 1; i < path.length; i++) {
    const p = prog(t, path[i - 1][0], path[i][0] - path[i - 1][0], E.p2io);
    if (t >= path[i - 1][0]) { x = path[i - 1][1] + (path[i][1] - path[i - 1][1]) * p; y = path[i - 1][2] + (path[i][2] - path[i - 1][2]) * p; }
  }
  const down = clicks.some((c) => t >= c && t < c + 0.15);
  return (
    <>
      {clicks.map((c) => {
        const p = prog(t, c, 0.6, E.p2);
        return t >= c && p < 1 ? <div key={c} style={{ position: 'absolute', left: x - 70 * p, top: y - 70 * p, width: 140 * p, height: 140 * p, borderRadius: '50%', border: `${6 * (1 - p) + 1}px solid ${GOLD}`, opacity: 1 - p }} /> : null;
      })}
      <svg viewBox="0 0 40 48" style={{ position: 'absolute', left: x - 6, top: y - 4, width: 46, height: 55, opacity: prog(t, show, 0.25), transform: `scale(${down ? 0.86 : 1})`, filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.6))' }}>
        <path d="M6 4l28 22-13 2 8 15-6 3-8-15-9 9z" fill="#fff" stroke="#17131d" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    </>
  );
};

/** 그려지는 화살표 (x1,y1 → x2,y2). */
export const Arrow: React.FC<{ t: number; at: number; x1: number; y1: number; x2: number; y2: number; color?: string; w?: number; d?: number }> = ({ t, at, x1, y1, x2, y2, color = GOLD, w = 8, d = 0.4 }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 26;
  const p1 = `${x2 - h * Math.cos(a - 0.5)} ${y2 - h * Math.sin(a - 0.5)}`;
  const p2 = `${x2 - h * Math.cos(a + 0.5)} ${y2 - h * Math.sin(a + 0.5)}`;
  return (
    <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, overflow: 'visible', pointerEvents: 'none', opacity: t < at ? 0 : 1 }} fill="none">
      <path d={`M${x1} ${y1}L${x2} ${y2}M${p1}L${x2} ${y2}L${p2}`} pathLength={1} strokeDasharray={1} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
        style={{ strokeDashoffset: 1 - prog(t, at, d, E.p2io), filter: `drop-shadow(0 0 10px ${color})` }} />
    </svg>
  );
};

/** 숫자 원 + 글자 줄. */
export const NumRow: React.FC<{ t: number; at: number; n: number | string; text: React.ReactNode; color?: string; size?: number; style?: CSSProperties }> = ({ t, at, n, text, color = GOLD, size = 44, style }) => {
  const s = spr(t, at, 0.55, 12).v;
  return (
    <div className="numrow" style={{ fontSize: size, opacity: prog(t, at, 0.15), transform: `translateX(${-50 * (1 - s)}px)`, ...style }}>
      <b style={{ background: color, width: size * 1.5, height: size * 1.5, fontSize: size * 0.8, transform: `scale(${s})` }}>{n}</b>
      <span>{text}</span>
    </div>
  );
};
