window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-01"] = {
  id: "m4-01",
  sections: {
    intro: String.raw`
<p>Le <strong>equazioni di primo grado</strong> (o <em>lineari</em>) sono il modello matematico più semplice ed elegante per trovare un'incognita. Quasi ogni problema verbale del TOLC-I — problemi sull'età, miscele, velocità medie, prezzi, perimetri, divisione di somme — si risolve traducendo le frasi del testo in un'equazione lineare e risolvendola in pochi passaggi.</p>
<p>Oltre alla tecnica standard, questa lezione affronta la <strong>discussione dei casi degeneri</strong> (equazioni <em>determinate, indeterminate e impossibili</em>), le equazioni <strong>letterali con parametro</strong> (molto amate nei quesiti teorici del TOLC-I!) e i due <strong>principi di equivalenza</strong> con i relativi vincoli.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Applicare correttamente il primo e il secondo principio di equivalenza (evitando la moltiplicazione/divisione per zero).</li>
  <li>Classificare qualsiasi equazione lineare ridotta a $ax = b$ in determinata, indeterminata o impossibile.</li>
  <li>Risolvere equazioni a coefficienti frazionari e discutere equazioni letterali al variare di un parametro reale $k$.</li>
  <li>Impostare e risolvere problemi verbali del TOLC-I scegliendo l'incognita più comoda e verificando l'accettabilità del risultato.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede proporzioni e percentuali (Lezione 1.6) e operazioni con i polinomi (Lezione 3.3).</p>
`,
    theory: String.raw`
<h3>1. Che cos'è un'equazione e cosa significa risolverla</h3>
<p>Un'<strong>equazione</strong> è un'uguaglianza tra due espressioni algebriche contenenti almeno un'incognita (di solito $x$), verificata soltanto per particolari valori dell'incognita. Ogni valore reale appartenente al dominio che rende vera l'uguaglianza si chiama <strong>soluzione</strong> (o <em>radice</em>) dell'equazione. Due equazioni si dicono <strong>equivalenti</strong> se hanno esattamente lo <em>stesso insieme delle soluzioni</em>.</p>

<h3>2. I principi di equivalenza (il motore delle manipolazioni)</h3>
<p>Per trasformare un'equazione complicata in una banale del tipo $x = \text{numero}$ senza alterare le soluzioni si usano due regole rigorose:</p>
<ul>
  <li><strong>Primo principio:</strong> si può sommare o sottrarre la <em>stessa espressione</em> (ben definita nel dominio) a entrambi i membri. Ne derivano la <em>regola del trasporto</em> (un addendo passa dall'altra parte cambiando segno) e la <em>regola di cancellazione</em> (addendi uguali ai due membri si elidono).</li>
  <li><strong>Secondo principio:</strong> si possono moltiplicare o dividere entrambi i membri per lo stesso numero (o espressione) <strong>diverso da zero</strong>! Ne deriva la possibilità di eliminare i denominatori numerici moltiplicando per il loro $\operatorname{mcm}$, e di cambiare tutti i segni moltiplicando per $-1$.</li>
</ul>

<h3>3. La forma normale $ax = b$ e i tre destini possibili</h3>
<p>Dopo aver sciolto parentesi, eliminato eventuali frazioni numeriche e portato i termini con $x$ a sinistra e quelli noti a destra, ogni equazione lineare assume la forma canonica $ax = b$:</p>
<ul>
  <li>Se <strong>$a \neq 0$</strong>: si può dividere per $a$ e ottenere l'unica soluzione $x = \dfrac{b}{a}$ $\Rightarrow$ <strong>determinata</strong>.</li>
  <li>Se <strong>$a = 0$ e $b = 0$</strong>: si ottiene $0\cdot x = 0$, vera per ogni $x \in \mathbb{R}$ $\Rightarrow$ <strong>indeterminata</strong> (identità).</li>
  <li>Se <strong>$a = 0$ e $b \neq 0$</strong>: si ottiene $0\cdot x = b$ (es. $0 = 5$), falsa per ogni $x \in \mathbb{R}$ $\Rightarrow$ <strong>impossibile</strong> ($S = \varnothing$).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Classificazione di un'equazione rispetto all'insieme delle soluzioni $S$</div>
  <ul>
    <li><strong>Determinata:</strong> $S$ è un insieme finito non vuoto (per il $1^\circ$ grado, un'unica soluzione $S = \{x_0\}$).</li>
    <li><strong>Indeterminata:</strong> $S$ è infinito (per il $1^\circ$ grado intera, coincide con tutto il dominio $\mathbb{R}$).</li>
    <li><strong>Impossibile:</strong> $S = \varnothing$ (nessun valore reale soddisfa l'uguaglianza).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Equazione intera, fratta, numerica, letterale</div>
  <ul>
    <li><strong>Intera / Fratta:</strong> a seconda che l'incognita $x$ compaia solo a numeratore oppure anche a denominatore.</li>
    <li><strong>Numerica / Letterale (parametrica):</strong> a seconda che, oltre all'incognita $x$, compaiano solo numeri oppure anche altre lettere (<em>parametri</em>) che vanno discussi!</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Schema di discussione completa di $ax = b$</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Condizione sui coefficienti</th>
          <th>Forma ridotta</th>
          <th>Insieme soluzioni $S$</th>
          <th>Classificazione</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>$a \neq 0$</td>
          <td>$ax = b$</td>
          <td>$S = \left\{\dfrac{b}{a}\right\}$</td>
          <td><strong>Determinata</strong> (1 soluzione)</td>
        </tr>
        <tr>
          <td>$a = 0 \;\land\; b = 0$</td>
          <td>$0 = 0$</td>
          <td>$S = \mathbb{R}$</td>
          <td><strong>Indeterminata</strong> (infinite soluzioni)</td>
        </tr>
        <tr>
          <td>$a = 0 \;\land\; b \neq 0$</td>
          <td>$0 = b$</td>
          <td>$S = \varnothing$</td>
          <td><strong>Impossibile</strong> (0 soluzioni)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Interpretazione geometrica nel piano cartesiano</div>
  <p>Risolvere $ax + c = 0$ (cioè $ax = -c$) equivale a trovare l'ascissa $x$ in cui la retta $y = ax + c$ interseca l'asse $x$ ($y = 0$):</p>
  <ul>
    <li>$a \neq 0$: retta obliqua $\to$ taglia l'asse $x$ in un unico punto $\left(-\frac{c}{a}, 0\right)$ (determinata).</li>
    <li>$a = 0,\; c = 0$: retta $y = 0$ $\to$ coincide con l'asse $x$ (indeterminata).</li>
    <li>$a = 0,\; c \neq 0$: retta $y = c$ parallela all'asse $x$ $\to$ non lo tocca mai (impossibile).</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Validità dei due principi di equivalenza</div>
  <p>Siano $A(x)$ e $B(x)$ due espressioni definite su un dominio $D$. Dobbiamo mostrare che le trasformazioni valgono in <em>entrambi i versi</em> ($\iff$), cioè non creano né perdono soluzioni:</p>
  <ol>
    <li><strong>Primo principio:</strong> per ogni espressione $C(x)$ definita su $D$, se $A(x) = B(x)$ allora sommando $C(x)$ si ha $A(x)+C(x) = B(x)+C(x)$. Viceversa, se $A(x)+C(x) = B(x)+C(x)$, sottraendo $C(x)$ torniamo a $A(x) = B(x)$. Dunque le soluzioni coincidono esattamente.</li>
    <li><strong>Secondo principio:</strong> per ogni $k \neq 0$, se $A(x) = B(x)$ allora $k A(x) = k B(x)$. Viceversa, se $k A(x) = k B(x)$, poiché $k \neq 0$ esiste $k^{-1} = 1/k$ e moltiplicando per $1/k$ torniamo a $A(x) = B(x)$. (Per $k = 0$ l'inverso non esiste e si trasforma <em>ogni</em> equazione in $0 = 0$, aggiungendo infinite soluzioni false!) $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Equazione lineare a coefficienti frazionari</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi $\dfrac{2x - 1}{3} - \dfrac{x + 2}{4} = \dfrac{x - 3}{6} + \dfrac{1}{2}$.</p>
    <ol class="step-list">
      <li>Calcoliamo $\operatorname{mcm}(3, 4, 6, 2) = 12$ e moltiplichiamo entrambi i membri per $12$ (lecito per il $2^\circ$ principio, essendo $12 \neq 0$):
      $$4(2x - 1) - 3(x + 2) = 2(x - 3) + 6.$$</li>
      <li>Sviluppiamo le parentesi facendo massima attenzione ai segni:
      $$8x - 4 - 3x - 6 = 2x - 6 + 6 \implies 5x - 10 = 2x.$$</li>
      <li>Applichiamo il $1^\circ$ principio (trasporto): $5x - 2x = 10 \implies 3x = 10$.</li>
      <li>Dividiamo per $3$: $x = \dfrac{10}{3}$ (equazione determinata).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Discussione completa di un'equazione parametrica</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi e discuti al variare del parametro reale $k$ l'equazione $(k^2 - 4)x = k - 2$.</p>
    <ol class="step-list">
      <li><strong>Non dividere subito per $k^2 - 4$!</strong> Prima fattorizziamo i coefficienti: $(k - 2)(k + 2)x = k - 2$.</li>
      <li>Troviamo i valori critici che annullano il coefficiente della $x$: $k = 2$ e $k = -2$.</li>
      <li>Distinguiamo i tre casi:
        <ul>
          <li><strong>Se $k \neq 2 \land k \neq -2$:</strong> possiamo dividere per $(k-2)(k+2) \neq 0$:
          $$x = \frac{k - 2}{(k - 2)(k + 2)} = \frac{1}{k + 2} \qquad (\text{determinata}).$$</li>
          <li><strong>Se $k = 2$:</strong> sostituendo nell'equazione otteniamo $0\cdot x = 0 \implies$ <strong>indeterminata</strong> ($S = \mathbb{R}$).</li>
          <li><strong>Se $k = -2$:</strong> sostituendo otteniamo $0\cdot x = -4 \implies$ <strong>impossibile</strong> ($S = \varnothing$).</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Problema verbale classico TOLC-I (età e futuro)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Oggi un padre ha il triplo dell'età di suo figlio. Tra $12$ anni l'età del padre sarà esattamente il doppio dell'età del figlio. Quanti anni hanno oggi?</p>
    <ol class="step-list">
      <li>Scegliamo l'incognita più comoda: $x =$ età attuale del figlio ($x \gt 0$). Allora l'età attuale del padre è $3x$.</li>
      <li>Tra $12$ anni: età del figlio $= x + 12$; età del padre $= 3x + 12$ (entrambi invecchiano di $12$ anni!).</li>
      <li>Traduzione della condizione: «l'età del padre sarà il doppio di quella del figlio»:
      $$3x + 12 = 2(x + 12).$$</li>
      <li>Risolviamo: $3x + 12 = 2x + 24 \implies x = 12$.</li>
      <li><strong>Risposta e verifica:</strong> oggi il figlio ha $12$ anni e il padre $36$ (è il triplo!). Tra $12$ anni avranno $24$ e $48$ anni (proprio il doppio!).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 200" width="680" height="200" role="img" aria-label="Interpretazione grafica dei tre casi di ax + c = 0 come rette rispetto all'asse x">
    <!-- Panel 1: Determinata -->
    <g transform="translate(16, 14)">
      <rect x="0" y="0" width="204" height="172" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.8"></rect>
      <text x="102" y="22" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">a ≠ 0 → DETERMINATA</text>
      <line x1="20" y1="100" x2="184" y2="100" stroke="#c9d1d9" stroke-width="1.8"></line>
      <line x1="80" y1="40" x2="80" y2="142" stroke="#484f58" stroke-width="1.2"></line>
      <line x1="36" y1="138" x2="168" y2="42" stroke="#58a6ff" stroke-width="2.8"></line>
      <circle cx="88" cy="100" r="5" fill="#e3b341"></circle>
      <text x="102" y="158" font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9" text-anchor="middle">1 intersezione: x = b/a</text>
    </g>

    <!-- Panel 2: Indeterminata -->
    <g transform="translate(238, 14)">
      <rect x="0" y="0" width="204" height="172" rx="8" fill="rgba(57, 197, 207, 0.11)" stroke="#39c5cf" stroke-width="1.8"></rect>
      <text x="102" y="22" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">a = 0, b = 0 → INDETERM.</text>
      <line x1="20" y1="100" x2="184" y2="100" stroke="#c9d1d9" stroke-width="1.8"></line>
      <line x1="80" y1="40" x2="80" y2="142" stroke="#484f58" stroke-width="1.2"></line>
      <line x1="20" y1="100" x2="184" y2="100" stroke="#39c5cf" stroke-width="5" opacity="0.85"></line>
      <text x="102" y="158" font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9" text-anchor="middle">Coincide con asse x (S = ℝ)</text>
    </g>

    <!-- Panel 3: Impossibile -->
    <g transform="translate(460, 14)">
      <rect x="0" y="0" width="204" height="172" rx="8" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="1.8"></rect>
      <text x="102" y="22" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">a = 0, b ≠ 0 → IMPOSSIBILE</text>
      <line x1="20" y1="100" x2="184" y2="100" stroke="#c9d1d9" stroke-width="1.8"></line>
      <line x1="80" y1="40" x2="80" y2="142" stroke="#484f58" stroke-width="1.2"></line>
      <line x1="22" y1="62" x2="182" y2="62" stroke="#f78166" stroke-width="3"></line>
      <text x="102" y="158" font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9" text-anchor="middle">Parallela all'asse x (S = ∅)</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Le tre possibili posizioni della retta $y = ax - b$ rispetto all'asse $x$ corrispondono esattamente ai tre casi algebrici dell'equazione $ax = b$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere $x = 0$ con un'equazione impossibile</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> arrivare a $3x = 0$ e scrivere «impossibile».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $0$ è un numero reale perfettamente legittimo! Qui $a = 3 \neq 0$, quindi l'equazione è <em>determinata</em> con soluzione $x = 0/3 = 0$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> l'equazione è impossibile solo quando è la $x$ ad avere coefficiente $0$ ($0\cdot x = 3$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dividere entrambi i membri per un'espressione con parametro o incognita</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $(k - 1)x = k - 1$, dividere per $(k - 1)$ e scrivere «sempre $x = 1$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se $k = 1$ si sta dividendo per zero, perdendo il caso indeterminato ($S = \mathbb{R}$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> discuti sempre a parte i valori che annullano il divisore ($k = 1 \to$ indeterminata; $k \neq 1 \to x = 1$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare il segno $-$ davanti a una frazione quando si elimina il denominatore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> moltiplicando $-\dfrac{x - 3}{2} = 1$ per $2$, scrivere $-x - 3 = 2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la frazione ha un'unica linea che raggruppa $x - 3$ come se fosse tra parentesi.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> metti sempre le parentesi quando moltiplichi per il mcm: $-(x - 3) = 2 \implies -x + 3 = 2 \implies x = 1$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Non moltiplicare i termini interi quando si fa il denominatore comune</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da $\dfrac{x}{2} + 3 = 5$ scrivere $x + 3 = 5$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il secondo principio impone di moltiplicare <em>tutti</em> i termini di entrambi i membri per $2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $x + 6 = 10 \implies x = 4$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>1° principio:</strong> somma/sottrai la stessa espressione (nel dominio) a entrambi i membri (regola del trasporto).</li>
    <li><strong>2° principio:</strong> moltiplica/dividi entrambi i membri per lo stesso numero/espressione <strong>$\neq 0$</strong>.</li>
    <li>Forma normale $ax = b$: se $a \neq 0 \to$ determinata ($x = b/a$); se $a = 0, b = 0 \to$ indeterminata ($\mathbb{R}$); se $a = 0, b \neq 0 \to$ impossibile ($\varnothing$).</li>
    <li>Nelle <strong>equazioni parametriche</strong> non dividere mai per un'espressione dipendente dal parametro senza prima analizzare il caso in cui si annulla.</li>
    <li>Nei <strong>problemi verbali</strong>: definisci l'incognita, esprimi i dati, scrivi l'equazione, risolvi e verifica sia i vincoli fisici/geometrici sia il testo originale.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi la seguente equazione di primo grado e verifica la soluzione:</p><p>$$3(2x - 1) - 2(x + 4) = 5(x - 2) - 1.$$</p>`,
      answer: String.raw`$x = 0$ (determinata).`,
      solution: String.raw`
<ol>
  <li>Sviluppiamo le parentesi: $6x - 3 - 2x - 8 = 5x - 10 - 1$.</li>
  <li>Riduciamo i termini simili: $4x - 11 = 5x - 11$.</li>
  <li>Cancelliamo $-11$ a entrambi i membri: $4x = 5x \implies -x = 0 \implies x = 0$.</li>
  <li>Verifica: sinistro $3(-1)-2(4) = -11$; destro $5(-2)-1 = -11$. Corretto!</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi l'equazione a coefficienti frazionari:</p><p>$$\frac{x + 3}{2} - \frac{2x - 1}{3} = \frac{1 - x}{6} + 2.$$</p>`,
      answer: String.raw`$S = \varnothing$ (impossibile).`,
      solution: String.raw`
<ol>
  <li>Moltiplichiamo tutti i termini per $\operatorname{mcm}(2, 3, 6) = 6$:
  $$3(x + 3) - 2(2x - 1) = (1 - x) + 12.$$</li>
  <li>Sviluppiamo: $3x + 9 - 4x + 2 = 1 - x + 12$.</li>
  <li>Riduciamo: $-x + 11 = -x + 13$.</li>
  <li>Cancellando $-x$: $0\cdot x = 2 \implies$ equazione <strong>impossibile</strong> ($S = \varnothing$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Discuti e risolvi al variare del parametro reale $a$ l'equazione:</p><p>$$(a^2 - a)x = a^2 - 1.$$</p>`,
      answer: String.raw`Se $a \neq 0, 1$: $x = \frac{a+1}{a}$; se $a = 1$: indeterminata; se $a = 0$: impossibile.`,
      solution: String.raw`
<ol>
  <li>Fattorizziamo entrambi i membri: $a(a - 1)x = (a - 1)(a + 1)$.</li>
  <li>I valori critici sono $a = 0$ e $a = 1$.</li>
  <li><strong>Caso $a \neq 0 \land a \neq 1$:</strong> dividiamo per $a(a-1) \neq 0$ ottenendo $x = \dfrac{(a-1)(a+1)}{a(a-1)} = \dfrac{a+1}{a}$ (determinata).</li>
  <li><strong>Caso $a = 1$:</strong> $0\cdot x = 0 \implies$ <strong>indeterminata</strong> ($S = \mathbb{R}$).</li>
  <li><strong>Caso $a = 0$:</strong> $0\cdot x = -1 \implies$ <strong>impossibile</strong> ($S = \varnothing$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>La somma di tre numeri interi dispari consecutivi è $111$. Qual è il prodotto tra il più piccolo e il più grande di questi tre numeri?</p>`,
      answer: String.raw`$1365$ (i tre numeri sono $35, 37, 39$).`,
      solution: String.raw`
<ol>
  <li>Chiamiamo $x$ il numero dispari <em>centrale</em>: i tre numeri sono $x - 2$, $x$, $x + 2$ (scelta simmetrica furbissima!).</li>
  <li>La somma è $(x - 2) + x + (x + 2) = 3x = 111 \implies x = 37$.</li>
  <li>I tre numeri sono quindi $35$, $37$ e $39$.</li>
  <li>Prodotto tra il più piccolo e il più grande: $35 \cdot 39 = (37 - 2)(37 + 2) = 37^2 - 4 = 1369 - 4 = 1365$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quale valore reale del parametro $k$ l'equazione $(k - 3)x + 2 = 3x - k$ è <strong>impossibile</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$k = -2$` },
        { label: "B", text: String.raw`$k = 0$` },
        { label: "C", text: String.raw`$k = 3$` },
        { label: "D", text: String.raw`$k = 6$` },
        { label: "E", text: "Per nessun valore reale di $k$" }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Portiamo l'equazione in forma normale $ax = b$:</p>
