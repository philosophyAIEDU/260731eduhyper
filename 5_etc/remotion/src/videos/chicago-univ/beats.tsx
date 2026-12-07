import React from 'react';
import { Img, staticFile } from 'remotion';
import { E, mx, pop, prog, slide, spr, stamp, up } from '../../kit/anim';
import { Burst, Ring, type Sfx, Sparkles } from '../../kit/fx';
import type { KPart } from '../../kit/fx';
import { useT } from '../../kit/time';
import type { IconName } from '../../kit/icons';
import { at, Bar, barValue, Bubble, CheckList, CheckMark, Chip, CORAL, countTo, FlowRow, GOLD, Head, Hero, Icon, Kin, Line, MINT, Rays, SKY, SOFT, StampText, Strike, Svg1080 } from '../ai-thinking-build/gfx';

// 시카고대학교 세 가지 교육 방향 — 장면별 모션그래픽. 모든 타이밍은 자막 큐에 고정한다: T(큐) = 그 말이 시작되는 초.
// 비트의 끝은 다음 비트의 시작. dim = 사진을 얼마나 어둡게 할지, side = 어두운 쪽 ('l' 왼쪽, 'r' 오른쪽, 'c' 전체). dim 0 = 전체 모션 장면.
// 자막(화면 아래 y≈880~1024)을 가리지 않도록 그래픽은 y 850 위에만 둔다.

export type T2 = { T: (n: number, off?: number) => number; TE: (n: number, off?: number) => number };
type El = React.FC<T2>;
type Beat = { name: string; from: number; dim?: number; side?: 'l' | 'r' | 'c'; El: El };

export const CHAPTERS: { from: number; to?: number; n: string; title: string }[] = [
  { from: 17, n: '01', title: '세 가지 교육 방향' },
  { from: 37, n: '02', title: 'With AI' },
  { from: 108, n: '03', title: 'Without AI' },
  { from: 150, n: '04', title: 'About AI' },
  { from: 185, n: '05', title: '수업에 적용하기' },
  { from: 236, n: '06', title: '기술이 풍부한 시대의 교실' },
  { from: 290, to: 344, n: '07', title: '필로소피 한마디' },
];

// ---------- 공통 조각 --------------------------------------------------------------
const fade = (t: number, a: number, b: number, d = 0.3) => prog(t, a, d) * (1 - prog(t, b - d, d));
const DARK = 'rgba(14,12,22,.86)';

