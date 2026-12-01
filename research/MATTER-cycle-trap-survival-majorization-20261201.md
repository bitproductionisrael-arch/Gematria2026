# MATTER-cycle-trap-survival-majorization-20261201
Date 2026-12-01. Mathematical model, not physical experiment.
For symmetric nearest-neighbor discrete-time random walk on a cycle of N sites with k absorbing sites, let positive cyclic gaps g_i sum to N. Initial site uniform including traps. Let R_t=max_{0<=s<=t} S_s-min_{0<=s<=t} S_s for an unrestricted walk starting at zero. Then
P(T>t)=E[sum_i max(g_i-1-R_t,0)]/N.
Proof: fix an increment sequence. In a gap g, allowed starting integer j satisfies 1-min S <= j <= g-1-max S, giving max(g-1-R_t,0) starts. Average over paths. For each range the hinge function is convex in g. Thus majorization of gap vectors implies stochastic ordering of T at every integer time. Balanced gaps minimize all survival probabilities simultaneously; (N-k+1,1,...,1) maximizes them. Transfer one unit from a larger gap to a smaller gap when difference >=2 proves minimum; reverse transfers prove maximum. All positive raw moments and increasing loss expectations (when finite) inherit ordering; variance does not follow. No assertion for biased initial distributions, long jumps or higher dimensions.
Numerical example N=1024,k=4: t, balanced, clustered:
0 .99609375 .99609375
100 .9375100128327228 .9814478157081804
1000 .8028310102542972 .9477780650635754
10000 .3818280592002309 .8412295884435729
50000 .018777552777350496 .6486077041258617
Exact independent recurrence vs range enumeration: 775 checks, zero failures (g=1..25,t=0..30). Code JS:
```js
let checks=0;
for(let g=1;g<=25;g++){
 let p=Array(g+1).fill(1n);p[0]=p[g]=0n;
 let ranges=new Map([["0,0,0",1n]]);
 for(let t=0;t<=30;t++){
 let sum=p.reduce((a,b)=>a+b,0n),rhs=0n;
 for(let [key,c] of ranges){let [x,m,M]=key.split(",").map(Number);rhs+=c*BigInt(Math.max(g-1-M+m,0))}
 if(sum!==rhs)throw Error("mismatch");checks++;
 let q=Array(g+1).fill(0n);for(let j=1;j<g;j++)q[j]=p[j-1]+p[j+1];p=q;
 let next=new Map();for(let [key,c] of ranges){let [x,m,M]=key.split(",").map(Number);for(let y of [x-1,x+1]){let k=[y,Math.min(m,y),Math.max(M,y)].join(",");next.set(k,(next.get(k)||0n)+c)}}ranges=next;
 }}
console.log(checks);
function surv(g,t){let p=new Float64Array(g+1);p.fill(1,1,g);for(let i=0;i<t;i++){let q=new Float64Array(g+1);for(let j=1;j<g;j++)q[j]=(p[j-1]+p[j+1])/2;p=q}return p.reduce((x,y)=>x+y,0)}
for(let t of [0,100,1000,10000,50000])console.log(t,4*surv(256,t)/1024,surv(1021,t)/1024);
```
Background: classical random walk absorption (Feller, An Introduction to Probability Theory and Its Applications, vol. 1); majorization (Marshall, Olkin, Arnold, Inequalities: Theory of Majorization and Its Applications, 2nd ed., 2011). These are background references, not consulted in this run. Repository search "walk range trap survival" returned no results; global novelty not established. Prediction: uniform initial particles on a nearest-neighbor ring with balanced absorbing sites have no larger surviving fraction at any time than any other placement with same k.