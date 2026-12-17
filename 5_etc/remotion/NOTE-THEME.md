# 노트 테마 (Note) — 깔끔하지만 임팩트 있는 설명형 모션그래픽

흰 노트 위에 **한 문장씩 써 내려가는** 스타일입니다. 색은 **네이비 + 황금색**, 글자는 **진한 네이비**.
견본: `src/videos/note-demo/index.tsx` (36초) — `npm run studio` 에서 `note-demo` 를 열어 보세요.

## 이 테마의 원칙

| 원칙 | 어떻게 |
| --- | --- |
| 한 화면 = 한 문장 | 위쪽 가운데 `Headline` 한 줄. 말하는 문장이 곧 디자인 |
| 핵심어는 하나만 | `{ b: '핵심어' }` → 굵게 + 황금 형광펜이 그어짐 |
| 여백이 임팩트 | 그림 요소는 한 화면에 1~3개. 화면의 절반 이상은 비워 둔다 |
| 판서 느낌 | 보충 설명은 손글씨(`Pen`) — 왼쪽부터 써지듯 나타남 |
| 펜으로 그리기 | 밑줄 `Underline` · 동그라미 `Circle` · 화살표 `Arrow` · 구분선 `Divider` 가 그려지며 등장 |
| 색은 정보에만 | 배경·글자는 차분하게, 황금색은 "여기 보세요" 에만 |
| 캐릭터는 리액션 | 필로소피 캐릭터가 가장자리에서 고개를 내밀고 `!` `?` `♪` 나 말풍선으로 반응 |
| 짧고 분명한 움직임 | 등장은 0.3~0.6초 스프링. 회전·카메라 이동은 쓰지 않는다 |

## 색 (`src/kit/note/palette.ts`)

| 이름 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `N.ink` | `#14213D` | 모든 글자, 선 |
| `N.navy` | `#1F3A68` | 아이콘 타일, 휴대폰 테두리, 챕터 번호 바탕 |
| `N.gold` | `#D4A017` | 밑줄·동그라미·화살표, 큰 숫자, 강조 타일 |
| `N.goldDeep` | `#A87C0A` | 흰 바탕 위 황금색 **글자** (밝은 금색은 글자로 읽기 어려움) |
| `N.goldSoft` | `#FFE9A8` | 형광펜 |
| `N.paper` | `#FBF8F1` | 배경 (옅은 노트 점 격자) |

## 부품 (`src/kit/note/index.tsx`)

모든 부품은 `t`(영상 전체 기준 초)와 `at`(등장 시각)을 받습니다.

```tsx
<NScene s={6} e={12} name="2 세 가지">{(t) => <>
  <Headline t={t} at={6.2} parts={['같은 부탁을 ', { b: '세 가지 AI' }, '에게']} />
  <Pen t={t} at={6.9} x={960} y={210} text="똑같이 맡겨 봤습니다" color={N.goldDeep} />
  <Tile t={t} at={7.4} x={560} y={540} icon="chat" label="챗봇형" />
  <Circle t={t} at={9.0} x={815} y={400} w={290} h={300} />
</>}</NScene>
```

| 부품 | 하는 일 |
| --- | --- |
| `NScene s e` | 장면 하나 (앞뒤 0.3초 페이드, Studio 타임라인에 블록으로 보임) |
| `Paper` · `Brand` · `Chapter` | 배경 · 오른쪽 위 채널명 · 왼쪽 위 챕터 칩 (장면 바깥에 둠) |
| `Headline parts y size` | 위쪽 한 문장. 조각: `'글자'` · `{ b: '핵심어' }` 형광펜 · `{ g: '단어' }` 황금 글자. `\n` 으로 줄바꿈 |
| `Pen text x y size color align` | 손글씨 메모 (나눔손글씨 펜) |
| `Underline` `Circle` `Arrow(flip)` `Divider` | 펜으로 그려지는 선 (x y w h 로 자리와 크기) |
| `Tile icon/text label tone` | 아이콘 타일. tone: `navy`(기본) · `gold` · `mist`. 아이콘 이름은 `kit/icons.ts` |
| `Phone title bubbles` | 휴대폰 화면, 말풍선이 차례로 (`me: true` 는 내가 보낸 말) |
| `BigNum n suffix label` | 황금색 숫자가 세어 올라감 |
| `Mark text ok` | 체크(황금) / 엑스(회색) 한 줄 |
| `Philosopher side say emote out` | 캐릭터. `say={{ at, text }}` 말풍선, `emote={{ at, mark: '!' }}`, `out` 퇴장 시각 |
| `InkWipe at` | 챕터가 바뀔 때 황금·네이비 붓질 전환 (장면 시작 0.4초 전쯤) |

화면 좌표는 1920×1080 기준입니다. 가운데는 x=960.

## 실제 영상 만들기 (내레이션 + 자막)

1. `public/<영상>/` 에 `captions.srt` 와 `narration.m4a` 를 둔다 (README 의 '오디오 준비').
2. `src/videos/note-demo/` 를 `src/videos/<영상>/` 로 복사한다.
3. 초 대신 **자막 큐 번호**로 시각을 정한다 — 기존 키트의 `timing()` 을 그대로 씁니다.

```tsx
import { Audio, staticFile, type CalculateMetadataFunction } from 'remotion';
import { type Cue, loadSrt } from '../../kit/srt';
import { timing } from '../../kit/time';

export type Props = { cues: Cue[] };
export const calculateMetadata: CalculateMetadataFunction<Props> = async ({ props }) => ({
  props: { ...props, cues: await loadSrt('<영상>/captions.srt') },
});

export const MyVideo: React.FC<Props> = ({ cues }) => {
  const { T, TE } = timing(cues);            // T(12) = 12번 자막 시작 초, TE(12) = 끝 초
  …
  <Audio src={staticFile('<영상>/narration.m4a')} />
  <NScene s={T(12)} e={T(15)} name="…">{(t) => <>
    <Headline t={t} at={T(12, 0.2)} parts={[…]} />
    <Tile t={t} at={T(13)} … />
  </>}</NScene>
};
```

4. `src/Root.tsx` 에 `<Composition>` 을 추가한다 (`note-demo` 항목 참고, `defaultProps={{ cues: [] }}` 와 `calculateMetadata`).
5. 스틸로 확인: `node scripts/stills.mjs <영상> 3,10,20 out/stills`

### 장면을 짤 때의 요령

- 문장(자막 큐) 하나가 바뀔 때마다 요소를 **하나씩** 더한다. 한꺼번에 띄우지 않는다.
- 같은 장면이 8초를 넘기면 둘로 나눈다.
- 핵심어 형광펜은 한 문장에 하나. 황금 동그라미/밑줄은 한 장면에 하나.
- 캐릭터는 2~3장면에 한 번만. 매번 나오면 리액션의 힘이 빠진다.
- 앱·서비스 로고는 `Tile` 대신 `<Img>` 로 넣되, 공식 로고만 쓴다.

## 글꼴

- 본문: Pretendard (기존 `kit/fonts.ts`)
- 손글씨: 나눔손글씨 펜 `public/fonts/NanumPenScript-Regular.ttf` (SIL OFL 1.1, `public/fonts/OFL-NanumPenScript.txt`)
