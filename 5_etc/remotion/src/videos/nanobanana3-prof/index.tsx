// 교수님을 위한 나노 바나나 3 심화 실습 15가지 — 소리 없는 이미지 + 모션그래픽 영상.
// 사용자가 이 영상을 보면서 피드백을 녹음한다. 그래서 내레이션 · 자막 · 효과음이 없고, 이미지마다 충분히 머문다.
// 이미지 55장: public/nanobanana3-prof/img/NN.jpg (번호 = 영상 속 번호, 원본 대응은 videos/nanobanana3-prof/edit/order.txt).
// 구성: 인트로 → 15개 실습 지도 → (실습마다) 장 표지 → 이미지 · 비교 → 정리 줄 → 체감 포인트 → 엔드카드.
import React from 'react';
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, mx, pop, prog, rise, slide, spr, up } from '../../kit/anim';
import { Cmp, isCmp, Practice, PRACTICES, Shot } from './data';

const FPS = 30;
const C = { bg: '#0E1A30', navy: '#172B4D', gold: '#DDB76B', ivory: '#FAF8F3', teal: '#4C9C93', text: '#E9EEF6', dim: '#9AA8BD' };
const FONT = 'Pretendard, sans-serif';

// 이미지 비율 (가로 / 세로)
const AR: Record<number, number> = { 3: 1817 / 2272, 4: 1817 / 2272, 14: 0.75, 34: 0.75, 41: 0.75, 21: 1, 47: 1147 / 860 };
const ar = (n: number) => AR[n] ?? 16 / 9;
const src = (n: number) => staticFile(`nanobanana3-prof/img/${String(n).padStart(2, '0')}.jpg`);
const fit = (n: number, W: number, H: number) => {
  const a = ar(n);
  return W / H > a ? { w: H * a, h: H } : { w: W, h: W / a };
};
const nn = (n: number) => String(n).padStart(2, '0');

// ── 타임라인 ─────────────────────────────────────────────
type Seg =
  | { k: 'intro'; d: number }
  | { k: 'map'; d: number }
  | { k: 'chapter'; d: number; p: Practice }
  | { k: 'shot'; d: number; p: Practice; s: Shot; idx: number }
  | { k: 'cmp'; d: number; p: Practice; c: Cmp }
  | { k: 'recap'; d: number; p: Practice }
  | { k: 'feel'; d: number }
  | { k: 'end'; d: number };

const SEGS: Seg[] = (() => {
  const out: Seg[] = [{ k: 'intro', d: 8 }, { k: 'map', d: 12 }];
  for (const p of PRACTICES) {
    out.push({ k: 'chapter', d: 6, p });
    let idx = 0;
    for (const it of p.items) {
      if (isCmp(it)) out.push({ k: 'cmp', d: it.dur ?? (it.wipe ? 10 : 9), p, c: it });
      else out.push({ k: 'shot', d: it.dur ?? 9, p, s: it, idx: idx++ });
    }
    out.push({ k: 'recap', d: 6, p });
  }
  out.push({ k: 'feel', d: 16 }, { k: 'end', d: 8 });
  return out;
})();
const STARTS = SEGS.reduce<number[]>((a, s, i) => (a.push(i ? a[i - 1] + SEGS[i - 1].d : 0), a), []);
export const DUR = STARTS[STARTS.length - 1] + SEGS[SEGS.length - 1].d;
export const calculateMetadata = () => ({ durationInFrames: Math.round(DUR * FPS) });

// ── 공용 부품 ─────────────────────────────────────────────
const useT = () => useCurrentFrame() / FPS;

const Bg: React.FC = () => {
  const t = useT();
  const x = 50 + 18 * Math.sin(t / 9);
  const y = 40 + 12 * Math.cos(t / 11);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(1200px 800px at ${x}% ${y}%, #22396A 0%, ${C.bg} 60%, #08111F 100%)` }}>
      <AbsoluteFill style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
    </AbsoluteFill>
  );
};