/** 아이콘 + 제목 + 설명이 있는 카드 */
const Card: React.FC<{ t: number; from: number; x: number; y: number; w: number; h?: number; icon?: IconName; title: React.ReactNode; sub?: React.ReactNode; subAt?: number; color?: string; hot?: boolean; size?: number }> =
  ({ t, from, x, y, w, h, icon, title, sub, subAt, color = GOLD, hot, size = 48 }) => (
    <div style={{ ...at(x, y, w, h), padding: '28px 34px 30px', borderRadius: 24, background: hot ? color : DARK, color: hot ? '#1a1420' : '#fff', border: `2px solid ${color}aa`, boxShadow: `0 22px 60px rgba(0,0,0,.5)${hot ? `, 0 0 50px ${color}66` : ''}`, ...mx(up(t, from, 40)) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        {icon && <Icon name={icon} color={hot ? '#1a1420' : color} size={size * 1.2} />}
        <div style={{ fontSize: size, fontWeight: 900, letterSpacing: '-.03em', whiteSpace: 'nowrap' }}>{title}</div>
      </div>
      {sub && <div style={{ marginTop: 14, fontSize: size * 0.62, fontWeight: 700, lineHeight: 1.35, color: hot ? '#2a2030' : SOFT, wordBreak: 'keep-all', opacity: prog(t, subAt ?? from + 0.4, 0.35), transform: `translateY(${12 * (1 - prog(t, subAt ?? from + 0.4, 0.35, E.p2))}px)` }}>{sub}</div>}
    </div>
  );

/** 큰 아이콘 원 */
const Orb: React.FC<{ t: number; from: number; icon: IconName; x: number; y: number; size?: number; color?: string; label?: string; hot?: boolean }> = ({ t, from, icon, x, y, size = 150, color = GOLD, label, hot }) => (
  <div style={{ ...at(x, y, size), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, ...mx(pop(t, from)) }}>
    <div style={{ width: size, height: size, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: hot ? color : DARK, border: `3px solid ${color}`, boxShadow: `0 0 40px ${color}66` }}>
      <Icon name={icon} color={hot ? '#1a1420' : color} size={size * 0.52} />
    </div>
    {label && <div style={{ fontSize: 36, fontWeight: 850, whiteSpace: 'nowrap', textShadow: '0 4px 18px #000' }}>{label}</div>}
  </div>
);

/** 따옴표 카드 */
const Quote: React.FC<{ t: number; from: number; x: number; y: number; w: number; text: React.ReactNode; who?: string; size?: number }> = ({ t, from, x, y, w, text, who, size = 56 }) => (
  <div style={{ ...at(x, y, w), padding: '34px 48px 38px', borderRadius: 26, background: DARK, border: `2px solid ${GOLD}88`, boxShadow: '0 22px 60px rgba(0,0,0,.55)', ...mx(up(t, from, 40)) }}>
    <div style={{ position: 'absolute', left: 26, top: -46, fontSize: 150, fontWeight: 900, color: GOLD, lineHeight: 1 }}>“</div>
    <div style={{ fontSize: size, fontWeight: 850, letterSpacing: '-.03em', lineHeight: 1.3, wordBreak: 'keep-all' }}>{text}</div>
    {who && <div style={{ marginTop: 14, fontSize: 32, fontWeight: 700, color: SOFT }}>— {who}</div>}
  </div>
);

/** 뒤집히는 카드 (앞/뒤 라벨을 고른다) */
const Flip: React.FC<{ t: number; from: number; flipAt: number; a: string; b: string; la: string; lb: string; x: number; y: number; w?: number; h?: number; size?: number }> = ({ t, from, flipAt, a, b, la, lb, x, y, w = 760, h = 200, size = 60 }) => {
  const { v } = spr(t, flipAt, 0.55, 8);
  return (
    <div className="flip" style={{ ...at(x, y, w, h), ...mx(up(t, from, 40)) }}>
      <div className="flip-in" style={{ transform: `rotateY(${180 * v}deg) scale(${1 + 0.1 * Math.sin(Math.min(1, Math.max(0, v)) * Math.PI)})` }}>
        <div className="flip-f a" style={{ fontSize: size }}><small>{la}</small>{a}</div>
        <div className="flip-f b" style={{ fontSize: size }}><small>{lb}</small>{b}</div>
      </div>
    </div>
  );
};

/** STEP 배지 + 제목 */
const Step: React.FC<{ t: number; from: number; n: number; title: string; tag: string; x?: number; y?: number; color?: string }> = ({ t, from, n, title, tag, x = 96, y = 90, color = GOLD }) => (
  <div style={{ ...at(x, y), display: 'flex', alignItems: 'center', gap: 26, ...mx(slide(t, from, -40)) }}>
    <div style={{ width: 150, height: 150, borderRadius: 30, background: color, color: '#1a1420', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${color}77`, ...mx(pop(t, from)) }}>
      <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '.08em' }}>STEP</div>
      <div style={{ fontSize: 80, fontWeight: 900, lineHeight: 0.95 }}>{n}</div>
    </div>
    <div>
      <div className="kt" style={{ fontSize: 74 }}>{title}</div>
      <div style={{ marginTop: 6, display: 'inline-block', padding: '6px 20px 8px', borderRadius: 12, border: `2px solid ${color}`, color, fontSize: 36, fontWeight: 800, background: 'rgba(14,12,22,.7)' }}>{tag}</div>
    </div>
  </div>
);

/** 화면 가운데 큰 글자 */
const Center: React.FC<{ t: number; from: number; parts: KPart[]; y?: number; size?: number }> = ({ t, from, parts, y = 300, size = 92 }) => <Kin t={t} from={from} parts={parts} x={0} y={y} w={1920} size={size} center />;

/** 동그라미 안의 AI 배지 */
const AiBadge: React.FC<{ t: number; from: number; x: number; y: number; size?: number; off?: boolean; color?: string }> = ({ t, from, x, y, size = 120, off, color = GOLD }) => (
  <div style={{ ...at(x, y, size, size), borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: off ? 'rgba(40,36,52,.9)' : color, color: off ? '#8e8aa3' : '#1a1420', fontSize: size * 0.36, fontWeight: 900, border: off ? '3px dashed #8e8aa3' : 'none', boxShadow: off ? 'none' : `0 0 40px ${color}88`, ...mx(pop(t, from)) }}>
    AI
    {off && <div style={{ position: 'absolute', left: '8%', right: '8%', top: '48%', height: size * 0.06, background: CORAL, transform: `rotate(-40deg) scaleX(${prog(t, from + 0.3, 0.25, E.p3)})`, borderRadius: 6 }} />}
  </div>
);

// ---------- 인트로 ---------------------------------------------------------------
const Title: El = ({ T }) => {
  const t = useT();
  const tri: [string, string, number][] = [['With AI', MINT, T(3, 0.1)], ['Without AI', CORAL, T(3, 1.2)], ['About AI', SKY, T(3, 2.5)]];
  return (
    <>
      <Chip t={t} from={0.25} x={96} y={130} text="AI 시대의 교육" icon="student" size={36} />
      <Kin t={t} from={0.45} parts={[{ em: 'AI 시대' }, ', 우리는\n학생들에게 ', { em: '무엇을' }, '\n가르쳐야 할까요?']} x={96} y={230} size={92} stagger={0.035} />
      <Chip t={t} from={T(2)} x={96} y={600} text="시카고대학교가 제시한 세 가지 교육 방향" icon="pin" size={38} />
      <div style={{ ...at(96, 700), display: 'flex', gap: 20 }}>
        {tri.map(([s, c, a]) => <div key={s} style={{ padding: '12px 30px 16px', borderRadius: 16, background: DARK, border: `3px solid ${c}`, color: c, fontSize: 46, fontWeight: 900, ...mx(pop(t, a)) }}>{s}</div>)}
      </div>
      <Sparkles t={t} at={T(3, 2.7)} x={600} y={740} spread={500} seed="title" />
    </>
  );
};

const Today: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Head t={t} from={T(5)} parts={['오늘은 ', { em: 'AI 시대의 교육 방향' }, '에 관해']} size={66} />
      <Chip t={t} from={T(6)} x={122} y={210} text="우리 교수님들과 함께 고민해 보고 싶은 이야기" icon="users" size={42} />
    </>
  );
};

const Loop: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <FlowRow t={t} x={96} y={110} nodeW={420} gapW={110} size={42} h={170} nodes={[
        { text: '학생: AI로 과제 작성', at: T(7), icon: 'student' },
        { text: '교수: AI로 과제 평가', at: T(8), icon: 'doc' },
      ]} />
      <Svg1080>
        <Line t={t} from={T(8, 0.9)} d={0.6} w={5} dash path="M1056 300 C 1000 420, 420 420, 330 300 M350 330 l-24 -32 l38 -6" />
      </Svg1080>
      <StampText t={t} from={T(8, 1.6)} text="AI ↔ AI ?" x={480} y={420} size={64} rot={-4} color={SKY} />
    </>
  );
};

const Growth: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(9)} parts={['과연 그 과정에서\n', { em: '누가 성장' }, '하고 있을까요?']} x={96} y={110} size={84} />
      <Orb t={t} from={T(10, 0.6)} icon="question" x={140} y={420} size={170} color={GOLD} hot />
    </>
  );
};

const Dilemma: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Head t={t} from={T(11)} parts={['어떻게 가르쳐야 할까요?']} size={64} />
      <Card t={t} from={T(11, 0.2)} x={96} y={230} w={640} icon="robot" title="AI 적극 활용" sub="AI를 적극적으로 활용하도록 가르치기" subAt={T(12)} color={MINT} />
      <div style={{ ...at(760, 300, 140, 140), borderRadius: '50%', background: GOLD, color: '#1a1420', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 58, fontWeight: 900, ...mx(stamp(t, T(13, -0.3))) }}>VS</div>
      <Card t={t} from={T(13)} x={930} y={230} w={640} icon="brain" title="AI 없이 스스로" sub="AI 없이 스스로 생각하도록 하기" subAt={T(13, 1.2)} color={CORAL} />
    </>
  );
};

const Chicago: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Chip t={t} from={T(14)} x={96} y={110} text="University of Chicago" icon="pin" size={40} />
      <Kin t={t} from={T(14, 0.6)} parts={['최근 ', { em: '시카고대학교' }, '가\n제시한 교육 방향']} x={96} y={220} size={84} />
      <Chip t={t} from={T(16)} x={96} y={470} text="그 내용을 소개해 드립니다" icon="present" size={40} />
    </>
  );
};

// ---------- 01 세 가지 교육 방향 ---------------------------------------------------
const Ch1: El = ({ T }) => {
  const t = useT();
  return <Head t={t} from={T(18)} parts={['시카고대학교가 제시한\n', { em: '세 가지 교육 방향' }]} size={78} lines={2} y={120} />;
};

const Lecture: El = ({ T }) => {
  const t = useT();
  const a = T(21);
  const { v } = spr(t, a - 0.3, 0.6, 9);
  const play = prog(t, T(23), 0.4);
  return (
    <>
      {/* 날짜 카드 */}
      <div style={{ ...at(96, 96, 300, 300), borderRadius: 26, overflow: 'hidden', background: '#fff', color: '#1a1420', boxShadow: '0 24px 60px rgba(0,0,0,.55)', textAlign: 'center', ...mx(pop(t, T(19))) }}>
        <div style={{ background: CORAL, color: '#fff', fontSize: 40, fontWeight: 900, padding: '14px 0 16px' }}>2026. 12</div>
        <div style={{ fontSize: 170, fontWeight: 900, lineHeight: 1.1, letterSpacing: '-.04em' }}>3</div>
      </div>
      {/* 기사 카드 */}
      <div style={{ ...at(96, 440, 560, 330), borderRadius: 24, background: DARK, border: '1px solid rgba(255,255,255,.16)', padding: '30px 34px', ...mx(up(t, T(20), 40)) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 28, fontWeight: 800, color: GOLD }}><Icon name="doc" size={34} />UChicago News</div>
        <div style={{ marginTop: 16, fontSize: 44, fontWeight: 900, lineHeight: 1.25, letterSpacing: '-.03em' }}>AI 연구와 교육에 관한<br />공개 연속 강연 프로그램</div>
        {[0, 1, 2].map((i) => <div key={i} style={{ marginTop: 16, height: 12, borderRadius: 6, width: `${[92, 80, 60][i]}%`, background: 'rgba(255,255,255,.18)', transformOrigin: '0 50%', transform: `scaleX(${prog(t, T(20, 0.6 + i * 0.25), 0.5, E.p2)})` }} />)}
      </div>
      {/* 강연 썸네일 (사용자 제공 이미지) */}
      <div style={{ ...at(760, 110, 1064, 754), opacity: prog(t, a - 0.3, 0.2), transform: `translateY(${(1 - v) * 160}px) rotate(${2 - 2 * v}deg) scale(${0.85 + 0.15 * v})` }}>
        <div style={{ position: 'relative', width: 1064, height: 754, borderRadius: 22, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.65)', border: `3px solid ${GOLD}` }}>
          <Img src={staticFile('chicago-univ/lecture.png')} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.02 + 0.05 * prog(t, a, 20)})` }} />
          <div style={{ position: 'absolute', left: '50%', top: '42%', width: 150, height: 106, marginLeft: -75, marginTop: -53, borderRadius: 26, background: '#ff0033', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: play, transform: `scale(${0.6 + 0.4 * play + 0.05 * Math.sin((t - T(23)) * 5) * play})`, boxShadow: '0 0 50px rgba(255,0,51,.6)' }}>
            <div style={{ width: 0, height: 0, marginLeft: 10, borderLeft: '46px solid #fff', borderTop: '28px solid transparent', borderBottom: '28px solid transparent' }} />
          </div>
        </div>
      </div>
      <Chip t={t} from={T(21)} x={800} y={60} text="첫 번째 강연" icon="present" size={34} />
      <Chip t={t} from={T(22)} x={1180} y={60} text="역사학과 에밀리 린 오스본 교수" icon="student" size={34} />
      <Chip t={t} from={T(23)} x={96} y={800} text="강연 영상 링크 → 고정 댓글" icon="link" size={36} />
    </>
  );
};

const Three: El = ({ T }) => {
  const t = useT();
  const cols: [string, string, string, IconName, string, number, number][] = [
    ['With AI', 'AI와 함께 사고하며', '능력을 확장하기', 'zap', MINT, T(27), T(28)],
    ['Without AI', 'AI 없이', '스스로 생각하고 배우기', 'brain', CORAL, T(29), T(30)],
    ['About AI', 'AI의 가능성과 한계를', '비판적으로 이해하기', 'search', SKY, T(31), T(32)],
  ];
  return (
    <>
      <Kin t={t} from={T(26)} parts={['시카고대학교가 강조하는 ', { em: 'AI 교육의 세 방향' }]} x={0} y={90} w={1920} size={62} center />
      {cols.map(([h, a, b, ic, c, s1, s2], i) => (
        <div key={h} style={{ ...at(130 + i * 570, 250, 520, 520), borderRadius: 30, background: DARK, border: `3px solid ${c}`, boxShadow: `0 0 50px ${c}33, 0 24px 60px rgba(0,0,0,.5)`, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '44px 30px', ...mx(up(t, s1, 60)) }}>
          <div style={{ width: 150, height: 150, borderRadius: '50%', background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mx(pop(t, s1 + 0.15)) }}><Icon name={ic} color="#1a1420" size={86} /></div>
          <div style={{ marginTop: 30, fontSize: 64, fontWeight: 900, color: c, letterSpacing: '-.03em' }}>{h}</div>
          <div style={{ marginTop: 22, fontSize: 38, fontWeight: 750, textAlign: 'center', lineHeight: 1.35, opacity: prog(t, s1 + 0.5, 0.4) }}>{a}<br /><span style={{ fontWeight: 900, opacity: prog(t, s2, 0.4) }}>{b}</span></div>
        </div>
      ))}
    </>
  );
};

const NotVs: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(33)} parts={['AI의 ', { em: '적극적인 활용' }, '과\nAI 없이 이루어진 ', { em: '학습' }]} x={96} y={100} size={70} />
      <Strike t={t} from={T(34)} strikeAt={T(34, 1.4)} text="서로 대립한다" x={100} y={330} size={66} />
      <Chip t={t} from={T(35)} x={96} y={470} text="교육의 목적에 따라" icon="target" size={44} />
      <StampText t={t} from={T(36, 0.8)} text="각각 필요하다" x={110} y={590} size={72} rot={-5} color={MINT} />
    </>
  );
};

// ---------- 02 With AI -----------------------------------------------------------
const WithAi: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(38)} parts={[{ em: 'With AI' }]} x={96} y={110} size={140} />
      <Chip t={t} from={T(39)} x={100} y={320} text="AI로 인간의 능력을 확장합니다" icon="zap" size={46} color={MINT} />
    </>
  );
};

const Osborn: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Head t={t} from={T(40)} parts={['오스본 교수님의 강연']} size={64} />
      <Chip t={t} from={T(41)} x={122} y={200} text="AI를 활용하는 교수법" icon="bulb" size={44} />
      <div style={{ ...at(122, 310), display: 'flex', gap: 22, alignItems: 'center' }}>
        <div className="chip" style={{ fontSize: 44, ...mx(slide(t, T(42), -30)) }}>잠정적으로 <b className="gold">네 가지</b>로 분류</div>
        {[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 60, height: 60, borderRadius: 16, background: [MINT, GOLD, SKY, CORAL][i], ...mx(pop(t, T(42, 1.0 + i * 0.18))) }} />)}
      </div>
    </>
  );
};

