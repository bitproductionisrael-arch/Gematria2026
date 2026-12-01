# SPIRIT R20 — שלמות חתימת בראשית

2026-12-01. מקור הטקסט: בראשית א:א, בראשית ברא אלהים את השמים ואת הארץ. ערכי גימטריה רגילה: 913,203,86,401,395,407,296. המשך ל-R19.

מכפלה 304153525784175760; סכום קבוצות שלוש ספרות בבסיס 1000: 2701. בסריקת כל 127 תת-הקבוצות הלא ריקות, מסכות ההתאמה הן 1,2,4,8,16,32,64,127 בלבד. לכן מתוך 120 קבוצות בגודל 2–7 רק הקבוצה המלאה מתאימה. ב-140 בקרות שינוי מילה אחת ב-±1 עד ±10, 136 ללא התאמה בגודל 2–6 ו-4 עם התאמה אחת. אין כאן אומדן מובהקות לכל התורה. חיפוש ממוקד subset genesis product לא העלה התאמה ישירה בתוצאות שנבדקו; מקוריות מלאה אינה מובטחת.

## שחזור Python
```python
from math import prod
A=[913,203,86,401,395,407,296]
def fold(p):
    s=0
    while p:
        p,r=divmod(p,1000)
        s+=r
    return s
def scan(a):
    out=[]
    for m in range(1,128):
        b=[x for i,x in enumerate(a) if m>>i&1]
        if fold(prod(b))==sum(b): out.append(m)
    return out
assert scan(A)==[1,2,4,8,16,32,64,127]
from collections import Counter
c=Counter()
for i in range(7):
    for d in range(-10,11):
        if not d: continue
        b=A.copy(); b[i]+=d
        c[sum(1 for m in scan(b) if m!=127 and m&(m-1))]+=1
assert c=={0:136,1:4}
```
החישוב אומת בפועל ב-JavaScript BigInt; הקוד בפייתון מספק שחזור עצמאי. הפרשנות הסמלית פתוחה.
