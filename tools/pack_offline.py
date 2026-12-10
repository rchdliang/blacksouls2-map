"""Build the single-file edition from the static site using Python 3."""
import base64
import json
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'offline' / 'blacksouls2-map.html'


def image_uri(relative_path):
    path = ROOT / relative_path
    return 'data:image/webp;base64,' + base64.b64encode(path.read_bytes()).decode('ascii')


def inline_script(match):
    filename = match.group(1)
    code = (ROOT / filename).read_text(encoding='utf-8')
    if filename == 'tile-layouts.js':
        prefix = 'const sceneArt = '
        if not code.startswith(prefix):
            raise ValueError('Unrecognized tile-layouts.js declaration')
        art = json.loads(code[len(prefix):].rstrip().removesuffix(';'))
        art['pages'] = [image_uri(page) for page in art['pages']]
        for scene in art['scenes'].values():
            scene['thumb'] = image_uri(scene['thumb'])
        code = prefix + json.dumps(art, ensure_ascii=False, separators=(',', ':')) + ';'
    return '<script>' + re.sub(r'</script', lambda _: r'<\/script', code, flags=re.I) + '</script>'


def main():
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    html = html.replace('<link rel="stylesheet" href="atlas.css">',
                        '<style>' + (ROOT / 'atlas.css').read_text(encoding='utf-8') + '</style>')
    html = re.sub(r'<script src="([^"]+)"></script>', inline_script, html)
    html = html.replace('<a href="offline/blacksouls2-map.html" download>下载离线版</a>',
                        '<a href="https://rchdliang.github.io/blacksouls2-map/">在线地图</a>')
    DEST.parent.mkdir(exist_ok=True)
    DEST.write_bytes(html.encode('utf-8'))
    print(f'{DEST.name}: {DEST.stat().st_size:,} bytes')


if __name__ == '__main__':
    main()
