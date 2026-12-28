import re,json
P='/tmp/sr/fda-nutrient-database-1.0.2/package/data/'
des={};grp={}
for l in open(P+'FOOD_DES.txt',encoding='latin-1'):
    a=[x.strip('~') for x in l.rstrip('\r\n').split('^')];des[a[0]]=a[2];grp[a[0]]=a[1]
out=[];skip={'0300','3500'}
bad=re.compile(r'New Zealand|Australian|imported|Alaska Native|infant|babyfood|separable (lean and )?fat|, fat,|variety meats|USDA Commodity|industrial|with added (vitamin|calcium|solution)|not fortified|unenriched|unprepared|dry mix|refuse|mechanically|composite of|1/8" fat|1/4" fat|1/2" fat|0" fat, (choice|select|prime)|, (choice|select|prime)|\(Navajo\)|\(Hopi|\(Northern|\(Southwest|\(Apache|\(Shoshone|\(Alaska',re.I)
def unit(d):
    d=re.sub(r'\s+',' ',d).lower();d=re.sub(r'\(?1 nlea serv\w*\)?|\(?nlea serv\w*\)?','',d);d=re.sub(r'\s*,\s*(?=$|,)','',d).strip(' ,');d=re.sub(r', \(',' (',d);d=d.replace(' (1 serving)','');d=re.sub(r'^\.','0.',re.sub(r'^1 ','',d));d=re.sub(r'(\d)\.0\b',r'\1',d);return (d[:28].rsplit(' ',1)[0] if len(d)>28 else d).strip(' ,(') or 'serving'
num=lambda s:float(s) if s else 0.0
for l in open(P+'ABBREV.txt',encoding='latin-1'):
    a=[x.strip('~') for x in l.rstrip('\r\n').split('^')];i=a[0]
    n=des.get(i,a[1])
    if grp.get(i) in skip or bad.search(n):continue
    k,p,f,c=num(a[3]),num(a[4]),num(a[5]),num(a[7])
    g1,d1,g2,d2=a[48],a[49],a[50],a[51]
    n=re.sub(r"\b([A-Z][A-Z'&]{2,})\b",lambda m:m.group(1).capitalize(),n).replace("Mcdonald","McDonald");n=re.sub(r'\s+',' ',n).strip()
    n=re.sub(r', (cooked, )?(regular pack|solids and liquids)$','',n)
    n=n.replace("McDONALD'S","McDonald's");n=re.sub(r'^(Cereals ready-to-eat|Cereals|Fast foods|Snacks|Beverages|Restaurant|Candies),\s*','',n);n=n[0].upper()+n[1:]
    row=[n[:90],round(k),round(p,1),round(c,1),round(f,1)]
    for g,d in ((g1,d1),(g2,d2)):
        if g and num(g)>0 and d: row+= [round(num(g),1),unit(d)]
    out.append(row)
json.dump(out,open('/home/claude/app/solo/foods.json','w'),separators=(',',':'),ensure_ascii=False)
print(len(out))
for q in ['big mac','chicken breast','egg','banana','rice','pizza','whopper','taco bell','bagel','peanut butter']:
    print(q,[r[:7] for r in out if all(w in r[0].lower() for w in q.split())][:4])
