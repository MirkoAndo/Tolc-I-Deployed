window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-01"] = {
  id: "m3-01",
  sections: {
    intro: String.raw`
<p>Il passaggio dall'aritmetica all'<strong>algebra</strong> consiste nell'introdurre le <em>lettere</em> al posto dei numeri. Non è un'astrazione fine a se stessa: scrivere una relazione con lettere permette di dimostrare proprietà valide per <strong>infiniti numeri</strong> contemporaneamente, modellare problemi fisici e geometrici e trasformare frasi in linguaggio naturale in formule manipolabili.</p>
<p>Nel TOLC-I la capacità di tradurre fedelmente una frase verbale in un'espressione algebrica (es. «il quadrato della differenza» contro «la differenza dei quadrati») e di valutare un'espressione controllandone il dominio è uno dei mattoni fondamentali su cui si reggono tutti i moduli successivi.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere variabili, costanti e parametri in un'espressione algebrica.</li>
  <li>Tradurre senza ambiguità enunciati verbali in espressioni algebriche e viceversa.</li>
  <li>Valutare numericamente un'espressione letterale sostituendo con cura le parentesi per numeri negativi e frazioni.</li>
  <li>Determinare il dominio (condizioni di significato) di espressioni razionali, fratte e irrazionali elementari.</li>
  <li>Riconoscere la differenza tra <strong>equivalenza algebrica</strong> (identità) ed <strong>equazione</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede proprietà delle operazioni e gerarchia di calcolo (Lezione 1.2) e proprietà delle potenze (Lezione 2.1).</p>
`,
    theory: String.raw`
<h3>1. Che cos'è un'espressione algebrica?</h3>
<p>Un'<strong>espressione algebrica</strong> è una scrittura ottenuta combinando numeri e lettere (variabili) tramite le operazioni aritmetiche (addizione, sottrazione, moltiplicazione, divisione, elevamento a potenza ed estrazione di radice) e parentesi. Per convenzione si omette il simbolo di moltiplicazione tra numero e lettera ($3x = 3\cdot x$) e tra lettere diverse ($ab = a\cdot b$).</p>
<p>In base a dove compaiono le lettere, distinguiamo tre famiglie:</p>
<ul>
  <li><strong>Espressioni intere:</strong> nessuna variabile compare a denominatore né sotto radice (es. $3x^2 - 5xy + 2$). Sono definite per qualunque valore reale delle variabili.</li>
  <li><strong>Espressioni frazionarie (o fratte):</strong> almeno una variabile compare al denominatore (es. $\frac{2x+1}{x-3}$). Richiedono di escludere i valori che annullano il denominatore.</li>
  <li><strong>Espressioni irrazionali:</strong> almeno una variabile compare sotto radice (es. $\sqrt{x-1}$). Se l'indice è pari, richiedono radicando $\ge 0$.</li>
</ul>

<h3>2. Valutazione numerica e regola delle parentesi</h3>
<p>Sostituire un numero al posto di una lettera significa sostituire <em>l'intero blocco</em> tra parentesi. Questa abitudine elimina istantaneamente uno degli errori più frequenti: valutare $-x^2$ per $x = -3$ dà $-(-3)^2 = -9$, e <strong>non</strong> $+9$! Allo stesso modo, sostituire $x = -2$ in $x^3 - 3x$ significa calcolare $(-2)^3 - 3(-2) = -8 + 6 = -2$.</p>

<h3>3. Tradurre dall'italiano all'algebra (e viceversa)</h3>
<p>Nel linguaggio algebrico <strong>l'ordine delle parole rispecchia l'ordine delle operazioni dall'esterno verso l'interno</strong>: l'ultima parola-operazione letta è di solito la più esterna! Esempi cruciali:</p>
<ul>
  <li>«Il <strong>quadrato</strong> della <em>somma</em> di $a$ e $b$» $\to$ prima la somma, poi il quadrato: $(a + b)^2$.</li>
  <li>«La <strong>somma</strong> dei <em>quadrati</em> di $a$ e $b$» $\to$ prima i quadrati, poi la somma: $a^2 + b^2$.</li>
  <li>«Il <strong>doppio</strong> del <em>quadrato</em> di $x$» $\to 2x^2$, diverso da «il <strong>quadrato</strong> del <em>doppio</em> di $x$» $\to (2x)^2 = 4x^2$.</li>
</ul>

<h3>4. Equivalenza algebrica vs identità</h3>
<p>Due espressioni algebriche $A(x)$ e $B(x)$ si dicono <strong>equivalenti</strong> (sul dominio comune $D$) se assumono lo stesso identico valore numerico per <em>ogni</em> valore delle variabili in $D$. Scrivere $A(x) = B(x)$ in questo caso esprime un'<strong>identità</strong> (es. $2(x+3) = 2x + 6$). Se invece l'uguaglianza è vera solo per alcuni valori (o nessuno), si parla di <strong>equazione</strong>.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Variabile, costante e parametro</div>
  <ul>
    <li><strong>Variabile:</strong> lettera che rappresenta un valore arbitrario scelto in un insieme numerico (tipicamente $x, y, z$).</li>
    <li><strong>Costante:</strong> numero fisso determinato (es. $3$, $-\frac{1}{2}$, $\pi$, $e$).</li>
    <li><strong>Parametro:</strong> lettera che si considera fissata durante una data discussione, pur potendo variare da un caso all'altro (tipicamente $a, b, c, k, m$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Dominio (condizioni di significato) di un'espressione</div>
  <p>Il <strong>dominio</strong> (o campo di esistenza) di un'espressione algebrica in $\mathbb{R}$ è l'insieme di tutti i valori reali che, sostituiti alle variabili, rendono eseguibili tutte le operazioni presenti senza divisioni per zero né radici di indice pari di numeri negativi.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Identità algebrica</div>
  <p>Un'uguaglianza $A(x) = B(x)$ è un'<strong>identità</strong> sul dominio comune $D$ se è verificata per ogni $x \in D$. Per <em>dimostrare</em> un'identità occorre una deduzione algebrica generale; per <em>confutarla</em> basta un solo controesempio numerico in $D$!</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Condizioni di esistenza elementari</div>
  <ul>
    <li>Espressione <strong>intera</strong> $P(x)$: definita per ogni $x \in \mathbb{R}$.</li>
    <li>Frazione $\dfrac{A(x)}{B(x)}$: richiede <strong>$B(x) \neq 0$</strong>.</li>
    <li>Radice pari $\sqrt[2n]{A(x)}$: richiede <strong>$A(x) \ge 0$</strong>.</li>
    <li>Radice pari al denominatore $\dfrac{A(x)}{\sqrt[2n]{B(x)}}$: richiede <strong>$B(x) \gt 0$</strong> (strettamente!).</li>
    <li>Radice dispari $\sqrt[2n+1]{A(x)}$: non introduce restrizioni aggiuntive sul segno di $A(x)$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Espressione verbale</th>
        <th>Traduzione algebrica</th>
        <th>Osservazione / trappola</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Il successivo / precedente di un intero $n$</td><td>$n + 1$ / $n - 1$</td><td>Due consecutivi: $n,\; n+1$</td></tr>
      <tr><td>Un numero pari / dispari ($k \in \mathbb{Z}$)</td><td>$2k$ / $2k + 1$ (o $2k - 1$)</td><td>Due dispari consecutivi: $2k+1,\; 2k+3$</td></tr>
      <tr><td>Il doppio di $x$ aumentato di $3$</td><td>$2x + 3$</td><td>$\neq 2(x + 3)$ («il doppio di $x$ aumentato di $3$»)</td></tr>
      <tr><td>Il quadrato della differenza tra $a$ e $b$</td><td>$(a - b)^2$</td><td>$\neq a^2 - b^2$</td></tr>
      <tr><td>La differenza tra i quadrati di $a$ e $b$</td><td>$a^2 - b^2$</td><td>Non commutativa: conta l'ordine!</td></tr>
      <tr><td>Il reciproco della somma di $x$ e $y$</td><td>$\dfrac{1}{x + y}$ ($x+y \neq 0$)</td><td>$\neq \dfrac{1}{x} + \dfrac{1}{y}$</td></tr>
      <tr><td>La somma dei reciproci di $x$ e $y$</td><td>$\dfrac{1}{x} + \dfrac{1}{y}$ ($x, y \neq 0$)</td><td>Equivale a $\dfrac{x+y}{xy}$</td></tr>
      <tr><td>Il numero $x$ aumentato del suo $20\%$</td><td>$x + 0{,}2x = 1{,}2x$</td><td>$\neq x + 0{,}2$!</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Esempio di dimostrazione algebrica generale (trucco numerico)</div>
  <p>Considera il seguente gioco: «Pensa un numero $x$. Sommagli $3$. Moltiplica il risultato per $2$. Sottrai $6$. Dividi per $2$. Cosa ottieni?». Si ottiene sempre il numero di partenza $x$!</p>
  <p>In aritmetica si può solo provare qualche numero; in algebra lo si <strong>dimostra per tutti i numeri reali</strong> in una riga:</p>
  $$\frac{2(x + 3) - 6}{2} = \frac{2x + 6 - 6}{2} = \frac{2x}{2} = x. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — La somma di tre interi consecutivi è sempre multipla di $3$</div>
  <p>Sia $n \in \mathbb{Z}$ l'intero centrale dei tre. I tre interi consecutivi sono allora $n - 1$, $n$ e $n + 1$. La loro somma vale:</p>
  $$(n - 1) + n + (n + 1) = 3n.$$
  <p>Essendo $n \in \mathbb{Z}$, $3n$ è un multiplo di $3$ per qualunque scelta della terna (positiva, negativa o contenente lo $0$). $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Valutazione numerica con numeri negativi e frazioni</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il valore di $E(x, y) = -x^2 + 3xy - \dfrac{y}{x}$ per $x = -2$ e $y = 4$.</p>
    <ol class="step-list">
      <li>Prima controlliamo il dominio: $x = -2 \neq 0$, quindi l'espressione è definita.</li>
      <li>Sostituiamo usando <strong>parentesi</strong> intorno a ogni valore sostituito:
      $$E(-2, 4) = -(-2)^2 + 3(-2)(4) - \frac{4}{-2}.$$</li>
      <li>Valutiamo ogni termine rispettando la gerarchia:
        <ul>
          <li>$-(-2)^2 = -(4) = -4$ (il quadrato si applica a $-2$, il meno esterno resta fuori!).</li>
          <li>$3(-2)(4) = -24$.</li>
          <li>$-\dfrac{4}{-2} = -(-2) = +2$.</li>
        </ul>
      </li>
      <li>Sommiamo: $E(-2, 4) = -4 - 24 + 2 = -26$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Traduzione di un enunciato geometrico e determinazione del dominio</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un rettangolo ha la base che supera il doppio dell'altezza $h$ di $3\text{ cm}$. (a) Scrivi l'espressione del perimetro e dell'area in funzione di $h$. (b) Qual è il dominio geometrico di $h$? (c) Calcola area e perimetro per $h = 4\text{ cm}$.</p>
    <ol class="step-list">
      <li>Altezza $= h$; base $= 2h + 3$.</li>
      <li>Perimetro: $P(h) = 2(b + h) = 2\big((2h + 3) + h\big) = 2(3h + 3) = 6h + 6$.</li>
      <li>Area: $A(h) = b \cdot h = h(2h + 3) = 2h^2 + 3h$.</li>
      <li>Dominio geometrico: una lunghezza deve essere strettamente positiva, quindi $h \gt 0$ (automaticamente allora anche $2h + 3 \gt 3 \gt 0$).</li>
      <li>Per $h = 4\text{ cm}$: $P(4) = 24 + 6 = 30\text{ cm}$; $A(4) = 2(16) + 12 = 44\text{ cm}^2$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confutare o confermare un'equivalenza algebrica (TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Stabilisci se l'uguaglianza $\dfrac{1}{a} + \dfrac{1}{b} = \dfrac{2}{a + b}$ è un'identità per $a, b \gt 0$.</p>
    <ol class="step-list">
      <li>Per sospettare o confutare rapidamente al TOLC-I, proviamo due numeri semplici e <em>diversi</em> tra loro: ad esempio $a = 1$, $b = 2$ (nota: se provassimo $a = b = 1$ sembrerebbe vera: $1+1 = 2/2 = 1$ — non fidarti mai di un solo test!).</li>
      <li>Membro sinistro: $\dfrac{1}{1} + \dfrac{1}{2} = \dfrac{3}{2}$.</li>
      <li>Membro destro: $\dfrac{2}{1 + 2} = \dfrac{2}{3}$.</li>
      <li>Poiché $\dfrac{3}{2} \neq \dfrac{2}{3}$, l'uguaglianza <strong>non è un'identità</strong> (anzi, l'unico caso in cui è vera per $a, b \gt 0$ è proprio $a = b$).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 185" width="680" height="185" role="img" aria-label="Schema grafico che mostra la differenza tra (a+b)^2 e a^2+b^2">
    <text x="340" y="24" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Attenzione alla traduzione: (a + b)²  ≠  a² + b²</text>

    <!-- Left: (a+b)^2 -->
    <g transform="translate(80, 44)">
      <rect x="0" y="0" width="110" height="110" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
      <line x1="70" y1="0" x2="70" y2="110" stroke="#58a6ff" stroke-width="1.5" stroke-dasharray="4,3"></line>
      <line x1="0" y1="70" x2="110" y2="70" stroke="#58a6ff" stroke-width="1.5" stroke-dasharray="4,3"></line>
      <rect x="0" y="0" width="70" height="70" fill="rgba(88, 166, 255, 0.22)"></rect>
      <rect x="70" y="70" width="40" height="40" fill="rgba(57, 197, 207, 0.22)"></rect>
      <rect x="70" y="0" width="40" height="70" fill="rgba(227, 179, 65, 0.20)"></rect>
      <rect x="0" y="70" width="70" height="40" fill="rgba(227, 179, 65, 0.20)"></rect>
      <text x="35" y="40" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">a²</text>
      <text x="90" y="95" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">b²</text>
      <text x="90" y="40" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">ab</text>
      <text x="35" y="95" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">ab</text>
      <text x="55" y="130" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Quadrato della somma</text>
    </g>

    <!-- Not equal sign -->
    <text x="340" y="110" font-family="system-ui, sans-serif" font-size="34" font-weight="700" fill="#f78166" text-anchor="middle">≠</text>

    <!-- Right: a^2 + b^2 -->
    <g transform="translate(465, 44)">
      <rect x="0" y="0" width="70" height="70" fill="rgba(88, 166, 255, 0.22)" stroke="#58a6ff" stroke-width="2"></rect>
      <rect x="82" y="70" width="40" height="40" fill="rgba(57, 197, 207, 0.22)" stroke="#39c5cf" stroke-width="2"></rect>
      <text x="35" y="40" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">a²</text>
      <text x="102" y="95" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">b²</text>
      <text x="61" y="130" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#c9d1d9" text-anchor="middle">Somma dei quadrati</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Le due aree gialle $ab + ab = 2ab$ mostrano esattamente ciò che manca ad $a^2 + b^2$ per eguagliare $(a+b)^2$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Sostituire numeri negativi senza parentesi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare $x^2 - 2x$ per $x = -3$ scrivendo $-3^2 - 2\cdot(-3) = -9 + 6 = -3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la potenza deve elevare l'<em>intero</em> valore della variabile ($-3$), non solo il $3$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> metti sempre le parentesi attorno alla variabile sostituita: $(-3)^2 - 2(-3) = 9 + 6 = 15$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare «reciproco» con «opposto»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> tradurre «il reciproco di $x$» con $-x$, oppure «l'opposto di $x$» con $\frac{1}{x}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> sono due inversi completamente diversi: l'<em>opposto</em> è l'inverso rispetto alla somma ($x + (-x) = 0$); il <em>reciproco</em> è l'inverso rispetto al prodotto ($x \cdot \frac{1}{x} = 1$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> opposto di $x$ $\to -x$; reciproco di $x$ $\to \frac{1}{x}$ (con $x \neq 0$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere «$x$ aumentato del $15\%$» come $x + 15$ o $x + 0{,}15$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> tradurre «un prezzo $P$ aumenta del $15\%$» come $P + 0{,}15$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il $15\%$ è riferito a $P$, non al numero $1$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $P + \dfrac{15}{100}P = 1{,}15P$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il dominio di $\dfrac{1}{\sqrt{x}}$ con $x \ge 0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> porre solo $x \ge 0$ perché c'è una radice quadrata.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = 0$ la radice esiste ($\sqrt{0} = 0$), ma il denominatore si annulla!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> quando una radice di indice pari sta al denominatore, imponi la disuguaglianza <em>stretta</em>: $x \gt 0$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Un'espressione algebrica combina numeri e lettere; può essere <strong>intera</strong>, <strong>frazionaria</strong> (CE: denominatore $\neq 0$) o <strong>irrazionale</strong> (CE per indice pari: radicando $\ge 0$, oppure $\gt 0$ se al denominatore).</li>
    <li>Quando sostituisci un numero a una lettera, racchiudilo <strong>sempre tra parentesi</strong>.</li>
    <li>Nelle traduzioni verbali rispetta l'ordine delle operazioni: «quadrato della somma» $= (a+b)^2$, «somma dei quadrati» $= a^2+b^2$, «doppio del quadrato» $= 2x^2$, «quadrato del doppio» $= (2x)^2 = 4x^2$.</li>
    <li>Un'<strong>identità</strong> vale per ogni valore del dominio: per smentirla basta un solo controesempio numerico.</li>
    <li>Ricorda la codifica di interi notevoli: pari $= 2k$, dispari $= 2k+1$, consecutivi $= n, n+1, n+2$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore di ciascuna espressione per i valori assegnati:</p><ol><li>$2x^2 - 3xy + y^2$ per $x = -1$ e $y = 3$</li><li>$\dfrac{a^3 - b}{2a + b}$ per $a = -2$ e $b = 1$</li></ol>`,
      answer: String.raw`1) $20$; 2) $3$.`,
      solution: String.raw`
<ol>
  <li>$2(-1)^2 - 3(-1)(3) + (3)^2 = 2(1) - (-9) + 9 = 2 + 9 + 9 = 20$.</li>
  <li>Numeratore: $(-2)^3 - 1 = -8 - 1 = -9$. Denominatore: $2(-2) + 1 = -4 + 1 = -3$. Quoziente: $\dfrac{-9}{-3} = 3$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina il dominio (condizioni di esistenza) in $\mathbb{R}$ delle seguenti espressioni:</p><ol><li>$\dfrac{3x + 1}{x - 5}$</li><li>$\sqrt{x + 4}$</li><li>$\dfrac{2}{\sqrt{3 - x}}$</li></ol>`,
      answer: String.raw`1) $x \neq 5$; 2) $x \ge -4$; 3) $x \lt 3$.`,
      solution: String.raw`
<ol>
  <li>Denominatore $\neq 0$: $x - 5 \neq 0 \implies x \neq 5$.</li>
  <li>Radicando $\ge 0$ (indice pari): $x + 4 \ge 0 \implies x \ge -4$.</li>
  <li>Radice di indice pari al denominatore, quindi radicando <em>strettamente positivo</em>: $3 - x \gt 0 \implies x \lt 3$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Traduci in espressione algebrica e poi semplifica il più possibile:</p><ol><li>«Il quadrato della somma di $x$ e $2$, diminuito del quadrato della differenza tra $x$ e $2$».</li><li>«La differenza tra il quadrato del numero successivo a $n$ e il quadrato del numero precedente a $n$».</li></ol>`,
      answer: String.raw`1) $8x$; 2) $4n$.`,
      solution: String.raw`
<ol>
  <li>$(x + 2)^2 - (x - 2)^2 = (x^2 + 4x + 4) - (x^2 - 4x + 4) = x^2 + 4x + 4 - x^2 + 4x - 4 = 8x$.</li>
  <li>$(n + 1)^2 - (n - 1)^2 = (n^2 + 2n + 1) - (n^2 - 2n + 1) = 4n$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Dimostra algebricamente che la somma di due numeri dispari consecutivi è sempre un multiplo di $4$.</p>`,
      answer: String.raw`$(2k+1)+(2k+3) = 4(k+1)$.`,
      solution: String.raw`
<p>Un generico numero dispari si scrive $2k + 1$ ($k \in \mathbb{Z}$). Il dispari immediatamente successivo si ottiene aggiungendo $2$, quindi è $2k + 3$. Sommiamo:</p>
$$(2k + 1) + (2k + 3) = 4k + 4 = 4(k + 1).$$
<p>Poiché $k + 1 \in \mathbb{Z}$, la somma è sempre divisibile per $4$. $\square$</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale espressione traduce esattamente la frase: «il reciproco del quadrato della differenza tra il doppio di $a$ e la metà di $b$»?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{1}{2a^2 - \frac{b^2}{2}}$` },
        { label: "B", text: String.raw`$\dfrac{1}{\left(2a - \frac{b}{2}\right)^2}$` },
        { label: "C", text: String.raw`$-\left(2a - \frac{b}{2}\right)^2$` },
        { label: "D", text: String.raw`$\left(\dfrac{1}{2a} - \dfrac{2}{b}\right)^2$` },
        { label: "E", text: String.raw`$\dfrac{1}{4a^2 - \frac{b^2}{4}}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Costruiamo l'espressione dall'interno verso l'esterno:</p>
<ol>
  <li>Doppio di $a$: $2a$; metà di $b$: $\dfrac{b}{2}$.</li>
  <li>Differenza: $2a - \dfrac{b}{2}$.</li>
  <li>Quadrato della differenza: $\left(2a - \dfrac{b}{2}\right)^2$.</li>
  <li>Reciproco: $\dfrac{1}{\left(2a - \frac{b}{2}\right)^2}$ (opzione <strong>B</strong>).</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C:</strong> confonde «reciproco» ($1/\dots$) con «opposto» ($-\dots$).</li>
    <li><strong>D:</strong> fa i reciproci dei singoli termini prima della differenza.</li>
    <li><strong>E:</strong> calcola la «differenza dei quadrati» invece del «quadrato della differenza».</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Sia $n$ un intero positivo tale che un rettangolo ha lati $n + 1$ e $n + 5$. Di quanto supera l'area di questo rettangolo l'area di un quadrato di lato $n + 3$?</p>`,
      options: [
        { label: "A", text: "Di $4$ unità in più" },
        { label: "B", text: "Di $2$ unità in meno (è inferiore di $2$)" },
        { label: "C", text: "Di $4$ unità in meno (è inferiore di $4$)" },
        { label: "D", text: "Le due aree sono sempre uguali" },
        { label: "E", text: "Dipende dal valore di $n$" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Calcoliamo la differenza $A_{\text{rett}} - A_{\text{quad}}$:</p>
$$(n + 1)(n + 5) - (n + 3)^2 = (n^2 + 6n + 5) - (n^2 + 6n + 9) = -4.$$
<p>Quindi l'area del rettangolo è sempre <strong>inferiore di $4$ unità</strong> rispetto a quella del quadrato (opzione <strong>C</strong>), indipendentemente da $n$! (<em>Trucco isoperimetrico:</em> a parità di perimetro $4n+12$, il quadrato massimizza sempre l'area!)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> inverte il segno della sottrazione.</li>
    <li><strong>D:</strong> errore di chi si ferma al perimetro (che in effetti è uguale: $2(2n+6) = 4(n+3)$).</li>
    <li><strong>E:</strong> si sceglie solo se non si sviluppa il calcolo algebrico.</li>
  </ul>
</div>
`
    }
  ]
};
