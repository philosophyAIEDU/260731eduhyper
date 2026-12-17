#!/usr/bin/env node
// 효과 구간의 프레임을 빠짐없이 뽑아 10~30장씩 한 그림(contact sheet)으로 모은다.
// 편집 지침서 세팅 STEP 1 용 (guides/README.md).
//
//   node scripts/contact-sheet.mjs <영상> <시작> <끝> [출력폴더] [--cols 6] [--rows 5] [--width 320] [--fps N]
//
//   시작/끝: 초(62.5) 또는 분:초(1:02.5) 또는 시:분:초
//   --fps 를 주지 않으면 원본의 모든 프레임을 쓴다 (한 장도 빼지 않기).
//   훑어보기는 --fps 1, 크게 보기는 --cols 3 --rows 3 --width 640.
//   각 칸 왼쪽 위에 원본 영상 기준 시각이 찍힌다.
//
// ffmpeg 찾는 순서: 환경변수 FFMPEG → PATH 의 ffmpeg. (Remotion 번들 ffmpeg 는 tile 필터가 없어 못 쓴다)

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { join, resolve, basename, extname } from 'node:path';


function usage(msg) {
  if (msg) console.error(`오류: ${msg}\n`);
  console.error('사용법: node scripts/contact-sheet.mjs <영상> <시작> <끝> [출력폴더] [--cols 6] [--rows 5] [--width 320] [--fps N]');
  process.exit(1);
}

const pos = [];
const opt = { cols: 6, rows: 5, width: 320, fps: 0 };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith('--')) {
    const k = a.slice(2);
    if (!(k in opt)) usage(`모르는 옵션 ${a}`);
    opt[k] = Number(argv[++i]);
    if (!Number.isFinite(opt[k])) usage(`${a} 값이 숫자가 아님`);
  } else pos.push(a);
}
if (pos.length < 3) usage();

const toSec = (s) => {
  const p = String(s).split(':').map(Number);
  if (p.some((n) => !Number.isFinite(n))) usage(`시각 형식이 잘못됨: ${s}`);
  return p.reduce((acc, n) => acc * 60 + n, 0);
};

const video = resolve(pos[0]);
const start = toSec(pos[1]);
const end = toSec(pos[2]);
if (!existsSync(video)) usage(`영상이 없음: ${video}`);
if (!(end > start)) usage('끝 시각이 시작보다 커야 함');
const out = resolve(pos[3] ?? join('frames', `${basename(video, extname(video))}_${start}-${end}`));
mkdirSync(out, { recursive: true });

function findFfmpeg() {
  // tile·drawtext 필터가 있는 정식 ffmpeg 가 필요하다 (Remotion 번들 ffmpeg 에는 없다).
  const cands = [process.env.FFMPEG, 'ffmpeg'].filter(Boolean);
  for (const c of cands) {
    const r = spawnSync(c, ['-hide_banner', '-filters'], { encoding: 'utf8' });
    if (r.status === 0 && / tile /.test(r.stdout)) return c;
  }
  usage('tile 필터가 있는 ffmpeg 를 찾지 못함. 설치: winget install Gyan.FFmpeg.Shared (설치 뒤 창을 새로 연다)\n' +
    '      또는 FFMPEG 환경변수에 ffmpeg.exe 경로를 지정하세요.');
}

function fontFile() {
  const c = [
    'C:/Windows/Fonts/consola.ttf',
    'C:/Windows/Fonts/arial.ttf',
    '/System/Library/Fonts/Supplemental/Arial.ttf',
    '/System/Library/Fonts/Helvetica.ttc',
    '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
  ];
  return c.find((f) => existsSync(f));
}

const ffmpeg = findFfmpeg();
const per = opt.cols * opt.rows;
// drawtext 가 없는 빌드면 칸에 시각을 못 찍으므로 파일 이름에 시트 시작 시각을 넣는다.
const hasDrawtext = / drawtext /.test(spawnSync(ffmpeg, ['-hide_banner', '-filters'], { encoding: 'utf8' }).stdout ?? '');
const font = hasDrawtext ? fontFile() : undefined;
const filters = [];
if (opt.fps > 0) filters.push(`fps=${opt.fps}`);
filters.push(`scale=${opt.width}:-2`);
if (font) {
  const ff = font.replace(/\\/g, '/').replace(/:/g, '\\:');
  filters.push(
    `drawtext=fontfile='${ff}':text='%{pts\\:hms}':x=6:y=6:fontsize=${Math.max(12, Math.round(opt.width / 18))}:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=4`,
  );
}
filters.push(`tile=layout=${opt.cols}x${opt.rows}:padding=4:margin=4:color=white`);

const prefix = `t${String(start).replace('.', '_')}`;
for (const f of readdirSync(out)) if (f.startsWith(prefix + '_') && f.endsWith('.jpg')) rmSync(join(out, f));
const args = [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-ss', String(start), '-to', String(end), '-copyts',
  '-i', video,
  '-vf', filters.join(','),
  '-fps_mode', 'passthrough',
  '-q:v', '3',
  join(out, `${prefix}_%03d.jpg`),
];
const r = spawnSync(ffmpeg, args, { stdio: ['ignore', 'inherit', 'inherit'] });
if (r.status !== 0) {
  console.error('ffmpeg 실패 (위 메시지 참고).');
  process.exit(r.status ?? 1);
}
const sheets = readdirSync(out).filter((f) => f.startsWith(prefix + '_') && f.endsWith('.jpg')).sort();
if (!font) {
  // 시트 i 의 첫 칸 시각 = 시작 + i × 칸수 / fps. 원본 fps 는 ffmpeg -i 출력에서 읽는다.
  const info = spawnSync(ffmpeg, ['-hide_banner', '-i', video], { encoding: 'utf8' }).stderr ?? '';
  const fps = opt.fps > 0 ? opt.fps : Number(info.match(/([\d.]+) fps/)?.[1] ?? 30);
  sheets.forEach((f, i) => {
    const t = (start + (i * per) / fps).toFixed(2);
    renameSync(join(out, f), join(out, f.replace(/\.jpg$/, `_from${t}s.jpg`)));
  });
  console.log(`(이 ffmpeg 에는 drawtext 가 없어 칸마다 시각을 찍지 못함. 파일 이름의 fromN s = 시트 첫 칸 시각, 칸은 왼쪽→오른쪽·위→아래로 1/${fps}초씩)`);
}
console.log(`${sheets.length}장 저장 (${per}칸씩, ${start}s–${end}s${opt.fps ? `, ${opt.fps}fps` : ', 모든 프레임'}) → ${out}`);
