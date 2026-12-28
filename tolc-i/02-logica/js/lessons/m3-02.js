window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-02"] = {
  id: "m3-02",
  sections: {
    intro: String.raw`
<p>Il <strong>ragionamento numerico</strong> nella sezione Logica del TOLC-I non richiede calcoli pesanti né teoremi avanzati: premia invece la capacità di <strong>modellizzare rapidamente un problema verbale</strong> usando proporzioni, percentuali, portate di lavoro, proprietà di parità e principi di conteggio logico come il <em>principio dei cassetti</em> (Dirichlet).</p>
<p>Molti studenti perdono secondi preziosi impostando equazioni inutilmente lunghe oppure cadono in trabocchetti classicissimi: sommare le percentuali successive ($+20\%$ e $-20\%$ non fa $0\%$!), fare la media aritmetica delle velocità invece di quella armonica, oppure dimenticare il «caso peggiore» nei problemi di estrazione garantita.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere senza incertezza <strong>proporzionalità diretta</strong> ($y = kx$) e <strong>proporzionalità inversa</strong> ($xy = k$) e impostare rapidamente i problemi del tre semplice e composto.</li>
  <li>Calcolare <strong>variazioni percentuali successive e inverse</strong> mediante fattori moltiplicativi ($1 \pm r$).</li>
  <li>Risolvere problemi di <strong>lavoro congiunto / portate</strong> (rubinetti, operai) e <strong>velocità media</strong> su tratti di uguale lunghezza.</li>
  <li>Sfruttare <strong>parità, divisibilità, resti (aritmetica modulare elementare)</strong> e il <strong>principio dei cassetti (Dirichlet)</strong> per risolvere quesiti di «estrazione minima garantita» senza tentativi.</li>
  <li>Tradurre frasi verbali in <strong>equazioni lineari compatte</strong> riducendo al minimo il numero di incognite.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa lezione sviluppa l'approccio analitico ai numeri e alle regolarità introdotto in <a href="#lesson/m3-01">3.1 — Riconoscimento di schemi e sequenze</a>, usando l'aritmetica e l'algebra lineare di base.</p>
`,
    theory: String.raw`
<h3>1. Proporzionalità diretta e inversa</h3>
<p>Nei problemi verbali di logica numerica, la prima domanda da porsi è: <em>«se raddoppio la prima grandezza, la seconda raddoppia oppure si dimezza?»</em>.</p>
<ul>
  <li><strong>Proporzionalità diretta ($\dfrac{y}{x} = k$):</strong> il rapporto è costante (es. kg acquistati e costo; tempo e spazio a velocità costante; operai e quantità prodotta a parità di tempo).</li>
  <li><strong>Proporzionalità inversa ($x \cdot y = k$):</strong> il prodotto è costante (es. operai e tempo per finire lo stesso lavoro; velocità e tempo per coprire la stessa distanza; numero di porzioni uguali e peso di ciascuna).</li>
</ul>
<p>Nei problemi <strong>composti</strong> (es. «$4$ stampanti stampano $200$ fogli in $10$ minuti; quanti minuti impiegano $5$ stampanti per stampare $300$ fogli?»), il trucco più veloce è calcolare la <strong>capacità unitaria</strong>: una stampante stampa $200 / (4 \cdot 10) = 5$ fogli al minuto. Dunque $5$ stampanti producono $25$ fogli/minuto e impiegano $300 / 25 = 12$ minuti!</p>

<h3>2. Percentuali e fattori moltiplicativi</h3>
<p>Invece di calcolare la percentuale e poi sommarla/sottrarla ogni volta, usa sempre i <strong>fattori moltiplicativi</strong>:</p>
<ul>
  <li>Aumento del $p\%$: moltiplica per $\left(1 + \dfrac{p}{100}\right)$ (es. $+25\% \Rightarrow \times 1{,}25$).</li>
  <li>Diminuzione del $p\%$: moltiplica per $\left(1 - \dfrac{p}{100}\right)$ (es. $-30\% \Rightarrow \times 0{,}70$).</li>
</ul>
<p>Il vantaggio enorme è duplice: (1) le <strong>variazioni successive</strong> si <em>moltiplicano</em>, non si sommano mai (un aumento del $20\%$ seguito da uno sconto del $20\%$ dà $1{,}2 \cdot 0{,}8 = 0{,}96$, cioè un calo netto del $-4\%$!); (2) per <strong>tornare al valore originale</strong> (problema inverso) basta <em>dividere</em> per il fattore moltiplicativo, mai applicare la stessa percentuale col segno opposto.</p>

<h3>3. Lavoro congiunto, portate e velocità media</h3>
<p>Se il rubinetto $A$ riempie una vasca in $T_A$ ore e il rubinetto $B$ la riempie in $T_B$ ore, non puoi sommare né mediare i tempi! Si sommano invece le <strong>portate</strong> (frazione di lavoro completata in $1$ ora): $\dfrac{1}{T_A} + \dfrac{1}{T_B} = \dfrac{1}{T_{\text{tot}}}$. Se un tubo <em>svuota</em> la vasca in $T_C$ ore, la sua portata si <strong>sottrae</strong> ($-1/T_C$).</p>
<p>La stessa identica struttura vale per la <strong>velocità media</strong> quando si percorrono <em>due tratti di uguale lunghezza</em> (es. andata a velocità $v_1$ e ritorno a velocità $v_2$): $v_m = \dfrac{s_{\text{tot}}}{t_{\text{tot}}}$ conduce alla <strong>media armonica</strong> $\dfrac{2 v_1 v_2}{v_1 + v_2}$, che è sempre <em>strettamente minore</em> della media aritmetica (quando $v_1 \neq v_2$).</p>

<h3>4. Parità, divisibilità e principio dei cassetti (Dirichlet)</h3>
<p>Molti enigmi del TOLC-I chiedono il <strong>numero minimo di estrazioni</strong> «per essere <em>certi</em> di avere…». In questi quesiti devi sempre ragionare da <strong>pessimista assoluto</strong> (<em>strategia del caso peggiore</em>): immagina di estrarre tutti gli oggetti che <em>non</em> ti fanno ancora raggiungere l'obiettivo, e aggiungi $+1$ all'ultimo passaggio! Questa idea ha una formalizzazione potentissima chiamata <strong>principio dei cassetti di Dirichlet</strong>: se hai $n$ contenitori (categorie, colori, giorni della settimana) e distribuisci più di $n$ oggetti, almeno un contenitore riceverà almeno $2$ oggetti.</p>
<p>Allo stesso modo, la <strong>parità</strong> (pari/dispari) e i <strong>resti</strong> nella divisione per $3, 4, 5, 9$ permettono di escludere subito opzioni impossibili senza calcoli: ad esempio, la somma di due numeri dispari è sempre pari; un intero è divisibile per $3$ (o $9$) se e solo se lo è la somma delle sue cifre.</p>

<h3>5. Modellizzazione algebrica rapida</h3>
<p>Quando traduci un indovinello numerico (es. problemi su età, monete o teste/zampe), scegli un'unica incognita principale $x$ per la quantità più piccola o più vincolata ed esprimi tutto il resto in funzione di $x$. Nei problemi sulle <strong>età</strong> ricorda l'invariante chiave: la <em>differenza</em> di età tra due persone resta <strong>sempre costante</strong> nel tempo, mentre il loro rapporto cambia! Se il testo è a scelta multipla, talvolta sostituire una delle opzioni centrali (strategia <em>backsolving</em>) è ancora più rapido che impostare l'equazione.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Proporzionalità diretta e inversa</div>
  <ul>
    <li>Due grandezze $x, y$ ($x \neq 0$) sono <strong>direttamente proporzionali</strong> se $\dfrac{y}{x} = k$ (costante).</li>
    <li>Due grandezze $x, y$ sono <strong>inversamente proporzionali</strong> se $x \cdot y = k$ (costante).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Fattore moltiplicativo di variazione percentuale</div>
  <p>Dato un valore iniziale $V_0$ soggetto a una variazione relativa $r = \dfrac{p}{100}$, il valore finale è $V_1 = V_0 \cdot (1 + r)$ (con $r \gt 0$ per aumenti e $r \lt 0$ per diminuzioni). Per $k$ variazioni successive $r_1, \dots, r_k$, il fattore complessivo è $M = \prod_{i=1}^{k} (1 + r_i)$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Principio dei cassetti (Dirichlet)</div>
  <p><strong>Forma base:</strong> se si distribuiscono $N \gt m$ oggetti in $m$ cassetti, almeno un cassetto contiene almeno $2$ oggetti.</p>
  <p><strong>Forma generalizzata:</strong> se si distribuiscono $N$ oggetti in $m$ cassetti, almeno un cassetto contiene almeno $\lceil N / m \rceil$ oggetti (cioè, per ottenere con certezza almeno $k$ oggetti della stessa categoria su $m$ categorie, ne occorrono nel caso peggiore $m(k-1) + 1$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Criteri di parità e divisibilità essenziali</div>
  <p>Un numero intero è: divisibile per $2$ se l'ultima cifra è pari; per $3$ (o $9$) se la somma delle cifre è multiplo di $3$ (o $9$); per $4$ se il numero formato dalle ultime due cifre lo è; per $5$ se termina per $0$ o $5$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formulario rapido per il ragionamento numerico TOLC-I</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Tipologia di problema</th>
          <th>Formula operativa</th>
          <th>Condizione di validità</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Variazione percentuale totale</strong></td>
          <td>$\Delta\% = \left[\left(1 + \frac{p_1}{100}\right)\left(1 + \frac{p_2}{100}\right) - 1\right]\cdot 100$</td>
          <td>Variazioni successive (non si sommano!)</td>
        </tr>
        <tr>
          <td><strong>Ritorno al valore iniziale dopo $+p\%$</strong></td>
          <td>Sconto $= \dfrac{p}{100 + p} \cdot 100\%$</td>
          <td>$p \gt -100$ (se calo $-p\%$, rialzo $= \frac{p}{100-p}\%$)</td>
        </tr>
        <tr>
          <td><strong>Lavoro congiunto ($2$ agenti)</strong></td>
          <td>$\dfrac{1}{T_{\text{tot}}} = \dfrac{1}{T_A} + \dfrac{1}{T_B} \implies T_{\text{tot}} = \dfrac{T_A T_B}{T_A + T_B}$</td>
          <td>Portate costanti e indipendenti ($T_A, T_B \gt 0$)</td>
        </tr>
        <tr>
          <td><strong>Velocità media (stessa distanza $d$)</strong></td>
          <td>$v_m = \dfrac{2 v_1 v_2}{v_1 + v_2}$ (media armonica)</td>
          <td>Tratti di uguale <em>lunghezza</em> (non uguale tempo!)</td>
        </tr>
        <tr>
          <td><strong>Velocità media (stesso tempo $t$)</strong></td>
          <td>$v_m = \dfrac{v_1 + v_2}{2}$ (media aritmetica)</td>
          <td>Tratti di uguale <em>durata</em></td>
        </tr>
        <tr>
          <td><strong>Dirichlet ($k$ oggetti dello stesso tipo)</strong></td>
          <td>$N_{\min} = m(k - 1) + 1$</td>
          <td>$m$ tipi con almeno $k$ pezzi ciascuno</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Algebra della parità (utile per scartare distrattori)</div>
  <p>Indichiamo $P =$ pari e $D =$ dispari:</p>
  $$P \pm P = P, \qquad D \pm D = P, \qquad P \pm D = D,$$
  $$P \cdot P = P, \qquad P \cdot D = P, \qquad D \cdot D = D.$$
  <p>Un prodotto è dispari <strong>se e solo se</strong> tutti i suoi fattori sono dispari; una somma è dispari se e solo se contiene un numero <em>dispari</em> di addendi dispari.</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula della velocità media su tratti di uguale lunghezza</div>
  <p>Un veicolo percorre una distanza $d$ all'andata con velocità costante $v_1$ e la stessa distanza $d$ al ritorno con velocità costante $v_2$. I tempi sono $t_1 = \dfrac{d}{v_1}$ e $t_2 = \dfrac{d}{v_2}$. Per definizione di velocità media:</p>
  $$v_m = \frac{\text{spazio totale}}{\text{tempo totale}} = \frac{d + d}{\frac{d}{v_1} + \frac{d}{v_2}} = \frac{2d}{d\left(\frac{v_2 + v_1}{v_1 v_2}\right)} = \frac{2 v_1 v_2}{v_1 + v_2}.$$
  <p>Inoltre, confrontiamola con la media aritmetica $\frac{v_1 + v_2}{2}$:</p>
  $$\frac{v_1 + v_2}{2} - \frac{2 v_1 v_2}{v_1 + v_2} = \frac{(v_1 + v_2)^2 - 4 v_1 v_2}{2(v_1 + v_2)} = \frac{(v_1 - v_2)^2}{2(v_1 + v_2)} \ge 0.$$
  <p>Con uguaglianza <em>solo</em> se $v_1 = v_2$. Ecco perché, andando a velocità diverse, la media armonica è sempre <strong>strettamente inferiore</strong> alla media aritmetica (si passa più tempo sul tratto percorso più lentamente!). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula del principio dei cassetti generalizzato</div>
  <p>Vogliamo garantire almeno $k$ oggetti nella stessa categoria scegliendo tra $m$ categorie possibili (ciascuna abbastanza numerosa).</p>
  <ol>
    <li><strong>Dimostrazione che $m(k-1)$ non basta:</strong> si potrebbero estrarre esattamente $k - 1$ oggetti per ciascuna delle $m$ categorie, per un totale di $m(k-1)$ oggetti, senza averne mai $k$ dello stesso tipo.</li>
    <li><strong>Dimostrazione che $m(k-1) + 1$ basta sempre (per assurdo):</strong> se estraendo $m(k-1)+1$ oggetti nessuna categoria avesse almeno $k$ pezzi, allora ogni categoria avrebbe al massimo $k-1$ pezzi. Sommando su tutte le $m$ categorie avremmo al più $m(k-1)$ oggetti totali, in contraddizione con il fatto di averne estratti $m(k-1) + 1$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Variazioni percentuali successive e ritorno al prezzo iniziale</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una giacca subisce prima un aumento del $25\%$ e poi uno sconto del $20\%$. Rispetto al prezzo iniziale, qual è la variazione percentuale finale? Se invece un altro capo viene scontato del $20\%$, di quale percentuale occorre aumentarlo per tornare al prezzo originale?</p>
    <ol class="step-list">
      <li><strong>Parte 1:</strong> moltiplichiamo i fattori: $1{,}25 \cdot 0{,}80 = \dfrac{5}{4} \cdot \dfrac{4}{5} = 1{,}00$.</li>
      <li>Risultato sorprendente: $+25\%$ seguito da $-20\%$ riporta <strong>esattamente al prezzo iniziale ($0\%$ di variazione)</strong>!</li>
      <li><strong>Parte 2:</strong> dopo uno sconto del $20\%$ il prezzo è $0{,}80\,P_0 = \dfrac{4}{5}\,P_0$. Per tornare a $P_0$ dobbiamo moltiplicare per il reciproco: $\dfrac{5}{4} = 1{,}25$.</li>
      <li>Quindi occorre un aumento del <strong>$+25\%$</strong> (non del $+20\%$: aumentare $80$ del $20\%$ darebbe solo $96$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Lavoro congiunto con un tubo di scarico</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una vasca viene riempita dal rubinetto $A$ in $4$ ore e dal rubinetto $B$ in $6$ ore, mentre uno scarico $C$ la svuota completamente in $12$ ore. Se si aprono contemporaneamente $A$, $B$ e $C$ a vasca vuota, in quanto tempo si riempie la vasca?</p>
    <ol class="step-list">
      <li>Scriviamo le portate orarie (frazione di vasca in $1$ ora): $A = +\frac{1}{4}$, $B = +\frac{1}{6}$, $C = -\frac{1}{12}$.</li>
      <li>Sommiamo algebricamente portando al minimo comune denominatore ($12$):
      $$\frac{1}{T_{\text{tot}}} = \frac{1}{4} + \frac{1}{6} - \frac{1}{12} = \frac{3 + 2 - 1}{12} = \frac{4}{12} = \frac{1}{3}.$$</li>
      <li>Invertiamo per ottenere il tempo totale: $T_{\text{tot}} =$ <strong>$3$ ore</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Estrazione nel caso peggiore con vincolo asimmetrico</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un cassetto contiene al buio $10$ calze blu, $8$ nere e $3$ bianche (non appaiate). Quante calze devi estrarre al minimo per essere <strong>sicuro</strong> di avere: (a) una coppia dello stesso colore; (b) una coppia di calze <strong>nere</strong>?</p>
    <ol class="step-list">
      <li><strong>Caso (a) — Qualsiasi coppia dello stesso colore:</strong> ci sono $m = 3$ colori e vogliamo $k = 2$ dello stesso colore. Per Dirichlet:
      $$N_{\min} = 3 \cdot (2 - 1) + 1 = 4 \text{ calze}.$$
      (Caso peggiore: $1$ blu, $1$ nera, $1$ bianca; la $4^\text{a}$ forma obbligatoriamente una coppia.)</li>
      <li><strong>Caso (b) — Specificamente una coppia di calze NERE:</strong> non vale la formula simmetrica di Dirichlet perché il colore è fissato! Nel caso peggiore estraiamo <em>tutte</em> le calze non nere ($10$ blu $+ 3$ bianche $= 13$), poi la $14^\text{a}$ è per forza nera e la $15^\text{a}$ completa la coppia nera!</li>
      <li>Risultato (b): $10 + 3 + 2 =$ <strong>$15$ calze</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Grafico a barre dell'effetto asimmetrico di +20% seguito da -20% sul valore iniziale 100">
    <!-- Baseline -->
    <line x1="80" y1="180" x2="500" y2="180" stroke="#c9d1d9" stroke-width="1.6"></line>
    <!-- Horizontal reference 100 -->
    <line x1="80" y1="68" x2="500" y2="68" stroke="#444c56" stroke-width="1.2" stroke-dasharray="4,4"></line>
    <text x="72" y="72" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="end">100</text>
    <text x="72" y="184" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="end">0</text>

    <!-- Bar 1: Initial 100 (height = 112px -> 1.12px per unit) -->
    <rect x="112" y="68" width="84" height="112" rx="4" fill="rgba(88, 166, 255, 0.25)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="154" y="58" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="middle">100</text>
    <text x="154" y="200" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">Valore iniziale</text>

    <!-- Transition arrow 1 -->
    <text x="228" y="114" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">+20%</text>
    <text x="228" y="130" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">(×1,20)</text>

    <!-- Bar 2: 120 (height = 134.4px) -->
    <rect x="260" y="46" width="84" height="134" rx="4" fill="rgba(63, 185, 80, 0.24)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="302" y="36" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#3fb950" text-anchor="middle">120</text>
    <text x="302" y="200" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">Dopo aumento</text>

    <!-- Transition arrow 2 -->
    <text x="376" y="114" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">−20%</text>
    <text x="376" y="130" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">(×0,80)</text>

    <!-- Bar 3: 96 (height = 107.5px) -->
    <rect x="408" y="72.5" width="84" height="107.5" rx="4" fill="rgba(247, 129, 102, 0.24)" stroke="#f78166" stroke-width="2"></rect>
    <text x="450" y="62" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">96</text>
    <text x="450" y="200" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">Dopo sconto</text>

    <!-- Gap bracket showing -4% -->
    <text x="450" y="92" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">−4% netto</text>

    <!-- Explanation panel right -->
    <rect x="524" y="34" width="198" height="162" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="623" y="58" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Perché non fa 100?</text>
    <line x1="540" y1="68" x2="706" y2="68" stroke="#30363d" stroke-width="1"></line>
    <text x="540" y="92" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950">+20% di 100 = +20</text>
    <text x="540" y="114" font-family="system-ui, sans-serif" font-size="11" fill="#f78166">−20% di 120 = −24</text>
    <line x1="540" y1="128" x2="706" y2="128" stroke="#30363d" stroke-width="1"></line>
    <text x="540" y="150" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">1,20 × 0,80 = 0,96</text>
    <text x="540" y="174" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341">La base cambia a ogni passo!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Effetto asimmetrico delle percentuali successive: lo sconto del $20\%$ si applica su una base maggiore ($120$), togliendo $24$ invece di $20$ e lasciando un calo netto del $-4\%$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 190" width="740" height="190" role="img" aria-label="Schema visivo del principio dei cassetti di Dirichlet con 3 cassetti e 4 oggetti">
    <text x="370" y="26" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Principio dei cassetti: m = 3 colori, obiettivo k = 2 uguali → servono 3×(2−1) + 1 = 4 estrazioni</text>

    <!-- Box 1: Blu -->
    <rect x="46" y="48" width="160" height="92" rx="8" fill="#1c2128" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="126" y="70" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">Cassetto BLU</text>
    <circle cx="96" cy="108" r="14" fill="rgba(88, 166, 255, 0.35)" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="96" y="113" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">1</text>
    <circle cx="156" cy="108" r="14" fill="rgba(63, 185, 80, 0.28)" stroke="#3fb950" stroke-width="2" stroke-dasharray="4,2"></circle>
    <text x="156" y="113" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">4ª!</text>

    <!-- Box 2: Nero -->
    <rect x="290" y="48" width="160" height="92" rx="8" fill="#1c2128" stroke="#c9d1d9" stroke-width="2"></rect>
    <text x="370" y="70" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#c9d1d9" text-anchor="middle">Cassetto NERO</text>
    <circle cx="370" cy="108" r="14" fill="rgba(201, 209, 217, 0.20)" stroke="#c9d1d9" stroke-width="2"></circle>
    <text x="370" y="113" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">2</text>

    <!-- Box 3: Giallo -->
    <rect x="534" y="48" width="160" height="92" rx="8" fill="#1c2128" stroke="#e3b341" stroke-width="2"></rect>
    <text x="614" y="70" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">Cassetto GIALLO</text>
    <circle cx="614" cy="108" r="14" fill="rgba(227, 179, 65, 0.28)" stroke="#e3b341" stroke-width="2"></circle>
    <text x="614" y="113" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">3</text>

    <!-- Footer caption bar -->
    <rect x="86" y="152" width="568" height="26" rx="5" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="1.2"></rect>
    <text x="370" y="169" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">Le prime 3 estrazioni possono finire in cassetti diversi; la <tspan fill="#3fb950" font-weight="700">4ª estrazione</tspan> deve per forza duplicarne uno!</text>
  </svg>
  <div class="visual-caption">Figura 2 — Ragionamento del «caso peggiore» (Dirichlet): riempi al massimo tutti i cassetti evitando l'obiettivo ($1+1+1 = 3$), poi aggiungi $+1$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Sommare le variazioni percentuali successive</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Due aumenti consecutivi del $10\%$ fanno un aumento totale del $20\%$» oppure «$+30\%$ e poi $-30\%$ non cambia nulla».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la seconda percentuale si applica sul <em>nuovo</em> importo, non su quello iniziale: $1{,}1 \cdot 1{,}1 = 1{,}21$ ($+21\%$), mentre $1{,}3 \cdot 0{,}7 = 0{,}91$ ($-9\%$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> converti sempre in fattori moltiplicativi $(1 \pm p/100)$ e moltiplicali tra loro.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Fare la media aritmetica delle velocità su tratti di uguale lunghezza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> andata a $60\text{ km/h}$ e ritorno sullo stesso percorso a $40\text{ km/h}$ $\implies$ media $= 50\text{ km/h}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il viaggio a $40\text{ km/h}$ dura più tempo di quello a $60\text{ km/h}$, quindi pesa di più nella media complessiva.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa la media armonica $\dfrac{2 \cdot 60 \cdot 40}{60 + 40} = \dfrac{4800}{100} = 48\text{ km/h}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Sommare i tempi nei problemi di lavoro congiunto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Marco dipinge una stanza in $2$ ore e Sara in $4$ ore; insieme ci mettono la media ($3$ ore)».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> lavorando insieme il tempo deve essere <em>minore</em> anche del più veloce ($T_{\text{tot}} \lt 2$ ore)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> somma le velocità di lavoro ($\frac{1}{2} + \frac{1}{4} = \frac{3}{4}$ di stanza all'ora) e inverti: $T_{\text{tot}} = \frac{4}{3}\text{ h} = 1\text{ h } 20\text{ min}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere «caso medio / fortunato» con «certezza» (Dirichlet)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> rispondere «$2$ calze» alla domanda «quante calze servono per essere <em>sicuri</em> di averne una coppia dello stesso colore?».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $2$ è il minimo <em>possibile</em> (se sei fortunato), non il minimo che <em>garantisce la certezza</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> davanti alle parole «sicuro», «certamente», «garantito», calcola sempre il <strong>caso peggiore</strong> che ritarda il più possibile l'evento e poi aggiungi $+1$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Proporzionalità:</strong> diretta ($y/x = k$) vs inversa ($xy = k$); nei problemi composti passa dalla capacità unitaria.</li>
    <li><strong>Percentuali successive:</strong> usa i fattori moltiplicativi $(1 \pm p/100)$ e moltiplica; mai sommare le percentuali.</li>
    <li><strong>Lavoro congiunto e portate:</strong> somma (o sottrai, per uno scarico) le velocità $\frac{1}{T_i}$, poi inverti il risultato.</li>
    <li><strong>Velocità media:</strong> su uguali <em>distanze</em> usa la media armonica $\frac{2v_1v_2}{v_1+v_2}$ (sempre $\le$ media aritmetica).</li>
    <li><strong>Principio dei cassetti:</strong> per garantire $k$ oggetti dello stesso tipo tra $m$ categorie simmetriche servono $m(k-1)+1$ estrazioni; con vincolo su una specifica categoria, estrai prima tutto il resto.</li>
    <li><strong>Parità e algebra rapida:</strong> controlla la parità per scartare opzioni e usa la differenza di età come invariante nei problemi temporali.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Se $6$ operai impiegando lo stesso ritmo completano un lavoro in $10$ giorni, quanti giorni impiegheranno $15$ operai a completare lo <strong>stesso</strong> lavoro?</p>`,
      answer: String.raw`$4$ giorni.`,
      solution: String.raw`
<p>Il numero di operai e il tempo necessario sono grandezze <strong>inversamente proporzionali</strong> ($x \cdot y = k$, dove $k$ è il lavoro totale espresso in «giorni-operaio»):</p>
$$6 \cdot 10 = 15 \cdot t \implies 60 = 15t \implies t = \frac{60}{15} = 4 \text{ giorni}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un maglione costa $80\,\text{€}$ dopo uno sconto del $20\%$ sul prezzo di listino. Qual era il <strong>prezzo di listino originale</strong>?</p>`,
      answer: String.raw`$100\,\text{€}$.`,
      solution: String.raw`
<p>Uno sconto del $20\%$ corrisponde al fattore moltiplicativo $1 - 0{,}20 = 0{,}80$. Dunque:</p>
$$0{,}80 \cdot P_0 = 80 \implies P_0 = \frac{80}{0{,}80} = 100\,\text{€}.$$
<p><em>Verifica rapida:</em> $20\%$ di $100$ è $20$, e $100 - 20 = 80$. (Aggiungere il $20\%$ a $80$ avrebbe dato erroneamente $96\,\text{€}$!)</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Oggi un padre ha il triplo dell'età del figlio. Tra $12$ anni il padre avrà esattamente il doppio dell'età del figlio. Quali sono le loro età attuali?</p>`,
      answer: String.raw`Figlio $12$ anni, padre $36$ anni.`,
      solution: String.raw`
<p>Sia $x$ l'età attuale del figlio; allora l'età attuale del padre è $3x$. Tra $12$ anni avranno rispettivamente $x + 12$ e $3x + 12$:</p>
$$3x + 12 = 2(x + 12) \implies 3x + 12 = 2x + 24 \implies x = 12.$$
<p>Quindi oggi il figlio ha <strong>$12$ anni</strong> e il padre <strong>$36$ anni</strong>. (Verifica: tra $12$ anni avranno $24$ e $48$, esattamente il doppio!)</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un ciclista sale una salita lunga $12\text{ km}$ alla velocità media di $15\text{ km/h}$ e riscende lungo lo stesso identico percorso a $60\text{ km/h}$. Calcola la velocità media sull'intero giro (andata + ritorno).</p>`,
      answer: String.raw`$24\text{ km/h}$.`,
      solution: String.raw`
<p>Poiché andata e ritorno hanno la stessa lunghezza ($12\text{ km}$), applichiamo la media armonica (o il rapporto spazio totale / tempo totale):</p>
<ul>
  <li>Tempo salita: $t_1 = \dfrac{12}{15} = 0{,}8\text{ h}$ ($48\text{ min}$).</li>
  <li>Tempo discesa: $t_2 = \dfrac{12}{60} = 0{,}2\text{ h}$ ($12\text{ min}$).</li>
  <li>Tempo totale: $0{,}8 + 0{,}2 = 1\text{ h}$. Spazio totale: $12 + 12 = 24\text{ km}$.</li>
  <li>Velocità media: $v_m = \dfrac{24}{1} =$ <strong>$24\text{ km/h}$</strong>. (Con la formula: $\frac{2 \cdot 15 \cdot 60}{15 + 60} = \frac{1800}{75} = 24\text{ km/h}$.)</li>
</ul>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In un sacchetto non trasparente ci sono $7$ biglie rosse, $6$ verdi e $5$ gialle. Qual è il <strong>numero minimo</strong> di biglie da estrarre a caso senza reimmissione per essere <strong>certi</strong> di averne estratte almeno <strong>$3$ dello stesso colore</strong>?</p>`,
      options: [
        { label: "A", text: "$3$" },
        { label: "B", text: "$6$" },
        { label: "C", text: "$7$" },
        { label: "D", text: "$8$" },
        { label: "E", text: "$14$" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Applichiamo il principio dei cassetti generalizzato con $m = 3$ colori e obiettivo $k = 3$ biglie dello stesso colore:</p>
$$N_{\min} = m(k - 1) + 1 = 3 \cdot (3 - 1) + 1 = 3 \cdot 2 + 1 = 7.$$
<p>Verifica del caso peggiore: potremmo estrarre $2$ rosse, $2$ verdi e $2$ gialle ($6$ biglie totali senza avere ancora un tris). La $7^\text{a}$ biglia, qualunque colore sia, porterà certamente uno dei tre colori a quota $3$! Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($3$):</strong> è il minimo nel caso più fortunato (non garantisce certezza).</li>
    <li><strong>B ($6$):</strong> è proprio il massimo numero di biglie che <em>può fallire</em> ($2$ per colore).</li>
    <li><strong>D ($8$):</strong> garantisce il tris ma non è il minimo ($7$ basta già).</li>
    <li><strong>E ($14$):</strong> calcola il caso peggiore per un colore specifico (es. $3$ gialle: $7+6+1$? Anzi $7+6+3 = 16$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un'azione in borsa perde il $50\%$ del suo valore nel primo anno e poi guadagna il $60\%$ nel secondo anno. Rispetto al valore iniziale, alla fine del secondo anno il titolo registra una variazione netta pari a:</p>`,
      options: [
        { label: "A", text: String.raw`$+10\%$` },
        { label: "B", text: String.raw`$-10\%$` },
        { label: "C", text: String.raw`$-20\%$` },
        { label: "D", text: String.raw`$+20\%$` },
        { label: "E", text: String.raw`$-30\%$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Usiamo i fattori moltiplicativi (oppure poniamo valore iniziale $V_0 = 100$):</p>
<ol>
  <li>Dopo $-50\%$: fattore $1 - 0{,}50 = 0{,}50$ (da $100$ si scende a $50$).</li>
  <li>Dopo $+60\%$: fattore $1 + 0{,}60 = 1{,}60$ (da $50$ si sale a $50 \cdot 1{,}60 = 80$).</li>
  <li>Prodotto complessivo: $0{,}50 \cdot 1{,}60 = 0{,}80$, ossia una variazione netta di $0{,}80 - 1 = -0{,}20 =$ <strong>$-20\%$</strong> (opzione <strong>C</strong>).</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($+10\%$):</strong> somma ingenuamente $-50\% + 60\% = +10\%$, ignorando che il $+60\%$ si applica su una base dimezzata.</li>
    <li><strong>B ($-10\%$):</strong> errore tipico di segno o confusione sulla base di calcolo.</li>
    <li><strong>D ($+20\%$):</strong> sbaglia il segno del risultato finale ($80$ vs $100$ è $-20\%$, non $+20\%$).</li>
    <li><strong>E ($-30\%$):</strong> calcola $-50\% \cdot 0{,}60 = -30\%$ anziché applicare il fattore $+60\%$ al valore residuo.</li>
  </ul>
</div>
`
    }
  ]
};
