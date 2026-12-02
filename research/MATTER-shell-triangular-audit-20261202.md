# MATTER — ביקורת קליפות ומספרים משולשיים
2026-12-02
שחזור חישובי של תוצאה קודמת. P_n=sum j². משוואת החפיפה היא 8P_n+1 ריבוע אי זוגי. פלט [n,k,P]: [[1,1,1],[5,10,55],[6,13,91],[85,645,208335]].
קוד JS:
```js
const hits=[];for(let n=1;n<=100000;n++){let p=n*(n+1)*(2*n+1)/6,d=8*p+1,k=Math.floor(Math.sqrt(d));if(k*k===d)hits.push([n,(k-1)/2,p])}console.log(hits)
```
כל השלמים במבחן קטנים מ-2^53; ניתן להשתמש גם בשורש שלם לאימות. במודל אטום מימני מספר האורביטלים בקליפה n הוא n², עם ספין 2n². אין להסיק תפוסה בפועל. רגישות: בתחום 1–7 יש 3 התאמות מתוך 7, לעומת 4/100000. לכן R2 מתאר את מרחב המספרים בלבד ולא נדירות פיזיקלית. הזהות מוכרת, אין טענת חידוש או מיצוי גלובלי.
{"id":"RG-R.A-TRIANGULAR-PYRAMIDAL","version":1,"date":"2026-12-02","source":"research/MATTER-shell-triangular-audit-20261202.md","formula":"8P_n+1 square; P_n=n(n+1)(2n+1)/6","trials":100000,"matches":4,"grade":"R2","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"inferential R0","sensitivity":[{"trials":7,"matches":3,"condition":"first seven shells","grade":"none"}]}
