"""Rebuild the whole Module III layer (ling285/module3/ and modern/module3.js) from its sources.

The locked studio files cover Lectures 01 to 18. This script runs the standard builders on a
working copy that temporarily includes Lectures 19 and 21, moves their parts into the Module
III layer, and then restores every locked file to its committed version. It stops if any
earlier lecture would change. Lecture 20, which repeats the Lecture 19 slides, is then added
to the layer by add_lecture20.py.

Run from the repository root:  python3 ling285/authoring/module3/build_layer.py
It needs LibreOffice and Tesseract for the deck extraction. Add --stages to re-render the click states.
"""
from pathlib import Path
import json,os,subprocess,sys
HERE=Path(__file__).resolve().parent;A=HERE.parent;ROOT=A.parent;REPO=ROOT.parent
LECTURES=[19,21]   # built by the standard builders. Lecture 20 repeats Lecture 19 and is added by add_lecture20.py
ENTRIES=[{'key':f'lecture{n}','original':f'Ling285_F26_L{n}.pptx','path':str(ROOT/f'sources/lecture{n}.pptx'),'size_bytes':(ROOT/f'sources/lecture{n}.pptx').stat().st_size} for n in LECTURES]
DATES={'lecture19':'2026-11-17'}   # Lecture 21's deck gives no date

def run(*args,cwd=REPO):
    print('·',' '.join(str(a) for a in args),flush=True)
    subprocess.run([sys.executable,'-W','ignore',*map(str,args)],check=True,cwd=cwd,env={**os.environ,'OMP_THREAD_LIMIT':'1'},stdout=subprocess.DEVNULL)

def source_manifest():
    """Record each standard-built deck and its rendered PDF in module3/source-manifest.json."""
    import hashlib
    sha=lambda path:hashlib.sha256(path.read_bytes()).hexdigest()
    path=ROOT/'module3/source-manifest.json';m=json.loads(path.read_text())
    for e in ENTRIES:
        key=e['key'];deck=ROOT/f'sources/{key}.pptx';pdf=ROOT/f'sources/{key}.pdf';pages=len(json.loads((A/f'extracted/{key}-pages.json').read_text()))
        m[key]={**m.get(key,{}),'key':key,'original':e['original'],'file':f'sources/{key}.pptx','sha256':sha(deck),'bytes':deck.stat().st_size,'role':'lecture','slides':pages,'pages':pages,
                'rendered_pdf':f'sources/{key}.pdf','pdfSha256':sha(pdf),**({'lectureDate':DATES[key]} if key in DATES else {})}
        m[key].setdefault('repeats',{})
    path.write_text(json.dumps({k:m[k] for k in sorted(m)},ensure_ascii=False,indent=1)+'\n')

def main():
    dirty=subprocess.run(['git','ls-files','-m','ling285'],capture_output=True,text=True,cwd=REPO).stdout.split()
    own=('ling285/module3/','ling285/authoring/module3/')
    assert not [f for f in dirty if f.endswith('.json') and f!='ling285/modern/build-manifest.json' and not f.startswith(own)],'commit or restore generated JSON files first'
    try:
        manifest_path=A/'upload-manifest.json';uploads=json.loads(manifest_path.read_text())
        manifest_path.write_text(json.dumps(uploads+[e for e in ENTRIES if not any(u['key']==e['key'] for u in uploads)],ensure_ascii=False,indent=2)+'\n')
        keys=[f'lecture{n}' for n in LECTURES]
        for key in keys:run(A/'extract_sources.py','--only',key)   # one at a time, two LibreOffice conversions at once can fail
        run(A/'inspect_embedded.py','--only',*keys)
        run(A/'refresh_inventory.py')
        for n in LECTURES:
            if '--stages' in sys.argv or not (A/f'extracted/lecture{n}-animation-stages.json').exists():run(A/f'render_lecture{n}_stages.py',cwd=A)
        run(A/'build_weekly_teaching.py',*map(str,LECTURES))
        for n in LECTURES:
            for script in (f'lecture{n}_practice.py',f'lecture{n}_editions.py',f'lecture{n}_notes_derive.py'):run(A/script,cwd=A)
        for script in ('build_studio.py','build_transcripts_v2.py','build_transcripts_v3.py'):run(A/script)
        run(HERE/'extra_editions.py','v4');run(A/'build_transcripts_notes.py');run(A/'build_transcripts_iskarous.py')
        run(HERE/'extra_editions.py','copies')   # Versions 24 and B copy the Iskarous text built just above
        for n in LECTURES:run(A/f'lecture{n}_modern.py')
        run(HERE/'extract_overlay.py')
    finally:
        run(HERE/'extract_overlay.py','--restore')
    run(A/'lecture19_v2.py')   # the v2 versions, which add the class of November 17
    run(A/'lecture20_practice.py',cwd=A);run(HERE/'add_lecture20.py')   # Lecture 20 repeats the Lecture 19 slides and reuses each version's text
    run(HERE/'class_v2.py')   # the classes of November 19 and December 1, added to the v2 versions of Lectures 20 and 21
    run(HERE/'add_pdf_notes.py')   # Version 7 · Your PDF notes for Lectures 19, 20 and 21
    source_manifest()
    run(HERE/'make_module3.py');run(A/'module_template.py',A/'module3')
    run(HERE/'review_on_slides.py')   # his review questions, placed under the notes of the slide each belongs to
    left=subprocess.run(['git','ls-files','-m','ling285'],capture_output=True,text=True,cwd=REPO).stdout.split()
    print('Module III layer rebuilt. Locked JSON files still modified:',[f for f in left if f.endswith('.json') and f!='ling285/modern/build-manifest.json' and not f.startswith(('ling285/module3/','ling285/authoring/module3/'))] or 'none')

if __name__=='__main__':main()
