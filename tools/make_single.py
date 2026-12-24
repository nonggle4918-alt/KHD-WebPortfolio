"""사이트 전체를 HTML 파일 하나로 묶는다(인터넷 없이 열리는 공유용 파일).
사용: python tools/make_single.py   →  dist/KHD-WebPortfolio.html
파이썬 3 기본 기능만 쓴다."""
import base64, mimetypes, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
MIME = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
        '.webp': 'image/webp', '.mp4': 'video/mp4', '.gif': 'image/gif'}

def read(rel):
    return (ROOT / rel).read_text(encoding='utf-8')

html = read('index.html')
# CSS·JS 파일 내용을 태그 안에 그대로 넣는다 (</script> 문자열이 끊기지 않게 처리)
html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">',
              lambda m: '<style>\n' + read(m.group(1)) + '\n</style>', html)
html = re.sub(r'<script src="(js/[^"]+)"(?: defer)?></script>',
              lambda m: '<script>\n' + read(m.group(1)).replace('</script', '<\\/script') + '\n</script>', html)

# assets/ 경로를 data URI로 바꾼다. 실제 있는 파일만 바꾸고, 없는 경로는 경고한다.
def inline(m):
    rel = m.group(2)
    f = ROOT / rel
    if not f.is_file():
        print('경고: 파일 없음 →', rel)
        return m.group(0)
    mime = MIME.get(f.suffix.lower()) or mimetypes.guess_type(f.name)[0] or 'application/octet-stream'
    return m.group(1) + f'data:{mime};base64,' + base64.b64encode(f.read_bytes()).decode() + m.group(3)
html = re.sub(r'(["\'])(assets/[^"\']+)(["\'])', inline, html)

out = ROOT / 'dist' / 'KHD-WebPortfolio.html'
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding='utf-8')
print(f'{out}  {out.stat().st_size / 1e6:.1f} MB')
