"""Compare drawing quality with the baseline. TOP=n lists the worst graphs."""
import json,sys,os
S=os.path.dirname(os.path.abspath(__file__)); k=sys.argv[1]
a=json.load(open(S+'/baseline.json')); b={**json.load(open(k+'/families.json')),**json.load(open(k+'/crowded.json'))}
cost=lambda r:r['routeLength']+24*r['routeBends']+80*r['routeCrossings']+8*r['routeOverlap']+120*r['routeContacts']+2*r.get('proximity',0)+1e6*r.get('malformed',0)+r.get('drift',0)+2*r.get('crowding',0)
M=['routeCrossings','routeOverlap','routeContacts','routeBends','routeLength','area','drift','straight','crowding','malformed']
fam={}; bad=[]
for n in a:
    if n not in b or 'error' in b[n]: print('ERR',n,b.get(n)); continue
    x,y=a[n],b[n]; f=x.get('family') or n.rsplit('_',1)[0]
    t=fam.setdefault(f,[0,0,0,0,0]+[[0,0] for _ in M]); t[0]+=1; ca,cb=cost(x),cost(y); t[1]+=ca;t[2]+=cb; t[3]+=cb<ca*.98; t[4]+=cb>ca*1.02
    for i,m in enumerate(M): t[5+i][0]+=x.get(m) or 0; t[5+i][1]+=y.get(m) or 0
    if cb>ca*1.02: bad.append((cb/ca,n,ca,cb,x['routeOverlap'],y['routeOverlap'],x['routeCrossings'],y['routeCrossings'],x['area'],y['area']))
print(f"{'family':<20}{'n':>4}{'better':>7}{'worse':>6}{'cost':>7}  "+''.join(f"{m.replace('route',''):>16}" for m in M))
for f,t in fam.items(): print(f"{f:<20}{t[0]:>4}{t[3]:>7}{t[4]:>6}{t[2]/max(t[1],1):>7.2f}  "+''.join(f"{f'{p[0]:.0f}>{p[1]:.0f}':>16}" if p[0]<1e6 else f"{p[1]/p[0]:>16.2f}" for p in t[5:]))
print('worse',len(bad),'of',len(a),'| total cost ratio',round(sum(cost(b[n]) for n in a)/sum(cost(a[n]) for n in a),3),'| mean ratio',round(sum(cost(b[n])/max(1,cost(a[n])) for n in a)/len(a),3))
for z in sorted(bad,reverse=True)[:int(os.environ.get('TOP','8'))]: print(' %.2f %s cost %.0f>%.0f overlap %.0f>%.0f cross %d>%d area %.2f'%(z[:8]+(z[9]/z[8],)))
