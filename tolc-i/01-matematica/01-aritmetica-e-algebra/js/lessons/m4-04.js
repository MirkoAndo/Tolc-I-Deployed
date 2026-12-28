window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-04"] = {
  id: "m4-04",
  sections: {
    intro: String.raw`
<p>Un <strong>sistema di equazioni di primo grado</strong> (o <em>sistema lineare</em>) chiede di trovare i valori delle incognite che soddisfano <strong>contemporaneamente</strong> tutte le equazioni date. Nel TOLC-I è uno strumento quotidiano: compare sia come problema puramente algebrico (determinare $x, y$, oppure decidere per quale parametro $k$ il sistema è impossibile o indeterminato), sia in <strong>Geometria Analitica</strong> (intersezione di due rette!), sia nei problemi verbali con due incognite (prezzi, miscugli, velocità, età).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Padroneggiare tutti e quattro i metodi risolutivi: <strong>sostituzione</strong>, <strong>confronto</strong>, <strong>riduzione</strong> (addizione/sottrazione) e <strong>Cramer</strong>.</li>
  <li>Classificare rapidamente un sistema $2\times 2$ in determinato, indeterminato o impossibile tramite il <strong>criterio dei rapporti</strong>.</li>
  <li>Collegare ciascun caso algebrico alla posizione reciproca di due rette nel piano cartesiano (incidenti, coincidenti, parallele distinte).</li>
  <li>Risolvere problemi verbali a due incognite scegliendo il metodo algebrico più veloce.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede equazioni di primo grado e discussione di $ax = b$ (Lezione 4.1).</p>
`,
    theory: String.raw`
<h3>1. Forma normale e significato di soluzione</h3>
<p>Un sistema lineare di $2$ equazioni in $2$ incognite in <strong>forma normale</strong> si scrive:</p>
$$\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2. \end{cases}$$
<p>Una <strong>soluzione</strong> è una <em>coppia ordinata</em> $(x_0, y_0) \in \mathbb{R}^2$ che, sostituita in <strong>entrambe</strong> le equazioni, le rende simultaneamente vere. Geometricamente, ciascuna equazione lineare rappresenta una <strong>retta</strong> nel piano cartesiano: risolvere il sistema significa dunque cercare i <strong>punti di intersezione</strong> tra le due rette.</p>

<h3>2. Quando scegliere ciascuno dei 4 metodi</h3>
<ul>
  <li><strong>Sostituzione:</strong> ideale quando un'incognita ha coefficiente $+1$ o $-1$ (es. $x = 2y + 3$); si isola quell'incognita e si sostituisce nell'altra equazione.</li>
  <li><strong>Confronto:</strong> comodo quando la stessa incognita è già isolata (o facile da isolare) in entrambe le equazioni (es. due rette in forma esplicita $y = m_1 x + q_1$ e $y = m_2 x + q_2$).</li>
  <li><strong>Riduzione (addizione e sottrazione):</strong> spesso il <em>più veloce nel TOLC-I</em>! Si moltiplicano le equazioni per opportuni numeri non nulli affinché i coefficienti di una delle incognite risultino opposti (o uguali), e poi si sommano (o sottraggono) membro a membro eliminando istantaneamente un'incognita.</li>
  <li><strong>Cramer (determinanti $2\times 2$):</strong> perfetto per discutere rapidamente sistemi con <em>parametri letterali</em> ($k$), perché calcola $D = a_1 b_2 - a_2 b_1$ in un'unica riga.</li>
</ul>

<h3>3. I tre casi possibili e il criterio dei rapporti</h3>
<p>In $\mathbb{R}^2$, due rette distinte o coincidono o si tagliano in un punto o sono parallele. Parallelamente, un sistema lineare $2\times 2$ è:</p>
<ul>
  <li><strong>Determinato</strong> (1 coppia unica): rette <em>incidenti</em> ($D \neq 0$, oppure $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$).</li>
  <li><strong>Indeterminato</strong> (infinite coppie, tutti i punti della retta): rette <em>coincidenti</em> ($D = D_x = D_y = 0$, oppure $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$).</li>
  <li><strong>Impossibile</strong> ($S = \varnothing$): rette <em>parallele distinte</em> ($D = 0$ e almeno uno tra $D_x, D_y$ non nullo, oppure $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Sistema lineare e grado del sistema</div>
  <p>Un <strong>sistema di equazioni</strong> è un insieme di due o più equazioni unite dalla parentesi graffa (che indica la congiunzione logica «e», cioè intersezione delle soluzioni). Il <strong>grado</strong> di un sistema intero è il <em>prodotto</em> dei gradi delle singole equazioni: due equazioni di $1^\circ$ grado formano un sistema di grado $1 \cdot 1 = 1$ (detto <strong>lineare</strong>).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Determinante $2\times 2$</div>
  <p>Dati quattro numeri reali disposti in una tabella $2\times 2$, il loro <strong>determinante</strong> è il numero reale:</p>
  $$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = a\cdot d - b\cdot c.$$
  <p>(Prodotto sulla diagonale principale <em>meno</em> prodotto sulla diagonale secondaria.)</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Metodo di Cramer per sistemi $2\times 2$ in forma normale</div>
  <p>Dato $\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$, si definiscono i tre determinanti:</p>
  $$D = \begin{vmatrix} a_1 & b_1 \\ a_2 & b_2 \end{vmatrix} = a_1 b_2 - a_2 b_1, \qquad D_x = \begin{vmatrix} c_1 & b_1 \\ c_2 & b_2 \end{vmatrix} = c_1 b_2 - c_2 b_1, \qquad D_y = \begin{vmatrix} a_1 & c_1 \\ a_2 & c_2 \end{vmatrix} = a_1 c_2 - a_2 c_1.$$
  <ul>
    <li>Se <strong>$D \neq 0$</strong>: sistema <strong>determinato</strong> con unica soluzione $\quad x = \dfrac{D_x}{D}, \quad y = \dfrac{D_y}{D}$.</li>
    <li>Se <strong>$D = 0 \land D_x = 0 \land D_y = 0$</strong>: sistema <strong>indeterminato</strong> (attenzione: purché non sia $0x+0y=c\neq 0$).</li>
    <li>Se <strong>$D = 0 \land (D_x \neq 0 \lor D_y \neq 0)$</strong>: sistema <strong>impossibile</strong>.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Criterio dei rapporti ($a_2, b_2, c_2 \neq 0$)</th>
        <th>Criterio determinanti (sempre valido!)</th>
        <th>Classificazione</th>
        <th>Interpretazione geometrica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$\dfrac{a_1}{a_2} \neq \dfrac{b_1}{b_2}$</td>
        <td>$D \neq 0$</td>
        <td><strong>Determinato</strong></td>
        <td>Rette incidenti (1 punto)</td>
      </tr>
      <tr>
        <td>$\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$</td>
        <td>$D = D_x = D_y = 0$</td>
        <td><strong>Indeterminato</strong></td>
        <td>Rette coincidenti ($\infty$ punti)</td>
      </tr>
      <tr>
        <td>$\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} \neq \dfrac{c_1}{c_2}$</td>
        <td>$D = 0$ e ($D_x \neq 0$ o $D_y \neq 0$)</td>
        <td><strong>Impossibile</strong></td>
        <td>Rette parallele distinte (0 punti)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formule di Cramer tramite il metodo di riduzione</div>
  <p>Consideriamo il sistema in forma normale $\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2. \end{cases}$</p>
  <p>Per eliminare $y$, moltiplichiamo la prima equazione per $b_2$ e la seconda per $-b_1$, poi sommiamo membro a membro:</p>
  $$(a_1 b_2 - a_2 b_1)x + (b_1 b_2 - b_1 b_2)y = c_1 b_2 - c_2 b_1 \implies D \cdot x = D_x.$$
  <p>Analogamente, per eliminare $x$ moltiplichiamo la prima per $-a_2$ e la seconda per $a_1$ e sommiamo:</p>
  $$(a_1 b_2 - a_2 b_1)y = a_1 c_2 - a_2 c_1 \implies D \cdot y = D_y.$$
  <p>Se $D \neq 0$, dividendo entrambe le uguaglianze per $D$ otteniamo le formule esatte $x = \dfrac{D_x}{D}$ e $y = \dfrac{D_y}{D}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Risoluzione col metodo di riduzione (velocissimo!)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi $\begin{cases} 3x + 2y = 12 \\ 5x - 2y = 4. \end{cases}$</p>
    <ol class="step-list">
      <li>Osserviamo che i coefficienti di $y$ sono già opposti ($+2$ e $-2$)! Sommiamo direttamente le due equazioni membro a membro:
      $$(3x + 5x) + (2y - 2y) = 12 + 4 \implies 8x = 16 \implies x = 2.$$</li>
      <li>Sostituiamo $x = 2$ nella prima equazione: $3(2) + 2y = 12 \implies 2y = 6 \implies y = 3$.</li>
      <li><strong>Verifica in entrambe:</strong> $3(2)+2(3) = 12$ e $5(2)-2(3) = 4$. Soluzione: $(2, 3)$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Risoluzione di un sistema $2\times 2$ con parametro tramite Cramer</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Discuti il sistema $\begin{cases} kx + 2y = 4 \\ 2x + ky = k + 2 \end{cases}$ al variare di $k \in \mathbb{R}$.</p>
    <ol class="step-list">
      <li>Calcoliamo il determinante dei coefficienti:
      $$D = k\cdot k - 2\cdot 2 = k^2 - 4 = (k - 2)(k + 2).$$</li>
      <li><strong>Se $k \neq 2 \land k \neq -2$:</strong> $D \neq 0$, quindi il sistema è <strong>determinato</strong> (unica soluzione).</li>
      <li><strong>Se $k = 2$:</strong> sostituiamo nel sistema: $\begin{cases} 2x + 2y = 4 \\ 2x + 2y = 4. \end{cases}$ Le due equazioni sono identiche $\implies$ sistema <strong>indeterminato</strong>!</li>
      <li><strong>Se $k = -2$:</strong> sostituiamo: $\begin{cases} -2x + 2y = 4 \\ 2x - 2y = 0. \end{cases}$ Sommando otteniamo $0 = 4$ (assurdo!) $\implies$ sistema <strong>impossibile</strong>!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Trucco TOLC-I: calcolare $x + y$ senza trovare $x$ e $y$!</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Sapendo che $\begin{cases} 17x + 23y = 51 \\ 23x + 17y = 69, \end{cases}$ quanto vale $x + y$?</p>
    <ol class="step-list">
      <li>Non perdere tempo con numeri grandi! Nota la simmetria dei coefficienti ($17$ e $23$ sono scambiati!).</li>
      <li>Sommiamo direttamente le due equazioni:
      $$(17 + 23)x + (23 + 17)y = 51 + 69 \implies 40x + 40y = 120.$$</li>
      <li>Dividiamo entrambi i membri per $40$:
      $$x + y = \frac{120}{40} = 3!$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 210" width="680" height="210" role="img" aria-label="Posizione reciproca di due rette nel piano cartesiano per sistema determinato, indeterminato e impossibile">
    <text x="340" y="22" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Interpretazione geometrica di un sistema lineare 2×2</text>

    <!-- Panel 1: Incidenti -->
    <g transform="translate(16, 36)">
      <rect x="0" y="0" width="204" height="162" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.8"></rect>
      <text x="102" y="21" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">DETERMINATO (D ≠ 0)</text>
      <line x1="20" y1="115" x2="184" y2="115" stroke="#484f58" stroke-width="1.2"></line>
      <line x1="70" y1="35" x2="70" y2="132" stroke="#484f58" stroke-width="1.2"></line>
      <line x1="30" y1="126" x2="174" y2="42" stroke="#58a6ff" stroke-width="2.5"></line>
      <line x1="38" y1="42" x2="170" y2="128" stroke="#39c5cf" stroke-width="2.5"></line>
      <circle cx="105" cy="83" r="5" fill="#e3b341"></circle>
      <text x="102" y="148" font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9" text-anchor="middle">Rette incidenti (1 soluzione)</text>
    </g>

    <!-- Panel 2: Coincidenti -->
    <g transform="translate(238, 36)">
      <rect x="0" y="0" width="204" height="162" rx="8" fill="rgba(57, 197, 207, 0.11)" stroke="#39c5cf" stroke-width="1.8"></rect>
      <text x="102" y="21" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">INDETERMINATO (∞ sol.)</text>
      <line x1="20" y1="115" x2="184" y2="115" stroke="#484f58" stroke-width="1.2"></line>
      <line x1="70" y1="35" x2="70" y2="132" stroke="#484f58" stroke-width="1.2"></line>
      <line x1="30" y1="124" x2="174" y2="44" stroke="#58a6ff" stroke-width="5" opacity="0.5"></line>
      <line x1="30" y1="124" x2="174" y2="44" stroke="#39c5cf" stroke-width="2" stroke-dasharray="6,4"></line>
      <text x="102" y="148" font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9" text-anchor="middle">Rette coincidenti (proporzionali)</text>
    </g>

    <!-- Panel 3: Parallele distinte -->
    <g transform="translate(460, 36)">
      <rect x="0" y="0" width="204" height="162" rx="8" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="1.8"></rect>
      <text x="102" y="21" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">IMPOSSIBILE (S = ∅)</text>
      <line x1="20" y1="115" x2="184" y2="115" stroke="#484f58" stroke-width="1.2"></line>
      <line x1="70" y1="35" x2="70" y2="132" stroke="#484f58" stroke-width="1.2"></line>
      <line x1="28" y1="108" x2="162" y2="38" stroke="#f78166" stroke-width="2.5"></line>
      <line x1="48" y1="128" x2="182" y2="58" stroke="#58a6ff" stroke-width="2.5"></line>
      <text x="102" y="148" font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9" text-anchor="middle">Rette parallele distinte</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Le soluzioni del sistema corrispondono geometricamente ai punti comuni alle due rette rappresentate dalle equazioni.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Non portare il sistema in forma normale prima di Cramer o dei rapporti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere $a_1, b_1, c_1$ da $2x - 3 = y$ senza spostare $y$ a sinistra e $-3$ a destra.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si scambiano segni e colonne nei determinanti, ottenendo rapporti completamente falsi!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi sempre entrambe le equazioni come $ax + by = c$: qui $2x - y = 3$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sbagliare il segno nella sottrazione membro a membro (o in $D$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare $\begin{vmatrix} 2 & -3 \\ 1 & 4 \end{vmatrix} = 2\cdot 4 + (-3)\cdot 1 = 5$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nel determinante la seconda diagonale si <em>sottrae</em> sempre!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $2\cdot 4 - (-3)\cdot 1 = 8 + 3 = 11$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere «$x = 2$ e $y = 3$» pensando siano due soluzioni invece di una coppia</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che un sistema determinato ha «due soluzioni».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la soluzione di un sistema in due incognite è un'<em>unica coppia ordinata</em> $(2, 3)$ (un solo punto del piano!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi $S = \{(2, 3)\}$ e verifica sempre sostituendo entrambi i valori in <em>tutte e due</em> le equazioni.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Usare il criterio dei rapporti quando un coefficiente è $0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> applicare $\frac{a_1}{a_2} = \frac{b_1}{b_2}$ a $\begin{cases} y = 2 \\ x = 3 \end{cases}$ dividendo per $0$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le divisioni per zero non esistono!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa il determinante $D = a_1 b_2 - a_2 b_1$ (che funziona sempre, anche con zeri!) oppure sostituisci direttamente il caso speciale.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Porta sempre il sistema in <strong>forma normale</strong> $\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$ prima di applicare Cramer o il criterio dei rapporti.</li>
    <li>Scegli il metodo più rapido: <strong>riduzione</strong> (spesso il più veloce!), <strong>sostituzione</strong> (se c'è un coefficiente $\pm 1$), <strong>confronto</strong>, <strong>Cramer</strong> (ottimo per parametri).</li>
    <li><strong>Determinato</strong> ($D \neq 0$): 1 coppia unica (rette incidenti).</li>
    <li><strong>Indeterminato</strong> ($\frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2}$): infinite soluzioni (rette coincidenti).</li>
    <li><strong>Impossibile</strong> ($\frac{a_1}{a_2}=\frac{b_1}{b_2}\neq\frac{c_1}{c_2}$): nessuna soluzione (rette parallele distinte).</li>
    <li><em>Trucco TOLC-I:</em> se ti chiedono $x+y$ o $x-y$, prova sempre prima a sommare o sottrarre direttamente le due equazioni!</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi il seguente sistema col metodo di sostituzione e verifica la soluzione:</p><p>$$\begin{cases} x - 2y = 1 \\ 3x + y = 10. \end{cases}$$</p>`,
      answer: String.raw`$(x, y) = (3, 1)$.`,
      solution: String.raw`
<ol>
  <li>Dalla prima equazione isoliamo $x$: $x = 2y + 1$.</li>
  <li>Sostituiamo nella seconda: $3(2y + 1) + y = 10 \implies 6y + 3 + y = 10 \implies 7y = 7 \implies y = 1$.</li>
  <li>Ricaviamo $x$: $x = 2(1) + 1 = 3$.</li>
  <li>Verifica: $3 - 2(1) = 1$ e $3(3) + 1 = 10$. Corretto!</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi col metodo di riduzione il sistema:</p><p>$$\begin{cases} 2x + 3y = 13 \\ 3x - 2y = 0. \end{cases}$$</p>`,
      answer: String.raw`$(x, y) = (2, 3)$.`,
      solution: String.raw`
<ol>
  <li>Per eliminare $y$, moltiplichiamo la prima equazione per $2$ e la seconda per $3$:
  $$\begin{cases} 4x + 6y = 26 \\ 9x - 6y = 0. \end{cases}$$</li>
  <li>Sommiamo membro a membro: $13x = 26 \implies x = 2$.</li>
  <li>Sostituiamo $x = 2$ nella seconda equazione originale: $3(2) - 2y = 0 \implies 2y = 6 \implies y = 3$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi il seguente sistema in tre incognite $x, y, z$:</p><p>$$\begin{cases} x + y = 7 \\ y + z = 9 \\ z + x = 8. \end{cases}$$</p>`,
      answer: String.raw`$(x, y, z) = (3, 4, 5)$.`,
      solution: String.raw`
<ol>
  <li><em>Trucco della somma ciclica!</em> Sommiamo tutte e tre le equazioni:
  $$2x + 2y + 2z = 7 + 9 + 8 = 24 \implies x + y + z = 12.$$</li>
  <li>Sottraiamo una per una le equazioni originali da $x + y + z = 12$:
    <ul>
      <li>$z = 12 - (x + y) = 12 - 7 = 5$.</li>
      <li>$x = 12 - (y + z) = 12 - 9 = 3$.</li>
      <li>$y = 12 - (z + x) = 12 - 8 = 4$.</li>
    </ul>
  </li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un parcheggio ospita in totale $45$ veicoli tra automobili ($4$ ruote) e motocicli ($2$ ruote). Se in tutto si contano $140$ ruote, quante auto e quanti motocicli sono presenti?</p>`,
      answer: String.raw`$25$ automobili e $20$ motocicli.`,
      solution: String.raw`
<ol>
  <li>Poniamo $a =$ numero di auto, $m =$ numero di motocicli:
  $$\begin{cases} a + m = 45 \\ 4a + 2m = 140. \end{cases}$$</li>
  <li>Dividiamo la seconda equazione per $2$: $2a + m = 70$.</li>
  <li>Sottraiamo la prima equazione ($a + m = 45$) dalla seconda ($2a + m = 70$): $a = 25$.</li>
  <li>Di conseguenza $m = 45 - 25 = 20$. (Verifica: $25\cdot 4 + 20\cdot 2 = 100 + 40 = 140$ ruote!)</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quale valore del parametro reale $k$ il sistema $\begin{cases} 2x - 3y = 5 \\ 4x + ky = 10 \end{cases}$ ammette <strong>infinite soluzioni</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$k = -6$` },
        { label: "B", text: String.raw`$k = 6$` },
        { label: "C", text: String.raw`$k = -3$` },
        { label: "D", text: String.raw`$k = 3$` },
        { label: "E", text: "Per nessun valore di $k$" }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Usiamo il criterio dei rapporti affinché le due equazioni siano proporzionali (sistema indeterminato):</p>
