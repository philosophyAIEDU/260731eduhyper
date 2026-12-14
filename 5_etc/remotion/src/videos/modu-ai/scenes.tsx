import React from 'react';
import type { CSSProperties } from 'react';
import { AbsoluteFill, Img, Loop, OffthreadVideo, staticFile } from 'remotion';
import { E, mx, pop, prog, slide, up } from '../../kit/anim';
import { Burst, Sparkles } from '../../kit/fx';
import type { IconName } from '../../kit/icons';
import { useT } from '../../kit/time';
import { Bubble, Chip, CORAL, FlipCard, FlowRow, GOLD, Head, Icon, Kin, MINT, SKY, StampText, Strike } from './gfx';
import { box } from './ui';
import type { ToSec } from './widgets';

// 모두의 AI 3가지 서비스 — 전체 화면 모션그래픽 장면들 (Pixabay 사진·영상 + 그래픽).
// A(n, off) = 큐 n 시작 + off 초. 화면 아래 130px 은 자막 자리라 비워 둔다.
// 서비스 이름은 반드시: SKT 에이닷올 · KT 이음큐브 · 카카오 톡톡박사

export type FullEl = React.FC<{ A: (n: number, off?: number) => number; Q: ToSec }>;

// ---------- 공용 부품 ----------------------------------------------------------------------
const VIDS: Record<string, number> = { hook: 33.3, apart: 15.3, data: 25, seoul: 8.3, hope: 46.4 };
const Photo: React.FC<{ src: string; s: number; pos?: string; dim?: number; side?: 'l' | 'r' | 'c' }> = ({ src, s, pos = '50% 50%', dim = 0.62, side = 'c' }) => {
  const t = useT();
  const k = prog(t, s - 0.6, 16, E.sine);
  const grad = side === 'l' ? `linear-gradient(90deg, rgba(10,9,16,${dim + 0.25}) 0%, rgba(10,9,16,${dim}) 45%, rgba(10,9,16,${dim - 0.25}) 100%)`
    : side === 'r' ? `linear-gradient(270deg, rgba(10,9,16,${dim + 0.25}) 0%, rgba(10,9,16,${dim}) 45%, rgba(10,9,16,${dim - 0.25}) 100%)`
      : `rgba(10,9,16,${dim})`;
  const st: CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${1.14 - 0.1 * k}) translateX(${(k - 0.5) * 18}px)` };
  const vd = VIDS[src];
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {vd ? (
        <Loop durationInFrames={Math.floor(vd * 30) - 2} layout="none">
          <OffthreadVideo src={staticFile(`modu-ai/img/${src}.mp4`)} muted style={st} />
        </Loop>
      ) : <Img src={staticFile(`modu-ai/img/${src}.jpg`)} alt="" style={st} />}
      <AbsoluteFill style={{ background: grad }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,.55) 100%)' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 70%, rgba(0,0,0,.55) 100%)' }} />
    </AbsoluteFill>
  );
};

/** 서비스 로고 (흰 바탕 칩). */
type Svc = 'skt' | 'kt' | 'kakao' | 'modu';
const LOGO: Record<Svc, string> = { skt: 'svc-skt-color', kt: 'svc-kt-color', kakao: 'svc-kakao-h', modu: 'logo-color' };
const RING: Record<Svc, string> = { skt: '#4B5FC1', kt: '#E0402E', kakao: '#FEE500', modu: '#9A81D5' };
export const Logo: React.FC<{ t: number; at: number; svc: Svc; x: number; y: number; w: number; h?: number; style?: CSSProperties }> = ({ t, at, svc, x, y, w, h = 120, style }) => (
  <div className="mdlogo" style={{ ...box(x, y, w, h), borderColor: RING[svc], boxShadow: `0 0 40px ${RING[svc]}66, 0 20px 50px rgba(0,0,0,.5)`, ...mx(pop(t, at)), ...style }}>
    <Img src={staticFile(`modu-ai/logo/${LOGO[svc]}.png`)} alt="" style={{ maxWidth: '82%', maxHeight: '70%', objectFit: 'contain' }} />
  </div>
);

const Disc: React.FC<{ t: number; at: number; x: number; y: number; icon: IconName; size?: number; color?: string; label?: string }> = ({ t, at, x, y, icon, size = 170, color = GOLD, label }) => (
  <div style={{ ...box(x, y, size), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, ...mx(pop(t, at)) }}>
    <div style={{ width: size, height: size, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: color, boxShadow: `0 0 50px ${color}77` }}>
      <Icon name={icon} color="#17131d" size={size * 0.55} />
    </div>
    {label && <div style={{ fontSize: Math.max(30, size * 0.19), fontWeight: 900, whiteSpace: 'nowrap', textAlign: 'center', textShadow: '0 4px 16px rgba(0,0,0,.8)' }}>{label}</div>}
  </div>
);

const PhoneRing: React.FC<{ t: number; at: number; x: number; y: number; size?: number; color?: string; label?: string; ring?: number }> = ({ t, at, x, y, size = 180, color = GOLD, label, ring = 2.4 }) => {
  const r = t - at;
  const shake = r > 0 && r < ring ? Math.sin(r * 38) * 9 * (1 - r / ring) : 0;
  return (
    <div style={{ ...box(x, y, size), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, ...mx(pop(t, at)) }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        {[0, 0.5, 1].map((d) => {
          const p = ((r - d) % 1.5) / 1.5;
          return r > d && r < ring + 1 ? <div key={d} style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `4px solid ${color}`, transform: `scale(${1 + p * 0.9})`, opacity: (1 - p) * 0.8 }} /> : null;
        })}
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 50px ${color}88`, transform: `rotate(${shake}deg)` }}>
          <svg viewBox="0 0 64 64" style={{ width: size * 0.52, height: size * 0.52 }} fill="#17131d">
            <path d="M20 6c2 0 4 1 5 3l4 9c1 2 0 4-1 6l-4 4c3 7 8 12 15 15l4-4c2-1 4-2 6-1l9 4c2 1 3 3 3 5v7c0 3-3 6-6 6C29 60 4 35 4 12c0-3 3-6 6-6z" />
          </svg>
        </div>
      </div>
      {label && <div style={{ fontSize: size * 0.19, fontWeight: 900, whiteSpace: 'nowrap', textShadow: '0 4px 16px rgba(0,0,0,.8)' }}>{label}</div>}
    </div>
  );
};

