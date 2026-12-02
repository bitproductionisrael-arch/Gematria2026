# שטח צל איזוטרופי: הבחנה בין תיבות באמצעות שונות
2026-12-03
## מודל והוכחה
לתיבה אטומה עם צלעות a,b,c, שטח ההיטל האורתוגרפי בכיוון יחידה u הוא A=bc|ux|+ac|uy|+ab|uz| (סכום פאות פונות לצופה). בכיוון אחיד על הספירה E|ui|=1/2, E ui²=1/3, E|ui uj|=2/(3π), האחרון מתקבל מאינטגרציה באוקטנט: z אחיד ב-[0,1], φ אחידה ב-[0,π/2], E(1−z²)=2/3 ו-E(cosφ sinφ)=1/π. נסמן S=a+b+c,Q=ab+ac+bc,V=abc,D=(ab)²+(ac)²+(bc)². אז E A=Q/2; Var A=D/3+2(Q²−D)/(3π)−Q²/4. וכן D=Q²−2SV. לכן כאשר S,Q ידועים, השונות מזהה את הנפח ומכאן את שלוש הצלעות עד תמורה באמצעות הפולינום הקובי. זהו יישום של נוסחת ההיטל של קושי, לא טענה לחידוש עולמי. מקור רקע: https://en.wikipedia.org/wiki/Cauchy%27s_surface_area_formula (לא נבדק ברשת במחזור זה). ההוכחה עצמאית.
## תוצאות
8,20,26: D=339264, ממוצע 444, שונות 11292.177109769; 10,16,28: D=304704, ממוצע 444, שונות 7106.036887444. הפרש 4186.140222325. קוודרטורת אמצע 400×400 באוקטנט: בהתאמה ממוצע 444.005221567 בשניהם, שונות 11289.427892 ו-7103.303249. ביקורת קובייה 18,18,18: ממוצע 486, שונות 2439.594448; קוודרטורה 486.004648,2438.227886. סטייה נומרית אינה ראיה ניסויית.
תחזית: צילום אורתוגרפי של דגמים אטומים בסיבובים אחידים, באותו קנה מידה, ייתן ממוצעים שווים ושונויות שונות. תאורה, פרספקטיבה, רעש והטיית כיוון מחייבים כיול.
## נדירות
{
  "id": "RG-R.A-002-PROJECTION-VARIANCE",
  "version": 1,
  "date": "2026-12-03",
  "source": "research/MATTER-isotropic-projection-variance-20261203.md",
  "family": "RG-R.S-002",
  "formula": "S=54,Q=888,D=(ab)^2+(ac)^2+(bc)^2=339264",
  "null_model": "uniform sorted positive integer triples summing to 54",
  "trials": 243,
  "matches": 1,
  "exact_fraction": "1/243",
  "grade": "R1",
  "type": "exact finite descriptive frequency",
  "selection": "retrospective",
  "multiple_testing": "inferential R0; D=Q²−2SV, equivalent to volume at fixed S,Q; do not multiply with moment or residue selectors",
  "sensitivity": [
    {
      "condition": "Q=888",
      "trials": 2,
      "matches": 1
    }
  ],
  "original_tags_status": "not verified",
  "negative": "not independent evidence; no laboratory validation"
}
## קוד שחזור JS
```js
function stats(a,b,c){let Q=a*b+a*c+b*c,D=(a*b)**2+(a*c)**2+(b*c)**2;return [Q,D,Q/2,D/3+2*(Q*Q-D)/(3*Math.PI)-Q*Q/4]}
let n=0,k=0,h=[];for(let a=1;a<=18;a++)for(let b=a;b<=Math.floor((54-a)/2);b++){let c=54-a-b; n++;let [Q,D]=stats(a,b,c);if(Q===888){k++;if(D===339264)h.push([a,b,c])}}console.log(n,k,h);
for(const x of [[8,20,26],[10,16,28],[18,18,18]]){let [a,b,c]=x,s=0,t=0,N=400;for(let i=0;i<N;i++){let z=(i+.5)/N,r=Math.sqrt(1-z*z);for(let j=0;j<N;j++){let p=(j+.5)*Math.PI/(2*N),v=b*c*r*Math.cos(p)+a*c*r*Math.sin(p)+a*b*z;s+=v;t+=v*v}}console.log(x,stats(...x),s/N/N,t/N/N-(s/N/N)**2)}
```
הקשר: מחקר המומנטים ומחקרי ההיטל הקודמים במצב MATTER; אין טענת אי-כפילות מלאה מול כלל הספרות או המאגר. אין חסם קורפוס משותף.
