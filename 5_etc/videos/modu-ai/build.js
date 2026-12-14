// 모두의 AI 3가지 서비스 쉽게 알아보기 — 발표 PPT (필로소피 AI 교육 황금빛 브랜드, 피클·뮤즈 덱과 같은 디자인)
// node build.js <출력.pptx>
// 로고: logo/*.png — 공식 누리집 ai4all.go.kr 에서 받은 원본 (2026-12-14)
// 캡처: cap/shots/*.png — ai4all.go.kr 화면 (cap/shots.js, cap/prep.py)
// 내용 출처: 출시 행사 발표(ref/event.txt), 뉴스 영상, 이데일리·국민일보·조선비즈 기사, 연합뉴스 그래픽
const pptxgen = require('../muse-deck/cap/node_modules/pptxgenjs');
const path = require('path');
const fs = require('fs');

const OUT = process.argv[2] || 'modu.pptx';
const CHAR = path.join(__dirname, '..', 'pickle-ai', 'ppt', 'img', 'char.png');
const L = (n) => path.join(__dirname, 'logo', `${n}.png`);
const SHOT = (n) => path.join(__dirname, 'cap', 'shots', `${n}.png`);
const size = (f) => { const b = fs.readFileSync(f); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };

const C = {
  // 연보라 바탕 + 살짝 진한 보라 (gold* 이름은 예전 키 그대로, 값만 보라)
  bg: 'F7F4FE', bgTitle: '9A81D5', bgTitleDeep: '7C63C0', titleBar: '7C63C0',
  gold: 'E0D5F9', goldDark: '876ECB', goldDeep: '6E55B6', amber: 'AF99E4', brown: '54408C',
  cardBg: 'FFFFFF', cardBg2: 'F3EEFC', cardGold: 'F8F5FE', cardCream: 'F5F1FD',
  borderGold: 'D0C1F3', capBorder: 'D9CFF0',
  body: '271D3B', sub: '544870', muted: '857A9C', white: 'FFFFFF', pale: 'ECE5FC',
  green: '5E8C31', greenBg: 'EEF5E4', red: 'B23A2B', redBg: 'FBE9E7',
  teal: '2A9DC4', tealBg: 'E6F5F8',
};
const B = 'Paperlogy 7 Bold';
const M = 'Paperlogy 5 Medium';
const XB = 'Paperlogy 8 ExtraBold';
const shadow = () => ({ type: 'outer', blur: 6, offset: 2, angle: 135, color: '6E55B6', opacity: 0.15 });

// 세 서비스 (로고 = 공식 누리집 원본)
const SV = {
  skt: { name: '에이닷올', en: 'A.ll', co: 'SKT 컨소시엄', logo: L('svc-skt-color'), lock: L('lock-skt-color'),
    color: '4B5FC1', bg: 'EEF0FB', fg: 'FFFFFF', kind: '전화·문자로 부르는 실행형 AI', how: '☎ 1532-1000' },
  kt: { name: '이음큐브', en: '', co: 'KT 컨소시엄', logo: L('svc-kt-color'), lock: L('lock-kt-color'),
    color: 'E0402E', bg: 'FDEDEA', fg: 'FFFFFF', kind: '쓰던 서비스에서 부르는 연결형 AI', how: '지니TV · ☎100 · 다음' },
  kakao: { name: '톡톡박사', en: '', co: '카카오 컨소시엄', logo: L('svc-kakao-h'), lock: null,
    color: '3C1E1E', bg: 'FFF8CC', fg: 'FEE500', kind: '카카오톡 대화창의 생활 AI', how: '카카오톡에서 바로' },
};

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9'; // 10 x 5.625 in
pres.title = '모두의 AI 3가지 서비스 쉽게 알아보기';
pres.author = '필로소피 AI 교육';
const S = pres.shapes;
let PAGE = 0;

// ---------- 공통 부품 ----------
const card = (s, x, y, w, h, bg = C.cardBg, border = C.borderGold) =>
  s.addShape(S.RECTANGLE, { x, y, w, h, fill: { color: bg }, line: { color: border, width: 1.2 }, shadow: shadow() });
const rcard = (s, x, y, w, h, bg = C.cardBg, border = C.borderGold) =>
  s.addShape(S.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: bg }, line: { color: border, width: 1.2 }, shadow: shadow() });
const bar = (s, x, y, w, h, color) => s.addShape(S.RECTANGLE, { x, y, w, h, fill: { color }, line: { color, width: 0 } });
const text = (s, t, o) => s.addText(t, { fontFace: M, color: C.body, fontSize: 13, margin: 0, valign: 'top', ...o });
const badge = (s, n, x, y, d, color, fg = C.white, sz) =>
  s.addText(String(n), { shape: S.OVAL, x, y, w: d, h: d, fill: { color }, line: { color, width: 0 }, fontFace: B, fontSize: sz || d * 26, color: fg, align: 'center', valign: 'middle', margin: 0 });
const pill = (s, t, x, y, w, h, color, fg = C.white, sz = 11) =>
  s.addText(t, { shape: S.ROUNDED_RECTANGLE, rectRadius: h / 2, x, y, w, h, fill: { color }, line: { color, width: 0 }, fontFace: B, fontSize: sz, color: fg, align: 'center', valign: 'middle', margin: 0 });
const arrowR = (s, x, y, w = 0.35, color = C.goldDark) =>
  s.addShape(S.RIGHT_ARROW, { x, y, w, h: 0.3, fill: { color }, line: { color, width: 0 } });
const notes = (s, say) => s.addNotes(`🎤 말할 내용\n${say}`);
const keyline = (s, t, y = 4.92, color = C.goldDeep, fg = C.white) =>
  text(s, t, { shape: S.RECTANGLE, x: 0.5, y, w: 9.0, h: 0.42, fill: { color }, fontSize: 13, fontFace: B, color: fg, align: 'center', valign: 'middle' });
// 상자 안에 비율 유지하며 가운데 배치
function img(s, f, x, y, w, h, o = {}) {
  const [iw, ih] = size(f);
  const r = Math.min(w / iw, h / ih);
  const W = iw * r, H = ih * r;
  const X = o.left ? x : x + (w - W) / 2;
  s.addImage({ path: f, x: X, y: y + (h - H) / 2, w: W, h: H });
  return { x: X, y: y + (h - H) / 2, w: W, h: H };
}
// 흰 로고 칩 (제목 막대 오른쪽)
function logoTag(s, k) {
  s.addShape(S.ROUNDED_RECTANGLE, { x: 7.85, y: 0.16, w: 1.85, h: 0.63, rectRadius: 0.1, fill: { color: C.white }, line: { color: C.gold, width: 1 } });
  img(s, SV[k].logo, 7.98, 0.22, 1.59, 0.51);
}
// 캡처 틀
function shot(s, f, x, y, w, h) {
  const r = img(s, f, x, y, w, h);
  s.addShape(S.RECTANGLE, { x: r.x, y: r.y, w: r.w, h: r.h, fill: { type: 'none' }, line: { color: C.capBorder, width: 1 } });
  return r;
}
const srcNote = (s, t) => text(s, t, { x: 0.5, y: 5.37, w: 9.0, h: 0.22, fontSize: 8.5, color: C.muted, align: 'right' });

function content(title, k) {
  const s = pres.addSlide();
  PAGE++;
  s.background = { color: C.bg };
  bar(s, 0, 0, 10, 0.95, C.titleBar);
  bar(s, 0, 0.95, 10, 0.05, k ? SV[k].color === '3C1E1E' ? 'FEE500' : SV[k].color : C.gold);
  text(s, title, { x: 0.45, y: 0, w: k ? 7.25 : 8.4, h: 0.95, fontSize: 22, fontFace: B, color: C.white, valign: 'middle', fit: 'shrink' });
  if (k) logoTag(s, k);
  else text(s, String(PAGE), { x: 8.9, y: 0, w: 0.7, h: 0.95, fontSize: 14, fontFace: B, color: C.gold, align: 'right', valign: 'middle' });
  return s;
}

function darkPanel(s, name = '필로소피AI') {
  s.background = { color: C.bgTitle };
  bar(s, 6.8, 0, 3.2, 5.625, C.bgTitleDeep);
  s.addShape(S.RECTANGLE, { x: 6.75, y: 0, w: 0.08, h: 5.625, fill: { color: C.gold, transparency: 30 }, line: { color: C.gold, width: 0 } });
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++)
    s.addShape(S.OVAL, { x: 7.1 + c * 0.75, y: 0.45 + r * 0.88, w: 0.1, h: 0.1, fill: { color: C.gold, transparency: 45 }, line: { color: C.gold, width: 0 } });
  s.addImage({ path: CHAR, x: 7.45, y: 0.6, w: 2.3, h: 2.3, rounding: true });
  text(s, name, { x: 6.9, y: 3.3, w: 3.0, h: 0.38, fontSize: 13, fontFace: B, color: C.gold, align: 'center' });
}

function divider(no, title, sub, say) {
  const s = pres.addSlide();
  PAGE++;
  darkPanel(s);
  pill(s, `PART ${no}`, 0.55, 1.35, 1.5, 0.46, C.gold, C.goldDeep, 15);
  text(s, title, { x: 0.55, y: 2.0, w: 6.0, h: 1.3, fontSize: 34, fontFace: XB, color: C.white, valign: 'middle' });
  text(s, sub, { x: 0.55, y: 3.35, w: 6.0, h: 0.8, fontSize: 16, color: C.pale });
  notes(s, say);
  return s;
}

// 서비스 PART 표지: 왼쪽 글, 오른쪽 큰 로고 카드
function svcDivider(no, k, title, sub, say) {
  const v = SV[k];
  const s = pres.addSlide();
  PAGE++;
  s.background = { color: C.bgTitle };
  bar(s, 0, 5.2, 10, 0.425, C.bgTitleDeep);
  pill(s, `PART ${no}`, 0.55, 1.0, 1.5, 0.46, C.gold, C.goldDeep, 15);
  text(s, v.co, { x: 0.55, y: 1.62, w: 4.6, h: 0.4, fontSize: 16, fontFace: B, color: C.pale });
  text(s, title, { x: 0.55, y: 2.05, w: 4.8, h: 1.3, fontSize: 32, fontFace: XB, color: C.white, valign: 'middle' });
  text(s, sub, { x: 0.55, y: 3.4, w: 4.8, h: 0.9, fontSize: 15, color: C.pale });
  s.addShape(S.ROUNDED_RECTANGLE, { x: 5.55, y: 0.95, w: 3.95, h: 3.6, rectRadius: 0.2, fill: { color: C.white }, line: { color: C.gold, width: 3 }, shadow: shadow() });
  img(s, v.logo, 5.95, 1.35, 3.15, 1.7);
  bar(s, 6.2, 3.3, 2.65, 0.03, C.gold);
  text(s, v.kind, { x: 5.7, y: 3.45, w: 3.65, h: 0.4, fontSize: 13, fontFace: B, color: C.body, align: 'center' });
  pill(s, v.how, 6.15, 3.92, 2.75, 0.4, v.color, v.fg, 13);
  text(s, '로고 출처: 모두의 AI 공식 누리집 ai4all.go.kr', { x: 0.55, y: 5.2, w: 9, h: 0.425, fontSize: 10, color: C.pale, valign: 'middle' });
  notes(s, say);
  return s;
}

// 공식 누리집 서비스 화면 캡처 슬라이드
function svcShot(k, title, take, say) {
  const s = content(title, k);
  shot(s, SHOT(`svc_${k}`), 0.5, 1.15, 9.0, 3.65);
  keyline(s, take);
  srcNote(s, '화면: 모두의 AI 공식 누리집 ai4all.go.kr (2026.12.14 캡처) — 휴대전화 화면은 누리집이 단 \'이해를 돕기 위한 예시\'');
  notes(s, say);
}

// 아이콘 동그라미 + 제목 + 설명 한 줄짜리 행
function row(s, x, y, w, ico, head, body, color, bg = C.cardBg) {
  card(s, x, y, w, 0.68, bg, color);
  badge(s, ico, x + 0.12, y + 0.12, 0.44, color, C.white, 15);
  text(s, head, { x: x + 0.7, y: y + 0.07, w: w - 0.8, h: 0.3, fontSize: 13.5, fontFace: B, color: C.body });
  text(s, body, { x: x + 0.7, y: y + 0.37, w: w - 0.8, h: 0.28, fontSize: 11, color: C.sub });
}