const Glass: React.FC<{ t: number; at: number; x: number; y: number; w: number; label?: string; color?: string; icon?: IconName; children: React.ReactNode; size?: number; enter?: 'up' | 'l' | 'r' | 'pop'; style?: CSSProperties }> = ({ t, at, x, y, w, label, color = GOLD, icon, children, size = 46, enter = 'up', style }) => {
  const en = enter === 'pop' ? pop(t, at) : enter === 'l' ? slide(t, at, -50) : enter === 'r' ? slide(t, at, 50) : up(t, at, 40);
  return (
    <div className="pkglass" style={{ ...box(x, y, w), borderColor: `${color}88`, ...mx(en), ...style }}>
      {label && <div className="pkg-l" style={{ color }}>{icon && <Icon name={icon} color={color} size={34} />}<span>{label}</span></div>}
      <div className="pkg-b" style={{ fontSize: size }}>{children}</div>
    </div>
  );
};

const Center: React.FC<{ t: number; at: number; y: number; size?: number; children: React.ReactNode; color?: string }> = ({ t, at, y, size = 60, children, color }) => (
  <div style={{ ...box(0, y, 1920), textAlign: 'center', fontSize: size, fontWeight: 900, letterSpacing: '-.035em', color, textShadow: '0 6px 30px rgba(0,0,0,.8)', ...mx(up(t, at, 26)) }}>{children}</div>
);

const Row: React.FC<{ t: number; at: number; x: number; y: number; w: number; n?: React.ReactNode; icon?: IconName; color?: string; size?: number; children: React.ReactNode }> = ({ t, at, x, y, w, n, icon, color = GOLD, size = 40, children }) => (
  <div className="pkrow" style={{ ...box(x, y, w), fontSize: size, borderColor: `${color}66`, ...mx(slide(t, at, -40)) }}>
    {n !== undefined && <b style={{ background: color, ...mx(pop(t, at + 0.06)) }}>{n}</b>}
    {icon && <Icon name={icon} color={color} size={size * 1.15} />}
    <span>{children}</span>
  </div>
);

/** 전화 화면 모형 (걸려 오는 번호). */
const CallCard: React.FC<{ t: number; at: number; x: number; y: number; num: string; who: string; color: string; note: string }> = ({ t, at, x, y, num, who, color, note }) => {
  const r = t - at;
  const shake = r > 0.4 && r < 2.6 ? Math.sin(r * 34) * 5 * (1 - r / 2.6) : 0;
  return (
    <div className="mdcall" style={{ ...box(x, y, 560, 440), borderColor: color, ...mx(up(t, at, 40), { tf: `rotate(${shake}deg)` }) }}>
      <small>수신 전화</small>
      <b style={{ color }}>{num}</b>
      <span>{who}</span>
      <div className="mdcall-btn"><i style={{ background: CORAL }} /><i style={{ background: MINT }} /></div>
      <em style={{ color, borderColor: color }}>{note}</em>
    </div>
  );
};

