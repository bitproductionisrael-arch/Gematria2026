# SPIRIT r16 — exact null model for Jolany's sacred-number criterion
2026-11-29. Primary source: Hassan Jolany, The name of Jesus is above all names, PDF p.1 definition A/B/C and p.9 Redeemer example; DOI 10.13140/RG.2.2.26715.68641. Source dossier and r15 read; README, memory anchor and council index searched for Jolany, Shanahan, repdigit, consecutive digits and selection bias. No prior quantitative test found in these indexes; full repository novelty not established.
Question: how much does base selection alone increase matches? Fixed integer interval 100..1500 inclusive, covers many examples, not a language-frequency model. For each integer test bases 2..B inclusive, canonical digits (no leading zeros), numeric digits including zero and digits above 9, any permutation. Accept exactly three equal digits, three or four consecutive digits, or three consecutive even digits. This is an explicit operationalization of the author's ambiguous base-change rule, not the only interpretation.
Exact enumeration by residue modulo 6 (counts for residues 0..5):
denominators 234,233,233,233,234,234.
B=10: 109,32,67,72,70,27.
B=16: 169,62,103,127,106,56.
B=36: 191,84,114,158,119,67.
Multiples of six: 109/234=46.58%, 169/234=72.22%, 191/234=81.62%. This control is relevant because the author's English method multiplies every ordinal sum by six. Not a p-value; actual word sums are not uniform. The comparison demonstrates selection sensitivity, not falsity of a religious belief.
Reproduce in JS:
```js
function hit(n,b){let a=[];while(n){a.push(n%b);n=Math.floor(n/b)}a.sort((x,y)=>x-y);return (a.length===3&&a[0]===a[2])||([3,4].includes(a.length)&&a.every((x,i)=>x===a[0]+i))||(a.length===3&&a[0]%2===0&&a.every((x,i)=>x===a[0]+2*i))}
for(let B of [10,16,36]){let c=Array(6).fill(0),t=Array(6).fill(0);for(let n=100;n<=1500;n++){t[n%6]++;if(Array.from({length:B-1},(_,i)=>i+2).some(b=>hit(n,b)))c[n%6]++}console.log(B,c,t)}
```
Executed above enumeration. Next: fixed translation and matched length/frequency controls; pre-register base cap. No theological or personal identity inference. No legacy state or site edits.
