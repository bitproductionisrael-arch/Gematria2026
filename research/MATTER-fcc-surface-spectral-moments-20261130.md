# MATTER — FCC surface spectral moments (2026-11-30)
שאלת המחקר: האם ספקטרום תנודות סקלרי של גביש טטראהדרלי סופי חושף את פני השטח ואת המשולשים המקומיים?
מודל: קואורדינטות שלמות אי-שליליות שסכומן n−1; קשת מעבירה יחידה בין שתי קואורדינטות. L=D−A הוא לפלסיאן גרף, לא מטריצת אלסטיות וקטורית. עבור מסות וקפיצים סקלריים זהים λ=ω²m/κ.
## משפט
לנקודה בעלת s רכיבים חיוביים יש 3s שכנים. מספרן C(4,s)C(n−2,s−1), n≥2, לפי בחירת התמיכה וחלוקת n−1 ל-s חלקים חיוביים. כל משולש הוא אחד משני סוגים: שלוש נקודות u+e_i עם בסיס סכום n−2, או שלוש נקודות w−e_i עם שלושה רכיבים חיוביים ב-w וסכום n. לכן מספר המשולשים 4[C(n+1,3)+C(n,3)]. הסיווג נובע מכך ששני וקטורי הפרש e_i−e_j של שכנים חייבים לחלוק מקור או יעד כדי שגם הפרשם יהיה שורש. 
אם d הוא דרגת קודקוד, עקבות L: M1=Σd; M2=Σ(d²+d); M3=Σ(d³+3d²)−6t. נובע מפיתוח עקבה מחזורית, A ללא לולאות, (A²)ii=d_i ו-tr(A³)=6t.
תחזית: עבור n=16, {"n":16,"V":816,"E":4080,"triangles":4960,"degreeCounts":[4,84,364,364],"moments":[8160,93120,1137720]}. מדידת שלושת מומנטי התדר בריבוע מאפשרת לבחון את המודל בלי התאמת תדרים בודדים. אין כאן ניסוי או טענה לחידוש עולמי; חיפוש מאגר ממוקד tetrahedron Laplacian spectrum לא החזיר תוצאות. נוסחאות עקבה סטנדרטיות בתורת הגרפים. 
## קוד שחזור JavaScript (בוצע)
```js
const C=(n,k)=>{if(n<k)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return Math.round(r)};
function run(n){const P=[];for(let a=0;a<n;a++)for(let b=0;b<n-a;b++)for(let c=0;c<n-a-b;c++)P.push([a,b,c,n-1-a-b-c]);const M=new Map(P.map((p,i)=>[p.join(","),i]));const A=P.map(p=>{const s=new Set();for(let i=0;i<4;i++)if(p[i])for(let j=0;j<4;j++)if(i!==j){let q=p.slice();q[i]--;q[j]++;s.add(M.get(q.join(",")))}return s});let t=0;for(let i=0;i<A.length;i++)for(const j of A[i])if(j>i)for(const k of A[j])if(k>j&&A[i].has(k))t++;const d=A.map(s=>s.size);const sums=[1,2,3].map(k=>d.reduce((a,x)=>a+x**k,0));const pred=4*(C(n+1,3)+C(n,3));if(t!==pred)throw Error("triangle "+n);for(let s=1;s<=4;s++)if(d.filter(x=>x===3*s).length!==C(4,s)*C(n-2,s-1))throw Error("degree "+n);return {n,V:P.length,E:sums[0]/2,triangles:t,degreeCounts:[3,6,9,12].map(x=>d.filter(y=>y===x).length),moments:[sums[0],sums[1]+sums[0],sums[2]+3*sums[1]-6*t]}}
const rows=Array.from({length:29},(_,i)=>run(i+2)); console.log(JSON.stringify(rows));
```
## פלט בפועל
```json
[
  {
    "n": 2,
    "V": 4,
    "E": 6,
    "triangles": 4,
    "degreeCounts": [
      4,
      0,
      0,
      0
    ],
    "moments": [
      12,
      48,
      192
    ]
  },
  {
    "n": 3,
    "V": 10,
    "E": 24,
    "triangles": 20,
    "degreeCounts": [
      4,
      6,
      0,
      0
    ],
    "moments": [
      48,
      300,
      2040
    ]
  },
  {
    "n": 4,
    "V": 20,
    "E": 60,
    "triangles": 56,
    "degreeCounts": [
      4,
      12,
      4,
      0
    ],
    "moments": [
      120,
      912,
      7656
    ]
  },
  {
    "n": 5,
    "V": 35,
    "E": 120,
    "triangles": 120,
    "degreeCounts": [
      4,
      18,
      12,
      1
    ],
    "moments": [
      240,
      2040,
      19152
    ]
  },
  {
    "n": 6,
    "V": 56,
    "E": 210,
    "triangles": 220,
    "degreeCounts": [
      4,
      24,
      24,
      4
    ],
    "moments": [
      420,
      3840,
      38640
    ]
  },
  {
    "n": 7,
    "V": 84,
    "E": 336,
    "triangles": 364,
    "degreeCounts": [
      4,
      30,
      40,
      10
    ],
    "moments": [
      672,
      6468,
      68232
    ]
  },
  {
    "n": 8,
    "V": 120,
    "E": 504,
    "triangles": 560,
    "degreeCounts": [
      4,
      36,
      60,
      20
    ],
    "moments": [
      1008,
      10080,
      110040
    ]
  },
  {
    "n": 9,
    "V": 165,
    "E": 720,
    "triangles": 816,
    "degreeCounts": [
      4,
      42,
      84,
      35
    ],
    "moments": [
      1440,
      14832,
      166176
    ]
  },
  {
    "n": 10,
    "V": 220,
    "E": 990,
    "triangles": 1140,
    "degreeCounts": [
      4,
      48,
      112,
      56
    ],
    "moments": [
      1980,
      20880,
      238752
    ]
  },
  {
    "n": 11,
    "V": 286,
    "E": 1320,
    "triangles": 1540,
    "degreeCounts": [
      4,
      54,
      144,
      84
    ],
    "moments": [
      2640,
      28380,
      329880
    ]
  },
  {
    "n": 12,
    "V": 364,
    "E": 1716,
    "triangles": 2024,
    "degreeCounts": [
      4,
      60,
      180,
      120
    ],
    "moments": [
      3432,
      37488,
      441672
    ]
  },
  {
    "n": 13,
    "V": 455,
    "E": 2184,
    "triangles": 2600,
    "degreeCounts": [
      4,
      66,
      220,
      165
    ],
    "moments": [
      4368,
      48360,
      576240
    ]
  },
  {
    "n": 14,
    "V": 560,
    "E": 2730,
    "triangles": 3276,
    "degreeCounts": [
      4,
      72,
      264,
      220
    ],
    "moments": [
      5460,
      61152,
      735696
    ]
  },
  {
    "n": 15,
    "V": 680,
    "E": 3360,
    "triangles": 4060,
    "degreeCounts": [
      4,
      78,
      312,
      286
    ],
    "moments": [
      6720,
      76020,
      922152
    ]
  },
  {
    "n": 16,
    "V": 816,
    "E": 4080,
    "triangles": 4960,
    "degreeCounts": [
      4,
      84,
      364,
      364
    ],
    "moments": [
      8160,
      93120,
      1137720
    ]
  },
  {
    "n": 17,
    "V": 969,
    "E": 4896,
    "triangles": 5984,
    "degreeCounts": [
      4,
      90,
      420,
      455
    ],
    "moments": [
      9792,
      112608,
      1384512
    ]
  },
  {
    "n": 18,
    "V": 1140,
    "E": 5814,
    "triangles": 7140,
    "degreeCounts": [
      4,
      96,
      480,
      560
    ],
    "moments": [
      11628,
      134640,
      1664640
    ]
  },
  {
    "n": 19,
    "V": 1330,
    "E": 6840,
    "triangles": 8436,
    "degreeCounts": [
      4,
      102,
      544,
      680
    ],
    "moments": [
      13680,
      159372,
      1980216
    ]
  },
  {
    "n": 20,
    "V": 1540,
    "E": 7980,
    "triangles": 9880,
    "degreeCounts": [
      4,
      108,
      612,
      816
    ],
    "moments": [
      15960,
      186960,
      2333352
    ]
  },
  {
    "n": 21,
    "V": 1771,
    "E": 9240,
    "triangles": 11480,
    "degreeCounts": [
      4,
      114,
      684,
      969
    ],
    "moments": [
      18480,
      217560,
      2726160
    ]
  },
  {
    "n": 22,
    "V": 2024,
    "E": 10626,
    "triangles": 13244,
    "degreeCounts": [
      4,
      120,
      760,
      1140
    ],
    "moments": [
      21252,
      251328,
      3160752
    ]
  },
  {
    "n": 23,
    "V": 2300,
    "E": 12144,
    "triangles": 15180,
    "degreeCounts": [
      4,
      126,
      840,
      1330
    ],
    "moments": [
      24288,
      288420,
      3639240
    ]
  },
  {
    "n": 24,
    "V": 2600,
    "E": 13800,
    "triangles": 17296,
    "degreeCounts": [
      4,
      132,
      924,
      1540
    ],
    "moments": [
      27600,
      328992,
      4163736
    ]
  },
  {
    "n": 25,
    "V": 2925,
    "E": 15600,
    "triangles": 19600,
    "degreeCounts": [
      4,
      138,
      1012,
      1771
    ],
    "moments": [
      31200,
      373200,
      4736352
    ]
  },
  {
    "n": 26,
    "V": 3276,
    "E": 17550,
    "triangles": 22100,
    "degreeCounts": [
      4,
      144,
      1104,
      2024
    ],
    "moments": [
      35100,
      421200,
      5359200
    ]
  },
  {
    "n": 27,
    "V": 3654,
    "E": 19656,
    "triangles": 24804,
    "degreeCounts": [
      4,
      150,
      1200,
      2300
    ],
    "moments": [
      39312,
      473148,
      6034392
    ]
  },
  {
    "n": 28,
    "V": 4060,
    "E": 21924,
    "triangles": 27720,
    "degreeCounts": [
      4,
      156,
      1300,
      2600
    ],
    "moments": [
      43848,
      529200,
      6764040
    ]
  },
  {
    "n": 29,
    "V": 4495,
    "E": 24360,
    "triangles": 30856,
    "degreeCounts": [
      4,
      162,
      1404,
      2925
    ],
    "moments": [
      48720,
      589512,
      7550256
    ]
  },
  {
    "n": 30,
    "V": 4960,
    "E": 26970,
    "triangles": 34220,
    "degreeCounts": [
      4,
      168,
      1512,
      3276
    ],
    "moments": [
      53940,
      654240,
      8395152
    ]
  }
]
```
29 סדרים, 145 בדיקות ספירה (משולשים וארבע דרגות בכל סדר), אפס כישלונות. המומנטים מחושבים באמצעות זהויות עקבה ולא דיאגונליזציה עצמאית.