// ---------- 1. 오프닝 ------------------------------------------------------------------------
export const Hook: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="hook" s={A(1)} dim={0.6} />
      <div style={{ ...box(0, 80, 1920), textAlign: 'center', ...mx(up(t, A(1, 0.1), 16)) }}>
        <span className="gpill" style={{ fontSize: 36 }}><Icon name="clock" color="#17131d" size={38} />2026년 12월 15일 오전 10시 출시</span>
      </div>
      <Kin t={t} from={A(1, 0.4)} parts={[{ em: '모두의 AI' }, ' 3가지 서비스']} x={0} y={180} size={110} center w={1920} />
      <Logo t={t} at={A(3)} svc="skt" x={230} y={400} w={420} h={170} />
      <Logo t={t} at={A(3, 0.9)} svc="kt" x={750} y={400} w={420} h={170} />
      <Logo t={t} at={A(3, 1.8)} svc="kakao" x={1270} y={400} w={420} h={170} />
      {([['에이닷올 · SKT', 7, 230], ['이음큐브 · KT', 8, 750], ['톡톡박사 · 카카오', 9, 1270]] as [string, number, number][]).map(([s, q, x]) => (
        <div key={s} style={{ ...box(x, 595, 420), textAlign: 'center', fontSize: 40, fontWeight: 900, textShadow: '0 4px 16px rgba(0,0,0,.8)', ...mx(up(t, A(q), 16)) }}>{s}</div>
      ))}
      <Chip t={t} from={A(10)} text="한눈에 비교" icon="search" color={SKY} x={520} y={740} size={38} />
      <Chip t={t} from={A(11)} text="처음 쓰는 분을 위한 안내" icon="heart" color={MINT} x={900} y={740} size={38} />
      <Sparkles t={t} at={A(3, 1.8)} x={960} y={480} />
    </>
  );
};

// ---------- 2. 각 회사가 가장 잘하는 것 ---------------------------------------------------------
export const Who: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="telecom" s={A(12)} dim={0.72} />
      <Head t={t} from={A(12, 0.05)} parts={['각 회사가 ', { em: '가장 잘하는 것' }, '으로']} y={70} size={70} />
      <Logo t={t} at={A(12, 0.5)} svc="skt" x={150} y={200} w={480} h={130} />
      <Logo t={t} at={A(20)} svc="kt" x={720} y={200} w={480} h={130} />
      <Logo t={t} at={A(29)} svc="kakao" x={1290} y={200} w={480} h={130} />
      <PhoneRing t={t} at={A(17)} x={300} y={380} size={180} label="전화 · 문자 한 통" />
      <div style={{ ...box(720, 380, 480), display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
        {([['지니TV', 21, 'present'], ['고객센터 100번', 22, 'bell'], ['다음 포털 · 앱', 25, 'search']] as [string, number, IconName][]).map(([s, q, ic]) => (
          <span key={s} className="wchip" style={{ fontSize: 38, borderColor: '#E0402E', ...mx(pop(t, A(q))) }}><Icon name={ic} color={CORAL} size={40} />{s}</span>
        ))}
      </div>
      <StampText t={t} from={A(27)} text="이어 준다 = 이음" x={760} y={660} size={56} color={CORAL} />
      <Disc t={t} at={A(29, 0.6)} x={1440} y={380} size={180} icon="chat" color="#FEE500" label="카카오톡 대화창" />
      <div style={{ ...box(1290, 680, 480), textAlign: 'center', fontSize: 50, fontWeight: 900, color: GOLD, textShadow: '0 4px 16px rgba(0,0,0,.8)', ...mx(pop(t, A(31))) }}>톡! 톡톡박사</div>
    </>
  );
};

// ---------- 3. 계속 무료일까? ----------------------------------------------------------------
export const Cost: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="cost" s={A(73)} dim={0.66} />
      <Head t={t} from={A(73, 0.05)} parts={['앞으로도 ', { em: '계속 무료' }, '일까?']} y={70} size={74} />
      <FlowRow t={t} x={250} y={210} nodeW={380} gapW={70} h={140} size={42} nodes={[
        { text: '질문', at: A(78), icon: 'question' },
        { text: 'AI가 답한다', at: A(78, 0.8), icon: 'robot' },
        { text: '비용이 든다', at: A(79), icon: 'zap', hot: true },
      ]} />
      <Glass t={t} at={A(80)} x={150} y={440} w={780} label="기본 기능 (챗봇 · 공공 에이전트)" icon="check" color={MINT} size={52} enter="l">
        지금은 <span style={{ color: MINT }}>무료</span>
      </Glass>
      <Glass t={t} at={A(81)} x={990} y={440} w={780} label="회사별 특화 서비스" icon="question" color={CORAL} size={52} enter="r">
        나중에 <span style={{ color: CORAL }}>유료</span>일 수도
      </Glass>
      <Center t={t} at={A(87)} y={720} size={58}>그건 <span style={{ color: GOLD }}>지켜봐야 할 부분</span></Center>
    </>
  );
};

