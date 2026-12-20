"""Create one portable HTML file from the browser app and its bundled resources."""
import base64
from pathlib import Path
import re
import sys

dist = Path(__file__).resolve().parent / "dist"
output = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("BriefReady-Offline.html")
mime_types = {".ttf": "font/ttf", ".png": "image/png", ".webp": "image/webp"}


def inline(path):
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    return "data:" + mime_types[path.suffix] + ";base64," + data


html = (dist / "index.html").read_text(encoding="utf-8")
css = (dist / "style.css").read_text(encoding="utf-8")
html = html.replace('<link rel="icon" href="finch.png">','<meta name="theme-color" content="#6747e6">')
html = html.replace('href="source/"','href="https://briefready-orbitfinch.aptcashew16.chatgpt.site/source/"')
for name in ("finch.png","origami.webp"):
    html = html.replace('src="'+name+'"','src="'+inline(dist/name)+'"')
css = re.sub(r"url\(([^)]+)\)", lambda m:"url("+inline(dist / m.group(1))+")",css)
license_text = '\n'.join(f.read_text(encoding="utf-8") for f in sorted((dist / "fonts").glob("*OFL.txt")))
html = html.replace('<link rel="stylesheet" href="style.css">','<style>/*\n'+license_text+'\n*/\n'+css+'</style>')
for file in ("review.js","app.js"):
    html = html.replace('<script src="'+file+'" defer></script>',"")
    html = html.replace('</body>','<script>\n'+(dist / file).read_text(encoding="utf-8")+'\n</script>\n</body>')
assert not re.search(r'(?:src="|url\()(?!data:)',html)
assert html.count("<script>")==2 and html.count("data:image/webp;base64,")==3
output.write_text(html.replace("BriefReady · Brief builder","BriefReady · Offline brief builder"),encoding="utf-8")
print(output,output.stat().st_size)

