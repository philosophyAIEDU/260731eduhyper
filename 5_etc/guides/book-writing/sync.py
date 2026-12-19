# 두 컴퓨터에서 책 작업 잇기 — 원고 폴더(저장소 밖)와 저장소 안 사본을 맞춘다.
#   python 5_etc/guides/book-writing/sync.py save   # 작업 끝: 2_완성 영상/책 원고 → manuscript/ (그 뒤 커밋·푸시)
#   python 5_etc/guides/book-writing/sync.py load   # 작업 시작: (git pull 뒤) manuscript/ → 2_완성 영상/책 원고
# load 할 때 내용이 다른 로컬 파일은 지우지 않고 책 원고/_이전본/ 에 옮겨 둔다.
import hashlib
import shutil
import sys
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]                      # 260731eduhyper
LOCAL = ROOT / '2_완성 영상' / '책 원고'
REPO = HERE / 'manuscript'


def h(p):
    return hashlib.md5(p.read_bytes()).hexdigest()


def files(d):
    return {p.relative_to(d): p for p in d.rglob('*') if p.is_file() and '_이전본' not in p.parts and not p.name.startswith('~$')}


def copy(src, dst, backup=None):
    n = 0
    for rel, p in files(src).items():
        q = dst / rel
        if q.exists() and h(p) == h(q):
            continue
        if q.exists() and backup:
            b = backup / rel
            b.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(q), str(b))
        q.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(p, q)
        print('  ', rel)
        n += 1
    return n


if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else ''
    if mode == 'save':
        n = copy(LOCAL, REPO)
        print(f'save: {n}개 바뀜 → 이제 커밋·푸시')
    elif mode == 'load':
        LOCAL.mkdir(parents=True, exist_ok=True)
        n = copy(REPO, LOCAL, LOCAL / '_이전본' / datetime.now().strftime('%Y%m%d-%H%M'))
        print(f'load: {n}개 가져옴')
    else:
        print(__doc__ or 'save | load')