const Four: El = ({ T }) => {
  const t = useT();
  const items: [string, string, string, IconName, string, number, number][] = [
    ['Support', '학습 지원', 'AI 조교 · AI 튜터 · 연습문제 생성', 'robot', MINT, T(43), T(43, 1.5)],
    ['Assessment', '학습 평가', '시험 문제 제작 · 채점 지원', 'check', GOLD, T(44), T(45)],
    ['Structure', '수업 설계', '시뮬레이션 · 사례 연구', 'map', SKY, T(47), T(48)],
    ['Research', '연구 · 프로젝트', 'AI를 활용한 연구 · 프로젝트 기반 학습', 'search', CORAL, T(49), T(50)],
  ];
  return (
    <>
      <Kin t={t} from={T(43, -0.2)} parts={['AI 활용 교수법 ', { em: '4가지' }]} x={0} y={70} w={1920} size={62} center />
      {items.map(([en, ko, d, ic, c, s1, s2], i) => (
        <div key={en} style={{ ...at(150 + (i % 2) * 830, 200 + Math.floor(i / 2) * 320, 790, 280), borderRadius: 28, background: DARK, border: `3px solid ${c}`, padding: '30px 38px', display: 'flex', gap: 30, alignItems: 'center', ...mx(up(t, s1, 50)) }}>
          <div style={{ width: 150, height: 150, flex: 'none', borderRadius: 30, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mx(pop(t, s1 + 0.1)) }}><Icon name={ic} color="#1a1420" size={90} /></div>
          <div>
            <div style={{ fontSize: 30, fontWeight: 800, color: c, letterSpacing: '.04em' }}>0{i + 1}</div>
            <div style={{ fontSize: 58, fontWeight: 900, letterSpacing: '-.03em', lineHeight: 1.1 }}>{en}</div>
            <div style={{ fontSize: 36, fontWeight: 800, color: c }}>{ko}</div>
            <div style={{ marginTop: 8, fontSize: 28, fontWeight: 650, color: SOFT, opacity: prog(t, s2, 0.4) }}>{d}</div>
          </div>
        </div>
      ))}
    </>
  );
};

const CsCase: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Chip t={t} from={T(52)} x={96} y={110} text="특히 인상적이었던 사례" icon="sparkle" size={40} />
      <Kin t={t} from={T(53)} parts={['컴퓨터학과 교수님의\n', { em: 'AI 채점' }, ' 사례']} x={96} y={220} size={88} />
    </>
  );
};

const Agents: El = ({ T }) => {
  const t = useT();
  const a = T(54), b = T(56), c = T(57);
  const scores = [88, 90, 87, 62, 89, 91];
  return (
    <>
      <Kin t={t} from={a} parts={['여섯 개의 ', { em: 'AI 에이전트' }, '가 채점']} x={0} y={80} w={1920} size={64} center />
      {/* 시험지 */}
      <div style={{ ...at(860, 210, 200, 250), borderRadius: 12, background: '#f7f3ea', boxShadow: '0 20px 50px rgba(0,0,0,.5)', padding: 22, ...mx(up(t, T(55), 40)) }}>
        <div style={{ fontSize: 26, fontWeight: 900, color: '#1a1420' }}>시험 답안</div>
        {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ marginTop: 18, height: 10, borderRadius: 5, background: '#c9c2b4', width: `${90 - i * 9}%` }} />)}
      </div>
      {scores.map((s, i) => {
        const x = 130 + i * 285;
        const hot = i === 3;
        const on = prog(t, T(55, 0.5 + i * 0.25), 0.3);
        return (
          <React.Fragment key={i}>
            <Svg1080><Line t={t} from={T(55, 0.3 + i * 0.2)} d={0.4} w={3} dash path={`M960 460 L${x + 110} 560`} color="rgba(255,255,255,.4)" glow={false} /></Svg1080>
            <div style={{ ...at(x, 560, 220, 230), borderRadius: 24, background: DARK, border: `3px solid ${hot && t > b ? CORAL : GOLD}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, ...mx(pop(t, a + 0.4 + i * 0.15)) }}>
              <Icon name="robot" color={hot && t > b ? CORAL : GOLD} size={80} />
              <div style={{ fontSize: 26, fontWeight: 800, color: SOFT }}>AI {i + 1}</div>
              <div style={{ fontSize: 50, fontWeight: 900, opacity: on, color: hot && t > b ? CORAL : '#fff' }}>{s}점</div>
            </div>
          </React.Fragment>
        );
      })}
      <div style={{ opacity: fade(t, b, c + 99) }}><Bubble t={t} from={b} text="의견이 다르면?" x={970} y={460} size={40} tail="b" /></div>
      <div style={{ ...at(1270, 220), ...mx(up(t, c, 40)) }}>
        <div className="chip" style={{ fontSize: 46, background: GOLD, color: '#1a1420' }}><Icon name="student" color="#1a1420" size={56} />교수님이 직접 판단</div>
      </div>
    </>
  );
};

const Closer: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(58)} parts={['AI를 활용하면서\n학생들과 ', { em: '더 가까워졌다' }]} x={96} y={110} size={84} />
      <Orb t={t} from={T(59, 1.2)} icon="heart" x={110} y={420} size={160} color={CORAL} hot />
    </>
  );
};

const Diagnose: El = ({ T }) => {
  const t = useT();
  const v = barValue(t, [[T(62), 1, 1.2]]);
  return (
    <>
      <Head t={t} from={T(60)} parts={['학생들을 ', { em: '더 빠르게' }, ' 파악']} size={64} />
      <CheckList t={t} x={122} y={210} size={42} items={[['어떤 개념을 이해하지 못하는지', T(60, 0.6)], ['어떤 문제에서 어려움을 겪는지', T(61)]]} />
      <div style={{ ...at(122, 420), fontSize: 36, fontWeight: 800, opacity: prog(t, T(62), 0.3) }}>파악 속도 <span className="gold">↑</span></div>
      <Bar x={122} y={480} w={620} h={34} v={v} color={MINT} />
    </>
  );
};

const Discuss: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <FlowRow t={t} x={96} y={110} nodeW={380} gapW={90} size={40} h={170} nodes={[
        { text: '반복 채점 ↓', at: T(63), icon: 'check' },
        { text: '대학원생 조교', at: T(64), icon: 'users' },
        { text: '학생과 직접 토론', at: T(65), icon: 'chat', hot: true },
      ]} />
    </>
  );
};

const SavedTime: El = ({ T }) => {
  const t = useT();
  const v = barValue(t, [[T(68), 1, 1.4], [T(70), 0.15, 1.2]]);
  const w = barValue(t, [[T(70), 1, 1.2]]);
  return (
    <>
      <Kin t={t} from={T(66)} parts={['AI를 적극적으로 쓰면서']} x={96} y={100} size={62} />
      <div style={{ ...at(96, 220), fontSize: 40, fontWeight: 800, opacity: prog(t, T(68), 0.3) }}><Icon name="clock" size={44} style={{ display: 'inline-block', verticalAlign: '-8px', marginRight: 12 }} />AI로 아낀 시간과 에너지</div>
      <Bar x={96} y={290} w={640} h={36} v={v} color={GOLD} />
      <div style={{ ...at(96, 370), fontSize: 40, fontWeight: 800, opacity: prog(t, T(70), 0.3) }}><Icon name="student" color={MINT} size={44} style={{ display: 'inline-block', verticalAlign: '-8px', marginRight: 12 }} />다시 학생들에게</div>
      <Bar x={96} y={440} w={640} h={36} v={w} color={MINT} />
    </>
  );
};

const Keimyung: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Chip t={t} from={T(71)} x={96} y={100} text="계명대 교수님들과 AI 교육 수업" icon="present" size={42} />
      <Bubble t={t} from={T(74)} text="어떻게 AI를 쓰고 계신가요?" x={96} y={230} size={46} />
      <Bubble t={t} from={T(75)} text="학생들에게 얼마나 허용하시나요?" x={96} y={370} size={46} />
    </>
  );
};

const PsyProf: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Chip t={t} from={T(76)} x={96} y={100} text="교육심리학과 교수님의 수업" icon="student" size={42} />
      <Quote t={t} from={T(77, 0.6)} x={96} y={260} w={860} text={<>AI를 <span className="gold">아예 안 쓰게</span> 하는 건 아니고…</>} size={54} />
    </>
  );
};

const Cycle: El = ({ T }) => {
  const t = useT();
  const R = 290, cx = 960, cy = 495;
  const nodes: [string, IconName, number, string][] = [
    ['AI 없이 과제 작성', 'pen', T(80), CORAL], ['AI 활용', 'robot', T(83), MINT], ['AI 사용 기록', 'doc', T(84), SKY],
    ['교수님께 제출', 'folder', T(85), GOLD], ['교수님 피드백', 'chat', T(87), GOLD], ['다시 고치기', 'up', T(88), MINT],
  ];
  const rot = prog(t, T(89), 3, E.p2io) * 30;
  return (
    <>
      <Kin t={t} from={T(78)} parts={['교육심리학과 교수님의 ', { em: '과제 순환' }]} x={0} y={50} w={1920} size={56} center />
      <Svg1080>
        <circle cx={cx} cy={cy} r={R} stroke="rgba(242,197,114,.35)" strokeWidth={6} strokeDasharray="14 18" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: 1 - prog(t, T(79), 1.2, E.p2io) }} />
      </Svg1080>
      <div style={{ ...at(cx - 170, cy - 90, 340, 180), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: prog(t, T(79), 0.4) }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: SOFT }}>AI가 있는 순간과</div>
        <div style={{ fontSize: 30, fontWeight: 800, color: SOFT }}>없는 순간을 나눠서</div>
        <Icon name="wave" size={70} style={{ transform: `rotate(${rot}deg)` }} />
      </div>
      {nodes.map(([s, ic, a, c], i) => {
        const ang = (-90 + i * 60) * Math.PI / 180;
        const x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R;
        return (
          <div key={s} style={{ ...at(x - 160, y - 62, 320, 124), borderRadius: 22, background: t > a ? DARK : 'transparent', border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, fontSize: 32, fontWeight: 850, whiteSpace: 'nowrap', ...mx(pop(t, a)) }}>
            <span style={{ ...at(-16, -16, 44, 44), borderRadius: '50%', background: c, color: '#1a1420', fontSize: 26, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
            <Icon name={ic} color={c} size={42} />{s}
          </div>
        );
      })}
    </>
  );
};

const Switch: El = ({ T }) => {
  const t = useT();
  const on = prog(t, T(91), 0.4, E.p2io) * (1 - prog(t, T(92), 0.4, E.p2io));
  return (
    <>
      <Kin t={t} from={T(90)} parts={['시카고대학교처럼']} x={0} y={70} w={1920} size={58} center />
      <div style={{ ...at(140, 210, 760, 400), borderRadius: 30, background: `rgba(127,227,182,${0.08 + 0.22 * on})`, border: `3px solid ${MINT}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, ...mx(up(t, T(91), 40)) }}>
        <AiBadge t={t} from={T(91, 0.2)} x={310} y={60} size={140} color={MINT} />
        <div style={{ position: 'absolute', top: 240, fontSize: 64, fontWeight: 900, color: MINT }}>AI가 있는 순간</div>
      </div>
      <div style={{ ...at(1020, 210, 760, 400), borderRadius: 30, background: `rgba(255,138,115,${0.08 + 0.22 * prog(t, T(92), 0.4)})`, border: `3px solid ${CORAL}`, ...mx(up(t, T(92), 40)) }}>
        <AiBadge t={t} from={T(92, 0.2)} x={310} y={60} size={140} off />
        <div style={{ position: 'absolute', top: 240, left: 0, right: 0, textAlign: 'center', fontSize: 64, fontWeight: 900, color: CORAL }}>AI가 없는 순간</div>
      </div>
      <div style={{ ...at(0, 680, 1920), display: 'flex', justifyContent: 'center', gap: 30 }}>
        {([['과제', T(93), 'doc'], ['교수님 확인', T(94), 'eye'], ['피드백', T(95), 'chat']] as [string, number, IconName][]).map(([s, a, ic]) => (
          <div key={s} className="chip" style={{ fontSize: 44, ...mx(pop(t, a)) }}><Icon name={ic} size={50} />{s}</div>
        ))}
      </div>
    </>
  );
};

const NotSimple: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Strike t={t} from={T(96)} strikeAt={T(98, 0.6)} text="AI 반대" x={100} y={110} size={84} />
      <Strike t={t} from={T(97)} strikeAt={T(98, 0.9)} text="AI 찬성" x={100} y={250} size={84} />
      <Chip t={t} from={T(98, 0.4)} x={100} y={420} text="딱 나눌 수 있는 게 아니다" icon="x" size={46} color={CORAL} />
    </>
  );
};

