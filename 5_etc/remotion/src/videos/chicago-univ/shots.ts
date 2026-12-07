// videos/chicago-univ/shots.json 과 같은 샷 구성. from = SRT 큐 번호, 끝은 다음 샷의 시작.
// x.. = Pixabay 사진 / v.. = Pixabay 영상 / m.. = 전체 모션 장면 (시카고대 강연 이미지는 m-lecture 안에서 쓴다).
// vd = 영상 소재 길이(초), ss = 소재 앞부분 건너뛰기(초, 어두운 시작 구간 제거).
type K = 'image' | 'video' | 'motion';
export type Shot = { id: string; from: number; kind: K; vd?: number; ss?: number };
const v = (id: string, from: number, vd: number, ss = 0): Shot => ({ id, from, kind: 'video', vd, ss });
const m = (id: string, from: number): Shot => ({ id, from, kind: 'motion' });
const p = (id: string, from: number): Shot => ({ id, from, kind: 'image' });

export const SHOTS: Shot[] = [
  v('v01', 1, 10.5), p('x02', 5), p('x03', 7), v('v04', 9, 14.4), p('x05', 11), p('x06', 13),
  p('x07', 14), p('x08', 17), m('m-lecture', 19), m('m-three', 26), p('x10', 33), p('x10b', 35),
  p('x11', 37), p('x12', 40), m('m-four', 43), p('x14', 52), m('m-agents', 54), p('x16', 58),
  p('x17', 60), p('x18', 63), v('v19', 66, 14.9), p('x20', 71), p('x21', 76), m('m-cycle', 78),
  m('m-switch', 90), p('x24', 96), p('x24b', 99), p('x25', 103), p('x25b', 105), v('v26', 108, 14.7),
  m('m-report', 113), v('v28', 117, 10.0), m('m-process', 122), p('x30', 129), p('x31', 134), p('x31b', 137),
  v('v32', 139, 57.4, 1), p('x33', 145), p('x33b', 148), p('x34', 150), v('v35', 151, 8.0), p('x35b', 155),
  m('m-prob', 158), m('m-know', 165), p('x38', 177), p('x38b', 180), p('x38c', 183), p('x39', 185),
  p('x39b', 188), v('v40', 191, 25.0), p('x41', 196), m('m-reflect', 200), p('x43', 211), p('x43b', 214),
  p('x44', 217), p('x45', 221), m('m-compare', 230), p('x47', 236), p('x48', 239), p('x48b', 245),
  v('v49', 249, 12.0), p('x50', 254), m('m-flip', 259), m('m-lab', 267), v('v53', 274, 19.2), p('v53b', 279),
  p('x54', 283), p('x54b', 287), p('x55', 290), p('x56', 293), m('m-survey', 295), p('x58', 304),
  p('x58b', 307), m('m-summary', 310), p('x59c', 322), p('x60', 325), p('x60b', 328), p('x61', 331),
  p('x62', 337), v('v63', 340, 76.7), m('m-end', 344),
];