// =====================================================================
// 1. 표지
{
  const s = pres.addSlide();
  PAGE++;
  darkPanel(s);
  img(s, L('logo-white'), 0.55, 0.85, 3.6, 0.9, { left: true });
  text(s, '3가지 서비스 쉽게 알아보기', { x: 0.55, y: 1.95, w: 6.1, h: 0.75, fontSize: 32, fontFace: XB, color: C.white });
  text(s, '에이닷올 · 이음큐브 · 톡톡박사 — 무엇이 다르고, 어떻게 부르나요?', { x: 0.55, y: 2.75, w: 6.1, h: 0.5, fontSize: 15, color: C.pale });
  // 세 로고 흰 칩
  const ks = ['skt', 'kt', 'kakao'];
  ks.forEach((k, i) => {
    s.addShape(S.ROUNDED_RECTANGLE, { x: 0.55 + i * 2.0, y: 3.55, w: 1.85, h: 0.75, rectRadius: 0.1, fill: { color: C.white }, line: { color: C.gold, width: 1.5 } });
    img(s, SV[k].logo, 0.67 + i * 2.0, 3.63, 1.61, 0.59);
  });
  text(s, '2026년 12월 15일 오전 10시 출시 · 무료', { x: 0.55, y: 4.6, w: 6.1, h: 0.4, fontSize: 14, fontFace: B, color: C.gold });
  notes(s, '안녕하세요, 필로소피AI입니다. 오늘은 정부가 내놓은 무료 AI, "모두의 AI"를 아주 쉽게 정리해 보겠습니다. 모두의 AI 안에는 세 가지 서비스가 있습니다. SKT의 에이닷올, KT의 이음큐브, 카카오의 톡톡박사입니다. 셋 다 무료이고, 12월 15일 오전 10시부터 쓸 수 있습니다. 오늘 끝까지 들으시면 "나는, 우리 부모님은 어떤 걸 쓰면 되겠다"가 바로 정리되실 겁니다.');
}

// 2. 순서
{
  const s = content('오늘 이야기 순서');
  const items = [
    ['모두의 AI가 뭔가요?', '정부 + 3개 회사가 만든 무료 국산 AI'],
    ['에이닷올 (SKT)', '전화·문자 한 통으로 일을 맡기는 AI'],
    ['이음큐브 (KT)', 'TV·100번·다음 포털에서 부르는 AI'],
    ['톡톡박사 (카카오)', '카카오톡 대화창에서 만나는 AI'],
    ['한눈에 비교', '나에게 맞는 서비스 고르기'],
    ['처음 쓰는 분을 위한 안내', '자주 묻는 질문 · 질문 잘하는 법 · 주의할 점'],
  ];
  const logos = [null, 'skt', 'kt', 'kakao', null, null];
  items.forEach(([h, b], i) => {
    const y = 1.15 + i * 0.68;
    card(s, 0.6, y, 8.8, 0.58);
    badge(s, i + 1, 0.75, y + 0.08, 0.42, C.goldDark, C.white, 15);
    text(s, h, { x: 1.4, y: y + 0.04, w: 4.6, h: 0.3, fontSize: 15, fontFace: B });
    text(s, b, { x: 1.4, y: y + 0.33, w: 5.5, h: 0.23, fontSize: 11, color: C.sub });
    if (logos[i]) img(s, SV[logos[i]].logo, 7.4, y + 0.07, 1.8, 0.44);
    else if (i === 0) img(s, L('logo-color'), 7.4, y + 0.07, 1.8, 0.44);
  });
  notes(s, '순서는 여섯 부분입니다. 먼저 모두의 AI가 무엇인지 짧게 보고, 세 서비스를 하나씩 살펴봅니다. 서비스마다 "어떻게 부르는지", "무엇을 해 주는지", "누구에게 좋은지"를 보시면 됩니다. 그다음 세 개를 한 장에 비교하고, 마지막으로 AI가 처음인 분들을 위해 자주 묻는 질문, 질문 잘하는 법, 주의할 점을 정리하겠습니다.');
}

// ---------------- PART 1 ----------------
divider(1, '모두의 AI가\n뭔가요?', '정부와 SKT·KT·카카오가 함께 만든\n전 국민 무료 AI 서비스',
  '첫 번째, 모두의 AI가 무엇인지부터 보겠습니다.');

// 한 줄 정의
{
  const s = content('모두의 AI = 전 국민이 무료로 쓰는 우리 AI');
  rcard(s, 0.6, 1.2, 4.3, 3.55, C.white, C.teal);
  img(s, L('logo-color'), 0.9, 1.45, 3.7, 0.9);
  text(s, '"AI는 가까이, 기회는 모두에게"', { x: 0.8, y: 2.5, w: 3.9, h: 0.4, fontSize: 15, fontFace: B, color: C.teal, align: 'center' });
  text(s, '애칭은 "모두아이"\n— 아이처럼 국민이 함께 키우자는 뜻', { x: 0.8, y: 3.0, w: 3.9, h: 0.7, fontSize: 12.5, color: C.sub, align: 'center' });
  img(s, L('logo-msit'), 1.0, 3.95, 1.6, 0.4);
  img(s, L('logo-nipa'), 2.8, 3.95, 1.8, 0.4);
  const facts = [
    ['₩', '무료', '돈 내지 않고 누구나 이용'],
    ['3', '서비스 3개', 'SKT·KT·카카오가 각자 하나씩'],
    ['☎', '익숙한 곳에서', '전화·문자·카톡·TV·포털·앱'],
    ['📅', '12월 15일 오전 10시', '세 서비스 동시에 시작'],
  ];
  facts.forEach(([i, h, b], n) => row(s, 5.15, 1.2 + n * 0.9, 4.25, i, h, b, C.goldDark));
  keyline(s, '정부(과학기술정보통신부)가 주관하고, 세 회사 컨소시엄이 서비스를 만든다');
  notes(s, '모두의 AI는 과학기술정보통신부가 주관하고, SKT·KT·카카오 세 회사가 각각 서비스를 하나씩 만든 전 국민 무료 AI입니다. 구호는 "AI는 가까이, 기회는 모두에게". 애칭은 "모두아이"인데, 부총리가 "소중한 아이처럼 국민이 함께 키워 달라"고 했습니다. 핵심은 네 가지입니다. 무료, 서비스가 세 개, 전화·문자·카톡·TV처럼 이미 익숙한 곳에서 쓸 수 있다는 점, 그리고 12월 15일 오전 10시에 동시에 시작한다는 점입니다.');
}

// 모두의 AI 안에 든 3가지 (챗봇 / 공공 에이전트 / 특화)
{
  const s = content('모두의 AI 안에는 3가지 기능이 들어 있어요');
  const P = [
    ['💬', '범용 AI 챗봇', '묻고 답하는 AI', '"연말정산 서류 뭐 챙겨?"\n"이 고지서 무슨 뜻이야?"', '무료'],
    ['🏛', '공공 AI 에이전트', '행정 서비스를 대신 도와주는 AI', '혜택 찾기 · 증명서 발급\nKTX 예매 · 국민연금 조회', '무료'],
    ['⭐', '특화 서비스', '회사마다 다른 전문 기능', '전화 대신 걸기 · 부동산\n선물하기 · 학습 도우미', '일부 유료 가능'],
  ];
  P.forEach(([i, h, sub, ex, fee], n) => {
    const x = 0.5 + n * 3.05;
    rcard(s, x, 1.2, 2.9, 3.55, C.white, C.borderGold);
    badge(s, i, x + 1.05, 1.35, 0.8, C.goldDark, C.white, 26);
    text(s, h, { x, y: 2.25, w: 2.9, h: 0.4, fontSize: 18, fontFace: B, align: 'center' });
    text(s, sub, { x, y: 2.68, w: 2.9, h: 0.3, fontSize: 11.5, color: C.sub, align: 'center' });
    s.addShape(S.RECTANGLE, { x: x + 0.2, y: 3.08, w: 2.5, h: 0.95, fill: { color: C.cardBg2 }, line: { color: C.cardBg2, width: 0 } });
    text(s, ex, { x: x + 0.25, y: 3.08, w: 2.4, h: 0.95, fontSize: 11.5, fontFace: B, align: 'center', valign: 'middle' });
    pill(s, fee, x + 0.7, 4.18, 1.5, 0.38, fee === '무료' ? C.green : C.goldDark, C.white, 12);
  });
  keyline(s, '"챗봇"은 대답만, "에이전트"는 신청·예약 같은 일까지 대신 해 주는 AI');
  srcNote(s, '출처: 공식 누리집 비전, 과기정통부 사업설명회(디지털데일리 2026.7.21)');
  notes(s, '모두의 AI 안에는 세 가지 기능이 들어 있습니다. 첫째, 범용 AI 챗봇. 우리가 아는 "묻고 답하는 AI"예요. "연말정산 서류 뭐 챙겨?", "이 고지서 무슨 뜻이야?" 같은 질문에 답합니다. 둘째, 공공 AI 에이전트. 에이전트는 "대리인"이라는 뜻인데, 대답만 하는 게 아니라 정부 혜택을 찾아 신청하고, 증명서를 떼고, 기차표를 예매하는 것처럼 일을 대신 해 줍니다. 이 두 가지 기본 기능은 정부 지원으로 무료입니다. 셋째, 회사마다 다른 특화 서비스입니다. 전화 대신 걸기, 부동산, 선물하기 같은 것들인데, 이 부분은 정부 방침상 나중에 일부 유료가 될 수도 있습니다.');
}

// 왜 만들었나
{
  const s = content('왜 만들었을까요?');
  card(s, 0.6, 1.2, 4.3, 3.5, C.white);
  text(s, '아직 생성형 AI를 거의 안 써 본 국민', { x: 0.8, y: 1.35, w: 3.9, h: 0.35, fontSize: 13.5, fontFace: B, color: C.sub, align: 'center' });
  text(s, '55%', { x: 0.8, y: 1.75, w: 3.9, h: 1.1, fontSize: 66, fontFace: XB, color: C.goldDark, align: 'center', valign: 'middle' });
  text(s, '약 2,800만 명', { x: 0.8, y: 2.9, w: 3.9, h: 0.45, fontSize: 20, fontFace: B, align: 'center' });
  text(s, '앱 깔기·가입·영어 메뉴가 높은 문턱\n→ "AI 사각지대"', { x: 0.8, y: 3.5, w: 3.9, h: 0.7, fontSize: 12.5, color: C.sub, align: 'center' });
  text(s, '출처: 출시 행사 KT 발표', { x: 0.8, y: 4.35, w: 3.9, h: 0.25, fontSize: 9, color: C.muted, align: 'center' });
  card(s, 5.1, 1.2, 4.3, 3.5, C.white);
  text(s, '올해 3분기까지 국민이 생성형 AI에 낸 돈', { x: 5.3, y: 1.35, w: 3.9, h: 0.35, fontSize: 13.5, fontFace: B, color: C.sub, align: 'center' });
  text(s, '1.3조 원+', { x: 5.3, y: 1.75, w: 3.9, h: 1.1, fontSize: 50, fontFace: XB, color: C.red, align: 'center', valign: 'middle' });
  text(s, '대부분 해외 AI 구독료', { x: 5.3, y: 2.9, w: 3.9, h: 0.45, fontSize: 20, fontFace: B, align: 'center' });
  text(s, '→ 우리 말·제도를 잘 아는\n국산 AI를 무료로', { x: 5.3, y: 3.5, w: 3.9, h: 0.7, fontSize: 12.5, color: C.sub, align: 'center' });
  text(s, '출처: 뉴스 보도', { x: 5.3, y: 4.35, w: 3.9, h: 0.25, fontSize: 9, color: C.muted, align: 'center' });
  keyline(s, '목표: 스마트폰이 서툰 분도, 돈을 안 내도 — 누구나 AI 도움을 받게 하기');
  notes(s, '왜 만들었을까요? 출시 행사에서 KT가 보여 준 숫자가 있습니다. 국민의 55%, 약 2,800만 명이 생성형 AI를 거의 써 보지 않았다고 합니다. 앱을 깔고, 가입하고, 메뉴를 익히는 게 문턱이기 때문이죠. 한편 올해 3분기까지 우리 국민이 생성형 AI에 낸 돈은 1조 3천억 원이 넘는다는 보도도 있었습니다. 그래서 정부의 목표는 이렇습니다. 스마트폰이 서툰 분도, 돈을 내지 않아도, 우리 말과 제도를 잘 아는 국산 AI의 도움을 받게 하자는 것입니다.');
}