// ---------- 4. 각자 잘하는 걸 내세웠다 ---------------------------------------------------------
export const Gate: FullEl = ({ A }) => {
  const t = useT();
  const col = (svc: Svc, x: number, q: number, word: string, sub?: [string, number]) => (
    <>
      <Logo t={t} at={A(q)} svc={svc} x={x} y={190} w={460} h={120} />
      <div style={{ ...box(x, 330, 460), textAlign: 'center', fontSize: 64, fontWeight: 900, letterSpacing: '-.03em', textShadow: '0 6px 24px rgba(0,0,0,.8)', ...mx(up(t, A(q, 0.2), 20)) }}>{word}</div>
      {sub && <div style={{ ...box(x, 420, 460), textAlign: 'center', fontSize: 34, fontWeight: 800, color: '#d8d1e6', ...mx(up(t, A(sub[1]), 14)) }}>{sub[0]}</div>}
    </>
  );
  return (
    <>
      <Photo src="gate" s={A(177)} dim={0.6} />
      <Head t={t} from={A(177, 0.05)} parts={['각자 ', { em: '잘하는 걸' }, ' 내세웠다']} y={60} size={70} />
      <StampText t={t} from={A(179)} text="심플하다!" x={1460} y={60} size={58} color={GOLD} />
      {col('skt', 170, 182, '전화')}
      {col('kt', 730, 183, '지니TV', ['+ 쓰던 서비스 연결', 184])}
      {col('kakao', 1290, 185, '카톡')}
      <div style={{ ...box(170, 530, 1580), display: 'flex', justifyContent: 'space-between' }}>
        {([['셋 다 무료', 187, MINT], ['국산 AI 모델', 188, SKY], ['공공서비스 연결', 189, GOLD]] as [string, number, string][]).map(([s, q, c]) => (
          <span key={s} className="wchip" style={{ fontSize: 40, borderColor: c, ...mx(pop(t, A(q))) }}><Icon name="check" color={c} size={40} />{s}</span>
        ))}
      </div>
      <div style={{ ...box(360, 700, 1200) }}>
        <div className="goldpill" style={{ fontSize: 56, ...mx(pop(t, A(190))) }}>차이는 “어디서 부르냐”</div>
      </div>
    </>
  );
};

// ---------- 5. 앱 설치 없이, 번호 하나 ---------------------------------------------------------
export const Number1532: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="elder" s={A(199)} dim={0.68} side="l" />
      <Head t={t} from={A(199, 0.05)} parts={[{ em: '앱 설치 없이' }, ', 전화 한 통으로']} y={70} size={70} />
      <Logo t={t} at={A(199, 0.4)} svc="skt" x={130} y={210} w={360} h={110} />
      <PhoneRing t={t} at={A(203)} x={150} y={380} size={230} ring={3} />
      <div className="mdnum" style={{ ...box(470, 380), ...mx(pop(t, A(203, 0.3))) }}>1532-1000</div>
      <Bubble t={t} from={A(202)} text="어르신분들도 전화는 잘 쓰십니다" x={560} y={240} size={40} tail="b" />
      <Strike t={t} from={A(209)} strikeAt={A(210, 0.4)} text="앱 깔고 · 가입하고 · 채팅 치고" x={520} y={560} size={50} />
      <StampText t={t} from={A(206)} text="가장 많이 쓸 것 같아요" x={1180} y={700} size={52} color={GOLD} />
      <Chip t={t} from={A(212)} text="번호만 저장해 두면 끝" icon="pin" color={MINT} x={520} y={700} size={36} />
    </>
  );
};

