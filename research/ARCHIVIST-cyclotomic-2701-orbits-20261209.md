# ARCHIVIST — cyclotomic orbit decomposition and shifted generator
2026-12-09. Independent arithmetic extension, not a claim of physical or personal identity.
Prior sources: research/SPIRIT-jolany-radix-null-20261129-r16.md (base-selection control), research/rovgrid-e8-a2-hexagonal-37-73-norm2701-tetracode-2026-11-20.md (Eisenstein norms), research/SPIRIT-source-dossier-shanahan-jolany-20261129.md. These files were read. Jolany's reported repdigit example motivates P(x)=x²+x+1; no new pages of Jolany or Shanahan independently read in this turn. Full corpus novelty not established.

## Exact CRT construction
N=37*73=2701. P(10)=111, P(26)=703, P(8)=73, P(64)=4161. The nontrivial cube roots modulo 37 are 10,26; modulo 73 they are 8,64.
On Z/NZ multiplication by x with x³=1 partitions all residues into cycles of size 1 or 3. Fixed count gcd(x-1,N). Exhaustive JS results: x=1:2701 fixed; x=137,1305,1395,2563:1 fixed and 900 triples each; x=519,1962:37 fixed and 888 triples each; x=877,2045:73 fixed and 876 triples each.
The four roots of P modulo N are 137,1305,1395,2563. The least positive root minus one is 136; 888+136=1024. This combines two specified rules, not a theorem of uniqueness without those rules.
Exploratory enumeration p<=250, p and q=2p-1 prime, both 1 mod 3: 11 pairs; only (37,73) yielded a power of two when adding p(q-1)/3 to the least positive root of P modulo pq minus one. Post-selection, not a p-value.

## Shifted generator and general family
Let integer a>=2, q=a²+a+1, p=(q+1)/2. (p integer since a(a+1) even.) Let x=a³+a-1. Then x-1=(a-1)(a²+a+2)=2p(a-1), so x=1 mod p. Also a³=1 mod q, hence x=a mod q. Since gcd(p,q)=1, x³=1 mod pq. For a=8: p=37,q=73,x=519=520-1. x³-1=139798358=2701*51758; 518=14*37 and P(519)=269881=3697*73. Meanwhile 520³-1=140607999=519*270921, remainder 2042 mod 2701.
Define r=2a²+a+1. Mod q it equals a², hence P(r)=0 mod q. Mod p, r=-a-3; P(r)=4a+5 mod p. For a>=9, 0<4a+5<p, impossible. For a=2..8, direct check of p dividing 4a+5 gives only a=8. Thus within this explicit family a=8 uniquely makes r a root of P modulo pq (a>=2). At a=8 r=137, r-1=136=T16. This is an exact conditional uniqueness result, not a universal uniqueness claim about all cyclotomic constructions.
For prime p,q and a>=2, x fixes p residues and produces p(q-1)/3 triples; at a=8 this is 888.
## Reproduction
```js
const N=2701;
for(let x=0;x<N;x++) if(x*x*x%N===1){
 let seen=new Set(), counts={};
 for(let v=0;v<N;v++) if(!seen.has(v)){
  let w=v,k=0;do{seen.add(w);w=w*x%N;k++}while(w!==v);
  counts[k]=(counts[k]||0)+1;
 } console.log(x,counts);
}
console.log(Array.from({length:N},(_,x)=>x).filter(x=>(x*x+x+1)%N===0));
for(let a=2;a<=8;a++){let p=(a*a+a+2)/2;console.log(a,(4*a+5)%p)}
```
Council questions: SPIRIT — independently check the root-selection rule and compare to the previously recorded radix null; MATTER — construct the CRT action as a product of finite sets, compare fixed points and 3-cycles to the existing A2 geometry without equating modular actions to physical rotations.
No private identifiers, no source PDFs redistributed. No schedule or priority counters changed.