// 나이별 AI 이용률
{
  const s = content('나이가 많을수록 AI를 못 쓰고 있어요');
  s.addChart(pres.charts.BAR, [{ name: 'AI 이용률(%)', labels: ['20대', '60대', '70세 이상'], values: [75.3, 14.3, 4.9] }], {
    x: 0.5, y: 1.15, w: 5.4, h: 3.6, barDir: 'col', chartColors: [C.goldDark], showValue: true, dataLabelPosition: 'outEnd',
    dataLabelFormatCode: '0.0"%"', dataLabelFontSize: 16, dataLabelFontFace: B, dataLabelColor: C.body,
    catAxisLabelFontSize: 14, catAxisLabelFontFace: B, catAxisLabelColor: C.body, valAxisHidden: true,
    valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, valAxisMaxVal: 90, barGapWidthPct: 60,
    showTitle: true, title: '연령별 AI 이용률', titleFontSize: 14, titleFontFace: B, titleColor: C.sub, showLegend: false,
  });
  card(s, 6.15, 1.2, 3.25, 3.55, C.white);
  text(s, '20대와 70세 이상', { x: 6.3, y: 1.4, w: 2.95, h: 0.35, fontSize: 14, fontFace: B, color: C.sub, align: 'center' });
  text(s, '15배', { x: 6.3, y: 1.8, w: 2.95, h: 0.95, fontSize: 54, fontFace: XB, color: C.goldDark, align: 'center', valign: 'middle' });
  text(s, '차이', { x: 6.3, y: 2.75, w: 2.95, h: 0.35, fontSize: 16, fontFace: B, align: 'center' });
  text(s, '그래서 모두의 AI는\n앱 대신 전화·카톡·TV를\n입구로 골랐어요', { x: 6.3, y: 3.25, w: 2.95, h: 1.1, fontSize: 13, color: C.sub, align: 'center' });
  keyline(s, '"AI를 쓰는 사람과 못 쓰는 사람의 차이"가 새로운 격차가 되지 않게');
  srcNote(s, '출처: 과기정통부 「2025 인터넷이용실태조사」(동아일보 2026.12.14 보도)');
  notes(s, '이 그래프가 모두의 AI가 왜 필요한지를 가장 잘 보여 줍니다. 과기정통부 조사에 따르면 20대의 AI 이용률은 75.3%인데, 60대는 14.3%, 70세 이상은 4.9%에 그칩니다. 20대와 70세 이상이 약 15배 차이예요. 그래서 모두의 AI는 새 앱을 깔게 하는 대신, 어르신들도 이미 쓰시는 전화, 카카오톡, TV를 입구로 골랐습니다. 정부는 AI를 쓰는 사람과 못 쓰는 사람의 차이가 새로운 사회·경제적 격차가 되지 않게 하겠다는 것을 사업 이유로 들었습니다.');
}

// 만들어진 과정
{
  const s = content('어떻게 만들어졌나: 6개월 만의 출시');
  const T = [['2026.7', '기업 공모\n사업설명회'], ['8월', '3개 컨소시엄\n선정'], ['9월', '베타(시험)\n서비스'], ['12.14', '출시 행사\n첫 공개'], ['12.15', '정식 출시\n오전 10시'], ['~2030', '사업 기간\n(정부 지원)']];
  bar(s, 0.85, 1.95, 8.3, 0.06, C.borderGold);
  T.forEach(([m, b], n) => {
    const x = 0.55 + n * 1.5, hot = n === 4;
    pill(s, m, x + 0.08, 1.25, 1.24, 0.4, hot ? C.goldDeep : C.goldDark, C.white, 13);
    badge(s, '', x + 0.53, 1.8, 0.34, hot ? C.goldDeep : C.gold, C.white);
    card(s, x, 2.35, 1.4, 1.1, hot ? C.cardBg2 : C.white, hot ? C.goldDeep : C.borderGold);
    text(s, b, { x, y: 2.35, w: 1.4, h: 1.1, fontSize: 12.5, fontFace: B, align: 'center', valign: 'middle' });
  });
  const F = [['🇰🇷', '국산 AI 모델 50% 이상', '+ 다른 회사 국산 모델 30% 이상 섞어 쓰기'], ['🖥', '정부가 GPU 지원', '올해 B200 512장, 2027년부터 이용 비용 예산 지원']];
  F.forEach(([i, h, b], n) => row(s, 0.5 + n * 4.55, 3.7, 4.45, i, h, b, C.goldDark));
  keyline(s, '정부: "해외 유료 AI의 90% 이상 성능" — 측정 기준은 공개되지 않음');
  srcNote(s, '출처: 디지털데일리 2026.7.21·7.16, 조선비즈 2026.12.14');
  notes(s, '모두의 AI는 아주 빠르게 만들어졌습니다. 올해 7월 기업을 공모하고, 8월에 SKT·KT·카카오 세 컨소시엄을 뽑고, 9월에 시험 서비스를 거쳐, 12월 14일 공개 행사, 15일 정식 출시입니다. 사업 기간은 2030년까지예요. 조건도 있었습니다. 국산 AI 모델을 50% 이상 쓰고, 다른 회사의 국산 모델도 30% 이상 섞어 써야 합니다. 한 회사 모델만 쓰지 말고 국내 AI 생태계를 함께 키우라는 뜻이죠. 정부는 GPU라는 AI 계산 장비를 지원하고, 2027년부터는 국민 이용 비용을 예산으로 지원합니다. 성능에 대해 정부는 "해외 유료 AI의 90% 이상"이라고 했지만, 어떤 기준으로 잰 수치인지는 공개되지 않았고, 3사는 "챗GPT 무료판 대비 90%"라고 말해 온도 차가 있었습니다.');
}

// 공식 누리집
{
  const s = content('공식 누리집: ai4all.go.kr');
  shot(s, SHOT('home_hero'), 0.5, 1.15, 5.6, 3.65);
  card(s, 6.35, 1.15, 3.15, 3.65, C.white);
  text(s, '여기서 볼 수 있어요', { x: 6.55, y: 1.3, w: 2.8, h: 0.35, fontSize: 14, fontFace: B, color: C.goldDark });
  const li = ['세 서비스 소개와 이용 방법', '홍보 영상', '국민체험단 참여 신청', '응원하기 · 공지사항', '공식 로고(CI) 내려받기'];
  text(s, li.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < li.length - 1 } })),
    { x: 6.55, y: 1.75, w: 2.8, h: 2.2, fontSize: 12.5, paraSpaceAfter: 6 });
  pill(s, 'ai4all.go.kr', 6.6, 4.15, 2.65, 0.45, C.teal, C.white, 15);
  keyline(s, '헷갈리면 공식 누리집부터 — 오늘 쓴 로고도 모두 여기서 받은 원본입니다');
  srcNote(s, '화면: ai4all.go.kr 첫 화면 (2026.12.14 캡처)');
  notes(s, '공식 누리집 주소는 ai4all.go.kr입니다. 영어로 "AI for all", 모두를 위한 AI라는 뜻이죠. 여기서 세 서비스 소개, 이용 방법, 홍보 영상, 국민체험단 신청을 볼 수 있습니다. 오늘 슬라이드에 넣은 로고도 전부 이 누리집에서 받은 공식 원본입니다. 이름이 비슷한 가짜 앱이나 사이트가 나올 수 있으니, 헷갈리면 이 주소부터 확인하세요.');
}

// 세 서비스 한눈에
{
  const s = content('세 서비스, 이렇게 다릅니다');
  const ks = ['skt', 'kt', 'kakao'];
  const one = {
    skt: ['전화 한 통, 문자 한 줄로', '1532-1000에 전화·문자', '예약 전화를 대신 걸어 줌'],
    kt: ['쓰던 서비스 그대로', '지니TV·100번·다음 포털·앱', '집·교육·혜택 등 생활 전문가 연결'],
    kakao: ['늘 쓰던 카카오톡에서', '카톡 친구·채팅·더보기 탭', '대화 안에서 예매·결제까지'],
  };
  ks.forEach((k, i) => {
    const v = SV[k], x = 0.5 + i * 3.05;
    rcard(s, x, 1.2, 2.9, 3.6, C.white, v.color === '3C1E1E' ? 'E6C800' : v.color);
    text(s, v.co, { x, y: 1.3, w: 2.9, h: 0.28, fontSize: 10.5, fontFace: B, color: C.muted, align: 'center' });
    img(s, v.logo, x + 0.35, 1.6, 2.2, 0.75);
    text(s, one[k][0], { x: x + 0.1, y: 2.5, w: 2.7, h: 0.38, fontSize: 15, fontFace: B, align: 'center' });
    text(s, v.kind, { x: x + 0.1, y: 2.9, w: 2.7, h: 0.3, fontSize: 11, color: C.sub, align: 'center' });
    pill(s, '부르는 곳', x + 0.95, 3.3, 1.0, 0.28, v.color, v.fg, 10);
    text(s, one[k][1], { x: x + 0.1, y: 3.62, w: 2.7, h: 0.3, fontSize: 12, fontFace: B, align: 'center' });
    pill(s, '대표 기능', x + 0.95, 4.0, 1.0, 0.28, v.color, v.fg, 10);
    text(s, one[k][2], { x: x + 0.1, y: 4.32, w: 2.7, h: 0.3, fontSize: 12, fontFace: B, align: 'center' });
  });
  keyline(s, '셋 다 무료 · 국산 AI 모델 · 공공서비스(혜택 안내 등) 연결 — 차이는 "어디서 부르느냐"');
  notes(s, '세 서비스를 한 장에 놓으면 이렇습니다. SKT 에이닷올은 "전화 한 통, 문자 한 줄로". 1532-1000에 전화나 문자를 하면 되고, 식당 예약 같은 전화를 대신 걸어 주는 게 대표 기능입니다. KT 이음큐브는 "쓰던 서비스 그대로". 지니TV, 100번 전화, 다음 포털에서 부르고, 집 구하기·아이 공부·정부 혜택 같은 생활 분야 전문가를 연결해 줍니다. 카카오 톡톡박사는 "늘 쓰던 카카오톡에서". 카톡 대화창에서 묻고, 기차표 예매와 결제까지 대화 안에서 끝냅니다. 셋 다 무료이고 국산 AI를 쓰며 공공서비스와 연결됩니다. 가장 큰 차이는 "어디서 부르느냐"입니다.');
}

// 공식 누리집 카드 캡처
{
  const s = content('공식 누리집의 세 서비스 소개');
  shot(s, SHOT('svc_cards'), 0.5, 1.2, 9.0, 3.4);
  keyline(s, '실행형(SKT) · 연결형(KT) · 생활 AI(카카오) — 누리집이 직접 붙인 별명');
  srcNote(s, '화면: ai4all.go.kr › 서비스 › 한눈에 보기 (2026.12.14 캡처)');
  notes(s, '공식 누리집의 "한눈에 보기" 화면입니다. 누리집이 직접 세 서비스에 별명을 붙였는데요, 에이닷올은 "전화·문자로 부르는 실행형 AI", 톡톡박사는 "카카오톡 대화창에서 만나는 생활 AI", 이음큐브는 "쓰던 서비스에서 바로 부르는 연결형 AI"입니다. 이 세 단어, 실행형·연결형·생활 AI만 기억하셔도 절반은 이해하신 겁니다.');
}

// ---------------- PART 2 SKT ----------------
svcDivider(2, 'skt', '에이닷올', '앱 설치 없이,\n전화와 문자로 부르는 실행형 AI',
  '두 번째, SKT의 에이닷올입니다. 영어로는 A 점 l l, "에이닷"에 "올"을 붙인 이름입니다. 원래 있던 SKT의 AI 비서 에이닷을 모두의 AI용으로 바꾼 서비스예요. 한마디로 "전화 한 통으로 일을 맡기는 AI"입니다.');