// ---------- 6. AI 시대의 114 -----------------------------------------------------------------
export const Old114: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="oldphone" s={A(228)} dim={0.7} />
      <Head t={t} from={A(228, 0.05)} parts={[{ em: 'AI 시대의 114' }]} y={70} size={80} />
      <Glass t={t} at={A(229)} x={130} y={220} w={780} label="그때 그 114" icon="clock" color={SKY} size={40} enter="l">
        <div style={mx(up(t, A(233), 16))}>“○○극장 전화번호<br />좀 알려 주세요”</div>
        <div style={{ fontSize: 30, color: '#cfc8dc', marginTop: 12, ...mx(up(t, A(236), 14)) }}>→ 번호를 알려 준다</div>
      </Glass>
      <Glass t={t} at={A(238)} x={1010} y={220} w={780} label="에이닷올 = 114 + 에이전트" icon="robot" color={GOLD} size={40} enter="r">
        <div>“식당에 네 명<br />예약해 줘”</div>
        <div style={{ fontSize: 30, color: GOLD, marginTop: 12, ...mx(up(t, A(240), 14)) }}>→ 시키는 일을 처리한다</div>
      </Glass>
      <FlowRow t={t} x={190} y={620} nodeW={440} gapW={80} h={130} size={38} nodes={[
        { text: '전화 · 문자로 부탁', at: A(245), icon: 'bell' },
        { text: '에이전트가 처리', at: A(247), icon: 'robot' },
        { text: '결과를 통화 · 문자로', at: A(249), icon: 'chat', hot: true },
      ]} />
    </>
  );
};

// ---------- 7. 내 번호로 전화가 간다 ------------------------------------------------------------
export const MyNumber: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="incoming" s={A(264)} dim={0.72} side="r" />
      <Head t={t} from={A(264, 0.05)} parts={['상대에게 ', { em: '내 번호' }, '가 뜬다']} y={60} size={70} />
      <Chip t={t} from={A(264, 0.6)} text="피클과 비슷한 개념, 앱에서" icon="app" color={SKY} x={1260} y={78} size={32} />
      <CallCard t={t} at={A(272)} x={150} y={190} num="02-0000-0000" who="모르는 대표 번호" color={CORAL} note="조금 미심쩍다…" />
      <CallCard t={t} at={A(276)} x={760} y={190} num="010-○○○○-○○○○" who="내 이름 · 내 번호" color={MINT} note="어, 얘가 전화했네?" />
      <Bubble t={t} from={A(282)} text="🤖 그런데 AI가 말을 한다" x={1360} y={300} size={38} tail="b" />
      <Row t={t} at={A(287)} x={150} y={680} w={760} icon="heart" color={MINT} size={38}>받는 사람의 <em>거부감이 덜하다</em></Row>
      <Row t={t} at={A(289)} x={960} y={680} w={820} icon="bell" size={38}>나중에 <em>다시 전화해 확인</em>할 수 있다</Row>
    </>
  );
};

// ---------- 8. 실제 데이터로 답한다 ------------------------------------------------------------
export const RealData: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="apart" s={A(426)} dim={0.66} />
      <Head t={t} from={A(426, 0.05)} parts={[{ em: '실제 데이터' }, '로 답한다']} y={70} size={74} />
      <Glass t={t} at={A(426, 0.6)} x={130} y={220} w={780} label="챗GPT · 클로드 · 제미나이" icon="globe" color={SKY} size={42} enter="l">
        똑똑하지만<br />
        <span style={{ color: SKY, ...mx(up(t, A(434), 14)) }}>우리 생활 데이터는</span><br />
        <span style={{ ...mx(up(t, A(437), 14)) }}>잘 못 가져올 때가 많다</span>
      </Glass>
      <Glass t={t} at={A(438)} x={1010} y={220} w={780} label="이음큐브" icon="link" color={CORAL} size={42} enter="r">
        서비스의 <span style={{ color: GOLD }}>실제 데이터</span>를<br />가져와서 답한다
      </Glass>
      <div style={{ ...box(1010, 560, 780), display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {([['직방 · 실제 매물', 438.5, 'house'], ['콴다 · 문제 풀이', 442, 'student'], ['무신사 · 쇼핑', 449, 'heart']] as [string, number, IconName][]).map(([s, q, ic]) => (
          <span key={s} className="wchip" style={{ fontSize: 34, borderColor: GOLD, ...mx(pop(t, q === 438.5 ? A(438, 0.6) : A(q))) }}><Icon name={ic} color={GOLD} size={36} />{s}</span>
        ))}
      </div>
      <StampText t={t} from={A(441)} text="기대됩니다" x={300} y={650} size={64} color={GOLD} />
    </>
  );
};

// ---------- 9. AI의 핵심은 데이터 --------------------------------------------------------------
export const DataCore: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="data" s={A(475)} dim={0.5} />
      <Kin t={t} from={A(475, 0.1)} parts={['AI는 결국 ', { em: '데이터' }, '가 핵심']} x={0} y={110} size={96} center w={1920} />
      <FlipCard t={t} from={A(482)} flipAt={A(485)} a="그럴싸한 답" b="정확한 답" x={640} y={300} w={640} h={190} size={70} />
      <Chip t={t} from={A(486)} text="데이터에 기반한 답이어야" icon="check" color={MINT} x={700} y={560} size={40} />
      <Center t={t} at={A(488)} y={720} size={60}>기대가 됩니다, <span style={{ color: GOLD }}>이음큐브</span></Center>
    </>
  );
};

