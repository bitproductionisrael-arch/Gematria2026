# RG-001 — Q8 edge partition obstruction (2026-12-13)
Purpose: test whether the existing Q8 edge count and facet-pair count admit an actual coordinate-symmetric partition, rather than subtraction of unrelated cardinalities.
Source: research/rovgrid-three-geometric-ladders-q3-q4-q5-2026-11-18.md, section 5.
Criterion fixed before enumeration: a subset of 136 edges invariant under all coordinate permutations S8 must be a union of orbits.
An edge has one free coordinate and seven fixed bits. Coordinate permutations act transitively on edges with the same number k of fixed ones. Orbit sizes are 8*C(7,k): 8,56,168,280,280,168,56,8. Modulo 7 only the two endpoint orbits contribute, each 1. Thus all invariant subset sizes have residues 0,1,2. 136 mod 7=3; 888 mod 7=6. Neither is possible. This also excludes any larger symmetry group containing S8. The facet-pair count 136 remains valid but cannot be realized as such an edge subset.
Executable JavaScript (actually run):
```js
const counts=Array(8).fill(0);
for(let d=0;d<8;d++)for(let b=0;b<128;b++)counts[b.toString(2).replace(/0/g,"").length]++;
let sums=[0];for(const c of counts)sums=sums.concat(sums.map(x=>x+c));
console.log({counts,total:counts.reduce((a,b)=>a+b),tests:sums.length,matches:sums.filter(x=>x===136).length,complementMatches:sums.filter(x=>x===888).length,residues:[...new Set(sums.map(x=>x%7))]});
```
Actual output: {"counts":[8,56,168,280,280,168,56,8],"total":1024,"tests":256,"matches":0,"complementMatches":0,"residues":[0,1,2]}
RG-R0: exhaustive deterministic control, 256 orbit unions; complementary tests dependent, no statistical p-value or multiplicity claim. Standard orbit counting/binomial coefficients; external priority of this application not verified. No physical mechanism inferred. Open: characterize minimal symmetry breaking.
