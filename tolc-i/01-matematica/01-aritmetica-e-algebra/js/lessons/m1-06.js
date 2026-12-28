window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-06"] = {
  id: "m1-06",
  sections: {
    intro: String.raw`
<p><strong>[Integrazione essenziale TOLC-I]</strong> Rapporti, proporzioni e percentuali sono tra gli strumenti più frequenti nei quesiti applicativi del TOLC-I — non solo in Matematica, ma anche in Logica, Fisica e Chimica (concentrazioni, diluizioni, errori relativi, sconti successivi, scale di mappe, problemi di lavoro e velocità).</p>
<p>La chiave per risolverli senza errori e in pochi secondi è abbandonare l'impostazione meccanica e usare i <strong>fattori moltiplicativi</strong> ($1 + \frac{p}{100}$ e $1 - \frac{p}{100}$), riconoscendo con chiarezza quando due grandezze sono direttamente o inversamente proporzionali.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Manipolare rapporti e proporzioni applicando le proprietà fondamentale, dell'invertire, del permutare, del comporre e dello scomporre.</li>
  <li>Calcolare percentuali dirette, inverse (risalire al valore iniziale!) e variazioni percentuali relative.</li>
  <li>Gestire aumenti e sconti percentuali <strong>successivi</strong> tramite moltiplicatori, evitando l'errore di sommare le percentuali.</li>
  <li>Distinguere la proporzionalità diretta ($\frac{y}{x} = k$) da quella inversa ($x \cdot y = k$) e impostare correttamente le relative equazioni.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede operazioni, semplificazione e confronto di frazioni e numeri decimali (Lezione 1.4).</p>
`,
    theory: String.raw`
<h3>1. Rapporti e proporzioni</h3>
<p>Il <strong>rapporto</strong> tra due numeri $a$ e $b$ (con $b \neq 0$) è il quoziente $a : b = \frac{a}{b}$. Una <strong>proporzione</strong> è un'uguaglianza tra due rapporti: $a : b = c : d$ (che si legge «$a$ sta a $b$ come $c$ sta a $d$»), equivalente a $\frac{a}{b} = \frac{c}{d}$. I termini $a$ e $d$ si dicono <em>estremi</em>; $b$ e $c$ si dicono <em>medi</em>. La <strong>proprietà fondamentale</strong> ($a\cdot d = b\cdot c$) trasforma immediatamente ogni proporzione in un'equazione lineare elementare.</p>
<p>Le proprietà del <strong>comporre</strong> e dello <strong>scomporre</strong> sono preziose quando di due incognite si conoscono il rapporto e la somma (o la differenza), poiché permettono di isolare ciascuna incognita in un solo passaggio.</p>

<h3>2. Percentuali come frazioni di denominatore $100$</h3>
<p>Scrivere $p\%$ significa semplicemente scrivere la frazione $\frac{p}{100}$ (o il numero decimale equivalente). Questa definizione azzera la necessità di impostare ogni volta una proporzione:</p>
<ul>
  <li>Il $p\%$ di $V$ è $\dfrac{p}{100} \cdot V$.</li>
  <li>Un <strong>aumento</strong> del $p\%$ trasforma $V$ in $V \cdot \left(1 + \dfrac{p}{100}\right)$.</li>
  <li>Uno <strong>sconto</strong> (diminuzione) del $p\%$ trasforma $V$ in $V \cdot \left(1 - \dfrac{p}{100}\right)$.</li>
</ul>
<p>Il grande vantaggio di questa scrittura emerge nei <strong>problemi inversi</strong> (nota la cifra finale $V_f$ dopo uno sconto del $p\%$, trovare il prezzo iniziale $V_0$): basta <em>dividere</em> per il fattore moltiplicativo: $V_0 = \dfrac{V_f}{1 - p/100}$. Analogamente, se si applicano più variazioni percentuali in sequenza, i fattori si <strong>moltiplicano</strong> tra loro — e poiché la moltiplicazione è commutativa, l'ordine in cui si applicano uno sconto e un aumento successivi è irrilevante!</p>

<h3>3. Proporzionalità diretta e inversa</h3>
<p>Due grandezze variabili $x$ e $y$ (positive) sono:</p>
<ul>
  <li><strong>Direttamente proporzionali</strong> se al raddoppiare, triplicare, ... di $x$, anche $y$ raddoppia, triplica, ... ossia il loro <em>rapporto</em> è costante: $\frac{y}{x} = k$ (da cui $y = kx$, grafico: semiretta uscente dall'origine).</li>
  <li><strong>Inversamente proporzionali</strong> se al raddoppiare di $x$, $y$ dimezza, ossia il loro <em>prodotto</em> è costante: $x \cdot y = k$ (da cui $y = \frac{k}{x}$, grafico: ramo di iperbole equilatera).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Proporzione e medio proporzionale</div>
  <p>Quattro numeri $a, b, c, d$ (con $b, d \neq 0$) sono in <strong>proporzione</strong> se $\dfrac{a}{b} = \dfrac{c}{d}$ ($a : b = c : d$). Se i due medi coincidono ($a : x = x : d$, con $a, d \ge 0$), la proporzione si dice <strong>continua</strong> e $x = \sqrt{ad}$ è il <em>medio proporzionale</em>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Variazione percentuale relativa</div>
  <p>Se una grandezza passa dal valore iniziale $V_i \neq 0$ al valore finale $V_f$, la <strong>variazione percentuale</strong> è:</p>
  $$\Delta\% = \frac{V_f - V_i}{V_i} \cdot 100\%.$$
  <p>È positiva in caso di aumento, negativa in caso di diminuzione. Al denominatore va <strong>sempre il valore iniziale $V_i$</strong> (base di riferimento).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Grandezze direttamente e inversamente proporzionali</div>
  <p>Con costante $k \in \mathbb{R}\setminus\{0\}$:</p>
  <ul>
    <li>$y$ è <strong>direttamente proporzionale</strong> a $x$ se $y = k \cdot x$ ($\frac{y}{x} = k$ per $x \neq 0$).</li>
    <li>$y$ è <strong>inversamente proporzionale</strong> a $x$ se $x \cdot y = k$ ($y = \frac{k}{x}$ per $x \neq 0$).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Proprietà delle proporzioni ($a : b = c : d$, con $b, d \neq 0$)</div>
  <ul>
    <li><strong>Fondamentale:</strong> $a \cdot d = b \cdot c$.</li>
    <li><strong>Invertire ($a, c \neq 0$):</strong> $b : a = d : c$.</li>
    <li><strong>Permutare ($c \neq 0$ / $b \neq 0$):</strong> $a : c = b : d$ (medi) oppure $d : b = c : a$ (estremi).</li>
    <li><strong>Comporre:</strong> $(a + b) : a = (c + d) : c$ (se $a, c \neq 0$) e $(a + b) : b = (c + d) : d$.</li>
    <li><strong>Scomporre:</strong> $(a - b) : a = (c - d) : c$ (se $a, c \neq 0$) e $(a - b) : b = (c - d) : d$.</li>
    <li><strong>Catena di rapporti:</strong> se $\dfrac{a}{b} = \dfrac{c}{d} = \dfrac{e}{f} = k$, allora $\dfrac{a + c + e}{b + d + f} = k$ (se $b+d+f \neq 0$).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Fattori moltiplicativi e variazioni successive</div>
  <ul>
    <li><strong>Aumento del $p\%$:</strong> $V_f = V_i \cdot \left(1 + \dfrac{p}{100}\right) \implies V_i = \dfrac{V_f}{1 + p/100}$.</li>
    <li><strong>Sconto del $p\%$:</strong> $V_f = V_i \cdot \left(1 - \dfrac{p}{100}\right) \implies V_i = \dfrac{V_f}{1 - p/100}$.</li>
    <li><strong>Due variazioni successive $p_1\%$ e $p_2\%$</strong> (con segno $+$ se aumenti, $-$ se sconti):
    $$V_f = V_i \cdot \left(1 + \frac{p_1}{100}\right)\left(1 + \frac{p_2}{100}\right) \implies \Delta\%_{\text{tot}} = \left(p_1 + p_2 + \frac{p_1 \cdot p_2}{100}\right)\%.$$</li>
    <li><strong>Ritorno al valore iniziale:</strong> dopo un aumento del $p\%$, per tornare al valore iniziale serve uno sconto pari a $\dfrac{p}{100 + p} \cdot 100\%$ (<em>minore</em> di $p\%$!).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Percentuale</th>
        <th>Frazione equivalente</th>
        <th>Decimale</th>
        <th>Trucco rapido mentale</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>$10\%$</td><td>$1/10$</td><td>$0{,}1$</td><td>Sposta la virgola di 1 posto a sinistra</td></tr>
      <tr><td>$20\%$</td><td>$1/5$</td><td>$0{,}2$</td><td>Dividi per $5$ (o raddoppia il $10\%$)</td></tr>
      <tr><td>$25\%$</td><td>$1/4$</td><td>$0{,}25$</td><td>Dividi per $4$ (metà della metà)</td></tr>
      <tr><td>$33{,}\overline{3}\%$</td><td>$1/3$</td><td>$0{,}\overline{3}$</td><td>Dividi per $3$</td></tr>
      <tr><td>$50\%$</td><td>$1/2$</td><td>$0{,}5$</td><td>Dividi per $2$</td></tr>
      <tr><td>$75\%$</td><td>$3/4$</td><td>$0{,}75$</td><td>Togli il $25\%$ (o fai $3\times 25\%$)</td></tr>
      <tr><td>$15\%$</td><td>$3/20$</td><td>$0{,}15$</td><td>$10\%$ + metà del $10\%$</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula delle due variazioni percentuali successive</div>
  <p>Supponiamo di applicare a un valore iniziale $V_i \neq 0$ prima una variazione $p_1\%$ e poi una variazione $p_2\%$ sul <em>nuovo</em> valore ottenuto:</p>
  $$V_1 = V_i \left(1 + \frac{p_1}{100}\right), \qquad V_f = V_1 \left(1 + \frac{p_2}{100}\right) = V_i \left(1 + \frac{p_1}{100}\right)\left(1 + \frac{p_2}{100}\right).$$
  <p>Sviluppando il prodotto tra le due parentesi otteniamo:</p>
  $$V_f = V_i \left(1 + \frac{p_1}{100} + \frac{p_2}{100} + \frac{p_1 p_2}{10000}\right) = V_i \left(1 + \frac{p_1 + p_2 + \frac{p_1 p_2}{100}}{100}\right).$$
  <p>Quindi la variazione percentuale complessiva è esattamente $\left(p_1 + p_2 + \frac{p_1 p_2}{100}\right)\%$. Il termine aggiuntivo $\frac{p_1 p_2}{100}$ spiega perché le percentuali <strong>non si sommano mai</strong> linearmente! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Proprietà del comporre nelle proporzioni</div>
  <p>Data $\dfrac{a}{b} = \dfrac{c}{d}$, sommiamo $1$ a entrambi i membri:</p>
  $$\frac{a}{b} + 1 = \frac{c}{d} + 1 \implies \frac{a + b}{b} = \frac{c + d}{d} \implies (a + b) : b = (c + d) : d.$$
  <p>Analogamente, sottraendo $1$ da entrambi i membri si ottiene la proprietà dello scomporre $(a - b) : b = (c - d) : d$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Risoluzione di proporzione con la proprietà del comporre</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due numeri positivi $x$ e $y$ stanno nel rapporto $4 : 3$ e la loro somma è $84$. Trova $x$ e $y$.</p>
    <ol class="step-list">
      <li>Impostiamo la proporzione $x : y = 4 : 3$, con il vincolo $x + y = 84$.</li>
      <li>Applichiamo la proprietà del comporre: $(x + y) : y = (4 + 3) : 3$, ossia $84 : y = 7 : 3$.</li>
      <li>Per la proprietà fondamentale: $y = \dfrac{84 \cdot 3}{7} = 12 \cdot 3 = 36$.</li>
      <li>Per differenza: $x = 84 - 36 = 48$.</li>
      <li>Verifica: $48 : 36 = 4 : 3$ (dividendo per $12$) e $48 + 36 = 84$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Problema inverso con sconto percentuale</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dopo uno sconto del $15\%$, una giacca viene venduta a $102$ euro. Qual era il prezzo originale di listino?</p>
    <ol class="step-list">
      <li>Uno sconto del $15\%$ moltiplica il prezzo iniziale $P$ per $1 - 0{,}15 = 0{,}85 = \frac{17}{20}$.</li>
      <li>Quindi $P \cdot \dfrac{17}{20} = 102$.</li>
      <li>Ricaviamo $P$ dividendo per il fattore moltiplicativo: $P = 102 \cdot \dfrac{20}{17} = 6 \cdot 20 = 120$ euro.</li>
      <li>Verifica: il $15\%$ di $120$ è $12 + 6 = 18$ euro; $120 - 18 = 102$ euro.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Aumenti e sconti successivi (classico TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un titolo azionario sale del $20\%$ in un mese e poi scende del $20\%$ nel mese successivo. Qual è la variazione percentuale complessiva rispetto al valore iniziale?</p>
    <ol class="step-list">
      <li>Con i fattori moltiplicativi: salita del $20\%$ $\to \times 1{,}20$; discesa del $20\%$ $\to \times 0{,}80$.</li>
      <li>Fattore complessivo: $1{,}20 \cdot 0{,}80 = 0{,}96$.</li>
      <li>Poiché $0{,}96 = 1 - 0{,}04$, il titolo ha subito una <strong>diminuzione netta del $4\%$</strong> (e non è affatto tornato al valore iniziale!).</li>
      <li>Conferma con la formula: $(+20 - 20 + \frac{20\cdot(-20)}{100})\% = -4\%$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 230" width="680" height="230" role="img" aria-label="Confronto grafico tra proporzionalità diretta y = kx e inversa y = k/x">
    <!-- Left Panel: Direct -->
    <g transform="translate(20, 10)">
      <rect x="0" y="0" width="305" height="210" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="152" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">Diretta: y = k·x  (y/x = k)</text>
      <!-- Axes -->
      <line x1="45" y1="172" x2="275" y2="172" stroke="#c9d1d9" stroke-width="1.8"></line>
      <line x1="45" y1="172" x2="45" y2="42" stroke="#c9d1d9" stroke-width="1.8"></line>
      <text x="280" y="176" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#c9d1d9">x</text>
      <text x="41" y="38" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#c9d1d9">y</text>
      <!-- Line y = 0.6x -->
      <line x1="45" y1="172" x2="265" y2="52" stroke="#58a6ff" stroke-width="3"></line>
      <circle cx="100" cy="142" r="4" fill="#58a6ff"></circle>
      <circle cx="155" cy="112" r="4" fill="#58a6ff"></circle>
      <circle cx="210" cy="82" r="4" fill="#58a6ff"></circle>
      <text x="152" y="196" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Se x raddoppia → y raddoppia</text>
    </g>

    <!-- Right Panel: Inverse -->
    <g transform="translate(355, 10)">
      <rect x="0" y="0" width="305" height="210" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="152" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#39c5cf" text-anchor="middle">Inversa: y = k/x  (x·y = k)</text>
      <!-- Axes -->
      <line x1="45" y1="172" x2="275" y2="172" stroke="#c9d1d9" stroke-width="1.8"></line>
      <line x1="45" y1="172" x2="45" y2="42" stroke="#c9d1d9" stroke-width="1.8"></line>
      <text x="280" y="176" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#c9d1d9">x</text>
      <text x="41" y="38" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#c9d1d9">y</text>
      <!-- Hyperbola branch xy = const -->
      <path d="M 65 46 Q 92 128 150 144 T 268 160" fill="none" stroke="#39c5cf" stroke-width="3"></path>
      <circle cx="80" cy="84" r="4" fill="#39c5cf"></circle>
      <circle cx="115" cy="128" r="4" fill="#39c5cf"></circle>
      <circle cx="185" cy="150" r="4" fill="#39c5cf"></circle>
      <text x="152" y="196" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Se x raddoppia → y dimezza</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Confronto visivo: la proporzionalità diretta è una semiretta passante per $(0,0)$; quella inversa è un ramo di iperbole equilatera che non tocca mai gli assi.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Sommare due percentuali successive</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Due sconti consecutivi del $20\%$ e del $30\%$ equivalgono a uno sconto del $50\%$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il secondo sconto si applica al prezzo <em>già scontato</em>, non al prezzo originale di listino.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> moltiplica i fattori: $0{,}80 \cdot 0{,}70 = 0{,}56 = 1 - 0{,}44$, quindi lo sconto totale è del <strong>$44\%$</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Risolvere il problema inverso applicando la percentuale al valore finale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un oggetto scontato del $20\%$ costa $80$ euro, quindi prima costava $80 + 20\%$ di $80 = 96$ euro».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il $20\%$ era calcolato sul prezzo iniziale (più alto), non sugli $80$ euro finali!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dividi per il fattore: $P = \dfrac{80}{0{,}80} = 100$ euro. (Infatti $100 - 20\% = 80$.)</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare proporzionalità diretta e inversa nei problemi di lavoro</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$3$ operai impiegano $12$ ore, quindi $6$ operai impiegano $24$ ore».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> aumentando il numero di operai (a parità di rendimento) il tempo <em>diminuisce</em>, non aumenta! È proporzionalità inversa ($x \cdot y = k$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> mantieni costante il prodotto ore $\times$ operai: $3 \cdot 12 = 6 \cdot t \implies t = 6$ ore.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere variazione percentuale e differenza in punti percentuali</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un tasso che passa dal $4\%$ al $6\%$ è aumentato del $2\%$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è aumentato di $2$ <em>punti percentuali</em>; come variazione percentuale relativa si ha $\frac{6 - 4}{4} \cdot 100\% = +50\%$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> distingui sempre la differenza assoluta (punti percentuali) dal rapporto $\frac{V_f - V_i}{V_i}\cdot 100\%$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Proporzione $a:b = c:d \iff ad = bc$. Le proprietà di comporre/scomporre risolvono all'istante i problemi con rapporto e somma/differenza.</li>
    <li>Usa i <strong>fattori moltiplicativi</strong>: $+p\% \to \times(1 + p/100)$; $-p\% \to \times(1 - p/100)$.</li>
    <li>Nei <strong>problemi inversi</strong> dividi per il fattore moltiplicativo: $V_i = V_f / \text{fattore}$.</li>
    <li>Nelle <strong>variazioni successive</strong> i fattori si moltiplicano (l'ordine non conta): $+p\%$ seguito da $-p\%$ produce sempre una perdita netta pari a $-\frac{p^2}{100}\%$.</li>
    <li>Proporzionalità diretta: $y/x = k$; proporzionalità inversa: $x\cdot y = k$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi le seguenti proporzioni:</p><ol><li>$x : 15 = 8 : 20$</li><li>$\dfrac{3}{4} : x = x : \dfrac{12}{25}$ (con $x \gt 0$)</li><li>$x : y = 5 : 2$ con $x - y = 27$</li></ol>`,
      answer: String.raw`1) $x = 6$; 2) $x = \frac{3}{5}$; 3) $x = 45,\; y = 18$.`,
      solution: String.raw`
<ol>
  <li>$x = \dfrac{15 \cdot 8}{20} = \dfrac{120}{20} = 6$.</li>
  <li>Proporzione continua: $x^2 = \dfrac{3}{4} \cdot \dfrac{12}{25} = \dfrac{36}{100} \implies x = \dfrac{6}{10} = \dfrac{3}{5}$ (essendo $x \gt 0$).</li>
  <li>Proprietà dello scomporre: $(x - y) : y = (5 - 2) : 2 \implies 27 : y = 3 : 2 \implies y = \dfrac{27 \cdot 2}{3} = 18$. Poi $x = 18 + 27 = 45$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Calcola mentalmente usando le frazioni equivalenti:</p><ol><li>il $25\%$ di $360$;</li><li>il $15\%$ di $240$;</li><li>che percentuale rappresenta $45$ rispetto a $180$;</li><li>il prezzo finale di un libro da $28$ euro scontato del $20\%$.</li></ol>`,
      answer: String.raw`1) $90$; 2) $36$; 3) $25\%$; 4) $22{,}40$ euro.`,
      solution: String.raw`
<ol>
  <li>$25\% = \frac{1}{4}$: $360 : 4 = 90$.</li>
  <li>$15\% = 10\% + 5\%$: $24 + 12 = 36$.</li>
  <li>$\dfrac{45}{180} = \dfrac{1}{4} = 0{,}25 = 25\%$.</li>
  <li>$28 \cdot 0{,}80 = 22{,}40$ euro (oppure $28 - 5{,}60 = 22{,}40$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una stampante impiega $6$ minuti a stampare un fascicolo lavorando insieme ad altre $3$ stampanti identiche (cioè $4$ stampanti in totale). Quanto tempo impiegherebbero $3$ di quelle stampanti per lo stesso fascicolo?</p>`,
      answer: String.raw`$8$ minuti.`,
      solution: String.raw`
<ol>
  <li>Il numero di stampanti $n$ e il tempo necessario $t$ sono <strong>inversamente proporzionali</strong>: $n \cdot t = \text{costante}$ (totale minuti-macchina).</li>
  <li>Calcoliamo la costante: $4 \cdot 6 = 24$ minuti-macchina.</li>
  <li>Con $n = 3$ stampanti: $3 \cdot t = 24 \implies t = \dfrac{24}{3} = 8$ minuti.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Su una cartina in scala $1 : 25\,000$, la distanza tra due rifugi misura $6{,}4\text{ cm}$. Qual è la distanza reale in chilometri? E quanto misurerebbe la stessa distanza su una cartina in scala $1 : 40\,000$?</p>`,
      answer: String.raw`$1{,}6\text{ km}$ reali; $4\text{ cm}$ sulla seconda cartina.`,
      solution: String.raw`
<ol>
  <li>In scala $1 : 25\,000$, $1\text{ cm}$ corrisponde a $25\,000\text{ cm} = 250\text{ m} = 0{,}25\text{ km}$.</li>
  <li>Distanza reale: $6{,}4 \cdot 0{,}25 = 6{,}4 : 4 = 1{,}6\text{ km} = 160\,000\text{ cm}$.</li>
  <li>Sulla cartina $1 : 40\,000$: $\dfrac{160\,000}{40\,000} = 4\text{ cm}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Il prezzo di un computer aumenta del $25\%$ rispetto al mese scorso. Di quale percentuale deve ora diminuire il <em>nuovo</em> prezzo per tornare esattamente al prezzo del mese scorso?</p>`,
      options: [
        { label: "A", text: String.raw`$15\%$` },
        { label: "B", text: String.raw`$20\%$` },
        { label: "C", text: String.raw`$25\%$` },
        { label: "D", text: String.raw`$30\%$` },
        { label: "E", text: String.raw`$33{,}\overline{3}\%$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Supponiamo per comodità che il prezzo iniziale fosse $100$ euro. Dopo un aumento del $25\%$ diventa $125$ euro.</p>
<p>Per tornare da $125$ a $100$ occorre uno sconto di $25$ euro calcolato sulla nuova base $125$:</p>
$$\frac{25}{125} \cdot 100\% = \frac{1}{5} \cdot 100\% = 20\%.$$
<p>Conferma coi fattori: $1{,}25 \cdot 0{,}80 = \frac{5}{4} \cdot \frac{4}{5} = 1$. Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($25\%$):</strong> trappola classica di chi pensa che $+25\%$ e $-25\%$ si compensino (in realtà $1{,}25 \cdot 0{,}75 = 0{,}9375$, scenderebbe sotto il prezzo iniziale del $6{,}25\%$).</li>
    <li><strong>E ($33{,}\overline{3}\%$):</strong> è il valore inverso di uno <em>sconto</em> del $25\%$ (da $75$ a $100$ serve $+25/75 = +33{,}\overline{3}\%$), non di un aumento!</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una somma di denaro viene divisa tra Anna, Bruno e Carlo in parti proporzionali rispettivamente a $2$, $3$ e $5$. Se Bruno riceve $90$ euro in meno di Carlo, qual è la somma totale divisa?</p>`,
      options: [
        { label: "A", text: "270 euro" },
        { label: "B", text: "360 euro" },
        { label: "C", text: "450 euro" },
        { label: "D", text: "540 euro" },
        { label: "E", text: "600 euro" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Indichiamo le tre quote come $A = 2k$, $B = 3k$, $C = 5k$ (con $k$ valore di una «parte»). Il totale è $2k + 3k + 5k = 10k$.</p>
<p>Sappiamo che la differenza tra Carlo e Bruno è $90$ euro:</p>
$$C - B = 5k - 3k = 2k = 90 \implies k = 45\text{ euro}.$$
<p>Dunque la somma totale è $10k = 10 \cdot 45 = 450$ euro (opzione <strong>C</strong>). (Quote: Anna $90$, Bruno $135$, Carlo $225$; verifica: $225 - 135 = 90$.)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (270):</strong> si ottiene moltiplicando $90 \cdot 3$ (confondendo $k$ con la quota di Bruno o sbagliando la differenza di parti).</li>
    <li><strong>B (360):</strong> corrisponde a $8k = 8 \cdot 45$ (somma di Bruno + Carlo = $135+225$, dimenticando Anna).</li>
    <li><strong>D (540) e E (600):</strong> errori nella divisione $90 : (5-3)$.</li>
  </ul>
</div>
`
    }
  ]
};
