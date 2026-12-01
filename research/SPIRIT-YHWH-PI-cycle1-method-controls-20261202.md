# SPIRIT — YHWH-PI cycle 1/4 — 2026-12-02

Fixed domain: all ordered strings of 1–4 letters of the 22-letter Hebrew alphabet, repetitions allowed, 245410 strings per map. Five maps: regular, ordinal, small (strip zeros), Atbash regular, Albam regular. Primary textual anchor Exodus 3:15 (https://www.sefaria.org/Exodus.3.15); verse reference, not a newly inspected edition. Operational source calculator.html. ARCHIVIST cycle 3 already covered regular four-letter multisets; extension here is cross-method and all lengths. No claim of historical encoding.

Exact results:
```json
{
  "regular": [
    {
      "n": 1,
      "count": 0,
      "multisets": 0,
      "sum26": 0,
      "examples": []
    },
    {
      "n": 2,
      "count": 3,
      "multisets": 2,
      "sum26": 0,
      "examples": [
        "בו",
        "גג",
        "וב"
      ]
    },
    {
      "n": 3,
      "count": 6,
      "multisets": 2,
      "sum26": 0,
      "examples": [
        "גוו",
        "דדו",
        "דוד"
      ]
    },
    {
      "n": 4,
      "count": 173,
      "multisets": 11,
      "sum26": 24,
      "examples": [
        "בחמס",
        "בחסמ",
        "ביכס"
      ]
    }
  ],
  "ordinal": [
    {
      "n": 1,
      "count": 0,
      "multisets": 0,
      "sum26": 0,
      "examples": []
    },
    {
      "n": 2,
      "count": 3,
      "multisets": 2,
      "sum26": 0,
      "examples": [
        "בו",
        "גג",
        "וב"
      ]
    },
    {
      "n": 3,
      "count": 27,
      "multisets": 6,
      "sum26": 3,
      "examples": [
        "בטצ",
        "ביס",
        "בלל"
      ]
    },
    {
      "n": 4,
      "count": 247,
      "multisets": 20,
      "sum26": 24,
      "examples": [
        "בנשש",
        "בסרר",
        "בצצצ"
      ]
    }
  ],
  "small": [
    {
      "n": 1,
      "count": 0,
      "multisets": 0,
      "sum26": 0,
      "examples": []
    },
    {
      "n": 2,
      "count": 21,
      "multisets": 2,
      "sum26": 0,
      "examples": [
        "בו",
        "בס",
        "גג"
      ]
    },
    {
      "n": 3,
      "count": 90,
      "multisets": 2,
      "sum26": 0,
      "examples": [
        "גוו",
        "גוס",
        "גסו"
      ]
    },
    {
      "n": 4,
      "count": 400,
      "multisets": 3,
      "sum26": 288,
      "examples": [
        "גטטט",
        "גטטצ",
        "גטצט"
      ]
    }
  ],
  "atbash": [
    {
      "n": 1,
      "count": 0,
      "multisets": 0,
      "sum26": 0,
      "examples": []
    },
    {
      "n": 2,
      "count": 3,
      "multisets": 2,
      "sum26": 0,
      "examples": [
        "פש",
        "רר",
        "שפ"
      ]
    },
    {
      "n": 3,
      "count": 6,
      "multisets": 2,
      "sum26": 0,
      "examples": [
        "פפר",
        "פקק",
        "פרפ"
      ]
    },
    {
      "n": 4,
      "count": 173,
      "multisets": 11,
      "sum26": 24,
      "examples": [
        "חיסש",
        "חישס",
        "חלמש"
      ]
    }
  ],
  "albam": [
    {
      "n": 1,
      "count": 0,
      "multisets": 0,
      "sum26": 0,
      "examples": []
    },
    {
      "n": 2,
      "count": 3,
      "multisets": 2,
      "sum26": 0,
      "examples": [
        "מפ",
        "ננ",
        "פמ"
      ]
    },
    {
      "n": 3,
      "count": 6,
      "multisets": 2,
      "sum26": 0,
      "examples": [
        "נפפ",
        "סספ",
        "ספס"
      ]
    },
    {
      "n": 4,
      "count": 173,
      "multisets": 11,
      "sum26": 24,
      "examples": [
        "אאמש",
        "אאשמ",
        "אמאש"
      ]
    }
  ]
}
```

YHWH regular and ordinal both 10,5,6,5; small 1,5,6,5 gives 47/30, not 2/3. Atbash and Albam are permutations of the alphabet, so their global counts must equal regular; they do not preserve individual words. Small has repeated weights, so value multiset counts differ from letter multiset counts. Minimum length is two (3,3 or 2,6); closure cannot distinguish order. The independent sum 26 does not establish uniqueness (4,6,8,8 also qualifies). Polygon recurrence depends on geometric seeds, not spelling. RG-R0; counts are descriptive, not linguistic probabilities.

Reproduction (JS, BigInt exact):
```js
const letters="אבגדהוזחטיכלמנסעפצקרשת", regular=[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100,200,300,400];
const maps={regular,ordinal:regular.map((_,i)=>i+1),small:regular.map(v=>Number(String(v).replace(/0/g,''))),atbash:[...regular].reverse(),albam:regular.map((_,i)=>regular[(i+11)%22])};
function scan(v){let rows=[];for(let n=1;n<=4;n++){let count=0,sets=new Set(),sum26=0,examples=[];function walk(a,p,s){if(a.length===n){if(3n*s===2n*p){count++;sets.add(a.map(i=>v[i]).sort((a,b)=>a-b).join(','));if(a.reduce((t,i)=>t+v[i],0)===26)sum26++;if(examples.length<3)examples.push(a.map(i=>letters[i]).join(''));}return;}for(let i=0;i<22;i++){let b=BigInt(v[i]);walk([...a,i],p*b,s*b+p);}}walk([],1n,0n);rows.push({n,count,multisets:sets.size,sum26,examples});}return rows;}
const result=Object.fromEntries(Object.entries(maps).map(([k,v])=>[k,scan(v)]));
console.log(result);
```