const Weave: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(99)} parts={[{ em: '활용' }, '도 하면서']} x={96} y={110} size={84} />
      <Kin t={t} from={T(100)} parts={[{ em: '분리' }, '도 하면서']} x={96} y={230} size={84} />
      <Chip t={t} from={T(101)} x={100} y={390} text="같이 엮어서 AI를 활용" icon="merge" size={48} />
    </>
  );
};

const DontSay: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Strike t={t} from={T(103)} strikeAt={T(104)} text="“AI를 쓰지 마라”" x={100} y={120} size={86} />
      <Chip t={t} from={T(104, 0.4)} x={100} y={280} text="이제는 말하기 쉽지 않은 시대" icon="clock" size={44} />
    </>
  );
};

const Divide: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <div style={{ ...at(96, 100), display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start' }}>
        <div className="chip" style={{ fontSize: 52, ...mx(slide(t, T(105), -30)) }}><CheckMark t={t} from={T(105, 0.1)} size={60} color={MINT} />어떤 부분에선 AI를 쓰도록</div>
        <div className="chip" style={{ fontSize: 52, ...mx(slide(t, T(106), -30)) }}><CheckMark t={t} from={T(106, 0.1)} size={60} color={CORAL} no />어떤 부분에선 쓰지 못하도록</div>
      </div>
      <StampText t={t} from={T(107, 0.5)} text="구분은 교수님이" x={110} y={400} size={70} rot={-5} color={GOLD} />
    </>
  );
};

// ---------- 03 Without AI --------------------------------------------------------
const WithoutAi: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(109)} parts={[{ em: 'Without AI' }]} x={96} y={100} size={130} />
      <Chip t={t} from={T(110)} x={100} y={300} text="인간이 직접 배워야 하는 것도 있습니다" icon="brain" size={44} color={CORAL} />
      <Chip t={t} from={T(111)} x={100} y={410} text="시카고대학교: AI 없이 글쓰기 보고서" icon="doc" size={40} />
    </>
  );
};

const Report: El = ({ T }) => {
  const t = useT();
  const title = 'Writing Without AI';
  const n = Math.floor(prog(t, T(113), 1.4) * title.length);
  const rows: [string, string, number, string][] = [
    ['Foundational Knowledge', '기초 지식', T(115), MINT],
    ['Critical Thinking', '비판적 사고력', T(115, 1.3), GOLD],
    ['Independence of Mind', '독립적인 사고 능력', T(116), SKY],
  ];
  return (
    <>
      <div style={{ ...at(360, 70, 1200, 760), borderRadius: 20, background: '#f7f3ea', color: '#1a1420', boxShadow: '0 30px 80px rgba(0,0,0,.6)', padding: '56px 80px', ...mx(up(t, T(113), 60)) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 28, fontWeight: 800, color: '#8a3a2a' }}><Icon name="doc" color="#8a3a2a" size={36} />University of Chicago · Report</div>
        <div style={{ marginTop: 20, fontSize: 84, fontWeight: 900, letterSpacing: '-.03em', minHeight: 100 }}>{title.slice(0, n)}<span style={{ opacity: n < title.length ? 1 : 0, color: CORAL }}>|</span></div>
        <div style={{ fontSize: 40, fontWeight: 800, color: '#5a4f60', opacity: prog(t, T(114), 0.4) }}>AI 없이 글쓰기</div>
        <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {rows.map(([en, ko, a, c]) => (
            <div key={en} style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '16px 26px', borderRadius: 16, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: '0 8px 20px rgba(0,0,0,.08)', ...mx(slide(t, a, -40)) }}>
              <CheckMark t={t} from={a + 0.2} size={52} color="#1a1420" />
              <div style={{ fontSize: 44, fontWeight: 900 }}>{ko}</div>
              <div style={{ fontSize: 30, fontWeight: 700, color: '#6a6070' }}>{en}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const WritingIs: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(117)} parts={['글쓰기란?']} x={96} y={100} size={80} />
      <Flip t={t} from={T(117, 0.3)} flipAt={T(119)} a="결과물을 만드는 활동" b="생각을 만들어 가는 과정" la="흔한 생각" lb="사실은" x={96} y={250} w={860} h={210} size={56} />
      <Chip t={t} from={T(121)} x={100} y={520} text="생각하는 과정 자체가 글쓰기" icon="pen" size={42} />
    </>
  );
};

const Process: El = ({ T }) => {
  const t = useT();
  const steps: [string, IconName, number][] = [['무엇을 쓸지 고민', 'brain', T(122)], ['자료 찾기', 'search', T(123)], ['잘못된 점 검토', 'eye', T(124)], ['적절한 표현 찾기', 'pen', T(126)]];
  const g = T(128);
  return (
    <>
      <Kin t={t} from={T(122, -0.3)} parts={['글을 쓰는 ', { em: '모든 과정' }, ' 속에서']} x={0} y={60} w={1920} size={58} center />
      <Svg1080>
        <Line t={t} from={T(122)} d={(T(127) - T(122))} w={6} path="M180 770 L560 640 L940 520 L1320 400 L1700 250" />
      </Svg1080>
      {steps.map(([s, ic, a], i) => (
        <div key={s} style={{ ...at(60 + i * 380, 620 - i * 125 - 150, 330), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, ...mx(pop(t, a)) }}>
          <div style={{ width: 120, height: 120, borderRadius: '50%', background: DARK, border: `3px solid ${GOLD}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} size={64} /></div>
          <div style={{ fontSize: 38, fontWeight: 850, whiteSpace: 'nowrap', textShadow: '0 4px 18px #000' }}>{s}</div>
        </div>
      ))}
      <div style={{ ...at(1560, 90, 300), display: 'flex', flexDirection: 'column', alignItems: 'center', ...mx(stamp(t, g)) }}>
        <div style={{ width: 170, height: 170, borderRadius: '50%', background: MINT, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 60px ${MINT}` }}><Icon name="up" color="#1a1420" size={100} /></div>
        <div style={{ marginTop: 12, fontSize: 56, fontWeight: 900, color: MINT }}>성장</div>
      </div>
      <Burst t={t} at={g + 0.1} x={1710} y={175} n={30} seed="grow" />
    </>
  );
};

const Replace: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(129)} parts={['AI가 이 과정을\n', { em: '모두 대신해 준다면' }]} x={96} y={100} size={74} />
      <div style={{ ...at(96, 330), display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start' }}>
        <div className="chip" style={{ fontSize: 48, ...mx(slide(t, T(130), -30)) }}><CheckMark t={t} from={T(130, 0.1)} size={56} color={MINT} />그럴싸한 결과물</div>
        <div className="chip" style={{ fontSize: 48, ...mx(slide(t, T(132), -30)) }}><CheckMark t={t} from={T(133)} size={56} color={CORAL} no /><span className="coral">고민의 과정은 놓친다</span></div>
      </div>
    </>
  );
};

const Friction: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Quote t={t} from={T(135)} x={96} y={130} w={900} text={<>글쓰기의 <span className="gold">어려움과 마찰</span> 속에서 우리는 배운다</>} who="오스본 교수" size={58} />
      <Chip t={t} from={T(137)} x={96} y={500} text="저도 같은 생각입니다" icon="thumb" size={42} />
    </>
  );
};