// 부르는 법
{
  const s = content('에이닷올 부르는 법: 번호 하나만 기억', 'skt');
  rcard(s, 0.6, 1.2, 4.6, 3.55, SV.skt.bg, SV.skt.color);
  text(s, 'AI에게도 전화번호가 있어요', { x: 0.8, y: 1.35, w: 4.2, h: 0.35, fontSize: 14, fontFace: B, color: SV.skt.color, align: 'center' });
  text(s, '1532-1000', { x: 0.8, y: 1.8, w: 4.2, h: 1.0, fontSize: 50, fontFace: XB, color: SV.skt.color, align: 'center', valign: 'middle' });
  const li = ['☎ 전화: 통신사 상관없이 누구나', '✉ 문자: SKT 고객 + RCS(채팅+) 되는 휴대폰', '앱 설치 · 회원가입 · 로그인 필요 없음'];
  li.forEach((t, i) => text(s, t, { x: 0.95, y: 2.95 + i * 0.42, w: 4.0, h: 0.36, fontSize: 13, fontFace: i === 2 ? B : M, color: C.body }));
  text(s, '이용 방법 3단계 (공식 누리집)', { x: 5.5, y: 1.2, w: 3.9, h: 0.35, fontSize: 14, fontFace: B, color: C.goldDark });
  const st = [['전용 번호로 전화·문자', '"KTX 시간표 알려 줘"'], ['필요한 일 요청', '"식당에 4명 예약해 줘"'], ['AI가 처리 후 결과 안내', '통화·문자로 알려 줌']];
  st.forEach(([h, b], i) => {
    const y = 1.65 + i * 1.0;
    card(s, 5.5, y, 3.9, 0.82);
    badge(s, i + 1, 5.65, y + 0.17, 0.48, SV.skt.color, C.white, 16);
    text(s, h, { x: 6.3, y: y + 0.1, w: 3.0, h: 0.32, fontSize: 14, fontFace: B });
    text(s, b, { x: 6.3, y: y + 0.45, w: 3.0, h: 0.3, fontSize: 11.5, color: C.sub });
  });
  keyline(s, '앱·웹으로도 쓸 수 있고, 앱에서는 KTX 예매·결제, "전화 대신 걸기"까지');
  notes(s, '에이닷올은 번호 하나만 기억하면 됩니다. 1532에 1000. SKT 발표자가 "사람마다 전화번호가 있듯이 에이닷올에도 전화번호가 있다"고 했어요. 전화는 통신사 상관없이 누구나 걸 수 있습니다. 문자는 SKT 고객, 그리고 다른 통신사라도 RCS, 흔히 "채팅플러스"가 되는 휴대폰이면 됩니다. 앱도, 가입도, 로그인도 필요 없습니다. 방법은 세 단계예요. 번호로 전화하거나 문자를 보내고, 할 일을 말하면, AI가 처리하고 결과를 알려 줍니다. 앱과 웹도 있는데, 앱에서는 기차표 예매·결제와 뒤에서 볼 "전화 대신 걸기"까지 됩니다.');
}

// 전화 대신 걸기
{
  const s = content('대표 기능 ① 전화 대신 걸기', 'skt');
  text(s, '예) "단골 식당에 전화해서 토요일 저녁 6시, 4명 예약해 줘"', { x: 0.6, y: 1.15, w: 8.8, h: 0.4, fontSize: 14, fontFace: B, color: SV.skt.color, align: 'center' });
  const st = [['📱', '앱에서 부탁', '누구에게, 무슨 용건인지'], ['✔', '내가 승인', 'AI가 용건을 정리해\n보여 주면 확인'], ['☎', 'AI가 통화', '내 휴대폰 번호로\n상대에게 전화'], ['📝', '결과 정리', '예약 여부·답변을\n알려 줌']];
  st.forEach(([i, h, b], n) => {
    const x = 0.6 + n * 2.25;
    card(s, x, 1.7, 1.95, 1.95, C.white, SV.skt.color);
    badge(s, i, x + 0.7, 1.82, 0.55, SV.skt.color, C.white, 18);
    text(s, h, { x, y: 2.47, w: 1.95, h: 0.35, fontSize: 14.5, fontFace: B, align: 'center' });
    text(s, b, { x: x + 0.1, y: 2.85, w: 1.75, h: 0.7, fontSize: 11, color: C.sub, align: 'center' });
    if (n < 3) arrowR(s, x + 1.97, 2.5, 0.26, SV.skt.color);
  });
  card(s, 0.6, 3.85, 4.3, 0.92, C.greenBg, C.green);
  text(s, '좋은 점', { x: 0.75, y: 3.92, w: 4, h: 0.28, fontSize: 12.5, fontFace: B, color: C.green });
  text(s, '070·대표번호가 아닌 "내 이름·번호"로 걸려서\n받는 사람이 편하고, 다시 전화해 확인도 가능', { x: 0.75, y: 4.2, w: 4.05, h: 0.55, fontSize: 11, color: C.body });
  card(s, 5.1, 3.85, 4.3, 0.92, C.redBg, C.red);
  text(s, '알아둘 점', { x: 5.25, y: 3.92, w: 4, h: 0.28, fontSize: 12.5, fontFace: B, color: C.red });
  text(s, 'SKT 고객부터 제공(다른 통신사는 나중에) ·\n시연 때 연결이 4분 넘게 늦어진 일도 있었음', { x: 5.25, y: 4.2, w: 4.05, h: 0.55, fontSize: 11, color: C.body });
  keyline(s, 'AI는 내가 승인한 범위에서만 통화 — 판단이 더 필요하면 다시 나에게 묻는다');
  srcNote(s, '출처: 출시 행사 SKT 발표, 이데일리·조선비즈 2026.12.14');
  notes(s, '에이닷올의 대표 기능은 "전화 대신 걸기"입니다. 예를 들어 "단골 식당에 전화해서 토요일 저녁 6시 4명 예약해 줘"라고 앱에 부탁합니다. 그러면 AI가 누구에게 무슨 용건으로 걸지 정리해서 보여 주고, 내가 승인을 누르면, AI가 내 휴대폰 번호로 상대에게 전화를 겁니다. 통화가 끝나면 결과를 정리해 줘요. 행사 시연에서는 상대 휴대폰에 070 같은 낯선 번호가 아니라 요청한 사람 이름이 떴습니다. 그래서 받는 사람도 안심하고, 필요하면 다시 전화해 확인할 수 있죠. AI는 내가 승인한 범위에서만 움직이고, 판단이 더 필요하면 다시 나에게 묻습니다. 다만 아직은 SKT 고객에게 먼저 제공되고, 행사 시연 때는 요청이 몰려 연결이 4분 넘게 늦어진 일도 있었습니다. 초기에는 여유 있게 쓰세요.');
}

// 누구에게 좋은가
{
  const s = content('이런 분들께 좋아요 (행사 시연 사례)', 'skt');
  const P = [
    ['🎓', '취업 준비 청년', ['관심 직무 채용 공고 찾기·비교 (라이너 연계)', '매일 오후 2시 채용 브리핑 — 전화로도 듣기', '자기소개서 분석 (PDF·워드·한글 파일)']],
    ['👩‍👧', '일하는 엄마·아빠', ['정부 "혜택알리미"로 놓친 돌봄 혜택 찾기', '공공 실내놀이터·지자체 육아 프로그램', '회식 장소에 룸·콜키지 문의 전화 대신 걸기']],
    ['👴', '스마트폰이 서툰 어르신', ['전화로 KTX 시간표 묻기 (예매·결제는 앱)', '동네 공공 일자리·복지 혜택 확인', '고지서·TV 속 어려운 말 문자로 물어보기']],
  ];
  P.forEach(([i, h, li], n) => {
    const x = 0.5 + n * 3.05;
    card(s, x, 1.2, 2.9, 3.55, C.white, SV.skt.color);
    bar(s, x, 1.2, 2.9, 0.62, SV.skt.color);
    text(s, `${i} ${h}`, { x, y: 1.2, w: 2.9, h: 0.62, fontSize: 15, fontFace: B, color: C.white, align: 'center', valign: 'middle' });
    text(s, li.map((t, k) => ({ text: t, options: { bullet: true, breakLine: k < li.length - 1 } })),
      { x: x + 0.15, y: 1.98, w: 2.62, h: 2.7, fontSize: 13, paraSpaceAfter: 12 });
  });
  keyline(s, '쓸수록 내 관심사를 익혀 먼저 알려 주는 것이 목표 ("모두를 위한, 나만의 AI")');
  notes(s, 'SKT는 세 사람의 하루로 에이닷올을 보여 줬습니다. 취업 준비 청년은 AI 검색 회사 라이너와 만든 기능으로 채용 공고를 찾고 비교합니다. 한 번 설정해 두면 매일 오후 2시에 원하는 채용 정보를 브리핑해 주고, 전화로도 들을 수 있어요. 자기소개서를 PDF, 워드, 한글 파일로 올리면 지원 회사에 맞춰 분석도 해 줍니다. 일하는 엄마·아빠는 행정안전부 혜택알리미와 연결해 놓치기 쉬운 돌봄 혜택을 찾고, 회식 장소에 룸이 있는지, 와인 콜키지가 얼마인지 전화를 대신 걸어 물어보게 할 수 있습니다. 스마트폰이 서툰 어르신은 전화로 KTX 시간표를 묻고, 동네 공공 일자리와 복지 혜택을 확인하고, 고지서에 있는 어려운 말을 문자로 물어볼 수 있습니다.');
}

// 공공서비스
{
  const s = content('공공서비스: 증명서 79종 · 혜택 · KTX', 'skt');
  const items = [
    ['📄', '공공 증명서 79종 발급', '주민등록등본 등 — 앱에서 PASS 본인인증 후 발급', SV.skt.color],
    ['🎁', '정부 혜택 안내', '행정안전부 "혜택알리미"와 연결해 받을 수 있는 혜택 찾기', SV.skt.color],
    ['🚄', 'KTX', '전화: 시간표 조회 / 앱: 승차권 예매·결제', SV.skt.color],
    ['🛡', '안전장치', '공공기관·제휴사의 공식 연결(API)로, 승인된 범위 안에서만 처리', C.green],
  ];
  items.forEach(([i, h, b, c], n) => row(s, 0.6, 1.2 + n * 0.88, 8.8, i, h, b, c));
  keyline(s, '민감한 일(증명서 발급)은 반드시 "내가 직접" 본인인증 — AI가 대신 인증하지 않는다');
  srcNote(s, '출처: 출시 행사 SKT 발표, 이데일리·국민일보 2026.12.14');
  notes(s, '에이닷올은 공공서비스와도 연결됩니다. 주민등록등본 같은 공공 증명서 79종을 앱에서 발급받을 수 있는데, 이때는 꼭 PASS 앱으로 본인이 직접 인증해야 합니다. 행정안전부 혜택알리미와 연결해서 내가 받을 수 있는 정부 혜택도 찾아 줍니다. KTX는 전화로는 시간표 조회까지, 앱에서는 예매와 결제까지 됩니다. SKT는 정부와 공식 제휴한 업체의 공식 연결 통로만 써서, 승인된 범위 안에서만 일을 처리한다고 설명했습니다.');
}

svcShot('skt', '공식 누리집이 소개하는 에이닷올', '챗봇: 앱·웹·전화·문자 / 공공: 혜택알리미·KTX·전자증명 / 특화: 전화 대신 걸기·취업 지원',
  '공식 누리집의 에이닷올 소개 화면입니다. "앱 설치 없이, 전화와 문자로 부르는 실행형 AI". 오른쪽 휴대폰 화면은 누리집이 단 예시인데, 문자로 "단골 식당에 전화해서 토요일 저녁 6시 4명 예약해 줘" 하면 AI가 통화를 마치고 예약 확정을 알려 주는 모습입니다. 아래 세 칸이 요약이에요. 챗봇은 앱·웹·전화·문자, 공공은 혜택알리미·KTX·전자증명, 특화 기능은 전화 대신 걸기와 취업 지원입니다.');

// ---------------- PART 3 KT ----------------
svcDivider(3, 'kt', '이음큐브', '쓰던 서비스 그대로,\nAI로 이어지는 연결형 AI',
  '세 번째, KT의 이음큐브입니다. "AI와 모두를 이음"이라는 뜻이에요. 이음큐브는 새 앱으로 사람을 부르는 대신, 사람들이 이미 쓰는 TV, 전화, 포털로 AI가 먼저 찾아가겠다는 서비스입니다.');

// 부르는 곳 4가지
{
  const s = content('이음큐브 부르는 곳: 4군데', 'kt');
  const W = [
    ['📺', '지니TV', '리모컨에 "지니야" 하고 말하기', '약 500만 가구가 쓰는 KT IPTV'],
    ['☎', '100번 전화', 'KT 고객센터 번호로 무료 전화', '스마트폰이 서툰 분께'],
    ['🔍', '다음(Daum) 포털', 'AI 검색 탭에서 바로', '뉴스·금융·스포츠 최신 정보'],
    ['📱', '전용 앱', '앱스토어에서 "모두" "이음큐브" 검색', '실시간 Top 10·부동산·교육'],
  ];
  W.forEach(([i, h, b, c], n) => {
    const x = 0.5 + (n % 2) * 4.55, y = 1.2 + Math.floor(n / 2) * 1.62;
    card(s, x, y, 4.45, 1.45, C.white, SV.kt.color);
    badge(s, i, x + 0.2, y + 0.38, 0.7, SV.kt.color, C.white, 22);
    text(s, h, { x: x + 1.1, y: y + 0.18, w: 3.2, h: 0.4, fontSize: 17, fontFace: B });
    text(s, b, { x: x + 1.1, y: y + 0.6, w: 3.25, h: 0.35, fontSize: 12.5, color: C.body });
    text(s, c, { x: x + 1.1, y: y + 0.95, w: 3.25, h: 0.35, fontSize: 11, color: C.muted });
  });
  keyline(s, 'TV·100번·다음 포털은 로그인 없이 — 앞으로 다른 서비스 안에 "이음" 버튼도 넣을 계획');
  notes(s, '이음큐브를 부르는 곳은 네 군데입니다. 첫째, 지니TV. 리모컨에 "지니야" 하고 말하면 됩니다. 약 500만 가구가 쓰고 있죠. 둘째, 100번 전화. KT 고객센터 번호인데, 여기로 무료 전화를 걸면 이음큐브가 받습니다. 셋째, 다음 포털의 AI 검색 탭. 넷째, 전용 앱인데 앱스토어에서 "모두"나 "이음큐브"로 검색하면 나옵니다. TV, 100번, 다음은 로그인 없이 쓸 수 있다고 했어요. 앞으로는 다른 회사 서비스 안에도 "이음" 버튼을 넣는 "이음 인사이드"를 계획하고 있습니다.');
}