// ---------- 10. 편한 방식대로 -------------------------------------------------------------------
export const Taste: FullEl = ({ A }) => {
  const t = useT();
  const row = (q: number, y: number, who: string, svc: Svc, icon: IconName) => (
    <>
      <Row t={t} at={A(q)} x={180} y={y} w={1000} icon={icon} size={42}>{who}</Row>
      <div style={{ ...box(1230, y + 40, 90), fontSize: 70, fontWeight: 900, color: GOLD, ...mx(pop(t, A(q, 0.3))) }}>→</div>
      <Logo t={t} at={A(q, 0.5)} svc={svc} x={1340} y={y - 4} w={400} h={110} />
    </>
  );
  return (
    <>
      <Photo src="crowd" s={A(516)} dim={0.72} />
      <Head t={t} from={A(516, 0.05)} parts={['모두 ', { em: '같은 방식' }, '일 필요는 없다']} y={70} size={70} />
      <Chip t={t} from={A(523)} text="호불호가 갈릴 것 같아요" icon="heart" color={CORAL} x={180} y={200} size={36} />
      {row(529, 310, '카카오톡을 많이 쓴다면', 'kakao', 'chat')}
      {row(531, 470, '전화가 편하다면', 'skt', 'bell')}
      {row(533, 630, '생활 정보 데이터가 필요하다면', 'kt', 'house')}
    </>
  );
};

// ---------- 11. 쉽게 쓰도록 고민한 흔적 ---------------------------------------------------------
export const Korea: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="seoul" s={A(557)} dim={0.6} />
      <Head t={t} from={A(557, 0.05)} parts={['국민이 ', { em: '쉽게 쓰도록' }, ' 고민한 흔적']} y={70} size={70} />
      <Glass t={t} at={A(560)} x={130} y={240} w={780} label="해외 AI" icon="globe" color={SKY} size={44} enter="l">
        클로드 · 제미나이 · 챗GPT<br /><span style={{ color: SKY }}>물론 굉장히 좋다</span>
      </Glass>
      <Glass t={t} at={A(564)} x={1010} y={240} w={780} label="우리나라 모두의 AI" icon="users" color={GOLD} size={44} enter="r">
        누구나 <span style={{ color: GOLD }}>편하게 · 쉽게</span><br />쓸 수 있도록
      </Glass>
      <Center t={t} at={A(569)} y={620} size={56}>카톡 <span style={{ color: GOLD }}>톡톡박사</span>도 이렇게 쉽게</Center>
      <Sparkles t={t} at={A(569)} x={960} y={660} />
    </>
  );
};

// ---------- 12. 톡톡박사, 이게 눈에 간다 ------------------------------------------------------------
export const Pills: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="pills" s={A(590)} dim={0.74} side="l" />
      <Head t={t} from={A(590, 0.05)} parts={[{ em: '톡톡박사' }, ', 써 보면 편할 것 같은 기능']} y={70} size={66} />
      <Row t={t} at={A(593)} x={150} y={230} w={900} n={1} size={44}><em>한글 문서</em> 고치기</Row>
      <Row t={t} at={A(595)} x={150} y={360} w={900} n={2} size={44}><em>처방전 · 약봉투</em> 사진으로 묻기</Row>
      <Row t={t} at={A(603)} x={150} y={490} w={900} n={3} size={44}>찾고 · 고르고 · <em>결제 · 발급까지</em></Row>
      <Chip t={t} from={A(600)} text="어디까지나 개인적인 느낌입니다" icon="heart" color={SKY} x={1150} y={300} size={32} />
      <StampText t={t} from={A(607)} text="카톡 안에서 해결" x={1150} y={520} size={60} color={GOLD} />
    </>
  );
};

