#!/usr/bin/env node
// 편집 지침서 점검 — 어떤 형식의 지침서가 확정돼 있는지, 1_작업할 영상 에 무엇이 들어왔는지 보여 준다.
// 세션 시작 때 .claude/settings.json 훅이 자동으로 실행한다 (CLAUDE.md 0번).
//
//   node 5_etc/scripts/guide-check.mjs        (어디서 실행해도 된다)
//
// 실패해도 세션을 막지 않도록 항상 exit 0.

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

try {
  const etc = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const root = resolve(etc, '..');
  const guidesDir = join(etc, 'guides');
  const inbox = join(root, '1_작업할 영상');

  const guides = [];
  if (existsSync(guidesDir)) {
    for (const d of readdirSync(guidesDir)) {
      if (d.startsWith('_') || d === 'prompts') continue;
      const g = join(guidesDir, d, 'GUIDE.md');
      if (!existsSync(g)) continue;
      const head = readFileSync(g, 'utf8').slice(0, 800);
      const field = (k) => (head.match(new RegExp(`^${k}:\\s*([^#\\r\\n]*)`, 'm'))?.[1] ?? '').trim();
      guides.push({ dir: d, status: field('status') || 'draft', updated: field('updated') });
    }
  }
  const ok = guides.filter((g) => g.status === 'confirmed');
  const draft = guides.filter((g) => g.status !== 'confirmed');

  let files = [];
  if (existsSync(inbox)) {
    const walk = (dir, depth) => {
      for (const f of readdirSync(dir)) {
        const p = join(dir, f);
        const s = statSync(p);
        if (s.isDirectory()) { if (depth < 2) walk(p, depth + 1); }
        else if (/\.(mp4|mov|mkv|m4a|mp3|wav|srt|txt)$/i.test(f)) files.push({ p: p.slice(inbox.length + 1), t: s.mtimeMs });
      }
    };
    walk(inbox, 0);
    files.sort((a, b) => b.t - a.t);
  }

  const L = [];
  L.push('[편집 지침서 점검 — CLAUDE.md 0번]');
  L.push(`확정된 지침서: ${ok.length ? ok.map((g) => `${g.dir}${g.updated ? ` (${g.updated})` : ''}`).join(', ') : '없음'}`);
  if (draft.length) L.push(`작성 중(draft): ${draft.map((g) => g.dir).join(', ')} — 사용자 확인 전이라 편집 근거로 쓰지 않는다`);
  if (files.length) {
    L.push(`1_작업할 영상: ${files.length}개 파일 — 최근 ${files.slice(0, 5).map((f) => f.p).join(' · ')}`);
  } else if (existsSync(inbox)) {
    L.push('1_작업할 영상: 비어 있음');
  }
  L.push('규칙: 영상 편집·모션그래픽 요청이 오면 먼저 그 영상의 형식에 맞는 confirmed 지침서가 있는지 본다.');
  L.push('      있으면 GUIDE.md 를 끝까지 읽고 그대로 편집. 없으면 편집하지 말고 5_etc/guides/README.md 의 6단계 세팅부터 한다.');
  console.log(L.join('\n'));
} catch (e) {
  console.log(`[편집 지침서 점검] 점검 스크립트 오류(${e.message}). CLAUDE.md 0번 규칙은 그대로 따른다.`);
}
process.exit(0);
