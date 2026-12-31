window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-02"] = {
  id: "m1-02",
  sections: {
    intro: String.raw`
<p>Molte grandezze fondamentali della fisica — massa, tempo, temperatura, energia, carica elettrica — sono descritte completamente da un numero e da un'unità di misura: sono le <strong>grandezze scalari</strong>. Altre, come lo spostamento, la velocità, l'accelerazione, la forza, il campo elettrico e il campo magnetico, richiedono anche informazioni geometriche nello spazio: sono le <strong>grandezze vettoriali</strong>.</p>
<p>Nel TOLC-I il calcolo vettoriale compare trasversalmente in meccanica (scomposizione di forze su un piano inclinato, risultante di due forze), in cinematica (composizione delle velocità) e in elettromagnetismo (campo elettrico risultante, forza di Lorentz). Padroneggiarlo ora rende molto più semplici tutti i moduli successivi.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere chiaramente grandezze <strong>scalari</strong> e grandezze <strong>vettoriali</strong>, individuando modulo, direzione e verso.</li>
  <li>Eseguire la somma e la differenza di vettori sia con i metodi grafici (<strong>punta-coda</strong> e <strong>parallelogramma</strong>) sia analiticamente tramite <strong>componenti cartesiane</strong>.</li>
  <li>Scomporre un vettore lungo due assi ortogonali usando seno e coseno e ricostruirne modulo e angolo tramite il teorema di Pitagora.</li>
  <li>Calcolare e interpretare fisicamente il <strong>prodotto scalare</strong> ($\vec{a}\cdot\vec{b}$) e il <strong>prodotto vettoriale</strong> ($\vec{a}\times\vec{b}$), applicando la regola della mano destra.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati dalla lezione 1.1: unità di misura e omogeneità (si sommano solo vettori omogenei). È inoltre utile ricordare il teorema di Pitagora e i valori trigonometrici degli angoli notevoli ($0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ$).</p>
`,
    theory: String.raw`
<h3>1. Scalari vs vettori</h3>
<p>Una grandezza <strong>scalare</strong> si somma algebricamente secondo le regole ordinarie dei numeri reali: se aggiungo $2\,\text{kg}$ a $3\,\text{kg}$ ottengo sempre $5\,\text{kg}$. Una grandezza <strong>vettoriale</strong> $\vec{v}$ possiede invece tre attributi distinti:</p>
<ul>
  <li><strong>Modulo (o intensità):</strong> un numero reale non negativo, indicato con $v$ o $|\vec{v}|$, pari alla lunghezza geometrica della freccia in una data scala.</li>
  <li><strong>Direzione:</strong> la retta su cui giace il vettore (insieme a tutte le rette ad essa parallele).</li>
  <li><strong>Verso:</strong> uno dei due orientamenti possibili lungo quella direzione, indicato dalla punta della freccia.</li>
</ul>
<p>Ne consegue che due vettori di modulo $3$ e $4$ <em>non</em> hanno in generale somma di modulo $7$: la risultante dipende dall'angolo $\theta$ compreso tra essi. Solo se sono paralleli ed equiversi ($\theta = 0^\circ$) il modulo della somma vale $3 + 4 = 7$; se sono perpendicolari ($\theta = 90^\circ$) vale $\sqrt{3^2 + 4^2} = 5$; se sono antiparalleli ($\theta = 180^\circ$) vale $|3 - 4| = 1$.</p>

<h3>2. Metodi grafici e moltiplicazione per uno scalare</h3>
<p>Un <strong>vettore libero</strong> può essere traslato parallelamente a sé stesso senza cambiare. Questa proprietà consente due costruzioni equivalenti per sommare $\vec{a}$ e $\vec{b}$:</p>
<ul>
  <li><strong>Metodo punta-coda:</strong> si porta la coda di $\vec{b}$ sulla punta di $\vec{a}$; la somma $\vec{a} + \vec{b}$ va dalla coda di $\vec{a}$ alla punta di $\vec{b}$. È immediato anche per sommare tre o più vettori (poligonale).</li>
  <li><strong>Regola del parallelogramma:</strong> si fanno coincidere le code di $\vec{a}$ e $\vec{b}$ e si costruisce il parallelogramma che li ha come lati adiacenti; la diagonale uscente dalla coda comune è $\vec{a} + \vec{b}$. L'altra diagonale rappresenta la differenza $\vec{a} - \vec{b}$.</li>
</ul>
<p>Moltiplicare $\vec{v}$ per uno scalare reale $k$ produce un vettore $k\vec{v}$ con modulo $|k|\,v$, stessa direzione di $\vec{v}$, stesso verso se $k > 0$ e verso opposto se $k < 0$. In particolare, $-\vec{v}$ è il <strong>vettore opposto</strong> di $\vec{v}$ e la differenza è definita come $\vec{a} - \vec{b} = \vec{a} + (-\vec{b})$.</p>

<h3>3. Scomposizione cartesiana e versori</h3>
<p>Fissato un sistema di assi cartesiani ortogonali $(x, y)$ con versori (vettori di modulo $1$) $\hat{i}$ e $\hat{j}$, qualunque vettore $\vec{v}$ può essere espresso in modo unico come somma delle sue proiezioni ortogonali: $\vec{v} = v_x \hat{i} + v_y \hat{j}$. Questo trasforma un problema geometrico in due semplici operazioni algebriche scalari lungo $x$ e lungo $y$.</p>
<p>Se $\theta$ è l'angolo formato da $\vec{v}$ con il semiasse positivo delle $x$ (misurato in senso antiorario), il lato adiacente corrisponde al coseno ($v_x = v\cos\theta$) e il lato opposto al seno ($v_y = v\sin\theta$). Attenzione: nei problemi fisici (come il piano inclinato) l'angolo può essere dato rispetto alla verticale anziché all'orizzontale; la regola affidabile è sempre: <em>componente adiacente all'angolo $\to$ coseno; componente opposta all'angolo $\to$ seno</em>.</p>

<h3>4. Prodotto scalare e prodotto vettoriale</h3>
<p>Tra vettori non esiste una «divisione», ma esistono due prodotti fondamentali in fisica:</p>
<ul>
  <li><strong>Prodotto scalare ($\vec{a}\cdot\vec{b}$):</strong> restituisce uno <em>scalare</em> pari a $a\,b\cos\theta$. È massimo quando i vettori sono paralleli ed equiversi ($\cos 0^\circ = 1$), <strong>nullo quando sono perpendicolari</strong> ($\cos 90^\circ = 0$) e negativo quando l'angolo è ottuso. In fisica definisce il lavoro $W = \vec{F}\cdot\vec{s}$ e la potenza $P = \vec{F}\cdot\vec{v}$.</li>
  <li><strong>Prodotto vettoriale ($\vec{a}\times\vec{b}$ o $\vec{a}\wedge\vec{b}$):</strong> restituisce un <em>vettore</em> perpendicolare al piano individuato da $\vec{a}$ e $\vec{b}$, di modulo $a\,b\sin\theta$ (pari all'area del parallelogramma formato dai due vettori). È nullo se i vettori sono paralleli ($\sin 0^\circ = \sin 180^\circ = 0$) e massimo se sono perpendicolari. Il verso è dato dalla <strong>regola della mano destra</strong>; è anticommutativo: $\vec{a}\times\vec{b} = -(\vec{b}\times\vec{a})$. In fisica compare nel momento di una forza e nella forza di Lorentz.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Grandezza scalare e grandezza vettoriale</div>
  <p>Una <strong>grandezza scalare</strong> è completamente individuata da un numero reale seguito da un'unità di misura (es. massa, tempo, temperatura, energia, densità, potenziale elettrico). Una <strong>grandezza vettoriale</strong> è individuata da tre elementi: <em>modulo</em> (intensità non negativa), <em>direzione</em> (retta d'azione) e <em>verso</em> (orientamento sulla retta).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Versore</div>
  <p>Si chiama <strong>versore</strong> (o vettore unitario) un vettore adimensionale di modulo pari a $1$. I versori degli assi cartesiani destrorsi $(x, y, z)$ si indicano con $\hat{i}, \hat{j}, \hat{k}$ (oppure $\hat{u}_x, \hat{u}_y, \hat{u}_z$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Prodotto scalare ($\vec{a}\cdot\vec{b}$)</div>
  <p>Dati due vettori $\vec{a}$ e $\vec{b}$ formanti un angolo $\theta \in [0, \pi]$, il loro <strong>prodotto scalare</strong> è il numero reale $\vec{a}\cdot\vec{b} = |\vec{a}|\,|\vec{b}|\cos\theta$. Esso è commutativo: $\vec{a}\cdot\vec{b} = \vec{b}\cdot\vec{a}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Prodotto vettoriale ($\vec{a}\times\vec{b}$)</div>
  <p>Dati due vettori $\vec{a}$ e $\vec{b}$ formanti un angolo $\theta \in [0, \pi]$, il loro <strong>prodotto vettoriale</strong> $\vec{c} = \vec{a}\times\vec{b}$ è il vettore con modulo $|\vec{c}| = |\vec{a}|\,|\vec{b}|\sin\theta$, direzione perpendicolare al piano di $\vec{a}$ e $\vec{b}$, e verso determinato dalla <em>regola della mano destra</em> (pollice su $\vec{a}$, indice su $\vec{b}$, medio su $\vec{c}$, oppure ruotando $\vec{a}$ verso $\vec{b}$ con le dita: il pollice indica $\vec{c}$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Scomposizione, ricostruzione e somma per componenti</div>
  <ul>
    <li><strong>Componenti cartesiane (angolo $\theta$ con il semiasse $+x$):</strong> $v_x = v\cos\theta$, $\; v_y = v\sin\theta$.</li>
    <li><strong>Modulo e direzione:</strong> $v = \sqrt{v_x^2 + v_y^2}$, $\; \tan\theta = \dfrac{v_y}{v_x}$ (controllare sempre il quadrante in base ai segni di $v_x$ e $v_y$!).</li>
    <li><strong>Somma e differenza per componenti:</strong> se $\vec{r} = \vec{a} \pm \vec{b}$, allora $r_x = a_x \pm b_x$, $\; r_y = a_y \pm b_y$, $\; r_z = a_z \pm b_z$.</li>
    <li><strong>Teorema del coseno (modulo della somma):</strong> $|\vec{a} + \vec{b}| = \sqrt{a^2 + b^2 + 2ab\cos\theta}$ (con $\theta$ angolo tra le code di $\vec{a}$ e $\vec{b}$).</li>
    <li><strong>Disuguaglianza triangolare (range del modulo della somma):</strong> $|a - b| \le |\vec{a} + \vec{b}| \le a + b$.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Prodotti tra vettori in forma geometrica e cartesiana</div>
  <ul>
    <li><strong>Prodotto scalare:</strong> $\vec{a}\cdot\vec{b} = ab\cos\theta = a_x b_x + a_y b_y + a_z b_z$.</li>
    <li><strong>Condizione di ortogonalità ($\theta = 90^\circ$):</strong> $\vec{a} \perp \vec{b} \iff \vec{a}\cdot\vec{b} = 0$ (per vettori non nulli).</li>
    <li><strong>Modulo del prodotto vettoriale:</strong> $|\vec{a}\times\vec{b}| = ab\sin\theta$.</li>
    <li><strong>Condizione di parallelismo ($\theta = 0^\circ$ o $180^\circ$):</strong> $\vec{a} \parallel \vec{b} \iff \vec{a}\times\vec{b} = \vec{0}$.</li>
    <li><strong>Anticommutatività:</strong> $\vec{a}\times\vec{b} = -(\vec{b}\times\vec{a})$; in particolare $\vec{a}\times\vec{a} = \vec{0}$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Angolo $\theta$</th>
        <th class="center">$\cos\theta$</th>
        <th class="center">$\sin\theta$</th>
        <th class="center">$|\vec{a}+\vec{b}|$</th>
        <th class="center">$\vec{a}\cdot\vec{b}$</th>
        <th class="center">$|\vec{a}\times\vec{b}|$</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>$0^\circ$ (equiversi)</td><td class="center">$1$</td><td class="center">$0$</td><td class="center">$a + b$</td><td class="center">$+ab$</td><td class="center">$0$</td></tr>
      <tr><td>$60^\circ$</td><td class="center">$1/2$</td><td class="center">$\sqrt{3}/2$</td><td class="center">$\sqrt{a^2+b^2+ab}$</td><td class="center">$ab/2$</td><td class="center">$ab\sqrt{3}/2$</td></tr>
      <tr><td>$90^\circ$ (perpendicolari)</td><td class="center">$0$</td><td class="center">$1$</td><td class="center">$\sqrt{a^2+b^2}$</td><td class="center">$0$</td><td class="center">$ab$</td></tr>
      <tr><td>$120^\circ$</td><td class="center">$-1/2$</td><td class="center">$\sqrt{3}/2$</td><td class="center">$\sqrt{a^2+b^2-ab}$</td><td class="center">$-ab/2$</td><td class="center">$ab\sqrt{3}/2$</td></tr>
      <tr><td>$180^\circ$ (opposti)</td><td class="center">$-1$</td><td class="center">$0$</td><td class="center">$|a - b|$</td><td class="center">$-ab$</td><td class="center">$0$</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Modulo della somma tramite il prodotto scalare</div>
  <p>Per ogni vettore $\vec{r}$ vale $|\vec{r}|^2 = \vec{r}\cdot\vec{r}$. Ponendo $\vec{r} = \vec{a} + \vec{b}$ e sfruttando la distributività e la commutatività del prodotto scalare:</p>
  $$|\vec{a} + \vec{b}|^2 = (\vec{a} + \vec{b})\cdot(\vec{a} + \vec{b}) = \vec{a}\cdot\vec{a} + 2\,\vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{b} = a^2 + b^2 + 2ab\cos\theta.$$
  <p>Estraendo la radice quadrata si ottiene $|\vec{a}+\vec{b}| = \sqrt{a^2 + b^2 + 2ab\cos\theta}$. Per la differenza $\vec{a} - \vec{b}$ basta sostituire $\vec{b}$ con $-\vec{b}$ (cambiando segno al termine misto): $|\vec{a}-\vec{b}| = \sqrt{a^2 + b^2 - 2ab\cos\theta}$. Poiché $-1 \le \cos\theta \le 1$, segue subito la disuguaglianza triangolare $|a-b| \le |\vec{a}+\vec{b}| \le a+b$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Espressione cartesiana del prodotto scalare</div>
  <p>Scriviamo $\vec{a} = a_x\hat{i} + a_y\hat{j}$ e $\vec{b} = b_x\hat{i} + b_y\hat{j}$. Poiché i versori sono ortogonali e unitari, valgono $\hat{i}\cdot\hat{i} = \hat{j}\cdot\hat{j} = 1$ e $\hat{i}\cdot\hat{j} = \hat{j}\cdot\hat{i} = 0$. Sviluppando il prodotto:</p>
  $$\vec{a}\cdot\vec{b} = a_x b_x (\hat{i}\cdot\hat{i}) + a_x b_y (\hat{i}\cdot\hat{j}) + a_y b_x (\hat{j}\cdot\hat{i}) + a_y b_y (\hat{j}\cdot\hat{j}) = a_x b_x + a_y b_y.$$
  <p>L'estensione allo spazio tridimensionale aggiunge semplicemente il termine $a_z b_z$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Somma di due vettori di ugual modulo a $120^\circ$</div>
  <p>Siano $|\vec{a}| = |\vec{b}| = F$ con angolo $\theta = 120^\circ$ ($\cos 120^\circ = -\frac{1}{2}$). Applicando la formula del modulo della somma:</p>
  $$|\vec{a} + \vec{b}| = \sqrt{F^2 + F^2 + 2F^2\left(-\frac{1}{2}\right)} = \sqrt{2F^2 - F^2} = \sqrt{F^2} = F.$$
  <p>Questo risultato ricorre spessissimo nel TOLC-I: due forze identiche formanti un angolo di $120^\circ$ hanno risultante di modulo <em>uguale</em> a ciascuna delle due forze, diretta lungo la bisettrice. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Somma di due vettori perpendicolari</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una barca attraversa un fiume: la sua velocità rispetto all'acqua è $\vec{v}_b$ di modulo $4{,}0\,\text{m/s}$ verso Nord, mentre la corrente ha velocità $\vec{v}_c$ di modulo $3{,}0\,\text{m/s}$ verso Est. Calcola modulo e direzione della velocità risultante $\vec{v}_{\text{ris}}$ rispetto alla riva.</p>
    <ol class="step-list">
      <li>Fissiamo l'asse $x$ verso Est e l'asse $y$ verso Nord. I due vettori sono ortogonali: $\vec{v}_c = (3{,}0;\; 0)\,\text{m/s}$ e $\vec{v}_b = (0;\; 4{,}0)\,\text{m/s}$.</li>
      <li>Sommiamo le componenti omologhe: $\vec{v}_{\text{ris}} = (3{,}0;\; 4{,}0)\,\text{m/s}$.</li>
      <li>Calcoliamo il modulo con il teorema di Pitagora (terna pitagorica $3$-$4$-$5$):
      $$v_{\text{ris}} = \sqrt{3{,}0^2 + 4{,}0^2} = \sqrt{9 + 16} = \sqrt{25} = 5{,}0\,\text{m/s}.$$</li>
      <li>L'angolo $\theta$ rispetto all'Est (asse $x$) soddisfa $\tan\theta = \frac{v_y}{v_x} = \frac{4}{3} \approx 1{,}33$, quindi $\theta \approx 53^\circ$ a Nord di Est.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Scomposizione e risultante di tre vettori nel piano</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Su un punto agiscono tre forze complanari: $\vec{F}_1 = 10\,\text{N}$ diretta a $0^\circ$ (lungo $+x$), $\vec{F}_2 = 10\,\text{N}$ diretta a $60^\circ$ e $\vec{F}_3 = 5\,\text{N}$ diretta a $180^\circ$ (lungo $-x$). Determina le componenti e il modulo della forza risultante $\vec{R}$.</p>
    <ol class="step-list">
      <li>Scomponiamo ogni forza (ricordando $\cos 60^\circ = \frac{1}{2}$ e $\sin 60^\circ = \frac{\sqrt{3}}{2}$):
        <ul>
          <li>$F_{1x} = +10\,\text{N}, \quad F_{1y} = 0\,\text{N}$.</li>
          <li>$F_{2x} = 10\cos 60^\circ = +5\,\text{N}, \quad F_{2y} = 10\sin 60^\circ = +5\sqrt{3}\,\text{N}$.</li>
          <li>$F_{3x} = -5\,\text{N}, \quad F_{3y} = 0\,\text{N}$.</li>
        </ul>
      </li>
      <li>Sommiamo separatamente lungo $x$ e lungo $y$:
      $$R_x = 10 + 5 - 5 = 10\,\text{N}, \qquad R_y = 0 + 5\sqrt{3} + 0 = 5\sqrt{3}\,\text{N}.$$</li>
      <li>Calcoliamo il modulo della risultante:
      $$R = \sqrt{R_x^2 + R_y^2} = \sqrt{10^2 + (5\sqrt{3})^2} = \sqrt{100 + 75} = \sqrt{175} = 5\sqrt{7}\,\text{N} \approx 13{,}2\,\text{N}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Angolo tra due vettori tramite prodotto scalare</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due vettori nel piano cartesiano sono $\vec{a} = 3\hat{i} + 4\hat{j}$ e $\vec{b} = 4\hat{i} - 3\hat{j}$. Determina il prodotto scalare $\vec{a}\cdot\vec{b}$, l'angolo $\theta$ tra essi e il modulo del prodotto vettoriale $|\vec{a}\times\vec{b}|$.</p>
    <ol class="step-list">
      <li>Calcoliamo il prodotto scalare in forma cartesiana:
      $$\vec{a}\cdot\vec{b} = a_x b_x + a_y b_y = (3)(4) + (4)(-3) = 12 - 12 = 0.$$</li>
      <li>Poiché né $\vec{a}$ né $\vec{b}$ sono nulli (entrambi hanno modulo $\sqrt{3^2 + 4^2} = 5$), il prodotto scalare nullo implica immediatamente che $\cos\theta = 0$, quindi $\theta = 90^\circ$ (i vettori sono <strong>ortogonali</strong>).</li>
      <li>Con $\theta = 90^\circ$ ($\sin 90^\circ = 1$), il modulo del prodotto vettoriale vale:
      $$|\vec{a}\times\vec{b}| = |\vec{a}|\,|\vec{b}|\sin 90^\circ = 5 \cdot 5 \cdot 1 = 25.$$
      Verso: da $\vec{a}$ (primo quadrante) verso $\vec{b}$ (quarto quadrante) si ruota in senso <em>orario</em>, quindi con la regola della mano destra $\vec{a}\times\vec{b}$ è entrante nel foglio ($-25\hat{k}$).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 250" width="740" height="250" role="img" aria-label="Confronto tra metodo punta-coda e regola del parallelogramma per la somma di due vettori">
    <defs>
      <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
      <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950"></path>
      </marker>
      <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#e3b341"></path>
      </marker>
      <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
    </defs>

    <!-- Left panel: Punta-coda -->
    <rect x="20" y="18" width="330" height="214" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="185" y="42" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Metodo punta-coda</text>
    <!-- vector a -->
    <line x1="65" y1="185" x2="215" y2="185" stroke="#58a6ff" stroke-width="3" marker-end="url(#arr-blue)"></line>
    <text x="140" y="206" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">a</text>
    <!-- vector b from tip of a -->
    <line x1="215" y1="185" x2="295" y2="90" stroke="#3fb950" stroke-width="3" marker-end="url(#arr-green)"></line>
    <text x="272" y="148" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#3fb950">b</text>
    <!-- resultant a + b -->
    <line x1="65" y1="185" x2="292" y2="93" stroke="#e3b341" stroke-width="3" marker-end="url(#arr-amber)"></line>
    <text x="164" y="126" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">r = a + b</text>
    <circle cx="65" cy="185" r="3.5" fill="#e6edf3"></circle>

    <!-- Right panel: Parallelogramma -->
    <rect x="390" y="18" width="330" height="214" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="555" y="42" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Regola del parallelogramma</text>
    <!-- dashed sides -->
    <line x1="590" y1="185" x2="670" y2="90" stroke="#444c56" stroke-width="1.6" stroke-dasharray="5,4"></line>
    <line x1="520" y1="90" x2="670" y2="90" stroke="#444c56" stroke-width="1.6" stroke-dasharray="5,4"></line>
    <!-- vector a -->
    <line x1="440" y1="185" x2="588" y2="185" stroke="#58a6ff" stroke-width="3" marker-end="url(#arr-blue)"></line>
    <text x="515" y="206" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">a</text>
    <!-- vector b from same tail -->
    <line x1="440" y1="185" x2="518" y2="93" stroke="#3fb950" stroke-width="3" marker-end="url(#arr-green)"></line>
    <text x="462" y="132" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#3fb950">b</text>
    <!-- sum diagonal -->
    <line x1="440" y1="185" x2="667" y2="92" stroke="#e3b341" stroke-width="3" marker-end="url(#arr-amber)"></line>
    <text x="615" y="128" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e3b341">a + b</text>
    <!-- diff diagonal a - b -->
    <line x1="520" y1="90" x2="587" y2="182" stroke="#f78166" stroke-width="2.2" marker-end="url(#arr-red)"></line>
    <text x="568" y="160" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166">a − b</text>
    <!-- angle arc -->
    <path d="M 472 185 A 32 32 0 0 0 461 160" fill="none" stroke="#9aa4b2" stroke-width="1.5"></path>
    <text x="480" y="172" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2">θ</text>
    <circle cx="440" cy="185" r="3.5" fill="#e6edf3"></circle>
  </svg>
  <div class="visual-caption">Figura 1 — Le due costruzioni grafiche della somma vettoriale. Nella regola del parallelogramma la diagonale principale è $\vec{a}+\vec{b}$, mentre l'altra diagonale (diretta dalla punta di $\vec{b}$ alla punta di $\vec{a}$) è $\vec{a}-\vec{b}$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 250" width="720" height="250" role="img" aria-label="Scomposizione cartesiana di un vettore v nelle componenti vx e vy">
    <defs>
      <marker id="arr-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
      <marker id="arr-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#d2a8ff"></path>
      </marker>
      <marker id="arr-vx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
      <marker id="arr-vy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#39c5cf"></path>
      </marker>
    </defs>

    <!-- Axes -->
    <line x1="70" y1="205" x2="395" y2="205" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#arr-axis)"></line>
    <line x1="100" y1="230" x2="100" y2="28" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#arr-axis)"></line>
    <text x="404" y="210" font-family="ui-monospace, monospace" font-size="13" fill="#e6edf3">x</text>
    <text x="86" y="34" font-family="ui-monospace, monospace" font-size="13" fill="#e6edf3">y</text>

    <!-- Projections -->
    <line x1="310" y1="68" x2="310" y2="205" stroke="#444c56" stroke-width="1.5" stroke-dasharray="5,4"></line>
    <line x1="100" y1="68" x2="310" y2="68" stroke="#444c56" stroke-width="1.5" stroke-dasharray="5,4"></line>

    <!-- Right angle marker -->
    <polyline points="298,205 298,193 310,193" fill="none" stroke="#9aa4b2" stroke-width="1.2"></polyline>

    <!-- Components -->
    <line x1="100" y1="205" x2="306" y2="205" stroke="#58a6ff" stroke-width="3.2" marker-end="url(#arr-vx)"></line>
    <line x1="100" y1="205" x2="100" y2="72" stroke="#39c5cf" stroke-width="3.2" marker-end="url(#arr-vy)"></line>

    <!-- Vector v -->
    <line x1="100" y1="205" x2="307" y2="70" stroke="#d2a8ff" stroke-width="3.4" marker-end="url(#arr-v)"></line>

    <!-- Angle arc -->
    <path d="M 155 205 A 55 55 0 0 0 146 175" fill="none" stroke="#e3b341" stroke-width="2"></path>
    <text x="163" y="191" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341">θ</text>

    <!-- Labels -->
    <text x="205" y="226" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">vₓ = v·cos θ</text>
    <text x="58" y="142" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">vᵧ = v·sin θ</text>
    <text x="190" y="122" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#d2a8ff">v</text>

    <!-- Summary Card -->
    <rect x="440" y="42" width="256" height="168" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="568" y="68" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Regola rapida dei segni</text>
    <line x1="458" y1="80" x2="678" y2="80" stroke="#30363d" stroke-width="1"></line>
    <text x="458" y="106" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">• I quadrante:  vₓ &gt; 0,  vᵧ &gt; 0</text>
    <text x="458" y="128" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">• II quadrante: vₓ &lt; 0,  vᵧ &gt; 0</text>
    <text x="458" y="150" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">• III quadrante: vₓ &lt; 0,  vᵧ &lt; 0</text>
    <text x="458" y="172" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">• IV quadrante: vₓ &gt; 0,  vᵧ &lt; 0</text>
    <text x="568" y="196" font-family="ui-monospace, monospace" font-size="11" fill="#e3b341" text-anchor="middle">Modulo: v = √(vₓ² + vᵧ²)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Scomposizione di $\vec{v}$ nel piano cartesiano. Il cateto adiacente a $\theta$ prende sempre il coseno, quello opposto prende sempre il seno.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Sommare i moduli come fossero scalari</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che la risultante di due forze di $6\,\text{N}$ e $8\,\text{N}$ vale sempre $14\,\text{N}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $14\,\text{N}$ è soltanto il <em>valore massimo</em> possibile (quando le forze hanno stessa direzione e verso). A seconda dell'angolo tra esse, il modulo può assumere qualunque valore tra $|6 - 8| = 2\,\text{N}$ e $6 + 8 = 14\,\text{N}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre la somma per componenti o la formula $|\vec{a}+\vec{b}| = \sqrt{a^2 + b^2 + 2ab\cos\theta}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Associare automaticamente «$x \to \cos\theta$» e «$y \to \sin\theta$»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in un problema dove l'angolo $\alpha$ è formato con la verticale (asse $y$), scrivere $v_x = v\cos\alpha$ e $v_y = v\sin\alpha$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se l'angolo è riferito all'asse $y$, il cateto adiacente all'angolo è $v_y$ (che quindi prende $\cos\alpha$), mentre $v_x$ è il cateto opposto ($\sin\alpha$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> memorizza la regola geometrica universale: <em>adiacente $\to \cos$, opposto $\to \sin$</em>, e controlla i casi limite ($\alpha = 0^\circ$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere prodotto scalare nullo e vettori paralleli</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dedurre che se $\vec{a}\cdot\vec{b} = 0$ (con vettori non nulli) allora $\vec{a}$ e $\vec{b}$ sono paralleli.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il prodotto scalare contiene $\cos\theta$, che si annulla a $90^\circ$ (vettori <strong>perpendicolari</strong>). È il prodotto vettoriale ($\sin\theta$) che si annulla quando i vettori sono paralleli o antiparalleli.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\vec{a}\cdot\vec{b} = 0 \iff \vec{a}\perp\vec{b}$; $\;\vec{a}\times\vec{b} = \vec{0} \iff \vec{a}\parallel\vec{b}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare i segni delle componenti quando si ricostruisce l'angolo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $\vec{v} = (-3;\; -3)$, calcolare $\tan\theta = (-3)/(-3) = 1$ e concludere $\theta = 45^\circ$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la tangente ha periodo $180^\circ$: i vettori $(3;3)$ e $(-3;-3)$ hanno la stessa tangente ma giacciono in quadranti opposti (I e III quadrante).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> prima individua il quadrante dai segni di $v_x$ e $v_y$ (qui III quadrante), poi somma $180^\circ$: $\theta = 45^\circ + 180^\circ = 225^\circ$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Scalari vs vettori:</strong> lo scalare è definito da numero + unità; il vettore da <em>modulo, direzione e verso</em>.</li>
    <li><strong>Range della somma:</strong> $|a - b| \le |\vec{a} + \vec{b}| \le a + b$; valore esatto $|\vec{a}+\vec{b}| = \sqrt{a^2 + b^2 + 2ab\cos\theta}$.</li>
    <li><strong>Componenti:</strong> il lato adiacente all'angolo usa $\cos$, il lato opposto usa $\sin$; modulo $v = \sqrt{v_x^2 + v_y^2}$.</li>
    <li><strong>Prodotto scalare:</strong> $\vec{a}\cdot\vec{b} = ab\cos\theta = a_xb_x + a_yb_y + a_zb_z$ (numero, commutativo, nullo per $\vec{a}\perp\vec{b}$).</li>
    <li><strong>Prodotto vettoriale:</strong> $|\vec{a}\times\vec{b}| = ab\sin\theta$ (vettore perpendicolare al piano, regola mano destra, anticommutativo, nullo per $\vec{a}\parallel\vec{b}$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Classifica le seguenti grandezze fisiche in <strong>scalari</strong> (S) o <strong>vettoriali</strong> (V): (a) massa; (b) spostamento; (c) energia cinetica; (d) forza peso; (e) temperatura; (f) accelerazione; (g) pressione; (h) campo elettrico.</p>`,
      answer: String.raw`Scalari: (a), (c), (e), (g). Vettoriali: (b), (d), (f), (h).`,
      solution: String.raw`
<ul>
  <li><strong>Scalari:</strong> massa (a), energia cinetica (c), temperatura (e), pressione (g — è definita come rapporto tra modulo della forza perpendicolare e superficie, $p = F_\perp/S$).</li>
  <li><strong>Vettoriali:</strong> spostamento (b), forza peso (d), accelerazione (f), campo elettrico (h) — tutte richiedono modulo, direzione e verso per essere completamente definite.</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un vettore forza $\vec{F}$ ha modulo $20\,\text{N}$ e forma un angolo di $30^\circ$ sopra l'asse orizzontale $+x$. Calcola le sue componenti cartesiane $F_x$ e $F_y$ (lascia il risultato esatto con radicale e dai anche il valore approssimato).</p>`,
      answer: String.raw`$F_x = 10\sqrt{3}\,\text{N} \approx 17{,}3\,\text{N}$; $F_y = 10\,\text{N}$.`,
      solution: String.raw`
<p>Ricordando che $\cos 30^\circ = \frac{\sqrt{3}}{2} \approx 0{,}866$ e $\sin 30^\circ = \frac{1}{2}$:</p>
$$F_x = F\cos 30^\circ = 20 \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3}\,\text{N} \approx 17{,}3\,\text{N},$$
$$F_y = F\sin 30^\circ = 20 \cdot \frac{1}{2} = 10\,\text{N}.$$
<p>Verifica col teorema di Pitagora: $\sqrt{(10\sqrt{3})^2 + 10^2} = \sqrt{300 + 100} = \sqrt{400} = 20\,\text{N}$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un escursionista percorre prima $6\,\text{km}$ verso Est, poi $10\,\text{km}$ verso Nord e infine $14\,\text{km}$ verso Ovest. Determina le componenti e il modulo del vettore spostamento totale rispetto al punto di partenza.</p>`,
      answer: String.raw`$\vec{s}_{\text{tot}} = (-8;\; +10)\,\text{km}$; modulo $2\sqrt{41}\,\text{km} \approx 12{,}8\,\text{km}$.`,
      solution: String.raw`
<p>Fissiamo $+x$ verso Est e $+y$ verso Nord:</p>
<ol>
  <li>I tre spostamenti sono: $\vec{s}_1 = (+6;\; 0)\,\text{km}$, $\vec{s}_2 = (0;\; +10)\,\text{km}$, $\vec{s}_3 = (-14;\; 0)\,\text{km}$.</li>
  <li>Sommiamo le componenti:
  $$s_x = 6 + 0 - 14 = -8\,\text{km}, \qquad s_y = 0 + 10 + 0 = +10\,\text{km}.$$</li>
  <li>Modulo dello spostamento totale:
  $$|\vec{s}_{\text{tot}}| = \sqrt{(-8)^2 + 10^2} = \sqrt{64 + 100} = \sqrt{164} = 2\sqrt{41}\,\text{km} \approx 12{,}8\,\text{km}.$$</li>
  <li>Si noti che la distanza totale percorsa lungo il cammino è $6 + 10 + 14 = 30\,\text{km}$, molto maggiore del modulo dello spostamento.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina il valore del parametro reale $k$ affinché i due vettori $\vec{u} = 2\hat{i} + k\hat{j}$ e $\vec{v} = 6\hat{i} - 4\hat{j}$ risultino: (a) perpendicolari; (b) paralleli.</p>`,
      answer: String.raw`(a) $k = 3$; (b) $k = -\frac{4}{3}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) Perpendicolari ($\vec{u}\cdot\vec{v} = 0$):</strong>
  $$2 \cdot 6 + k \cdot (-4) = 0 \implies 12 - 4k = 0 \implies k = 3.$$</li>
  <li><strong>(b) Paralleli (componenti proporzionali):</strong> deve esistere uno scalare $\lambda$ tale che $\vec{v} = \lambda\vec{u}$, cioè:
  $$\frac{v_x}{u_x} = \frac{v_y}{u_y} \implies \frac{6}{2} = \frac{-4}{k} \implies 3 = \frac{-4}{k} \implies k = -\frac{4}{3}.$$
  Verifica: $\vec{u} = 2\hat{i} - \frac{4}{3}\hat{j}$, moltiplicato per $3$ dà esattamente $6\hat{i} - 4\hat{j} = \vec{v}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Due forze hanno moduli $F_1 = 5\,\text{N}$ e $F_2 = 9\,\text{N}$ e agiscono sullo stesso punto materiale. Quale dei seguenti valori <strong>non può</strong> rappresentare il modulo della loro forza risultante?</p>`,
      options: [
        { label: "A", text: String.raw`$4\,\text{N}$` },
        { label: "B", text: String.raw`$7\,\text{N}$` },
        { label: "C", text: String.raw`$10{,}3\,\text{N}$` },
        { label: "D", text: String.raw`$14\,\text{N}$` },
        { label: "E", text: String.raw`$3\,\text{N}$` }
      ],
      correctOption: "E",
      solution: String.raw`
<p>Per la disuguaglianza triangolare, il modulo della risultante $\vec{R} = \vec{F}_1 + \vec{F}_2$ deve essere compreso nell'intervallo:</p>
$$|F_1 - F_2| \le R \le F_1 + F_2.$$
<p>Sostituendo $F_1 = 5\,\text{N}$ e $F_2 = 9\,\text{N}$:</p>
$$|5 - 9| \le R \le 5 + 9 \implies 4\,\text{N} \le R \le 14\,\text{N}.$$
<p>Tra le opzioni proposte, l'unico valore esterno all'intervallo $[4;\, 14]\,\text{N}$ è $3\,\text{N}$ (opzione <strong>E</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($4\,\text{N}$):</strong> valore minimo possibile (forze opposte, $\theta = 180^\circ$).</li>
    <li><strong>B ($7\,\text{N}$) e C ($10{,}3\,\text{N}$):</strong> valori interni all'intervallo ($10{,}3 \approx \sqrt{5^2 + 9^2}$ corrisponde a $\theta = 90^\circ$).</li>
    <li><strong>D ($14\,\text{N}$):</strong> valore massimo possibile (forze equiverse, $\theta = 0^\circ$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Due vettori $\vec{a}$ e $\vec{b}$ hanno lo stesso modulo $a = b = 6$ e formano tra loro un angolo $\theta = 120^\circ$. Quanto vale il modulo del vettore somma $|\vec{a} + \vec{b}|$?</p>`,
      options: [
        { label: "A", text: String.raw`$0$` },
        { label: "B", text: String.raw`$6$` },
        { label: "C", text: String.raw`$6\sqrt{2}$` },
        { label: "D", text: String.raw`$6\sqrt{3}$` },
        { label: "E", text: String.raw`$12$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Applichiamo la formula del modulo della somma con $a = b = 6$ e $\cos 120^\circ = -\frac{1}{2}$:</p>
$$|\vec{a} + \vec{b}| = \sqrt{a^2 + b^2 + 2ab\cos 120^\circ} = \sqrt{36 + 36 + 2(36)\left(-\frac{1}{2}\right)} = \sqrt{72 - 36} = \sqrt{36} = 6.$$
<p>Risposta corretta: <strong>B</strong>. (Geometricamente i due vettori e la loro risultante formano due triangoli equilateri accostati.)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($0$):</strong> corrisponde a $\theta = 180^\circ$ (vettori opposti).</li>
    <li><strong>C ($6\sqrt{2}$):</strong> corrisponde a $\theta = 90^\circ$ (vettori perpendicolari).</li>
    <li><strong>D ($6\sqrt{3}$):</strong> corrisponde a $\theta = 60^\circ$, oppure al modulo della <em>differenza</em> $|\vec{a}-\vec{b}|$ a $120^\circ$!</li>
    <li><strong>E ($12$):</strong> corrisponde a $\theta = 0^\circ$ (vettori paralleli ed equiversi).</li>
  </ul>
</div>
`
    }
  ]
};
