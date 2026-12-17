import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Arrow, BigNum, Brand, Chapter, Circle, Divider, Headline, InkWipe, Mark, N, NScene, Paper, Pen, Philosopher, Phone, Tile, Underline } from '../../kit/note';

// 노트 테마 견본 (36초, 소리 없음) — 다음 영상은 이 파일을 복사해서 시작합니다.
// 실제 영상에서는 초 대신 자막 큐 번호에 맞춥니다: const { T } = timing(cues); <NScene s={T(12)} e={T(15)}> …
// (kit/time.tsx 의 timing(), kit/srt.ts 의 loadSrt() 를 그대로 씀 — remotion/NOTE-THEME.md 참고)

export const DUR = 36;

export const NoteDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // 챕터는 장면 바깥(전체 레이어)에 둡니다 — 같은 챕터 안에서는 깜박이지 않게.
  const chap = t < 12 ? ['01', '들어가며', 0.4] : t < 24 ? ['02', '쓰는 법', 12.2] : ['03', '정리', 24.2];

  return (
    <AbsoluteFill style={{ background: N.paper }}>
      <Paper t={t} />
      <Brand />
      <Chapter key={chap[0] as string} t={t} at={chap[2] as number} no={chap[0] as string} label={chap[1] as string} />

      {/* 1. 제목 — 한 문장 + 형광펜 + 손글씨 + 캐릭터 등장 */}
      <NScene s={0} e={6} name="1 제목">{(t) => <>
        <Headline t={t} at={0.3} y={330} size={96} parts={['AI 에이전트, ', { b: '알고' }, ' 쓰자']} />
        <Underline t={t} at={1.3} x={760} y={470} w={400} />
        <Pen t={t} at={1.8} x={960} y={560} text="남들이 쓰니까 쓰기 전에" size={64} color={N.navy} />
        <Philosopher t={t} at={2.4} side="right" emote={{ at: 3.0, mark: '!' }} />
      </>}</NScene>

      {/* 2. 셋 비교 — 아이콘 타일 3개가 차례로, 하나에 황금 동그라미 */}
      <NScene s={6} e={12} name="2 세 가지">{(t) => <>
        <Headline t={t} at={6.2} parts={['같은 부탁을 ', { b: '세 가지 AI' }, '에게']} />
        <Pen t={t} at={6.9} x={960} y={210} text="똑같이 맡겨 봤습니다" size={56} color={N.goldDeep} />
        <Tile t={t} at={7.4} x={560} y={540} icon="chat" label="챗봇형" />
        <Tile t={t} at={7.7} x={960} y={540} icon="robot" label="에이전트형" tone="gold" />
        <Tile t={t} at={8.0} x={1360} y={540} icon="search" label="검색형" tone="mist" />
        <Circle t={t} at={9.0} x={790} y={405} w={340} h={335} />
        <Arrow t={t} at={9.8} x={1110} y={760} w={180} h={100} flip />
        <Pen t={t} at={10.2} x={1290} y={800} text="직접 행동하는 건 이쪽" size={50} align="left" />
      </>}</NScene>

      {/* 3. 휴대폰 — 말풍선이 차례로 올라옴, 캐릭터는 왼쪽에서 반응 */}
      <NScene s={12} e={18} name="3 폰 화면">{(t) => <>
        <InkWipe t={t} at={11.6} />
        <Headline t={t} at={12.3} parts={['늘 쓰던 ', { b: '메신저에서' }, ' 바로 맡기고']} />
        <Phone t={t} at={12.8} x={1060} y={230} title="AI 비서" bubbles={[
          { at: 13.6, me: true, text: '토요일 6시, 4명 자리 있는지 물어봐 줘' },
          { at: 14.6, text: '식당에 전화해 볼게요. 결제 전에는 꼭 다시 여쭤볼게요.' },
          { at: 15.8, text: '6시 자리 있어요. 예약할까요?' },
        ]} />
        <Philosopher t={t} at={13.2} side="left" size={400} say={{ at: 15.0, text: '결정은 내가!' }} />
      </>}</NScene>

      {/* 4. 큰 숫자 */}
      <NScene s={18} e={24} name="4 숫자">{(t) => <>
        <Headline t={t} at={18.2} parts={['이용자 ', { b: '100만 명' }, ' 돌파']} />
        <BigNum t={t} at={18.8} x={960} y={360} n={100} suffix="만 명" label="월간 활성 이용자 · 회사 발표 기준" />
        <Arrow t={t} at={20.4} x={1230} y={300} w={170} h={100} />
        <Pen t={t} at={20.8} x={1410} y={250} text="한 달 새 17배!" size={68} color={N.goldDeep} align="left" />
      </>}</NScene>

      {/* 5. 좌우 비교 — 손으로 그은 구분선 + 체크/엑스 */}
      <NScene s={24} e={30} name="5 비교">{(t) => <>
        <InkWipe t={t} at={23.6} />
        <Headline t={t} at={24.3} parts={['챗봇은 ', { g: '답하고' }, ', 에이전트는 ', { b: '행동합니다' }]} />
        <Pen t={t} at={24.9} x={520} y={300} text="챗봇" size={70} />
        <Pen t={t} at={25.1} x={1400} y={300} text="에이전트" size={70} color={N.goldDeep} />
        <Divider t={t} at={25.0} x={948} y={300} h={560} />
        <Mark t={t} at={25.6} x={290} y={460} text="글로 답해 준다" />
        <Mark t={t} at={26.0} x={290} y={560} ok={false} text="전화는 내가 건다" />
        <Mark t={t} at={26.6} x={1130} y={460} text="직접 전화를 건다" />
        <Mark t={t} at={27.0} x={1130} y={560} text="결과를 보고한다" />
        <Underline t={t} at={27.8} x={1130} y={640} w={420} />
        <Pen t={t} at={28.2} x={1340} y={700} text="그래서 검토는 내 몫" size={54} color={N.navy} />
      </>}</NScene>

      {/* 6. 맺음 — 브랜드 메시지 */}
      <NScene s={30} e={36} name="6 맺음">{(t) => <>
        <Headline t={t} at={30.3} y={300} size={80} parts={['도구는 바뀌어도\n', { b: '생각하는 힘' }, '은 남습니다']} />
        <Pen t={t} at={31.6} x={960} y={560} text="필로소피 AI 교육" size={66} color={N.goldDeep} />
        <Philosopher t={t} at={31.0} side="right" emote={{ at: 32.0, mark: '♪' }} />
      </>}</NScene>
    </AbsoluteFill>
  );
};