const Muscle: El = ({ T }) => {
  const t = useT();
  const v = barValue(t, [[T(139), 0.85, 1], [T(142, 0.6), 0.12, 1.6]]);
  return (
    <>
      <Kin t={t} from={T(139)} parts={['학생들을 위해 ', { em: '남겨둬야 하는' }]} x={96} y={100} size={66} />
      <div style={{ ...at(96, 200), display: 'flex', gap: 22 }}>
        <Chip t={t} from={T(140)} x={0} y={0} text="어려움" icon="zap" size={50} enter={(a, b) => pop(a, b)} extra={{ css: { position: 'relative' } }} />
        <Chip t={t} from={T(141)} x={0} y={0} text="비효율" icon="clock" size={50} enter={(a, b) => pop(a, b)} extra={{ css: { position: 'relative' } }} />
      </div>
      <div style={{ ...at(96, 360), fontSize: 40, fontWeight: 800, opacity: prog(t, T(142), 0.3) }}>다 제거하면 → 생각하는 근육</div>
      <Bar x={96} y={430} w={700} h={40} v={v} color={t > T(143) ? CORAL : GOLD} />
    </>
  );
};

const Agree: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(145)} parts={[{ em: 'AI 없이' }, ' writing']} x={96} y={100} size={86} />
      <CheckList t={t} x={100} y={250} size={44} items={[['시카고대학교: 중요하다', T(146)], ['필로소피: 저도 동의합니다', T(147)]]} />
    </>
  );
};

const TooEasy: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(148)} parts={['학습이 무조건\n', { em: '쉽기만' }, ' 하다면']} x={96} y={100} size={80} />
      <StampText t={t} from={T(149, 0.6)} text="남는 것이 없다" x={110} y={360} size={76} rot={-5} />
    </>
  );
};

// ---------- 04 About AI ----------------------------------------------------------
const AboutAi: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(150, 0.4)} parts={[{ em: 'About AI' }]} x={96} y={100} size={130} />
      <Chip t={t} from={T(151)} x={100} y={300} text="AI의 답변을 판단할 수 있는 사람 되기" icon="search" size={44} color={SKY} />
    </>
  );
};

const Users: El = ({ T }) => {
  const t = useT();
  const rows: [string, number, number][] = [['학생', T(152), 0.86], ['직장인', T(153), 0.78]];
  return (
    <>
      <Head t={t} from={T(152)} parts={['요즘 ', { em: 'AI' }, ' 많이 쓰시죠']} size={62} />
      {rows.map(([s, a, v], i) => (
        <React.Fragment key={s}>
          <div style={{ ...at(122, 220 + i * 110), fontSize: 40, fontWeight: 800, opacity: prog(t, a, 0.3) }}>{s}</div>
          <Bar x={300} y={228 + i * 110} w={560} h={36} v={barValue(t, [[a, v, 1.2]])} color={i ? SKY : MINT} />
        </React.Fragment>
      ))}
      <Chip t={t} from={T(154)} x={122} y={460} text="안 쓰는 사람이 희귀할 정도" icon="users" size={42} />
      <Chip t={t} from={T(156)} x={122} y={570} text="폭발적으로 늘었다" icon="trend" size={42} color={MINT} />
    </>
  );
};

const Prob: El = ({ T }) => {
  const t = useT();
  const bars: [string, number][] = [['답 A', 0.46], ['답 B', 0.31], ['답 C', 0.15], ['답 D', 0.08]];
  return (
    <>
      <div style={{ ...at(0, 80, 1920), display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34, ...mx(pop(t, T(159))) }}>
        <span className="kt" style={{ fontSize: 96 }}>AI의 답</span>
        <span style={{ fontSize: 110, fontWeight: 900, color: CORAL }}>≠</span>
        <span className="kt" style={{ fontSize: 96 }}>정답</span>
      </div>
      <Chip t={t} from={T(160)} x={240} y={270} text="그럴싸하긴 하지만" icon="sparkle" size={40} />
      <Chip t={t} from={T(161)} x={240} y={370} text="항상 답은 아니다" icon="x" size={40} color={CORAL} />
      <div style={{ ...at(1000, 250, 700, 420), borderRadius: 26, background: DARK, border: '1px solid rgba(255,255,255,.14)', padding: '30px 40px', ...mx(up(t, T(162), 40)) }}>
        <div style={{ fontSize: 36, fontWeight: 850 }}><Icon name="dice" size={42} style={{ display: 'inline-block', verticalAlign: '-8px', marginRight: 12 }} />확률적인 답</div>
        {bars.map(([s, v], i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 22 }}>
            <div style={{ width: 90, fontSize: 30, fontWeight: 800, color: SOFT }}>{s}</div>
            <div style={{ flex: 1 }}><div style={{ height: 34, borderRadius: 17, background: i ? 'rgba(255,255,255,.35)' : GOLD, width: `${100 * v * barValue(t, [[T(162, 0.4 + i * 0.15), 1, 0.9]]) / 0.46}%` }} /></div>
            <div style={{ width: 80, fontSize: 30, fontWeight: 800 }}>{countTo(t, T(162, 0.4 + i * 0.15), 0.9, v * 100)}%</div>
          </div>
        ))}
      </div>
      <StampText t={t} from={T(164)} text="판단하는 능력 필요" x={250} y={520} size={64} rot={-5} color={GOLD} />
    </>
  );
};

const Know: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(165)} parts={['그게 무슨 말이냐면']} x={0} y={60} w={1920} size={56} center />
      <div style={{ ...at(140, 170, 780, 620), borderRadius: 30, background: DARK, border: `3px solid ${MINT}`, padding: '36px 40px', ...mx(up(t, T(166), 50)) }}>
        <div style={{ fontSize: 46, fontWeight: 900, color: MINT }}><Icon name="book" color={MINT} size={52} style={{ display: 'inline-block', verticalAlign: '-10px', marginRight: 12 }} />잘 아는 분야</div>
        <div style={{ marginTop: 34, padding: '18px 26px', borderRadius: 18, background: '#fff', color: '#1a1420', fontSize: 34, fontWeight: 750, ...mx(up(t, T(168), 20)) }}><b>AI:</b> 그럴싸한 답변…</div>
        <div style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 18 }}>
          <CheckMark t={t} from={T(169)} size={70} color={MINT} />
          <div style={{ fontSize: 46, fontWeight: 900, opacity: prog(t, T(169), 0.3) }}>“이건 아니야”</div>
        </div>
      </div>
      <div style={{ ...at(1000, 170, 780, 620), borderRadius: 30, background: DARK, border: `3px solid ${CORAL}`, padding: '36px 40px', ...mx(up(t, T(170), 50)) }}>
        <div style={{ fontSize: 46, fontWeight: 900, color: CORAL }}><Icon name="question" color={CORAL} size={52} style={{ display: 'inline-block', verticalAlign: '-10px', marginRight: 12 }} />지식이 없는 분야</div>
        <div style={{ marginTop: 34, padding: '18px 26px', borderRadius: 18, background: '#fff', color: '#1a1420', fontSize: 34, fontWeight: 750, ...mx(up(t, T(172), 20)) }}><b>AI:</b> 그럴싸한 답변…</div>
        <div style={{ marginTop: 40, fontSize: 42, fontWeight: 900, opacity: prog(t, T(172, 0.8), 0.3) }}>맞는지 틀린지 모른 채</div>
        <div style={{ marginTop: 10, fontSize: 42, fontWeight: 900, color: CORAL, opacity: prog(t, T(173), 0.3) }}>그대로 활용</div>
      </div>
      <Chip t={t} from={T(174)} x={560} y={810} text="비판적으로 보려면 우리에게 능력이 있어야 합니다" icon="eye" size={36} />
    </>
  );
};

const NeedKnow: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Head t={t} from={T(177)} parts={['AI를 판단하려면']} size={64} />
      <CheckList t={t} x={122} y={210} size={44} items={[['AI에 대해 잘 알기', T(178)], ['AI의 원리 알기', T(179)], ['내 전문 분야의 지식', T(180, 0.4)]]} />
      <StampText t={t} from={T(182)} text="그래야 판단할 수 있다" x={130} y={540} size={62} rot={-4} color={GOLD} />
    </>
  );
};

const KeepStudy: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(183)} parts={[{ em: 'AI 시대' }, '에도\n우리는 ', { em: '공부를 계속' }, '해야 합니다']} x={96} y={110} size={84} />
      <Orb t={t} from={T(184, 1)} icon="book" x={110} y={430} size={150} hot />
    </>
  );
};

// ---------- 05 수업에 적용하기 ------------------------------------------------------
const Step1: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Chip t={t} from={T(185)} x={96} y={60} text="교수님 수업에 적용하는 4단계" icon="map" size={34} />
      <Step t={t} from={T(187)} n={1} title="스스로 생각하기" tag="Without AI" color={CORAL} y={150} />
      <CheckList t={t} x={110} y={360} size={42} items={[['AI 쓰기 전, 꼭 공부할 내용 정리', T(189)], ['학생이 스스로 정리하도록', T(190)]]} />
    </>
  );
};

const Step2: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Step t={t} from={T(191)} n={2} title="생각 확장하기" tag="With AI" color={MINT} y={110} />
      <Chip t={t} from={T(193)} x={110} y={320} text="AI로 생각을 확장하도록" icon="zap" size={42} color={MINT} />
      <div style={{ ...at(110, 430), display: 'flex', alignItems: 'center', gap: 20, ...mx(up(t, T(195), 30)) }}>
        <div className="chip" style={{ fontSize: 42 }}><Icon name="book" size={48} />내 도메인 지식</div>
        <div style={{ fontSize: 60, fontWeight: 900, color: GOLD }}>×</div>
        <div className="chip" style={{ fontSize: 42 }}><Icon name="robot" size={48} color={MINT} />AI</div>
      </div>
    </>
  );
};

