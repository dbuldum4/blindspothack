"""Regenerate the directory from existing local NCES IPEDS archives. No network access."""
from pathlib import Path
from urllib.parse import urlsplit
import csv, io, json, re, sys, zipfile

cache = Path(sys.argv[1] if len(sys.argv)>1 else ".ipeds")
cache.mkdir(exist_ok=True)
states = set("AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split())
# Main campuses with a different IPEDS name. Other campuses retain their own UNITID.
main = dict(zip('104151 139755 141574 243780 159391 178396 183044 186380 188030 190512 190521 190150 204796 201885 207500 214148 215293 218663 222992 234076 233921 236948 214777'.split(),
                'asu gatech hawaii purdue lsu missouri unh rutgers nmsu cuny bmcc-cuny columbia osu uc ou moore pitt sc austincc virginia vt washington psu'.split(),strict=True))
records, names = {}, {}
clean = lambda x: re.sub(r'\s+', ' ', x).strip()
key = lambda x: re.sub('[^a-z0-9]', '', x.lower().removeprefix("the "))
for year in range(2015,2025):
    path = cache/f"HD{year}.zip"
    with zipfile.ZipFile(path) as z:
        raw = z.read(next(n for n in z.namelist() if n.lower().endswith('.csv')))
    try:
        text=raw.decode('utf-8-sig')
    except UnicodeError:
        text=raw.decode('cp1252')
    for fields in csv.DictReader(io.StringIO(text)):
        row={k.strip():v.strip() for k,v in fields.items()}
        uid=row['UNITID']
        records[uid]=year,row
        history=names.setdefault(uid,[])
        if not history or key(history[-1][1])!=key(row['INSTNM']):
            history.append([year,row['INSTNM']])
        else:
            history[-1][1]=row['INSTNM']

out=[]
for uid,(year,r) in sorted(records.items()):
    # SECTOR 0 rows are administrative units (system and district offices), not campuses.
    if r['STABBR'] not in states or r['POSTSEC']!='1' or r.get('SECTOR')=='0': continue
    closed=None
    if r['ACT']=='D' and re.fullmatch(r'\d\d/\d\d/\d{4}',r['CLOSEDAT']):
        closed=int(r["CLOSEDAT"][-4:])
        if not 2015<=closed<=2024: continue
    elif not (year==2024 and r['CYACTIVE']=='1' and r['ACT'] in ('A','N','R') and r['CLOSEDAT']=='-2'):
        continue
    city=clean(r['CITY'])
    if city in (city.upper(),city.lower()): city=city.title()
    item=dict(uid=uid,name=clean(r['INSTNM']),state=r['STABBR'],city=city,year=year)
    if uid in main: item['match']='us-'+main[uid]
    if closed:
        item['end']=closed
        try: item['point']=[float(r['LONGITUD']),float(r['LATITUDE'])]
        except ValueError: pass
    else:
        host=urlsplit('https://'+re.sub('^https?://','',r['WEBADDR'],flags=re.I)).hostname or ''
        if re.fullmatch(r'[a-z0-9.-]+\.edu',host): item['domain']=host.removeprefix('www.')
    if len(names[uid])>1: item['names']=[[y,clean(n)] for y,n in names[uid]]
    aliases=[a.strip() for a in re.split(r'[,|;]',r['IALIAS']) if 2<=len(a.strip())<=50 and a.strip()!='-2']
    if aliases: item['keywords']=aliases[:8]
    out.append(item)
print(len(out),'units,',sum('end' in r for r in out),'closures,',sum('names' in r for r in out),'with name histories')
Path('src/ipeds.json').write_text('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in out)+'\n]\n')
