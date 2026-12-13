"""Split the original single-file Guitar Learning Lab into the parts the new app reuses.
Output: build/legacy_views.json (view id -> HTML), build/legacy_float.html, css/legacy.css, js/legacy.js"""
import re, json, os, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=open(os.path.join(ROOT,'legacy','lab-source.html'),encoding='utf-8').read()
os.makedirs(os.path.join(ROOT,'build'),exist_ok=True)

# ---- CSS ----
css=re.search(r'<style>(.*?)</style>',src,re.S).group(1)
open(os.path.join(ROOT,'css','legacy.css'),'w').write("/* Styles carried over from the original Lab. app.css overrides tokens and layout. */\n"+css)

# ---- body regions ----
body_start=src.index('</header>')+len('</header>')
script_start=src.index('<script>',body_start)
region=src[body_start:src.rindex('</div>',0,script_start)]
views={}; floating=[]; i=0
pat=re.compile(r'<section class="panel[^"]*" id="view-([a-z]+)"')
while True:
    m=pat.search(region,i)
    if not m:
        floating.append(region[i:]); break
    floating.append(region[i:m.start()])
    # matched </section> with nesting
    depth=0; j=m.start()
    tag=re.compile(r'<section\b|</section>')
    for t in tag.finditer(region,m.start()):
        depth += 1 if t.group(0).startswith('<section') else -1
        if depth==0: j=t.end(); break
    html=region[m.start():j]
    html=html.replace(' hidden>','>',1)  # visibility is handled by the app's router
    views[m.group(1)]=html; i=j
fl="".join(floating)
fl=re.sub(r'<!--.*?-->','',fl,flags=re.S).strip()
json.dump(views,open(os.path.join(ROOT,'build','legacy_views.json'),'w'))
open(os.path.join(ROOT,'build','legacy_float.html'),'w').write(fl)

# ---- JS ----
js=src[script_start+len('<script>'):src.rindex('</script>')]
def rep(a,b,cnt=1):
    global js
    n=js.count(a)
    assert n==cnt,(a[:80],n)
    js=js.replace(a,b)
# router hand-over
start=js.index('function show(view){'); end=js.index('\n}\n',start)+3
old=js[start:end]
body=old.replace('function show(view){','function legacyInit(view){')
body=re.sub(r'\n  \["today","explorer".*?\n','\n',body)
body=body.replace('  try{ history.replaceState(null,"","#"+view); }catch(e){}\n','')
js=js[:start]+body+'function show(view){ if(window.App && App.openLegacy) App.openLegacy(view); else legacyInit(view); }\n'+js[end:]
rep('document.querySelectorAll("nav.tabs button").forEach(b=>b.onclick=()=>show(b.dataset.view));\n','')
tail_i=js.index('const h=(location.hash||"").slice(1);')
js=js[:tail_i]+js[tail_i:].split('\n',1)[1] if '\n' in js[tail_i:] else js[:tail_i]
# fretboard roots use the app's root colour (accent is now the brand colour)
rep('root:"var(--accent)"','root:"var(--root)"')
rep('fill: m.cls==="root"?"var(--accent-ink)":"#fff"','fill: m.cls==="root"?"var(--root-ink)":"#fff"')
# the microphone needs a play-and-record audio session; leave it alone while the mic is on
rep('try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){}','try{ if(navigator.audioSession && !(window.Mic && Mic.on)) navigator.audioSession.type="playback"; }catch(e){}')
open(os.path.join(ROOT,'js','legacy.js'),'w').write("/* Engine and features carried over from the original Guitar Learning Lab (single-file version).\n   Kept as one classic script so its functions stay global; the new app (js/app/*.js) builds on them. */\n"+js)
print('views',list(views), 'float bytes',len(fl),'js',len(js))