// 생활 전문가 연결
{
  const s = content('"발견" 탭: 생활 분야 전문 AI를 연결', 'kt');
  text(s, '부동산 · 금융 · 교육 · 복지 · 행정 등 7대 생활 영역', { x: 0.6, y: 1.15, w: 8.8, h: 0.4, fontSize: 15, fontFace: B, color: SV.kt.color, align: 'center' });
  const P = [
    ['🏠', '집', '직방', '실제 등록된 전세·매매 매물과 가격'],
    ['👕', '쇼핑', '무신사', '"30대 겨울옷 추천" → 실제 상품·가격'],
    ['✏', '공부', '콴다', '문제 사진 → 단계별 풀이 설명'],
    ['📈', '경제', '딥서치', '매일 시장 소식 정리, 쉬운 용어 설명'],
  ];
  P.forEach(([i, h, who, b], n) => {
    const x = 0.6 + n * 2.22;
    card(s, x, 1.7, 2.05, 2.95, C.white, SV.kt.color);
    badge(s, i, x + 0.7, 1.85, 0.65, SV.kt.bg, C.body, 22);
    text(s, h, { x, y: 2.6, w: 2.05, h: 0.4, fontSize: 18, fontFace: B, align: 'center' });
    pill(s, who, x + 0.45, 3.05, 1.15, 0.34, SV.kt.color, C.white, 12);
    text(s, b, { x: x + 0.12, y: 3.5, w: 1.81, h: 0.95, fontSize: 11.5, color: C.sub, align: 'center' });
  });
  keyline(s, '블로그 글이 아니라 "실제 데이터"로 답하는 것이 강점 — 함께하는 회사 16곳');
  srcNote(s, '출처: 출시 행사 KT 발표, 국민일보·조선비즈 2026.12.14');
  notes(s, '이음큐브의 강점은 "발견" 탭입니다. 부동산, 금융, 교육, 복지, 행정 같은 7대 생활 영역의 전문 AI를 연결해 줍니다. 집은 직방과 연결돼서 블로그 글이 아니라 실제로 등록된 매물과 가격을 보여 줍니다. 쇼핑은 무신사, "30대 겨울옷 추천해 줘" 하면 실제 파는 상품과 가격이 나옵니다. 공부는 콴다, 모르는 문제를 사진 찍어 올리면 단계별로 풀이를 설명해 줍니다. 경제는 딥서치, 매일 시장 소식을 정리하고 어려운 용어를 쉽게 풀어 줍니다. KT를 포함해 이런 회사 16곳이 함께하고 있습니다.');
}

// 시연 이야기
{
  const s = content('이렇게 써요: 행사에서 보여 준 3가지 장면', 'kt');
  const P = [
    ['💍', '신혼부부 첫 집', '30쪽 넘는 행복주택 공고문(한글 파일)을 올리고 우리 상황을 말하면 → "신청할 수 있다" + 주변 전세 매물까지'],
    ['👶', '첫 아이 출산 혜택', '"내년 1월 첫째가 태어나는데 혜택 뭐 있어?" 음성으로 질문 → 지역 맞춤 혜택 안내 · 신청 · 알림 설정'],
    ['📺', '거실 TV 앞 부모님', '뉴스 보다가 "지니야, 난방비 지원 우리도 받을 수 있어?" → 에너지바우처 대상·금액·신청 방법'],
  ];
  P.forEach(([i, h, b], n) => {
    const y = 1.2 + n * 1.18;
    card(s, 0.6, y, 8.8, 1.03, C.white, SV.kt.color);
    badge(s, i, 0.78, y + 0.2, 0.62, SV.kt.color, C.white, 20);
    text(s, h, { x: 1.6, y: y + 0.1, w: 7.6, h: 0.35, fontSize: 15, fontFace: B });
    text(s, b, { x: 1.6, y: y + 0.47, w: 7.65, h: 0.5, fontSize: 12, color: C.sub });
  });
  keyline(s, '모두에게 같은 답이 아니라 "내 상황"에 맞는 답 — 혜택은 먼저 알려 주는 알림까지');
  notes(s, 'KT가 행사에서 보여 준 장면 세 가지입니다. 첫째, 신혼부부의 첫 집. 30쪽이 넘는 행복주택 공고문, 한글 파일을 그대로 올리고 우리 부부 상황을 말하면 "신청할 수 있다"고 정확히 알려 주고, 주변 전세 매물까지 직방 데이터로 보여 줍니다. 실제로 당첨되고도 자격이 안 맞아 취소된 사람이 5만 명이 넘는다고 해요. 둘째, 첫 아이 출산 혜택. 음성으로 물어보면 사는 지역에 맞춘 혜택을 알려 주고, 신청하고, 놓치지 않게 알림까지 맞춰 줍니다. 셋째, 거실 TV. 뉴스를 보다가 "지니야, 방금 나온 난방비 지원 우리도 받을 수 있어?" 하고 물으면 에너지바우처 대상과 금액, 신청 방법을 알려 줍니다. 핵심은 모두에게 같은 답이 아니라 "내 상황에 맞는 답"입니다.');
}

// 사람이 찾아감 + 주의
{
  const s = content('사람이 직접 도와주고, 아직 준비 중인 것도 있어요', 'kt');
  card(s, 0.6, 1.2, 4.3, 3.55, C.greenBg, C.green);
  text(s, '🙋 사람이 도와줘요', { x: 0.8, y: 1.32, w: 3.9, h: 0.4, fontSize: 16, fontFace: B, color: C.green });
  const a = ['전국 KT 매장에서 사용법 안내', 'KT IT 서포터즈가 직접 찾아가 교육 ("섬 하나도 빠짐없이")', '100번·TV는 대화만 하면 되게'];
  text(s, a.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < a.length - 1 } })), { x: 0.85, y: 1.85, w: 3.85, h: 2.7, fontSize: 14.5, paraSpaceAfter: 16 });
  card(s, 5.1, 1.2, 4.3, 3.55, C.redBg, C.red);
  text(s, '⏳ 아직 준비 중', { x: 5.3, y: 1.32, w: 3.9, h: 0.4, fontSize: 16, fontFace: B, color: C.red });
  const b = ['KTX는 지금 조회만 — 예매·발권은 나중에', '부모님을 가족으로 등록해 혜택 챙기기', '"이음 인사이드" 버튼, 이용 포인트 → 바우처', '예약·메일 쓰기 등 실행 기능'];
  text(s, b.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < b.length - 1 } })), { x: 5.35, y: 1.85, w: 3.85, h: 2.7, fontSize: 14.5, paraSpaceAfter: 16 });
  keyline(s, 'KT: "보안이 보장되지 않는 실행형 AI는 신중하게" — 개인정보를 먼저 챙기겠다');
  notes(s, '이음큐브의 또 다른 특징은 "사람이 직접 찾아간다"는 겁니다. 전국 KT 매장에서 사용법을 안내하고, 그동안 400만 명을 교육해 온 KT IT 서포터즈가 "섬 하나도 빠짐없이" 찾아가 돕겠다고 했어요. 다만 아직 준비 중인 것도 있습니다. KTX는 지금은 조회만 되고, 예매·발권은 나중에 열립니다. 행사장에서도 예매 시연이 실제 예매로 이어지지 않았어요. 부모님을 가족으로 등록해 혜택을 함께 챙기는 기능, 다른 서비스 속 "이음" 버튼, 쓸수록 쌓이는 포인트를 바우처로 바꾸는 것도 앞으로의 계획입니다. KT는 "보안이 보장되지 않는 실행형 AI는 신중하게 하겠다"고 강조했습니다.');
}

svcShot('kt', '공식 누리집이 소개하는 이음큐브', '챗봇: 실시간 검색·TV 등 생활 접점 / 공공: 나라장터·국민비서 기반 상담 / 특화: 부동산·교육·교통',
  '공식 누리집의 이음큐브 소개입니다. "쓰던 서비스 안에서 AI를 부르는 연결형 AI". 예시 화면은 검색 화면에서 이음을 불러 "서울역까지 가장 빨리 가는 방법"을 묻자 실시간 교통 정보로 지하철을 추천하는 모습이에요. 요약하면 챗봇은 실시간 검색과 TV 같은 생활 접점, 공공은 나라장터·국민비서 기반 상담, 특화는 부동산·교육·교통입니다.');

// ---------------- PART 4 Kakao ----------------
svcDivider(4, 'kakao', '톡톡박사', '늘 쓰던 카카오톡 대화창에서\n바로 만나는 생활 AI 박사',
  '네 번째, 카카오의 톡톡박사입니다. 이름이 재미있죠. "톡톡"은 카톡에서 톡 하듯 가볍게 부른다는 뜻이고, "박사"는 무엇이든 알려 주는 동네 척척박사라는 뜻이라고 합니다.');

// 부르는 법
{
  const s = content('톡톡박사 부르는 법: 카카오톡만 있으면', 'kakao');
  text(s, '카카오톡 안 3곳에서 열어요', { x: 0.6, y: 1.15, w: 5.2, h: 0.35, fontSize: 14, fontFace: B, color: SV.kakao.color });
  const T = [['👥', '친구 탭'], ['💬', '채팅 탭'], ['⋯', '더보기 탭']];
  T.forEach(([i, h], n) => {
    const x = 0.6 + n * 1.78;
    card(s, x, 1.6, 1.62, 1.35, SV.kakao.bg, 'E6C800');
    badge(s, i, x + 0.5, 1.72, 0.62, 'FEE500', SV.kakao.color, 20);
    text(s, h, { x, y: 2.45, w: 1.62, h: 0.38, fontSize: 15, fontFace: B, align: 'center' });
  });
  const li = ['새 앱 설치·사용법 공부 필요 없음', 'PC·모바일 웹에서도 이용', '말로(음성) 대화도 가능'];
  li.forEach((t, i) => text(s, '✓ ' + t, { x: 0.7, y: 3.15 + i * 0.44, w: 5.0, h: 0.38, fontSize: 13.5, fontFace: B }));
  rcard(s, 6.05, 1.2, 3.35, 3.55, C.white, 'E6C800');
  text(s, '공식 누리집 이용 방법', { x: 6.2, y: 1.32, w: 3.05, h: 0.32, fontSize: 13, fontFace: B, color: C.goldDark, align: 'center' });
  const st = ['카카오톡에서 "톡톡박사" 찾기', '대화창에 질문', '신청·예약까지 대화로 진행'];
  st.forEach((t, i) => {
    const y = 1.8 + i * 0.92;
    badge(s, i + 1, 6.25, y, 0.48, 'FEE500', SV.kakao.color, 16);
    text(s, t, { x: 6.85, y, w: 2.45, h: 0.5, fontSize: 12.5, fontFace: B, valign: 'middle' });
  });
  keyline(s, '5천만 명이 매일 쓰는 카톡 — "친구에게 말 걸듯" AI에게 묻는다', 4.92, SV.kakao.color, 'FEE500');
  notes(s, '톡톡박사는 카카오톡만 있으면 됩니다. 카톡의 친구 탭, 채팅 탭, 더보기 탭 세 군데에서 열 수 있어요. 새 앱을 깔거나 사용법을 배울 필요가 없고, PC와 모바일 웹에서도 쓸 수 있습니다. 공식 누리집이 안내하는 방법도 세 단계예요. 카톡에서 "톡톡박사"를 찾고, 대화창에 질문하고, 신청이나 예약까지 대화로 진행하면 됩니다. 매일 쓰는 카톡에서 친구에게 말 걸듯 AI에게 묻는 것, 이게 톡톡박사의 핵심입니다.');
}

