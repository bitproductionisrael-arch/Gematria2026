# RG-MATTER-PROTON-PAIR-CONTROL-20261208
RG-001 / RG-R0
Purpose: distinguish the three fixed-point-free alphabet involutions using chemical proton balance, not merely orbit counts. Criterion before enumeration: equal pair totals; RNA substitution as negative control. Neutral free-base formulas, C,H,N,O order. All three matchings per alphabet tested. DNA 1/3, RNA 0/3; these are structural frequencies, not p-values. Conditional on purine-pyrimidine pairing DNA 1/2. The 136 target is retrospective; no independent significance or causal claim. RNA canonical pairing persists despite unequal proton counts, ruling out equal proton totals as a necessary universal pairing condition. Chemical bonding and geometry remain distinct. Standard atomic-number arithmetic; priority of this specific comparison unverified.

## Reproduction (JavaScript)
```js
const Z=[6,1,7,8], F={A:[5,5,5,0],T:[5,6,2,2],G:[5,5,5,1],C:[4,5,3,1],U:[4,4,2,2]};
const p=s=>F[s].reduce((a,v,i)=>a+v*Z[i],0);
const run=b=>['A'+b+'|GC','AG|'+b+'C','AC|'+b+'G'].map(pair=>{let sums=pair.split('|').map(s=>[...s].reduce((a,x)=>a+p(x),0));return {pair,sums,delta:Math.abs(sums[0]-sums[1])}});
const result={DNA:run('T'),RNA:run('U'),protons:Object.fromEntries(Object.keys(F).map(s=>[s,p(s)]))};
console.log(JSON.stringify(result,null,2));
```

## Executed output
```json
{
  "DNA": [
    {
      "pair": "AT|GC",
      "sums": [
        136,
        136
      ],
      "delta": 0
    },
    {
      "pair": "AG|TC",
      "sums": [
        148,
        124
      ],
      "delta": 24
    },
    {
      "pair": "AC|TG",
      "sums": [
        128,
        144
      ],
      "delta": 16
    }
  ],
  "RNA": [
    {
      "pair": "AU|GC",
      "sums": [
        128,
        136
      ],
      "delta": 8
    },
    {
      "pair": "AG|UC",
      "sums": [
        148,
        116
      ],
      "delta": 32
    },
    {
      "pair": "AC|UG",
      "sums": [
        128,
        136
      ],
      "delta": 8
    }
  ],
  "protons": {
    "A": 70,
    "T": 66,
    "G": 78,
    "C": 58,
    "U": 58
  }
}
```
