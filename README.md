# TEL3

Interaktivní učebnice na https://svrbinek.github.io/TEL3/.

- `index.html`: původní teorie skin efektu.
- `vektorovy-potencial.html`: původní teorie vektorového potenciálu.
- `priklady.html`: úloha 1, stacionární Ampérův zákon, MathJax a interaktivní model dlouhého vodiče.

Zadání bylo 6. 12. 2026 ověřeno v místním originálu `Test TEL3-1-1.doc`: „Napište 1. Maxwellovu rovnici pro stacionární pole v integrálním a diferenciálním tvaru. (1b)“. Číselná ukázka je vlastní doplnění. Dokument ani osobní údaje z něj se nepublikují.

PDF https://home.zcu.cz/~ledv/TEL3/Doporucene_priklady_TEL3.pdf je seznam doporučených příkladů ve skriptech, nikoli tento test. Totožnost případného jiného prvního PDF z původního chatu není potvrzena.

Bez sestavování: statické HTML/CSS/JS. MathJax 3.2.2 se načítá z jsDelivr a vyžaduje připojení. Volba barevného režimu se ukládá jen v prohlížeči.

Kontroly: `node --check site.js`, `node --check priklady.js`, `node --test tests/lesson.test.cjs`.