const Step3: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Step t={t} from={T(196)} n={3} title="비판적으로 판단하기" tag="About AI" color={SKY} y={110} />
      <Chip t={t} from={T(197)} x={110} y={320} text="AI가 준 정보, 잘못된 곳은?" icon="search" size={42} color={SKY} />
      <Chip t={t} from={T(199)} x={110} y={430} text="판단하는 훈련" icon="target" size={42} />
    </>
  );
};

const Step4: El = ({ T }) => {
  const t = useT();
  const steps: [string, string][] = [['1', CORAL], ['2', MINT], ['3', SKY], ['4', GOLD]];
  return (
    <>
      <div style={{ ...at(0, 50, 1920), display: 'flex', justifyContent: 'center', gap: 16 }}>
        {steps.map(([n, c], i) => <div key={n} style={{ width: 90, height: 90, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50, fontWeight: 900, background: i === 3 ? c : DARK, color: i === 3 ? '#1a1420' : c, border: `3px solid ${c}`, ...mx(pop(t, T(200, i * 0.15))) }}>{n}</div>)}
      </div>
      <Chip t={t} from={T(201)} x={720} y={170} text="필로소피의 제안" icon="sparkle" size={34} />
      <Kin t={t} from={T(202)} parts={['마지막은 ', { em: '리플렉션' }]} x={0} y={250} w={1920} size={80} center />
      <div style={{ ...at(220, 420, 620, 280), borderRadius: 26, background: DARK, border: `3px solid ${CORAL}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, ...mx(up(t, T(206), 40)) }}>
        <AiBadge t={t} from={T(206, 0.2)} x={250} y={-60} size={110} off />
        <div style={{ fontSize: 50, fontWeight: 900, marginTop: 40 }}>AI 쓰기 전 내 생각</div>
      </div>
      <div style={{ ...at(1080, 420, 620, 280), borderRadius: 26, background: DARK, border: `3px solid ${MINT}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, ...mx(up(t, T(207), 40)) }}>
        <AiBadge t={t} from={T(207, 0.2)} x={255} y={-60} size={110} color={MINT} />
        <div style={{ fontSize: 50, fontWeight: 900, marginTop: 40 }}>AI 쓴 후 내 생각</div>
      </div>
      <div style={{ ...at(860, 500, 200), textAlign: 'center', fontSize: 90, fontWeight: 900, color: GOLD, ...mx(pop(t, T(208))) }}>⇄</div>
      <Chip t={t} from={T(209)} x={700} y={760} text="어떻게 달라졌는지 돌아보기" icon="eye" size={38} />
    </>
  );
};

const KmWriting: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Chip t={t} from={T(211)} x={96} y={100} text="계명대 교육심리학과 교수님" icon="student" size={40} />
      <Kin t={t} from={T(212)} parts={['학생들과의 ', { em: '글쓰기 수업' }]} x={96} y={200} size={80} />
    </>
  );
};

const KmFlow: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <FlowRow t={t} x={96} y={100} nodeW={400} gapW={90} size={38} h={160} nodes={[
        { text: 'AI 없이 직접 쓰기', at: T(214), icon: 'pen' },
        { text: 'AI 활용해 쓰기', at: T(215), icon: 'robot' },
        { text: '비교 · 리플렉션', at: T(218), icon: 'eye', hot: true },
      ]} />
      <Bubble t={t} from={T(220)} text="뭔가 느끼는 바가 있다!" x={1000} y={330} size={46} tail="b" />
    </>
  );
};

const Click: El = ({ T }) => {
  const t = useT();
  const c = T(228);
  return (
    <>
      <Kin t={t} from={T(222)} parts={[{ em: 'AI한테만' }, ' 시키면']} x={96} y={100} size={80} />
      <Chip t={t} from={T(223)} x={100} y={240} text="잘 쓴 글인지, 아닌지 모른다" icon="question" size={42} color={CORAL} />
      <Chip t={t} from={T(227)} x={100} y={350} text="그냥 “아, 편하다”" icon="heart" size={42} />
      <div style={{ ...at(100, 480), display: 'flex', alignItems: 'center', gap: 20, ...mx(stamp(t, c)) }}>
        <div style={{ padding: '18px 44px 22px', borderRadius: 20, background: GOLD, color: '#1a1420', fontSize: 66, fontWeight: 900 }}>딸깍!</div>
        <div style={{ fontSize: 46, fontWeight: 850 }}>됐다</div>
      </div>
      <Ring t={t} at={c} x={260} y={540} r={300} color={GOLD} />
    </>
  );
};

const Compare: El = ({ T }) => {
  const t = useT();
  const mag = prog(t, T(232), 1.4, E.p2io);
  const paper = (title: string, x: number, a: number, c: string) => (
    <div style={{ ...at(x, 170, 600, 560), borderRadius: 18, background: '#f7f3ea', color: '#1a1420', boxShadow: '0 26px 70px rgba(0,0,0,.6)', padding: '36px 44px', borderTop: `14px solid ${c}`, ...mx(up(t, a, 60)) }}>
      <div style={{ fontSize: 48, fontWeight: 900 }}>{title}</div>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{ marginTop: 24, height: 14, borderRadius: 7, background: '#cfc6b8', width: `${[96, 88, 92, 70, 94, 84, 60][i]}%` }} />)}
    </div>
  );
  return (
    <>
      <Kin t={t} from={T(230)} parts={['직접 써 보고 ', { em: '비교' }, '하면']} x={0} y={60} w={1920} size={60} center />
      {paper('내가 쓴 글', 220, T(230, 0.3), MINT)}
      {paper('AI가 쓴 글', 1100, T(231), SKY)}
      <div style={{ ...at(1100 + 120 + 260 * mag, 330 + 120 * Math.sin(mag * Math.PI), 220, 220), borderRadius: '50%', border: `14px solid ${GOLD}`, background: 'rgba(242,197,114,.12)', boxShadow: '0 10px 40px rgba(0,0,0,.5)', opacity: prog(t, T(232), 0.3) * (1 - prog(t, T(233, 0.6), 0.3)) }} />
      <StampText t={t} from={T(233, 0.4)} text="조금 부족한데?" x={1180} y={470} size={60} rot={-8} />
      <StampText t={t} from={T(235, 1)} text="리플렉션이 중요하다" x={560} y={760} size={62} rot={-3} color={GOLD} />
    </>
  );
};

// ---------- 06 기술이 풍부한 시대의 교실 --------------------------------------------
const QnA: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <div style={{ ...at(96, 100), padding: '10px 34px 14px', borderRadius: 18, background: GOLD, color: '#1a1420', fontSize: 70, fontWeight: 900, ...mx(stamp(t, T(236, 0.3))) }}>Q&amp;A</div>
      <Kin t={t} from={T(237)} parts={['강연이 끝나고\n', { em: '오스본 교수님' }, '께 던진 질문']} x={96} y={240} size={70} />
    </>
  );
};

const Distrust: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Quote t={t} from={T(239)} x={96} y={110} w={960} text={<>AI 없이 <span className="gold">교실에서 직접</span> 글을 쓰게 하면, 학생들에 대한 <span className="coral">불신</span>을 표현하는 게 아닐까요?</>} who="참석자의 질문" size={50} />
    </>
  );
};

const NoTrust: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Chip t={t} from={T(245)} x={96} y={100} text="Without AI를 하게 되면" icon="lock" size={42} color={CORAL} />
      <Kin t={t} from={T(246)} parts={['“학생들을 ', { em: '못 믿는다' }, '”\n고 말하는 게 아닐까?']} x={96} y={210} size={72} />
      <Chip t={t} from={T(248, 0.6)} x={96} y={460} text="오스본 교수님의 답" icon="chat" size={42} />
    </>
  );
};

const Past: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <div style={{ ...at(96, 100), display: 'flex', alignItems: 'center', gap: 20, ...mx(slide(t, T(250), -40)) }}>
        <div style={{ padding: '8px 26px 12px', borderRadius: 14, background: SKY, color: '#1a1420', fontSize: 40, fontWeight: 900 }}>과거</div>
        <div className="kt" style={{ fontSize: 66 }}>기술이 부족했다</div>
      </div>
      <Chip t={t} from={T(251)} x={110} y={230} text="학교가 컴퓨터 실습실을 만들었다" icon="code" size={42} color={SKY} />
      <div style={{ ...at(96, 380), display: 'flex', alignItems: 'center', gap: 20, ...mx(slide(t, T(253), -40)) }}>
        <div style={{ padding: '8px 26px 12px', borderRadius: 14, background: GOLD, color: '#1a1420', fontSize: 40, fontWeight: 900 }}>지금</div>
        <div className="kt" style={{ fontSize: 66 }}>기술이 너무 <span className="ink2">풍부해졌다</span></div>
      </div>
    </>
  );
};

const DeepSpace: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(254)} parts={['기술의 도움 없이']} x={96} y={100} size={70} />
      <div style={{ ...at(96, 220), display: 'flex', gap: 18 }}>
        {([['깊이 읽고', 'book', T(256)], ['쓰고', 'pen', T(256, 0.9)], ['생각할', 'brain', T(257)]] as [string, IconName, number][]).map(([s, ic, a]) => (
          <div key={s} className="chip" style={{ fontSize: 48, ...mx(pop(t, a)) }}><Icon name={ic} size={54} />{s}</div>
        ))}
      </div>
      <StampText t={t} from={T(258)} text="공간을 만들어 줘야" x={110} y={380} size={70} rot={-4} color={GOLD} />
    </>
  );
};

