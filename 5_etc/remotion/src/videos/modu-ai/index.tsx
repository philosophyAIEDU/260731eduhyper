import React from 'react';
import { AbsoluteFill, type CalculateMetadataFunction, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, prog } from '../../kit/anim';
import { type Sfx, SfxTrack } from '../../kit/fx';
import { type Cue, loadSrt } from '../../kit/srt';
import { Scene } from '../../kit/time';
import { CORAL, Dust, GOLD, MINT, SKY, Stage } from './gfx';
import { Caution, Cost, DataCore, End, Gate, Hook, Hope, InChat, Korea, MyNumber, Number1532, Old114, Pills, RealData, Road, Store, Taste, Today, Who, type FullEl } from './scenes';
import { type Q, type W, Widget } from './widgets';
import './theme.css';

// 모두의 AI 3가지 서비스 쉽게 알아보기 (필로소피 PPT 설명 녹화 31분 2초 + SRT 956큐)
// public/modu-ai/screen.mp4  : 원본 녹화 그대로 (소리도 여기서). 저장소에 올리지 않는다.
// public/modu-ai/captions.srt: 사용자 SRT 그대로 (서비스 이름만 FIX 로 바로잡는다)
// public/modu-ai/img/        : Pixabay 사진·영상 (출처는 videos/modu-ai/edit/CREDITS.txt)
// public/modu-ai/logo/       : 공식 누리집 로고
//
// 트랙 (사용자 요청 2026-12-15, 피클 2탄과 같은 방식)
//   screen: PPT 설명 — 녹화를 화면 좌우 끝 ~ 자막 바로 위까지 꽉 채운다 + 말하는 곳 확대 + 녹화 위에 잠깐 뜨는 작은 카드(핵심만)
//   full  : 이야기로 풀어 가는 대목 — Pixabay 사진·영상 + 전체 화면 모션그래픽
// 원본 녹화 아래쪽(y 930~)의 박힌 자막은 잘라 내고, 자막은 SRT 로 같은 모양(검정 박스·흰 글씨)을 다시 올린다.
// 서비스 이름: SKT 에이닷올 · KT 이음큐브 · 카카오 톡톡박사

export const DUR = 1855;
const CROP = { x: 0, y: 0, w: 1920, h: 930 };
const CARD = { x: 12, y: 12, w: 1896, h: 918 };

// 자막 표기 교정 — 서비스 이름과 명백한 오기만
export const FIX: [RegExp, string][] = [
  [/A\.ll|a\.all|A\.all|A\.Il|에이 닷 올/g, '에이닷올'],
  [/이음 큐브/g, '이음큐브'],
  [/똑똑박사/g, '톡톡박사'],
  [/카톡, 카톡 박사/g, '톡, 톡톡박사'],
  [/에스케이에이티/g, '에스케이티'],
  [/aiforall\.go\.kr/g, 'ai4all.go.kr'],
  [/엘지 베스트셀러/g, '엘지 베스트샵'],
  [/콰다/g, '콴다'],
  [/케이티 아이티 서포트제가/g, '케이티 IT 서포터즈가'],
  [/쏠라/g, '솔라'],
];

export type Props = { cues: Cue[]; sfx: boolean };

export const calculateMetadata: CalculateMetadataFunction<Props> = async ({ props }) => ({
  durationInFrames: DUR * 30,
  props: { ...props, cues: await loadSrt('modu-ai/captions.srt', FIX) },
});

