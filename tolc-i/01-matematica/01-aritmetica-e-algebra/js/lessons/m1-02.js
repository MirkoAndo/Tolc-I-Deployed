window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-02"] = {
  id: "m1-02",
  sections: {
    intro: String.raw`
<p>Gran parte degli errori di calcolo nel TOLC-I non deriva da lacune sui logaritmi o sulle disequazioni, ma da sviste sulle <strong>proprietà elementari delle operazioni</strong>: un segno meno davanti a una parentesi, una potenza confusa tra $(-3)^2$ e $-3^2$, un'addizione eseguita prima di una moltiplicazione, oppure la divisione per zero mascherata in una formula letterale.</p>
<p>Questa lezione fissa con rigore la struttura algebrica delle quattro operazioni in $\mathbb{R}$ (che forma un <em>campo ordinato</em>), l'ordine di precedenza, la regola dei segni e le proprietà che giustificano ogni futura manipolazione algebrica.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Padroneggiare le proprietà commutativa, associativa, distributiva, gli elementi neutri e gli inversi in $\mathbb{R}$.</li>
  <li>Comprendere perché sottrazione e divisione non sono né commutative né associative, ma si riconducono a somma e prodotto.</li>
  <li>Applicare senza errori la gerarchia delle operazioni e lo scioglimento delle parentesi con segno $+$ o $-$.</li>
  <li>Applicare la regola dei segni e la legge di annullamento del prodotto.</li>
  <li>Giustificare formalmente perché la divisione per zero è impossibile (e perché $0:0$ è indeterminata).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede la conoscenza degli insiemi numerici $\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}$ e della loro chiusura rispetto alle operazioni (Lezione 1.1).</p>
`,
    theory: String.raw`
<h3>1. Le due operazioni primitive e le due inverse</h3>
<p>In algebra moderna le operazioni fondamentali su $\mathbb{R}$ sono in realtà <strong>due</strong>: l'<strong>addizione</strong> ($+$) e la <strong>moltiplicazione</strong> ($\cdot$). Sottrazione e divisione non sono operazioni «separate», ma derivano direttamente dalle prime due:</p>
<ul>
  <li><strong>Sottrarre</strong> $b$ da $a$ significa <em>sommare l'opposto</em> di $b$: $a - b := a + (-b)$.</li>
  <li><strong>Dividere</strong> $a$ per $b$ (con $b \neq 0$) significa <em>moltiplicare per il reciproco</em> di $b$: $a : b := a \cdot b^{-1} = a \cdot \dfrac{1}{b}$.</li>
</ul>
<p>Questo cambio di prospettiva è preziosissimo nel calcolo rapido: permette di spostare i termini di una somma algebrica portandosi dietro il loro segno, e di gestire quozienti complessi come prodotti di reciproci.</p>

<h3>2. Le proprietà di campo di $\mathbb{R}$</h3>
<p>Addizione e moltiplicazione godono delle proprietà <strong>commutativa</strong> (l'ordine non conta) e <strong>associativa</strong> (il raggruppamento non conta), possiedono ciascuna un <strong>elemento neutro</strong> ($0$ per la somma, $1$ per il prodotto) e un elemento inverso (l'opposto $-a$ per la somma, il reciproco $1/a$ per il prodotto se $a \neq 0$). Il ponte tra le due operazioni è la <strong>proprietà distributiva</strong> della moltiplicazione rispetto all'addizione, che sta alla base sia dello sviluppo delle parentesi sia del raccoglimento a fattor comune.</p>
<p>Al contrario, la <strong>sottrazione</strong> e la <strong>divisione</strong> non sono né commutative ($5 - 2 \neq 2 - 5$) né associative ($(10 - 4) - 2 = 4 \neq 10 - (4 - 2) = 8$). Inoltre la divisione è distributiva solo <em>a destra</em> (dividere una somma per un numero), ma <strong>non a sinistra</strong> (dividere un numero per una somma).</p>

<h3>3. Precedenza delle operazioni e gestione del segno meno</h3>
<p>Per evitare ambiguità senza dover riempire ogni espressione di parentesi, esiste una convenzione universale di priorità: prima le <strong>parentesi</strong> (dalle più interne alle più esterne), poi <strong>potenze e radici</strong>, poi <strong>moltiplicazioni e divisioni</strong> (da sinistra a destra), infine <strong>addizioni e sottrazioni</strong> (da sinistra a destra).</p>
<p>Una fonte tipica di errori è il simbolo unario «$-$» davanti a una potenza o a una parentesi. L'espressione $-a^2$ significa $-(a^2)$ perché l'elevamento a potenza ha precedenza sul segno meno! Per elevare al quadrato un numero negativo occorre racchiuderlo tra parentesi: $(-a)^2 = a^2$.</p>

<h3>4. Il ruolo speciale dello zero e la legge di annullamento del prodotto</h3>
<p>Lo zero è l'elemento neutro dell'addizione e l'<strong>elemento assorbente</strong> della moltiplicazione ($a \cdot 0 = 0$ per ogni $a \in \mathbb{R}$). Da ciò discende una delle leggi più usate dell'algebra (fondamentale per risolvere equazioni): la <strong>legge di annullamento del prodotto</strong>, secondo cui un prodotto vale zero <em>se e solo se</em> almeno uno dei suoi fattori è zero. Questa proprietà non vale per nessun altro numero: se $a\cdot b = 6$, non è affatto necessario che $a=6$ o $b=6$!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Opposto e reciproco</div>
  <ul>
    <li>Per ogni $a \in \mathbb{R}$, l'<strong>opposto</strong> (o inverso additivo) è l'unico numero $-a \in \mathbb{R}$ tale che $a + (-a) = 0$. L'opposto di $0$ è $0$.</li>
    <li>Per ogni $a \in \mathbb{R}\setminus\{0\}$, il <strong>reciproco</strong> (o inverso moltiplicativo) è l'unico numero $a^{-1} = \dfrac{1}{a} \in \mathbb{R}$ tale che $a \cdot a^{-1} = 1$. Lo $0$ <strong>non</strong> possiede reciproco.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Assiomi di campo (proprietà fondamentali in $\mathbb{R}$)</div>
  <p>Per ogni $a, b, c \in \mathbb{R}$ valgono:</p>
  <ul>
    <li><strong>Commutativa:</strong> $a + b = b + a$ e $a \cdot b = b \cdot a$.</li>
    <li><strong>Associativa:</strong> $(a + b) + c = a + (b + c)$ e $(a \cdot b) \cdot c = a \cdot (b \cdot c)$.</li>
    <li><strong>Elemento neutro:</strong> $a + 0 = a$ e $a \cdot 1 = a$.</li>
    <li><strong>Distributiva (moltiplicazione su addizione):</strong> $a \cdot (b + c) = a \cdot b + a \cdot c$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Elemento assorbente e quoziente euclideo</div>
  <ul>
    <li>Il numero $0$ è <strong>elemento assorbente</strong> della moltiplicazione: $\forall a \in \mathbb{R},\; a \cdot 0 = 0 \cdot a = 0$.</li>
    <li>Dati $a \in \mathbb{Z}$ e $b \in \mathbb{N}\setminus\{0\}$, esistono e sono unici due interi $q$ (<em>quoziente</em>) e $r$ (<em>resto</em>) tali che $a = b \cdot q + r$ con $0 \le r \lt b$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Proprietà invariantiva di sottrazione e divisione</div>
  <ul>
    <li><strong>Sottrazione:</strong> $a - b = (a + c) - (b + c) = (a - c) - (b - c)$ per ogni $c \in \mathbb{R}$.</li>
    <li><strong>Divisione:</strong> $\dfrac{a}{b} = \dfrac{a \cdot c}{b \cdot c} = \dfrac{a : c}{b : c}$ per ogni $b \neq 0$ e <strong>$c \neq 0$</strong>.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Distributività della divisione (destra valida, sinistra NO)</div>
  <ul>
    <li><strong>Valida (a destra):</strong> $\dfrac{a + b}{c} = \dfrac{a}{c} + \dfrac{b}{c}$ per ogni $c \neq 0$.</li>
    <li><strong>NON valida (a sinistra):</strong> in generale $\dfrac{a}{b + c} \neq \dfrac{a}{b} + \dfrac{a}{c}$. Esempio: $\dfrac{1}{2+2} = \dfrac{1}{4}$, mentre $\dfrac{1}{2} + \dfrac{1}{2} = 1$.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regola dei segni, opposti e legge di annullamento</div>
  <ul>
    <li>$(+) \cdot (+) = (+)$, $\quad (-) \cdot (-) = (+)$, $\quad (+) \cdot (-) = (-)$, $\quad (-) \cdot (+) = (-)$ (stessa regola per la divisione con divisore $\neq 0$).</li>
    <li><strong>Opposto di una somma:</strong> $-(a + b) = -a - b$ e $-(a - b) = -a + b$.</li>
    <li><strong>Opposto di un prodotto:</strong> $-(a \cdot b) = (-a)\cdot b = a\cdot(-b)$ (<em>attenzione:</em> non si cambia il segno a entrambi i fattori, altrimenti si ottiene $+ab$!).</li>
    <li><strong>Legge di annullamento del prodotto:</strong> $a \cdot b = 0 \iff a = 0 \lor b = 0$.</li>
    <li><strong>Divisione e zero:</strong> $\dfrac{0}{b} = 0$ per $b \neq 0$; $\dfrac{a}{0}$ ($a \neq 0$) è <strong>impossibile</strong>; $\dfrac{0}{0}$ è <strong>indeterminata</strong>.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Priorità</th>
        <th>Operazione / Costrutto</th>
        <th>Direzione a parità di priorità</th>
        <th>Esempio chiarificatore</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1°</strong></td>
        <td>Parentesi $(\,)$, $[\,]$, $\{\,\}$ e linee di frazione</td>
        <td>Dalle più interne alle più esterne</td>
        <td>$2 \cdot (3 + 4) = 2 \cdot 7 = 14$</td>
      </tr>
      <tr>
        <td><strong>2°</strong></td>
        <td>Potenze e radici</td>
        <td>Da destra a sinistra per potenze annidate: $2^{3^2} = 2^9$</td>
        <td>$-3^2 = -(3^2) = -9$</td>
      </tr>
      <tr>
        <td><strong>3°</strong></td>
        <td>Moltiplicazioni e divisioni</td>
        <td>Da sinistra a destra</td>
        <td>$12 : 3 \cdot 2 = 4 \cdot 2 = 8$</td>
      </tr>
      <tr>
        <td><strong>4°</strong></td>
        <td>Addizioni e sottrazioni</td>
        <td>Da sinistra a destra</td>
        <td>$10 - 3 + 2 = 7 + 2 = 9$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché «meno per meno fa più» ($(-a)(-b) = ab$)</div>
  <p>Non è un capriccio convenzionale, ma una conseguenza obbligata degli assiomi di campo (in particolare della proprietà distributiva).</p>
  <ol>
    <li>Mostriamo prima che $a \cdot 0 = 0$: poiché $0 = 0 + 0$, per distributività $a\cdot 0 = a\cdot(0+0) = a\cdot 0 + a\cdot 0$. Sottraendo $a\cdot 0$ da entrambi i membri otteniamo $0 = a\cdot 0$.</li>
    <li>Mostriamo poi che $a \cdot (-b) = -(ab)$: si ha $ab + a(-b) = a(b + (-b)) = a\cdot 0 = 0$. Quindi $a(-b)$ è proprio l'opposto di $ab$, cioè $a(-b) = -(ab)$. Analogamente $(-a)b = -(ab)$.</li>
    <li>Infine consideriamo $S = (-a)(-b) + (-a)b$. Raccogliendo $(-a)$ per distributività:
    $$S = (-a)\cdot(-b + b) = (-a)\cdot 0 = 0.$$
    Ma sappiamo dal passo 2 che $(-a)b = -(ab)$, quindi $(-a)(-b) + (-(ab)) = 0$. Sommando $ab$ a entrambi i membri otteniamo:
    $$(-a)(-b) = ab. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché non si può dividere per $0$</div>
  <p>Per definizione, dire che $a : b = q$ significa che $q$ è l'<strong>unico</strong> numero reale tale che $b \cdot q = a$. Poniamo $b = 0$:</p>
  <ul>
    <li><strong>Caso $a \neq 0$:</strong> cerchiamo $q$ tale che $0 \cdot q = a$. Ma per ogni $q \in \mathbb{R}$, $0 \cdot q = 0 \neq a$. Nessun numero soddisfa la richiesta $\Rightarrow$ operazione <strong>impossibile</strong>.</li>
    <li><strong>Caso $a = 0$:</strong> cerchiamo $q$ tale che $0 \cdot q = 0$. <em>Qualsiasi</em> numero reale $q$ la soddisfa, quindi il risultato non è unico $\Rightarrow$ forma <strong>indeterminata</strong>.</li>
  </ul>
  <p>In entrambi i casi la divisione per $0$ non definisce un'operazione valida in $\mathbb{R}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Espressione con priorità e potenze di segno</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il valore di $E = -2^2 + (-2)^2 - 18 : 3 \cdot 2 + 5 \cdot (-3 + 1)$.</p>
    <ol class="step-list">
      <li>Calcoliamo le potenze e la parentesi: $-2^2 = -4$ (il segno meno è fuori dalla potenza); $(-2)^2 = +4$ (il segno meno è dentro la parentesi); $-3 + 1 = -2$.</li>
      <li>Sostituendo: $E = -4 + 4 - 18 : 3 \cdot 2 + 5 \cdot (-2)$.</li>
      <li>Eseguiamo divisione e moltiplicazione rispettando l'ordine da sinistra a destra: $18 : 3 \cdot 2 = 6 \cdot 2 = 12$; $5 \cdot (-2) = -10$.</li>
      <li>Sommiamo i termini rimasti: $E = -4 + 4 - 12 - 10 = -22$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Calcolo mentale rapido tramite proprietà distributiva</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola senza colonna $M = 37 \cdot 48 + 37 \cdot 53 - 37$.</p>
    <ol class="step-list">
      <li>Riconosciamo l'ultimo termine come $37 \cdot 1$ (elemento neutro della moltiplicazione): $M = 37 \cdot 48 + 37 \cdot 53 - 37 \cdot 1$.</li>
      <li>Applichiamo la proprietà distributiva «al contrario» (raccoglimento a fattor comune): $M = 37 \cdot (48 + 53 - 1)$.</li>
      <li>Semplifichiamo la parentesi: $48 + 53 - 1 = 101 - 1 = 100$.</li>
      <li>Risultato immediato: $M = 37 \cdot 100 = 3700$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Dedurre il segno di un'espressione con parametri</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Siano $a, b, c \in \mathbb{R}\setminus\{0\}$ tali che $a \lt 0$, $b \gt 0$ e $a \cdot c \gt 0$. Stabilisci il segno di $P = \dfrac{(-a)^3 \cdot b^2}{c \cdot (-b)}$.</p>
    <ol class="step-list">
      <li>Da $a \lt 0$ e $a \cdot c \gt 0$, per la regola dei segni deduciamo che $c$ deve essere concorde con $a$, quindi $c \lt 0$.</li>
      <li>Analizziamo il segno di ciascun fattore al numeratore:
        <ul>
          <li>Poiché $a \lt 0$, si ha $-a \gt 0$, dunque $(-a)^3 \gt 0$.</li>
          <li>Poiché $b \neq 0$, si ha $b^2 \gt 0$.</li>
        </ul>
        Il numeratore è quindi positivo ($+$).</li>
      <li>Analizziamo il denominatore: $c \lt 0$ e $-b \lt 0$ (poiché $b \gt 0$). Il prodotto di due numeri negativi è positivo: $c \cdot (-b) \gt 0$.</li>
      <li>Il quoziente tra due quantità positive è <strong>strettamente positivo</strong>: $P \gt 0$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 220" width="700" height="220" role="img" aria-label="Schema piramidale dell'ordine di precedenza delle operazioni matematiche">
    <text x="350" y="26" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#e6edf3" text-anchor="middle">Gerarchia di precedenza delle operazioni (dall'alto al basso)</text>

    <!-- Level 1 -->
    <rect x="210" y="42" width="280" height="36" rx="6" fill="#58a6ff"></rect>
    <text x="350" y="65" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#0d1117" text-anchor="middle">1. Parentesi ( ) → [ ] → { }</text>

    <line x1="350" y1="78" x2="350" y2="90" stroke="#8b949e" stroke-width="2"></line>

    <!-- Level 2 -->
    <rect x="165" y="90" width="370" height="36" rx="6" fill="#39c5cf"></rect>
    <text x="350" y="113" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#0d1117" text-anchor="middle">2. Potenze e radici   (−3² ≠ (−3)²)</text>

    <line x1="350" y1="126" x2="350" y2="138" stroke="#8b949e" stroke-width="2"></line>

    <!-- Level 3 -->
    <rect x="120" y="138" width="460" height="36" rx="6" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="350" y="161" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#58a6ff" text-anchor="middle">3. Moltiplicazioni e divisioni   (da sinistra → a destra)</text>

    <line x1="350" y1="174" x2="350" y2="186" stroke="#8b949e" stroke-width="2"></line>

    <!-- Level 4 -->
    <rect x="75" y="186" width="550" height="28" rx="6" fill="#21262d" stroke="#c9d1d9" stroke-width="1.5"></rect>
    <text x="350" y="205" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">4. Addizioni e sottrazioni   (da sinistra → a destra)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Ordine canonico di calcolo. Quando due operazioni hanno lo stesso livello (es. $:$ e $\cdot$, oppure $-$ e $+$), si esegue sempre per prima quella più a sinistra.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 165" width="640" height="165" role="img" aria-label="Modello geometrico della proprietà distributiva a(b+c) = ab + ac">
    <text x="320" y="24" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Modello geometrico della proprietà distributiva: a·(b + c) = a·b + a·c</text>
    <!-- Rectangle ab -->
    <rect x="130" y="54" width="230" height="84" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
    <!-- Rectangle ac -->
    <rect x="360" y="54" width="150" height="84" fill="rgba(57, 197, 207, 0.11)" stroke="#39c5cf" stroke-width="2"></rect>
    <!-- Labels -->
    <text x="112" y="101" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#c9d1d9" text-anchor="end">a</text>
    <text x="245" y="46" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="middle">b</text>
    <text x="435" y="46" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#39c5cf" text-anchor="middle">c</text>
    <text x="245" y="101" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#58a6ff" text-anchor="middle">Area = a·b</text>
    <text x="435" y="101" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#39c5cf" text-anchor="middle">Area = a·c</text>
    <line x1="130" y1="150" x2="510" y2="150" stroke="#c9d1d9" stroke-width="1.5"></line>
    <text x="320" y="162" font-family="system-ui, sans-serif" font-size="12.5" font-weight="600" fill="#9aa4b2" text-anchor="middle">Base totale = b + c   →   Area totale = a·(b + c)</text>
  </svg>
  <div class="visual-caption">Figura 2 — L'area del rettangolo grande si calcola come $a(b+c)$ oppure sommando le aree dei due rettangoli affiancati $ab + ac$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere $-a^2$ con $(-a)^2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $-5^2 = 25$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la potenza ha priorità sul segno meno unario; in $-5^2$ la base della potenza è $5$, non $-5$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $-5^2 = -(5^2) = -25$; invece $(-5)^2 = (-5)\cdot(-5) = +25$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Eseguire $24 : 4 \cdot 2$ moltiplicando prima $4 \cdot 2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $24 : 4 \cdot 2 = 24 : 8 = 3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> divisione e moltiplicazione hanno la stessa priorità e non sono associative tra loro; si procede <em>da sinistra a destra</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $24 : 4 \cdot 2 = (24 : 4) \cdot 2 = 6 \cdot 2 = 12$. (Si avrebbe $3$ solo se ci fossero le parentesi $24 : (4 \cdot 2)$.)</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Applicare la distributività a sinistra nella divisione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\dfrac{12}{2 + 4} = \dfrac{12}{2} + \dfrac{12}{4} = 6 + 3 = 9$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la divisione è distributiva solo quando la somma sta al <em>numeratore</em>, mai quando sta al <em>denominatore</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola prima il denominatore: $\dfrac{12}{2+4} = \dfrac{12}{6} = 2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Cambiare segno a entrambi i fattori di un prodotto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $-3(x - 2) = (-3)(-x + 2)$ oppure $-(2x)(3y) = (-2x)(-3y)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> distribuire un segno meno su entrambi i fattori di un prodotto equivale a moltiplicare per $(-1)\cdot(-1) = +1$, alterando il segno dell'espressione.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> applica il segno meno a <em>uno solo</em> dei fattori: $-(2x)(3y) = -6xy$, e $-3(x - 2) = -3x + 6$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Addizione e moltiplicazione in $\mathbb{R}$ sono commutative, associative, hanno elementi neutri ($0$ e $1$), inversi (opposto $-a$ e reciproco $1/a$ se $a\neq 0$) e sono legate dalla proprietà distributiva.</li>
    <li>Sottrazione e divisione equivalgono rispettivamente a sommare l'opposto e moltiplicare per il reciproco; non sono né commutative né associative.</li>
    <li>La gerarchia di calcolo è: parentesi $\to$ potenze/radici $\to$ moltiplicazioni e divisioni (sx $\to$ dx) $\to$ addizioni e sottrazioni (sx $\to$ dx).</li>
    <li>$-a^2 = -(a^2)$ è sempre $\le 0$, mentre $(-a)^2 = a^2$ è sempre $\ge 0$.</li>
    <li>Per la legge di annullamento del prodotto: $a\cdot b = 0 \iff a = 0$ oppure $b = 0$.</li>
    <li>$\frac{0}{b} = 0$ (se $b\neq 0$); $\frac{a}{0}$ (se $a\neq 0$) è impossibile; $\frac{0}{0}$ è indeterminata.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore della seguente espressione rispettando l'ordine delle operazioni e i segni:</p><p>$$A = 36 : 6 \cdot 2 - 4^2 + (-3)^2 - 2 \cdot [5 - (8 - 3)]$$</p>`,
      answer: String.raw`$A = 5$`,
      solution: String.raw`
<ol>
  <li>Risolviamo prima la parentesi più interna: $8 - 3 = 5$, quindi la parentesi quadra diventa $5 - 5 = 0$.</li>
  <li>Calcoliamo le potenze: $4^2 = 16$ e $(-3)^2 = 9$.</li>
  <li>Eseguiamo divisione e moltiplicazione da sinistra a destra: $36 : 6 \cdot 2 = 6 \cdot 2 = 12$; $2 \cdot 0 = 0$.</li>
  <li>Mettiamo tutto insieme: $A = 12 - 16 + 9 - 0 = -4 + 9 = 5$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Indica per ciascuna uguaglianza se è <strong>vera</strong> o <strong>falsa</strong>, motivando con la proprietà pertinente o con un controesempio:</p><ol><li>$15 - (7 - 2) = (15 - 7) - 2$</li><li>$\dfrac{18 + 6}{3} = \dfrac{18}{3} + \dfrac{6}{3}$</li><li>$\dfrac{12}{3 + 3} = \dfrac{12}{3} + \dfrac{12}{3}$</li><li>$(-2)\cdot(-5)\cdot(-1) = 10$</li></ol>`,
      answer: String.raw`1) Falsa; 2) Vera; 3) Falsa; 4) Falsa.`,
      solution: String.raw`
<ol>
  <li><strong>Falsa:</strong> $15 - (7-2) = 15 - 5 = 10$, mentre $(15-7)-2 = 8 - 2 = 6$ (la sottrazione non è associativa).</li>
  <li><strong>Vera:</strong> entrambi i membri valgono $8$; la divisione è distributiva a destra rispetto alla somma.</li>
  <li><strong>Falsa:</strong> $\frac{12}{3+3} = \frac{12}{6} = 2$, mentre $\frac{12}{3} + \frac{12}{3} = 4 + 4 = 8$ (la divisione non è distributiva a sinistra).</li>
  <li><strong>Falsa:</strong> ci sono tre segni meno (numero dispari): $(-2)(-5)(-1) = (+10)(-1) = -10$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Calcola rapidamente utilizzando la proprietà distributiva e la commutativa (senza moltiplicazioni in colonna):</p><p>$$B = 99 \cdot 47 + 47 - 12 \cdot 25 \cdot 4$$</p>`,
      answer: String.raw`$B = 3500$`,
      solution: String.raw`
<ol>
  <li>Nei primi due addendi raccogliamo $47$ (ricordando che $47 = 1\cdot 47$): $99 \cdot 47 + 1 \cdot 47 = 47 \cdot (99 + 1) = 47 \cdot 100 = 4700$.</li>
  <li>Nel terzo termine associamo $25 \cdot 4 = 100$: $12 \cdot (25 \cdot 4) = 12 \cdot 100 = 1200$.</li>
  <li>Sottraiamo: $B = 4700 - 1200 = 3500$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina tutti i valori reali di $x$ per cui le seguenti espressioni <strong>non sono definite</strong> in $\mathbb{R}$, e quelli per cui si annullano:</p><ol><li>$E_1 = \dfrac{x - 3}{2x - 8}$</li><li>$E_2 = \dfrac{(x + 2)(x - 5)}{x}$</li></ol>`,
      answer: String.raw`$E_1$: non definita per $x=4$, nulla per $x=3$. $E_2$: non definita per $x=0$, nulla per $x=-2$ o $x=5$.`,
      solution: String.raw`
<ol>
  <li><strong>$E_1$:</strong> la divisione è impossibile quando il denominatore vale $0$: $2x - 8 = 0 \Rightarrow x = 4$. Si annulla quando il numeratore vale $0$ (con denominatore $\neq 0$): $x - 3 = 0 \Rightarrow x = 3$.</li>
  <li><strong>$E_2$:</strong> non è definita per $x = 0$. Si annulla quando $(x+2)(x-5) = 0$; per la <em>legge di annullamento del prodotto</em> ciò accade se e solo se $x + 2 = 0$ oppure $x - 5 = 0$, cioè $x = -2$ oppure $x = 5$ (entrambi $\neq 0$, quindi accettabili).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Dati due numeri reali $a$ e $b$ tali che $a \lt 0 \lt b$ e $a + b \lt 0$, quale delle seguenti espressioni è <strong>certamente negativa</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$a \cdot b \cdot (a + b)$` },
        { label: "B", text: String.raw`$(b - a) \cdot (a + b)$` },
        { label: "C", text: String.raw`$(a - b)^2 \cdot (-a)$` },
        { label: "D", text: String.raw`$a^2 \cdot (b - a)$` },
        { label: "E", text: String.raw`$\dfrac{a \cdot (a + b)}{b}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Sappiamo che $a \lt 0$, $b \gt 0$ e $a + b \lt 0$. Inoltre, essendo $b \gt a$, la differenza $b - a$ è sempre <strong>positiva</strong> ($b - a \gt 0$).</p>
<p>In <strong>B</strong> moltiplichiamo una quantità positiva $(b - a \gt 0)$ per una quantità negativa $(a + b \lt 0)$: il risultato è certamente <strong>negativo</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A positiva:</strong> $a \lt 0$, $b \gt 0$, $a+b \lt 0$ $\Rightarrow$ $(-) \cdot (+) \cdot (-) = (+)$.</li>
    <li><strong>C positiva:</strong> $(a-b)^2 \gt 0$ e $-a \gt 0$ $\Rightarrow$ $(+) \cdot (+) = (+)$.</li>
    <li><strong>D positiva:</strong> $a^2 \gt 0$ e $b-a \gt 0$ $\Rightarrow$ $(+) \cdot (+) = (+)$.</li>
    <li><strong>E positiva:</strong> al numeratore $a \lt 0$ e $a+b \lt 0$, quindi $a(a+b) \gt 0$; diviso per $b \gt 0$ resta positivo.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il valore dell'espressione $\dfrac{100 - 20 : 5 \cdot 4}{2^3 - (-2)^2}$?</p>`,
      options: [
        { label: "A", text: "7" },
        { label: "B", text: "12" },
        { label: "C", text: "21" },
        { label: "D", text: "24" },
        { label: "E", text: "L'espressione non è definita." }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Calcoliamo separatamente numeratore e denominatore:</p>
<ul>
  <li><strong>Numeratore:</strong> $20 : 5 \cdot 4 = 4 \cdot 4 = 16$ (da sinistra a destra!). Poi $100 - 16 = 84$.</li>
  <li><strong>Denominatore:</strong> $2^3 = 8$ e $(-2)^2 = 4$. Quindi $8 - 4 = 4$.</li>
  <li><strong>Quoziente:</strong> $\dfrac{84}{4} = 21$.</li>
</ul>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (7):</strong> se si calcola erroneamente $2^3 - (-2)^2 = 8 - (-4) = 12$, si ottiene $84/12 = 7$.</li>
    <li><strong>D (24):</strong> se al numeratore si esegue prima $5 \cdot 4 = 20$, si ottiene $100 - 20:20 = 99$ (o se si divide $(100-20):5$ si altera la priorità).</li>
    <li><strong>B (12):</strong> errore tipico di combinazione tra denominatore sbagliato e numeratore approssimato.</li>
    <li><strong>E:</strong> si ottiene solo se si crede erroneamente che $(-2)^2 = 8$ o che $2^3 = 4$ annulli il denominatore.</li>
  </ul>
</div>
`
    }
  ]
};
