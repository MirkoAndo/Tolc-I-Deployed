window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-01"] = {
  id: "m3-01",
  sections: {
    intro: String.raw`
<p>Con questa lezione inizia il <strong>Modulo 3 — Indici di posizione e di dispersione</strong>. Dopo aver organizzato e visualizzato i dati, vogliamo sintetizzare un'intera distribuzione con <strong>un solo numero rappresentativo</strong>: la <strong>media aritmetica</strong>.</p>
<p>Nel TOLC-I la media aritmetica è praticamente onnipresente, ma quasi mai sotto forma di «somma diviso $N$» fine a sé stessa. I quesiti d'esame preferiscono <strong>problemi inversi</strong> (trovare il voto necessario per alzare la media), <strong>medie di gruppi di numerosità diversa</strong> (associatività / media ponderata), <strong>trasformazioni lineari</strong> dei dati e la verifica della <strong>sensibilità agli outlier</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Calcolare la <strong>media aritmetica semplice</strong>, la <strong>media ponderata</strong> (da pesi o da frequenze assolute/relative) e la <strong>stima della media per dati in classi</strong>.</li>
  <li>Padroneggiare le proprietà algebriche fondamentali: <strong>internalità</strong>, <strong>baricentro</strong> ($\sum(x_i-\bar{x})=0$), <strong>linearità</strong> ($\overline{ax+b}=a\bar{x}+b$) e <strong>associatività</strong> (media combinata).</li>
  <li>Risolvere rapidamente problemi inversi tramite la relazione fondamentale $\sum x_i = N \cdot \bar{x}$.</li>
  <li>Valutare l'effetto dei <strong>valori anomali (outlier)</strong> sulla media e capire quando la media semplice delle medie è un errore grave.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede le lezioni <a href="#lesson/m2-01">2.1 — Frequenze assolute, relative, percentuali e cumulate</a>, <a href="#lesson/m2-02">2.2 — Lettura e interpretazione di diagrammi di frequenza</a> e <a href="#lesson/m2-03">2.3 — Lettura e interpretazione di istogrammi</a>.</p>
`,
    theory: String.raw`
<h3>1. Media aritmetica semplice</h3>
<p>Dati $N$ valori numerici $x_1, x_2, \dots, x_N$ di un carattere quantitativo, la <strong>media aritmetica</strong> $\bar{x}$ (talvolta indicata con $\mu$ per un'intera popolazione) è il quoziente tra la loro somma e il numero totale di osservazioni. Il significato intuitivo è quello di <strong>ridistribuzione equa</strong>: se sostituissimo ogni dato con $\bar{x}$, la somma totale resterebbe esattamente identica ($\sum x_i = N \cdot \bar{x}$). Proprio questa uguaglianza («somma = numero $\times$ media») è il segreto per risolvere in dieci secondi quasi tutti i problemi inversi del TOLC-I.</p>

<h3>2. Media ponderata e media da distribuzioni di frequenza</h3>
<p>Quando i valori compaiono con frequenze $n_1, \dots, n_k$ (oppure hanno importanza diversa, espressa da <strong>pesi</strong> positivi $w_1, \dots, w_k$, come i crediti formativi CFU universitari), sommare semplicemente le modalità distinte sarebbe sbagliato: ogni valore $x_i$ va moltiplicato per il suo peso o per la sua frequenza. Se poi disponiamo già delle <strong>frequenze relative</strong> $f_i = \frac{n_i}{N}$, non serve nemmeno conoscere $N$ per calcolare la media: $\bar{x} = \sum_{i=1}^k x_i f_i$!</p>

<h3>3. Stima della media da dati raggruppati in classi</h3>
<p>Se i dati sono presentati in un istogramma o in una tabella per classi $[l_i, u_i)$, non conosciamo i singoli valori esatti dentro ciascuna classe. Per <strong>stimare</strong> la media aritmetica si sostituisce ogni classe con il suo <strong>valore centrale</strong> $c_i = \dfrac{l_i + u_i}{2}$ (che equivale a supporre che la media dei dati dentro ogni classe coincida con il suo punto medio) e si calcola la media ponderata dei $c_i$ con le frequenze $n_i$ (o $f_i$). Ricorda sempre che si tratta di un'<em>approssimazione</em>, salvo il caso in cui tutti i dati cadano davvero sul punto medio.</p>

<h3>4. Proprietà chiave della media (e significato fisico)</h3>
<ul>
  <li><strong>Internalità (Cauchy):</strong> la media cade sempre tra il valore minimo e il valore massimo dei dati: $x_{\min} \le \bar{x} \le x_{\max}$ (con uguaglianza solo se tutti i dati sono uguali).</li>
  <li><strong>Nullità della somma degli scarti (baricentro):</strong> se definiamo lo <em>scarto</em> $e_i = x_i - \bar{x}$, la somma algebrica di tutti gli scarti è <strong>sempre zero</strong>! Fisicamente $\bar{x}$ è il centro di massa (fulcro di equilibrio) lungo l'asse reale.</li>
  <li><strong>Proprietà di minimo dei quadrati:</strong> $\bar{x}$ è l'unico numero $c \in \mathbb{R}$ che rende minima la somma degli scarti al quadrato $\sum (x_i - c)^2$ (questa è la ragione profonda per cui la varianza misura gli scarti proprio rispetto alla media!).</li>
  <li><strong>Linearità:</strong> se trasformiamo ogni dato con la legge $y_i = a x_i + b$ (es. conversione da gradi Celsius a Fahrenheit o bonus di $+2$ punti a tutti gli studenti), la nuova media si trasforma allo stesso modo: $\bar{y} = a\bar{x} + b$, senza rifare la somma!</li>
  <li><strong>Associatività (media di gruppi):</strong> se una popolazione è divisa in sottogruppi di numerosità $N_1, N_2, \dots, N_m$ e medie $\bar{x}_1, \dots, \bar{x}_m$, la media globale è la <strong>media ponderata</strong> delle medie dei gruppi con pesi $N_j$ (e <em>non</em> la media semplice delle medie, tranne quando $N_1 = N_2 = \dots = N_m$!).</li>
</ul>

<h3>5. Limite principale: sensibilità agli outlier</h3>
<p>Proprio perché la media tiene conto del valore numerico esatto di <em>ogni</em> osservazione, un singolo valore estremo — detto <strong>outlier</strong> (valore anomalo) — può trascinare la media molto lontano dal «gruppo tipico» dei dati. Ad esempio, se $5$ amici hanno redditi intorno a $1\,500\text{ €}$ e un sesto ha un reddito di $100\,000\text{ €}$, la media schizza a quasi $18\,000\text{ €}$, un numero che non rappresenta davvero nessuno dei sei! Vedremo nella prossima lezione che la <em>mediana</em> è invece immune agli outlier.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Media aritmetica semplice</div>
  <p>Dati $N \ge 1$ numeri reali $x_1, x_2, \dots, x_N$, si definisce <strong>media aritmetica semplice</strong> il numero:</p>
  $$\bar{x} = \frac{x_1 + x_2 + \dots + x_N}{N} = \frac{1}{N} \sum_{i=1}^{N} x_i.$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Media aritmetica ponderata</div>
  <p>Dati $k$ valori numerici $x_1, \dots, x_k$ associati a pesi reali non negativi $w_1, \dots, w_k$ con $\sum_{i=1}^k w_i \gt 0$, si definisce <strong>media aritmetica ponderata</strong>:</p>
  $$\bar{x}_w = \frac{\sum_{i=1}^{k} x_i w_i}{\sum_{i=1}^{k} w_i}.$$
  <p>Quando i pesi sono le frequenze assolute $n_i$ (somma $N$), si ottiene la media della distribuzione di frequenza; quando sono le frequenze relative $f_i$ (somma $1$), si ha $\bar{x} = \sum_{i=1}^k x_i f_i$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Scarto dalla media e outlier</div>
  <ul>
    <li><strong>Scarto semplice:</strong> la differenza con segno $x_i - \bar{x}$ tra l'$i$-esima osservazione e la media aritmetica.</li>
    <li><strong>Outlier (valore anomalo):</strong> osservazione eccezionalmente lontana dal corpo centrale della distribuzione, capace di alterare drasticamente la media aritmetica.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule della media aritmetica nei tre formati dati</div>
  <ul>
    <li><strong>Dati grezzi:</strong> $\displaystyle \bar{x} = \frac{1}{N}\sum_{i=1}^{N} x_i \quad \Longleftrightarrow \quad \sum_{i=1}^{N} x_i = N \cdot \bar{x}$.</li>
    <li><strong>Tabella di frequenze:</strong> $\displaystyle \bar{x} = \frac{1}{N}\sum_{i=1}^{k} x_i n_i = \sum_{i=1}^{k} x_i f_i = \frac{1}{100}\sum_{i=1}^{k} x_i p_i$.</li>
    <li><strong>Dati raggruppati in classi (stima):</strong> $\displaystyle \bar{x} \approx \frac{1}{N}\sum_{i=1}^{k} c_i n_i = \sum_{i=1}^{k} c_i f_i$, dove $c_i = \dfrac{l_i + u_i}{2}$.</li>
  </ul>
  <p><em>Condizione di applicabilità:</em> la media aritmetica ha senso <strong>solo per caratteri quantitativi</strong> (ha bisogno di somma e divisione; non esiste la media aritmetica dei colori degli occhi!).</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Le quattro proprietà fondamentali</div>
  <ul>
    <li><strong>Internalità:</strong> $x_{\min} \le \bar{x} \le x_{\max}$.</li>
    <li><strong>Baricentro:</strong> $\displaystyle \sum_{i=1}^{N} (x_i - \bar{x}) = 0$ (e con frequenze: $\sum_{i=1}^k (x_i - \bar{x}) n_i = 0$).</li>
    <li><strong>Linearità (trasformazione affine):</strong> se $y_i = a x_i + b$, allora $\bar{y} = a\bar{x} + b$ (per ogni $a, b \in \mathbb{R}$).</li>
    <li><strong>Associatività (media di due o più gruppi):</strong>
    $$\bar{x}_{\text{tot}} = \frac{N_1 \bar{x}_1 + N_2 \bar{x}_2 + \dots + N_m \bar{x}_m}{N_1 + N_2 + \dots + N_m}.$$</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Situazione tipica</th>
        <th>Formula corretta</th>
        <th>Attenzione</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Aggiunta di un nuovo dato $x_{\text{new}}$</td>
        <td>$\bar{x}_{\text{nuova}} = \dfrac{N\bar{x} + x_{\text{new}}}{N + 1}$</td>
        <td>Il denominatore diventa $N + 1$!</td>
      </tr>
      <tr>
        <td>Rimozione di un dato $x_{\text{rem}}$</td>
        <td>$\bar{x}_{\text{nuova}} = \dfrac{N\bar{x} - x_{\text{rem}}}{N - 1}$</td>
        <td>Richiede $N \ge 2$</td>
      </tr>
      <tr>
        <td>Sostituzione di $x_{\text{old}}$ con $x_{\text{new}}$</td>
        <td>$\bar{x}_{\text{nuova}} = \bar{x} + \dfrac{x_{\text{new}} - x_{\text{old}}}{N}$</td>
        <td>$N$ non cambia</td>
      </tr>
      <tr>
        <td>Aumento di $+b$ a tutti i dati</td>
        <td>$\bar{y} = \bar{x} + b$</td>
        <td>Vale anche per $b \lt 0$</td>
      </tr>
      <tr>
        <td>Moltiplicazione di tutti i dati per $a$</td>
        <td>$\bar{y} = a\bar{x}$</td>
        <td>Es. $+10\%$ significa $a = 1{,}10$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Proprietà di baricentro ($\sum(x_i - \bar{x}) = 0$)</div>
  <p>Espandiamo la sommatoria usando la linearità della somma e il fatto che $\bar{x}$ è una costante indipendente dall'indice $i$:</p>
  $$\sum_{i=1}^{N} (x_i - \bar{x}) = \sum_{i=1}^{N} x_i - \sum_{i=1}^{N} \bar{x} = \sum_{i=1}^{N} x_i - N\bar{x}.$$
  <p>Ma per definizione $\bar{x} = \dfrac{1}{N}\sum_{i=1}^N x_i$, dunque $\sum_{i=1}^N x_i = N\bar{x}$. Sostituendo otteniamo $N\bar{x} - N\bar{x} = 0$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Linearità ($\overline{ax + b} = a\bar{x} + b$)</div>
  <p>Sia $y_i = a x_i + b$ per ogni $i = 1, \dots, N$ (con $a, b \in \mathbb{R}$ costanti). Applicando la definizione di media alle osservazioni $y_i$:</p>
  $$\bar{y} = \frac{1}{N} \sum_{i=1}^{N} (a x_i + b) = \frac{1}{N}\left(a \sum_{i=1}^{N} x_i + N b\right) = a \left(\frac{1}{N}\sum_{i=1}^{N} x_i\right) + \frac{Nb}{N} = a\bar{x} + b. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Proprietà di minimo dei quadrati</div>
  <p>Vogliamo dimostrare che la funzione $g(c) = \sum_{i=1}^N (x_i - c)^2$ assume il suo minimo assoluto esattamente per $c = \bar{x}$. Scriviamo $x_i - c = (x_i - \bar{x}) + (\bar{x} - c)$ e sviluppiamo il quadrato:</p>
  $$\sum_{i=1}^{N} (x_i - c)^2 = \sum_{i=1}^{N} (x_i - \bar{x})^2 + 2(\bar{x} - c)\underbrace{\sum_{i=1}^{N}(x_i - \bar{x})}_{=\,0} + \sum_{i=1}^{N}(\bar{x} - c)^2.$$
  <p>Il termine centrale si annulla per la proprietà di baricentro! Resta quindi:</p>
  $$g(c) = \sum_{i=1}^{N} (x_i - \bar{x})^2 + N(\bar{x} - c)^2.$$
  <p>Poiché $N(\bar{x} - c)^2 \ge 0$ per ogni $c \in \mathbb{R}$ e vale $0$ <em>se e solo se</em> $c = \bar{x}$, la somma dei quadrati degli scarti raggiunge il minimo unico in $c = \bar{x}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Media ponderata (esami universitari con CFU)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Uno studente ha sostenuto tre esami: Analisi ($12$ CFU) con voto $24$, Informatica ($6$ CFU) con voto $30$ e Fisica ($9$ CFU) con voto $27$. Calcola la media ponderata e confrontala con la media semplice dei voti.</p>
    <ol class="step-list">
      <li><strong>Media semplice (sbagliata per il libretto!):</strong> $\dfrac{24 + 30 + 27}{3} = \dfrac{81}{3} = 27$.</li>
      <li><strong>Media ponderata con pesi = CFU:</strong> sommiamo i pesi: $\sum w_i = 12 + 6 + 9 = 27$ CFU.</li>
      <li>Sommiamo i prodotti voto $\times$ CFU:
      $$24 \cdot 12 + 30 \cdot 6 + 27 \cdot 9 = 288 + 180 + 243 = 711.$$</li>
      <li>Dividiamo per il totale dei crediti:
      $$\bar{x}_w = \frac{711}{27} = \frac{79}{3} \approx 26{,}33.$$</li>
      <li><strong>Osservazione:</strong> la media ponderata ($26{,}33$) è inferiore a $27$ perché l'esame con voto più basso ($24$) ha il peso maggiore ($12$ CFU)!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Stima della media da una tabella per classi</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> I tempi di risposta (in ms) di $50$ richieste server sono raggruppati in classi: $[0, 10)$ con $n_1 = 10$; $[10, 20)$ con $n_2 = 25$; $[20, 40)$ con $n_3 = 15$. Calcola la stima della media aritmetica.</p>
    <ol class="step-list">
      <li>Troviamo il <strong>valore centrale</strong> $c_i = \frac{l_i + u_i}{2}$ di ogni classe:
      <ul>
        <li>$[0, 10) \to c_1 = 5$ ($n_1 = 10$, $f_1 = 0{,}20$).</li>
        <li>$[10, 20) \to c_2 = 15$ ($n_2 = 25$, $f_2 = 0{,}50$).</li>
        <li>$[20, 40) \to c_3 = 30$ ($n_3 = 15$, $f_3 = 0{,}30$).</li>
      </ul></li>
      <li>Applichiamo la formula con le frequenze assolute:
      $$\bar{x} \approx \frac{5 \cdot 10 + 15 \cdot 25 + 30 \cdot 15}{50} = \frac{50 + 375 + 450}{50} = \frac{875}{50} = 17{,}5\text{ ms}.$$</li>
      <li><em>Verifica con frequenze relative:</em> $5(0{,}20) + 15(0{,}50) + 30(0{,}30) = 1 + 7{,}5 + 9 = 17{,}5$ ms!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Problema inverso e media di gruppi (classico TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dopo $5$ verifiche, Sara ha una media di $6{,}8$. (a) Quale voto deve prendere nella $6^\text{a}$ verifica per portare la media esattamente a $7{,}0$? (b) In una classe di $25$ studenti, le $15$ ragazze hanno una media di $7{,}6$ e la media dell'intera classe è $7{,}2$: qual è la media dei $10$ ragazzi?</p>
    <ol class="step-list">
      <li><strong>Parte (a) — «Somma = $N \times$ media»:</strong> la somma attuale dei $5$ voti è $S_5 = 5 \cdot 6{,}8 = 34$. Per avere media $7{,}0$ su $6$ verifiche occorre una somma $S_6 = 6 \cdot 7{,}0 = 42$.
      Quindi il $6^\circ$ voto deve essere: $x_6 = S_6 - S_5 = 42 - 34 = 8$.</li>
      <li><strong>Parte (b) — Associatività inversa:</strong> la somma totale dei voti della classe è $S_{\text{tot}} = 25 \cdot 7{,}2 = 180$.</li>
      <li>La somma dei voti delle $15$ ragazze è $S_F = 15 \cdot 7{,}6 = 114$.</li>
      <li>La somma dei voti dei $10$ ragazzi è dunque $S_M = 180 - 114 = 66$, e la loro media è:
      $$\bar{x}_M = \frac{66}{10} = 6{,}6.$$
      (Verifica rapida con la proprietà di baricentro: le ragazze sono $+0{,}4$ sopra la media per $15$ unità $\implies +6{,}0$; i ragazzi devono bilanciare con $-6{,}0$ divisi per $10$ $\implies -0{,}6$ sotto $7{,}2$, ossia $6{,}6$!)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 210" width="720" height="210" role="img" aria-label="Interpretazione fisica della media aritmetica come baricentro su una leva in equilibrio">
    <text x="360" y="25" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">La media come baricentro: dati {1, 3, 4, 5, 12}  →  x̄ = 5</text>

    <!-- Number line / beam: values 0 to 13 -> x = 70 + v*44 -->
    <line x1="70" y1="122" x2="642" y2="122" stroke="#c9d1d9" stroke-width="4" stroke-linecap="round"></line>

    <!-- Ticks -->
    <g font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">
      <line x1="70" y1="118" x2="70" y2="126" stroke="#8b949e"></line><text x="70" y="140">0</text>
      <line x1="114" y1="118" x2="114" y2="126" stroke="#8b949e"></line><text x="114" y="140">1</text>
      <line x1="202" y1="118" x2="202" y2="126" stroke="#8b949e"></line><text x="202" y="140">3</text>
      <line x1="246" y1="118" x2="246" y2="126" stroke="#8b949e"></line><text x="246" y="140">4</text>
      <line x1="290" y1="118" x2="290" y2="126" stroke="#e3b341"></line><text x="290" y="140" font-weight="700" fill="#e3b341">5</text>
      <line x1="598" y1="118" x2="598" y2="126" stroke="#f78166"></line><text x="598" y="140" font-weight="700" fill="#f78166">12</text>
    </g>

    <!-- Fulcrum triangle at x = 290 (mean = 5) -->
    <polygon points="290,124 270,162 310,162" fill="rgba(227, 179, 65, 0.25)" stroke="#e3b341" stroke-width="2"></polygon>
    <text x="290" y="179" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">Fulcro x̄ = 5</text>

    <!-- Equal-mass weights -->
    <circle cx="114" cy="108" r="10" fill="#58a6ff"></circle>
    <circle cx="202" cy="108" r="10" fill="#58a6ff"></circle>
    <circle cx="246" cy="108" r="10" fill="#58a6ff"></circle>
    <circle cx="290" cy="108" r="10" fill="#e3b341"></circle>
    <circle cx="598" cy="108" r="10" fill="#f78166"></circle>

    <!-- Deviation arrows -->
    <line x1="114" y1="74" x2="290" y2="74" stroke="#58a6ff" stroke-width="1.6" stroke-dasharray="3,2"></line>
    <text x="158" y="68" font-family="ui-monospace, monospace" font-size="11" fill="#58a6ff">−4</text>
    <text x="220" y="88" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff">−2</text>
    <text x="262" y="96" font-family="ui-monospace, monospace" font-size="10" fill="#58a6ff">−1</text>

    <line x1="290" y1="74" x2="598" y2="74" stroke="#f78166" stroke-width="1.8" stroke-dasharray="3,2"></line>
    <text x="444" y="67" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">+7 (unico valore alto!)</text>

    <!-- Equilibrium equation -->
    <text x="360" y="199" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Σ(xᵢ − x̄) = (−4) + (−2) + (−1) + 0 + (+7) = 0  (equilibrio perfetto)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Interpretazione meccanica della media: il punto $\bar{x} = 5$ bilancia esattamente i momenti (scarti) negativi a sinistra ($-7$) e lo scarto positivo a destra ($+7$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 150" width="720" height="150" role="img" aria-label="Effetto di un outlier sulla media aritmetica">
    <text x="360" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Sensibilità agli outlier: aggiunta di un solo valore estremo (50)</text>

    <!-- Line from 0 to 55 -> x = 60 + v*11 -->
    <line x1="60" y1="78" x2="665" y2="78" stroke="#c9d1d9" stroke-width="2"></line>
    <g font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">
      <text x="60" y="96">0</text>
      <text x="170" y="96">10</text>
      <text x="280" y="96">20</text>
      <text x="390" y="96">30</text>
      <text x="500" y="96">40</text>
      <text x="610" y="96">50</text>
    </g>

    <!-- Regular data: 10, 12, 13, 15 -->
    <circle cx="170" cy="78" r="6" fill="#58a6ff"></circle>
    <circle cx="192" cy="78" r="6" fill="#58a6ff"></circle>
    <circle cx="203" cy="78" r="6" fill="#58a6ff"></circle>
    <circle cx="225" cy="78" r="6" fill="#58a6ff"></circle>

    <!-- Outlier: 50 -->
    <circle cx="610" cy="78" r="7" fill="#f78166"></circle>
    <text x="610" y="59" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">Outlier (50)</text>

    <!-- Old mean 12.5 -> x = 197.5 -->
    <line x1="197.5" y1="45" x2="197.5" y2="112" stroke="#3fb950" stroke-width="2.2"></line>
    <text x="160" y="128" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">x̄ senza = 12,5</text>

    <!-- New mean 20 -> x = 280 -->
    <line x1="280" y1="45" x2="280" y2="112" stroke="#e3b341" stroke-width="2.2"></line>
    <text x="325" y="128" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">x̄ con outlier = 20,0</text>

    <!-- Shift arrow -->
    <line x1="201" y1="53" x2="275" y2="53" stroke="#e3b341" stroke-width="2"></line>
    <polygon points="279,53 271,48 271,58" fill="#e3b341"></polygon>
    <text x="239" y="45" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#e3b341" text-anchor="middle">+7,5!</text>
  </svg>
  <div class="visual-caption">Figura 2 — Aggiungere un solo dato anomalo ($50$) al gruppo $\{10, 12, 13, 15\}$ sposta la media da $12{,}5$ a $20{,}0$, un valore maggiore di tutti gli altri $4$ dati!</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Fare la media semplice delle medie di gruppi di numerosità diversa</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La classe A ($10$ studenti) ha media $6$ e la classe B ($30$ studenti) ha media $8$, quindi la media globale è $\frac{6+8}{2} = 7$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la classe B è tre volte più numerosa della classe A, quindi deve pesare il triplo nella media complessiva!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre l'associatività (media ponderata): $\bar{x}_{\text{tot}} = \dfrac{10 \cdot 6 + 30 \cdot 8}{10 + 30} = \dfrac{300}{40} = 7{,}5$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dividere per il numero di modalità $k$ anziché per $N$ in una tabella di frequenze</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> data la tabella $x_1=2\,(n_1=10),\; x_2=4\,(n_2=5),\; x_3=6\,(n_3=5)$, calcolare $\bar{x} = \dfrac{2 \cdot 10 + 4 \cdot 5 + 6 \cdot 5}{3}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> dividendo per $k = 3$ si otterrebbe $\frac{70}{3} \approx 23{,}3$, che viola persino la proprietà di internalità ($x_{\max} = 6$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dividi sempre per la <strong>somma delle frequenze</strong> $N = 10 + 5 + 5 = 20$: $\bar{x} = \dfrac{70}{20} = 3{,}5$. Controlla sempre che $x_{\min} \le \bar{x} \le x_{\max}$!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere la velocità media con la media aritmetica delle velocità</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Andata a $60$ km/h e ritorno (stessa strada) a $40$ km/h: velocità media $= \frac{60+40}{2} = 50$ km/h».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si percorre la <em>stessa distanza</em>, non per lo stesso tempo! Si sta molto più tempo andando a $40$ km/h che a $60$ km/h.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la velocità media è sempre $\dfrac{\text{spazio totale}}{\text{tempo totale}}$ (che a parità di spazio è la media <em>armonica</em>): $\dfrac{2}{\frac{1}{60} + \frac{1}{40}} = 48$ km/h.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare di aggiornare il denominatore quando si aggiunge o toglie un dato</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La media di $5$ voti è $6$; si aggiunge un $9$, quindi la nuova media è $6 + \frac{9 - 6}{5} = 6{,}6$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'aggiunta porta il totale dei dati da $5$ a $6$! Il denominatore è $N + 1 = 6$, non $5$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola la nuova somma ($5 \cdot 6 + 9 = 39$) e dividi per il <strong>nuovo</strong> numero di dati ($6$): $\dfrac{39}{6} = 6{,}5$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Relazione chiave anti-errore:</strong> $\sum x_i = N \cdot \bar{x}$ (trasforma ogni problema sulla media in una semplice somma!).</li>
    <li><strong>Formati:</strong> dati grezzi $\frac{1}{N}\sum x_i$; frequenze $\frac{1}{N}\sum x_i n_i = \sum x_i f_i$; classi (stima) $\sum c_i f_i$ con $c_i = \frac{l_i+u_i}{2}$.</li>
    <li><strong>Proprietà:</strong> internalità ($x_{\min} \le \bar{x} \le x_{\max}$), baricentro ($\sum(x_i-\bar{x})=0$), minimo dei quadrati, linearità ($\overline{ax+b} = a\bar{x}+b$), associatività ponderata tra gruppi.</li>
    <li><strong>Attenzione:</strong> la media è molto sensibile agli <strong>outlier</strong>, non va mai mediata ingenuamente tra gruppi di diversa ampiezza e non coincide con la velocità media a parità di spazio.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola la media aritmetica della seguente distribuzione di frequenze relativa al numero di guasti settimanali in un laboratorio (osservazione durata $N = 20$ settimane): $0$ guasti ($n=6$), $1$ guasto ($n=7$), $2$ guasti ($n=4$), $3$ guasti ($n=2$), $4$ guasti ($n=1$).</p>`,
      answer: String.raw`$\bar{x} = 1{,}25$ guasti/settimana.`,
      solution: String.raw`
<p>Calcoliamo la somma dei prodotti $x_i n_i$:</p>
$$0 \cdot 6 + 1 \cdot 7 + 2 \cdot 4 + 3 \cdot 2 + 4 \cdot 1 = 0 + 7 + 8 + 6 + 4 = 25.$$
<p>Verifica della somma delle frequenze: $6 + 7 + 4 + 2 + 1 = 20 = N$.</p>
<p>Dividiamo per $N = 20$:</p>
$$\bar{x} = \frac{25}{20} = \frac{5}{4} = 1{,}25.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un insieme di $15$ misure di lunghezza espresse in centimetri ha media aritmetica $\bar{x} = 24{,}0$ cm. Se tutte le misure vengono convertite in millimetri (moltiplicando per $10$) e a ciascuna si aggiunge un errore sistematico di correzione di $+3$ mm, qual è la nuova media?</p>`,
      answer: String.raw`$243$ mm.`,
      solution: String.raw`
<p>La trasformazione applicata a ogni dato è lineare: $y_i = 10 x_i + 3$ (con $a = 10$, $b = 3$).</p>
<p>Per la proprietà di linearità della media aritmetica non occorre conoscere i singoli $15$ valori:</p>
$$\bar{y} = 10 \bar{x} + 3 = 10 \cdot 24{,}0 + 3 = 240 + 3 = 243\text{ mm}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una classe è formata da $3$ gruppi di studio: il gruppo A ha $8$ studenti con media $6{,}5$; il gruppo B ha $12$ studenti con media $7{,}0$; il gruppo C ha $5$ studenti con media $8{,}2$. Determina la media aritmetica dell'intera classe.</p>`,
      answer: String.raw`$\bar{x}_{\text{tot}} = 7{,}08$.`,
      solution: String.raw`
<p>Applichiamo la proprietà di associatività (media ponderata delle medie dei gruppi):</p>
<ol>
  <li>Somma dei voti per gruppo:
  $S_A = 8 \cdot 6{,}5 = 52$; $S_B = 12 \cdot 7{,}0 = 84$; $S_C = 5 \cdot 8{,}2 = 41$.</li>
  <li>Somma totale e numerosità totale: $S_{\text{tot}} = 52 + 84 + 41 = 177$; $N_{\text{tot}} = 8 + 12 + 5 = 25$.</li>
  <li>Media globale: $\bar{x}_{\text{tot}} = \dfrac{177}{25} = \dfrac{708}{100} = 7{,}08$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>La media aritmetica di $6$ numeri è $14$. Quando si aggiunge un settimo numero $k$, la media sale a $15$; poi si rimuove uno dei numeri originari, uguale a $9$. Qual è la media finale dei $6$ numeri rimasti?</p>`,
      answer: String.raw`$16$.`,
      solution: String.raw`
<ol>
  <li>Somma iniziale dei $6$ numeri: $S_6 = 6 \cdot 14 = 84$.</li>
  <li>Dopo l'aggiunta di $k$ ($7$ numeri con media $15$): $S_7 = 7 \cdot 15 = 105$ (quindi $k = 105 - 84 = 21$).</li>
  <li>Rimuovendo il numero $9$, restano $6$ numeri la cui somma è $S_{\text{fin}} = 105 - 9 = 96$.</li>
  <li>Media finale: $\bar{x}_{\text{fin}} = \dfrac{96}{6} = 16$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In un esame sostenuto da $40$ studenti, la media aritmetica dei voti dei promossi è $24$ e quella dei bocciati è $12$. Sapendo che la media complessiva di tutti i $40$ studenti è $21$, quanti studenti sono stati <strong>promossi</strong>?</p>`,
      options: [
        { label: "A", text: "$10$" },
        { label: "B", text: "$20$" },
        { label: "C", text: "$25$" },
        { label: "D", text: "$30$" },
        { label: "E", text: "$32$" }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Indichiamo con $p$ il numero di promossi; allora i bocciati sono $40 - p$. Impostiamo l'equazione della somma totale ($S_{\text{tot}} = 40 \cdot 21 = 840$):</p>
$$24p + 12(40 - p) = 40 \cdot 21$$
$$24p + 480 - 12p = 840 \implies 12p = 360 \implies p = 30.$$
<p><em>Scorciatoia del baricentro (5 secondi!):</em> la media $21$ dista $+3$ dai promossi ($24$) e $-9$ dai bocciati ($12$). Il rapporto tra distanze è $1:3$, quindi il rapporto tra numerosità (inverso!) è $3:1$: su $40$ studenti, $30$ promossi e $10$ bocciati!</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($10$):</strong> trova il numero dei <em>bocciati</em> anziché quello dei promossi!</li>
    <li><strong>B ($20$):</strong> assume erroneamente che le due sottopopolazioni siano della stessa dimensione ($50\%$ e $50\%$, che darebbe media $18$).</li>
    <li><strong>C ($25$) e E ($32$):</strong> errori algebrici nella risoluzione dell'equazione lineare.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un ciclista percorre i primi $30$ km di un giro a una velocità costante di $30$ km/h e i successivi $30$ km a una velocità costante di $20$ km/h. Qual è la sua <strong>velocità media</strong> sull'intero percorso di $60$ km?</p>`,
      options: [
        { label: "A", text: "$22$ km/h" },
        { label: "B", text: "$24$ km/h" },
        { label: "C", text: "$25$ km/h" },
        { label: "D", text: "$26$ km/h" },
        { label: "E", text: "Non determinabile senza conoscere la massa del ciclista" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>La velocità media è definita dal rapporto tra spazio totale e tempo totale:</p>
<ol>
  <li>Tempo per il primo tratto: $t_1 = \dfrac{30\text{ km}}{30\text{ km/h}} = 1\text{ h}$.</li>
  <li>Tempo per il secondo tratto: $t_2 = \dfrac{30\text{ km}}{20\text{ km/h}} = 1{,}5\text{ h}$.</li>
  <li>Tempo totale: $t_{\text{tot}} = 1 + 1{,}5 = 2{,}5\text{ h}$.</li>
  <li>Velocità media: $v_m = \dfrac{60\text{ km}}{2{,}5\text{ h}} = 24\text{ km/h}$.</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($25$ km/h):</strong> la trappola classica! Fa la media aritmetica semplice $\frac{30+20}{2} = 25$, valida solo se i due <em>tempi</em> fossero uguali.</li>
    <li><strong>D ($26$ km/h):</strong> stima intuitiva erroneamente spostata verso la velocità più alta anziché verso quella a cui si viaggia più a lungo.</li>
    <li><strong>A ($22$ km/h) ed E:</strong> valori incoerenti o distrattore concettuale.</li>
  </ul>
</div>
`
    }
  ]
};