// 할 수 있는 것
{
  const s = content('대화창 안에서 끝내요: 행사 시연 6가지', 'kakao');
  const P = [
    ['🚄', 'KTX 예매·결제', '"토요일 서울→경주 오전 KTX 4자리" → 조회·예매·결제'],
    ['📝', '한글 문서 고치기', '체험학습 신청서(한글 파일)를 휴대폰에서 작성'],
    ['🎁', '선물하기', '"할아버지 생신 선물 5만 원" → 고르고 바로 보내기'],
    ['💊', '처방전 사진', '약 봉투 사진 찍고 "무슨 약이고 주의점은?"'],
    ['₩', '연말정산', '챙길 서류 표로 정리 + 삼쩜삼 연결로 예상 환급액'],
    ['🏛', '국민연금·증명서', '국민연금 가입 내역, 등본·가족관계증명서 (본인인증)'],
  ];
  P.forEach(([i, h, b], n) => {
    const x = 0.5 + (n % 2) * 4.55, y = 1.18 + Math.floor(n / 2) * 1.2;
    card(s, x, y, 4.45, 1.05, C.white, 'E6C800');
    badge(s, i, x + 0.15, y + 0.22, 0.6, 'FEE500', SV.kakao.color, 19);
    text(s, h, { x: x + 0.9, y: y + 0.12, w: 3.45, h: 0.35, fontSize: 14.5, fontFace: B });
    text(s, b, { x: x + 0.9, y: y + 0.5, w: 3.45, h: 0.5, fontSize: 11.2, color: C.sub });
  });
  keyline(s, '찾고 → 고르고 → 결제·발급까지, 화면을 옮겨 다니지 않고 한 대화 안에서', 4.92, SV.kakao.color, 'FEE500');
  notes(s, '카카오가 행사에서 보여 준 장면 여섯 가지입니다. 첫째, "이번 토요일 서울에서 경주 가는 오전 KTX 4자리" 하면 조회부터 예매, 결제까지 대화 안에서 됩니다. 둘째, 학교에 낼 체험학습 신청서 같은 한글 파일을 휴대폰에서 바로 고칩니다. 셋째, "할아버지 생신 선물 5만 원 정도"를 물어 추천받고, 그 자리에서 카카오 선물하기로 보냅니다. 넷째, 처방전이나 약 봉투 사진을 찍고 "무슨 약이고 주의할 점은?" 하고 물어봅니다. 다섯째, 연말정산에 챙길 서류를 표로 정리하고, 삼쩜삼과 연결해 예상 환급액도 봅니다. 여섯째, 국민연금 가입 내역과 등본, 가족관계증명서 같은 전자 증명서도 본인인증을 거쳐 받을 수 있습니다.');
}

// 먼저 알려 주는 AI
{
  const s = content('묻기 전에 먼저 알려 줘요: 선톡 · 예약 알림 · 공유', 'kakao');
  const P = [
    ['🔔', '선톡', '나에게 필요한 정부 혜택·생활 정보를\nAI가 먼저 카톡으로 보내 줌'],
    ['⏰', '예약 알림', '"매일 아침 9시에 날씨 알려 줘"\n"저녁 8시에 혈압약 먹을 시간 알려 줘"'],
    ['↗', '대화 공유', '받은 답을 친구·가족에게 보내면\n받은 사람이 눌러서 이어서 질문'],
  ];
  P.forEach(([i, h, b], n) => {
    const x = 0.6 + n * 2.98;
    card(s, x, 1.25, 2.8, 3.4, C.white, 'E6C800');
    badge(s, i, x + 0.95, 1.45, 0.9, 'FEE500', SV.kakao.color, 28);
    text(s, h, { x, y: 2.5, w: 2.8, h: 0.45, fontSize: 19, fontFace: B, align: 'center' });
    text(s, b, { x: x + 0.1, y: 3.05, w: 2.6, h: 1.3, fontSize: 11.5, color: C.sub, align: 'center' });
  });
  keyline(s, '어르신 돌봄에 특히 좋은 기능 — 한 사람의 AI 경험이 가족에게 번진다', 4.92, SV.kakao.color, 'FEE500');
  notes(s, '톡톡박사는 카톡이라서 할 수 있는 게 있습니다. 첫째, 선톡. 내가 묻기 전에 나에게 필요한 정부 혜택이나 생활 정보를 AI가 먼저 카톡으로 보내 줍니다. 둘째, 예약 알림. "매일 아침 9시에 날씨 알려 줘", 어르신이라면 "저녁 8시에 혈압약 먹을 시간이라고 알려 줘" 하면 그 시간에 카톡이 옵니다. 셋째, 대화 공유. 내가 받은 답을 가족에게 보내면, 받은 사람이 그 말풍선을 눌러 이어서 질문할 수 있어요. 카카오는 "한 사람의 AI 경험이 다른 사람에게는 AI를 처음 시작하는 계기가 된다"고 설명했습니다. 부모님께 하나 보내 드리는 것부터 시작해 보세요.');
}

// 로드맵
{
  const s = content('앞으로 이렇게 늘어나요 (카카오 발표 계획)', 'kakao');
  const T = [
    ['2027.1', 'TV·가전 연결\n동네 가게 정보\n어르신 하루 챙기기'],
    ['2월', '전화로도 연결\n예상 세금 확인'],
    ['3월', '사장님 매장 도우미\nAI 공부 콘텐츠'],
    ['4~5월', '종합소득세\n신고까지'],
    ['6월~', '취업 지원\n금융상품·채용 공고'],
  ];
  bar(s, 0.8, 2.05, 8.4, 0.06, 'E6C800');
  T.forEach(([m, b], n) => {
    const x = 0.6 + n * 1.78;
    badge(s, '', x + 0.62, 1.88, 0.4, 'FEE500', SV.kakao.color);
    pill(s, m, x + 0.17, 1.3, 1.3, 0.42, SV.kakao.color, 'FEE500', 13);
    card(s, x, 2.5, 1.65, 1.55, C.white, 'E6C800');
    text(s, b, { x: x + 0.05, y: 2.5, w: 1.55, h: 1.55, fontSize: 13, fontFace: B, color: C.body, align: 'center', valign: 'middle' });
  });
  card(s, 0.6, 4.18, 8.8, 0.6, SV.kakao.bg, 'E6C800');
  text(s, '🏬 직접 써 보는 곳(준비 중): LG유플러스 매장 약 1,800곳 · LG전자 베스트샵 약 500곳', { x: 0.75, y: 4.18, w: 8.5, h: 0.6, fontSize: 12.5, fontFace: B, valign: 'middle', align: 'center' });
  keyline(s, '지금(12월): "말하면 끝까지 해낸다" → 1월부터: "함께하면 더 많이 해낸다"', 4.92, SV.kakao.color, 'FEE500');
  srcNote(s, '출처: 출시 행사 카카오 발표 (계획이므로 바뀔 수 있음)');
  notes(s, '카카오는 앞으로의 계획도 구체적으로 발표했습니다. 2027년 1월에는 집안 TV와 가전 연결, 전통시장·동네 가게 정보, 어르신의 하루를 챙기는 기능. 2월에는 전화로도 톡톡박사를 부를 수 있고, 예상 세금을 미리 확인합니다. 3월에는 동네 사장님을 위한 매장 운영 도우미와 AI 공부 콘텐츠. 4~5월에는 종합소득세 신고까지, 6월부터는 취업 지원, 하반기에는 금융상품과 채용 공고까지 넓힌다고 했습니다. LG유플러스 매장 약 1,800곳과 LG전자 베스트샵 약 500곳에서 직접 써 볼 수 있게 준비 중이라고 해요. 다만 계획이라서 일정은 바뀔 수 있습니다.');
}

svcShot('kakao', '공식 누리집이 소개하는 톡톡박사', '챗봇: 카카오톡·검색 답변·음성 대화 / 공공: 혜택알리미·KTX·국민연금 / 특화: 건강·시니어 퀴즈·세무',
  '공식 누리집의 톡톡박사 소개입니다. "늘 쓰던 카카오톡 대화창에서 바로 만나는 생활 AI 박사". 예시 화면은 "청년 월세 지원 받을 수 있는지 알려 줘" 하자 조건을 확인하고 신청 단계를 안내하는 모습이에요. 챗봇은 카카오톡·검색 답변·음성 대화, 공공은 혜택알리미·KTX·국민연금, 특화는 건강, 시니어 퀴즈, 세무입니다. 건강 상담은 의료 AI 회사 루닛, 세금 환급은 삼쩜삼을 만든 자비스앤빌런즈가 함께합니다.');

// ---------------- PART 5 비교 ----------------
divider(5, '한눈에 비교', '세 서비스를 한 장에,\n그리고 나에게 맞는 서비스 고르기',
  '다섯 번째, 세 서비스를 한 장에 비교하고 상황별로 무엇을 쓰면 좋을지 정리하겠습니다.');

// 비교표
{
  const s = content('세 서비스 비교표');
  const x0 = 0.5, lw = 1.5, cw = 2.5, y0 = 1.12, hh = 0.62;
  const ks = ['skt', 'kt', 'kakao'];
  ks.forEach((k, i) => {
    const x = x0 + lw + i * cw;
    s.addShape(S.RECTANGLE, { x: x + 0.03, y: y0, w: cw - 0.06, h: hh, fill: { color: C.white }, line: { color: SV[k].color === '3C1E1E' ? 'E6C800' : SV[k].color, width: 2 } });
    img(s, SV[k].logo, x + 0.25, y0 + 0.08, cw - 0.5, hh - 0.16);
  });
  const R = [
    ['부르는 곳', ['전화·문자 1532-1000\n+ 앱·웹', '지니TV · 100번\n다음 포털 · 앱', '카카오톡\n+ PC·모바일 웹']],
    ['성격', ['실행형\n(일을 대신 처리)', '연결형\n(생활 전문 AI 연결)', '생활 AI\n(대화 안에서 끝)']],
    ['대표 기능', ['전화 대신 걸기\n취업 지원', '부동산·교육·경제\n혜택 조회·신청', '선톡·예약 알림\n선물하기·한글 문서']],
    ['KTX', ['전화: 조회\n앱: 예매·결제', '조회만\n(예매는 나중에)', '조회·예매·결제']],
    ['증명서', ['79종 (PASS 인증)', '국민비서 기반 상담', '등본 등 (본인인증)']],
    ['AI 모델', ['A.X K2 (SKT)', '솔라·믿음 등', '카나나 · 엑사원']],
  ];
  R.forEach(([h, cells], r) => {
    const y = y0 + hh + 0.06 + r * 0.6;
    const fill = r % 2 ? C.cardBg2 : C.white;
    s.addText(h, { x: x0, y, w: lw - 0.04, h: 0.56, shape: S.RECTANGLE, fill: { color: C.goldDeep }, fontFace: B, fontSize: 12.5, color: C.gold, align: 'center', valign: 'middle', margin: 0 });
    cells.forEach((t, i) => s.addText(t, { x: x0 + lw + i * cw + 0.03, y, w: cw - 0.06, h: 0.56, shape: S.RECTANGLE, fill: { color: fill }, line: { color: C.capBorder, width: 0.5 }, fontFace: M, fontSize: 10.5, color: C.body, align: 'center', valign: 'middle', margin: 0 }));
  });
  srcNote(s, '출처: 공식 누리집 · 출시 행사 · 연합뉴스 그래픽 · 국민일보·조선비즈 (2026.12.14 기준)');
  notes(s, '세 서비스를 표로 비교했습니다. 부르는 곳은 에이닷올이 전화·문자, 이음큐브가 TV·100번·다음 포털, 톡톡박사가 카카오톡입니다. 성격은 실행형, 연결형, 생활 AI. 대표 기능은 에이닷올이 전화 대신 걸기와 취업 지원, 이음큐브가 부동산·교육·경제 같은 생활 전문 분야, 톡톡박사가 선톡·예약 알림·선물하기·한글 문서 고치기입니다. KTX는 차이가 있어요. 에이닷올은 전화로는 조회, 앱에서는 예매·결제까지, 이음큐브는 지금은 조회만, 톡톡박사는 조회부터 결제까지 됩니다. 증명서는 에이닷올이 79종, 톡톡박사도 등본 같은 전자 증명서를 본인인증 후 발급합니다. AI 모델은 모두 국산입니다.');
}

