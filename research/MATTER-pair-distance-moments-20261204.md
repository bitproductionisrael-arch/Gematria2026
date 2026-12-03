# מרחק בין שתי נקודות אקראיות בתיבה — MATTER-pair-distance-moments-20261204
מודל: שתי נקודות בלתי תלויות ואחידות בנפח תיבה מלבנית רציפה. D הוא המרחק האוקלידי. לא ניסוי פיזיקלי.
לכל ציר באורך a, צפיפות הפרש הקואורדינטות משולשית: (a-|x|)/a² בתחום [-a,a]. אינטגרציה נותנת E[X^(2k)]=2a^(2k)/((2k+1)(2k+2)).
נסמן p_j=sum(a^j,b^j,c^j), S=a+b+c, Q=ab+ac+bc, V=abc.
E[D²]=p2/6; E[D⁴]=(7p4+5p2²)/180.
ניוטון: p2=S²−2Q; p4=S⁴−4S²Q+2Q²+4SV.
לכן בהינתן S,Q, הפרש המומנט הרביעי הוא 7SΔV/45. אפשר לשחזר V ואז את שלוש הצלעות כשורשי x³−Sx²+Qx−V. אין צורך במידע כיווני.
תיבה 8,20,26: p2=1140,p4=621072,E[D²]=190,E[D⁴]=60252.8.
תיבה 10,16,28: p2=1140,p4=690192,E[D²]=190,E[D⁴]=62940.8. הפרש 2688 בדיוק; שונות D² היא 24152.8 מול 26840.8.
תחזית: מדידות זוגות נקודות אחידות יבדילו במומנט רביעי ולא בשני; נדרש אומדן שגיאה וניסוי. אין טענת קדימות עולמית.
קוד JS שבוצע:
```js
const rows=[];let n=0,hit=0,conditional=0;
for(let a=1;a<=18;a++)for(let b=a;b<=Math.floor((54-a)/2);b++){
let c=54-a-b;n++;let q=a*b+a*c+b*c;
let p2=a*a+b*b+c*c,p4=a**4+b**4+c**4,m=7*p4+5*p2*p2;
if(q===888){conditional++;rows.push({a,b,c,p2,p4,m,mean:p2/6,fourth:m/180})}
if(q===888&&m===7*(8**4+20**4+26**4)+5*1140**2)hit++;
}
console.log({n,hit,conditional,rows});
```
פלט: n=243,hit=1,conditional=2; m=10845504,11329344 בהתאמה. הגבולות נובעים מ-a<=b<=c ומסכום 54.
RG-R: {"id":"RG-R.A-002-DISTANCE4","version":1,"date":"2026-12-04","source":"research/MATTER-pair-distance-moments-20261204.md","family":"RG-R.S-002","formula":"S=54; Q=888; E[D^4]=60252.8","null_model":"uniform sorted positive integer triples summing to 54","trials":243,"matches":1,"exact_fraction":"1/243","grade":"R1","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"inferential R0; equivalent to volume at fixed S,Q","sensitivity":[{"condition":"Q=888","trials":2,"matches":1}],"negative":"not independent; ideal continuous uniform points, no experiment"}
הקשר למחקר המומנטים ולשונות ההיטל שכבר באינדקס: זהו יישום תצפיתי אחר של אותו אינווריאנט נפח, לא ראיה עצמאית. מבחן היסטורי בדיעבד; אין חסם כולל.