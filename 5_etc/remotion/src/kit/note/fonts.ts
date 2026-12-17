import { cancelRender, continueRender, delayRender, staticFile } from 'remotion';

// 나눔손글씨 펜 (SIL OFL 1.1, public/fonts/OFL-NanumPenScript.txt) — 손글씨 메모용.
// 본문은 kit/fonts.ts 의 Pretendard 를 그대로 씁니다.
const handle = delayRender('Loading Nanum Pen Script');
const face = new FontFace('NanumPen', `url(${staticFile('fonts/NanumPenScript-Regular.ttf')}) format('truetype')`);
face.load().then(() => { document.fonts.add(face); continueRender(handle); }).catch((err) => cancelRender(err));