const FlipEra: El = ({ T }) => {
  const t = useT();
  const flip = spr(t, T(262), 0.6, 8).v;
  const card = (era: string, c: string, need: string, make: string, icon: IconName, front: boolean) => (
    <div className="flip-f" style={{ background: DARK, border: `4px solid ${c}`, transform: front ? undefined : 'rotateY(180deg)', flexDirection: 'column', gap: 26, padding: 40 }}>
      <div style={{ padding: '8px 30px 12px', borderRadius: 14, background: c, color: '#1a1420', fontSize: 44, fontWeight: 900 }}>{era}</div>
      <div style={{ fontSize: 54, fontWeight: 900, color: '#fff' }}>{need}</div>
      <div style={{ fontSize: 80, color: c }}>↓</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 64, fontWeight: 900, color: c }}><Icon name={icon} color={c} size={80} />{make}</div>
    </div>
  );
  return (
    <>
      <Kin t={t} from={T(259)} parts={['옛날과 ', { em: '반대' }, '로']} x={0} y={50} w={1920} size={60} center />
      <div className="flip" style={{ ...at(410, 160, 1100, 640), ...mx(up(t, T(259, 0.3), 50)) }}>
        <div className="flip-in" style={{ transform: `rotateY(${180 * flip}deg)` }}>
          {card('과거', SKY, '컴퓨터가 부족해서', '컴퓨터실을 만들었다', 'code', true)}
          {card('지금', GOLD, '컴퓨터와 AI가 너무 발전해서', 'AI 없는 공간을 만든다', 'house', false)}
        </div>
      </div>
      <Chip t={t} from={T(266)} x={720} y={820} text="그 공간에서 글을 쓰게 한다" icon="pen" size={36} />
    </>
  );
};