// ---------- 장면 표 (큐 번호) ---------------------------------------------------------------
// pos: 녹화 위 작은 카드 자리 (rb 오른쪽 아래 · lb 왼쪽 아래 · rt 오른쪽 위 · lt 왼쪽 위). 카드는 8초 뒤 사라진다.
// 확대 중인 슬라이드에는 카드를 띄우지 않는다 (글을 가리므로).
type Pos = 'rb' | 'lb' | 'rt' | 'lt';
type Beat = { from: number; kind: 'full' | 'screen'; Full?: FullEl; ws?: W[]; pos?: Pos };
const BEATS: Beat[] = [
  { from: 1, kind: 'full', Full: Hook },
  { from: 12, kind: 'full', Full: Who },
  // PART 1 — 모두의 AI
  { from: 34, kind: 'screen', pos: 'rb', ws: [
    { k: 'card', at: 36, label: '모두의 AI', title: '정부 + SKT · KT · 카카오\n전 국민 무료 AI', icon: 'users' },
    { k: 'chip', at: 39, text: '애칭 “모두아이”', icon: 'heart', color: CORAL },
  ] },
  { from: 44, kind: 'screen', pos: 'rb', ws: [
    { k: 'chip', at: 47, text: '12.15 오전 10시 · 세 서비스 동시 시작', icon: 'clock', color: GOLD },
  ] },
  { from: 54, kind: 'screen', ws: [] },
  { from: 73, kind: 'full', Full: Cost },
  { from: 88, kind: 'screen', ws: [] },
  { from: 100, kind: 'screen', pos: 'rb', ws: [
    { k: 'quote', at: 101, text: '스마트폰이 서툰 분도\n돈 안 내고 AI를' },
  ] },
  { from: 105, kind: 'screen', ws: [] },
  { from: 120, kind: 'screen', pos: 'rb', ws: [
    { k: 'stamp', at: 125, text: '12.15 정식 출시', color: GOLD },
    { k: 'chip', at: 128, text: '사업 기간 ~2030년', icon: 'clock', color: SKY },
    { k: 'chip', at: 133, text: '해외 유료 AI 성능의 90% 이상', icon: 'trend', color: MINT },
  ] },
  { from: 136, kind: 'screen', pos: 'rb', ws: [
    { k: 'card', at: 137, label: '공식 누리집', title: 'ai4all.go.kr', icon: 'globe', color: SKY },
  ] },
  { from: 139, kind: 'screen', ws: [] },
  { from: 177, kind: 'full', Full: Gate },
  { from: 193, kind: 'screen', pos: 'rb', ws: [
    { k: 'list', mark: 'num', items: [['에이닷올 = 실행형 AI', 194], ['이음큐브 = 연결형 AI', 195], ['톡톡박사 = 생활 AI', 196]] },
  ] },
  // PART 2 — 에이닷올
  { from: 197, kind: 'screen', ws: [] },
  { from: 199, kind: 'full', Full: Number1532 },
  { from: 214, kind: 'screen', pos: 'rb', ws: [
    { k: 'stamp', at: 220, text: '설치 · 가입 · 로그인 X', color: MINT },
  ] },
  { from: 228, kind: 'full', Full: Old114 },
  { from: 251, kind: 'screen', pos: 'rb', ws: [
    { k: 'chip', at: 254, text: '전화 대신 걸기는 앱에서', icon: 'app', color: GOLD },
    { k: 'flow', items: [['AI가 용건 정리', 261], ['내가 승인', 262], ['AI가 대신 통화', 263]] },
  ] },
  { from: 264, kind: 'full', Full: MyNumber },
  { from: 298, kind: 'screen', pos: 'rb', ws: [
    { k: 'chip', at: 302, text: '내가 승인한 범위에서만 통화', icon: 'lock', color: MINT },
  ] },
  { from: 309, kind: 'screen', ws: [] },
  { from: 329, kind: 'screen', pos: 'rb', ws: [
    { k: 'quote', at: 329, text: '쓸수록 내 관심사를 익혀\n먼저 알려 주는 AI' },
  ] },
  { from: 331, kind: 'screen', pos: 'rb', ws: [
    { k: 'stat', at: 331, value: 79, suffix: '종', label: '공공 증명서 발급\n(앱에서 PASS 본인 인증)' },
  ] },
  { from: 348, kind: 'screen', pos: 'rb', ws: [
    { k: 'chip', at: 349, text: '공식 연결 API · 승인된 범위만', icon: 'link', color: SKY },
    { k: 'stamp', at: 351, text: '민감한 일은 본인 인증', color: CORAL },
  ] },
  { from: 353, kind: 'screen', pos: 'rb', ws: [
    { k: 'list', mark: 'check', items: [['앱 · 웹 · 전화 · 문자', 356], ['혜택 알리미 · KTX · 전자증명', 357], ['특화: 전화 대신 걸기 · 취업 지원', 360]] },
  ] },
  // PART 3 — 이음큐브
  { from: 363, kind: 'screen', ws: [] },
  { from: 366, kind: 'screen', pos: 'rb', ws: [
    { k: 'chip', at: 369, text: '리모컨에 “지니야”', icon: 'present', color: CORAL },
    { k: 'chip', at: 371, text: 'KT 고객센터 100번 무료 전화', icon: 'bell', color: GOLD },
    { k: 'chip', at: 377, text: '앱스토어에서 “모두 이음큐브”', icon: 'app', color: SKY },
  ] },
  { from: 380, kind: 'screen', pos: 'rb', ws: [
    { k: 'card', at: 389, label: '고급 서비스는', title: '전용 앱에서', icon: 'app' },
    { k: 'chip', at: 391, text: 'TV · 100번 · 다음: 로그인 없이', icon: 'check', color: MINT },
  ] },
  { from: 394, kind: 'screen', pos: 'rb', ws: [
    { k: 'chip', at: 396, text: '직방: 실제 등록 매물 · 가격', icon: 'house', color: GOLD },
    { k: 'chip', at: 401, text: '콴다: 문제 사진 단계별 풀이', icon: 'student', color: SKY },
    { k: 'chip', at: 403, text: '딥서치: 시장 소식 · 쉬운 용어', icon: 'trend', color: MINT },
  ] },
  { from: 406, kind: 'screen', pos: 'rb', ws: [
    { k: 'stamp', at: 406, text: '실제 데이터로 답한다', color: GOLD },
  ] },
  { from: 410, kind: 'screen', pos: 'rb', ws: [
    { k: 'vs', a: ['에이닷올', '접근성: 전화 · 문자', 411], b: ['이음큐브', '쓰던 서비스 연결', 418] },
  ] },
  { from: 426, kind: 'full', Full: RealData },
  { from: 450, kind: 'screen', ws: [] },
  { from: 475, kind: 'full', Full: DataCore },
  { from: 489, kind: 'screen', pos: 'rb', ws: [
    { k: 'list', mark: 'check', items: [['전국 KT 매장 사용법 안내', 490], ['IT 서포터즈 방문 교육', 492]] },
  ] },
  { from: 495, kind: 'screen', pos: 'rb', ws: [
    { k: 'stamp', at: 495, text: '아직 준비 중', color: CORAL },
  ] },
  { from: 507, kind: 'screen', pos: 'rb', ws: [
    { k: 'list', mark: 'check', items: [['실시간 검색 · TV', 509], ['나라장터 · 국민비서 상담', 511], ['특화: 부동산 · 교육 · 교통', 512]] },
  ] },
  { from: 516, kind: 'full', Full: Taste },
  // PART 4 — 톡톡박사
  { from: 536, kind: 'screen', ws: [] },
  { from: 543, kind: 'screen', ws: [] },
  { from: 557, kind: 'full', Full: Korea },
  { from: 570, kind: 'screen', ws: [] },
  { from: 590, kind: 'full', Full: Pills },
  { from: 609, kind: 'full', Full: InChat },
  { from: 630, kind: 'screen', pos: 'rb', ws: [
    { k: 'card', at: 634, label: '선톡', title: 'AI가 먼저\n카톡을 보내 준다', icon: 'bell' },
    { k: 'card', at: 642, label: '예약 알림', title: '“저녁 8시에 혈압약\n먹을 시간 알려 줘”', icon: 'clock', color: SKY },
  ] },
  { from: 644, kind: 'screen', pos: 'rb', ws: [
    { k: 'card', at: 645, label: '대화 공유', title: '받은 사람이 이어서\n질문할 수 있다', icon: 'link', color: MINT },
    { k: 'stamp', at: 652, text: '어르신 돌봄에 좋아요', color: GOLD },
  ] },
  { from: 657, kind: 'screen', pos: 'rb', ws: [
    { k: 'chip', at: 658, text: '2027년 1~3월, 기능이 늘어난다', icon: 'trend', color: GOLD },
    { k: 'chip', at: 669, text: 'LG유플러스 매장 · LG전자 베스트샵 체험 준비 중', icon: 'house', color: SKY },
    { k: 'quote', at: 674, text: '말하면 끝까지 해낸다' },
  ] },
  { from: 682, kind: 'full', Full: Store },
  { from: 696, kind: 'screen', pos: 'rb', ws: [
    { k: 'list', mark: 'check', items: [['카카오톡 검색 답변 · 음성 대화', 697], ['혜택 알림 · KTX · 국민연금', 699], ['특화: 건강 · 시니어 퀴즈 · 세무', 700]] },
  ] },
  { from: 702, kind: 'screen', pos: 'rb', ws: [
    { k: 'card', at: 702, label: '톡톡박사의 장점', title: '카카오톡 안에서\n바로 쓴다', icon: 'chat' },
  ] },
  // PART 5 — 한눈에 비교
  { from: 708, kind: 'screen', ws: [] },
  { from: 764, kind: 'screen', pos: 'rb', ws: [
    { k: 'chip', at: 764, text: '셋 다 국산 AI 모델', icon: 'check', color: MINT },
    { k: 'chip', at: 769, text: '엑사원: LG AI 연구원', icon: 'brain', color: SKY },
  ] },
  { from: 778, kind: 'full', Full: Today },
  { from: 802, kind: 'screen', ws: [] },
  { from: 831, kind: 'full', Full: Road },
  // PART 6 — 처음 쓰는 분을 위한 안내
  { from: 836, kind: 'screen', pos: 'rb', ws: [
    { k: 'stamp', at: 841, text: '기본 기능은 무료', color: MINT },
    { k: 'chip', at: 846, text: '광고는 아직 미정', icon: 'question', color: SKY },
  ] },
  { from: 847, kind: 'screen', ws: [] },
  { from: 853, kind: 'screen', pos: 'rb', ws: [
    { k: 'stamp', at: 855, text: '전화는 모든 통신사 OK', color: GOLD },
    { k: 'chip', at: 858, text: '문자는 SKT + RCS 폰 · TV는 지니TV', icon: 'pin', color: SKY },
  ] },
  { from: 866, kind: 'screen', ws: [] },
  { from: 872, kind: 'screen', ws: [] },
  { from: 887, kind: 'screen', ws: [] },
  { from: 893, kind: 'screen', ws: [] },
  { from: 898, kind: 'screen', pos: 'rb', ws: [
    { k: 'stamp', at: 904, text: '사칭 문자는 무시!', color: CORAL },
    { k: 'chip', at: 905, text: '돈 · 개인정보를 요구하지 않습니다', icon: 'lock', color: GOLD },
  ] },
  { from: 906, kind: 'full', Full: Caution },
  { from: 921, kind: 'screen', pos: 'rb', ws: [
    { k: 'list', mark: 'dot', items: [['국민체험단', 921], ['생활 속 국민 AI 교실', 924], ['응원하기 버튼', 925]] },
  ] },
  { from: 927, kind: 'screen', ws: [] },
  { from: 934, kind: 'screen', ws: [] },
  { from: 939, kind: 'full', Full: Hope },
  { from: 950, kind: 'full', Full: End },
];

