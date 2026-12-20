"""Build the read-only source browser and portable snapshot. No hosting credentials are exported."""
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run, check_output
from zipfile import ZipFile, ZIP_DEFLATED
from shutil import copyfile
from html import escape

root = Path(__file__).resolve().parent
site = root / 'dist'
out = site / 'source'
out.mkdir(exist_ok=True)
paths = [
    'README.md', 'dist/index.html', 'dist/review.js', 'dist/app.js', 'dist/style.css',
    'dist/valley.webp', 'dist/origami.webp', 'dist/valley-mobile.webp', 'export_offline.py',
    'dist/fonts/Lora-OFL.txt', 'dist/fonts/Lora_400Regular.ttf','dist/fonts/Lora_400Regular_Italic.ttf', 'tests/review.test.js', 'export_source.py', 'dist/fonts/OFL.txt',
    'dist/fonts/DMSans_400Regular.ttf', 'dist/fonts/DMSans_700Bold.ttf', 'dist/finch.png'
]
with TemporaryDirectory() as directory:
    repo = Path(directory)
    for path in paths:
        (repo / path).parent.mkdir(parents=True, exist_ok=True)
        copyfile(root / path,repo / path)
    def git(*args):
        return check_output(['git',*args],cwd=repo).decode().strip()
    git('init','-q','-b','main')
    git('add','.')
    git('-c','user.name=Orbit Finch','-c','user.email=orbitfinch@users.noreply.local',
        'commit','-qm','BriefReady workspace with local artwork, dark mode and editable review')
    sha=git('rev-parse','HEAD')
    git('bundle','create',str(out/'BriefReady.bundle'),'main','HEAD')
    git('bundle','verify',str(out/'BriefReady.bundle'))
    with ZipFile(out/'BriefReady-source.zip','w',ZIP_DEFLATED) as z:
        for path in paths:
            z.write(repo / path,'BriefReady/'+path)

page="""<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>BriefReady · Source repository</title>
<link rel="stylesheet" href="../style.css"><link rel="icon" href="../finch.png">
<style>
.wrap,.top .wrap{max-width:970px}.bar a{text-decoration:none}main{padding-top:30px}h1{font:400 clamp(2.1rem,4vw,3rem)/1.25 Lora,serif;letter-spacing:-.05em} .scenery{opacity:.53}
h2{font-size:1.12rem;margin-bottom:12px}p{margin:9px 0 16px;color:var(--sub)}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.row a{text-decoration:none;font-size:.91rem;font-weight:bold;display:inline-flex;align-items:center}
.repo{margin:24px 0 32px;overflow:hidden}.info{background:#f1eefc;display:flex;gap:12px;justify-content:space-between;flex-wrap:wrap;color:#46349c}
.info,summary,.asset{padding:15px 20px}summary,.asset{border-top:1px solid var(--line);cursor:pointer;overflow-wrap:anywhere}
summary:hover{color:var(--purple);background:#fafaff}summary::marker{color:#8770dd}small{color:var(--sub);float:right;font-size:.84rem}
pre{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;padding:18px 20px;background:#fafbff;max-height:580px;overflow:auto;line-height:1.65;font-size:.9rem}
code{font: .88rem/1.6 monospace}details[open]>summary{color:var(--purple);font-weight:bold}.asset{display:block;text-decoration:none}
@media(max-width:540px){.wrap{width:91%}small{display:none}.asset,summary,.info{padding:12px}.bar .wordmark{font-size:1.1rem}}
</style></head><body class="builder"><div class="scenery" aria-hidden="true"></div><header class="top"><div class="wrap bar"><a class="wordmark" href="../"><img src="../finch.png" alt="">BriefReady</a>
<a href="../" class="outline">Brief builder</a></div></header>
<main class="wrap"><h1>Source repository</h1>
<p>Orbit Finch / BriefReady</p>
<div class="row"><a class="primary" href="BriefReady-source.zip" download>Download ZIP</a>
<a class="outline" href="BriefReady.bundle" download>Download Git bundle</a></div>
<div class="panel repo"><div class="info"><b>main</b><code>Snapshot · """+sha[:10]+"""</code></div>"""
for path in paths:
    file=root/path
    size='<small>'+str(round(file.stat().st_size/1024,1))+' KB</small>'
    if file.suffix in ('.png','.ttf','.webp'):
        page+='<a class="asset" href="../'+path[5:]+'" download>'+size+path+'</a>'
    else:
        page+='<details><summary>'+size+path+'</summary><pre tabindex="0">'+escape(file.read_text())+'</pre></details>'
page+='''</div><h2>Run locally</h2><p>Extract the ZIP and open <code>dist/index.html</code>. To keep the Git snapshot, download the bundle and run the following commands in the download folder.</p>
<pre>git clone BriefReady.bundle BriefReady
cd BriefReady
node --test tests/review.test.js</pre>
<footer>BriefReady by Orbit Finch</footer></main></body></html>'''
(out / 'index.html').write_text(page)
print('Snapshot',sha)
