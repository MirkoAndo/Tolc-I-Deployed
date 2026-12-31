window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-06"] = {
  id: "m5-06",
  sections: {
    intro: String.raw`
<p>Un <strong>circuito elettrico</strong> è un percorso chiuso in cui almeno un generatore mantiene una differenza di potenziale e permette a una corrente continua di scorrere attraverso uno o più utilizzatori (resistori, lampadine, motori). Questa lezione mette insieme tutte le conoscenze di elettrostatica e corrente per risolvere qualsiasi rete elementare presente nel TOLC-I.</p>
<p>Impariamo a distinguere <strong>generatore ideale e reale</strong> ($\Delta V = \mathcal{E} - rI$), a semplificare rapidamente <strong>resistori in serie e in parallelo</strong>, ad applicare le due <strong>leggi di Kirchhoff</strong> (ai nodi e alle maglie) e a collegare correttamente <strong>amperometro</strong> e <strong>voltmetro</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere <strong>forza elettromotrice ($\mathcal{E}$)</strong> e tensione ai morsetti di un <strong>generatore reale</strong> ($\Delta V = \mathcal{E} - rI$).</li>
  <li>Calcolare la <strong>resistenza equivalente</strong> in serie, in parallelo e in reti miste, utilizzando i partitori di tensione e corrente.</li>
  <li>Applicare la <strong>1ª legge di Kirchhoff (nodi)</strong> e la <strong>2ª legge di Kirchhoff (maglie)</strong>.</li>
  <li>Indicare come inserire correttamente <strong>amperometro</strong> (in <em>serie</em>, $R \approx 0$) e <strong>voltmetro</strong> (in <em>parallelo</em>, $R \approx \infty$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 5.3, 5.4 e 5.5: differenza di potenziale, contrasto tra regole dei condensatori e dei resistori, leggi di Ohm e potenza elettrica.</p>
`,
    theory: String.raw`
<h3>1. Generatore ideale e reale: f.e.m. e resistenza interna</h3>
<p>Una batteria o generatore trasforma energia chimica/meccanica in energia elettrica per spingere le cariche «contro» il campo interno dal polo $-$ al polo $+$. La <strong>forza elettromotrice (f.e.m., $\mathcal{E}$)</strong> — attenzione: nonostante il nome è una <em>tensione</em>, misurata in <strong>volt</strong>! — è il lavoro compiuto dal generatore per unità di carica ($\mathcal{E} = W/q$), uguale alla d.d.p. a circuito <em>aperto</em> ($I = 0$).</p>
<p>Un <strong>generatore ideale</strong> mantiene sempre $\Delta V = \mathcal{E}$ ai suoi morsetti. Un <strong>generatore reale</strong> possiede invece una piccola <em>resistenza interna $r$</em> in serie: quando eroga corrente $I$, la tensione effettiva ai morsetti scende a <strong>$\Delta V = \mathcal{E} - r\,I$</strong>. Collegato a un carico esterno $R$, la corrente è $I = \dfrac{\mathcal{E}}{R + r}$.</p>

<h3>2. Resistori in serie e in parallelo</h3>
<ul>
  <li><strong>In serie</strong> (uno dietro l'altro lungo lo stesso ramo senza nodi intermedi): sono attraversati dalla <strong>stessa corrente $I$</strong>, mentre le tensioni si sommano ($\Delta V = \Delta V_1 + \Delta V_2$). Vale <strong>$R_{\text{eq}} = R_1 + R_2 + \dots$</strong> (sempre <em>maggiore</em> della singola resistenza più grande!).</li>
  <li><strong>In parallelo</strong> (collegati tra la stessa coppia di nodi): sono sottoposti alla <strong>stessa tensione $\Delta V$</strong>, mentre le correnti si sommano ($I = I_1 + I_2$). Vale <strong>$\dfrac{1}{R_{\text{eq}}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$</strong> (sempre <em>minore</em> della singola resistenza più piccola!).</li>
</ul>
<p><strong>Cortocircuito:</strong> se si collega un filo ideale ($R \approx 0$) in parallelo a un resistore $R$, tutta la corrente devia nel filo di resistenza nulla e il resistore viene escluso (corrente zero su $R$).</p>

<h3>3. Le due leggi di Kirchhoff</h3>
<p>Quando una rete non è riducibile a sole serie e paralleli (es. circuiti con più batterie), si applicano le leggi di Kirchhoff:</p>
<ul>
  <li><strong>1ª legge (legge dei nodi — conservazione della carica):</strong> in ogni nodo del circuito la somma delle correnti entranti è uguale alla somma delle correnti uscenti ($\sum I_{\text{in}} = \sum I_{\text{out}}$).</li>
  <li><strong>2ª legge (legge delle maglie — conservazione dell'energia):</strong> lungo qualunque percorso chiuso (maglia), la somma algebrica di tutte le variazioni di potenziale (f.e.m. dei generatori e cadute $-RI$ sui resistori) è rigorosamente nulla ($\sum \Delta V = 0$).</li>
</ul>

<h3>4. Amperometro e voltmetro</h3>
<ul>
  <li>L'<strong>amperometro</strong> misura la corrente $I$ che attraversa un ramo: va inserito in <strong>serie</strong> e deve avere una <strong>resistenza interna bassissima ($R_A \approx 0$)</strong> per non alterare la corrente misurata.</li>
  <li>Il <strong>voltmetro</strong> misura la differenza di potenziale $\Delta V$ tra due punti: va inserito in <strong>parallelo</strong> e deve avere una <strong>resistenza interna altissima ($R_V \approx \infty$)</strong> per non deviare corrente dal circuito.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Forza elettromotrice ($\mathcal{E}$)</div>
  <p>La <strong>forza elettromotrice</strong> di un generatore è il rapporto $\mathcal{E} = \dfrac{W}{q}$ tra il lavoro compiuto sulle cariche interne per portarle dal polo $-$ al polo $+$ e la carica spostata. Unità SI: <strong>volt ($\text{V}$)</strong>. Coincide con la tensione ai morsetti a circuito aperto ($I = 0$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Nodo e maglia</div>
  <p>Un <strong>nodo</strong> è un punto di congiunzione in cui convergono tre o più conduttori. Una <strong>maglia</strong> è qualsiasi percorso conduttore chiuso che parte e ritorna allo stesso nodo senza passare due volte per lo stesso nodo intermedio.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Amperometro e voltmetro ideali</div>
  <p>Un <strong>amperometro ideale</strong> (in serie) ha resistenza nulla ($R_A = 0$); un <strong>voltmetro ideale</strong> (in parallelo) ha resistenza infinita ($R_V = \infty$, assorbe corrente nulla).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule operative per circuiti in corrente continua</div>
  <ul>
    <li><strong>Generatore reale con carico $R$:</strong> $I = \dfrac{\mathcal{E}}{R + r}$, $\quad \Delta V_{\text{morsetti}} = \mathcal{E} - r\,I = R\,I$.</li>
    <li><strong>Resistori in serie (stessa $I$):</strong> $R_{\text{eq}} = R_1 + R_2 + \dots + R_n$ (uguali: $nR$).</li>
    <li><strong>Resistori in parallelo (stessa $\Delta V$):</strong> $\dfrac{1}{R_{\text{eq}}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$
      <ul>
        <li>2 resistori: $R_{\text{eq}} = \dfrac{R_1 R_2}{R_1 + R_2}$.</li>
        <li>$n$ resistori uguali $R$: $R_{\text{eq}} = \dfrac{R}{n}$.</li>
      </ul>
    </li>
    <li><strong>Partitore di tensione (2 resistori in serie):</strong> $\Delta V_1 = \Delta V_{\text{tot}}\,\dfrac{R_1}{R_1 + R_2}$.</li>
    <li><strong>Partitore di corrente (2 resistori in parallelo):</strong> $I_1 = I_{\text{tot}}\,\dfrac{R_2}{R_1 + R_2}$ (<em>più corrente passa nel ramo meno resistivo!</em>).</li>
    <li><strong>Kirchhoff:</strong> Nodi $\sum I_{\text{in}} = \sum I_{\text{out}}$; $\quad$ Maglie $\sum \Delta V = 0$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formule di serie e parallelo dei resistori</div>
  <ul>
    <li><strong>Serie:</strong> la corrente $I$ è identica in ogni resistore. Per la 2ª legge di Kirchhoff: $\Delta V = \Delta V_1 + \Delta V_2 = R_1 I + R_2 I = (R_1 + R_2)I$. Definendo $R_{\text{eq}} = \Delta V/I$ si ottiene $R_{\text{eq}} = R_1 + R_2$.</li>
    <li><strong>Parallelo:</strong> la d.d.p. $\Delta V$ è identica su ogni ramo. Per la 1ª legge di Kirchhoff: $I = I_1 + I_2 = \frac{\Delta V}{R_1} + \frac{\Delta V}{R_2} = \Delta V\left(\frac{1}{R_1} + \frac{1}{R_2}\right)$. Dividendo per $\Delta V$ si ottiene $\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2}$. $\square$</li>
  </ul>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Partitore di corrente in due rami paralleli</div>
  <p>In parallelo i due rami condividono la stessa tensione: $R_1 I_1 = R_2 I_2$, quindi $I_2 = I_1 \frac{R_1}{R_2}$. Sostituendo nella legge dei nodi $I_{\text{tot}} = I_1 + I_2$:</p>
  $$I_{\text{tot}} = I_1\left(1 + \frac{R_1}{R_2}\right) = I_1\,\frac{R_1 + R_2}{R_2} \implies I_1 = I_{\text{tot}}\,\frac{R_2}{R_1 + R_2}.$$
  <p>Si noti l'inversione al numeratore: sul ramo $R_1$ compare $R_2$! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Generatore reale e caduta di tensione interna</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una batteria ha f.e.m. $\mathcal{E} = 12\,\text{V}$ e resistenza interna $r = 1{,}0\,\Omega$. Viene collegata a una lampadina di resistenza $R = 5{,}0\,\Omega$. Calcola la corrente circolante e la tensione effettiva ai morsetti della batteria.</p>
    <ol class="step-list">
      <li>La resistenza totale della maglia è $R + r = 5{,}0 + 1{,}0 = 6{,}0\,\Omega$.</li>
      <li>Corrente nel circuito:
      $$I = \frac{\mathcal{E}}{R + r} = \frac{12}{6{,}0} = 2{,}0\,\text{A}.$$</li>
      <li>Tensione effettiva ai morsetti (minore di $\mathcal{E}$ a causa di $r$!):
      $$\Delta V = \mathcal{E} - rI = 12 - 1{,}0 \cdot 2{,}0 = 10\,\text{V}.$$
      (Verifica sul carico esterno: $\Delta V = RI = 5{,}0 \cdot 2{,}0 = 10\,\text{V}$.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Rete mista con partizione di corrente</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un resistore $R_1 = 2\,\Omega$ è in <strong>serie</strong> con il parallelo formato da $R_2 = 6\,\Omega$ e $R_3 = 3\,\Omega$. Il tutto è collegato a un generatore ideale da $12\,\text{V}$. Determina $R_{\text{eq}}$, la corrente totale $I_{\text{tot}}$ e la corrente $I_3$ che attraversa $R_3$.</p>
    <ol class="step-list">
      <li>Parallelo tra $R_2$ e $R_3$:
      $$R_{23} = \frac{6 \cdot 3}{6 + 3} = \frac{18}{9} = 2\,\Omega.$$</li>
      <li>Serie con $R_1$: $R_{\text{eq}} = 2 + 2 = 4\,\Omega$.</li>
      <li>Corrente totale: $I_{\text{tot}} = \dfrac{12}{4} = 3{,}0\,\text{A}$.</li>
      <li>Tensione sul parallelo: $\Delta V_{23} = R_{23} I_{\text{tot}} = 2 \cdot 3{,}0 = 6{,}0\,\text{V}$. Corrente su $R_3$:
      $$I_3 = \frac{\Delta V_{23}}{R_3} = \frac{6{,}0}{3} = 2{,}0\,\text{A}$$
      (e $I_2 = 6/6 = 1{,}0\,\text{A}$; verifica nodo: $1{,}0 + 2{,}0 = 3{,}0\,\text{A}$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Applicazione di Kirchhoff a una maglia con due batterie</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due batterie ideali ($\mathcal{E}_1 = 15\,\text{V}$ e $\mathcal{E}_2 = 6\,\text{V}$) sono collegate in <strong>opposizione</strong> (polo $+$ contro polo $+$) in un'unica maglia chiusa con due resistori $R_1 = 2\,\Omega$ e $R_2 = 1\,\Omega$. Calcola il modulo e il verso della corrente nel circuito.</p>
    <ol class="step-list">
      <li>Poiché $\mathcal{E}_1 > \mathcal{E}_2$, scegliamo il verso di percorrenza della maglia concorde al polo $+$ di $\mathcal{E}_1$.</li>
      <li>Applichiamo la 2ª legge di Kirchhoff ($\sum \Delta V = 0$): partiamo da $\mathcal{E}_1$ ($+15\,\text{V}$), incontriamo $R_1$ ($-2I$), incontriamo $\mathcal{E}_2$ dal polo $+$ al $-$ ($-6\,\text{V}$) e poi $R_2$ ($-1I$):
      $$15 - 2I - 6 - I = 0 \implies 9 = 3I \implies I = 3{,}0\,\text{A}.$$</li>
      <li>Il segno positivo conferma che la corrente scorre nel verso imposto da $\mathcal{E}_1$ (quindi entra nel polo $+$ di $\mathcal{E}_2$, ricaricandola!).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 215" width="740" height="215" role="img" aria-label="Circuito elettrico misto con generatore, amperometro in serie, voltmetro in parallelo e resistori">
    <!-- Main loop wires -->
    <line x1="90" y1="54" x2="650" y2="54" stroke="#c9d1d9" stroke-width="2.2"></line>
    <line x1="90" y1="54" x2="90" y2="174" stroke="#c9d1d9" stroke-width="2.2"></line>
    <line x1="90" y1="174" x2="650" y2="174" stroke="#c9d1d9" stroke-width="2.2"></line>
    <line x1="650" y1="54" x2="650" y2="174" stroke="#c9d1d9" stroke-width="2.2"></line>

    <!-- Battery on left (x=90) -->
    <rect x="74" y="96" width="32" height="36" fill="#0d1117"></rect>
    <line x1="72" y1="104" x2="108" y2="104" stroke="#f78166" stroke-width="3.2"></line>
    <line x1="80" y1="120" x2="100" y2="120" stroke="#58a6ff" stroke-width="3.2"></line>
    <text x="58" y="108" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#f78166" text-anchor="end">+</text>
    <text x="58" y="126" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="end">−</text>
    <text x="56" y="148" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="end">E</text>

    <!-- Ammeter A in series on top wire (x=210) -->
    <circle cx="210" cy="54" r="17" fill="#1c2128" stroke="#3fb950" stroke-width="2.2"></circle>
    <text x="210" y="59" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">A</text>
    <text x="210" y="28" font-family="system-ui, sans-serif" font-size="10.5" fill="#3fb950" text-anchor="middle">Amperometro (serie, R≈0)</text>

    <!-- Resistor R1 in series on top wire (x=340..420) -->
    <rect x="340" y="42" width="80" height="24" rx="4" fill="#1c2128" stroke="#e3b341" stroke-width="2"></rect>
    <text x="380" y="58" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">R₁</text>

    <!-- Parallel block R2 & R3 on right -->
    <rect x="500" y="42" width="80" height="24" rx="4" fill="#1c2128" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="540" y="58" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">R₂</text>
    <!-- lower branch R3 -->
    <line x1="470" y1="54" x2="470" y2="112" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="470" y1="112" x2="610" y2="112" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="610" y1="54" x2="610" y2="112" stroke="#c9d1d9" stroke-width="2"></line>
    <rect x="500" y="100" width="80" height="24" rx="4" fill="#1c2128" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="540" y="116" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">R₃</text>

    <!-- Voltmeter V in parallel across R1 -->
    <line x1="316" y1="54" x2="316" y2="112" stroke="#d2a8ff" stroke-width="1.8" stroke-dasharray="4,3"></line>
    <line x1="316" y1="112" x2="444" y2="112" stroke="#d2a8ff" stroke-width="1.8" stroke-dasharray="4,3"></line>
    <line x1="444" y1="54" x2="444" y2="112" stroke="#d2a8ff" stroke-width="1.8" stroke-dasharray="4,3"></line>
    <circle cx="380" cy="112" r="16" fill="#1c2128" stroke="#d2a8ff" stroke-width="2.2"></circle>
    <text x="380" y="117" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#d2a8ff" text-anchor="middle">V</text>
    <text x="380" y="144" font-family="system-ui, sans-serif" font-size="10.5" fill="#d2a8ff" text-anchor="middle">Voltmetro (parallelo, R≈∞)</text>

    <!-- Nodes -->
    <circle cx="470" cy="54" r="4" fill="#e3b341"></circle>
    <circle cx="610" cy="54" r="4" fill="#e3b341"></circle>
    <text x="370" y="198" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">R_eq = R₁ + (R₂·R₃)/(R₂+R₃)   ·   I = E / R_eq</text>
  </svg>
  <div class="visual-caption">Figura 1 — Schema completo di un circuito misto con corretta inserzione di amperometro (in serie) e voltmetro (in parallelo).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 150" width="720" height="150" role="img" aria-label="Schema riassuntivo delle due leggi di Kirchhoff ai nodi e alle maglie">
    <rect x="24" y="18" width="320" height="114" rx="8" fill="#1c2128" stroke="#39c5cf" stroke-width="1.5"></rect>
    <text x="184" y="44" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">1ª Legge (NODI)</text>
    <text x="184" y="76" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Σ I_entranti = Σ I_uscenti</text>
    <text x="184" y="106" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Conservazione della carica elettrica</text>

    <rect x="376" y="18" width="320" height="114" rx="8" fill="#1c2128" stroke="#e3b341" stroke-width="1.5"></rect>
    <text x="536" y="44" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e3b341" text-anchor="middle">2ª Legge (MAGLIE)</text>
    <text x="536" y="76" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Σ ΔV_lungo_maglia = 0</text>
    <text x="536" y="106" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Conservazione dell'energia</text>
  </svg>
  <div class="visual-caption">Figura 2 — Le due leggi di Kirchhoff e i rispettivi principi di conservazione fisica sottostanti.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che la resistenza equivalente in parallelo sia sempre tra $R_{\min}$ e $R_{\max}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare il parallelo tra $4\,\Omega$ e $12\,\Omega$ e stimarlo attorno a $6$–$8\,\Omega$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> aprire un nuovo ramo in parallelo offre una strada aggiuntiva alla corrente, riducendo <em>sempre</em> la resistenza totale al di sotto di quella più piccola!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> nel parallelo $R_{\text{eq}} < \min(R_1, R_2, \dots)$ (qui $\frac{4\cdot 12}{4+12} = 3\,\Omega < 4\,\Omega$!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare la connessione di amperometro e voltmetro</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> collegare l'amperometro in parallelo ai capi di una lampadina e il voltmetro in serie.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'amperometro ($R \approx 0$) in parallelo crea un <strong>cortocircuito</strong> che può danneggiare il circuito; il voltmetro ($R \approx \infty$) in serie <strong>interrompe</strong> quasi del tutto la corrente!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> <strong>A</strong>mperometro in <strong>serie</strong> ($R_A \approx 0$); <strong>V</strong>oltmetro in <strong>parallelo</strong> ($R_V \approx \infty$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che la corrente «si consumi» passando in una resistenza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Prima di una lampadina scorre una corrente di $2\,\text{A}$, dopo la lampadina ne esce solo $1\,\text{A}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> violerebbe la conservazione della carica elettrica! A diminuire attraversando la lampadina è il <em>potenziale</em> (cioè l'energia per unità di carica), <strong>mai</strong> la corrente.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la corrente che entra in un resistore in serie è esattamente uguale a quella che esce.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere i collegamenti domestici (serie vs parallelo)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> pensare che gli elettrodomestici di casa siano collegati in serie tra loro.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se fossero in serie, spegnendo una lampada si spegnerebbe tutto il resto della casa e la tensione $230\,\text{V}$ si dividerebbe tra gli apparecchi!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> tutti gli apparecchi domestici sono in <strong>parallelo</strong> alla tensione costante di $230\,\text{V}$ (mentre fusibili e interruttori sono in <em>serie</em>).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Generatore reale:</strong> $\Delta V = \mathcal{E} - rI$, con $I = \mathcal{E}/(R + r)$. La f.e.m. $\mathcal{E}$ si misura in volt.</li>
    <li><strong>Serie (stessa $I$):</strong> $R_{\text{eq}} = R_1 + R_2 + \dots$ ($> \max R_i$).</li>
    <li><strong>Parallelo (stessa $\Delta V$):</strong> $1/R_{\text{eq}} = 1/R_1 + 1/R_2 + \dots$ ($< \min R_i$; 2 uguali: $R/2$; $n$ uguali: $R/n$).</li>
    <li><strong>Kirchhoff:</strong> nodi $\sum I_{\text{in}} = \sum I_{\text{out}}$ (carica); maglie $\sum \Delta V = 0$ (energia).</li>
    <li><strong>Strumenti:</strong> amperometro in <em>serie</em> ($R \approx 0$); voltmetro in <em>parallelo</em> ($R \approx \infty$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Tre resistori di valore $R_1 = 4\,\Omega$, $R_2 = 6\,\Omega$ e $R_3 = 12\,\Omega$ sono collegati: (a) tutti in serie; (b) tutti in parallelo. Calcola la resistenza equivalente in entrambi i casi.</p>`,
      answer: String.raw`(a) $22\,\Omega$; (b) $2\,\Omega$.`,
      solution: String.raw`
<ol>
  <li><strong>Serie:</strong> $R_s = 4 + 6 + 12 = 22\,\Omega$.</li>
  <li><strong>Parallelo:</strong> $\dfrac{1}{R_p} = \dfrac{1}{4} + \dfrac{1}{6} + \dfrac{1}{12} = \dfrac{3 + 2 + 1}{12} = \dfrac{6}{12} = \dfrac{1}{2} \implies R_p = 2\,\Omega$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Una batteria con f.e.m. $\mathcal{E} = 9{,}0\,\text{V}$ e resistenza interna $r = 0{,}5\,\Omega$ eroga una corrente $I = 2{,}0\,\text{A}$. Quanto vale la tensione ai morsetti della batteria e qual è la resistenza del carico esterno?</p>`,
      answer: String.raw`$\Delta V = 8{,}0\,\text{V}$; $R = 4{,}0\,\Omega$.`,
      solution: String.raw`
<ol>
  <li>$\Delta V = \mathcal{E} - rI = 9{,}0 - 0{,}5 \cdot 2{,}0 = 8{,}0\,\text{V}$.</li>
  <li>$R = \dfrac{\Delta V}{I} = \dfrac{8{,}0}{2{,}0} = 4{,}0\,\Omega$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un circuito è composto da un generatore ideale da $24\,\text{V}$ collegato in serie a un resistore $R_1 = 4\,\Omega$ e a un blocco parallelo formato da $R_2 = 12\,\Omega$ e $R_3 = 6\,\Omega$. Calcola la potenza dissipata dal solo resistore $R_2$.</p>`,
      answer: String.raw`$P_2 = 12\,\text{W}$.`,
      solution: String.raw`
<ol>
  <li>$R_{23} = \dfrac{12 \cdot 6}{12 + 6} = \dfrac{72}{18} = 4\,\Omega$.</li>
  <li>$R_{\text{eq}} = R_1 + R_{23} = 4 + 4 = 8\,\Omega \implies I_{\text{tot}} = \dfrac{24}{8} = 3{,}0\,\text{A}$.</li>
  <li>Tensione ai capi del blocco parallelo: $\Delta V_{23} = R_{23} I_{\text{tot}} = 4 \cdot 3{,}0 = 12\,\text{V}$.</li>
  <li>Potenza su $R_2$: $P_2 = \dfrac{(\Delta V_{23})^2}{R_2} = \dfrac{12^2}{12} = 12\,\text{W}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un nodo di un circuito entrano una corrente $I_1 = 3{,}5\,\text{A}$ e una corrente $I_2 = 2{,}0\,\text{A}$, mentre escono una corrente $I_3 = 1{,}8\,\text{A}$ e una corrente incognita $I_4$. Calcola $I_4$ e indica quale legge fisica hai applicato.</p>`,
      answer: String.raw`$I_4 = 3{,}7\,\text{A}$ (1ª legge di Kirchhoff, conservazione della carica).`,
      solution: String.raw`
<p>Per la <strong>1ª legge di Kirchhoff ai nodi</strong> (conservazione della carica):</p>
$$I_1 + I_2 = I_3 + I_4 \implies 3{,}5 + 2{,}0 = 1{,}8 + I_4 \implies I_4 = 5{,}5 - 1{,}8 = 3{,}7\,\text{A}.$$
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un circuito ha due lampadine identiche collegate in <strong>parallelo</strong> a una batteria ideale. Che cosa accade alla <strong>corrente totale</strong> erogata dalla batteria e alla <strong>luminosità</strong> della prima lampadina se la seconda lampadina si brucia (si apre il suo ramo)?</p>`,
      options: [
        { label: "A", text: String.raw`La corrente totale dimezza e la prima lampadina resta ugualmente luminosa` },
        { label: "B", text: String.raw`La corrente totale raddoppia e la prima lampadina diventa più luminosa` },
        { label: "C", text: String.raw`Si spengono entrambe le lampadine` },
        { label: "D", text: String.raw`La corrente totale resta costante e la luminosità della prima raddoppia` },
        { label: "E", text: String.raw`La corrente totale dimezza e la prima lampadina dimezza la sua luminosità` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Con batteria ideale in parallelo, ogni lampadina vede sempre la tensione costante $\Delta V$ della batteria. Prima del guasto: $R_{\text{eq}} = R/2$ e $I_{\text{tot}} = 2\,\Delta V/R$. Dopo che la seconda si brucia: $R_{\text{eq}}' = R$ e $I_{\text{tot}}' = \Delta V/R$ (la corrente totale <strong>dimezza</strong>), mentre sulla prima lampadina continuano a cadere la stessa $\Delta V$ e la stessa corrente $\Delta V/R$ (luminosità <strong>invariata</strong>) (opzione <strong>A</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B e D:</strong> suppongono che la corrente della lampadina bruciata «si riversi» sulla prima (falso con batteria ideale a $\Delta V$ costante!).</li>
    <li><strong>C:</strong> descrive un collegamento in <em>serie</em>, non in parallelo.</li>
    <li><strong>E:</strong> confonde la corrente totale con la corrente nel singolo ramo rimasto intatto.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per misurare simultaneamente la corrente che attraversa un resistore $R$ e la differenza di potenziale ai suoi capi senza perturbare significativamente il circuito, come devono essere collegati l'amperometro (A) e il voltmetro (V)?</p>`,
      options: [
        { label: "A", text: String.raw`A in parallelo ($R_A$ molto alta) e V in serie ($R_V$ molto bassa)` },
        { label: "B", text: String.raw`A in serie ($R_A$ molto bassa) e V in parallelo ($R_V$ molto alta)` },
        { label: "C", text: String.raw`Entrambi in serie con resistenze molto alte` },
        { label: "D", text: String.raw`Entrambi in parallelo con resistenze molto basse` },
        { label: "E", text: String.raw`A in serie ($R_A$ molto alta) e V in parallelo ($R_V$ molto bassa)` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>L'<strong>amperometro</strong> va in <strong>serie</strong> con resistenza interna bassissima ($R_A \approx 0$) per lasciar passare tutta la corrente senza introdurre cadute di tensione. Il <strong>voltmetro</strong> va in <strong>parallelo</strong> con resistenza interna altissima ($R_V \approx \infty$) per non assorbire corrente (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> inverte esattamente sia i collegamenti sia le resistenze interne.</li>
    <li><strong>C, D ed E:</strong> altererebbero gravemente il funzionamento del circuito o provocherebbero un cortocircuito.</li>
  </ul>
</div>
`
    }
  ]
};