// 전환 판 (모두 screen 구간의 시작 큐)
const CHAPTERS: [number, string, string][] = [
  [34, 'PART 1', '모두의 AI가 뭔가요?'],
  [197, 'PART 2', 'SKT 에이닷올'],
  [363, 'PART 3', 'KT 이음큐브'],
  [536, 'PART 4', '카카오 톡톡박사'],
  [708, 'PART 5', '한눈에 비교'],
  [836, 'PART 6', '처음 쓰는 분을 위한 안내'],
];

// 확대: [큐, 오프셋, 녹화x, 녹화y, 배율] — 1 이면 전체 화면
const Z1 = (q: number, off = 0): [number, number, number, number, number] => [q, off, 960, 465, 1];
const ZOOMS: [number, number, number, number, number][] = [
  Z1(34),
  // 3가지 기능
  [55, 0, 350, 520, 1.45], [60, 0, 905, 520, 1.45], [67, 0, 1460, 520, 1.45], Z1(71),
  // 55% · 1.3조
  [88, 0, 527, 480, 1.5], [95, 0, 1390, 480, 1.5], Z1(100),
  // 세 서비스 비교 카드
  [140, 0, 375, 560, 1.45], [151, 0, 960, 560, 1.45], [166, 0, 1545, 560, 1.45], Z1(175),
  Z1(193),
  // 1532-1000
  [214, 0.3, 564, 470, 1.55], Z1(219),
  // 이런 분들께 좋아요
  [310, 0, 374, 560, 1.5], [314, 0, 958, 560, 1.5], [321, 0, 1543, 560, 1.5], Z1(329),
  // 톡톡박사 시연 6가지
  [573, 0, 522, 323, 1.5], [574, 0.8, 1400, 323, 1.5], [579, 0, 522, 556, 1.5], [581, 0, 1400, 556, 1.5], [585, 0, 522, 788, 1.5], [586, 0, 1400, 788, 1.5], Z1(589),
  // 비교표 (행별)
  [709, 0, 1100, 395, 1.35], [730, 0, 1100, 512, 1.35], [736, 0, 1100, 628, 1.35], [748, 0, 1100, 744, 1.35], [759, 0, 1100, 820, 1.35], Z1(764),
  Z1(836),
];

