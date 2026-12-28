window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-03"] = {
  id: "m3-03",
  sections: {
    intro: String.raw`
<p>I quesiti di <strong>interpretazione di tabelle e dati</strong> verificano la capacità di estrarre rapidamente informazioni affidabili da tabelle a doppia entrata, elenchi strutturati e grafici comparativi, valutando se le affermazioni proposte siano supportate dai numeri oppure contengano errori sottili di lettura.</p>
<p>Nel TOLC-I quasi mai vince chi esegue la divisione fino alla quarta cifra decimale: vince chi controlla per prima cosa <strong>l'intestazione, l'unità di misura e la base di calcolo</strong> (totali di riga vs totali di colonna!), usa stime rapide per scartare subito i distrattori assurdi e non confonde <em>punti percentuali</em> con <em>variazioni percentuali</em>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Leggere correttamente <strong>tabelle a doppia entrata</strong>, distinguendo frequenze congiunte, <strong>totali marginali di riga</strong> e <strong>totali marginali di colonna</strong>.</li>
  <li>Ricostruire <strong>celle mancanti</strong> sfruttando l'invarianza delle somme marginali e del totale generale $N$.</li>
  <li>Evitare lo scambio tra <strong>valori assoluti e quote percentuali</strong> (e capire perché una quota maggiore su un gruppo più piccolo può valere meno di una quota minore su un gruppo più grande!).</li>
  <li>Distinguere con precisione <strong>variazione percentuale relativa</strong> ($\frac{V_1 - V_0}{V_0}\cdot 100\%$) e <strong>differenza in punti percentuali</strong> ($p_1 - p_0$).</li>
  <li>Verificare la correttezza di affermazioni comparate su tabelle e grafici usando <strong>stime veloci</strong> e il controllo della base condizionata.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Si applicano il calcolo con percentuali, fattori moltiplicativi e rapporti di proporzionalità sviluppati in <a href="#lesson/m3-02">3.2 — Ragionamento numerico e modellizzazione logica</a>.</p>
`,
    theory: String.raw`
<h3>1. Anatomia di una tabella a doppia entrata</h3>
<p>Una <strong>tabella a doppia entrata</strong> (o tabella di contingenza) incrocia due variabili qualitative o quantitative: le righe rappresentano le modalità della prima variabile ($R_1, \dots, R_r$) e le colonne quelle della seconda ($C_1, \dots, C_c$).</p>
<ul>
  <li>Ogni <strong>cella interna</strong> $n_{ij}$ conta gli elementi che possiedono <em>contemporaneamente</em> la caratteristica di riga $i$ e di colonna $j$.</li>
  <li>I <strong>totali marginali di riga</strong> ($R_i = \sum_j n_{ij}$) e i <strong>totali marginali di colonna</strong> ($C_j = \sum_i n_{ij}$) raccolgono le distribuzioni complessive delle singole variabili.</li>
  <li><strong>Invariante fondamentale:</strong> la somma di tutti i totali di riga è <em>sempre uguale</em> alla somma di tutti i totali di colonna, ed entrambe coincidono con il <strong>totale generale $N$</strong>.</li>
</ul>

<h3>2. Ricostruzione di dati mancanti</h3>
<p>Molti problemi TOLC-I oscurano alcune celle della tabella lasciando leggibili solo alcune righe, colonne o percentuali. Il metodo ottimale è identico a un Sudoku numerico: cerca una riga o colonna con <strong>una sola cella mancante</strong>, calcolala come differenza dal relativo totale marginale, e propaga immediatamente il valore trovato nella direzione ortogonale (colonna $\leftrightarrow$ riga). Se una cella è nota come percentuale (es. «il $30\%$ degli studenti iscritti a Fisica»), verifica subito a <em>quale</em> totale si riferisce la percentuale: al totale generale $N$, al totale di riga $R_i$ oppure al totale di colonna $C_j$!</p>

<h3>3. Valori assoluti vs quote percentuali (e il paradosso della base diversa)</h3>
<p>Una delle trappole più raffinate nei quesiti di dati è confrontare direttamente percentuali calcolate su <strong>totali di partenza diversi</strong>:</p>
<ul>
  <li>Se la sede $A$ ha il $40\%$ di promossi su $200$ candidati ($80$ promossi) e la sede $B$ ha il $20\%$ di promossi su $600$ candidati ($120$ promossi), è <strong>vero</strong> che $A$ ha una quota percentuale doppia rispetto a $B$, ma è <strong>falso</strong> che $A$ abbia promosso più candidati in valore assoluto!</li>
  <li>Per lo stesso motivo, la <strong>percentuale media complessiva</strong> di $A \cup B$ <em>non</em> è mai la media aritmetica $\frac{40\% + 20\%}{2} = 30\%$ (salvo che $A$ e $B$ abbiano la stessa dimensione!): bisogna sommare i valori assoluti: $\frac{80 + 120}{200 + 600} = \frac{200}{800} = 25\%$!</li>
</ul>

<h3>4. Variazione percentuale vs punti percentuali</h3>
<p>Immagina che il tasso di abbandono di un corso passi dal $10\%$ al $15\%$. Esistono due modi completamente diversi (entrambi corretti, ma non intercambiabili!) di descrivere questo cambiamento:</p>
<ul>
  <li><strong>Differenza in punti percentuali (pp):</strong> è la semplice sottrazione $15 - 10 =$ <strong>$+5\text{ punti percentuali}$</strong>.</li>
  <li><strong>Variazione percentuale (relativa):</strong> confronta l'incremento col valore di partenza: $\dfrac{15 - 10}{10} \cdot 100\% =$ <strong>$+50\%$</strong>!</li>
</ul>
<p>Nel TOLC-I i distrattori confondono sistematicamente $+5\%$ con $+5\text{ punti percentuali}$: presta sempre massima attenzione alla formulazione esatta del quesito.</p>

<h3>5. Lettura critica di grafici e verifica di affermazioni con stime veloci</h3>
<p>Davanti a una tabella grande o a un grafico comparativo (barre, linee, torte), prima ancora di fare calcoli esegui un <strong>controllo preliminare di 5 secondi</strong>: (1) unità di misura (migliaia, milioni, euro, percentuali?); (2) periodo temporale coperto; (3) presenza di <em>assi troncati</em> (asse $y$ che parte da $80$ invece che da $0$ può far apparire un incremento modesto come enorme!). Infine, usa le <strong>stime per eccesso/difetto</strong> e i confronti incrociati ($a/b \gt c/d \iff a\cdot d \gt b\cdot c$) per stabilire in pochi secondi quale frazione è maggiore senza eseguire divisioni decimali lunghe.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Tabella a doppia entrata e distribuzioni marginali</div>
  <p>Una <strong>tabella a doppia entrata</strong> di dimensioni $r \times c$ raccoglie le frequenze congiunte $n_{ij}$ di due caratteri $X$ e $Y$. Le somme di riga $R_i = \sum_{j=1}^c n_{ij}$ e le somme di colonna $C_j = \sum_{i=1}^r n_{ij}$ si dicono <strong>frequenze marginali</strong>, e vale $\sum_{i=1}^r R_i = \sum_{j=1}^c C_j = N$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Percentuale di riga, di colonna e sul totale</div>
  <p>Per la stessa cella $n_{ij}$ esistono tre diverse percentuali, che non vanno mai confuse:</p>
  <ul>
    <li><strong>Percentuale sul totale generale:</strong> $\dfrac{n_{ij}}{N} \cdot 100\%$ («quota di tutti i soggetti che hanno $R_i$ e $C_j$»).</li>
    <li><strong>Percentuale condizionata di riga:</strong> $\dfrac{n_{ij}}{R_i} \cdot 100\%$ («quota di $C_j$ <em>tra</em> gli $R_i$»).</li>
    <li><strong>Percentuale condizionata di colonna:</strong> $\dfrac{n_{ij}}{C_j} \cdot 100\%$ («quota di $R_i$ <em>tra</em> i $C_j$»).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Punti percentuali vs variazione percentuale relativa</div>
  <p>Se un indicatore espresso in percentuale passa da $p_0\%$ a $p_1\%$ (con $p_0 \gt 0$):</p>
  <ul>
    <li>La <strong>variazione in punti percentuali</strong> è $\Delta_{\text{pp}} = p_1 - p_0$.</li>
    <li>La <strong>variazione percentuale relativa</strong> è $\Delta\% = \dfrac{p_1 - p_0}{p_0} \cdot 100\%$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Strumenti di calcolo rapido per tabelle e dati</div>
  <ul>
    <li><strong>Identità di chiusura della tabella:</strong> $\displaystyle\sum_{i=1}^{r} R_i = \sum_{j=1}^{c} C_j = N$.</li>
    <li><strong>Confronto veloce tra due rapporti (senza dividere!):</strong> per $b, d \gt 0$,
    $$\frac{a}{b} \gt \frac{c}{d} \iff a \cdot d \gt b \cdot c.$$</li>
    <li><strong>Variazione percentuale tra due valori $V_0$ e $V_1$:</strong>
    $$\Delta\% = \frac{V_1 - V_0}{V_0} \cdot 100\% = \left(\frac{V_1}{V_0} - 1\right)\cdot 100\%.$$</li>
    <li><strong>Media ponderata di percentuali su gruppi di dimensione $N_1, N_2$:</strong>
    $$p_{\text{tot}} = \frac{N_1 p_1 + N_2 p_2}{N_1 + N_2}.$$</li>
    <li><strong>Regola del 10% e dell'1% (stime mentali rapide):</strong> sposta la virgola di un posto per il $10\%$, di due posti per l'$1\%$; combina $10\%$, $5\%$ (metà del $10\%$) e $1\%$ per stimare qualsiasi percentuale in $3$ secondi.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Domanda tipica nel testo</th>
        <th>Denominatore corretto</th>
        <th>Errore da evitare</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>«Quale percentuale di <em>tutti gli intervistati</em> è donna e fumatrice?»</td>
        <td>Totale generale $N$</td>
        <td>Dividere per il solo totale delle donne</td>
      </tr>
      <tr>
        <td>«Quale percentuale <em>delle donne</em> è fumatrice?»</td>
        <td>Marginale delle donne ($R_{\text{donne}}$)</td>
        <td>Dividere per $N$ o per il totale fumatori</td>
      </tr>
      <tr>
        <td>«Quale percentuale <em>dei fumatori</em> è donna?»</td>
        <td>Marginale dei fumatori ($C_{\text{fum.}}$)</td>
        <td>Scambiare «tra i fumatori» con «tra le donne»</td>
      </tr>
      <tr>
        <td>«Di quanto è <em>aumentato in termini relativi</em> un tasso dal $20\%$ al $25\%$?»</td>
        <td>Valore iniziale ($20\%$): $+25\%$</td>
        <td>Rispondere $+5\%$ anziché $+5\text{ pp}$ o $+25\%$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché la percentuale aggregata non è la media aritmetica delle percentuali</div>
  <p>Siano due reparti di dimensioni $N_1$ e $N_2$ con $k_1$ e $k_2$ successi. Le rispettive quote sono $p_1 = \dfrac{k_1}{N_1}$ e $p_2 = \dfrac{k_2}{N_2}$. La quota complessiva corretta è:</p>
  $$p_{\text{tot}} = \frac{k_1 + k_2}{N_1 + N_2} = \frac{N_1 p_1 + N_2 p_2}{N_1 + N_2}.$$
  <p>Essa coincide con la media aritmetica $\dfrac{p_1 + p_2}{2}$ se e solo se:</p>
  $$\frac{N_1 p_1 + N_2 p_2}{N_1 + N_2} = \frac{p_1 + p_2}{2} \iff (N_1 - N_2)(p_1 - p_2) = 0,$$
  <p>ossia <em>esclusivamente</em> quando i due gruppi hanno la stessa dimensione ($N_1 = N_2$) oppure già la stessa percentuale ($p_1 = p_2$). In tutti gli altri casi il risultato reale pende verso il gruppo più numeroso! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Invarianza della somma marginale in una tabella a doppia entrata</div>
  <p>Ogni singola unità statistica del campione di numerosità $N$ appartiene esattamente a una riga $i$ e esattamente a una colonna $j$. Contando le unità prima per riga e poi per colonna si ottiene la stessa cardinalità totale:</p>
  $$\sum_{i=1}^r R_i = \sum_{i=1}^r \left(\sum_{j=1}^c n_{ij}\right) = \sum_{j=1}^c \left(\sum_{i=1}^r n_{ij}\right) = \sum_{j=1}^c C_j = N.$$
  <p>Di conseguenza, conoscendo tutti i marginali tranne uno (o tutte le celle di una riga/colonna tranne una), l'incognita è sempre determinata in modo unico per semplice sottrazione. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Ricostruire una tabella a doppia entrata incompleta</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> $120$ studenti scelgono esattamente uno tra due corsi (Inglese o Spagnolo). Si sa che ci sono $70$ ragazze in totale, $45$ studenti in totale scelgono Spagnolo e $20$ ragazzi scelgono Inglese. Quante ragazze scelgono Spagnolo?</p>
    <ol class="step-list">
      <li>Ricostruiamo il totale dei ragazzi usando il totale generale: $120 - 70 = 50$ ragazzi.</li>
      <li>Conoscendo il totale ragazzi ($50$) e quanti scelgono Inglese ($20$), troviamo i ragazzi che scelgono Spagnolo: $50 - 20 = 30$.</li>
      <li>Conoscendo il totale di Spagnolo ($45$) e i ragazzi in Spagnolo ($30$), troviamo le ragazze in Spagnolo: $45 - 30 =$ <strong>$15$ ragazze</strong>.</li>
      <li><em>Verifica finale:</em> ragazze in Inglese $= 70 - 15 = 55$; totale Inglese $= 55 + 20 = 75$; e $75 + 45 = 120$. Tutto torna!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Punti percentuali vs variazione percentuale relativa</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> La quota di ordini consegnati in ritardo da un corriere è scesa dal $16\%$ nel $2024$ al $12\%$ nel $2025$. Un comunicato stampa dichiara: <em>«Il tasso di ritardi è diminuito del $4\%$»</em>. L'affermazione è corretta oppure imprecisa? Calcola sia la variazione in punti percentuali sia la variazione percentuale relativa.</p>
    <ol class="step-list">
      <li><strong>Differenza in punti percentuali:</strong> $12 - 16 =$ <strong>$-4\text{ punti percentuali}$</strong>.</li>
      <li><strong>Variazione percentuale relativa:</strong> $\dfrac{12 - 16}{16} \cdot 100\% = \dfrac{-4}{16} \cdot 100\% =$ <strong>$-25\%$</strong>!</li>
      <li>Conclusione: il comunicato stampa è <strong>impreciso/fuorviante</strong> perché confonde $4$ punti percentuali con il $4\%$: in termini relativi, passare dal $16\%$ al $12\%$ è una riduzione di <em>un quarto</em> ($-25\%$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto rapido tra rapporti incrociati in stile TOLC-I</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Tre stabilimenti producono lampadine con i seguenti difetti: Stabilimento $X$: $18$ difettose su $240$; Stabilimento $Y$: $23$ difettose su $300$; Stabilimento $Z$: $14$ difettose su $200$. Quale stabilimento ha il tasso di difettosità più <strong>basso</strong> e quale il più <strong>alto</strong>?</p>
    <ol class="step-list">
      <li>Scriviamo le frazioni e semplifichiamo mentalmente:
        <ul>
          <li>$X$: $\dfrac{18}{240} = \dfrac{3}{40} = 7{,}5\%$.</li>
          <li>$Z$: $\dfrac{14}{200} = \dfrac{7}{100} = 7{,}0\%$.</li>
          <li>$Y$: confrontiamo $\dfrac{23}{300}$ con $\dfrac{3}{40}$ usando il <strong>prodotto incrociato</strong>: $23 \cdot 40 = 920$ vs $3 \cdot 300 = 900$. Poiché $920 \gt 900$, vale $\dfrac{23}{300} \gt \dfrac{3}{40}$! (Infatti $\frac{23}{300} \approx 7{,}67\%$.)</li>
        </ul>
      </li>
      <li>Classifica ordinata della difettosità: $Z\;(7{,}0\%) \lt X\;(7{,}5\%) \lt Y\;(\approx 7{,}67\%)$.</li>
      <li>Tasso più basso: <strong>$Z$</strong>; tasso più alto: <strong>$Y$</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 225" width="740" height="225" role="img" aria-label="Schema strutturale di una tabella a doppia entrata con totali marginali di riga e colonna">
    <!-- Table Headers -->
    <g font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle">
      <rect x="44" y="24" width="128" height="40" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="108" y="49" fill="#9aa4b2">Genere \ Corso</text>

      <rect x="172" y="24" width="128" height="40" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="236" y="49" fill="#58a6ff">Inglese</text>

      <rect x="300" y="24" width="128" height="40" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="364" y="49" fill="#39c5cf">Spagnolo</text>

      <rect x="428" y="24" width="136" height="40" fill="rgba(227, 179, 65, 0.14)" stroke="#e3b341" stroke-width="1.8"></rect>
      <text x="496" y="49" fill="#e3b341">Totale riga (Rᵢ)</text>
    </g>

    <!-- Row 1: Ragazze -->
    <g font-family="ui-monospace, monospace" font-size="14" text-anchor="middle">
      <rect x="44" y="64" width="128" height="48" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="108" y="93" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3">Ragazze</text>

      <rect x="172" y="64" width="128" height="48" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="236" y="93" fill="#e6edf3">55</text>

      <rect x="300" y="64" width="128" height="48" fill="rgba(63, 185, 80, 0.16)" stroke="#3fb950" stroke-width="2"></rect>
      <text x="364" y="93" font-weight="700" fill="#3fb950">15 (?)</text>

      <rect x="428" y="64" width="136" height="48" fill="rgba(227, 179, 65, 0.09)" stroke="#e3b341" stroke-width="1.5"></rect>
      <text x="496" y="93" font-weight="700" fill="#e3b341">70</text>
    </g>

    <!-- Row 2: Ragazzi -->
    <g font-family="ui-monospace, monospace" font-size="14" text-anchor="middle">
      <rect x="44" y="112" width="128" height="48" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="108" y="141" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3">Ragazzi</text>

      <rect x="172" y="112" width="128" height="48" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="236" y="93" fill="none"></text>
      <text x="236" y="141" fill="#e6edf3">20</text>

      <rect x="300" y="112" width="128" height="48" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="364" y="141" fill="#e6edf3">30</text>

      <rect x="428" y="112" width="136" height="48" fill="rgba(227, 179, 65, 0.09)" stroke="#e3b341" stroke-width="1.5"></rect>
      <text x="496" y="141" font-weight="700" fill="#e3b341">50</text>
    </g>

    <!-- Totals Row -->
    <g font-family="ui-monospace, monospace" font-size="14" text-anchor="middle">
      <rect x="44" y="160" width="128" height="44" fill="rgba(210, 168, 255, 0.14)" stroke="#d2a8ff" stroke-width="1.8"></rect>
      <text x="108" y="187" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff">Tot. col. (Cⱼ)</text>

      <rect x="172" y="160" width="128" height="44" fill="rgba(210, 168, 255, 0.09)" stroke="#d2a8ff" stroke-width="1.5"></rect>
      <text x="236" y="187" font-weight="700" fill="#d2a8ff">75</text>

      <rect x="300" y="160" width="128" height="44" fill="rgba(210, 168, 255, 0.09)" stroke="#d2a8ff" stroke-width="1.5"></rect>
      <text x="364" y="187" font-weight="700" fill="#d2a8ff">45</text>

      <rect x="428" y="160" width="136" height="44" fill="rgba(88, 166, 255, 0.22)" stroke="#58a6ff" stroke-width="2"></rect>
      <text x="496" y="187" font-weight="700" fill="#e6edf3">N = 120</text>
    </g>

    <!-- Right annotation box -->
    <rect x="582" y="24" width="142" height="180" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
    <text x="653" y="48" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Invariante chiave</text>
    <line x1="594" y1="58" x2="712" y2="58" stroke="#30363d" stroke-width="1"></line>
    <text x="653" y="82" font-family="ui-monospace, monospace" font-size="11.5" fill="#e3b341" text-anchor="middle">70 + 50 = 120</text>
    <text x="653" y="102" font-family="ui-monospace, monospace" font-size="11.5" fill="#d2a8ff" text-anchor="middle">75 + 45 = 120</text>
    <line x1="594" y1="118" x2="712" y2="118" stroke="#30363d" stroke-width="1"></line>
    <text x="653" y="140" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Ragazze in Spagnolo:</text>
    <text x="653" y="158" font-family="ui-monospace, monospace" font-size="11" fill="#3fb950" text-anchor="middle">45 − (50−20) = 15</text>
    <text x="653" y="184" font-family="system-ui, sans-serif" font-size="10" fill="#58a6ff" text-anchor="middle">Propaga sempre dove</text>
    <text x="653" y="196" font-family="system-ui, sans-serif" font-size="10" fill="#58a6ff" text-anchor="middle">manca 1 sola cella!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Tabella a doppia entrata completa per l'Esempio 1: la somma dei marginali di riga ($70+50$) e di colonna ($75+45$) coincide sempre con $N = 120$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 225" width="740" height="225" role="img" aria-label="Grafico a barre affiancate che confronta valori assoluti e quote percentuali per due sedi di dimensione diversa">
    <!-- Left panel: Absolute values -->
    <rect x="20" y="16" width="336" height="192" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="188" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Promossi in VALORE ASSOLUTO</text>
    <line x1="60" y1="170" x2="320" y2="170" stroke="#c9d1d9" stroke-width="1.5"></line>
    <!-- Sede A: 80 -->
    <rect x="104" y="106" width="60" height="64" rx="3" fill="rgba(88, 166, 255, 0.28)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="134" y="98" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">80</text>
    <text x="134" y="187" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Sede A (su 200)</text>
    <!-- Sede B: 120 -->
    <rect x="216" y="74" width="60" height="96" rx="3" fill="rgba(63, 185, 80, 0.28)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="246" y="66" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">120</text>
    <text x="246" y="187" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Sede B (su 600)</text>
    <text x="188" y="201" font-family="system-ui, sans-serif" font-size="10.5" fill="#3fb950" text-anchor="middle">Qui vince B (120 &gt; 80)</text>

    <!-- Right panel: Percentage shares -->
    <rect x="384" y="16" width="336" height="192" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="552" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Promossi in QUOTA PERCENTUALE</text>
    <line x1="424" y1="170" x2="684" y2="170" stroke="#c9d1d9" stroke-width="1.5"></line>
    <!-- Sede A: 40% -->
    <rect x="468" y="74" width="60" height="96" rx="3" fill="rgba(88, 166, 255, 0.28)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="498" y="66" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">40%</text>
    <text x="498" y="187" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Sede A</text>
    <!-- Sede B: 20% -->
    <rect x="580" y="122" width="60" height="48" rx="3" fill="rgba(63, 185, 80, 0.28)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="610" y="114" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">20%</text>
    <text x="610" y="187" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Sede B</text>
    <text x="552" y="201" font-family="system-ui, sans-serif" font-size="10.5" fill="#58a6ff" text-anchor="middle">Qui vince A (40% &gt; 20%) — totale A+B = 25%!</text>
  </svg>
  <div class="visual-caption">Figura 2 — Attenzione alla base diversa: la Sede A ha il doppio della percentuale di promossi della Sede B ($40\%$ vs $20\%$), ma un terzo in meno di promossi assoluti ($80$ vs $120$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere «percentuale di riga» con «percentuale di colonna»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> rispondere a «che percentuale delle <em>donne</em> fa sport?» dividendo «donne sportive» per il totale degli <em>sportivi</em>.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il totale degli sportivi risponde a «che percentuale degli <em>sportivi</em> è donna?», che è una probabilità/frequenza condizionata completamente diversa!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> individua il sostantivo che segue le parole «del», «tra i», «rispetto a»: quello è sempre il <strong>denominatore</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dedurre un valore assoluto maggiore solo da una percentuale maggiore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il $45\%$ dei laureati in Fisica sono donne e solo il $30\%$ di quelli in Ingegneria sono donne, quindi ci sono più laureate donne in Fisica».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> senza conoscere il numero totale di laureati nelle due facoltà non puoi mai confrontare i valori assoluti!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre se conosci le dimensioni di base $N_1, N_2$ prima di tradurre un confronto in percentuale in un confronto assoluto.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare punti percentuali con variazione percentuale relativa</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il tasso di interesse è salito dal $2\%$ al $4\%$, quindi è aumentato del $2\%$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> passare da $2\%$ a $4\%$ è un aumento di <strong>$2$ punti percentuali</strong>, ma in termini relativi il tasso è raddoppiato (<strong>$+100\%$</strong>)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> rileggi con cura: «punti percentuali» = $p_1 - p_0$; «variazione percentuale» = $\frac{p_1 - p_0}{p_0}\cdot 100\%$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare unità di misura o assi verticali non partenti da zero</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> vedere in un grafico una barra alta il doppio di un'altra e concludere «il valore è raddoppiato», senza notare che l'asse $y$ parte da $90$ (es. $95$ vs $100$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un asse troncato esagera visivamente piccole differenze percentuali (qui solo $+5{,}3\%$, non $+100\%$!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> leggi sempre lo zero e l'unità di misura (es. «in migliaia») sugli assi prima di valutare una sola affermazione.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Tabelle a doppia entrata:</strong> la somma dei totali di riga è sempre uguale alla somma dei totali di colonna ($= N$).</li>
    <li><strong>Celle mancanti:</strong> propaga le differenze partendo sempre da una riga o colonna con una sola incognita.</li>
    <li><strong>Denominatore corretto:</strong> la parola dopo «tra i / delle / sul totale di» fissa la base della percentuale (riga vs colonna vs $N$).</li>
    <li><strong>Quote vs valori assoluti:</strong> non confrontare percentuali su basi diverse come se fossero numeri assoluti; per aggregarle calcola sempre la media ponderata.</li>
    <li><strong>Punti percentuali vs variazione %:</strong> da $p_0\%$ a $p_1\%$ sono $(p_1 - p_0)$ punti percentuali, ma $\frac{p_1 - p_0}{p_0}\cdot 100\%$ di variazione relativa.</li>
    <li><strong>Confronti rapidi:</strong> usa il prodotto incrociato ($a/b \gt c/d \iff ad \gt bc$) e controlla sempre assi troncati e unità di misura.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Completa la seguente tabella relativa a $200$ partecipanti a un convegno (ogni cella vuota va determinata) e calcola la percentuale di <strong>docenti provenienti dall'estero</strong> sul totale generale:</p>
<div class="table-wrap"><table class="data-table"><thead><tr><th>Profilo \ Provenienza</th><th class="center">Italia</th><th class="center">Estero</th><th class="center">Totale</th></tr></thead><tbody><tr><td>Studenti</td><td class="center">$95$</td><td class="center">?</td><td class="center">$130$</td></tr><tr><td>Docenti</td><td class="center">?</td><td class="center">?</td><td class="center">?</td></tr><tr><td>Totale</td><td class="center">$140$</td><td class="center">?</td><td class="center">$200$</td></tr></tbody></table></div>`,
      answer: String.raw`Studenti Estero $= 35$; Totale Estero $= 60$; Totale Docenti $= 70$; Docenti Italia $= 45$; Docenti Estero $= 25$. Quota sul totale: $12{,}5\%$.`,
      solution: String.raw`
<ol>
  <li>Riga Studenti: Estero $= 130 - 95 = \mathbf{35}$.</li>
  <li>Riga Totale: Estero $= 200 - 140 = \mathbf{60}$.</li>
  <li>Colonna Totale: Docenti $= 200 - 130 = \mathbf{70}$.</li>
  <li>Colonna Italia: Docenti $= 140 - 95 = \mathbf{45}$.</li>
  <li>Colonna Estero (o riga Docenti): Docenti Estero $= 60 - 35 = \mathbf{25}$ (verifica: $45 + 25 = 70$!).</li>
  <li>Percentuale di docenti dall'estero sul totale generale ($200$): $\dfrac{25}{200} \cdot 100\% =$ <strong>$12{,}5\%$</strong>.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>La percentuale di veicoli elettrici immatricolati in una regione è passata dal $5\%$ all'$8\%$ in due anni. Calcola: (a) l'aumento in <strong>punti percentuali</strong>; (b) la <strong>variazione percentuale relativa</strong>.</p>`,
      answer: String.raw`(a) $+3$ punti percentuali; (b) $+60\%$.`,
      solution: String.raw`
<ol>
  <li>(a) Differenza semplice: $8 - 5 =$ <strong>$+3$ punti percentuali</strong>.</li>
  <li>(b) Incremento relativo sul valore iniziale ($5\%$): $\dfrac{8 - 5}{5} \cdot 100\% = \dfrac{3}{5} \cdot 100\% =$ <strong>$+60\%$</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due classi sostengono lo stesso test: in 5ª A ($20$ studenti) supera il test il $75\%$; in 5ª B ($30$ studenti) supera il test il $50\%$. Qual è la percentuale complessiva di studenti promossi considerando le due classi insieme?</p>`,
      answer: String.raw`$60\%$.`,
      solution: String.raw`
<p>Non possiamo fare la media semplice $\frac{75+50}{2} = 62{,}5\%$ perché le classi hanno dimensioni diverse ($20 \neq 30$)! Calcoliamo i valori assoluti:</p>
<ol>
  <li>Promossi 5ª A: $75\%$ di $20 = \dfrac{3}{4} \cdot 20 = 15$ studenti.</li>
  <li>Promossi 5ª B: $50\%$ di $30 = 15$ studenti.</li>
  <li>Totale promossi: $15 + 15 = 30$ su $20 + 30 = 50$ studenti.</li>
  <li>Percentuale aggregata: $\dfrac{30}{50} \cdot 100\% =$ <strong>$60\%$</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Usando la tabella completa dell'Esercizio 1 (Studenti: $95$ Italia, $35$ Estero, tot $130$; Docenti: $45$ Italia, $25$ Estero, tot $70$; Totale: $140$ Italia, $60$ Estero, tot $200$), rispondi a due domande distinte: (a) quale percentuale <strong>degli studenti</strong> proviene dall'estero? (b) quale percentuale <strong>dei partecipanti provenienti dall'estero</strong> è costituita da studenti?</p>`,
      answer: String.raw`(a) $\approx 26{,}9\%$; (b) $\approx 58{,}3\%$.`,
      solution: String.raw`
<p>La cella al numeratore è la stessa ($35$ studenti dall'estero), ma cambia completamente il <strong>denominatore</strong>:</p>
<ol>
  <li>(a) «degli studenti» $\implies$ denominatore $= 130$: $\dfrac{35}{130} = \dfrac{7}{26} \approx \mathbf{26{,}9\%}$.</li>
  <li>(b) «dei partecipanti provenienti dall'estero» $\implies$ denominatore $= 60$: $\dfrac{35}{60} = \dfrac{7}{12} \approx \mathbf{58{,}3\%}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>La tabella seguente mostra il numero di libri prestati (in <strong>migliaia</strong>) in tre biblioteche comunali nel $2023$ e nel $2024$:</p>
<div class="table-wrap"><table class="data-table"><thead><tr><th>Biblioteca</th><th class="center">2023</th><th class="center">2024</th></tr></thead><tbody><tr><td>Nord</td><td class="center">$40$</td><td class="center">$50$</td></tr><tr><td>Centro</td><td class="center">$100$</td><td class="center">$115$</td></tr><tr><td>Sud</td><td class="center">$50$</td><td class="center">$45$</td></tr></tbody></table></div>
<p>Quale delle seguenti affermazioni è <strong>certamente vera</strong>?</p>`,
      options: [
        { label: "A", text: "La biblioteca Centro ha registrato il maggior aumento percentuale di prestiti." },
        { label: "B", text: String.raw`Il totale complessivo dei prestiti è diminuito dal $2023$ al $2024$.` },
        { label: "C", text: String.raw`La biblioteca Nord ha registrato sia un aumento di $10\,000$ prestiti sia il maggior incremento percentuale ($+25\%$).` },
        { label: "D", text: String.raw`La biblioteca Sud ha subito un calo del $20\%$.` },
        { label: "E", text: String.raw`Nel $2024$ la biblioteca Centro ha prestato più del $60\%$ del totale dei libri.` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Verifichiamo rapidamente ogni voce (ricordando l'unità: <em>migliaia</em>):</p>
<ul>
  <li><strong>Nord:</strong> $40 \to 50$ ($+10$ mila $= +10\,000$ prestiti; $\frac{+10}{40} =$ <strong>$+25\%$</strong>).</li>
  <li><strong>Centro:</strong> $100 \to 115$ ($+15$ mila; $\frac{+15}{100} = +15\%$).</li>
  <li><strong>Sud:</strong> $50 \to 45$ ($-5$ mila; $\frac{-5}{50} = -10\%$).</li>
  <li><strong>Totali:</strong> $2023 = 40+100+50 = 190$ mila; $2024 = 50+115+45 = 210$ mila ($+20$ mila).</li>
</ul>
<p>Dunque l'affermazione vera è esattamente la <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> confonde il maggior aumento <em>assoluto</em> ($+15$ mila del Centro) con il maggior aumento <em>percentuale</em> ($+25\%$ di Nord &gt; $+15\%$ di Centro).</li>
    <li><strong>B:</strong> falso ($210$ mila &gt; $190$ mila).</li>
    <li><strong>D:</strong> il calo di Sud è $-5/50 = -10\%$, non $-20\%$.</li>
    <li><strong>E:</strong> nel $2024$ la quota del Centro è $115 / 210 \approx 54{,}8\%$, inferiore al $60\%$ ($60\%$ di $210$ è $126$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un'indagine riporta che nel Comune $A$ il $35\%$ degli abitanti ha meno di $30$ anni, mentre nel Comune $B$ tale quota è del $50\%$. Quale delle seguenti affermazioni può essere dedotta con <strong>assoluta certezza</strong>?</p>`,
      options: [
        { label: "A", text: "Il Comune $B$ ha un numero maggiore di abitanti sotto i $30$ anni rispetto al Comune $A$." },
        { label: "B", text: String.raw`Nel Comune $A$ il $65\%$ degli abitanti ha $30$ anni o più.` },
        { label: "C", text: String.raw`Unendo i due comuni, il $42{,}5\%$ della popolazione ha meno di $30$ anni.` },
        { label: "D", text: "Il Comune $B$ è più popoloso del Comune $A$." },
        { label: "E", text: "Nel Comune $A$ gli over $30$ sono più del doppio degli under $30$." }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Le classi «meno di $30$ anni» e «$30$ anni o più» sono <strong>complementari ed esaustive</strong> sull'intero Comune $A$. Quindi se il $35\%$ ha meno di $30$ anni, il restante $100\% - 35\% = \mathbf{65\%}$ ha $30$ anni o più (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A e D:</strong> mancano completamente i dati sulle popolazioni totali dei due comuni ($N_A$ e $N_B$); impossibile dedurre numeri assoluti o dimensioni.</li>
    <li><strong>C:</strong> calcola la media aritmetica semplice $\frac{35+50}{2} = 42{,}5\%$, valida solo se $N_A = N_B$ (non dichiarato!).</li>
    <li><strong>E:</strong> verifica aritmetica! $65\%$ è <em>meno</em> del doppio di $35\%$ ($2 \cdot 35\% = 70\%$).</li>
  </ul>
</div>
`
    }
  ]
};
