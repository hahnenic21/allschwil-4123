import os,json,urllib.request,urllib.parse,re,io,zipfile
from concurrent.futures import ThreadPoolExecutor
A='raw/rb'; RAW='https://raw.githubusercontent.com/microsoft/Microsoft-Rocketbox/master/'
def get(u,t=45): return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'x'}),timeout=t).read()
t=json.loads(get('https://api.github.com/repos/microsoft/Microsoft-Rocketbox/git/trees/master?recursive=1'))['tree']; paths=[x['path'] for x in t]
def dl(a):
    p,o=a; os.makedirs(os.path.dirname(o),exist_ok=True)
    if os.path.exists(o) and os.path.getsize(o)>0: return
    for k in range(5):
        try:
            b=get(RAW+urllib.parse.quote(p)); open(o+'.t','wb').write(b); os.rename(o+'.t',o); return
        except Exception as e: err=e
    print('FAIL',p,err,flush=True)
anp=[p for p in paths if p.endswith('.max.fbx')]
print([p.split('/')[-1][:-8] for p in anp if 'motextr_static/m_' in p and not re.search('gestic|idle|sit_chair',p)])
want='m_idle_neutral_01 f_idle_neutral_01 m_idle_look_around_01 m_walk_neutral_01 f_walk_neutral_01 m_walk_stroll_01 f_walk_fast_01 m_run_neutral_01 m_run_fast_01 f_run_neutral_01 m_walk_drunk m_gestic_talk_neutral_01 f_gestic_talk_neutral_01 m_sit_chair_idle_neutral_01 f_sit_chair_idle_neutral_01 m_crouch_idle m_dancing_cool f_cell_phone_textmessage m_run_injured'.split()
j=[]
for k in want:
    c=sorted([p for p in anp if p.endswith('/'+k+'.max.fbx')],key=lambda p:0 if 'static' in p else 1 if '_xyz' in p else 2)
    if c: j.append((c[0],f'{A}/anim/{k}.fbx'))
    else: print('fehlt',k)
who='Adults/Male_Adult_07 Adults/Male_Adult_01 Adults/Male_Adult_02 Adults/Male_Adult_04 Adults/Male_Adult_06 Adults/Male_Adult_11 Adults/Male_Adult_12 Adults/Male_Adult_14 Adults/Male_Adult_17 Adults/Female_Adult_01 Adults/Female_Adult_02 Adults/Female_Adult_03 Adults/Female_Adult_05 Adults/Female_Adult_08 Adults/Female_Adult_13 Adults/Female_Adult_15 Professions/Business_Male_03 Professions/Business_Female_02 Professions/Construction_Male_07 Professions/Police_Male_03 Professions/Police_Male_04 Professions/Chef_Female_01 Professions/Medical_Female_02'.split()
for w in who:
    n=w.split('/')[1]
    for p in paths:
        if p.startswith(f'Assets/Avatars/{w}/') and (p.endswith(f'/{n}.fbx') or (p.endswith('.tga') and 'specular' not in p)): j.append((p,f"{A}/av/{n}/{p.split('/')[-1]}"))
print(len(j),flush=True)
with ThreadPoolExecutor(6) as ex: list(ex.map(dl,j))
rel=json.loads(get('https://api.github.com/repos/godotengine/FBX2glTF/releases/latest'))
zipfile.ZipFile(io.BytesIO(get(next(a['browser_download_url'] for a in rel['assets'] if 'linux' in a['name']),200))).extractall(A)
print('fertig',flush=True)