// 상황별 추천
{
  const s = content('이럴 땐 이걸 써 보세요');
  const R = [
    ['스마트폰이 서툰 부모님께 알려 드릴 때', '전화 한 통이면 끝', ['skt', 'kt'], '1532-1000 또는 100번'],
    ['카톡은 매일 쓰시는 부모님', '친구에게 묻듯이', ['kakao'], '약 먹을 시간 알림도'],
    ['식당·병원 예약 전화가 부담될 때', 'AI가 대신 통화', ['skt'], 'SKT 고객 먼저'],
    ['집 구하기·아이 공부·재테크 공부', '생활 전문 AI 연결', ['kt'], '직방·콴다·딥서치'],
    ['기차표 예매·선물·한글 문서를 휴대폰으로', '대화 안에서 결제까지', ['kakao', 'skt'], 'KTX 결제는 두 곳'],
  ];
  R.forEach(([q, a, ks, tip], n) => {
    const y = 1.15 + n * 0.75;
    card(s, 0.5, y, 9.0, 0.66);
    text(s, q, { x: 0.65, y: y + 0.06, w: 4.6, h: 0.32, fontSize: 13.5, fontFace: B });
    text(s, `${a} · ${tip}`, { x: 0.65, y: y + 0.37, w: 4.6, h: 0.26, fontSize: 11, color: C.sub });
    arrowR(s, 5.3, y + 0.18, 0.35);
    ks.forEach((k, i) => {
      s.addShape(S.ROUNDED_RECTANGLE, { x: 5.8 + i * 1.85, y: y + 0.08, w: 1.72, h: 0.5, rectRadius: 0.08, fill: { color: C.white }, line: { color: SV[k].color === '3C1E1E' ? 'E6C800' : SV[k].color, width: 1.2 } });
      img(s, SV[k].logo, 5.9 + i * 1.85, y + 0.12, 1.52, 0.42);
    });
  });
  keyline(s, '정답은 하나가 아님 — 무료이니 셋 다 한 번씩 써 보고 손에 맞는 것을 고르기');
  notes(s, '상황별로 추천해 보겠습니다. 스마트폰이 서툰 부모님께는 전화 한 통이면 끝나는 에이닷올 1532-1000이나 KT 100번을 알려 드리세요. 카톡은 매일 쓰시는 부모님이라면 톡톡박사가 편합니다. 약 먹을 시간 알림도 맞춰 드릴 수 있어요. 식당이나 병원 예약 전화가 부담스럽다면 에이닷올의 전화 대신 걸기, 다만 SKT 고객부터입니다. 집 구하기, 아이 공부, 재테크 공부는 이음큐브의 생활 전문 AI가 맞습니다. 기차표 예매, 선물, 한글 문서를 휴대폰으로 처리하고 싶다면 톡톡박사, KTX 결제는 에이닷올 앱에서도 됩니다. 정답은 하나가 아니니까, 무료일 때 셋 다 한 번씩 써 보세요.');
}

// ---------------- PART 6 처음 쓰는 분 ----------------
divider(6, '처음 쓰는 분을\n위한 안내', '자주 묻는 질문, 질문 잘하는 법,\n그리고 꼭 알아둘 것',
  '마지막 여섯 번째는 AI를 처음 쓰시는 분들을 위한 안내입니다. 실제로 가장 많이 묻는 질문부터 보겠습니다.');

function faq(title, Q, take, say, src) {
  const s = content(title);
  Q.forEach(([q, a], n) => {
    const y = 1.15 + n * 1.22;
    card(s, 0.5, y, 9.0, 1.1, C.white);
    badge(s, 'Q', 0.65, y + 0.12, 0.42, C.goldDark, C.white, 15);
    text(s, q, { x: 1.2, y: y + 0.1, w: 8.1, h: 0.42, fontSize: 15, fontFace: B, valign: 'middle' });
    badge(s, 'A', 0.65, y + 0.6, 0.38, C.gold, C.goldDeep, 13);
    text(s, a, { x: 1.2, y: y + 0.55, w: 8.15, h: 0.5, fontSize: 11.5, color: C.sub, valign: 'middle' });
  });
  keyline(s, take);
  if (src) srcNote(s, src);
  notes(s, say);
}
faq('자주 묻는 질문 ① 돈 · 가입 · 통신사', [
  ['정말 무료인가요? 나중에 돈 내야 하나요?', '챗봇과 공공 AI 에이전트 같은 기본 기능은 무료(정부 지원). 고급 기능·회사별 특화 서비스는 유료가 될 수 있고, 광고는 아직 미정'],
  ['회원가입이나 앱 설치를 해야 하나요?', '에이닷올 전화·문자, 이음큐브 TV·100번·다음은 가입 없이 바로. 증명서 발급·결제처럼 "나"를 확인해야 하는 일만 본인인증'],
  ['SKT·KT 고객이 아니어도 되나요?', '네. 에이닷올 전화(1532-1000)는 모든 통신사, 톡톡박사는 카톡만 있으면 OK. 단 에이닷올 문자는 SKT·RCS 폰, 이음큐브 TV는 지니TV 가입 가정'],
], '"기본은 무료, 고급은 유료 가능" — 이용 조건은 각 서비스 첫 화면 안내에서 확인',
'자주 묻는 질문부터 보겠습니다. 첫째, 정말 무료인가요? 과기정통부 방침은 "범용 챗봇과 공공 AI 에이전트의 기본 기능은 무료"입니다. 12월 초 무료 방식을 재검토한다는 얘기가 나왔을 때도 부총리가 "전 국민 무료는 변함없다"고 다시 확인했어요. 다만 기본을 넘는 고급 기능이나 회사별 특화 서비스는 유료가 될 수 있고, 광고를 붙일지는 아직 정해지지 않았습니다. 둘째, 가입해야 하나요? 에이닷올 전화·문자와 이음큐브의 TV·100번·다음은 가입 없이 바로 됩니다. 증명서 발급이나 결제처럼 "내가 나"임을 확인해야 하는 일만 본인인증을 합니다. 셋째, 통신사가 달라도 되나요? 에이닷올 전화는 모든 통신사, 톡톡박사는 카톡만 있으면 됩니다. 다만 에이닷올 문자는 SKT 고객이나 RCS가 되는 휴대폰, 이음큐브 TV는 지니TV를 쓰는 집이어야 합니다.',
'출처: 디지털데일리 2026.7.21, 이데일리·국민일보 2026.12.14');

faq('자주 묻는 질문 ② 내 정보 · 챗GPT · 첫날', [
  ['내가 한 대화와 개인정보는 어디로 가나요?', '보관·관리 책임은 서비스 회사. 동의를 받거나 개인정보를 지운(비식별) 뒤 서비스 개선에 활용 — 정부·개인정보위·KISA도 함께 점검'],
  ['챗GPT·제미나이를 쓰고 있는데, 바꿔야 하나요?', '용도가 달라요. 긴 문서·코딩은 해외 유료 AI가 강하고, 모두의 AI는 전화·카톡·TV 입구와 공공서비스 연결이 강점. 같은 질문을 양쪽에 해 보고 판단'],
  ['출시 첫날 바로 써도 되나요?', '접속이 몰려 느릴 수 있어요. 카카오톡은 최신 버전으로 업데이트하고, 평소 쓰는 입구 하나를 골라 두기'],
], '대화 중 주민번호·카드번호·비밀번호는 말하지 않기 — 인증은 공식 화면에서만',
'두 번째 질문 모음입니다. 내가 한 대화와 개인정보는 어디로 갈까요? 과기정통부 설명으로는 이용자 데이터를 보관하고 관리하는 책임은 서비스 회사에 있습니다. 회사는 동의를 받거나 개인정보를 지운 뒤에 서비스를 좋게 만드는 데 씁니다. 정부도 개인정보보호위원회, KISA와 함께 점검한다고 했어요. 그래도 대화 중에 주민번호, 카드번호, 비밀번호는 말하지 마세요. 인증은 PASS나 카카오 인증 같은 공식 화면에서만 합니다. 챗GPT를 쓰고 있다면 바꿔야 할까요? 용도가 다릅니다. 긴 문서 분석이나 코딩은 해외 유료 AI가 강하고, 모두의 AI는 익숙한 입구와 공공서비스 연결이 강점이에요. 같은 질문을 양쪽에 해 보고 결정해도 늦지 않습니다. 출시 첫날은 접속이 몰릴 수 있으니, 카톡을 최신 버전으로 업데이트해 두고 입구 하나를 골라 두세요.',
'출처: 디지털데일리 2026.7.21, 조선비즈·동아일보 2026.12.14');

// 질문 잘하는 법
{
  const s = content('AI에게 질문 잘하는 법 — 4가지만 기억');
  const T = [
    ['1', '내 상황을 함께', '나이·사는 곳·가족을 말하면 "나에게 맞는" 답'],
    ['2', '한 번에 하나씩', '길게 몰아서 묻기보다 짧게 나눠서'],
    ['3', '모르면 다시 묻기', '"더 쉽게 설명해 줘" "예를 들어 줘"'],
    ['4', '중요한 건 확인', '"출처가 어디야?" 묻고 공식 기관에서 확인'],
  ];
  T.forEach(([n, h, b], i) => {
    const y = 1.15 + i * 0.9;
    card(s, 0.5, y, 4.4, 0.8, C.white);
    badge(s, n, 0.62, y + 0.15, 0.5, C.goldDark, C.white, 17);
    text(s, h, { x: 1.25, y: y + 0.08, w: 3.55, h: 0.32, fontSize: 14.5, fontFace: B });
    text(s, b, { x: 1.25, y: y + 0.42, w: 3.6, h: 0.32, fontSize: 11, color: C.sub });
  });
  card(s, 5.1, 1.15, 4.4, 1.55, C.redBg, C.red);
  text(s, '😕 이렇게 물으면', { x: 5.25, y: 1.22, w: 4.1, h: 0.3, fontSize: 13, fontFace: B, color: C.red });
  text(s, '"지원금 뭐 있어?"', { x: 5.25, y: 1.6, w: 4.1, h: 0.45, fontSize: 17, fontFace: B, align: 'center' });
  text(s, '→ 누구에게나 같은 긴 목록', { x: 5.25, y: 2.15, w: 4.1, h: 0.35, fontSize: 12, color: C.sub, align: 'center' });
  card(s, 5.1, 2.85, 4.4, 1.9, C.greenBg, C.green);
  text(s, '😊 이렇게 물으면', { x: 5.25, y: 2.92, w: 4.1, h: 0.3, fontSize: 13, fontFace: B, color: C.green });
  text(s, '"대전에 사는 70대이고 혼자 살아.\n난방비 지원 받을 수 있는지,\n어디서 신청하는지 알려 줘"', { x: 5.25, y: 3.25, w: 4.1, h: 1.0, fontSize: 13.5, fontFace: B, align: 'center', valign: 'middle' });
  text(s, '→ 나에게 맞는 혜택·신청 방법', { x: 5.25, y: 4.3, w: 4.1, h: 0.35, fontSize: 12, color: C.sub, align: 'center' });
  keyline(s, '전화로 물을 때도 똑같이 — 친구에게 사정을 설명하듯 말하면 된다');
  notes(s, 'AI가 처음이신 분들께 질문 잘하는 법 네 가지를 알려 드립니다. 첫째, 내 상황을 함께 말하세요. 나이, 사는 곳, 가족 상황을 말하면 "나에게 맞는" 답이 나옵니다. 둘째, 한 번에 하나씩 짧게 물으세요. 셋째, 모르면 다시 물으세요. "더 쉽게 설명해 줘", "예를 들어 줘" 하면 됩니다. 넷째, 돈이나 제도처럼 중요한 건 "출처가 어디야?" 물어보고 공식 기관에서 확인하세요. 오른쪽 예를 보세요. "지원금 뭐 있어?"라고 물으면 누구에게나 같은 긴 목록이 나옵니다. 하지만 "대전에 사는 70대이고 혼자 살아. 난방비 지원 받을 수 있는지, 어디서 신청하는지 알려 줘" 하면 나에게 맞는 혜택과 신청 방법이 나옵니다. 전화로 물을 때도 똑같아요. 친구에게 사정을 설명하듯 말하면 됩니다.');
}

