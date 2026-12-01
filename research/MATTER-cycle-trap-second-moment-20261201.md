# Exact second moment of capture time on a cycle — 2026-12-01
Extends research/MATTER-cycle-trap-spacing-20261201.md. Uniform initial site (including traps), discrete symmetric nearest-neighbor walk, absorbing traps. Gaps g sum to N.
For position j in a gap, t=j(g-j). First-step conditioning gives Δs=-4t+2 for second moment s, with zero endpoints. Since Δt=-2 and Δ(t²)=2g²-12t+2, unique solution s=t(g²+t-2)/3. Summing using Σt=(g³-g)/6 and Σt²=(g⁵-g)/30 gives E[T²]=Σ(2g⁵-5g³+3g)/(30N). Variance=E[T²]-E[T]². This is a fifth-degree gap law, not a fifth-power law for standard deviation.
The gap polynomial f has f''=40g³-30g>0 for g>=1; exchange of one unit from a larger gap to a smaller gap reduces the second raw moment, hence balanced gaps minimize and clustered gaps maximize it. No claim about variance extremizers.
For N=1024, four traps: balanced mean 10922.5, second moment 286320230.5, SD 12923.591770479288; clustered mean 173230.99609375, second moment 72233133180.98828, SD 205485.17020299897.
Prediction: measure first and second raw moments in a symmetric random-walk experiment with uniformly sampled initial positions. No lab evidence or world novelty claim. Classical first-step conditioning reference: Grinstead and Snell, Introduction to Probability, chapter 11 (Markov chains). Corpus search "trap second moment" found previous first-moment work, not an explicit second-moment report; search not exhaustive.
## Executed verification (JavaScript)
```js
let count=0;
for(let g=2;g<=200;g++){
 let s=0;
 for(let j=1;j<g;j++){
  let t=x=>x*(g-x),m=x=>t(x)*(g*g+t(x)-2);
  if(m(j-1)-2*m(j)+m(j+1)!==-12*t(j)+6)throw Error("fail");
  s+=m(j);count++;
 }
 if(10*s!==2*g**5-5*g**3+3*g)throw Error("sum fail");
}
console.log(count);
```
Output: 19900 local recurrence checks and 199 gap sums, zero failures. All integer arithmetic in safe JS range. Numerical examples calculated directly from formula.
