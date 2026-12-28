window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-02"] = {
  id: "m3-02",
  sections: {
    intro: String.raw`
<p>La media aritmetica da sola non basta per descrivere la posizione centrale di un insieme di dati: in presenza di valori estremi (outlier) o di forti asimmetrie può risultare fortemente distorta, e inoltre <em>non esiste</em> per caratteri qualitativi. Per completare la cassetta degli attrezzi degli <strong>indici di posizione</strong>, questa lezione di integrazione TOLC-I introduce la <strong>moda</strong>, la <strong>mediana</strong>, i <strong>quartili</strong> e il <strong>box-plot</strong>.</p>
<p>Nel TOLC-I sono molto frequenti quesiti che chiedono di confrontare media e mediana dopo la modifica di un dato estremo, trovare la mediana leggendo le frequenze cumulate, oppure interpretare correttamente le percentuali racchiuse nei baffi e nella scatola di un box-plot.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Individuare la <strong>moda</strong> in distribuzioni unimodali, bimodali e multimodali (anche per caratteri qualitativi).</li>
  <li>Calcolare la <strong>mediana</strong> per $N$ dispari, per $N$ pari e a partire da una tabella di frequenze cumulate.</li>
  <li>Determinare i <strong>quartili</strong> ($Q_1, Q_2, Q_3$), lo <strong>scarto interquartile</strong> ($\text{IQR} = Q_3 - Q_1$) e leggere un <strong>box-plot</strong>.</li>
  <li>Confrontare posizione relativa di media, mediana e moda in distribuzioni simmetriche e asimmetriche, spiegando la <strong>robustezza</strong> della mediana rispetto agli outlier.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede le lezioni <a href="#lesson/m2-01">2.1 — Frequenze assolute, relative, percentuali e cumulate</a>, <a href="#lesson/m2-02">2.2 — Lettura e interpretazione di diagrammi di frequenza</a>, <a href="#lesson/m2-03">2.3 — Lettura e interpretazione di istogrammi</a> e <a href="#lesson/m3-01">3.1 — Media aritmetica semplice, ponderata e per classi</a>.</p>
`,
    theory: String.raw`
<h3>1. La moda ($Mo$)</h3>
<p>La <strong>moda</strong> è la modalità che si presenta con la <strong>massima frequenza</strong> (assoluta, relativa o percentuale). È l'unico indice di posizione utilizzabile anche per <strong>caratteri qualitativi sconnessi</strong> (es. il colore d'auto più venduto). Una distribuzione può avere:</p>
<ul>
  <li>una sola moda (<em>unimodale</em>),</li>
  <li>due mode a pari merito con la massima frequenza (<em>bimodale</em>),</li>
  <li>più mode (<em>multimodale</em>), oppure nessuna moda se tutte le modalità hanno esattamente la stessa frequenza (<em>uniforme</em>).</li>
</ul>
<p>Ricorda la lezione sugli istogrammi: quando i dati sono raggruppati in <em>classi</em> di ampiezza disuguale, si parla di <strong>classe modale</strong> e vince la classe con la <strong>massima densità</strong> $d_i = n_i / a_i$, non quella con $n_i$ maggiore!</p>

<h3>2. La mediana ($Me$)</h3>
<p>Dati $N$ valori di un carattere <em>almeno ordinabile</em> e disposti in <strong>ordine crescente</strong> $x_{(1)} \le x_{(2)} \le \dots \le x_{(N)}$, la <strong>mediana</strong> è il valore che occupa la posizione centrale, dividendo la distribuzione in due metà uguali: almeno il $50\%$ dei dati è $\le Me$ e almeno il $50\%$ è $\ge Me$.</p>
<ul>
  <li>Se $N$ è <strong>dispari</strong>, esiste un unico elemento centrale in posizione $\dfrac{N + 1}{2}$: $Me = x_{\left(\frac{N+1}{2}\right)}$.</li>
  <li>Se $N$ è <strong>pari</strong>, esistono due elementi centrali nelle posizioni $\dfrac{N}{2}$ e $\dfrac{N}{2} + 1$; per caratteri quantitativi la mediana è la loro <strong>media aritmetica</strong>: $Me = \dfrac{x_{(N/2)} + x_{(N/2 + 1)}}{2}$.</li>
</ul>
<p><strong>Come leggerla da una tabella di frequenze?</strong> Non scrivere mai tutti i dati in fila! Usa le <strong>frequenze cumulate assolute</strong> $N_i$ (o relative $F_i$): la mediana è la prima modalità in cui $F_i \ge 0{,}50$ (cioè $N_i \ge N/2$). Attenzione al caso limite in cui $N$ è pari e $N_i$ cade <em>esattamente</em> uguale a $N/2$: allora l'osservazione $N/2$ è l'ultima della modalità $x_i$, mentre la $(N/2 + 1)$-esima è la prima della modalità successiva $x_{i+1}$, quindi la mediana è $\dfrac{x_i + x_{i+1}}{2}$!</p>

<h3>3. Quartili, scarto interquartile e box-plot</h3>
<p>Estendendo l'idea della mediana (che taglia al $50\%$), i <strong>quartili</strong> dividono i dati ordinati in <strong>quattro parti uguali</strong> del $25\%$ ciascuna:</p>
<ul>
  <li><strong>$Q_1$ (primo quartile):</strong> lascia a sinistra il $25\%$ dei dati ($F \ge 0{,}25$).</li>
  <li><strong>$Q_2$ (secondo quartile):</strong> coincide sempre con la <strong>mediana</strong> ($50\%$).</li>
  <li><strong>$Q_3$ (terzo quartile):</strong> lascia a sinistra il $75\%$ dei dati ($F \ge 0{,}75$).</li>
</ul>
<p>La differenza $\text{IQR} = Q_3 - Q_1$ si chiama <strong>scarto interquartile</strong> e misura l'ampiezza della fascia che racchiude il <strong>$50\%$ centrale</strong> delle osservazioni. Il <strong>box-plot</strong> (diagramma a scatola e baffi) visualizza in un colpo solo la <em>sintesi a cinque numeri</em>: $x_{\min}, Q_1, Q_2, Q_3, x_{\max}$. La lunghezza della scatola non indica il numero di dati (che è sempre il $50\%$!), bensì la loro <em>dispersione</em>: una scatola corta indica dati molto concentrati attorno alla mediana.</p>

<h3>4. Robustezza e confronto tra media, mediana e moda</h3>
<p>La grande forza della mediana è la <strong>robustezza rispetto agli outlier</strong>: se nella lista $\{10, 12, 13, 15, 16\}$ sostituiamo $16$ con $1\,000\,000$, la media balza da $13{,}2$ a $200\,010$, mentre la mediana resta inchiodata a $13$! Proprio questa differenza rivela la forma della distribuzione:</p>
<ul>
  <li><strong>Distribuzione simmetrica unimodale:</strong> $\bar{x} = Me = Mo$.</li>
  <li><strong>Asimmetria a destra (coda positiva):</strong> la coda di valori alti tira la media verso destra $\Rightarrow Mo \lt Me \lt \bar{x}$.</li>
  <li><strong>Asimmetria a sinistra (coda negativa):</strong> la coda di valori bassi tira la media verso sinistra $\Rightarrow \bar{x} \lt Me \lt Mo$.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Moda ($Mo$)</div>
  <p>Si definisce <strong>moda</strong> la modalità (o le modalità, se a pari merito) caratterizzata dalla frequenza massima $n_i$ (o $f_i$). Per dati raggruppati in classi si definisce <strong>classe modale</strong> la classe di massima densità $d_i = n_i / a_i$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Mediana ($Me$)</div>
  <p>Date $N$ osservazioni di un carattere almeno ordinabile e disposte in ordine non decrescente $x_{(1)} \le x_{(2)} \le \dots \le x_{(N)}$:</p>
  $$Me = \begin{cases} x_{\left(\frac{N+1}{2}\right)} & \text{se } N \text{ è dispari,} \\[8pt] \dfrac{x_{\left(\frac{N}{2}\right)} + x_{\left(\frac{N}{2}+1\right)}}{2} & \text{se } N \text{ è pari (carattere quantitativo).} \end{cases}$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Quartili e scarto interquartile (IQR)</div>
  <ul>
    <li><strong>$Q_1$ (primo quartile):</strong> valore che separa il $25\%$ inferiore dal $75\%$ superiore dei dati ordinati (calcolabile in modo elementare come mediana della metà inferiore dei dati).</li>
    <li><strong>$Q_2$ (secondo quartile):</strong> coincide con la mediana $Me$ ($50\%$).</li>
    <li><strong>$Q_3$ (terzo quartile):</strong> valore che separa il $75\%$ inferiore dal $25\%$ superiore dei dati ordinati (mediana della metà superiore dei dati).</li>
    <li><strong>Scarto interquartile:</strong> $\text{IQR} = Q_3 - Q_1$ (ampiezza del $50\%$ centrale).</li>
  </ul>
  <p><em>Nota metodologica:</em> per campioni molto piccoli esistono leggere convenzioni diverse per il calcolo esatto di $Q_1$ e $Q_3$ (includere o escludere la mediana quando $N$ è dispari). Nel TOLC-I i quesiti sui quartili scelgono sempre valori chiari o danno direttamente il box-plot o le cumulate.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Linearità della mediana e dei quartili</div>
  <p>Se trasformiamo tutti i dati mediante $y_i = a x_i + b$ (con $a \neq 0$):</p>
  $$Me(y) = a \cdot Me(x) + b, \qquad Mo(y) = a \cdot Mo(x) + b, \qquad \text{IQR}(y) = |a| \cdot \text{IQR}(x).$$
  <p><em>Nota sul segno di $a$:</em> se $a \lt 0$ l'ordine si inverte, quindi $Q_1(y) = a Q_3(x) + b$ e $Q_3(y) = a Q_1(x) + b$, mentre la differenza $\text{IQR}(y) = |a|\cdot\text{IQR}(x)$ resta sempre non negativa!</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regola di lettura della mediana dalle frequenze cumulate</div>
  <ul>
    <li>Se la prima modalità con $F_i \ge 0{,}50$ ha <strong>$F_i \gt 0{,}50$</strong> (oppure $N$ dispari): $Me = x_i$.</li>
    <li>Se $N$ è pari e per una modalità $x_i$ vale <strong>esattamente $F_i = 0{,}50$</strong> (cioè $N_i = N/2$): $Me = \dfrac{x_i + x_{i+1}}{2}$.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Criterio standard per individuare outlier con l'IQR (Tukey)</div>
  <p>Un dato $x$ è spesso segnalato come <strong>sospetto outlier</strong> se cade fuori dall'intervallo:</p>
  $$\big[\,Q_1 - 1{,}5 \cdot \text{IQR},\;\; Q_3 + 1{,}5 \cdot \text{IQR}\,\big].$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Indice</th>
        <th>Tipi di carattere</th>
        <th>Sensibile agli outlier?</th>
        <th>Sempre uno dei dati?</th>
        <th>Unico?</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Moda ($Mo$)</td>
        <td>Tutti (anche nominali)</td>
        <td><strong>No</strong></td>
        <td>Sì</td>
        <td>No (può non esistere o essere multipla)</td>
      </tr>
      <tr>
        <td>Mediana ($Me$)</td>
        <td>Ordinali e quantitativi</td>
        <td><strong>No</strong> (robusta)</td>
        <td>Sì per $N$ dispari; non sempre per $N$ pari</td>
        <td>Sì</td>
      </tr>
      <tr>
        <td>Media ($\bar{x}$)</td>
        <td>Solo quantitativi</td>
        <td><strong>Sì</strong> (molto sensibile)</td>
        <td>Non necessariamente</td>
        <td>Sì</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché la mediana minimizza la somma degli scarti assoluti</div>
  <p>Mentre la media minimizza $\sum (x_i - c)^2$, la mediana minimizza la somma delle <strong>distanze assolute</strong> $h(c) = \sum_{i=1}^N |x_i - c|$.</p>
  <p>Immaginiamo di spostare un punto $c$ verso destra lungo l'asse reale di una piccolissima quantità $\varepsilon \gt 0$:</p>
  <ul>
    <li>Per ogni dato che sta a <em>sinistra</em> di $c$ (siano $L$ dati), la distanza $|x_i - c|$ <strong>aumenta</strong> di $+\varepsilon$.</li>
    <li>Per ogni dato che sta a <em>destra</em> di $c$ (siano $R$ dati), la distanza $|x_i - c|$ <strong>diminuisce</strong> di $-\varepsilon$.</li>
  </ul>
  <p>La variazione totale di $h(c)$ è dunque $(L - R)\varepsilon$. Finché $L \lt R$ (ci sono più dati a destra) conviene spostare $c$ a destra; non appena $L \gt R$ conviene spostarlo a sinistra. Il minimo si raggiunge esattamente quando $L = R$, cioè quando $c$ è la <strong>mediana</strong>! È anche per questo che gli outlier influenzano poco $Me$: spostare un dato da $20$ a $10\,000$ non cambia il fatto che sia semplicemente «a destra» ($+1$ al conteggio $R$). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché $\text{IQR} = Q_3 - Q_1$ misura il $50\%$ centrale</div>
  <p>Per definizione $Q_1$ lascia a sinistra circa il $25\%$ delle osservazioni, e $Q_3$ lascia a sinistra circa il $75\%$ delle osservazioni (dunque a destra il restante $25\%$). La frazione di dati compresi tra $Q_1$ e $Q_3$ vale quindi:</p>
  $$F(Q_3) - F(Q_1) = 0{,}75 - 0{,}25 = 0{,}50 = 50\%.$$
  <p>In questo modo $\text{IQR}$ ignora deliberatamente il $25\%$ più basso e il $25\%$ più alto, fornendo una misura di dispersione completamente immune agli outlier. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Moda, mediana e quartili da dati grezzi</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Trova moda, media, mediana, $Q_1$, $Q_3$ e $\text{IQR}$ del seguente insieme di $N = 8$ punteggi: $18, 12, 24, 15, 18, 10, 21, 30$.</p>
    <ol class="step-list">
      <li><strong>Ordinamento (passaggio obbligatorio!):</strong>
      $$10, \; 12, \; 15, \; 18, \; 18, \; 21, \; 24, \; 30.$$</li>
      <li><strong>Moda:</strong> l'unico valore che compare due volte è $18 \implies Mo = 18$.</li>
      <li><strong>Media:</strong> $\bar{x} = \dfrac{10+12+15+18+18+21+24+30}{8} = \dfrac{148}{8} = 18{,}5$.</li>
      <li><strong>Mediana ($N = 8$ pari):</strong> posizioni centrali $4^\text{a}$ e $5^\text{a}$, entrambe uguali a $18$:
      $$Me = Q_2 = \frac{18 + 18}{2} = 18.$$</li>
      <li><strong>Quartili (metà inferiore e metà superiore):</strong>
      <ul>
        <li>Metà inferiore ($4$ dati): $\{10, 12, 15, 18\} \implies Q_1 = \dfrac{12 + 15}{2} = 13{,}5$.</li>
        <li>Metà superiore ($4$ dati): $\{18, 21, 24, 30\} \implies Q_3 = \dfrac{21 + 24}{2} = 22{,}5$.</li>
      </ul></li>
      <li><strong>Scarto interquartile:</strong> $\text{IQR} = Q_3 - Q_1 = 22{,}5 - 13{,}5 = 9$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Mediana da tabella di frequenze cumulate (caso limite $F_i = 0{,}50$)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> I voti di $N = 40$ studenti sono distribuiti così: $x_i = 5$ ($n=6$), $x_i = 6$ ($n=14$), $x_i = 7$ ($n=12$), $x_i = 8$ ($n=8$). Calcola moda, mediana e media.</p>
    <ol class="step-list">
      <li><strong>Calcoliamo le frequenze cumulate $N_i$:</strong>
      $N(5) = 6$, $N(6) = 6 + 14 = 20$, $N(7) = 20 + 12 = 32$, $N(8) = 32 + 8 = 40$.</li>
      <li><strong>Moda:</strong> la frequenza assoluta più alta è $n = 14$, corrispondente a $Mo = 6$.</li>
      <li><strong>Mediana ($N = 40$ pari $\Rightarrow$ posizioni $20^\text{a}$ e $21^\text{a}$):</strong>
      poiché $N(6) = 20$ coincide <em>esattamente</em> con $N/2$, il $20^\circ$ studente ha preso $6$, mentre il $21^\circ$ studente è il primo della riga successiva e ha preso $7$!
      $$Me = \frac{6 + 7}{2} = 6{,}5.$$
      (Chi si fermasse meccanicamente alla prima riga con $N_i \ge 20$ sbaglierebbe scrivendo $6$!)</li>
      <li><strong>Media:</strong> $\bar{x} = \dfrac{5\cdot 6 + 6\cdot 14 + 7\cdot 12 + 8\cdot 8}{40} = \dfrac{30 + 84 + 84 + 64}{40} = \dfrac{262}{40} = 6{,}55$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto media e mediana con un dato modificato</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Cinque dipendenti percepiscono gli stipendi mensili (in euro): $1400, 1500, 1600, 1650, 1850$. Il quinto dipendente riceve una promozione e il suo stipendio passa da $1850\text{ €}$ a $4850\text{ €}$ ($+3000\text{ €}$). Di quanto variano rispettivamente la media e la mediana?</p>
    <ol class="step-list">
      <li><strong>Prima della promozione:</strong> dati già ordinati ($N = 5$ dispari).
      <ul>
        <li>$Me_{\text{prima}} = x_{(3)} = 1600\text{ €}$.</li>
        <li>$\bar{x}_{\text{prima}} = \dfrac{1400+1500+1600+1650+1850}{5} = \dfrac{8000}{5} = 1600\text{ €}$.</li>
      </ul></li>
      <li><strong>Dopo la promozione:</strong> i dati sono $1400, 1500, 1600, 1650, 4850$.
      <ul>
        <li>L'ordine relativo non cambia: il $3^\circ$ valore resta identico, quindi $Me_{\text{dopo}} = 1600\text{ €}$ (<strong>variazione $= 0\text{ €}$</strong>).</li>
        <li>La somma totale aumenta di $+3000\text{ €}$ su $5$ persone, quindi la media aumenta di $\dfrac{3000}{5} = +600\text{ €}$, salendo a $\bar{x}_{\text{dopo}} = 2200\text{ €}$!</li>
      </ul></li>
      <li><strong>Interpretazione:</strong> ora $\bar{x} = 2200 \gt Me = 1600$, segnale chiaro di una forte <strong>asimmetria a destra</strong> dovuta all'unico stipendio elevato.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 195" width="720" height="195" role="img" aria-label="Diagramma box-plot con minimo, Q1, mediana Q2, Q3, massimo e scarto interquartile IQR">
    <text x="360" y="25" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Anatomia del Box-Plot (dati Esempio 1: min=10, Q₁=13,5, Me=18, Q₃=22,5, max=30)</text>

    <!-- Number line axis: values 8 to 32 -> x = 60 + (v-8)*25 -->
    <line x1="60" y1="148" x2="660" y2="148" stroke="#c9d1d9" stroke-width="2"></line>
    <g font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <line x1="110" y1="144" x2="110" y2="152" stroke="#8b949e"></line><text x="110" y="166">10</text>
      <line x1="235" y1="144" x2="235" y2="152" stroke="#8b949e"></line><text x="235" y="166">15</text>
      <line x1="360" y1="144" x2="360" y2="152" stroke="#8b949e"></line><text x="360" y="166">20</text>
      <line x1="485" y1="144" x2="485" y2="152" stroke="#8b949e"></line><text x="485" y="166">25</text>
      <line x1="610" y1="144" x2="610" y2="152" stroke="#8b949e"></line><text x="610" y="166">30</text>
    </g>

    <!-- Whiskers: min=10 (x=110), Q1=13.5 (x=197.5), Q2=18 (x=310), Q3=22.5 (x=422.5), max=30 (x=610) -->
    <line x1="110" y1="98" x2="197.5" y2="98" stroke="#58a6ff" stroke-width="2.5"></line>
    <line x1="110" y1="84" x2="110" y2="112" stroke="#58a6ff" stroke-width="2.5"></line>

    <line x1="422.5" y1="98" x2="610" y2="98" stroke="#58a6ff" stroke-width="2.5"></line>
    <line x1="610" y1="84" x2="610" y2="112" stroke="#58a6ff" stroke-width="2.5"></line>

    <!-- Box Q1..Q3 -->
    <rect x="197.5" y="72" width="225" height="52" rx="4" fill="rgba(88, 166, 255, 0.2)" stroke="#58a6ff" stroke-width="2.5"></rect>
    <!-- Median line -->
    <line x1="310" y1="72" x2="310" y2="124" stroke="#e3b341" stroke-width="3.2"></line>

    <!-- 25% block labels -->
    <g font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">
      <text x="154" y="90">25%</text>
      <text x="254" y="102">25%</text>
      <text x="366" y="102">25%</text>
      <text x="516" y="90">25%</text>
    </g>

    <!-- Top labels for 5-number summary -->
    <g font-family="ui-monospace, monospace" font-size="11" font-weight="700" text-anchor="middle">
      <text x="110" y="62" fill="#9aa4b2">min = 10</text>
      <text x="197.5" y="62" fill="#58a6ff">Q₁ = 13,5</text>
      <text x="310" y="57" fill="#e3b341">Me = 18</text>
      <text x="422.5" y="62" fill="#58a6ff">Q₃ = 22,5</text>
      <text x="610" y="62" fill="#9aa4b2">max = 30</text>
    </g>

    <!-- IQR bracket -->
    <path d="M 197.5 129 L 197.5 137 L 422.5 137 L 422.5 129" fill="none" stroke="#39c5cf" stroke-width="1.8"></path>
    <text x="310" y="185" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#39c5cf" text-anchor="middle">IQR = Q₃ − Q₁ = 22,5 − 13,5 = 9  (racchiude il 50% centrale)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Box-plot dell'Esempio 1: ciascuno dei quattro tratti (baffo sinistro, metà sinistra scatola, metà destra scatola, baffo destro) contiene il $25\%$ dei dati, anche se ha lunghezza diversa!</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 170" width="720" height="170" role="img" aria-label="Posizione relativa di moda, mediana e media in distribuzioni simmetriche, asimmetriche a destra e asimmetriche a sinistra">
    <!-- Left: Asimmetria a sinistra -->
    <g transform="translate(20, 12)">
      <text x="105" y="16" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">Asimmetrica a sinistra (−)</text>
      <path d="M 10 112 Q 70 110, 105 88 Q 145 55, 165 34 Q 180 58, 200 112" fill="rgba(227,179,65,0.16)" stroke="#e3b341" stroke-width="2"></path>
      <line x1="10" y1="112" x2="205" y2="112" stroke="#c9d1d9" stroke-width="1.5"></line>
      <line x1="126" y1="70" x2="126" y2="112" stroke="#f78166" stroke-width="2" stroke-dasharray="3,2"></line>
      <line x1="146" y1="52" x2="146" y2="112" stroke="#3fb950" stroke-width="2"></line>
      <line x1="165" y1="34" x2="165" y2="112" stroke="#58a6ff" stroke-width="2"></line>
      <text x="105" y="136" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">x̄ &lt; Me &lt; Mo</text>
    </g>

    <!-- Center: Simmetrica -->
    <g transform="translate(255, 12)">
      <text x="105" y="16" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">Simmetrica unimodale</text>
      <path d="M 10 112 Q 48 110, 72 72 Q 105 16, 138 72 Q 162 110, 200 112" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="2"></path>
      <line x1="10" y1="112" x2="205" y2="112" stroke="#c9d1d9" stroke-width="1.5"></line>
      <line x1="105" y1="34" x2="105" y2="112" stroke="#e3b341" stroke-width="2.4"></line>
      <text x="105" y="136" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">x̄ = Me = Mo</text>
    </g>

    <!-- Right: Asimmetria a destra -->
    <g transform="translate(490, 12)">
      <text x="105" y="16" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Asimmetrica a destra (+)</text>
      <path d="M 10 112 Q 30 58, 45 34 Q 65 55, 105 88 Q 140 110, 200 112" fill="rgba(63,185,80,0.16)" stroke="#3fb950" stroke-width="2"></path>
      <line x1="10" y1="112" x2="205" y2="112" stroke="#c9d1d9" stroke-width="1.5"></line>
      <line x1="45" y1="34" x2="45" y2="112" stroke="#58a6ff" stroke-width="2"></line>
      <line x1="64" y1="52" x2="64" y2="112" stroke="#3fb950" stroke-width="2"></line>
      <line x1="84" y1="70" x2="84" y2="112" stroke="#f78166" stroke-width="2" stroke-dasharray="3,2"></line>
      <text x="105" y="136" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Mo &lt; Me &lt; x̄</text>
    </g>

    <!-- Legend -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="360" y="162">Blu = Moda (Mo)   ·   Verde = Mediana (Me)   ·   Rosso tratteggiato = Media (x̄) — sempre trascinata verso la coda!</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 2 — Ordinamento tipico degli indici di posizione: la media è quella che subisce di più l'attrazione della coda; la mediana resta in posizione intermedia.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Calcolare la mediana senza prima ordinare i dati</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $\{10, 2, 50, 4, 8\}$, dire «la mediana è il valore in mezzo, cioè $50$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la mediana è definita solo sulla sequenza <em>ordinata</em>! $50$ è addirittura il massimo, non il centro.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ordina sempre in senso crescente $\{2, 4, 8, 10, 50\}$, poi prendi la posizione centrale: $Me = 8$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere la frequenza della moda con il valore della moda</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il voto $6$ è uscito $14$ volte (il più frequente), quindi la moda è $14$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $14$ è la <em>frequenza</em> $n_i$, non la modalità $x_i$! La moda deve avere la stessa unità di misura dei dati.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la moda è la <strong>modalità</strong> che ottiene la massima frequenza: qui $Mo = 6$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che in un box-plot la metà più lunga della scatola contenga più dati</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il baffo destro è molto più lungo di quello sinistro, quindi ci sono più dati sopra $Q_3$ che sotto $Q_1$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ogni quarto del box-plot contiene <em>sempre esattamente il $25\%$</em> dei dati! Un baffo lungo significa che quel $25\%$ è più <strong>sparpagliato</strong> (bassa densità), non più numeroso.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> leggi la <em>lunghezza</em> come misura di dispersione (asimmetria verso il baffo più lungo), non come frequenza!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare il caso $N_i = N/2$ (esatto) nelle frequenze cumulate</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> con $N = 20$ e $N(3) = 10$, $N(4) = 16$, scrivere $Me = 3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> con $N = 20$ pari servono il $10^\circ$ e l'$11^\circ$ dato: il $10^\circ$ vale $3$, ma l'$11^\circ$ vale $4$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> quando $N$ è pari e una cumulata vale esattamente $N/2$, fai la media tra quella modalità e la successiva: $Me = \dfrac{3 + 4}{2} = 3{,}5$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Moda ($Mo$):</strong> modalità con frequenza massima (o classe con massima densità $d_i$). È definita anche per caratteri qualitativi sconnessi.</li>
    <li><strong>Mediana ($Me = Q_2$):</strong> dato centrale della sequenza <em>ordinata</em>: $x_{((N+1)/2)}$ se $N$ dispari; $\frac{x_{(N/2)}+x_{(N/2+1)}}{2}$ se $N$ pari. È <strong>robusta</strong> agli outlier.</li>
    <li><strong>Quartili e box-plot:</strong> $Q_1$ ($25\%$), $Q_2$ ($50\%$), $Q_3$ ($75\%$); $\text{IQR} = Q_3 - Q_1$ misura il $50\%$ centrale. I quattro segmenti del box-plot contengono sempre il $25\%$ dei dati ciascuno.</li>
    <li><strong>Forma e posizione relativa:</strong> simmetrica $\bar{x} = Me = Mo$; asimmetrica a destra $Mo \lt Me \lt \bar{x}$; asimmetrica a sinistra $\bar{x} \lt Me \lt Mo$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola moda, mediana, media, $Q_1$, $Q_3$ e $\text{IQR}$ della seguente serie di $N = 7$ osservazioni: $14, 9, 21, 9, 12, 16, 10$.</p>`,
      answer: String.raw`$Mo = 9$, $Me = 12$, $\bar{x} = 13$, $Q_1 = 9$, $Q_3 = 16$, $\text{IQR} = 7$.`,
      solution: String.raw`
<ol>
  <li>Ordiniamo i dati: $9, 9, 10, 12, 14, 16, 21$.</li>
  <li><strong>Moda:</strong> $9$ compare $2$ volte $\implies Mo = 9$.</li>
  <li><strong>Mediana ($N = 7$ dispari):</strong> posizione $\frac{7+1}{2} = 4^\text{a} \implies Me = 12$.</li>
  <li><strong>Media:</strong> $\bar{x} = \dfrac{9+9+10+12+14+16+21}{7} = \dfrac{91}{7} = 13$.</li>
  <li><strong>Quartili:</strong> (escludendo la mediana centrale) metà inferiore $\{9, 9, 10\} \implies Q_1 = 9$; metà superiore $\{14, 16, 21\} \implies Q_3 = 16$.</li>
  <li><strong>Scarto interquartile:</strong> $\text{IQR} = 16 - 9 = 7$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>In un box-plot relativo al peso (in kg) di $200$ pacchi si leggono i cinque valori: $\min = 2$, $Q_1 = 5$, $Me = 7$, $Q_3 = 11$, $\max = 20$. Determina: (a) lo scarto interquartile; (b) quanti pacchi pesano almeno $5$ kg e al più $11$ kg; (c) quanti pacchi pesano più di $11$ kg.</p>`,
      answer: String.raw`(a) $\text{IQR} = 6$ kg; (b) circa $100$ pacchi ($50\%$); (c) circa $50$ pacchi ($25\%$).`,
      solution: String.raw`
<ol>
  <li>$\text{IQR} = Q_3 - Q_1 = 11 - 5 = 6$ kg.</li>
  <li>L'intervallo $[Q_1, Q_3] = [5, 11]$ è la scatola centrale del box-plot e racchiude il $50\%$ delle osservazioni: $0{,}50 \cdot 200 = 100$ pacchi.</li>
  <li>I valori oltre $Q_3 = 11$ costituiscono il baffo destro, pari al $25\%$: $0{,}25 \cdot 200 = 50$ pacchi.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Il numero di errori commessi da $N = 50$ studenti in una prova è riassunto dalla seguente tabella: $0$ errori ($n=5$), $1$ errore ($n=12$), $2$ errori ($n=8$), $3$ errori ($n=15$), $4$ errori ($n=10$). Trova moda, mediana, $Q_1$ e $Q_3$.</p>`,
      answer: String.raw`$Mo = 3$, $Me = 2{,}5$, $Q_1 = 1$, $Q_3 = 3$.`,
      solution: String.raw`
<p>Calcoliamo prima le frequenze cumulate $N_i$:</p>
<ul>
  <li>$x = 0$: $N_0 = 5$ ($F = 0{,}10$)</li>
  <li>$x = 1$: $N_1 = 17$ ($F = 0{,}34$)</li>
  <li>$x = 2$: $N_2 = 25$ ($F = 0{,}50$ esatto!)</li>
  <li>$x = 3$: $N_3 = 40$ ($F = 0{,}80$)</li>
  <li>$x = 4$: $N_4 = 50$ ($F = 1{,}00$)</li>
</ul>
<ol>
  <li><strong>Moda:</strong> massima frequenza $n = 15 \implies Mo = 3$.</li>
  <li><strong>Mediana ($N = 50$ pari $\Rightarrow$ posizioni $25^\text{a}$ e $26^\text{a}$):</strong> la $25^\text{a}$ è $2$ e la $26^\text{a}$ è $3$, quindi $Me = \dfrac{2 + 3}{2} = 2{,}5$.</li>
  <li><strong>$Q_1$ (prima modalità con $F \ge 0{,}25$, cioè posizione $13^\text{a}$):</strong> cade in $x = 1$ ($N_0 = 5 \lt 13 \le 17 = N_1$).</li>
  <li><strong>$Q_3$ (prima modalità con $F \ge 0{,}75$, cioè posizione $38^\text{a}$):</strong> cade in $x = 3$ ($N_2 = 25 \lt 38 \le 40 = N_3$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una serie di dati quantitativi ha mediana $Me = 12$ e scarto interquartile $\text{IQR} = 8$ (con $Q_1 = 9$ e $Q_3 = 17$). Ogni dato viene trasformato secondo la formula $y = -2x + 50$. Determina i nuovi valori di $Me(y)$, $Q_1(y)$, $Q_3(y)$ e $\text{IQR}(y)$.</p>`,
      answer: String.raw`$Me(y) = 26$, $Q_1(y) = 16$, $Q_3(y) = 32$, $\text{IQR}(y) = 16$.`,
      solution: String.raw`
<ol>
  <li>La mediana segue la trasformazione lineare: $Me(y) = -2(12) + 50 = -24 + 50 = 26$.</li>
  <li>Poiché il coefficiente $a = -2$ è <strong>negativo</strong>, l'ordinamento dei dati si <strong>inverte</strong>: i vecchi valori alti diventano bassi e viceversa!</li>
  <li>Quindi $Q_1(y) = -2 Q_3(x) + 50 = -2(17) + 50 = 16$ e $Q_3(y) = -2 Q_1(x) + 50 = -2(9) + 50 = 32$.</li>
  <li>Scarto interquartile: $\text{IQR}(y) = Q_3(y) - Q_1(y) = 32 - 16 = 16 = |-2| \cdot 8$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Cinque numeri reali positivi distinti, ordinati dal più piccolo al più grande, hanno media $10$, mediana $9$ e moda nessuna (sono tutti distinti). Se sostituiamo il <strong>numero più grande</strong> con un numero ancora più grande (aumentandolo di $50$), quale delle seguenti affermazioni è <strong>sicuramente vera</strong>?</p>`,
      options: [
        { label: "A", text: "La mediana aumenta di $10$." },
        { label: "B", text: "La media aumenta di $10$ e la mediana resta invariata." },
        { label: "C", text: "La media aumenta di $50$ e la mediana resta invariata." },
        { label: "D", text: "Sia la media sia la mediana aumentano di $50$." },
        { label: "E", text: "La media resta invariata e la mediana aumenta." }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Aumentare il valore più grande di $+50$ lascia immutato l'ordinamento di tutti e $5$ i numeri: il $3^\circ$ valore resta lo stesso, quindi la <strong>mediana resta invariata</strong> ($9$). La somma totale aumenta di $+50$, perciò la <strong>media aumenta di $\dfrac{50}{5} = +10$</strong> (passando da $10$ a $20$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C:</strong> dimentica di dividere l'incremento $+50$ per $N = 5$ nel calcolo della variazione della media.</li>
    <li><strong>A:</strong> confonde il comportamento della media (che cresce di $+10$) con quello della mediana (che è immune).</li>
    <li><strong>D e E:</strong> confondono le proprietà di robustezza e linearità dei due indici.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un insieme di dati ordinati presenta il seguente box-plot: $\min = 4$, $Q_1 = 10$, $Me = 12$, $Q_3 = 20$, $\max = 40$. Quale delle seguenti affermazioni è <strong>falsa</strong>?</p>`,
      options: [
        { label: "A", text: "Lo scarto interquartile vale $10$." },
        { label: "B", text: "Il $50\%$ centrale dei dati è compreso tra $10$ e $20$." },
        { label: "C", text: "La distribuzione mostra una marcata asimmetria a destra (positiva)." },
        { label: "D", text: "Ci sono più osservazioni tra $12$ e $20$ che tra $10$ e $12$." },
        { label: "E", text: "Almeno il $75\%$ dei dati ha valore minore o uguale a $20$." }
      ],
      correctOption: "D",
      solution: String.raw`
<p>L'affermazione <strong>falsa</strong> è la <strong>D</strong>: per definizione di quartile e mediana, sia l'intervallo $[Q_1, Me] = [10, 12]$ sia l'intervallo $[Me, Q_3] = [12, 20]$ contengono esattamente la <strong>stessa frazione di dati ($25\%$)</strong>. Il fatto che $[12, 20]$ sia $4$ volte più lungo significa che i dati lì sono più <em>dispersi</em>, non più numerosi!</p>
<div class="distractor-note">
  <strong>Analisi delle altre opzioni (tutte vere):</strong>
  <ul>
    <li><strong>A vera:</strong> $\text{IQR} = Q_3 - Q_1 = 20 - 10 = 10$.</li>
    <li><strong>B vera:</strong> definizione della scatola centrale $[Q_1, Q_3]$.</li>
    <li><strong>C vera:</strong> sia la metà destra della scatola ($8$ vs $2$) sia il baffo destro ($20$ vs $6$) sono nettamente più lunghi di quelli sinistri.</li>
    <li><strong>E vera:</strong> definizione del terzo quartile $Q_3$.</li>
  </ul>
</div>
`
    }
  ]
};
