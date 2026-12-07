---
workflow: insight-video (Remotion 판)
flow: automation
message: "AI 시대의 교육은 With AI · Without AI · About AI 를 함께 엮어야 한다 (+ 리플렉션)"
destination: youtube
aspect: 1920x1080
language: ko
length: 1000s
style_preset: insight-cinematic (ai-thinking-build 와 같은 다크 + 금색)
---

## Intent

사용자 요청: "이번에는 실습 내용이 없으니, 제가 제공하는 화면은 다 덮어도 됩니다. 모션그래픽이랑 픽사베이 이미지로 다 덮어주세요.
랜더링까지 질문없이 해주고, 완성 영상을 깃헙 저장소 eduhyper에 올려주세요." / "시카고 대학교 이미지는 초반에 적절하게 써주세요"

## 원본 (`3_원본 보관/시카고 대학교/`)

- `시카고 대학교 영상.mp4` 999s — 화면은 대본 문서라 쓰지 않고 소리만 사용 (`remotion/public/chicago-univ/narration.m4a`).
- `시카고 대학교 이미지.png` — 오스본 교수 강연 유튜브 썸네일. 큐 19~25 (57~81s) `m-lecture` 장면에서 강연 소개 카드로 사용 (`public/chicago-univ/lecture.png`).
- `시카고 대학교 자막.srt` — **gemini apis 영상의 자막과 같은 파일**이라 쓰지 않았다.
  대신 원본 녹화에 박혀 있던 자막(검정 박스·흰 글씨)을 Windows OCR 로 읽어 `captions.srt` 351큐를 만들었다
  (`edit/capscan.py` → `edit/ocr.ps1` → `edit/mksrt.py`). 'AI'를 '시'로 읽는 오인식과 두 줄 자막만 교정.

## 구성 (샷 = `shots.json` / `src/videos/chicago-univ/shots.ts`, 장면 그래픽 = `beats.tsx`)

| 구간 | 큐 | 화면 |
| --- | --- | --- |
| 인트로 | 1–16 | 캠퍼스 항공 영상 · 강의실 · 노트북 · 새싹 · 시카고 야경 + 질문·VS 카드 |
| 01 세 가지 교육 방향 | 17–36 | 강연 썸네일 카드(m-lecture) · With/Without/About 3열(m-three) · 저울 |
| 02 With AI | 37–107 | 교수법 4가지(m-four) · AI 에이전트 6개 채점(m-agents) · 과제 순환(m-cycle) · AI 있는/없는 순간(m-switch) + 사진들 |
| 03 Without AI | 108–149 | 보고서 카드(m-report) · 글쓰기 과정 성장선(m-process) + 펜·노트·도서관 |
| 04 About AI | 150–184 | 확률적인 답(m-prob) · 아는 분야 vs 모르는 분야(m-know) |
| 05 수업에 적용하기 | 185–235 | STEP 1~3 사진 위 배지 · STEP 4 리플렉션(m-reflect) · 글 비교(m-compare) |
| 06 기술이 풍부한 시대의 교실 | 236–289 | 과거/지금 뒤집기(m-flip) · Writing Lab(m-lab) |
| 07 필로소피 한마디 | 290–343 | 설문조사(m-survey) · 정리(m-summary) · 지구 영상 |
| 엔드카드 | 344–351 | 캐릭터 · 뉴스레터 · 좋아요·구독 |

## 소재 출처

`edit/CREDITS.txt` — 유튜브 설명란용. Pixabay 원본은 저장소에 올리지 않는다.
