// Goal: test whether 136 is a canonical invariant subspace of 1024 five-mers, and whether ordinary reverse complement alone suffices.
// Criterion: orbit counts must be 136 for outer RC + all central substitutions, 512 for full RC, 888 complementary dimensions.
const A=[0,1,2,3], W=Array.from({length:1024},(_,i)=>Array.from({length:5},(_,j)=>(i>>(2*(4-j)))&3));
const key=w=>w.join(''), rc=w=>w.slice().reverse().map(x=>3-x);
const outer=w=>{let v=rc(w);v[2]=w[2];return v};
function orbits(gens){let seen=new Set(),sizes={};for(const w of W){if(seen.has(key(w)))continue;let q=[w];seen.add(key(w));for(let i=0;i<q.length;i++)for(const g of gens){let v=g(q[i]),k=key(v);if(!seen.has(k)){seen.add(k);q.push(v)}}sizes[q.length]=(sizes[q.length]||0)+1}return sizes}
const cycle=w=>w.map((x,i)=>i===2?(x+1)%4:x);
const flip=w=>w.map((x,i)=>i===2?3-x:x);
const cases={fullRC:orbits([rc]),outerRC:orbits([outer]),outerAndCentralFlip:orbits([outer,flip]),outerAndCentralCycle:orbits([outer,cycle])};
const counts=Object.fromEntries(Object.entries(cases).map(([k,v])=>[k,Object.values(v).reduce((a,b)=>a+b,0)]));
if(counts.fullRC!==512||counts.outerAndCentralCycle!==136||1024-counts.outerAndCentralCycle!==888)throw Error('FAIL');
console.log(JSON.stringify({cases,counts,complement:888,split:[768,120]},null,2));
/* Actual output:
{
  "cases": {
    "fullRC": {
      "2": 512
    },
    "outerRC": {
      "1": 64,
      "2": 480
    },
    "outerAndCentralFlip": {
      "2": 32,
      "4": 240
    },
    "outerAndCentralCycle": {
      "4": 16,
      "8": 120
    }
  },
  "counts": {
    "fullRC": 512,
    "outerRC": 544,
    "outerAndCentralFlip": 272,
    "outerAndCentralCycle": 136
  },
  "complement": 888,
  "split": [
    768,
    120
  ]
}
Proof: central constant channel has dimension 1, its orthogonal complement 3; outer involution has 16 fixed and 120 paired orbits, hence symmetric dimension 136 and antisymmetric 120. Complement = 3*256+120. Ordinary full RC alone has no fixed words. Central averaging is an added modeling assumption, not a biological mechanism. Four nested/related controls, one target hit, no probability model, R0; no multiplicity-adjusted significance. Standard orbit counting / invariant projection; novelty not established. */
