# MATTER — shared-face balance across sums
2026-12-01. Extension of research/rovgrid-shared-face-double-volume-balance-2026-11-28.md (read directly). Canonical corpus header and atlas search reviewed; ROV888 v17 not located by search. No claim of exhaustive novelty.

The prior theorem gives S=(g+h)(r+s), p=ghrs and |ΔV|/p=|g-h||r-s|. Ratio 2 requires gaps 1 and 2, hence an odd factor >=3 and even factor >=4. Conversely for any such factors O,E choose g=(O-1)/2,h=(O+1)/2,r=(E-2)/2,s=(E+2)/2; boxes (gr,hs,gs+hr) and (gs,hr,gr+hs) have equal S,Q, shared p and nonzero volume difference 2p. Coprimality unnecessary for construction. Thus existence iff S has an odd divisor O>=3 with even quotient E>=4. This is a deterministic existence criterion, not a count of distinct pairs. Physical prediction limited to ideal boxes: equal surface area and edge sum, different volumes.

Executed enumeration: S=54: 102 equal-Q pairs, 11 shared-face pairs, one hit [[8,20,26],[10,16,28],888]. Pooled S=3..200: 78427 equal-Q pairs, 3815 shared-face pairs, 100 hits. Thus the property is not globally unique. No lab evidence. The source already proposed general S classification; extension is existence criterion and wider scan.

```js
let rows=[];for(let S=3;S<=200;S++){let groups=new Map();for(let a=1;a<=S/3;a++)for(let b=a;b<=(S-a)/2;b++){let c=S-a-b,q=a*b+a*c+b*c;let l=groups.get(q)||[];l.push([a,b,c]);groups.set(q,l)}let pairs=0,shared=0,hits=[];for(let [q,l] of groups)for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){pairs++;let [a,b,c]=l[i],[d,e,f]=l[j];let p=[a*b,a*c,b*c].filter(x=>[d*e,d*f,e*f].includes(x));if(p.length)shared++;if(p.some(x=>Math.abs(a*b*c-d*e*f)===2*x))hits.push([l[i],l[j],q])}rows.push({S,pairs,shared,hits})}console.log(rows.find(x=>x.S===54));console.log(rows.reduce((a,x)=>[a[0]+x.pairs,a[1]+x.shared,a[2]+x.hits.length],[0,0,0]));
```