// 부모님께 알려 드리는 순서
{
  const s = content('부모님께 알려 드리는 5단계');
  const T = [
    ['📲', '카카오톡 최신 버전으로 업데이트', '새 AI 기능은 옛 버전에서 안 보일 수 있어요'],
    ['☎', '공식 번호만 저장', '1532-1000을 "모두의 AI"로 — 문자로 온 다른 번호는 저장하지 않기'],
    ['🗣', '첫 질문은 옆에서 같이', '"내일 날씨 어때?"처럼 쉬운 것부터 한 번 해 보기'],
    ['⏰', '알림 하나 맞춰 드리기', '톡톡박사에 "매일 저녁 8시 약 먹을 시간 알려 줘"'],
    ['🚫', '사칭 문자 조심 알려 드리기', '"모두의 AI"라며 링크·송금·개인정보를 요구하면 무조건 무시'],
  ];
  T.forEach(([i, h, b], n) => {
    const y = 1.12 + n * 0.75;
    card(s, 0.5, y, 9.0, 0.66, n === 4 ? C.redBg : C.white, n === 4 ? C.red : C.borderGold);
    badge(s, i, 0.62, y + 0.1, 0.46, n === 4 ? C.red : C.goldDark, C.white, 15);
    text(s, `${n + 1}. ${h}`, { x: 1.25, y: y + 0.05, w: 8.1, h: 0.3, fontSize: 14, fontFace: B });
    text(s, b, { x: 1.25, y: y + 0.35, w: 8.1, h: 0.28, fontSize: 11.2, color: C.sub });
  });
  keyline(s, '정부·모두의 AI는 문자로 돈이나 개인정보를 요구하지 않는다');
  notes(s, '부모님께 모두의 AI를 알려 드릴 때는 다섯 단계로 해 보세요. 첫째, 카카오톡을 최신 버전으로 업데이트해 드리세요. 새 기능은 옛 버전에서 안 보일 수 있습니다. 둘째, 공식 번호만 저장해 드리세요. 1532-1000을 "모두의 AI"로 저장하고, 문자로 받은 다른 번호는 저장하지 않습니다. 셋째, 첫 질문은 옆에서 같이 해 보세요. "내일 날씨 어때?"처럼 쉬운 것부터요. 넷째, 알림을 하나 맞춰 드리세요. 톡톡박사에 "매일 저녁 8시 약 먹을 시간 알려 줘" 하면 됩니다. 다섯째, 가장 중요합니다. "모두의 AI"라며 링크를 누르라거나 돈을 보내라거나 개인정보를 달라는 문자는 무조건 무시하라고 알려 드리세요. 정부 사업을 사칭한 사기 문자는 늘 따라 나옵니다.');
}

// 주의할 점
{
  const s = content('쓰기 전에 꼭 알아둘 4가지');
  const R = [
    ['1', 'AI 답이 틀릴 수 있어요', '시연에서 아동수당 나이를 옛 기준(만 8세 미만)으로 안내 — 지금은 만 9세 미만. 돈·제도는 공식 기관에서 다시 확인', C.red],
    ['2', '개인정보는 꼭 필요한 만큼만', '등본·건강 정보처럼 민감한 정보를 다룸. 본인인증은 내가 직접, 수상한 링크·가짜 앱 주의', C.red],
    ['3', '아직 초기라 느리거나 빠진 기능', '전화 연결 지연, KTX 예매 미지원(이음큐브) 등 — 기능은 달마다 늘어날 예정', C.goldDark],
    ['4', '지금은 무료, 앞으로는?', '기본 기능은 무료 방침. 고급 기능은 유료 가능, 2027년 이후 정부 지원 규모는 국회 협의로 결정 — 지켜볼 부분', C.goldDark],
  ];
  R.forEach(([n, h, b, c], i) => {
    const y = 1.15 + i * 0.9;
    card(s, 0.5, y, 9.0, 0.8, C.white, c);
    badge(s, n, 0.65, y + 0.15, 0.5, c, C.white, 17);
    text(s, h, { x: 1.35, y: y + 0.07, w: 8.0, h: 0.32, fontSize: 14.5, fontFace: B });
    text(s, b, { x: 1.35, y: y + 0.41, w: 8.0, h: 0.36, fontSize: 11.2, color: C.sub });
  });
  keyline(s, '정부: KISA AI안전연구소·개인정보보호위원회와 점검, 민관 합동 대응반 운영');
  srcNote(s, '출처: 조선비즈 르포 2026.12.14, 뉴스 영상, 출시 행사 정부 발표');
  notes(s, '쓰기 전에 꼭 알아둘 네 가지입니다. 첫째, AI 답이 틀릴 수 있습니다. 행사 시연에서도 톡톡박사가 아동수당 대상을 옛 기준인 만 8세 미만으로 안내했는데, 올해 3월부터는 만 9세 미만입니다. 돈이나 제도에 관한 건 공식 기관에서 한 번 더 확인하세요. 둘째, 개인정보. 등본이나 건강 정보처럼 민감한 정보를 다루게 됩니다. 본인인증은 반드시 내가 직접 하고, 모두의 AI를 사칭한 문자나 가짜 앱도 조심하세요. 셋째, 아직 초기라 전화 연결이 늦거나 빠진 기능이 있습니다. 넷째, 비용입니다. 기본 기능은 무료가 정부 방침이지만, 고급 기능은 유료가 될 수 있고, 2027년 이후 정부 지원 규모는 국회 협의로 정해져서 앞으로 지켜볼 부분입니다. 정부는 KISA AI안전연구소, 개인정보보호위원회와 함께 점검하고, 문제가 생기면 민관 합동 대응반이 대응한다고 밝혔습니다.');
}

// 함께 키우기
{
  const s = content('"모두아이"를 함께 키우는 방법');
  const R = [
    ['🙋', '국민체험단', '공식 누리집에서 참여 신청 — 써 보고 의견 내기'],
    ['💬', '좋은 점·틀린 점 알려 주기', '유용한 사용법·오류 제보에는 다양한 혜택을 준다고 정부가 발표'],
    ['🏫', '생활 속 국민 AI 교실', '평생학습관 등 가까운 곳에서 어르신부터 학생까지 배우기'],
    ['❤', '응원하기', '누리집에서 응원하는 서비스에 "응원하기" 누르기'],
  ];
  R.forEach(([i, h, b], n) => row(s, 0.6, 1.2 + n * 0.88, 8.8, i, h, b, C.teal));
  keyline(s, 'AI는 많은 사람이 쓸수록 똑똑해진다 — 쓰고, 알려 주고, 함께 키우기');
  notes(s, '정부는 모두의 AI를 "모두아이", 국민이 함께 키우는 아이라고 불렀습니다. 함께 키우는 방법은 이렇습니다. 공식 누리집에서 국민체험단에 참여 신청을 할 수 있고, 쓰면서 유용한 사용법이나 오류를 알려 주면 다양한 혜택을 주겠다고 했습니다. 평생학습관 같은 가까운 곳에서 "생활 속 국민 AI 교실"도 열린다고 해요. 누리집에서 응원하는 서비스에 응원하기를 누를 수도 있습니다.');
}

// 오늘 바로 해 보기
{
  const s = content('오늘 바로 해 보기 — 딱 하나씩만');
  const ks = ['skt', 'kt', 'kakao'];
  const D = {
    skt: ['1532-1000', '에 전화 걸어', '"내일 서울 날씨 어때?"'],
    kt: ['TV "지니야" · ☎100', '에 말 걸어', '"우리 동네 야간 약국 찾아 줘"'],
    kakao: ['카톡 "톡톡박사"', '를 열고', '"매일 아침 9시 날씨 알려 줘"'],
  };
  ks.forEach((k, i) => {
    const v = SV[k], x = 0.5 + i * 3.05;
    rcard(s, x, 1.2, 2.9, 3.55, C.white, v.color === '3C1E1E' ? 'E6C800' : v.color);
    img(s, v.logo, x + 0.35, 1.38, 2.2, 0.8);
    pill(s, D[k][0], x + 0.2, 2.45, 2.5, 0.5, v.color, v.fg, 14);
    text(s, D[k][1], { x, y: 3.05, w: 2.9, h: 0.35, fontSize: 13, color: C.sub, align: 'center' });
    text(s, D[k][2], { x: x + 0.12, y: 3.45, w: 2.66, h: 0.9, fontSize: 14, fontFace: B, align: 'center', valign: 'middle' });
  });
  keyline(s, '부모님 휴대폰에 1532-1000을 "모두의 AI"로 저장해 드리는 것부터!');
  notes(s, '오늘 바로 해 볼 수 있는 것, 딱 하나씩만 드리겠습니다. 에이닷올은 1532-1000에 전화를 걸어 "내일 서울 날씨 어때?" 물어보세요. 이음큐브는 지니TV에 "지니야" 하거나 100번에 전화해서 "우리 동네 야간 약국 찾아 줘". 톡톡박사는 카톡에서 톡톡박사를 열고 "매일 아침 9시에 날씨 알려 줘". 그리고 숙제 하나, 부모님 휴대폰에 1532-1000을 "모두의 AI"로 저장해 드리세요. 그게 AI 사각지대를 줄이는 가장 쉬운 첫걸음입니다.');
}

// 출처
{
  const s = content('참고한 자료');
  const R = [
    ['공식', '모두의 AI 공식 누리집 ai4all.go.kr — 서비스 소개, 로고(CI) 원본 (2026.12.14)'],
    ['행사', '"모두의 AI" 출시 행사 발표 — 정부, SKT, KT, 카카오 (2026.12.14, 서울 광진구 파이팩토리)'],
    ['기사', '이데일리 「전화 한 통이면 AI가 척척…SKT "앱·로그인 없이 누구나 이용"」 (2026.12.14)'],
    ['기사', '국민일보 「모두의 AI」 출시 기사 (2026.12.14)'],
    ['기사', '조선비즈 「[르포] 정부가 띄운 \'모두의 AI\'… 전화 지연·오답 넘어 이용자 확보 가능할까」 (2026.12.14)'],
    ['그래픽', '연합뉴스 「모두의 AI 출시 3개사 주요 서비스」 (2026.12.14) · 뉴스 영상 보도'],
    ['기사', '디지털데일리 「모두의AI 사업설명회」 일문일답 (2026.7.21) · 「무료 이용의 함정」 (2026.7.16)'],
    ['기사', '동아일보 「앱 깔지 않아도 전화로 AI에게 묻는다」 (2026.12.14) — 연령별 AI 이용률'],
  ];
  R.forEach(([h, b], n) => {
    const y = 1.15 + n * 0.46;
    pill(s, h, 0.6, y + 0.06, 0.9, 0.32, C.goldDark, C.white, 11);
    text(s, b, { x: 1.7, y, w: 7.7, h: 0.44, fontSize: 11.5, valign: 'middle' });
  });
  keyline(s, '기능·일정은 출시 전날(12월 14일) 발표 기준 — 실제 서비스에서 바뀔 수 있음');
  notes(s, '오늘 자료는 공식 누리집, 출시 행사 발표, 그리고 12월 14일자 기사들을 바탕으로 만들었습니다. 출시 전날 발표 기준이라 실제 서비스에서는 조금씩 바뀔 수 있다는 점 참고해 주세요.');
}

// 마무리
{
  const s = pres.addSlide();
  PAGE++;
  darkPanel(s);
  img(s, L('logo-white'), 0.55, 0.75, 3.2, 0.8, { left: true });
  text(s, '기억할 세 가지', { x: 0.55, y: 1.75, w: 6, h: 0.5, fontSize: 24, fontFace: XB, color: C.white });
  const R = [['skt', '☎ 1532-1000 — 전화·문자로 일을 맡긴다'], ['kt', '📺 지니TV · ☎100 · 다음 — 생활 전문가 연결'], ['kakao', '💬 카카오톡 — 대화 안에서 예매·알림까지']];
  R.forEach(([k, t], i) => {
    const y = 2.45 + i * 0.75;
    s.addShape(S.ROUNDED_RECTANGLE, { x: 0.55, y, w: 1.6, h: 0.6, rectRadius: 0.08, fill: { color: C.white }, line: { color: C.gold, width: 1.2 } });
    img(s, SV[k].logo, 0.65, y + 0.06, 1.4, 0.48);
    text(s, t, { x: 2.35, y, w: 4.3, h: 0.6, fontSize: 14, fontFace: B, color: C.white, valign: 'middle' });
  });
  text(s, '무료 · 국산 AI · 답은 공식 기관에서 한 번 더 확인!', { x: 0.55, y: 4.8, w: 6.1, h: 0.4, fontSize: 14, fontFace: B, color: C.gold });
  notes(s, '정리하겠습니다. 에이닷올은 1532-1000, 전화와 문자로 일을 맡기는 AI. 이음큐브는 지니TV, 100번, 다음 포털에서 생활 전문가를 연결해 주는 AI. 톡톡박사는 카카오톡 대화 안에서 예매와 알림까지 해 주는 AI입니다. 셋 다 무료이고 국산 AI입니다. 다만 돈과 제도에 관한 답은 공식 기관에서 한 번 더 확인하세요. 오늘도 들어 주셔서 감사합니다. 필로소피AI였습니다.');
}

pres.writeFile({ fileName: OUT }).then(() => console.log('saved', OUT, PAGE, 'slides'));