// ---------- 13. 카톡 안에서 다 해결 ----------------------------------------------------------------
export const InChat: FullEl = ({ A }) => {
  const t = useT();
  const col = (svc: Svc, x: number, q: number, text: React.ReactNode, c: string) => (
    <>
      <Logo t={t} at={A(q)} svc={svc} x={x} y={200} w={500} h={110} />
      <div className="pkglass" style={{ ...box(x, 330, 500), borderColor: `${c}88`, textAlign: 'center', ...mx(up(t, A(q, 0.3), 30)) }}>
        <div className="pkg-l" style={{ color: c, justifyContent: 'center' }}><Icon name="car" color={c} size={32} /><span>KTX 예매 · 결제</span></div>
        <div className="pkg-b" style={{ fontSize: 40 }}>{text}</div>
      </div>
    </>
  );
  return (
    <>
      <Photo src="chat" s={A(609)} dim={0.74} />
      <Head t={t} from={A(609, 0.05)} parts={[{ em: '카톡 안에서' }, ' 다 해결']} y={70} size={74} />
      {col('skt', 140, 610, '앱에 들어가서', SKY)}
      {col('kt', 710, 612, '아직 준비 중', CORAL)}
      {col('kakao', 1280, 613, <span style={{ color: GOLD }}>카톡 안에서 바로</span>, GOLD)}
      <Row t={t} at={A(617)} x={140} y={560} w={780} icon="users" size={38}><em>친구 추가</em>만 해 두면</Row>
      <Chip t={t} from={A(619)} text="어려우면 자녀분들이 도와주세요" icon="heart" color={MINT} x={980} y={580} size={34} />
      <Strike t={t} from={A(623)} strikeAt={A(624, 0.5)} text="다른 앱 설치 · 전화 걸기" x={140} y={710} size={46} />
      <Chip t={t} from={A(626)} text="생각보다 어르신들도 카톡을 꽤 쓰세요" icon="chat" color={GOLD} x={980} y={720} size={34} />
    </>
  );
};

// ---------- 14. 오프라인에서도 ---------------------------------------------------------------------
export const Store: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="store" s={A(682)} dim={0.72} />
      <Head t={t} from={A(682, 0.05)} parts={[{ em: '오프라인' }, '에서도 직접 도와준다']} y={70} size={70} />
      <Logo t={t} at={A(682, 0.4)} svc="kt" x={140} y={210} w={500} h={110} />
      <Glass t={t} at={A(682, 0.8)} x={140} y={340} w={500} label="KT 매장" icon="house" color={CORAL} size={38}>전국 매장에서<br />사용법 안내</Glass>
      <Logo t={t} at={A(689)} svc="skt" x={710} y={210} w={500} h={110} />
      <Glass t={t} at={A(689, 0.4)} x={710} y={340} w={500} label="SKT 매장" icon="house" color={SKY} size={38}>오프라인<br />매장이 있다</Glass>
      <Logo t={t} at={A(692)} svc="kakao" x={1280} y={210} w={500} h={110} />
      <Glass t={t} at={A(694)} x={1280} y={340} w={500} label="카카오 + LG" icon="link" color={GOLD} size={38}>LG유플러스 매장<br />LG전자 베스트샵</Glass>
      <FlowRow t={t} x={330} y={640} nodeW={360} gapW={70} h={120} size={40} nodes={[
        { text: '온라인', at: A(685), icon: 'globe' },
        { text: '오프라인', at: A(685, 0.6), icon: 'house' },
        { text: '시너지', at: A(686), icon: 'zap', hot: true },
      ]} />
    </>
  );
};

// ---------- 15. 입구가 여럿, 오늘 10시 ----------------------------------------------------------
export const Today: FullEl = ({ A }) => {
  const t = useT();
  const gates: [string, number][] = [['전화', 0], ['문자', 0.35], ['앱', 0.7], ['TV', 1.05], ['카카오톡', 1.4]];
  return (
    <>
      <Photo src="clock" s={A(778)} dim={0.74} side="r" />
      <Head t={t} from={A(778, 0.05)} parts={['세 서비스, ', { em: '부르는 입구' }, '가 다르다']} y={70} size={68} />
      <div style={{ ...box(140, 210, 1640), display: 'flex', gap: 18 }}>
        {gates.map(([s, d]) => <span key={s} className="wchip" style={{ fontSize: 42, borderColor: GOLD, ...mx(pop(t, A(783, d))) }}>{s}</span>)}
      </div>
      <Bubble t={t} from={A(787)} text="어떤 세대는 어떤 방식을 더 좋아할까?" x={140} y={360} size={40} tail="b" />
      <div className="mdnum" style={{ ...box(140, 540), fontSize: 120, ...mx(pop(t, A(798))) }}>오늘 오전 10시</div>
      <StampText t={t} from={A(798, 0.5)} text="내일 → 오늘!" x={1180} y={540} size={64} color={CORAL} />
      <Chip t={t} from={A(801)} text="써 보고 후기 남길게요" icon="pen" color={MINT} x={1180} y={720} size={36} />
    </>
  );
};

// ---------- 16. 정답은 하나가 아니다 ---------------------------------------------------------------
export const Road: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="road" s={A(831)} dim={0.55} />
      <Kin t={t} from={A(831, 0.1)} parts={['정답은 ', { em: '딱 하나' }, '가 아니에요']} x={0} y={170} size={100} center w={1920} />
      <div style={{ ...box(410, 380, 1100) }}>
        <div className="goldpill" style={{ fontSize: 52, ...mx(pop(t, A(832))) }}>지금은 무료 — 세 개 다 써 보기</div>
      </div>
      <Center t={t} at={A(834)} y={600} size={54}>손에 맞는 것, <span style={{ color: GOLD }}>입맛에 맞는 것</span></Center>
    </>
  );
};

