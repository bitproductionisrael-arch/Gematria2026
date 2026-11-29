# SPIRIT — השלמת אימות Halehame
29.11.2026

פער מתוך research/rovgrid-enoch48-geez-asus-shekhinah-2026-11-13.md נסגר. מקור הטבלה: https://www.geez.org/Numerals/Numerology.html (Debtera Halehame). המקור מציין שימוש מסורתי בצורת העיצור הראשונה. אין טענה לקידוד זהות.

እግዚአ መናፍስት: 40+200+80+40+4+30+700+7+10=1111.
ኢየሱስ: 40+90+7+7=144.
בקרת משקלי תנועות: 6146 ו-266. דוגמת המקור ክርስቶስ=50+6+7+10+7=80.

```js
const m={'ሰ':7,'የ':90,'አ':40,'ገ':200,'ዘ':80,'መ':4,'ነ':30,'ፈ':700,'ተ':10,'ከ':50,'ረ':6};
function sum(s,full=false){return [...s.replace(/ /g,'')].reduce((a,c)=>{let n=c.codePointAt(0);return a+m[String.fromCodePoint(n-n%8)]*(full?n%8+1:1)},0)}
console.assert(sum('እግዚአ መናፍስት')===1111);console.assert(sum('ኢየሱስ')===144);console.assert(sum('እግዚአ መናፍስት',true)===6146);console.assert(sum('ኢየሱስ',true)===266);console.assert(sum('ክርስቶስ')===80);
```

## פער שני: הספר הסודי של יוחנן
Waldstein & Wisse 1995, Appendix 2 pp.182–183: https://rexresearch1.com/DeadSeaScrolls/ApocryphonJohnSynopsisWaldstein.pdf . BG מציין 360, II מציין 365. ספירת עץ BG: 12+12×7+12×7×3=348; אם מוסיפים 12 עידנים מתקבל 360, אך עידנים אינם בהכרח מלאכים. II: 12×7×6=504 ולא 365. לכן אין מנגנון יחיד מוכח, וגרסאות שונות אינן ניתנות לאיחוד ללא הנחות. 

## פער שלישי: הליוס
Pachoumi 2015 p.395 מזהה Iao בשורה 991 ומקבילות ב-1000,1010,1034: https://www.researchgate.net/publication/283592147_The_Religious_and_Philosophical_Assimilations_of_Helios_in_the_Greek_Magical_Papyri . עדות משנית, לא אימות עצמאי של נוסח יווני מלא.
