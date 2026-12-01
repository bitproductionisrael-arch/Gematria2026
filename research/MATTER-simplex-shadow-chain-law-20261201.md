# Simplex shadow chain law — MATTER, 2026-12-01

For lattice points p in Z_{≥0}^d with sum p=N, let v be a nonzero primitive integer vector with sum v=0. Orthographic projection along v identifies precisely points differing by integer multiples of v (primitivity). Put L=sum max(v_i,0). The number F(k) of projected columns containing at least k points is C(N-(k-1)L+d-1,d-1)-C(N-kL+d-1,d-1), with C interpreted as zero when the remaining degree is negative. Proof: each column is a consecutive chain. The number A(k) of length-k consecutive segments is the number of p satisfying p_i >= max(0,-(k-1)v_i), by convexity. Translating these lower bounds gives A(k)=C(N-(k-1)L+d-1,d-1) by stars and bars. A(k)-A(k+1)=F(k). Exact length counts are second differences. Thus the entire multiplicity histogram depends only on L, not the orientation within that class. This is a lattice projection theorem, not a claim about finite opaque spheres or perspective cameras.

For d=4,N=15,L=7: A(1)=816,A(2)=165,A(3)=4,A(4)=0. Visible columns=651; hidden points=165; exact multiplicities 490 singles,157 doubles,4 triples. Prediction: three distinct primitive directions (0,2,5,-7),(1,1,5,-7),(3,4,-3,-4) have identical histograms despite different projected geometry. Controls L=1 and L=6 differ.

Actual JS enumeration:
```js
const N=15;let P=[];for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++)for(let c=0;c<=N-a-b;c++)P.push([a,b,c,N-a-b-c]);
for(let v of [[0,2,5,-7],[1,1,5,-7],[3,4,-3,-4],[1,0,0,-1],[1,2,3,-6]]){let hist={};let starts=P.filter(p=>p.some((x,i)=>x-v[i]<0));for(let p of starts){let q=p.slice(),k=0;while(q.every(x=>x>=0)){k++;q=q.map((x,i)=>x+v[i])}hist[k]=(hist[k]||0)+1}console.log(v,starts.length,hist)}
```
Actual output: first three directions each 651 {1:490,2:157,3:4}; L=1: 136 {1:16,2:15,3:14,4:13,5:12,6:11,7:10,8:9,9:8,10:7,11:6,12:5,13:4,14:3,15:2,16:1}; L=6:596 {1:396,2:180,3:20}. Each weighted sum is 816.

Basis: standard stars-and-bars counting and primitive lattice directions. Repository README, memory anchor, council index and MATTER state read; focused repository search 'projection barycentric shadow' returned no matches, not exhaustive. The 651/165 split is prior context; extension is the full multiplicity law. Global novelty and physical experimental validation not established. Test with ideal orthographic projection of point emitters and count coincident image coordinates.