// ---------- 17. 쓰기 전에 꼭 드리고 싶은 말 --------------------------------------------------------
export const Caution: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="caution" s={A(906)} dim={0.7} side="r" />
      <Head t={t} from={A(906, 0.05)} parts={['쓰기 전에 ', { em: '꼭 드리고 싶은 말' }]} y={70} size={70} />
      <Row t={t} at={A(908)} x={150} y={230} w={1100} n={1} size={44} color={CORAL}>AI는 확률로 답한다 → <em>틀릴 수 있다</em></Row>
      <Row t={t} at={A(912)} x={150} y={370} w={1100} n={2} size={44} color={SKY}><em>개인정보</em>는 가급적 넣지 않기</Row>
      <Row t={t} at={A(915)} x={150} y={510} w={1100} n={3} size={44}>지금은 무료, <em>앞으로는 지켜보기</em></Row>
      <StampText t={t} from={A(911)} text="꼭 기억!" x={1350} y={300} size={70} color={CORAL} />
    </>
  );
};

// ---------- 18. 잘 됐으면 좋겠다 ------------------------------------------------------------------
export const Hope: FullEl = ({ A }) => {
  const t = useT();
  return (
    <>
      <Photo src="hope" s={A(939)} dim={0.5} />
      <Kin t={t} from={A(939, 0.1)} parts={[{ em: '준비' }, '를 많이 하신 것 같아요']} x={0} y={130} size={92} center w={1920} />
      <Center t={t} at={A(941)} y={290} size={50}>각 회사가 <span style={{ color: GOLD }}>잘하는 것</span>을 내세워서</Center>
      <Logo t={t} at={A(941, 0.6)} svc="skt" x={290} y={420} w={420} h={130} />
      <Logo t={t} at={A(941, 1.0)} svc="kt" x={750} y={420} w={420} h={130} />
      <Logo t={t} at={A(941, 1.4)} svc="kakao" x={1210} y={420} w={420} h={130} />
      <Center t={t} at={A(944)} y={660} size={56}>많은 분들이 <span style={{ color: GOLD }}>AI로 도움</span>을 받으시길</Center>
      <Sparkles t={t} at={A(946)} x={960} y={700} />
    </>
  );
};

// ---------- 19. 엔드카드 -----------------------------------------------------------------------
export const End: FullEl = ({ A }) => {
  const t = useT();
  const rows: [Svc, string][] = [['skt', '☎ 1532-1000'], ['kt', 'TV “지니야” · ☎ 100'], ['kakao', '카톡에서 “톡톡박사”']];
  return (
    <>
      <Photo src="dawn" s={A(950)} dim={0.55} side="r" />
      <Img src={staticFile('characters/philosophy.png')} alt="" style={{ ...box(150, 230), height: 560, width: 'auto', filter: 'drop-shadow(0 18px 40px rgba(0,0,0,.6))', ...mx(up(t, A(950), 60), { tf: `translateY(${8 * Math.sin(t * 2)}px)` }) }} />
      <Kin t={t} from={A(950, 0.1)} parts={['다음 영상: ', { em: '세 서비스 직접 비교' }]} x={760} y={110} size={60} />
      {rows.map(([svc, s], i) => (
        <React.Fragment key={svc}>
          <Logo t={t} at={A(950, 0.4 + i * 0.4)} svc={svc} x={760} y={230 + i * 120} w={330} h={100} />
          <div style={{ ...box(1120, 255 + i * 120), fontSize: 40, fontWeight: 900, whiteSpace: 'nowrap', textShadow: '0 4px 16px rgba(0,0,0,.8)', ...mx(slide(t, A(950, 0.6 + i * 0.4), 30)) }}>{s}</div>
        </React.Fragment>
      ))}
      <div style={{ ...box(760, 620), display: 'flex', gap: 22 }}>
        <div className="cta" style={mx(pop(t, A(954)))}><Icon name="thumb" color="#1a1420" size={46} />좋아요</div>
        <div className="cta red" style={mx(pop(t, A(955)))}><Icon name="bell" color="#fff" size={46} />구독</div>
      </div>
      <Kin t={t} from={A(956)} parts={[{ em: '감사합니다' }]} x={760} y={770} size={70} />
      <Burst t={t} at={A(956)} x={960} y={780} n={26} power={0.9} seed="end" />
    </>
  );
};
