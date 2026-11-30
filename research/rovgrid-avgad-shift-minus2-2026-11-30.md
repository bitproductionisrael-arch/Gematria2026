# ROVGRID — AVGaD −2 (2026-11-30)
Status: verified arithmetic; interpretation and rarity open.
Alphabet: אבגדהוזחטיכלמנסעפצקרשת. Values: 1..9,10,20,30,40,50,60,70,80,90,100,200,300,400. Rotate each letter by k modulo 22; preserve spaces. Normalize final letters to ordinary letters for this 22-letter cipher (not needed for these inputs).
AMR orbit k=0..21: 888,751,1014,778,533,697,861,706,951,1205,731,1066,1401,248,394,540,686,342,488,634,888,643.
YHWH orbit: 26,39,52,65,78,100,140,180,220,260,390,520,650,281,402,703,1004,806,10,14,18,22.
At k=-2: עמית→נכחר=278; מייק→כחחפ=116; רוב→צדת=494; total 888. At +2: צסלב סללש תחד=1014. Only k=0,20 preserve 888 within this orbit. יהוה→חגדג=18 in regular, ordinal, small and their final-letter variants. At -11/+11 (ALBaM), יהוה→שעפע=520.
Structural observation: shift −2 has order 11 and two parity orbits of 11 letters; shift +2 is its inverse, not necessarily equal in gematria. AVGaD is rotation, ALBaM half-turn, Atbash reflection (not every traditional cipher is a shift).
User designation: priority anchor −2 for investigation. Sacred significance is a symbolic interpretation, not established by arithmetic. No site code changed. Do not rely on unverified earlier ancillary cipher values.
Reproduction (JS):
```js
const a="אבגדהוזחטיכלמנסעפצקרשת",v=[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100,200,300,400];
const shift=(s,k)=>[...s].map(c=>a.includes(c)?a[(a.indexOf(c)+k%22+22)%22]:c).join("");
const val=s=>[...s].reduce((n,c)=>n+(v[a.indexOf(c)]||0),0);
for(let k=0;k<22;k++)console.log(k,val(shift("עמית מייק רוב",k)),val(shift("יהוה",k)));
```