// ---------- 녹화 화면 카드 ---------------------------------------------------------------
type Z = { cx: number; cy: number; z: number };
const zoomAt = (t: number, keys: { s: number; cx: number; cy: number; z: number }[]): Z => {
  let i = -1;
  for (let k = 0; k < keys.length; k++) if (keys[k].s <= t) i = k;
  if (i < 0) return keys[0];
  const cur = keys[i];
  const prev = i ? keys[i - 1] : cur;
  const p = prog(t, cur.s, 0.9, E.p2io);
  return { cx: prev.cx + (cur.cx - prev.cx) * p, cy: prev.cy + (cur.cy - prev.cy) * p, z: prev.z + (cur.z - prev.z) * p };
};
const K = Math.max(CARD.w / CROP.w, CARD.h / CROP.h);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const xform = (zm: Z) => {
  const s = zm.z;
  const tx = clamp(CARD.w / 2 - (zm.cx - CROP.x) * K * s, CARD.w - CARD.w * s, 0);
  const ty = clamp(CARD.h / 2 - (zm.cy - CROP.y) * K * s, CARD.h - CARD.h * s, 0);
  return { s, tx, ty };
};
const Screen: React.FC<{ zoom: Z }> = ({ zoom }) => {
  const { s, tx, ty } = xform(zoom);
  return (
    <div className="screen" style={{ left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: CARD.w, height: CARD.h, transformOrigin: '0 0', transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})` }}>
        <OffthreadVideo src={staticFile('modu-ai/screen.mp4')} style={{ position: 'absolute', left: -CROP.x * K, top: -CROP.y * K, width: 1920 * K, height: 1080 * K, maxWidth: 'none' }} />
      </div>
      <div className="screen-glint" />
    </div>
  );
};

// ---------- 녹화 위에 잠깐 뜨는 작은 카드 ---------------------------------------------------------
const HOLD = 8;
const firstAt = (w: W): Q => ('at' in w ? w.at : w.k === 'vs' ? w.a[2] : w.items[0][1]);
const lastAt = (w: W): Q => (w.k === 'list' || w.k === 'flow' ? w.items[w.items.length - 1][1] : w.k === 'vs' ? w.b[2] : firstAt(w));
const POS: Record<Pos, React.CSSProperties> = {
  rb: { left: 1470, bottom: 1080 - 912 },
  lb: { left: 30, bottom: 1080 - 912 },
  rt: { left: 1470, top: 205 },
  lt: { left: 30, top: 205 },
};
const ORIGIN: Record<Pos, string> = { rb: '100% 100%', lb: '0 100%', rt: '100% 0', lt: '0 0' };
const Float: React.FC<{ t: number; ws: W[]; pos: Pos; at: (q: Q) => number; e: number }> = ({ t, ws, pos, at, e }) => (
  <div className="fw" style={{ ...POS[pos], display: 'flex', flexDirection: 'column', gap: 12, transform: 'scale(1.22)', transformOrigin: ORIGIN[pos] }}>
    {ws.map((w, i) => {
      const end = Math.min(e - 0.1, at(lastAt(w)) + HOLD);
      const o = 1 - prog(t, end - 0.4, 0.4, E.p2in);
      if (t < at(firstAt(w)) - 0.1 || o <= 0) return null;
      return <div key={i} style={{ opacity: o }}><Widget t={t} w={w} at={at} /></div>;
    })}
  </div>
);

const ChapterWipe: React.FC<{ t: number; c: number; n: string; title: string; dir: 1 | -1 }> = ({ t, c, n, title, dir }) => {
  const a = c - 0.5;
  if (t < a || t > c + 1.3) return null;
  const inn = E.p2io(prog(t, a, 0.42));
  const out = E.p2io(prog(t, c + 0.85, 0.42));
  const x = dir * (-100 * (1 - inn) + 100 * out);
  const tx = prog(t, a + 0.2, 0.5, E.p3);
  return (
    <div className="cw" style={{ transform: `translateX(${x}%) skewX(${-12 * (1 - inn) + 12 * out}deg)` }}>
      <b style={{ opacity: tx, transform: `translateX(${-60 * (1 - tx)}px)` }}>{n}</b>
      <span style={{ opacity: tx, transform: `translateX(${60 * (1 - tx)}px)` }}>{title}</span>
    </div>
  );
};

const Captions: React.FC<{ t: number; cues: Cue[]; full: boolean }> = ({ t, cues, full }) => {
  const c = cues.find((q) => t >= q.s && t < q.e);
  return c ? <div className={`axcap${full ? '' : ' oncard'}`}><span>{c.text.trim()}</span></div> : null;
};

const OPEN = [
  (p: number) => `circle(${(p * 120).toFixed(2)}% at 50% 50%)`,
  (p: number) => `inset(0 ${(100 * (1 - p)).toFixed(2)}% 0 0)`,
  (p: number) => `inset(${(50 * (1 - p)).toFixed(2)}% 0 ${(50 * (1 - p)).toFixed(2)}% 0)`,
  (p: number) => `inset(0 0 0 ${(100 * (1 - p)).toFixed(2)}%)`,
];

export const ModuAi: React.FC<Props> = ({ cues, sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const byN = new Map(cues.map((c) => [c.n, c]));
  const A = (n: number, off = 0) => (byN.get(n)?.s ?? DUR) + off;
  const Q = (q: Q) => (typeof q === 'number' ? A(q) : A(q[0], q[1]));

  const beats = BEATS.map((b, i) => ({ ...b, i, s: i ? A(b.from) - 0.1 : 0, e: BEATS[i + 1] ? A(BEATS[i + 1].from) - 0.1 : DUR }));
  const cur = beats.find((b) => t >= b.s && t < b.e) ?? beats[0];
  const screenOn = cur.kind === 'screen';
  const zoom = zoomAt(t, ZOOMS.map(([q, off, cx, cy, z]) => ({ s: A(q, off), cx, cy, z })));

  const fulls = beats.filter((b) => b.kind === 'full');
  const screens = beats.filter((b) => b.kind === 'screen');

  const events: Sfx[] = [
    ...fulls.map((b) => ({ at: b.s, name: 'whoosh' as const, vol: 0.1 })),
    ...CHAPTERS.map(([q]) => ({ at: A(q) - 0.5, name: 'whoosh' as const, vol: 0.16 })),
    ...screens.flatMap((b) => (b.ws ?? []).filter((w) => w.k === 'card' || w.k === 'stamp').map((w) => ({ at: Q((w as { at: Q }).at), name: (w.k === 'stamp' ? 'hit' : 'pop') as 'hit' | 'pop', vol: w.k === 'stamp' ? 0.07 : 0.045 }))),
  ];

  return (
    <AbsoluteFill className="ax v2 pk pk2 md">
      {sfx && <SfxTrack events={events} />}
      <Stage t={t} />

      {/* 녹화 화면 (소리는 항상 여기서 나온다) */}
      <div style={{ opacity: screenOn ? 1 : 0 }}>
        <Screen zoom={zoom} />
      </div>

      <AbsoluteFill style={{ zIndex: 5 }}>
        {screens.filter((b) => (b.ws ?? []).length).map((b) => (
          <Scene key={`s${b.i}`} name={`float ${b.from}`} s={b.s} e={b.e} fadeIn={0.01}>
            <Float t={t} ws={b.ws ?? []} pos={b.pos ?? 'rb'} at={Q} e={b.e} />
          </Scene>
        ))}
      </AbsoluteFill>

      {/* 전체 모션 장면 */}
      <AbsoluteFill style={{ zIndex: 8 }}>
        {fulls.map((b, k) => {
          const F = b.Full!;
          const inn = prog(t, b.s, 0.55, E.p2);
          const prevFull = k > 0 && beats[b.i - 1]?.kind === 'full';
          return (
            <Scene key={`f${b.i}`} name={`full ${b.from}`} s={b.s} e={b.e} fadeIn={0.01}>
              <AbsoluteFill style={{ clipPath: inn < 1 && b.i > 0 ? OPEN[k % OPEN.length](inn) : undefined, zIndex: prevFull ? 2 : 1 }}>
                <Stage t={t} />
                <AbsoluteFill className="impactfull"><F A={A} Q={Q} /></AbsoluteFill>
                <Dust t={t} />
              </AbsoluteFill>
            </Scene>
          );
        })}
      </AbsoluteFill>

      <Captions t={t} cues={cues} full={!screenOn} />
      {CHAPTERS.map(([q, n, title], i) => <ChapterWipe key={n} t={t} c={A(q)} n={n} title={title} dir={i % 2 ? -1 : 1} />)}
      <AbsoluteFill style={{ zIndex: 20, background: '#000', opacity: (1 - prog(t, 0, 0.4)) + prog(t, DUR - 1.2, 1.2, E.p2in), pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};