$$\frac{2}{4} = \frac{-3}{k} = \frac{5}{10}.$$
<p>Poiché $\dfrac{2}{4} = \dfrac{5}{10} = \dfrac{1}{2}$, occorre che $\dfrac{-3}{k} = \dfrac{1}{2}$, da cui $k = -6$ (opzione <strong>A</strong>). Verifica: moltiplicando la prima equazione per $2$ si ottiene esattamente $4x - 6y = 10$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($k = 6$):</strong> dimentica il segno meno davanti a $3y$.</li>
    <li><strong>E:</strong> sarebbe la risposta corretta se il termine noto della seconda equazione fosse $\neq 10$ (in quel caso per $k=-6$ sarebbe <em>impossibile</em>!).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Dato il sistema $\begin{cases} \frac{1}{x} + \frac{2}{y} = 7 \\ \frac{2}{x} - \frac{1}{y} = 4 \end{cases}$ (con $x, y \neq 0$), quanto vale il prodotto $x \cdot y$?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{1}{6}$` },
        { label: "B", text: String.raw`$\dfrac{1}{3}$` },
        { label: "C", text: "3" },
        { label: "D", text: "6" },
        { label: "E", text: String.raw`$\dfrac{2}{3}$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Non serve fare denominatore comune! Poniamo le variabili ausiliarie $u = \dfrac{1}{x}$ e $v = \dfrac{1}{y}$. Il sistema diventa perfettamente lineare:</p>
$$\begin{cases} u + 2v = 7 \\ 2u - v = 4. \end{cases}$$
<p>Moltiplichiamo la seconda per $2$ e sommiamo: $5u = 15 \implies u = 3$. Sostituendo nella prima: $3 + 2v = 7 \implies v = 2$.</p>
<p>Tornando alle incognite originali: $x = \dfrac{1}{3}$ e $y = \dfrac{1}{2}$, da cui $x \cdot y = \dfrac{1}{3} \cdot \dfrac{1}{2} = \dfrac{1}{6}$ (opzione <strong>A</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>D (6):</strong> trappola classica! È il prodotto $u \cdot v = 3 \cdot 2 = 6$, cioè $\frac{1}{xy}$, dimenticando di tornare a $x$ e $y$!</li>
    <li><strong>B ($\frac{1}{3}$) e C (3):</strong> confondono $x\cdot y$ con $x$ o $u$.</li>
  </ul>
</div>
`
    }
  ]
};
