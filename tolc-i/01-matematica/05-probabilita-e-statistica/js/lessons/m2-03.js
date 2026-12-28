window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-03"] = {
  id: "m2-03",
  sections: {
    intro: String.raw`
<p>L'<strong>istogramma</strong> è uno dei grafici più testati — e più fraintesi — del TOLC-I. A una prima occhiata somiglia a un diagramma a barre con i rettangoli incollati, ma nasconde una differenza concettuale decisiva: <strong>in un istogramma la frequenza è rappresentata dall'AREA del rettangolo, non dalla sua altezza!</strong></p>
<p>Quando tutte le classi hanno la stessa ampiezza, altezza e area sono proporzionali e la distinzione resta invisibile. Ma appena una sola classe ha ampiezza doppia o tripla (situazione classicissima nei quesiti TOLC-I), leggere l'altezza come frequenza porta a sbagliare sistematicamente il conteggio, la classe modale e persino la stima della mediana.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere nettamente un <strong>istogramma</strong> (carattere quantitativo in classi, rettangoli contigui, area $\propto$ frequenza) da un <strong>diagramma a barre</strong>.</li>
  <li>Applicare il principio <strong>area = frequenza</strong> e calcolare la <strong>densità di frequenza</strong> $d_i = \dfrac{n_i}{a_i}$ (o $\dfrac{f_i}{a_i}$).</li>
  <li>Ricostruire le frequenze assolute o relative a partire da un istogramma con <strong>classi di ampiezza disuguale</strong> e individuare la vera <strong>classe modale</strong>.</li>
  <li>Riconoscere la forma di una distribuzione (simmetrica, asimmetrica positiva/negativa, bimodale) e stimare frazioni di classe tramite interpolazione lineare uniforme.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede le lezioni <a href="#lesson/m2-01">2.1 — Frequenze assolute, relative, percentuali e cumulate</a> e <a href="#lesson/m2-02">2.2 — Lettura e interpretazione di diagrammi di frequenza</a>.</p>
`,
    theory: String.raw`
<h3>1. Differenza strutturale tra diagramma a barre e istogramma</h3>
<p>Nel diagramma a barre le modalità sono categorie separate, quindi i rettangoli sono distanziati e hanno basi arbitrarie (tutte uguali): solo l'altezza conta. Nell'<strong>istogramma</strong>, invece, rappresentiamo un <strong>carattere quantitativo raggruppato in classi adiacenti</strong> $[l_i, u_i)$: sull'asse orizzontale c'è una vera <em>scala numerica continua</em>, quindi:</p>
<ul>
  <li>I rettangoli sono <strong>adiacenti (senza spazi)</strong>, perché dove finisce una classe inizia immediatamente la successiva (eventuali «buchi» indicano una classe vuota con frequenza $0$!).</li>
  <li>La <strong>base</strong> di ciascun rettangolo è l'intervallo reale della classe, di ampiezza $a_i = u_i - l_i$.</li>
  <li>La <strong>frequenza</strong> è proporzionale all'<strong>area</strong> del rettangolo, non alla sua altezza.</li>
</ul>

<h3>2. Perché serve la densità di frequenza?</h3>
<p>Immaginiamo di raccogliere i redditi mensili in due fasce: $[1000, 1500)$ euro (ampiezza $500$) con $20$ persone, e $[1500, 3000)$ euro (ampiezza $1500$, cioè <em>tripla</em>!) con $30$ persone. Se disegnassimo due rettangoli di altezze $20$ e $30$, il secondo avrebbe un'area $3 \times 1{,}5 = 4{,}5$ volte più grande del primo — eppure contiene solo $1{,}5$ volte le persone! L'occhio verrebbe completamente ingannato.</p>
<p>Per mantenere fedele la proporzione tra superficie visiva e numerosità, sull'asse verticale si riporta la <strong>densità di frequenza</strong> $d_i = \dfrac{n_i}{a_i}$ (oppure la densità relativa $d_i^{\text{rel}} = \dfrac{f_i}{a_i}$). Così:</p>
$$\text{Area}_i = \text{base} \times \text{altezza} = a_i \cdot d_i = a_i \cdot \frac{n_i}{a_i} = n_i.$$
<p>Nell'esempio dei redditi: la prima classe ha densità $20 / 500 = 0{,}04$ persone/€, la seconda ha $30 / 1500 = 0{,}02$ persone/€ (la metà!). Visivamente il primo rettangolo è alto il doppio ma largo un terzo, e le loro aree ($20$ e $30$) rispecchiano esattamente i dati reali. Inoltre, la densità risponde alla domanda chiave: <em>«in quale intervallo i dati sono più fitti per unità di lunghezza?»</em>.</p>

<h3>3. Classi uguali vs classi disuguali e classe modale</h3>
<p>Se tutte le classi hanno la stessa ampiezza $a$ costante, allora $d_i = \frac{n_i}{a}$ è semplicemente $n_i$ diviso per la stessa costante: in questo caso particolare (e <em>solo</em> in questo!) la classe più alta è anche quella con la frequenza maggiore. Se invece le ampiezze sono diverse, la <strong>classe modale</strong> è per definizione la classe con la <strong>massima densità di frequenza</strong> $d_i$ (cioè il rettangolo più alto dell'istogramma <em>corretto</em>), che può <strong>non</strong> coincidere con la classe di frequenza assoluta $n_i$ più grande!</p>

<h3>4. Leggere la forma di un istogramma</h3>
<p>L'istogramma permette di cogliere a colpo d'occhio la <strong>forma</strong> della distribuzione:</p>
<ul>
  <li><strong>Simmetrica unimodale (a campana):</strong> un unico picco centrale con code destra e sinistra speculari.</li>
  <li><strong>Asimmetrica a destra (positiva):</strong> picco spostato a sinistra e lunga «coda» che si estende verso i valori alti (es. redditi, tempi di attesa).</li>
  <li><strong>Asimmetrica a sinistra (negativa):</strong> picco spostato a destra e coda verso i valori bassi (es. età al pensionamento, voti a un esame molto semplice).</li>
  <li><strong>Bimodale:</strong> due picchi distinti separati da un avvallamento; segnala spesso la presenza di due sottopopolazioni mescolate (es. altezze di adulti e bambini insieme).</li>
</ul>

<h3>5. Stima interna a una classe (ipotesi di uniformità)</h3>
<p>Un istogramma perde il dettaglio dei singoli valori dentro una classe: se sappiamo che $20$ persone si trovano in $[10, 20)$, non sappiamo se siano tutte vicino a $11$ o tutte vicino a $19$. Quando un quesito TOLC-I chiede di <em>stimare</em> quante osservazioni cadono in un sottointervallo $[l_i, x)$ contenuto in una classe, si assume che i dati siano <strong>distribuiti uniformemente</strong> all'interno della classe: la quota cercata è l'area del rettangolo ritagliato tra $l_i$ e $x$, cioè $d_i \cdot (x - l_i)$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Istogramma</div>
  <p>Rappresentazione grafica di una distribuzione di un carattere quantitativo suddiviso in classi contigue $[l_i, u_i)$ (di ampiezza $a_i = u_i - l_i \gt 0$), costituita da rettangoli adiacenti la cui base è $[l_i, u_i)$ e la cui <strong>area</strong> è uguale (o proporzionale) alla frequenza assoluta $n_i$ (oppure relativa $f_i$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Densità di frequenza</div>
  <p>Per ciascuna classe $[l_i, u_i)$ di ampiezza $a_i = u_i - l_i$:</p>
  <ul>
    <li><strong>Densità assoluta:</strong> $d_i = \dfrac{n_i}{a_i}$ (unità statistiche per unità di ascissa).</li>
    <li><strong>Densità relativa:</strong> $d_i^{\text{rel}} = \dfrac{f_i}{a_i}$ (frequenza relativa per unità di ascissa; l'area totale dell'istogramma vale $1$).</li>
    <li><strong>Densità percentuale:</strong> $d_i^{\%} = \dfrac{p_i}{a_i}$ (l'area totale vale $100\%$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Classe modale</div>
  <p>In una distribuzione raggruppata in classi (di ampiezza in generale diversa), si definisce <strong>classe modale</strong> la classe avente la <strong>massima densità di frequenza</strong> $d_i$. Solo quando tutte le classi hanno la stessa ampiezza essa coincide con la classe di massima frequenza assoluta $n_i$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Principio Area = Frequenza (formule dirette e inverse)</div>
  $$d_i = \frac{n_i}{a_i} \iff n_i = a_i \cdot d_i, \qquad \sum_{i=1}^{k} a_i \cdot d_i = N$$
  $$d_i^{\text{rel}} = \frac{f_i}{a_i} \iff f_i = a_i \cdot d_i^{\text{rel}}, \qquad \sum_{i=1}^{k} a_i \cdot d_i^{\text{rel}} = 1$$
  <p><em>Stima uniforme in un sottointervallo $[c, d] \subseteq [l_i, u_i)$:</em></p>
  $$n([c, d]) \approx (d - c) \cdot d_i = \frac{d - c}{u_i - l_i} \cdot n_i.$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Condizione di validità dell'altezza = frequenza</div>
  <p>È lecito riportare sull'asse verticale direttamente $n_i$ (o $f_i$) <strong>se e solo se</strong> tutte le classi hanno identica ampiezza: $a_1 = a_2 = \dots = a_k = a$. Se anche una sola classe differisce, occorre obbligatoriamente usare la densità $d_i$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Caratteristica</th>
        <th>Diagramma a barre (ortogramma)</th>
        <th>Istogramma</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Tipo di carattere</td>
        <td>Qualitativo (o discreto)</td>
        <td>Quantitativo in classi (tipicamente continuo)</td>
      </tr>
      <tr>
        <td>Posizione dei rettangoli</td>
        <td><strong>Separati</strong> da spazi uguali</td>
        <td><strong>Contigui</strong> (bordo destro = bordo sinistro successivo)</td>
      </tr>
      <tr>
        <td>Significato della base</td>
        <td>Nessun significato metrico (uguale per tutti)</td>
        <td>Ampiezza reale $a_i = u_i - l_i$ della classe</td>
      </tr>
      <tr>
        <td>Asse verticale</td>
        <td>Frequenza ($n_i$, $f_i$ o $p_i$)</td>
        <td><strong>Densità di frequenza</strong> $d_i$ (o $n_i$ solo se $a_i$ costante)</td>
      </tr>
      <tr>
        <td>Grandezza che codifica la frequenza</td>
        <td>Altezza</td>
        <td><strong>Area</strong> ($a_i \cdot d_i$)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché l'area totale dell'istogramma relativo vale $1$</div>
  <p>Siano $[l_1, u_1), \dots, [l_k, u_k)$ classi disgiunte che coprono tutti i dati, con ampiezze $a_i = u_i - l_i$ e frequenze relative $f_i$. Se la barra $i$-esima ha base $a_i$ e altezza $d_i^{\text{rel}} = \dfrac{f_i}{a_i}$, la somma delle aree di tutti i rettangoli è:</p>
  $$A_{\text{tot}} = \sum_{i=1}^{k} \text{Area}_i = \sum_{i=1}^{k} a_i \cdot d_i^{\text{rel}} = \sum_{i=1}^{k} a_i \cdot \frac{f_i}{a_i} = \sum_{i=1}^{k} f_i = 1.$$
  <p>Lo stesso calcolo con $d_i = \dfrac{n_i}{a_i}$ dà $A_{\text{tot}} = \sum n_i = N$. Questa proprietà rende l'istogramma relativo l'analogo discreto di una <strong>funzione di densità di probabilità</strong>, la cui area totale sottesa è sempre $1$! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché l'altezza $d_i$ definisce la vera classe modale</div>
  <p>Supponiamo di suddividere una classe $[20, 40)$ (ampiezza $20$, $n = 30$) in due sottoclassi uguali $[20, 30)$ e $[30, 40)$ di ampiezza $10$ ciascuna, con dati circa uniformi ($n \approx 15$ ciascuna). La frequenza assoluta crollerebbe da $30$ a $15$ solo perché abbiamo stretto l'intervallo! La <strong>densità</strong>, invece, resta invariata:</p>
  $$d([20,40)) = \frac{30}{20} = 1{,}5, \qquad d([20,30)) = \frac{15}{10} = 1{,}5, \qquad d([30,40)) = \frac{15}{10} = 1{,}5.$$
  <p>La densità è quindi <em>invariante rispetto alla scelta arbitraria della larghezza delle classi</em> su distribuzioni uniformi, a differenza della frequenza assoluta. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Calcolo delle densità con classi di ampiezza disuguale</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Le durate (in minuti) di $N = 70$ telefonate di assistenza sono raccolte in tre classi: $[0, 10)$ con $n_1 = 15$, $[10, 20)$ con $n_2 = 25$, $[20, 50)$ con $n_3 = 30$. Calcola ampiezze, densità assolute $d_i$ e individua la classe modale.</p>
    <ol class="step-list">
      <li><strong>Ampiezze:</strong> $a_1 = 10 - 0 = 10$, $a_2 = 20 - 10 = 10$, $a_3 = 50 - 20 = 30$. (La terza classe è <em>tripla</em> rispetto alle prime due!)</li>
      <li><strong>Densità assolute ($d_i = n_i / a_i$):</strong>
      <ul>
        <li>$[0, 10)$: $d_1 = \dfrac{15}{10} = 1{,}5$ chiamate/min.</li>
        <li>$[10, 20)$: $d_2 = \dfrac{25}{10} = 2{,}5$ chiamate/min.</li>
        <li>$[20, 50)$: $d_3 = \dfrac{30}{30} = 1{,}0$ chiamate/min.</li>
      </ul></li>
      <li><strong>Classe modale:</strong> la massima densità è $d_2 = 2{,}5$, quindi la classe modale è <strong>$[10, 20)$</strong> — anche se $[20, 50)$ ha la frequenza assoluta più alta ($30 \gt 25$)!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Lettura inversa di un istogramma (da densità a frequenze)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un istogramma relativo ai tempi di attesa (in secondi) presenta tre rettangoli: $[0, 20)$ con altezza $d_1^{\text{rel}} = 0{,}010$; $[20, 40)$ con altezza $d_2^{\text{rel}} = 0{,}025$; $[40, 100)$ con altezza $h$ incognita. Sapendo che il campione è formato da $N = 200$ clienti, determina $h$ e il numero di clienti che hanno atteso almeno $40$ secondi.</p>
    <ol class="step-list">
      <li>Ricordiamo che in un istogramma <em>relativo</em> la somma delle aree deve essere uguale a $1$:
      $$f_1 = a_1 \cdot d_1^{\text{rel}} = 20 \cdot 0{,}010 = 0{,}20 \quad (20\%).$$
      $$f_2 = a_2 \cdot d_2^{\text{rel}} = 20 \cdot 0{,}025 = 0{,}50 \quad (50\%).$$</li>
      <li>Per differenza troviamo la frequenza relativa (area) del terzo rettangolo:
      $$f_3 = 1 - (0{,}20 + 0{,}50) = 0{,}30 \quad (30\%).$$</li>
      <li>Calcoliamo l'altezza incognita $h = d_3^{\text{rel}}$ dividendo l'area per la base $a_3 = 100 - 40 = 60$:
      $$h = \frac{0{,}30}{60} = 0{,}005.$$</li>
      <li>Numero di clienti con attesa $\ge 40$ s: $n_3 = f_3 \cdot N = 0{,}30 \cdot 200 = 60$ clienti.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Stima per interpolazione lineare e classe mediana</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Nell'istogramma dell'Esempio 1 ($[0,10): n_1=15$; $[10,20): n_2=25$; $[20,50): n_3=30$; totale $N = 70$), supponi che i dati siano distribuiti uniformemente all'interno di ciascuna classe. Stima quante telefonate sono durate <strong>almeno $35$ minuti</strong> e qual è la frazione di telefonate con durata compresa tra $14$ e $26$ minuti.</p>
    <ol class="step-list">
      <li><strong>Durata $\ge 35$ min:</strong> il valore $35$ cade esattamente a metà della classe $[20, 50)$ (che va da $20$ a $50$, ampiezza $30$). L'intervallo $[35, 50)$ ha lunghezza $50 - 35 = 15$, con densità $d_3 = 1{,}0$ chiamata/min:
      $$n([35, 50)) \approx 15 \cdot 1{,}0 = 15 \text{ telefonate}.$$</li>
      <li><strong>Durata tra $14$ e $26$ min:</strong> l'intervallo $[14, 26]$ attraversa il confine $20$, quindi si spezza in due rettangoli:
      <ul>
        <li>$[14, 20) \subset [10, 20)$: base $= 6$, densità $d_2 = 2{,}5 \implies 6 \cdot 2{,}5 = 15$ telefonate.</li>
        <li>$[20, 26] \subset [20, 50)$: base $= 6$, densità $d_3 = 1{,}0 \implies 6 \cdot 1{,}0 = 6$ telefonate.</li>
      </ul></li>
      <li><strong>Totale stimato in $[14, 26]$:</strong> $15 + 6 = 21$ telefonate su $70$, cioè $\dfrac{21}{70} = 0{,}30 = 30\%$ del totale!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 255" width="720" height="255" role="img" aria-label="Confronto tra istogramma errato con altezze uguali a n_i e istogramma corretto con densità di frequenza">
    <!-- Left: WRONG histogram (height = n_i) -->
    <text x="185" y="24" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">✗ Errato: altezza = frequenza nᵢ</text>
    <text x="185" y="40" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Area di [20,50) distorta (sembra enorme!)</text>

    <line x1="65" y1="205" x2="320" y2="205" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="65" y1="205" x2="65" y2="56" stroke="#c9d1d9" stroke-width="2"></line>
    <g font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="end">
      <text x="58" y="209">0</text>
      <text x="58" y="164">10</text>
      <text x="58" y="119">20</text>
      <text x="58" y="74">30</text>
    </g>
    <!-- Scale x: 1 unit = 4.6 px from x=75; scale y: 1 unit = 4.5 px -->
    <rect x="75" y="137.5" width="46" height="67.5" fill="rgba(247, 129, 102, 0.35)" stroke="#f78166" stroke-width="1.5"></rect>
    <text x="98" y="132" font-family="ui-monospace, monospace" font-size="10" fill="#f78166" text-anchor="middle">15</text>

    <rect x="121" y="92.5" width="46" height="112.5" fill="rgba(247, 129, 102, 0.35)" stroke="#f78166" stroke-width="1.5"></rect>
    <text x="144" y="87" font-family="ui-monospace, monospace" font-size="10" fill="#f78166" text-anchor="middle">25</text>

    <rect x="167" y="70" width="138" height="135" fill="rgba(247, 129, 102, 0.55)" stroke="#f78166" stroke-width="2"></rect>
    <text x="236" y="64" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="middle">30 (falso picco!)</text>

    <g font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">
      <text x="75" y="222">0</text>
      <text x="121" y="222">10</text>
      <text x="167" y="222">20</text>
      <text x="305" y="222">50</text>
    </g>

    <!-- Divider -->
    <line x1="360" y1="22" x2="360" y2="238" stroke="#30363d" stroke-width="1" stroke-dasharray="4,4"></line>

    <!-- Right: CORRECT histogram (height = d_i = n_i / a_i) -->
    <text x="540" y="24" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">✓ Corretto: altezza = densità dᵢ = nᵢ / aᵢ</text>
    <text x="540" y="40" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Area = frequenza esatta (classe modale: [10, 20))</text>

    <line x1="420" y1="205" x2="675" y2="205" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="420" y1="205" x2="420" y2="56" stroke="#c9d1d9" stroke-width="2"></line>
    <g font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="end">
      <text x="413" y="209">0</text>
      <text x="413" y="159">1,0</text>
      <text x="413" y="109">2,0</text>
      <text x="413" y="64">3,0</text>
    </g>
    <!-- Scale y: 1 unit d = 50 px -->
    <rect x="430" y="130" width="46" height="75" fill="rgba(88, 166, 255, 0.35)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="453" y="124" font-family="ui-monospace, monospace" font-size="10" fill="#58a6ff" text-anchor="middle">1,5</text>
    <text x="453" y="172" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#e6edf3" text-anchor="middle">n=15</text>

    <rect x="476" y="80" width="46" height="125" fill="rgba(63, 185, 80, 0.42)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="499" y="74" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#3fb950" text-anchor="middle">2,5</text>
    <text x="499" y="148" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#e6edf3" text-anchor="middle">n=25</text>

    <rect x="522" y="155" width="138" height="50" fill="rgba(57, 197, 207, 0.32)" stroke="#39c5cf" stroke-width="1.8"></rect>
    <text x="591" y="149" font-family="ui-monospace, monospace" font-size="10" fill="#39c5cf" text-anchor="middle">1,0</text>
    <text x="591" y="185" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#e6edf3" text-anchor="middle">n = 30</text>

    <g font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">
      <text x="430" y="222">0</text>
      <text x="476" y="222">10</text>
      <text x="522" y="222">20</text>
      <text x="660" y="222">50</text>
    </g>
    <text x="545" y="242" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">durata (minuti)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Dati dell'Esempio 1 ($N=70$). Solo l'istogramma con densità di frequenza $d_i$ conserva la proporzione corretta tra aree e frequenze e rivela la vera classe modale $[10, 20)$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 148" width="720" height="148" role="img" aria-label="Quattro forme tipiche di istogrammi: simmetrico, asimmetrico a destra, asimmetrico a sinistra e bimodale">
    <!-- 1. Simmetrico -->
    <g transform="translate(15, 10)">
      <line x1="15" y1="100" x2="150" y2="100" stroke="#c9d1d9" stroke-width="1.5"></line>
      <rect x="25" y="84" width="22" height="16" fill="rgba(88,166,255,0.4)" stroke="#58a6ff"></rect>
      <rect x="47" y="58" width="22" height="42" fill="rgba(88,166,255,0.4)" stroke="#58a6ff"></rect>
      <rect x="69" y="28" width="22" height="72" fill="rgba(88,166,255,0.65)" stroke="#58a6ff"></rect>
      <rect x="91" y="58" width="22" height="42" fill="rgba(88,166,255,0.4)" stroke="#58a6ff"></rect>
      <rect x="113" y="84" width="22" height="16" fill="rgba(88,166,255,0.4)" stroke="#58a6ff"></rect>
      <text x="82" y="122" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Simmetrico</text>
    </g>

    <!-- 2. Asimmetrico a destra -->
    <g transform="translate(190, 10)">
      <line x1="15" y1="100" x2="150" y2="100" stroke="#c9d1d9" stroke-width="1.5"></line>
      <rect x="25" y="36" width="22" height="64" fill="rgba(63,185,80,0.6)" stroke="#3fb950"></rect>
      <rect x="47" y="26" width="22" height="74" fill="rgba(63,185,80,0.7)" stroke="#3fb950"></rect>
      <rect x="69" y="58" width="22" height="42" fill="rgba(63,185,80,0.4)" stroke="#3fb950"></rect>
      <rect x="91" y="78" width="22" height="22" fill="rgba(63,185,80,0.4)" stroke="#3fb950"></rect>
      <rect x="113" y="90" width="22" height="10" fill="rgba(63,185,80,0.4)" stroke="#3fb950"></rect>
      <text x="82" y="122" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">Asimm. a destra (+)</text>
    </g>

    <!-- 3. Asimmetrico a sinistra -->
    <g transform="translate(365, 10)">
      <line x1="15" y1="100" x2="150" y2="100" stroke="#c9d1d9" stroke-width="1.5"></line>
      <rect x="25" y="90" width="22" height="10" fill="rgba(227,179,65,0.4)" stroke="#e3b341"></rect>
      <rect x="47" y="78" width="22" height="22" fill="rgba(227,179,65,0.4)" stroke="#e3b341"></rect>
      <rect x="69" y="58" width="22" height="42" fill="rgba(227,179,65,0.4)" stroke="#e3b341"></rect>
      <rect x="91" y="26" width="22" height="74" fill="rgba(227,179,65,0.7)" stroke="#e3b341"></rect>
      <rect x="113" y="36" width="22" height="64" fill="rgba(227,179,65,0.6)" stroke="#e3b341"></rect>
      <text x="82" y="122" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">Asimm. a sinistra (−)</text>
    </g>

    <!-- 4. Bimodale -->
    <g transform="translate(540, 10)">
      <line x1="15" y1="100" x2="150" y2="100" stroke="#c9d1d9" stroke-width="1.5"></line>
      <rect x="25" y="72" width="22" height="28" fill="rgba(210,168,255,0.4)" stroke="#d2a8ff"></rect>
      <rect x="47" y="30" width="22" height="70" fill="rgba(210,168,255,0.65)" stroke="#d2a8ff"></rect>
      <rect x="69" y="80" width="22" height="20" fill="rgba(210,168,255,0.4)" stroke="#d2a8ff"></rect>
      <rect x="91" y="34" width="22" height="66" fill="rgba(210,168,255,0.65)" stroke="#d2a8ff"></rect>
      <rect x="113" y="76" width="22" height="24" fill="rgba(210,168,255,0.4)" stroke="#d2a8ff"></rect>
      <text x="82" y="122" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">Bimodale (2 picchi)</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 2 — Morfologie tipiche degli istogrammi. Il verso dell'asimmetria prende sempre il nome della <strong>coda più lunga</strong>, non del picco!</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Leggere l'altezza al posto dell'area con classi di ampiezza disuguale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il rettangolo $[20, 40)$ è alto $2$ e $[0, 10)$ è alto $3$, quindi ci sono più dati in $[0, 10)$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la base di $[20, 40)$ è $20$ (doppia!), quindi la sua area è $20 \cdot 2 = 40$, mentre quella di $[0, 10)$ è $10 \cdot 3 = 30$: ci sono più osservazioni in $[20, 40)$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> moltiplica sempre <strong>base $\times$ altezza</strong> ($a_i \cdot d_i$) per confrontare le frequenze di due classi.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scegliere la classe modale guardando $n_i$ invece della densità $d_i$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La classe $[40, 100)$ contiene $50$ persone e la classe $[20, 30)$ ne contiene $20$, quindi la classe modale è $[40, 100)$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $[40, 100)$ è larga $60$ (densità $50/60 \approx 0{,}83$), mentre $[20, 30)$ è larga $10$ (densità $20/10 = 2{,}0$): i dati sono molto più concentrati in $[20, 30)$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola sempre $d_i = n_i / a_i$ prima di dichiarare la classe modale quando le ampiezze differiscono.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere la direzione dell'asimmetria</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il picco è spostato verso sinistra, quindi la distribuzione è asimmetrica a sinistra».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nella convenzione statistica universale, la direzione dell'asimmetria si nomina guardando da che lato si allunga la <strong>coda</strong> dei valori estremi.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> coda lunga verso destra ($+$) $\Rightarrow$ <strong>asimmetria a destra (positiva)</strong>; coda lunga verso sinistra ($-$) $\Rightarrow$ <strong>asimmetria a sinistra (negativa)</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ricavare valori puntuali esatti da un istogramma</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se la classe $[10, 20)$ ha frequenza $12$, allora il valore $15$ è uscito esattamente $1{,}2$ volte / almeno una persona ha preso $15$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il raggruppamento in classi perde l'informazione individuale: tutte le $12$ osservazioni potrebbero essere uguali a $10{,}5$ oppure tutte uguali a $19{,}8$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> da un istogramma si deducono esattamente <em>solo</em> le frequenze delle intere classi (e delle loro unioni); i valori in sottointervalli sono sempre <strong>stime</strong> sotto ipotesi di uniformità.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Nell'<strong>istogramma</strong> le classi quantitative sono adiacenti (nessuno spazio) e la frequenza corrisponde all'<strong>AREA</strong> del rettangolo, mai semplicemente all'altezza.</li>
    <li><strong>Densità di frequenza:</strong> $d_i = \dfrac{n_i}{a_i}$ (area totale $= N$) oppure $d_i^{\text{rel}} = \dfrac{f_i}{a_i}$ (area totale $= 1$).</li>
    <li>Usare direttamente $n_i$ sull'asse verticale è corretto <strong>solo</strong> quando tutte le classi hanno la stessa ampiezza.</li>
    <li>La <strong>classe modale</strong> è sempre quella con la <strong>densità massima</strong> $d_i$.</li>
    <li>La <strong>forma</strong> (simmetrica, asimmetrica a destra/sinistra, bimodale) si legge guardando picchi e <em>code</em>; sotto ipotesi di uniformità si stima la frequenza di un sottointervallo moltiplicandone la lunghezza per $d_i$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Completa il calcolo delle densità di frequenza assolute $d_i$ e trova la classe modale per la seguente distribuzione di punteggi: $[0, 20): n_1 = 24$; $[20, 30): n_2 = 22$; $[30, 50): n_3 = 30$; $[50, 60): n_4 = 14$.</p>`,
      answer: String.raw`$d_1 = 1{,}2$, $d_2 = 2{,}2$, $d_3 = 1{,}5$, $d_4 = 1{,}4$; classe modale $[20, 30)$.`,
      solution: String.raw`
<ol>
  <li>$[0, 20)$: ampiezza $a_1 = 20 \implies d_1 = \frac{24}{20} = 1{,}2$.</li>
  <li>$[20, 30)$: ampiezza $a_2 = 10 \implies d_2 = \frac{22}{10} = 2{,}2$.</li>
  <li>$[30, 50)$: ampiezza $a_3 = 20 \implies d_3 = \frac{30}{20} = 1{,}5$.</li>
  <li>$[50, 60)$: ampiezza $a_4 = 10 \implies d_4 = \frac{14}{10} = 1{,}4$.</li>
</ol>
<p>La densità massima è $d_2 = 2{,}2$, quindi la classe modale è <strong>$[20, 30)$</strong> (nonostante $[30, 50)$ abbia più osservazioni totali, $30 \gt 22$).</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un istogramma a densità assoluta è formato da tre rettangoli: $[0, 5)$ di altezza $4$, $[5, 15)$ di altezza $3$, $[15, 35)$ di altezza $1{,}5$. Qual è la numerosità totale $N$ della popolazione rappresentata e quale percentuale cade in $[5, 15)$?</p>`,
      answer: String.raw`$N = 80$; percentuale in $[5, 15)$ pari al $37{,}5\%$.`,
      solution: String.raw`
<ol>
  <li>Area 1: $n_1 = (5 - 0) \cdot 4 = 20$.</li>
  <li>Area 2: $n_2 = (15 - 5) \cdot 3 = 30$.</li>
  <li>Area 3: $n_3 = (35 - 15) \cdot 1{,}5 = 20 \cdot 1{,}5 = 30$.</li>
  <li>Totale: $N = 20 + 30 + 30 = 80$.</li>
  <li>Percentuale in $[5, 15)$: $\dfrac{30}{80} \cdot 100\% = 37{,}5\%$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un istogramma con frequenze <em>relative</em> riporta quattro classi: $[10, 20)$ con $d_1^{\text{rel}} = 0{,}015$; $[20, 30)$ con $d_2^{\text{rel}} = 0{,}035$; $[30, 50)$ con $d_3^{\text{rel}} = 0{,}015$; $[50, 70)$ con densità $h$ incognita. Trova $h$ e, sapendo che $N = 400$, stima quante osservazioni sono minori di $25$ (assumendo distribuzione uniforme nelle classi).</p>`,
      answer: String.raw`$h = 0{,}010$; stima di osservazioni $\lt 25$ pari a $130$.`,
      solution: String.raw`
<ol>
  <li>Calcoliamo le aree (frequenze relative) delle prime tre classi:
  $f_1 = 10 \cdot 0{,}015 = 0{,}15$; $f_2 = 10 \cdot 0{,}035 = 0{,}35$; $f_3 = 20 \cdot 0{,}015 = 0{,}30$.</li>
  <li>Poiché la somma delle aree vale $1$: $f_4 = 1 - (0{,}15 + 0{,}35 + 0{,}30) = 0{,}20$.</li>
  <li>La base della quarta classe è $a_4 = 70 - 50 = 20$, quindi $h = d_4^{\text{rel}} = \dfrac{0{,}20}{20} = 0{,}010$.</li>
  <li>Per la quota sotto $25$: tutta la classe $[10, 20)$ ($f_1 = 0{,}15$) più metà della classe $[20, 30)$ ($5 \cdot 0{,}035 = 0{,}175$). Somma relativa $= 0{,}15 + 0{,}175 = 0{,}325$.</li>
  <li>Su $N = 400$ osservazioni: $0{,}325 \cdot 400 = 130$ osservazioni stimate.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Spiega con un esempio numerico perché un istogramma disegnato con classi $[0, 10)$, $[10, 20)$ e $[20, 40)$ aventi frequenze $n_1 = 10$, $n_2 = 18$, $n_3 = 24$ potrebbe risultare <strong>erroneamente classificato</strong> come «crescente» da chi non usa la densità, e determina la forma reale della distribuzione corretta.</p>`,
      answer: String.raw`Le densità reali sono $1{,}0$, $1{,}8$, $1{,}2$: la distribuzione è unimodale con picco in $[10, 20)$ e non crescente.`,
      solution: String.raw`
<ol>
  <li>Guardando solo le frequenze assolute si vede $10 \lt 18 \lt 24$, che sembra suggerire una crescita continua verso destra.</li>
  <li>Calcolando le densità $d_i = n_i / a_i$:
  <ul>
    <li>$[0, 10)$: $d_1 = 10 / 10 = 1{,}0$.</li>
    <li>$[10, 20)$: $d_2 = 18 / 10 = 1{,}8$.</li>
    <li>$[20, 40)$: $d_3 = 24 / 20 = 1{,}2$.</li>
  </ul></li>
  <li>La sequenza corretta delle altezze è $1{,}0 \to 1{,}8 \to 1{,}2$: la distribuzione <strong>raggiunge il picco nella classe centrale $[10, 20)$</strong> e poi scende verso destra (lieve asimmetria positiva, poiché la coda destra è più lunga).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In un istogramma relativo alle altezze (in cm) di alcuni studenti, la classe $[160, 170)$ contiene $18$ studenti ed è rappresentata da un rettangolo alto $9$ quadretti. La classe $[170, 190)$ è rappresentata da un rettangolo alto $6$ quadretti. Quanti studenti appartengono alla classe $[170, 190)$?</p>`,
      options: [
        { label: "A", text: "$12$" },
        { label: "B", text: "$18$" },
        { label: "C", text: "$24$" },
        { label: "D", text: "$27$" },
        { label: "E", text: "$36$" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>In un istogramma corretto le frequenze sono proporzionali alle <strong>aree</strong> ($a_i \times \text{altezza}$):</p>
<ol>
  <li>Classe $[160, 170)$: base $a_1 = 10$ cm, altezza $h_1 = 9$ quadretti $\implies \text{Area}_1 = 10 \cdot 9 = 90$ unità d'area, corrispondenti a $18$ studenti.</li>
  <li>Quindi ogni $1$ studente corrisponde a $\dfrac{90}{18} = 5$ unità d'area (oppure: $1$ unità d'area $= 0{,}2$ studenti).</li>
  <li>Classe $[170, 190)$: base $a_2 = 20$ cm, altezza $h_2 = 6$ quadretti $\implies \text{Area}_2 = 20 \cdot 6 = 120$ unità d'area.</li>
  <li>Studenti in $[170, 190)$: $\dfrac{120}{5} = 24$ studenti.</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($12$):</strong> confronta solo le altezze ($6$ vs $9$: $\frac{6}{9}\cdot 18 = 12$), ignorando che la base di $[170,190)$ è doppia!</li>
    <li><strong>E ($36$):</strong> raddoppia erroneamente $18$ guardando solo la base doppia senza tener conto dell'altezza minore ($6 \lt 9$).</li>
    <li><strong>D ($27$):</strong> sbaglia la proporzione invertendo il rapporto delle altezze ($\frac{9}{6}\cdot 18 = 27$).</li>
    <li><strong>B ($18$):</strong> assume erroneamente la stessa frequenza della prima classe.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Dall'istogramma dei tempi di consegna (in giorni) di un servizio di spedizioni si legge che la distribuzione presenta un picco netto nella classe $[1, 2)$ e una coda che si estende progressivamente fino alla classe $[10, 15)$. Quale delle seguenti affermazioni è <strong>sicuramente vera</strong>?</p>`,
      options: [
        { label: "A", text: "La distribuzione è asimmetrica a sinistra (negativa)." },
        { label: "B", text: "La classe $[10, 15)$ contiene certamente il maggior numero assoluto di spedizioni." },
        { label: "C", text: "La distribuzione è asimmetrica a destra (positiva)." },
        { label: "D", text: "Almeno una spedizione ha impiegato esattamente $12$ giorni." },
        { label: "E", text: "Tutte le classi dell'istogramma devono avere la stessa ampiezza." }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Un picco netto a sinistra (valori bassi $[1,2)$) accompagnato da una coda che si allunga verso i valori alti $[10,15)$ definisce esattamente una distribuzione <strong>asimmetrica a destra (positiva)</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> confonde il lato del picco con il lato della coda (errore classico!).</li>
    <li><strong>B:</strong> una coda decrescente ha densità bassa; anche se la classe è larga, non è affatto garantito che abbia la frequenza assoluta massima.</li>
    <li><strong>D:</strong> un istogramma non permette mai di garantire la presenza di un singolo valore esatto ($12$) dentro una classe $[10, 15)$.</li>
    <li><strong>E:</strong> falsissima — anzi $[1,2)$ ha ampiezza $1$ e $[10,15)$ ha ampiezza $5$!</li>
  </ul>
</div>
`
    }
  ]
};
