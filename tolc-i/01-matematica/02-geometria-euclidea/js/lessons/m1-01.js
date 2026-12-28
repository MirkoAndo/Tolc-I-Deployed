window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-01"] = {
  id: "m1-01",
  sections: {
    intro: String.raw`
<p>Ogni costruzione della geometria euclidea piana e solida si regge sul concetto di <strong>segmento</strong> e sulla sua <strong>misura</strong>. Che si tratti di calcolare la lunghezza di un lato di un triangolo, la distanza tra due punti su una retta, la diagonale di un parallelepipedo o il rapporto tra due lati simili, stai sempre operando su segmenti e sulle loro lunghezze.</p>
<p>Nel <strong>TOLC-I</strong> i segmenti compaiono sia in quesiti diretti (problemi con somma, differenza, rapporti, multipli e sottomultipli, punti medi su rette graduate o percorsi) sia come linguaggio di base di tutta la geometria metrica e analitica. Un'incertezza sulle conversioni di unità di lunghezza o sulla differenza tra <em>segmenti consecutivi</em> e <em>segmenti adiacenti</em> porta facilmente a errori banali su domande ad alta resa.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere gli enti primitivi della geometria euclidea (punto, retta, piano) dagli enti derivati (semiretta, segmento, semipiano).</li>
  <li>Riconoscere e rappresentare correttamente segmenti consecutivi, adiacenti, incidenti, sovrapposti e congruenti.</li>
  <li>Eseguire operazioni di somma, differenza, multiplo, sottomultiplo e calcolo del punto medio tra segmenti, sia graficamente sia algebricamente.</li>
  <li>Applicare le conversioni di unità di lunghezza nel Sistema Internazionale ($\text{km}$, $\text{m}$, $\text{dm}$, $\text{cm}$, $\text{mm}$) senza errori di scala.</li>
  <li>Risolvere problemi metrici sui segmenti mediante il metodo delle parti unitarie, le proporzioni e le equazioni lineari.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa è la lezione inaugurale della macroarea: non richiede prerequisiti interni. Sono sufficienti dimestichezza con le quattro operazioni in $\mathbb{Q}$, frazioni, proporzioni e risoluzione di equazioni di primo grado elementari.</p>
`,
    theory: String.raw`
<h3>1. Metodo assiomatico ed enti primitivi</h3>
<p>La geometria euclidea è costruita come un sistema ipotetico-deduttivo: non è possibile definire ogni parola usando altre parole senza cadere in un circolo vizioso. Per questo motivo si assumono tre <strong>enti primitivi</strong> privi di definizione esplicita, dei quali si fissano le proprietà attraverso i <strong>postulati</strong> (o assiomi):</p>
<ul>
  <li>il <strong>punto</strong>, privo di dimensioni (indicato con lettere latine maiuscole: $A, B, C, \dots$);</li>
  <li>la <strong>retta</strong>, priva di spessore e illimitata in entrambi i versi (lettere latine minuscole: $r, s, t, \dots$);</li>
  <li>il <strong>piano</strong>, privo di spessore e illimitato in tutte le direzioni (lettere greche minuscole: $\alpha, \beta, \gamma, \dots$).</li>
</ul>
<p>Dai postulati di appartenenza e ordine discendono due fatti fondamentali nel piano: per <em>due punti distinti</em> passa <strong>una e una sola retta</strong>, e su una retta fissati due punti distinti $A$ e $B$ esistono infiniti altri punti compresi tra $A$ e $B$ (proprietà di densità) e infiniti punti che precedono $A$ o seguono $B$ (illimitatezza).</p>

<h3>2. Semirette e segmenti</h3>
<p>Fissando un punto $O$ su una retta orientata $r$, essa viene divisa in due parti dette <strong>semirette</strong>, entrambe di origine $O$. Se invece fissiamo due punti distinti $A$ e $B$ su $r$, la parte di retta formata da $A$, $B$ e tutti i punti compresi tra essi prende il nome di <strong>segmento</strong> di estremi $A$ e $B$.</p>
<p>È utile distinguere il concetto <em>geometrico</em> di segmento (un insieme di punti) dal suo aspetto <em>metrico</em> (la sua lunghezza, espressa da un numero reale non negativo associato a un'unità di misura). Se i due estremi coincidono ($A = B$), si ottiene il <strong>segmento nullo</strong>, di lunghezza $0$.</p>

<h3>3. Posizioni reciproche: consecutivi, adiacenti e congruenti</h3>
<p>Due segmenti distinti nel piano possono avere nessun punto in comune, un solo punto in comune oppure infiniti punti in comune (quando giacciono sulla stessa retta e si sovrappongono parzialmente). Nel caso in cui abbiano un solo punto in comune, risultano particolarmente importanti due configurazioni:</p>
<ul>
  <li><strong>Segmenti consecutivi:</strong> hanno in comune <em>esattamente un estremo</em> e nessun altro punto. Possono formare un angolo qualsiasi tra loro.</li>
  <li><strong>Segmenti adiacenti:</strong> sono consecutivi <em>e</em> appartengono alla <strong>stessa retta</strong> (cioè i tre punti distinti coinvolti sono allineati).</li>
</ul>
<p>Ogni coppia di segmenti adiacenti è quindi consecutiva, ma non vale il viceversa: due lati consecutivi di un triangolo sono consecutivi ma non adiacenti.</p>

<h3>4. Confronto, operazioni e congruenza</h3>
<p>Due segmenti $AB$ e $CD$ si dicono <strong>congruenti</strong> ($AB \cong CD$) quando esiste un movimento rigido del piano (traslazione, rotazione o simmetria) che sovrappone esattamente l'uno all'altro. Per confrontare due segmenti si trasporta idealmente $CD$ sulla semiretta contenente $AB$ facendo coincidere $C$ con $A$: se $D$ cade interno ad $AB$ allora $CD \lt AB$; se coincide con $B$ allora $CD \cong AB$; se cade oltre $B$ allora $CD \gt AB$.</p>
<p>Per sommare due segmenti $AB$ e $CD$ si trasportano fino a renderli <strong>adiacenti</strong>: il segmento ottenuto unendo gli estremi esterni è il segmento somma $AB + CD$. Analogamente, se $AB \ge CD$, sovrapponendo $CD$ ad $AB$ con origine comune $A$, la parte residua di $AB$ costituisce il segmento differenza $AB - CD$.</p>

<h3>5. Misura dei segmenti, proporzioni e conversioni</h3>
<p>Fissata un'unità di misura $u$ (tipicamente il metro $\text{m}$ o un suo multiplo/sottomultiplo), la <strong>misura</strong> (o lunghezza) di un segmento $AB$ è il numero reale non negativo $\overline{AB}$ che esprime quante volte $u$ è contenuta in $AB$. Vale una corrispondenza fondamentale: due segmenti sono congruenti se e solo se hanno la stessa misura rispetto alla stessa unità.</p>
<p>Nei problemi del TOLC-I è fondamentale saper passare da relazioni verbali («un segmento è i $\frac{3}{5}$ di un altro e la loro somma è $40\text{ cm}$») a un modello quantitativo rapido. Il metodo più sicuro combina il <strong>concetto di unità frazionaria</strong> (parti uguali) con la verifica dimensionale finale, controllando sempre che tutte le lunghezze siano convertite nella stessa unità di misura <em>prima</em> di sommare o sottrarre.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Semiretta e segmento</div>
  <ul>
    <li>Data una retta $r$ e un punto $O \in r$, ciascuna delle due parti in cui $O$ divide $r$ (incluso $O$) è una <strong>semiretta</strong> di origine $O$.</li>
    <li>Dati due punti $A, B$ su una retta $r$, il <strong>segmento</strong> $AB$ è l'insieme formato da $A$, $B$ e da tutti i punti della retta compresi tra $A$ e $B$. I punti $A$ e $B$ sono gli <strong>estremi</strong>; tutti gli altri punti del segmento sono <strong>punti interni</strong>.</li>
    <li>Si indica con $\overline{AB}$ (o semplicemente $AB$ quando il contesto è chiaro) la <strong>misura</strong> della lunghezza del segmento $AB$, che soddisfa sempre $\overline{AB} \ge 0$ (con $\overline{AB} = 0 \iff A = B$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Segmenti consecutivi, adiacenti e poligonale</div>
  <ul>
    <li>Due segmenti sono <strong>consecutivi</strong> se hanno in comune un solo estremo e nessun altro punto.</li>
    <li>Due segmenti sono <strong>adiacenti</strong> se sono consecutivi e giacciono sulla stessa retta.</li>
    <li>Una sequenza finita di segmenti consecutivi (non necessariamente allineati) in cui ogni segmento ha un estremo in comune solo con il precedente e il successivo si chiama <strong>spezzata</strong> o <strong>poligonale</strong>.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Congruenza e punto medio</div>
  <ul>
    <li>La relazione di <strong>congruenza</strong> ($\cong$) tra segmenti è una relazione di equivalenza: riflessiva ($AB \cong AB$), simmetrica ($AB \cong CD \Rightarrow CD \cong AB$) e transitiva ($AB \cong CD \land CD \cong EF \Rightarrow AB \cong EF$).</li>
    <li>Il <strong>punto medio</strong> $M$ di un segmento $AB$ è l'unico punto interno ad $AB$ che lo divide in due segmenti congruenti: $AM \cong MB$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Multipli, sottomultipli e rapporto di segmenti</div>
  <p>Dato un segmento $CD$ e un numero naturale $n \ge 1$, il segmento <strong>multiplo</strong> $n \cdot CD$ è la somma di $n$ segmenti congruenti a $CD$. Inversamente, se $AB = n \cdot CD$, allora $CD = \frac{1}{n} AB$ è il <strong>sottomultiplo</strong> secondo $n$ di $AB$.</p>
  <p>Il <strong>rapporto</strong> tra due segmenti $AB$ e $CD$ (con $\overline{CD} \gt 0$) è il numero reale positivo $k = \dfrac{\overline{AB}}{\overline{CD}}$, indipendente dall'unità di misura scelta purché comune a entrambi.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Additività, punto medio e disuguaglianza di posizione</div>
  <p>Se $A, B, C$ sono tre punti <strong>allineati</strong> con $B$ compreso tra $A$ e $C$, allora:</p>
  $$\overline{AC} = \overline{AB} + \overline{BC}, \qquad \overline{AB} = \overline{AC} - \overline{BC}$$
  <p>Se $M$ è il punto medio di $AB$, allora:</p>
  $$\overline{AM} = \overline{MB} = \frac{\overline{AB}}{2}$$
  <p><em>Caso generale (non necessariamente allineati):</em> per tre punti qualsiasi $A, B, C$ del piano vale sempre la <strong>disuguaglianza triangolare</strong> $\overline{AC} \le \overline{AB} + \overline{BC}$, con uguaglianza se e solo se $B$ appartiene al segmento $AC$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Problemi inversi classici: somma e differenza</div>
  <p>Date due lunghezze $a \ge b$ con somma $S = a + b$ e differenza $D = a - b$ (con $S \ge D \ge 0$):</p>
  $$a = \frac{S + D}{2}, \qquad b = \frac{S - D}{2}$$
  <p>Se inoltre si conosce la somma $S = a + b$ (oppure la differenza $D = a - b$) e il rapporto $\dfrac{a}{b} = \dfrac{m}{n}$ con $m, n \gt 0$ (e $m \gt n$ per il caso differenza):</p>
  $$\text{Da somma: } a = \frac{m}{m+n}S,\;\; b = \frac{n}{m+n}S \qquad\qquad \text{Da differenza: } a = \frac{m}{m-n}D,\;\; b = \frac{n}{m-n}D$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Distanza su una retta graduata e punto medio unidimensionale</div>
  <p>Se i punti $A$ e $B$ hanno ascisse $x_A$ e $x_B$ su una retta orientata:</p>
  $$\overline{AB} = |x_B - x_A|, \qquad x_M = \frac{x_A + x_B}{2}$$
  <p><em>Nota di validità:</em> il valore assoluto garantisce che $\overline{AB} \ge 0$ indipendentemente dal fatto che $x_A \lt x_B$ oppure $x_A \gt x_B$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Unità</th>
        <th>Simbolo</th>
        <th>Equivalenza in metri ($\text{m}$)</th>
        <th>Potenza di $10$</th>
        <th>Regola pratica di conversione</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Chilometro</td>
        <td>$\text{km}$</td>
        <td>$1000\text{ m}$</td>
        <td>$10^{3}\text{ m}$</td>
        <td>Verso destra (unità più piccola): $\times 10$ per ogni gradino</td>
      </tr>
      <tr>
        <td>Ettometro</td>
        <td>$\text{hm}$</td>
        <td>$100\text{ m}$</td>
        <td>$10^{2}\text{ m}$</td>
        <td>$1\text{ hm} = 10\text{ dam} = 100\text{ m}$</td>
      </tr>
      <tr>
        <td>Decametro</td>
        <td>$\text{dam}$</td>
        <td>$10\text{ m}$</td>
        <td>$10^{1}\text{ m}$</td>
        <td>$1\text{ dam} = 10\text{ m}$</td>
      </tr>
      <tr>
        <td><strong>Metro (SI)</strong></td>
        <td><strong>$\text{m}$</strong></td>
        <td><strong>$1\text{ m}$</strong></td>
        <td><strong>$10^{0}\text{ m}$</strong></td>
        <td><strong>Unità base del Sistema Internazionale</strong></td>
      </tr>
      <tr>
        <td>Decimetro</td>
        <td>$\text{dm}$</td>
        <td>$0{,}1\text{ m}$</td>
        <td>$10^{-1}\text{ m}$</td>
        <td>$1\text{ m} = 10\text{ dm}$</td>
      </tr>
      <tr>
        <td>Centimetro</td>
        <td>$\text{cm}$</td>
        <td>$0{,}01\text{ m}$</td>
        <td>$10^{-2}\text{ m}$</td>
        <td>$1\text{ m} = 100\text{ cm}$</td>
      </tr>
      <tr>
        <td>Millimetro</td>
        <td>$\text{mm}$</td>
        <td>$0{,}001\text{ m}$</td>
        <td>$10^{-3}\text{ m}$</td>
        <td>Verso sinistra (unità più grande): $\div 10$ per ogni gradino</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula somma e differenza ($a = \frac{S+D}{2}$, $b = \frac{S-D}{2}$)</div>
  <p>Siano $a$ e $b$ le lunghezze di due segmenti con $a \ge b$, e poniamo $S = a + b$ e $D = a - b$.</p>
  <ol>
    <li>Sommando membro a membro le due uguaglianze otteniamo: $S + D = (a + b) + (a - b) = 2a$, poiché $+b$ e $-b$ si elidono.</li>
    <li>Dividendo per $2$ si ricava immediatamente $a = \dfrac{S + D}{2}$.</li>
    <li>Sottraendo membro a membro la seconda uguaglianza dalla prima otteniamo: $S - D = (a + b) - (a - b) = a + b - a + b = 2b$.</li>
    <li>Dividendo per $2$ si ottiene $b = \dfrac{S - D}{2}$. Inoltre, affinché $b \ge 0$ (lunghezza non negativa), è necessario e sufficiente che sia $S \ge D$. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Distanza tra i punti medi di due segmenti adiacenti</div>
  <p><strong>Enunciato:</strong> Se $AB$ e $BC$ sono due segmenti adiacenti, e $M$ e $N$ sono rispettivamente i loro punti medi, allora la lunghezza del segmento $MN$ è sempre la <em>metà</em> della somma $AC = AB + BC$, indipendentemente da dove cade $B$.</p>
  <ol>
    <li>Poiché $AB$ e $BC$ sono adiacenti, i punti compaiono nell'ordine $A - M - B - N - C$ lungo la stessa retta.</li>
    <li>Per additività dei segmenti allineati: $\overline{MN} = \overline{MB} + \overline{BN}$.</li>
    <li>Per definizione di punto medio: $\overline{MB} = \dfrac{\overline{AB}}{2}$ e $\overline{BN} = \dfrac{\overline{BC}}{2}$.</li>
    <li>Sostituendo e raccogliendo $\dfrac{1}{2}$:
    $$\overline{MN} = \frac{\overline{AB}}{2} + \frac{\overline{BC}}{2} = \frac{\overline{AB} + \overline{BC}}{2} = \frac{\overline{AC}}{2}. \quad \square$$</li>
  </ol>
  <p>Questa proprietà è molto utile nel TOLC-I perché permette di evitare il calcolo individuale delle lunghezze quando viene chiesta solo $\overline{MN}$.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Somma e differenza con unità non omogenee</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> La somma delle lunghezze di due segmenti $AB$ e $CD$ è $1{,}2\text{ m}$ e la loro differenza è $30\text{ cm}$ (con $\overline{AB} \gt \overline{CD}$). Determina la lunghezza di ciascun segmento in centimetri e in decimetri.</p>
    <ol class="step-list">
      <li><strong>Omogeneizzazione delle unità:</strong> convertiamo $1{,}2\text{ m}$ in centimetri moltiplicando per $100$: $S = 1{,}2 \times 100 = 120\text{ cm}$. La differenza è già $D = 30\text{ cm}$.</li>
      <li><strong>Applicazione delle formule:</strong>
      $$\overline{AB} = \frac{S + D}{2} = \frac{120 + 30}{2} = \frac{150}{2} = 75\text{ cm}$$
      $$\overline{CD} = \frac{S - D}{2} = \frac{120 - 30}{2} = \frac{90}{2} = 45\text{ cm}$$</li>
      <li><strong>Verifica immediata:</strong> $75 + 45 = 120\text{ cm} = 1{,}2\text{ m}$ e $75 - 45 = 30\text{ cm}$. Corretto!</li>
      <li><strong>Conversione in decimetri:</strong> dividendo per $10$ otteniamo $\overline{AB} = 7{,}5\text{ dm}$ e $\overline{CD} = 4{,}5\text{ dm}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Punti allineati, rapporto e punti medi</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Su una retta sono fissati nell'ordine quattro punti $A, B, C, D$ tali che $\overline{AB} = \frac{2}{3}\overline{BC}$, $\overline{CD} = 2\overline{AB}$ e $\overline{AD} = 54\text{ cm}$. Calcola la distanza tra il punto medio $M$ di $AB$ e il punto medio $N$ di $CD$.</p>
    <ol class="step-list">
      <li><strong>Scelta della parte unitaria:</strong> esprimiamo tutti i segmenti in funzione di $u = \frac{1}{3}\overline{BC}$. Allora $\overline{BC} = 3u$, $\overline{AB} = 2u$ e $\overline{CD} = 2\overline{AB} = 4u$.</li>
      <li><strong>Determinazione di $u$:</strong> poiché i punti sono nell'ordine $A - B - C - D$, vale $\overline{AD} = \overline{AB} + \overline{BC} + \overline{CD} = 2u + 3u + 4u = 9u$. Uguagliando a $54\text{ cm}$ si ricava $u = \frac{54}{9} = 6\text{ cm}$.</li>
      <li><strong>Calcolo delle singole lunghezze:</strong> $\overline{AB} = 12\text{ cm}$, $\overline{BC} = 18\text{ cm}$, $\overline{CD} = 24\text{ cm}$.</li>
      <li><strong>Distanza $\overline{MN}$:</strong> nell'ordine $A - M - B - C - N - D$ si ha
      $$\overline{MN} = \overline{MB} + \overline{BC} + \overline{CN} = \frac{12}{2} + 18 + \frac{24}{2} = 6 + 18 + 12 = 36\text{ cm}.$$</li>
      <li><strong>Controllo alternativo:</strong> $\overline{MN} = \overline{AD} - \overline{AM} - \overline{ND} = 54 - 6 - 12 = 36\text{ cm}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Quesito con divisioni successive su retta graduata</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Su una retta orientata il punto $A$ ha ascissa $-4$ e il punto $B$ ha ascissa $20$. Il punto $P$ appartiene al segmento $AB$ e soddisfa $\overline{AP} = 3\overline{PB}$. Detto $Q$ il punto medio di $AP$, qual è l'ascissa di $Q$?</p>
    <ol class="step-list">
      <li><strong>Lunghezza totale di $AB$:</strong> $\overline{AB} = |20 - (-4)| = 24$.</li>
      <li><strong>Divisione secondo il rapporto $3:1$:</strong> poiché $P$ è interno ad $AB$ e $\overline{AP} = 3\overline{PB}$, il segmento $AB$ è diviso in $3 + 1 = 4$ parti uguali. Ciascuna parte vale $\frac{24}{4} = 6$, quindi $\overline{AP} = 3 \times 6 = 18$ e $\overline{PB} = 6$.</li>
      <li><strong>Ascissa di $P$:</strong> partendo da $A$ (ascissa $-4$) e procedendo verso $B$ (verso positivo), si ottiene $x_P = -4 + 18 = 14$. (Verifica: $20 - 14 = 6 = \overline{PB}$.)</li>
      <li><strong>Ascissa di $Q$ (punto medio di $AP$):</strong> applicando la media aritmetica tra $x_A$ e $x_P$:
      $$x_Q = \frac{x_A + x_P}{2} = \frac{-4 + 14}{2} = \frac{10}{2} = 5.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 215" width="700" height="215" role="img" aria-label="Confronto tra segmenti consecutivi e segmenti adiacenti con punti medi">
    <!-- Left panel: consecutive (not adjacent) -->
    <rect x="16" y="16" width="320" height="182" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="42" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Segmenti consecutivi (non adiacenti)</text>
    <line x1="62" y1="138" x2="176" y2="78" stroke="#58a6ff" stroke-width="3.5" stroke-linecap="round"></line>
    <line x1="176" y1="78" x2="292" y2="148" stroke="#39c5cf" stroke-width="3.5" stroke-linecap="round"></line>
    <circle cx="62" cy="138" r="5" fill="#58a6ff"></circle>
    <circle cx="176" cy="78" r="5.5" fill="#e3b341"></circle>
    <circle cx="292" cy="148" r="5" fill="#39c5cf"></circle>
    <text x="48" y="156" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">A</text>
    <text x="176" y="65" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">B (comune)</text>
    <text x="300" y="158" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">C</text>
    <!-- Dashed AC showing triangle inequality -->
    <line x1="62" y1="138" x2="292" y2="148" stroke="#6e7681" stroke-width="1.8" stroke-dasharray="5,4"></line>
    <text x="176" y="176" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">AB e BC condividono B, non la retta (AC &lt; AB + BC)</text>

    <!-- Right panel: adjacent + midpoints -->
    <rect x="364" y="16" width="320" height="182" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="42" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Segmenti adiacenti e punti medi</text>
    <!-- Underlying line -->
    <line x1="382" y1="112" x2="666" y2="112" stroke="#444c56" stroke-width="1.5"></line>
    <!-- AB and BC -->
    <line x1="404" y1="112" x2="544" y2="112" stroke="#58a6ff" stroke-width="4"></line>
    <line x1="544" y1="112" x2="644" y2="112" stroke="#39c5cf" stroke-width="4"></line>
    <!-- Midpoint highlight MN -->
    <line x1="474" y1="142" x2="594" y2="142" stroke="#3fb950" stroke-width="3"></line>
    <line x1="474" y1="118" x2="474" y2="146" stroke="#6e7681" stroke-width="1.2" stroke-dasharray="3,3"></line>
    <line x1="594" y1="118" x2="594" y2="146" stroke="#6e7681" stroke-width="1.2" stroke-dasharray="3,3"></line>
    <!-- Tick marks for equal halves -->
    <line x1="439" y1="106" x2="439" y2="118" stroke="#e6edf3" stroke-width="1.5"></line>
    <line x1="509" y1="106" x2="509" y2="118" stroke="#e6edf3" stroke-width="1.5"></line>
    <line x1="569" y1="106" x2="569" y2="118" stroke="#e6edf3" stroke-width="1.5"></line>
    <line x1="572" y1="106" x2="572" y2="118" stroke="#e6edf3" stroke-width="1.5"></line>
    <line x1="619" y1="106" x2="619" y2="118" stroke="#e6edf3" stroke-width="1.5"></line>
    <line x1="622" y1="106" x2="622" y2="118" stroke="#e6edf3" stroke-width="1.5"></line>
    <!-- Points -->
    <circle cx="404" cy="112" r="4.8" fill="#58a6ff"></circle>
    <circle cx="474" cy="112" r="4.5" fill="#3fb950"></circle>
    <circle cx="544" cy="112" r="5.2" fill="#e3b341"></circle>
    <circle cx="594" cy="112" r="4.5" fill="#3fb950"></circle>
    <circle cx="644" cy="112" r="4.8" fill="#39c5cf"></circle>
    <g font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" text-anchor="middle">
      <text x="404" y="96" fill="#e6edf3">A</text>
      <text x="474" y="96" fill="#3fb950">M</text>
      <text x="544" y="96" fill="#e3b341">B</text>
      <text x="594" y="96" fill="#3fb950">N</text>
      <text x="644" y="96" fill="#e6edf3">C</text>
    </g>
    <text x="534" y="159" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">MN = AC / 2</text>
    <text x="524" y="180" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">A, B, C allineati ⇒ AC = AB + BC</text>
  </svg>
  <div class="visual-caption">Figura 1 — Differenza tra segmenti consecutivi (non allineati) e segmenti adiacenti (stessa retta), con la proprietà metrica dei punti medi $\overline{MN} = \frac{1}{2}\overline{AC}$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 700 132" width="700" height="132" role="img" aria-label="Scala graduata dell'Esempio 3 con punti A, Q, P e B">
    <line x1="36" y1="68" x2="652" y2="68" stroke="#9aa4b2" stroke-width="2"></line>
    <polygon points="662,68 650,62 650,74" fill="#9aa4b2"></polygon>
    <text x="674" y="73" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#9aa4b2">x</text>
    <!-- Scale: x = -4 -> 70, x = 20 -> 622 (23px per unit) -->
    <!-- Highlight AP = 18 units and PB = 6 units -->
    <line x1="70" y1="68" x2="484" y2="68" stroke="#58a6ff" stroke-width="5"></line>
    <line x1="484" y1="68" x2="622" y2="68" stroke="#d2a8ff" stroke-width="5"></line>
    <!-- 4 equal parts ticks at -4, 2, 8, 14, 20 -->
    <g stroke="#6e7681" stroke-width="1.5">
      <line x1="70" y1="60" x2="70" y2="76"></line>
      <line x1="208" y1="61" x2="208" y2="75"></line>
      <line x1="346" y1="61" x2="346" y2="75"></line>
      <line x1="484" y1="60" x2="484" y2="76"></line>
      <line x1="622" y1="60" x2="622" y2="76"></line>
    </g>
    <!-- Points A(-4), Q(5), P(14), B(20) -->
    <circle cx="70" cy="68" r="6" fill="#58a6ff"></circle>
    <circle cx="277" cy="68" r="6" fill="#3fb950"></circle>
    <circle cx="484" cy="68" r="6" fill="#e3b341"></circle>
    <circle cx="622" cy="68" r="6" fill="#d2a8ff"></circle>
    <!-- Labels above -->
    <g font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle">
      <text x="70" y="48" fill="#58a6ff">A (-4)</text>
      <text x="277" y="48" fill="#3fb950">Q (5)</text>
      <text x="484" y="48" fill="#e3b341">P (14)</text>
      <text x="622" y="48" fill="#d2a8ff">B (20)</text>
    </g>
    <!-- Part brace labels below -->
    <g font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">
      <text x="139" y="96">6</text>
      <text x="277" y="96">6 (Q metà di AP)</text>
      <text x="415" y="96">6</text>
      <text x="553" y="96" fill="#d2a8ff">6 (PB)</text>
    </g>
    <text x="277" y="116" font-family="system-ui, sans-serif" font-size="12" fill="#58a6ff" text-anchor="middle">AP = 18 = 3 · PB</text>
    <text x="553" y="116" font-family="system-ui, sans-serif" font-size="12" fill="#d2a8ff" text-anchor="middle">PB = 6</text>
  </svg>
  <div class="visual-caption">Figura 2 — Divisione del segmento $AB$ (lunghezza $24$) in $4$ parti uguali da $6$ unità: $P$ cade in $14$ e il punto medio $Q$ di $AP$ cade in $5$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere segmenti consecutivi e segmenti adiacenti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Due lati consecutivi di un quadrato sono adiacenti, quindi la loro somma è uguale alla diagonale».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> due segmenti adiacenti devono appartenere alla <em>stessa retta</em>. Due lati consecutivi di un quadrato formano un angolo di $90^\circ$, quindi non sono allineati.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> puoi sommare algebricamente le lunghezze per ottenere la distanza tra gli estremi esterni ($\overline{AC} = \overline{AB} + \overline{BC}$) <em>solo</em> se $A, B, C$ sono allineati nell'ordine indicato.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sommare o sottrarre misure espresse in unità diverse</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dato $AB = 2\text{ m}$ e $CD = 45\text{ cm}$, scrivere $AB + CD = 47\text{ cm}$ oppure $2 + 45 = 47$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le grandezze fisiche e geometriche sono omogenee ma vanno espresse con lo stesso campione prima di operare sui numeri.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> converti sempre nella stessa unità ($2\text{ m} = 200\text{ cm}$) e poi somma: $200 + 45 = 245\text{ cm} = 2{,}45\text{ m}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere la differenza con il rapporto (e dividere per il numero sbagliato di parti)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$AB = \frac{3}{5}CD$ e $CD - AB = 12\text{ cm}$, quindi ogni parte vale $\frac{12}{5 + 3} = 1{,}5\text{ cm}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si è divisa la <em>differenza</em> per la <em>somma</em> delle parti invece che per la <em>differenza</em> delle parti!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> se $AB = 3u$ e $CD = 5u$, la differenza è $5u - 3u = 2u = 12\text{ cm}$, dunque $u = 6\text{ cm}$, $AB = 18\text{ cm}$ e $CD = 30\text{ cm}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare il caso simmetrico quando l'ordine dei punti non è assegnato</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Su una retta $\overline{AB} = 10$ e $\overline{BC} = 4$, quindi $\overline{AC} = 14$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se il testo non specifica che $B$ è <em>compreso</em> tra $A$ e $C$, il punto $C$ potrebbe cadere anche sul lato opposto (tra $A$ e $B$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> leggi sempre con attenzione se il testo fissa l'ordine dei punti; in assenza di tale vincolo esistono due soluzioni valide: $\overline{AC} = 10 + 4 = 14$ oppure $\overline{AC} = |10 - 4| = 6$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Punto, retta e piano sono <strong>enti primitivi</strong>; semiretta e segmento sono enti derivati dai postulati di appartenenza e ordine.</li>
    <li>Due segmenti <strong>consecutivi</strong> condividono solo un estremo; sono <strong>adiacenti</strong> se inoltre giacciono sulla stessa retta.</li>
    <li>Per tre punti qualsiasi del piano vale $\overline{AC} \le \overline{AB} + \overline{BC}$; l'uguaglianza vale se e solo se $B$ appartiene al segmento $AC$.</li>
    <li>Date somma $S$ e differenza $D$ ($a \ge b$), si ricava $a = \frac{S+D}{2}$ e $b = \frac{S-D}{2}$.</li>
    <li>Se $a : b = m : n$, usa $m + n$ parti per problemi con la <strong>somma</strong> e $|m - n|$ parti per problemi con la <strong>differenza</strong>.</li>
    <li>Su una retta graduata: $\overline{AB} = |x_B - x_A|$ e punto medio $x_M = \frac{x_A + x_B}{2}$.</li>
    <li>Converti sempre tutte le misure nella stessa unità prima di sommare, sottrarre o confrontare lunghezze.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Due segmenti $AB$ e $CD$ hanno somma pari a $84\text{ cm}$ e il segmento $AB$ supera $CD$ di $18\text{ cm}$. Determina la lunghezza di ciascuno dei due segmenti.</p>`,
      answer: String.raw`$\overline{AB} = 51\text{ cm}$, $\overline{CD} = 33\text{ cm}$.`,
      solution: String.raw`
<p>Dai dati conosciamo somma $S = 84\text{ cm}$ e differenza $D = 18\text{ cm}$ con $\overline{AB} \gt \overline{CD}$. Applichiamo le formule dirette:</p>
$$\overline{AB} = \frac{S + D}{2} = \frac{84 + 18}{2} = \frac{102}{2} = 51\text{ cm}$$
$$\overline{CD} = \frac{S - D}{2} = \frac{84 - 18}{2} = \frac{66}{2} = 33\text{ cm}$$
<p>Verifica: $51 + 33 = 84\text{ cm}$ e $51 - 33 = 18\text{ cm}$.</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Esegui le seguenti conversioni ed esprimi la somma totale in millimetri:</p><p>$$0{,}04\text{ km} + 2{,}5\text{ dam} + 35\text{ dm} + 120\text{ mm}$$</p>`,
      answer: String.raw`$68\,620\text{ mm}$ (pari a $68{,}62\text{ m}$).`,
      solution: String.raw`
<p>Convertiamo ogni addendo in metri ($\text{m}$) e poi in millimetri ($\text{mm}$):</p>
<ul>
  <li>$0{,}04\text{ km} = 0{,}04 \times 1000\text{ m} = 40\text{ m} = 40\,000\text{ mm}$.</li>
  <li>$2{,}5\text{ dam} = 2{,}5 \times 10\text{ m} = 25\text{ m} = 25\,000\text{ mm}$.</li>
  <li>$35\text{ dm} = 35 \times 0{,}1\text{ m} = 3{,}5\text{ m} = 3\,500\text{ mm}$.</li>
  <li>$120\text{ mm}$ è già in millimetri.</li>
</ul>
<p>Sommiamo i valori omogenei:</p>
$$40\,000 + 25\,000 + 3\,500 + 120 = 68\,620\text{ mm}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un segmento $AB$ è i $\frac{4}{7}$ di un segmento $CD$ e la loro differenza è $27\text{ cm}$. Calcola la lunghezza di un terzo segmento $EF$ congruente alla metà della somma $AB + CD$.</p>`,
      answer: String.raw`$\overline{AB} = 36\text{ cm}$, $\overline{CD} = 63\text{ cm}$, $\overline{EF} = 49{,}5\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $\overline{AB} = 4u$ e $\overline{CD} = 7u$.</li>
  <li>La differenza è $\overline{CD} - \overline{AB} = 7u - 4u = 3u = 27\text{ cm}$, da cui $u = \frac{27}{3} = 9\text{ cm}$.</li>
  <li>Ricaviamo le due lunghezze: $\overline{AB} = 4 \times 9 = 36\text{ cm}$ e $\overline{CD} = 7 \times 9 = 63\text{ cm}$.</li>
  <li>La loro somma è $36 + 63 = 99\text{ cm}$ (oppure $11u = 11 \times 9 = 99\text{ cm}$).</li>
  <li>Pertanto $\overline{EF} = \dfrac{99}{2} = 49{,}5\text{ cm}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Tre punti $A, B, C$ appartengono alla stessa retta e si ha $\overline{AB} = 18\text{ cm}$ e $\overline{BC} = 8\text{ cm}$. Determina <strong>tutti i possibili valori</strong> della distanza tra il punto medio $M$ di $AB$ e il punto medio $N$ di $BC$.</p>`,
      answer: String.raw`$\overline{MN} = 13\text{ cm}$ oppure $\overline{MN} = 5\text{ cm}$.`,
      solution: String.raw`
<p>Poiché non è fissato l'ordine dei punti sulla retta, occorre esaminare i due casi possibili:</p>
<ol>
  <li><strong>Caso 1 ($B$ compreso tra $A$ e $C$):</strong> i segmenti $AB$ e $BC$ sono adiacenti. Per la proprietà dei punti medi:
  $$\overline{MN} = \overline{MB} + \overline{BN} = \frac{18}{2} + \frac{8}{2} = 9 + 4 = 13\text{ cm}.$$</li>
  <li><strong>Caso 2 ($C$ compreso tra $A$ e $B$):</strong> $BC$ è sovrapposto alla parte finale di $AB$. Mettendo $A$ in $0$, $B$ in $18$ e $C$ in $10$, si hanno $x_M = 9$ e $x_N = \frac{10 + 18}{2} = 14$. Quindi:
  $$\overline{MN} = |14 - 9| = 5\text{ cm}.$$
  Più in generale, quando due segmenti condividono un estremo e si sovrappongono sulla stessa retta, $\overline{MN} = \dfrac{|\overline{AB} - \overline{BC}|}{2} = \dfrac{18 - 8}{2} = 5\text{ cm}$.</li>
</ol>
<p><em>Nota:</em> il caso «$A$ compreso tra $B$ e $C$» è impossibile perché richiederebbe $\overline{BC} \gt \overline{AB}$, mentre $8 \lt 18$.</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Su una retta sono fissati, nell'ordine, i punti $A, B, C, D$ tali che $B$ è il punto medio di $AC$ e $C$ è il punto medio di $BD$. Sapendo che $\overline{AD} = 36\text{ cm}$, quanto misura il segmento $AC$?</p>`,
      options: [
        { label: "A", text: String.raw`$12\text{ cm}$` },
        { label: "B", text: String.raw`$18\text{ cm}$` },
        { label: "C", text: String.raw`$24\text{ cm}$` },
        { label: "D", text: String.raw`$27\text{ cm}$` },
        { label: "E", text: String.raw`$30\text{ cm}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Poiché $B$ è il punto medio di $AC$, abbiamo $\overline{AB} = \overline{BC} = u$. Poiché $C$ è il punto medio di $BD$, abbiamo $\overline{BC} = \overline{CD} = u$.</p>
<p>Quindi i tre segmenti consecutivi adiacenti $AB$, $BC$ e $CD$ sono tutti congruenti tra loro:</p>
$$\overline{AD} = \overline{AB} + \overline{BC} + \overline{CD} = 3u = 36\text{ cm} \implies u = 12\text{ cm}.$$
<p>Il segmento richiesto è $AC = AB + BC = 2u = 2 \times 12 = 24\text{ cm}$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($12\text{ cm}$):</strong> è la misura di un singolo terzo ($u = \overline{AB} = \overline{BC} = \overline{CD}$), non di $AC$.</li>
    <li><strong>B ($18\text{ cm}$):</strong> è la metà di $AD$, errore di chi assume che $B$ o $C$ sia il punto medio di $AD$.</li>
    <li><strong>D ($27\text{ cm}$):</strong> corrisponde a $\frac{3}{4}$ di $36$, cioè a dividere $AD$ in $4$ parti invece che in $3$.</li>
    <li><strong>E ($30\text{ cm}$):</strong> valore privo di corrispondenza con la partizione simmetrica di $AD$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Tre segmenti $a, b, c$ hanno lunghezza complessiva $125\text{ cm}$. Si sa che $b$ supera $a$ di $15\text{ cm}$ e che $c$ è il doppio di $b$. Qual è il rapporto $\dfrac{c}{a}$?</p>`,
      options: [
        { label: "A", text: String.raw`$2$` },
        { label: "B", text: String.raw`$\dfrac{7}{2}$` },
        { label: "C", text: String.raw`$3$` },
        { label: "D", text: String.raw`$4$` },
        { label: "E", text: String.raw`$\dfrac{5}{2}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Esprimiamo tutte le misure in funzione di $a$:</p>
<ul>
  <li>$b = a + 15$</li>
  <li>$c = 2b = 2(a + 15) = 2a + 30$</li>
</ul>
<p>Imponiamo che la somma sia $125$:</p>
$$a + (a + 15) + (2a + 30) = 125 \implies 4a + 45 = 125 \implies 4a = 80 \implies a = 20\text{ cm}.$$
<p>Calcoliamo $b$ e $c$:</p>
$$b = 20 + 15 = 35\text{ cm}, \qquad c = 2 \times 35 = 70\text{ cm}.$$
<p>Verifichiamo la somma: $20 + 35 + 70 = 125\text{ cm}$. Infine calcoliamo il rapporto richiesto:</p>
$$\frac{c}{a} = \frac{70}{20} = \frac{7}{2}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($2$):</strong> confonde il rapporto $\frac{c}{a}$ con il rapporto $\frac{c}{b} = 2$ dato dal testo.</li>
    <li><strong>C ($3$):</strong> errore di chi dimentica il termine $+30$ scrivendo $c = 2a + 15$ (che porterebbe a $4a + 30 = 125$ o a un rapporto approssimato).</li>
    <li><strong>D ($4$):</strong> si ottiene sommando $15$ invece di sottrarlo oppure arrotondando $70/20$ per eccesso.</li>
    <li><strong>E ($\frac{5}{2}$):</strong> è un valore vicino a $\frac{c-20}{20} = \frac{50}{20}$, errore di chi calcola $c = 2a + 10$ o confonde $b$ con $c$.</li>
  </ul>
</div>
`
    }
  ]
};
