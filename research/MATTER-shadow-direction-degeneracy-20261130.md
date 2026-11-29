# MATTER — ניוון כיווני הצל הטטראהדרלי
30.11.2026. המשך למחקר MATTER-tetrahedron-shadow-165-651-20261130.md.
## משפט
לסריג a+b+c+d=n−1, כיוון שלם פרימיטיבי v שסכומו אפס, נגדיר k כסכום רכיביו החיוביים. מספר הכיוונים הלא מכוונים בעלי k נתון הוא 6 עבור k=1, ועבור k>1 הוא 5 J₂(k)=5 k²∏(1−1/p²), המכפלה על הראשוניים המחלקים k.
הוכחה: לפני סינון פרימיטיביות, מספר הווקטורים המכוונים הוא 12+24(k−1)+8 C(k−1,2)+6(k−1)²=10k²+2. ארבעת האיברים מייצגים תמיכות סימנים (1,1), (1,2) או (2,1), (1,3) או (3,1), (2,2). כל וקטור הוא כפולה חיובית יחידה של פרימיטיבי; היפוך מוביוס נותן 10J₂(k) עבור k>1, כי סכום מוביוס על מחלקי k מתאפס. חלוקה בשניים מזהה v ו־−v.
## עומק
H(j)=P(n−jk), כאשר P(t)=t(t+1)(t+2)/6 עבור t>0 ואפס אחרת. H(j) סופר זוגות במרחק j צעדים באותו סיב. מספר הסיבים בעומק m הוא H(m−1)−2H(m)+H(m+1), ולכן כל היסטוגרמת העומק תלויה רק ב־k. עבור n=16,k=7: H=816,165,4,0. עומקים 490,157,4; 651 מיקומים ו־165 מוסתרות. קיימים בדיוק 240 כיוונים לא מכוונים, 13 מחלקות עד S4 והיפוך. לכן ההיטל אינו מזהה כיוון יחיד אפילו עד סימטריה. סכום ריבועי העומקים 1154=816+2(165+4), תחזית למודל אידיאלי של סכימת אמפליטודות שוות פאזה בכל פיקסל נפרד; לא מדידת עקיפה או ניסוי.
## קוד שחזור (Python)
```python
from itertools import product
from math import gcd
from functools import reduce
from collections import Counter
P=[(a,b,c,15-a-b-c) for a in range(16) for b in range(16-a) for c in range(16-a-b)]
hist=Counter(); types=set()
for a,b,c in product(range(-7,8),repeat=3):
    v=(a,b,c,-a-b-c)
    if sum(max(x,0) for x in v)!=7 or reduce(gcd,v)!=1 or next(x for x in v if x)!=abs(next(x for x in v if x)): continue
    types.add(min(tuple(sorted(v)),tuple(sorted(-x for x in v))))
    h=Counter()
    for p in P:
        if all(x-y>=0 for x,y in zip(p,v)): continue
        m=1
        while all(x+y>=0 for x,y in zip(p,v)):
            p=tuple(x+y for x,y in zip(p,v)); m+=1
        h[m]+=1
    hist[tuple(h[i] for i in (1,2,3))]+=1
print(hist,len(types))
```
פלט בפועל מהרצת JS שקולה: {"checks":240,"hist":{"0,490,157,4":240}}. סריקת k=1..15: מספר כיוונים 6,15,40,60,120,120,240,240,360,360,600,480,840,720,960; מספר מחלקות 1,2,3,4,7,7,13,13,18,19,30,23,41,36,44.
## גבולות
חיפוש ממוקד במאגר: tetrahedron shadow, projection multiplicity, coherent overlap; לא נמצא משפט ספירת הכיוונים בתוצאות. אין טענה לחדשנות בספרות המתמטית. המודל קומבינטורי; אין ראיה פיזיקלית. מקור פנימי: research/MATTER-tetrahedron-shadow-165-651-20261130.md.