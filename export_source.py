"""Build the read-only source browser and portable snapshot. No hosting credentials are exported."""
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run, check_output
from zipfile import ZipFile, ZIP_DEFLATED
from shutil import copyfile
import json

root = Path(__file__).resolve().parent
site = root / 'dist'
out = site / 'source'
out.mkdir(exist_ok=True)
paths = [
    'README.md', 'ROUND3.md', 'dist/BriefReady-Round-3.pdf', 'source.html', 'dist/index.html', 'dist/review.js', 'dist/app.js', 'dist/style.css',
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
        'commit','-qm','BriefReady workspace, example walkthrough and source browser')
    sha=git('rev-parse','HEAD')
    git('bundle','create',str(out/'BriefReady.bundle'),'main','HEAD')
    git('bundle','verify',str(out/'BriefReady.bundle'))
    with ZipFile(out/'BriefReady-source.zip','w',ZIP_DEFLATED) as z:
        for path in paths:
            z.write(repo / path,'BriefReady/'+path)

files = {}
for path in paths:
    file = root / path
    binary = file.suffix in ('.pdf', '.png', '.ttf', '.webp')
    files[path] = dict(size=file.stat().st_size, text=None if binary else file.read_bytes().decode("utf-8"))
# Keep code samples inert, including this template's own script closing tags.
payload = json.dumps(files, ensure_ascii=True).replace("<", r"\u003c")
page = (root / 'source.html').read_text(encoding="utf-8")
page = page.replace("@@SHA@@",sha[:10]).replace("@@SIZE@@",f"{(out/'BriefReady-source.zip').stat().st_size/1048576:.1f} MB")
(out/'index.html').write_text(page.replace("@@FILES@@",payload),encoding="utf-8")
for doc in ('README.md', 'ROUND3.md'):
    copyfile(root/doc, out/doc)
print('Snapshot',sha)