/** 사진 카드 — 흰 테두리 + 그림자 + 번호 배지 */
const Photo: React.FC<{ n: number; x: number; y: number; w: number; h: number; t: number; at?: number; badge?: boolean; kb?: boolean; rot?: number }> = ({ n, x, y, w, h, t, at = 0.1, badge = true, kb = false, rot = 0 }) => {
  const s = kb ? 1 + 0.035 * prog(t, at, 9, E.sine) : 1;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...mx(rise(t, at), { tf: `rotate(${rot}deg)` }) }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 14, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 80px rgba(0,0,0,.55), 0 0 0 1px rgba(221,183,107,.35)' }}>
        <Img src={src(n)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${s})` }} />
      </div>
      {badge && (
        <div style={{ position: 'absolute', left: -14, top: -16, ...mx(pop(t, at + 0.35)), background: C.gold, color: C.navy, fontWeight: 900, fontSize: 26, padding: '6px 14px', borderRadius: 10, boxShadow: '0 8px 20px rgba(0,0,0,.4)', fontFamily: FONT }}>
          #{nn(n)}
        </div>
      )}
    </div>
  );
};

const Tag: React.FC<{ children: React.ReactNode; color?: string; fg?: string; style?: React.CSSProperties }> = ({ children, color = C.gold, fg = C.navy, style }) => (
  <span style={{ display: 'inline-block', background: color, color: fg, fontWeight: 800, fontSize: 24, padding: '7px 16px', borderRadius: 999, ...style }}>{children}</span>
);

/** 위쪽 머리띠 — 지금 실습 번호와 제목, 진행 점 */
const Header: React.FC<{ p: Practice; t: number; active?: number }> = ({ p, t, active }) => {
  const shots = p.items.filter((i) => !isCmp(i)).length;
  return (
    <div style={{ position: 'absolute', left: 56, top: 30, right: 56, height: 56, display: 'flex', alignItems: 'center', gap: 18, ...mx({ o: prog(t, 0, 0.4) }) }}>
      <span style={{ color: C.gold, fontWeight: 900, fontSize: 26, letterSpacing: 1 }}>NANO BANANA 3</span>
      <span style={{ width: 2, height: 26, background: 'rgba(255,255,255,.25)' }} />
      <span style={{ color: C.text, fontWeight: 800, fontSize: 28 }}>실습 {nn(p.no)}</span>
      <span style={{ color: C.dim, fontWeight: 500, fontSize: 26 }}>{p.title}</span>
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', gap: 10 }}>
        {Array.from({ length: shots }).map((_, i) => (
          <span key={i} style={{ width: i === active ? 34 : 12, height: 12, borderRadius: 6, background: active !== undefined && i <= active ? C.gold : 'rgba(255,255,255,.22)' }} />
        ))}
      </div>
    </div>
  );
};

/** 아래 진행 띠 — 15개 실습 */
const Progress: React.FC<{ no?: number }> = ({ no }) => (
  <div style={{ position: 'absolute', left: 56, right: 56, bottom: 22, height: 6, display: 'flex', gap: 6 }}>
    {PRACTICES.map((p) => (
      <div key={p.no} style={{ flex: 1, borderRadius: 3, background: no === undefined ? 'rgba(255,255,255,.12)' : p.no < no ? 'rgba(221,183,107,.55)' : p.no === no ? C.gold : 'rgba(255,255,255,.12)' }} />
    ))}
  </div>
);

// ── 장면 ─────────────────────────────────────────────
const Intro: React.FC = () => {
  const t = useT();
  const deco = [1, 12, 17, 5, 38, 42, 23, 55];
  return (
    <AbsoluteFill>
      {deco.map((n, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const w = 420;
        const h = w / ar(n);
        return (
          <div key={n} style={{ position: 'absolute', left: 80 + col * 460 + (row ? 220 : 0), top: row ? 640 : 60, width: w, height: Math.min(h, 260), borderRadius: 12, overflow: 'hidden', ...mx({ o: 0.22 * prog(t, 0.2 + i * 0.12, 0.8) }, { tf: `translateY(${-14 * Math.sin(t / 3 + i)}px) rotate(${(i % 2 ? 1 : -1) * 3}deg)` }) }}>
            <Img src={src(n)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        );
      })}
      <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(8,17,31,.92) 0%, rgba(8,17,31,.75) 60%, rgba(8,17,31,.4) 100%)' }} />
      <div style={{ position: 'absolute', left: 140, top: 250 }}>
        <div style={mx(up(t, 0.3))}><Tag>교수님들을 위한 이미지 실습</Tag></div>
        <div style={{ marginTop: 34, fontSize: 104, fontWeight: 900, color: '#fff', lineHeight: 1.1, ...mx(up(t, 0.55)) }}>
          나노 바나나 3<br />
          <span style={{ color: C.gold }}>심화 실습 15가지</span>
        </div>
        <div style={{ marginTop: 34, fontSize: 36, color: C.text, fontWeight: 500, ...mx(up(t, 1.0)) }}>
          처음엔 어떤 이미지가 나왔고, 다시 요청하면 어떻게 바뀌는지
        </div>
        <div style={{ marginTop: 26, display: 'flex', gap: 14, ...mx(up(t, 1.4)) }}>
          {['이미지 55장', '15개 전공 사례', '부분 편집 · 일관성 · 텍스트'].map((s, i) => (
            <span key={s} style={{ ...mx(pop(t, 1.5 + i * 0.15)), border: `2px solid ${C.gold}`, color: C.gold, fontWeight: 700, fontSize: 26, padding: '8px 18px', borderRadius: 999 }}>{s}</span>
          ))}
        </div>
      </div>
      <Img src={staticFile('characters/philosophy.png')} style={{ position: 'absolute', right: 120, bottom: 70, height: 560, ...mx(pop(t, 0.9), { tf: `translateY(${8 * Math.sin(t * 1.6)}px)` }) }} />
    </AbsoluteFill>
  );
};

const firstShot = (p: Practice) => p.items.find((i) => !isCmp(i)) as Shot;
const shotsOf = (p: Practice) => p.items.filter((i) => !isCmp(i)) as Shot[];

const MapScene: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 56, textAlign: 'center', ...mx(up(t, 0.1)) }}>
        <div style={{ fontSize: 56, fontWeight: 900, color: '#fff' }}>오늘 살펴볼 <span style={{ color: C.gold }}>15가지 실습</span></div>
      </div>
      {PRACTICES.map((p, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const W = 336;
        const x = 70 + col * (W + 22);
        const y = 180 + row * 285;
        const f = firstShot(p);
        return (
          <div key={p.no} style={{ position: 'absolute', left: x, top: y, width: W, height: 262, borderRadius: 16, background: 'rgba(23,43,77,.85)', border: '1px solid rgba(221,183,107,.3)', overflow: 'hidden', ...mx(pop(t, 0.5 + i * 0.12)) }}>
            <div style={{ height: 150, overflow: 'hidden', background: '#fff' }}>
              <Img src={src(f.n)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%' }} />
            </div>
            <div style={{ padding: '12px 16px' }}>
              <div style={{ color: C.gold, fontWeight: 900, fontSize: 22 }}>실습 {nn(p.no)}</div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: 23, lineHeight: 1.3, marginTop: 4 }}>{p.title}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Chapter: React.FC<{ p: Practice }> = ({ p }) => {
  const t = useT();
  const sh = shotsOf(p).slice(0, 4);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 120, top: 250, width: 900 }}>
        <div style={{ fontSize: 40, fontWeight: 800, color: C.gold, ...mx(slide(t, 0.1, -40)) }}>실습</div>
        <div style={{ fontSize: 200, fontWeight: 900, color: C.gold, lineHeight: 0.9, ...mx(pop(t, 0.2)) }}>{nn(p.no)}</div>
        <div style={{ fontSize: 66, fontWeight: 900, color: '#fff', lineHeight: 1.2, marginTop: 26, ...mx(up(t, 0.5)) }}>{p.title}</div>
        <div style={{ fontSize: 30, color: C.dim, marginTop: 18, ...mx(up(t, 0.8)) }}>추천 · {p.majors}</div>
        <div style={{ marginTop: 34, ...mx(up(t, 1.1)) }}>
          <div style={{ fontSize: 24, color: C.text, fontWeight: 700, marginBottom: 12 }}>이 실습에서 체감할 기능</div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {p.feats.map((f, i) => (
              <span key={f} style={{ ...mx(pop(t, 1.3 + i * 0.18)), background: 'rgba(76,156,147,.22)', border: `2px solid ${C.teal}`, color: '#CFF1EC', fontWeight: 700, fontSize: 28, padding: '8px 20px', borderRadius: 999 }}>{f}</span>
            ))}
          </div>
        </div>
      </div>
      {sh.map((s, i) => {
        const { w, h } = fit(s.n, 560, 380);
        const cx = 1440 + (i - (sh.length - 1) / 2) * 70;
        const cy = 540 + (i - (sh.length - 1) / 2) * 60;
        return <Photo key={s.n} n={s.n} t={t} at={0.4 + i * 0.25} x={cx - w / 2} y={cy - h / 2} w={w} h={h} rot={(i - 1) * 4} />;
      })}
      <Progress no={p.no} />
    </AbsoluteFill>
  );
};

const ShotScene: React.FC<{ p: Practice; s: Shot; idx: number }> = ({ p, s, idx }) => {
  const t = useT();
  const RX = 56, RY = 120, RW = 1330, RH = 900;
  const { w, h } = fit(s.n, RW, RH);
  const PX = 1430;
  return (
    <AbsoluteFill>
      <Header p={p} t={t} active={idx} />
      <Photo n={s.n} t={t} kb x={RX + (RW - w) / 2} y={RY + (RH - h) / 2} w={w} h={h} />
      <div style={{ position: 'absolute', left: PX, top: 150, width: 440 }}>
        <div style={mx(slide(t, 0.4, 40))}><Tag>{s.step}</Tag></div>
        <div style={{ fontSize: 46, fontWeight: 900, color: '#fff', lineHeight: 1.22, marginTop: 22, ...mx(up(t, 0.6)) }}>{s.title}</div>
        <div style={{ height: 3, width: 80 * prog(t, 0.9, 0.6, E.p2), background: C.gold, marginTop: 26, borderRadius: 2 }} />
        <div style={{ marginTop: 26, ...mx(up(t, 1.0)) }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.gold, letterSpacing: 1 }}>요청한 것</div>
          <div style={{ fontSize: 29, color: C.text, lineHeight: 1.5, marginTop: 8, fontWeight: 500 }}>{s.ask}</div>
        </div>
        {s.check && (
          <div style={{ marginTop: 34, padding: '20px 22px', borderRadius: 14, background: 'rgba(76,156,147,.16)', border: `2px solid ${C.teal}`, ...mx(rise(t, 1.8)) }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#8FE0D5', letterSpacing: 1 }}>✓ 확인 포인트</div>
            <div style={{ fontSize: 28, color: '#fff', lineHeight: 1.45, marginTop: 8, fontWeight: 600 }}>{s.check}</div>
          </div>
        )}
        {s.note && <div style={{ marginTop: 24, fontSize: 19, color: C.dim, lineHeight: 1.4, ...mx(up(t, 2.2)) }}>{s.note}</div>}
      </div>
      <Progress no={p.no} />
    </AbsoluteFill>
  );
};

const Chips: React.FC<{ c: Cmp; t: number; at: number }> = ({ c, t, at }) =>
  c.changed || c.kept ? (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 64, display: 'flex', justifyContent: 'center', gap: 22 }}>
      {c.changed && (
        <div style={{ ...mx(pop(t, at)), background: 'rgba(221,183,107,.16)', border: `2px solid ${C.gold}`, borderRadius: 14, padding: '12px 24px', fontSize: 28, color: '#fff', fontWeight: 600 }}>
          <b style={{ color: C.gold, marginRight: 12 }}>바뀐 것</b>{c.changed}
        </div>
      )}
      {c.kept && (
        <div style={{ ...mx(pop(t, at + 0.3)), background: 'rgba(76,156,147,.16)', border: `2px solid ${C.teal}`, borderRadius: 14, padding: '12px 24px', fontSize: 28, color: '#fff', fontWeight: 600 }}>
          <b style={{ color: '#8FE0D5', marginRight: 12 }}>유지된 것</b>{c.kept}
        </div>
      )}
    </div>
  ) : null;

const CmpScene: React.FC<{ p: Practice; c: Cmp }> = ({ p, c }) => {
  const t = useT();
  const head = (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 104, textAlign: 'center', fontSize: 50, fontWeight: 900, color: '#fff', ...mx(up(t, 0.15)) }}>
      <span style={{ color: C.gold, marginRight: 18 }}>비교</span>{c.head}
    </div>
  );
  if (c.wipe) {
    const [a, b] = c.ns;
    const { w, h } = fit(a, 1640, 720);
    const x = (1920 - w) / 2;
    const y = 196 + (720 - h) / 2;
    // 분할선 위치 (0 = 전부 '처음', 1 = 전부 '수정 후')
    const pr = prog(t, 1.2, 1.8, E.p2io) - 0.5 * prog(t, 4.6, 1.4, E.p2io) + 0.0;
    const split = pr; // 1.2~3.0초: 처음 → 수정 후, 4.6~6.0초: 반반
    const lx = w * (1 - split);
    return (
      <AbsoluteFill>
        <Header p={p} t={t} />
        {head}
        <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 14, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.55)', ...mx(rise(t, 0.2)) }}>
          <Img src={src(a)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <Img src={src(b)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', clipPath: `inset(0 0 0 ${lx}px)` }} />
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: lx - 2, width: 4, background: C.gold, boxShadow: '0 0 18px rgba(221,183,107,.9)', opacity: split > 0.01 && split < 0.99 ? 1 : 0 }} />
          <div style={{ position: 'absolute', left: 16, top: 16, ...mx({ o: 1 - prog(t, 2.6, 0.3) + prog(t, 4.8, 0.4) }) }}><Tag color="rgba(14,26,48,.85)" fg="#fff">{c.labels[0]} · #{nn(a)}</Tag></div>
          <div style={{ position: 'absolute', right: 16, top: 16, ...mx({ o: prog(t, 1.6, 0.4) }) }}><Tag>{c.labels[1]} · #{nn(b)}</Tag></div>
        </div>
        <Chips c={c} t={t} at={3.2} />
        <Progress no={p.no} />
      </AbsoluteFill>
    );
  }
  const k = c.ns.length;
  const gap = 90;
  const W = (1800 - gap * (k - 1)) / k;
  const H = c.changed || c.kept ? 640 : 720;
  return (
    <AbsoluteFill>
      <Header p={p} t={t} />
      {head}
      {c.ns.map((n, i) => {
        const { w, h } = fit(n, W, H);
        const cx = 60 + i * (W + gap) + W / 2;
        const top = 250 + (H - h) / 2;
        return (
          <React.Fragment key={n}>
            <div style={{ position: 'absolute', left: cx - 200, width: 400, top: top - 58, textAlign: 'center', ...mx(up(t, 0.5 + i * 0.7)) }}>
              <Tag color={i === k - 1 ? C.gold : 'rgba(255,255,255,.14)'} fg={i === k - 1 ? C.navy : '#fff'}>{c.labels[i]}</Tag>
            </div>
            <Photo n={n} t={t} at={0.4 + i * 0.7} x={cx - w / 2} y={top} w={w} h={h} />
            {i < k - 1 && (
              <div style={{ position: 'absolute', left: cx + W / 2 + gap / 2 - 30, top: 250 + H / 2 - 34, fontSize: 60, color: C.gold, fontWeight: 900, ...mx(pop(t, 0.9 + i * 0.7)) }}>→</div>
            )}
          </React.Fragment>
        );
      })}
      <Chips c={c} t={t} at={2.4} />
      <Progress no={p.no} />
    </AbsoluteFill>
  );
};

const Recap: React.FC<{ p: Practice }> = ({ p }) => {
  const t = useT();
  const sh = shotsOf(p);
  const k = sh.length;
  const gap = k > 6 ? 34 : 56;
  const W = Math.min(380, (1760 - gap * (k - 1)) / k);
  const H = 300;
  const total = k * W + (k - 1) * gap;
  const x0 = (1920 - total) / 2;
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...mx(up(t, 0.1)) }}>
        <Tag>실습 {nn(p.no)} 정리</Tag>
        <div style={{ fontSize: 50, fontWeight: 900, color: '#fff', marginTop: 26 }}>{p.title}</div>
      </div>
      {sh.map((s, i) => {
        const { w, h } = fit(s.n, W, H);
        const cx = x0 + i * (W + gap) + W / 2;
        return (
          <React.Fragment key={s.n}>
            <Photo n={s.n} t={t} at={0.4 + i * 0.22} x={cx - w / 2} y={420 + (H - h) / 2} w={w} h={h} />
            <div style={{ position: 'absolute', left: cx - W / 2, width: W, top: 420 + H + 22, textAlign: 'center', fontSize: k > 6 ? 18 : 22, color: C.dim, fontWeight: 600, ...mx(up(t, 0.6 + i * 0.22)) }}>{s.step}</div>
            {i < k - 1 && <div style={{ position: 'absolute', left: cx + W / 2 + gap / 2 - 14, top: 420 + H / 2 - 22, fontSize: 34, color: C.gold, fontWeight: 900, ...mx(pop(t, 0.6 + i * 0.22)) }}>›</div>}
          </React.Fragment>
        );
      })}
      <div style={{ position: 'absolute', left: 160, right: 160, top: 840, textAlign: 'center', fontSize: 38, color: C.gold, fontWeight: 800, ...mx(up(t, 0.8 + k * 0.22)) }}>{p.point}</div>
      <Progress no={p.no} />
    </AbsoluteFill>
  );
};

const FEEL = [
  { n: 4, h: '원하는 부분만 고친다', d: '재킷 · 조명 · 제목만 바꾸고 나머지는 유지' },
  { n: 15, h: '글자를 정확하게 쓴다', d: '한글 · 영어 · 베트남어 강의자료' },
  { n: 17, h: '같은 인물 · 같은 스타일', d: '캐릭터 설정집, 교수님만의 디자인 시스템' },
  { n: 39, h: '검토는 교수님의 몫', d: '수치 · 과학 개념 · 번역은 직접 확인' },
];
const Feel: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', ...mx(up(t, 0.1)) }}>
        <div style={{ fontSize: 60, fontWeight: 900, color: '#fff' }}>나노 바나나 3로 <span style={{ color: C.gold }}>체감한 것</span></div>
      </div>
      {FEEL.map((f, i) => {
        const at = 0.8 + i * 2.6;
        const x = 70 + i * 452;
        const warn = i === 3;
        return (
          <div key={f.h} style={{ position: 'absolute', left: x, top: 250, width: 420, height: 640, borderRadius: 20, background: warn ? 'rgba(120,40,40,.35)' : 'rgba(23,43,77,.9)', border: `2px solid ${warn ? '#E08A7A' : 'rgba(221,183,107,.45)'}`, overflow: 'hidden', ...mx(rise(t, at)) }}>
            <div style={{ height: 300, background: '#fff' }}>
              <Img src={src(f.n)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }} />
            </div>
            <div style={{ padding: '26px 26px' }}>
              <div style={{ fontSize: 60, fontWeight: 900, color: warn ? '#F2A99B' : C.gold, lineHeight: 1 }}>{i + 1}</div>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#fff', marginTop: 14, lineHeight: 1.25 }}>{f.h}</div>
              <div style={{ fontSize: 25, color: C.text, marginTop: 14, lineHeight: 1.5 }}>{f.d}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 150, top: 300 }}>
        <div style={mx(up(t, 0.2))}><Tag>필로소피 AI 교육</Tag></div>
        <div style={{ fontSize: 84, fontWeight: 900, color: '#fff', lineHeight: 1.2, marginTop: 30, ...mx(up(t, 0.5)) }}>
          AI로 성장하고,<br /><span style={{ color: C.gold }}>그 성장을 나눕니다.</span>
        </div>
        <div style={{ fontSize: 32, color: C.text, marginTop: 30, ...mx(up(t, 1.0)) }}>교수님의 전공 지식이 이미지 한 장에서 교육 자산이 됩니다</div>
      </div>
      <Img src={staticFile('characters/philosophy.png')} style={{ position: 'absolute', right: 170, bottom: 90, height: 600, ...mx(pop(t, 0.7), { tf: `translateY(${8 * Math.sin(t * 1.6)}px)` }) }} />
      <AbsoluteFill style={{ background: '#000', opacity: prog(t, 6.6, 1.4) }} />
    </AbsoluteFill>
  );
};

/** 장면 전환 — 들어올 때 살짝 커지며 나타나고, 나갈 때 흐려진다 */
const Wrap: React.FC<{ d: number; children: React.ReactNode }> = ({ d, children }) => {
  const t = useT();
  const o = Math.min(prog(t, 0, 0.4), 1 - prog(t, d - 0.35, 0.35));
  const s = 1.015 - 0.015 * spr(t, 0, 0.9, 8).v;
  return <AbsoluteFill style={{ opacity: o, transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};

export const Nanobanana3Prof: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily: FONT, background: C.bg, wordBreak: 'keep-all' }}>
      <Bg />
      {SEGS.map((s, i) => (
        <Sequence key={i} from={Math.round(STARTS[i] * fps)} durationInFrames={Math.round(s.d * fps)}>
          <Wrap d={s.d}>
            {s.k === 'intro' && <Intro />}
            {s.k === 'map' && <MapScene />}
            {s.k === 'chapter' && <Chapter p={s.p} />}
            {s.k === 'shot' && <ShotScene p={s.p} s={s.s} idx={s.idx} />}
            {s.k === 'cmp' && <CmpScene p={s.p} c={s.c} />}
            {s.k === 'recap' && <Recap p={s.p} />}
            {s.k === 'feel' && <Feel />}
            {s.k === 'end' && <End />}
          </Wrap>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

/** 스틸 확인용: 세그먼트 시작 시각 목록 */
export const SEG_STARTS = SEGS.map((s, i) => ({ k: s.k, at: STARTS[i], d: s.d }));