const Lab: El = ({ T }) => {
  const t = useT();
  const s = T(269);
  return (
    <>
      <Kin t={t} from={T(267)} parts={['시카고대학교가 제안하는']} x={0} y={60} w={1920} size={56} center />
      <div style={{ ...at(560, 160, 800, 230), borderRadius: 28, background: GOLD, color: '#1a1420', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 80px ${GOLD}88`, ...mx(stamp(t, s)) }}>
        <div style={{ fontSize: 100, fontWeight: 900, letterSpacing: '-.03em', lineHeight: 1 }}>Writing Lab</div>
        <div style={{ fontSize: 46, fontWeight: 800 }}>글쓰기 실습실</div>
      </div>
      <Rays t={t} x={50} y={25} o={0.35 * prog(t, s, 0.6)} />
      <div style={{ ...at(200, 480), display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div className="chip" style={{ fontSize: 50, ...mx(slide(t, T(270), -30)) }}><CheckMark t={t} from={T(270, 0.6)} size={60} color={CORAL} no /><span>AI 사용을 <b className="coral">감시하는 공간</b></span></div>
        <div className="chip" style={{ fontSize: 50, ...mx(slide(t, T(271), -30)) }}><CheckMark t={t} from={T(273)} size={60} color={MINT} /><span>스스로 생각하며 <b className="mint">성장하는 교육 공간</b></span></div>
      </div>
      <Burst t={t} at={s + 0.1} x={960} y={275} n={30} seed="lab" />
    </>
  );
};

const LabSpace: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(274)} parts={[{ em: 'Without AI' }, '를 위한\n공간을 만들었다']} x={96} y={100} size={80} />
      <Chip t={t} from={T(276)} x={100} y={330} text="라이팅 랩" icon="house" size={46} />
    </>
  );
};

const InLab: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Head t={t} from={T(277)} parts={['이 공간에서는']} size={62} />
      <CheckList t={t} x={122} y={200} size={42} items={[['생각하고 고민하고', T(278)], ['어려움을 겪고', T(279)], ['자기 생각을 돌아보고', T(280)], ['한 문장씩 수정하고', T(281)]]} />
    </>
  );
};

const Natural: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Bubble t={t} from={T(284)} text={<>“여기 들어가면 <span style={{ color: '#b07a12' }}>원래 그렇게</span> 하는 거지”</>} x={96} y={130} size={52} tail="b" />
      <Kin t={t} from={T(288)} parts={['시카고대학교는\n', { em: 'AI 없이 글 쓰는 것' }, '을 돕는다']} x={96} y={330} size={70} />
    </>
  );
};

// ---------- 07 필로소피 한마디 -----------------------------------------------------
const World: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Chip t={t} from={T(291)} x={96} y={100} text="전 세계 많은 대학에서" icon="globe" size={42} />
      <Kin t={t} from={T(292)} parts={['학생들에게 AI를\n', { em: '얼마만큼 허용할까?' }]} x={96} y={210} size={80} />
    </>
  );
};

const Korea: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(293)} parts={['우리나라 ', { em: '교수님들' }, '도']} x={96} y={100} size={80} />
      <Chip t={t} from={T(294)} x={100} y={230} text="이 부분을 많이 고민하고 계십니다" icon="brain" size={44} />
    </>
  );
};

const Survey: El = ({ T }) => {
  const t = useT();
  const rows: [string, number, number][] = [['학생들에게 AI를 얼마나 허용해야 할까?', T(300), 0.92], ['학생이 AI로 과제를 했는지 어떻게 판단할까?', T(301), 0.84]];
  return (
    <>
      <Kin t={t} from={T(295)} parts={['AI 교육 때 꼭 하는 ', { em: '설문조사' }]} x={0} y={60} w={1920} size={60} center />
      <div style={{ ...at(260, 180, 1400, 600), borderRadius: 26, background: '#f7f3ea', color: '#1a1420', boxShadow: '0 30px 80px rgba(0,0,0,.6)', padding: '44px 60px', ...mx(up(t, T(296), 50)) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 30, fontWeight: 800, color: '#8a6a2a' }}><Icon name="doc" color="#8a6a2a" size={36} />교수님 설문</div>
        <div style={{ marginTop: 14, fontSize: 56, fontWeight: 900, letterSpacing: '-.03em', opacity: prog(t, T(297), 0.3) }}>Q. 어떤 고민을 하고 계십니까?</div>
        {rows.map(([s, a, v], i) => (
          <div key={s} style={{ marginTop: 46, ...mx(slide(t, a, -30)) }}>
            <div style={{ fontSize: 38, fontWeight: 800 }}>{s}</div>
            <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ flex: 1, height: 34, borderRadius: 17, background: '#e3dccf' }}><div style={{ height: '100%', borderRadius: 17, background: i ? '#e8a54a' : '#d98a3a', width: `${100 * barValue(t, [[a + 0.3, v, 1.2]])}%` }} /></div>
              <div style={{ width: 120, fontSize: 36, fontWeight: 900 }}>많음</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

const Why: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(304)} parts={['시카고대학교 사례를\n', { em: '공유하는 이유' }]} x={96} y={100} size={76} />
      <div style={{ ...at(100, 330), display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start' }}>
        <div className="chip" style={{ fontSize: 46, ...mx(slide(t, T(306), -30)) }}><Icon name="bulb" size={52} />교수님들께 아이디어를</div>
        <div className="chip" style={{ fontSize: 46, ...mx(slide(t, T(307), -30)) }}><Icon name="heart" size={52} color={CORAL} />고민을 조금이라도 해결해 드리고 싶어서</div>
      </div>
    </>
  );
};

const Summary: El = ({ T }) => {
  const t = useT();
  const rows: [string, IconName, string, number][] = [
    ['AI를 쓰게도 하고', 'robot', MINT, T(311)],
    ['AI를 안 쓰게도 하고', 'lock', CORAL, T(312)],
    ['따로 공간까지 마련해 AI 없이 라이팅', 'house', GOLD, T(313)],
    ['AI를 공부해 답을 스스로 비판적으로 판단', 'search', SKY, T(317)],
  ];
  return (
    <>
      <Kin t={t} from={T(310)} parts={['정리하면, ', { em: '시카고대학교' }, '는']} x={0} y={70} w={1920} size={64} center />
      <div style={{ ...at(300, 200, 1320), display: 'flex', flexDirection: 'column', gap: 26 }}>
        {rows.map(([s, ic, c, a], i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 28, padding: '22px 36px', borderRadius: 24, background: DARK, border: `3px solid ${c}`, ...mx(slide(t, a, -50)) }}>
            <div style={{ width: 90, height: 90, flex: 'none', borderRadius: 22, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} color="#1a1420" size={56} /></div>
            <div style={{ fontSize: 30, fontWeight: 900, color: c }}>0{i + 1}</div>
            <div style={{ fontSize: 48, fontWeight: 850, letterSpacing: '-.02em' }}>{s}</div>
          </div>
        ))}
      </div>
    </>
  );
};

const AddReflect: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Chip t={t} from={T(322)} x={96} y={100} text="+ 필로소피의 덧붙임: 리플렉션" icon="sparkle" size={42} />
      <div style={{ ...at(96, 230), display: 'flex', alignItems: 'center', gap: 22 }}>
        <div className="chip" style={{ fontSize: 46, ...mx(pop(t, T(323))) }}><Icon name="robot" size={52} color={MINT} />AI가 준 답</div>
        <div style={{ fontSize: 64, fontWeight: 900, color: GOLD, ...mx(pop(t, T(324, -0.3))) }}>⇄</div>
        <div className="chip" style={{ fontSize: 46, ...mx(pop(t, T(324))) }}><Icon name="pen" size={52} />우리가 만든 답</div>
      </div>
    </>
  );
};

const Limits: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(325)} parts={['“아, AI에는 ', { em: '이런 한계' }, '가 있구나”']} x={96} y={100} size={70} />
      <Chip t={t} from={T(327)} x={100} y={230} text="피부로 느끼고" icon="heart" size={44} />
    </>
  );
};

const KeepMajor: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(328)} parts={['“그래도 내 ', { em: '전공 공부' }, '를\n계속 해야겠구나”']} x={96} y={100} size={74} />
      <Chip t={t} from={T(329)} x={100} y={330} text="이렇게 생각하도록 유도하기" icon="target" size={44} />
    </>
  );
};

const Gap: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Card t={t} from={T(331)} x={96} y={100} w={820} icon="book" title="많이 알고 AI를 쓰면" sub="AI의 부족한 점이 보인다" subAt={T(332)} color={MINT} size={46} />
      <Card t={t} from={T(333)} x={96} y={380} w={820} icon="robot" title="지식 없이 AI에 의존하면" sub="AI가 뭐가 부족한지 느껴지지 않는다" subAt={T(336)} color={CORAL} size={46} />
    </>
  );
};

const Mirror: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Kin t={t} from={T(337)} parts={['학생들에게 ', { em: '리플렉션' }, '\n한번 되돌아보도록']} x={0} y={140} w={1920} size={84} center />
    </>
  );
};

const Share: El = ({ T }) => {
  const t = useT();
  return (
    <>
      <Chip t={t} from={T(340)} x={96} y={100} text="세계 여러 대학의 AI 고민" icon="globe" size={44} />
      <Chip t={t} from={T(342)} x={96} y={210} text="어떻게 풀어 가는지" icon="map" size={44} />
      <Kin t={t} from={T(343)} parts={['계속 ', { em: '공유' }, '해 드리겠습니다']} x={96} y={330} size={74} />
    </>
  );
};

const End: El = ({ T }) => {
  const t = useT();
  const a = T(351);
  return (
    <>
      <Hero t={t} from={T(344, 0.1)} x={760} y={60} h={400} />
      <Kin t={t} from={T(344, 0.3)} parts={[{ em: 'With' }, ' · ', { em: 'Without' }, ' · ', { em: 'About' }, ' AI']} x={0} y={480} w={1920} size={70} center />
      <div style={{ ...at(0, 600, 1920), display: 'flex', justifyContent: 'center', ...mx(up(t, T(345), 30)) }}>
        <div className="chip" style={{ fontSize: 42 }}><Icon name="bell" size={48} />고정 댓글: 뉴스레터 주소</div>
      </div>
      <div style={{ ...at(0, 720, 1920), display: 'flex', justifyContent: 'center', gap: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 46px 18px', borderRadius: 18, background: GOLD, color: '#1a1420', fontSize: 54, fontWeight: 900, ...mx(pop(t, a + 0.1)) }}><Icon name="thumb" color="#1a1420" size={60} />좋아요</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 46px 18px', borderRadius: 18, background: '#fff', color: '#1a1420', fontSize: 54, fontWeight: 900, ...mx(pop(t, a + 0.5)) }}><Icon name="bell" color="#1a1420" size={60} />구독</div>
      </div>
      <Burst t={t} at={a + 0.6} x={960} y={770} n={36} power={1.1} seed="end" />
      <Sparkles t={t} at={a + 1} x={760} y={400} spread={860} seed="end" />
    </>
  );
};

export const BEATS: Beat[] = [
  { name: '제목', from: 1, dim: 0.42, El: Title },
  { name: '오늘', from: 5, dim: 0.44, El: Today },
  { name: 'AI ↔ AI', from: 7, dim: 0.46, El: Loop },
  { name: '누가 성장', from: 9, dim: 0.44, El: Growth },
  { name: '활용 vs 스스로', from: 11, dim: 0.5, side: 'c', El: Dilemma },
  { name: '시카고대', from: 14, dim: 0.42, El: Chicago },
  { name: '세 가지 방향', from: 17, dim: 0.44, El: Ch1 },
  { name: '강연 소개', from: 19, dim: 0, side: 'c', El: Lecture },
  { name: 'With·Without·About', from: 26, dim: 0, side: 'c', El: Three },
  { name: '대립이 아니다', from: 33, dim: 0.46, El: NotVs },
  { name: 'With AI', from: 37, dim: 0.4, El: WithAi },
  { name: '오스본 교수', from: 40, dim: 0.46, El: Osborn },
  { name: '교수법 4가지', from: 43, dim: 0, side: 'c', El: Four },
  { name: 'AI 채점 사례', from: 52, dim: 0.44, El: CsCase },
  { name: 'AI 에이전트 6개', from: 54, dim: 0, side: 'c', El: Agents },
  { name: '더 가까워짐', from: 58, dim: 0.44, El: Closer },
  { name: '빠른 파악', from: 60, dim: 0.46, El: Diagnose },
  { name: '토론 수업', from: 63, dim: 0.5, side: 'c', El: Discuss },
  { name: '아낀 시간', from: 66, dim: 0.46, El: SavedTime },
  { name: '계명대 질문', from: 71, dim: 0.46, El: Keimyung },
  { name: '교육심리학과', from: 76, dim: 0.46, El: PsyProf },
  { name: '과제 순환', from: 78, dim: 0, side: 'c', El: Cycle },
  { name: 'AI 있는/없는 순간', from: 90, dim: 0, side: 'c', El: Switch },
  { name: '나눌 수 없다', from: 96, dim: 0.46, El: NotSimple },
  { name: '엮어서', from: 99, dim: 0.46, El: Weave },
  { name: '쓰지 마라?', from: 103, dim: 0.46, El: DontSay },
  { name: '구분', from: 105, dim: 0.5, El: Divide },
  { name: 'Without AI', from: 108, dim: 0.44, El: WithoutAi },
  { name: '보고서', from: 113, dim: 0, side: 'c', El: Report },
  { name: '글쓰기란', from: 117, dim: 0.46, El: WritingIs },
  { name: '과정 속 성장', from: 122, dim: 0, side: 'c', El: Process },
  { name: 'AI가 대신하면', from: 129, dim: 0.5, El: Replace },
  { name: '어려움과 마찰', from: 134, dim: 0.46, El: Friction },
  { name: '생각하는 근육', from: 139, dim: 0.5, El: Muscle },
  { name: '동의', from: 145, dim: 0.46, El: Agree },
  { name: '쉽기만 하면', from: 148, dim: 0.46, El: TooEasy },
  { name: 'About AI', from: 150, dim: 0.44, El: AboutAi },
  { name: 'AI 사용자', from: 152, dim: 0.5, El: Users },
  { name: '확률적인 답', from: 158, dim: 0, side: 'c', El: Prob },
  { name: '아는 분야 vs 모르는 분야', from: 165, dim: 0, side: 'c', El: Know },
  { name: '판단하려면', from: 177, dim: 0.5, El: NeedKnow },
  { name: '공부를 계속', from: 183, dim: 0.46, El: KeepStudy },
  { name: 'STEP 1', from: 185, dim: 0.5, El: Step1 },
  { name: 'STEP 2', from: 191, dim: 0.4, El: Step2 },
  { name: 'STEP 3', from: 196, dim: 0.5, El: Step3 },
  { name: 'STEP 4 리플렉션', from: 200, dim: 0, side: 'c', El: Step4 },
  { name: '글쓰기 수업', from: 211, dim: 0.46, El: KmWriting },
  { name: '직접 → AI → 비교', from: 214, dim: 0.5, side: 'c', El: KmFlow },
  { name: '딸깍', from: 221, dim: 0.46, El: Click },
  { name: '비교', from: 230, dim: 0, side: 'c', El: Compare },
  { name: 'Q&A', from: 236, dim: 0.44, El: QnA },
  { name: '불신?', from: 239, dim: 0.5, El: Distrust },
  { name: '못 믿는다?', from: 245, dim: 0.5, El: NoTrust },
  { name: '과거와 지금', from: 250, dim: 0.5, El: Past },
  { name: '기술 없이', from: 254, dim: 0.46, El: DeepSpace },
  { name: '반대로', from: 259, dim: 0, side: 'c', El: FlipEra },
  { name: 'Writing Lab', from: 267, dim: 0, side: 'c', El: Lab },
  { name: '공간을 만들다', from: 274, dim: 0.46, El: LabSpace },
  { name: '이 공간에서는', from: 277, dim: 0.5, El: InLab },
  { name: '원래 그렇게', from: 283, dim: 0.46, El: Natural },
  { name: '세계의 고민', from: 290, dim: 0.46, El: World },
  { name: '우리나라', from: 293, dim: 0.46, El: Korea },
  { name: '설문조사', from: 295, dim: 0, side: 'c', El: Survey },
  { name: '공유하는 이유', from: 304, dim: 0.5, El: Why },
  { name: '정리', from: 310, dim: 0, side: 'c', El: Summary },
  { name: '덧붙임', from: 322, dim: 0.46, El: AddReflect },
  { name: '한계', from: 325, dim: 0.46, El: Limits },
  { name: '전공 공부', from: 328, dim: 0.46, El: KeepMajor },
  { name: '아는 만큼 보인다', from: 331, dim: 0.5, El: Gap },
  { name: '되돌아보기', from: 337, dim: 0.42, side: 'c', El: Mirror },
  { name: '계속 공유', from: 340, dim: 0.44, El: Share },
  { name: '엔드카드', from: 344, dim: 0, side: 'c', El: End },
];

// 카메라가 펀치 인 하는 순간 (말이 가장 센 곳)
export const KICKS = ({ T }: T2): number[] => [T(3, 2.5), T(10, 0.6), T(13, -0.3), T(36, 0.8), T(57), T(65), T(92), T(98, 0.6), T(119), T(128), T(133), T(149, 0.6), T(159), T(169), T(173), T(202), T(228), T(233, 0.4), T(262), T(269), T(337)];

// 작은 효과음. 목소리를 가리지 않도록 아주 작게 넣는다.
export const SFX = ({ T }: T2): Sfx[] => {
  const pops = [T(3, 0.1), T(3, 1.2), T(3, 2.5), T(7), T(8), T(19), T(21), T(27), T(29), T(31), T(43), T(44), T(47), T(49), T(54, 0.4), T(80), T(83), T(84), T(85), T(87), T(88),
    T(91, 0.2), T(92, 0.2), T(115), T(116), T(122), T(123), T(124), T(126), T(152), T(153), T(178), T(179), T(180, 0.4), T(187), T(191), T(196), T(214), T(215), T(218),
    T(256), T(257), T(278), T(279), T(280), T(281), T(311), T(312), T(313), T(317), T(351, 0.1), T(351, 0.5)];
  const dings = [T(36, 0.8), T(57), T(65), T(70), T(101), T(107, 0.5), T(128), T(147), T(164), T(169), T(182), T(202), T(220), T(235, 1), T(258), T(269), T(273), T(288), T(343)];
  return [
    ...pops.map((at0) => ({ at: at0, name: 'pop' as const, vol: 0.12 })),
    ...dings.map((at0) => ({ at: at0, name: 'ding' as const, vol: 0.15 })),
  ];
};
