# ROVGRID — עצרת כ״ב האותיות ונ׳ שערי בינה
תאריך: 2026-12-05 | ייחוס להצעת עמית מייק רוב בשיחה | RG-R0

## זהות חשבונית
22! = 1,124,000,727,777,607,680,000.
בבסיס עשרוני: מספר הספרות 22; סכום הספרות 72; ההפרש 50.
22 + 50 = 72.
22⁴ = 234256; סכום ספרות 22; 256−234=22. אלו תכונות עשרוניות נפרדות, לא ראיות בלתי תלויות.
22!/(20!×2!) = 231; מספר זוגות לא מסודרים של אותיות שונות, בהתאמה לרל״א שערים.

## מקורות
- ספר יצירה, גרסת הגר״א 2:5: כ״ב אותיות יסוד ורל״א שערים. https://www.sefaria.org/Sefer_Yetzirah_Gra_Version.2.5
- ראש השנה כא ע״ב: חמישים שערי בינה נבראו בעולם. https://www.sefaria.org/Rosh_Hashanah.21b.1
- Timothy Scott, Edom and Eden: remarks on cosmogonic symbolism, Vincit Omnia Veritas 3.1 (2007), כבר מציג 50+22=72 בהקשר סמלי. https://www.academia.edu/21809622/Edom_and_Eden_remarks_on_cosmogonic_symbolism
- תכונות העצרת מתועדות גם במחשבון https://zeptomath.com/calculators/factorial.php?hl=en&number=22
- מספרים שאורך הייצוג העשרוני של עצרתם שווה להם: https://proofwiki.org/wiki/Numbers_Equal_to_Number_of_Digits_in_Factorial

## שחזור ובקרה
```python
from math import factorial, comb
s = str(factorial(22))
assert len(s) == 22
assert sum(map(int,s)) == 72
assert sum(map(int,s))-len(s) == 50
assert comb(22,2) == 231
q,r = divmod(22**4,1000)
assert r-q == 22
assert sum(map(int,str(22**4))) == 22
for n in range(1,25):
    t=str(factorial(n))
    if len(t)==n or n>=20:
        print(n,len(t),sum(map(int,t)),sum(map(int,t))-len(t))
```
פלט בקרה (n, אורך, סכום, הפרש): [[1,1,1,0],[20,19,54,35],[21,20,63,43],[22,22,72,50],[23,23,99,76],[24,24,81,57]].
החידוש המועמד: הצמדת שלושת המושגים 22/50/72 לשלוש תכונות של אותה עצרת, ולא עצם המשוואה 22+50=72 או עצם תכונות העצרת. בחיפוש ממוקד לא אותר תקדים מפורש לחיבור המשולש; אין הוכחת קדימות עולמית. פרשנות סמלית, לא טענה שהטקסט העתיק מכיל את פעולת העצרת או מוכיח קשר סיבתי. אין אומדן נדירות.