$$(k - 3)x - 3x = -k - 2 \implies (k - 6)x = -k - 2.$$
<p>Affinché sia <strong>impossibile</strong> deve annullarsi il coefficiente della $x$ ($a = 0$) mentre il termine noto resta diverso da zero ($b \neq 0$):</p>
<ul>
  <li>$k - 6 = 0 \implies k = 6$.</li>
  <li>Per $k = 6$, il secondo membro vale $-6 - 2 = -8 \neq 0$.</li>
</ul>
<p>Dunque per $k = 6$ l'equazione diventa $0\cdot x = -8$, che è impossibile! Risposta corretta: <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($k = -2$):</strong> annulla il termine noto ($b = 0$), dando $x = 0$ (equazione <em>determinata</em>!).</li>
    <li><strong>C ($k = 3$):</strong> annulla solo la parentesi iniziale senza considerare il $3x$ a secondo membro.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un recipiente contiene $20$ litri di una soluzione salina al $10\%$ di sale. Quanti litri di acqua pura occorre aggiungere per ottenere una soluzione al $4\%$ di sale?</p>`,
      options: [
        { label: "A", text: "20 litri" },
        { label: "B", text: "25 litri" },
        { label: "C", text: "30 litri" },
        { label: "D", text: "40 litri" },
        { label: "E", text: "50 litri" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>La chiave dei problemi di diluizione è la <strong>conservazione della quantità di soluto</strong> (il sale non cambia quando si aggiunge acqua pura!):</p>
<ul>
  <li>Sale iniziale: $10\%$ di $20\text{ L} = 2\text{ L}$ (o kg equivalenti).</li>
  <li>Sia $x$ la quantità di acqua pura aggiunta: il volume finale è $20 + x$.</li>
  <li>La nuova concentrazione deve essere $4\%$:
  $$0{,}04 \cdot (20 + x) = 2 \implies 20 + x = \frac{2}{0{,}04} = 50 \implies x = 30\text{ litri}.$$</li>
</ul>
<p>Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>E (50 litri):</strong> trappola tipica! È il volume <em>totale finale</em> della soluzione ($20 + x$), non l'acqua aggiunta ($x$).</li>
    <li><strong>A (20 litri):</strong> dimezza la concentrazione ($5\%$), non la porta al $4\%$.</li>
  </ul>
</div>
`
    }
  ]
};
