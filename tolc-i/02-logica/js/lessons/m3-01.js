window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-01"] = {
  id: "m3-01",
  sections: {
    intro: String.raw`
<p>Il <strong>riconoscimento di schemi e sequenze</strong> è una competenza trasversale che nel TOLC-I compare sia in forma numerica (trovare il termine mancante in una successione), sia in forma alfabetica o alfanumerica, sia in forma visivo-geometrica (matrici di figure che ruotano, si riflettono o cambiano numero di elementi).</p>
<p>Improvisare «a occhio» funziona soltanto con le progressioni più banali. Questa lezione ti fornisce un <strong>algoritmo diagnostico ordinato</strong> — basato sul metodo delle differenze successive, sulla scomposizione in sotto-sequenze alternate e sulla lettura sistematica delle trasformazioni geometriche — che permette di identificare la regola nascosta in meno di 45 secondi.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere progressioni <strong>aritmetiche</strong>, <strong>geometriche</strong>, polinomiali (quadrati/cubi) e successioni definite per <strong>ricorrenza</strong>.</li>
  <li>Applicare il <strong>metodo delle differenze prime e seconde</strong> ($\Delta_1, \Delta_2$) per trovare la legge generatrice e prevedere il termine successivo.</li>
  <li>Smontare <strong>serie alternate, intrecciate e a coppie</strong> separando i termini di posto pari da quelli di posto dispari.</li>
  <li>Risolvere <strong>sequenze alfabetiche e alfanumeriche</strong> gestendo correttamente sia l'alfabeto italiano ($21$ lettere) sia quello inglese ($26$ lettere).</li>
  <li>Analizzare <strong>schemi visivi e matrici $3 \times 3$</strong> separando le variabili grafiche (posizione, rotazione, simmetria, riempimento, conteggio).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Si richiama la capacità di riconoscere relazioni strutturali tra elementi introdotta in <a href="#lesson/m2-03">2.3 — Individuazione di relazioni tra elementi</a>, insieme all'aritmetica di base (potenze, prodotti, divisioni).</p>
`,
    theory: String.raw`
<h3>1. L'ordine diagnostico per le sequenze numeriche</h3>
<p>Davanti a una successione di numeri $a_1, a_2, a_3, a_4, \dots$, esegui i controlli sempre in questa sequenza di complessità crescente:</p>
<ol>
  <li><strong>Calcola le differenze prime</strong> $d_n = a_{n+1} - a_n$. Se sono costanti, la sequenza è una <em>progressione aritmetica</em>. Se variano regolarmente, calcola le <strong>differenze seconde</strong> $\Delta_2$: se queste sono costanti, la legge è quadratica ($a_n = An^2 + Bn + C$).</li>
  <li><strong>Calcola i rapporti</strong> $r_n = a_{n+1} / a_n$. Se sono costanti, è una <em>progressione geometrica</em> (ogni termine si ottiene moltiplicando il precedente per la ragione $q$).</li>
  <li><strong>Controlla regole alternate di operazioni:</strong> per esempio $+2, \times 2, +2, \times 2$ oppure $\times 3, -1, \times 3, -1$.</li>
  <li><strong>Controlla le ricorrenze a più termini:</strong> ogni termine dipende dai due precedenti, come in Fibonacci ($a_n = a_{n-1} + a_{n-2}$).</li>
  <li><strong>Controlla l'intreccio (due sequenze in una):</strong> se i numeri salgono e scendono bruscamente (es. $2, 30, 5, 25, 8, 20$), separa immediatamente i termini di posto <em>dispari</em> ($2, 5, 8\dots$) da quelli di posto <em>pari</em> ($30, 25, 20\dots$).</li>
  <li><strong>Controlla numeri notevoli e proprietà aritmetiche:</strong> numeri primi ($2, 3, 5, 7, 11, 13\dots$), quadrati perfetti ($1, 4, 9, 16, 25\dots$), cubi ($1, 8, 27, 64\dots$), fattoriali ($1, 2, 6, 24, 120\dots$) o manipolazioni delle <em>cifre</em> (somma o prodotto delle cifre).</li>
</ol>

<h3>2. Progressioni aritmetiche, geometriche e differenze finite</h3>
<p>Una <strong>progressione aritmetica (PA)</strong> cresce (o decresce) di una quantità fissa $d$ (la <em>ragione</em>): $a_n = a_1 + (n-1)d$. Le differenze prime sono tutte uguali a $d$. Una <strong>progressione geometrica (PG)</strong> moltiplica per un fattore costante $q$: $a_n = a_1 \cdot q^{n-1}$. Nota una firma inconfondibile: nelle PG anche le differenze prime formano a loro volta una progressione geometrica di ragione $q$!</p>
<p>Quando le differenze prime crescono in modo lineare (per esempio $+2, +4, +6, +8$), le differenze seconde sono costanti ($+2, +2, +2$). Più in generale, se il termine $a_n$ è un polinomio di grado $k$ in $n$, allora le differenze $k$-esime risultano costanti.</p>

<h3>3. Serie a coppie e operazioni interne</h3>
<p>In alcuni quesiti TOLC-I la sequenza va letta a <strong>blocchi</strong> (coppie o terne): ad esempio in <code>(2, 6), (3, 12), (4, 20), (5, ?)</code>, ogni coppia rispetta la regola interna $y = x(x+1)$, oppure in una terna il terzo numero è somma/prodotto/differenza dei primi due. Se la sequenza contiene un punto di stacco evidente (o un numero «anomalo» ogni due o tre posizioni), testa subito un raggruppamento a blocchi di lunghezza $2$ o $3$.</p>

<h3>4. Sequenze alfabetiche e alfanumeriche</h3>
<p>Per risolvere una serie di lettere è indispensabile <strong>tradurre ogni lettera nel suo numero d'ordine</strong> nell'alfabeto — e verificare <em>quale alfabeto</em> dichiara il quesito!</p>
<ul>
  <li><strong>Alfabeto italiano standard ($21$ lettere):</strong> A=1, B=2, C=3, D=4, E=5, F=6, G=7, H=8, I=9, L=10, M=11, N=12, O=13, P=14, Q=15, R=16, S=17, T=18, U=19, V=20, Z=21. (Mancano J, K, W, X, Y!)</li>
  <li><strong>Alfabeto inglese/internazionale ($26$ lettere):</strong> include anche J, K, W, X, Y (es. se vedi anche solo una di queste lettere nella sequenza, l'alfabeto è sicuramente quello da $26$).</li>
</ul>
<p>Una volta tradotte in numeri, applica esattamente i metodi delle sequenze numeriche (differenze, salti crescenti, modulo $21$ o $26$ se si riparte da A dopo Z). Nelle sequenze <strong>alfanumeriche</strong> (es. <code>B2, D5, G9, L14</code>) analizza separatamente il canale alfabetico e il canale numerico, poi controlla se il numero è addirittura legato alla posizione della lettera!</p>

<h3>5. Schemi visivi, matrici $3 \times 3$, rotazioni e simmetrie</h3>
<p>Nei quesiti grafici non cercare di «afferrare tutta la figura insieme»: <strong>scomponila in attributi indipendenti</strong> (1. numero di elementi/lati, 2. posizione di un pallino o angolo, 3. orientamento/rotazione in gradi, 4. colore o riempimento vuoto/mezzo/pieno, 5. operazioni insiemistiche tra righe o colonne come sovrapposizione/differenza/XOR). In una matrice $3 \times 3$ (stile Raven) verifica se la regola agisce <strong>per riga</strong> (sinistra $\to$ destra), <strong>per colonna</strong> (alto $\to$ basso) oppure lungo entrambe.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Successione numerica e termine generale</div>
  <p>Una <strong>successione</strong> è una funzione definita sui numeri naturali positivi ($n \in \mathbb{N}^+$) che associa a ciascun indice $n$ un termine $a_n$. Può essere assegnata in forma <em>esplicita</em> (es. $a_n = n^2 + 2$) oppure per <em>ricorrenza</em> (es. $a_1 = 2,\; a_{n+1} = 2a_n + 1$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Progressione aritmetica (PA) e geometrica (PG)</div>
  <ul>
    <li><strong>PA:</strong> successione in cui la differenza tra due termini consecutivi è costante: $a_{n+1} - a_n = d$ (detta <em>ragione aritmetica</em>).</li>
    <li><strong>PG:</strong> successione in cui il rapporto tra due termini consecutivi è costante ($a_n \neq 0$): $\dfrac{a_{n+1}}{a_n} = q$ (detta <em>ragione geometrica</em>).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Operatore delle differenze finite</div>
  <p>Data una successione $\{a_n\}$, la successione delle <strong>differenze prime</strong> è $\Delta_1(n) = a_{n+1} - a_n$. La successione delle <strong>differenze seconde</strong> è $\Delta_2(n) = \Delta_1(n+1) - \Delta_1(n) = a_{n+2} - 2a_{n+1} + a_n$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Operazione visiva XOR (differenza simmetrica)</div>
  <p>Nelle matrici grafiche $3 \times 3$, una regola frequente è che la 3ª casella di ogni riga (o colonna) contiene i tratti presenti nella 1ª <em>oppure</em> nella 2ª casella, <strong>ma non in entrambe</strong> (i tratti comuni si cancellano).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule chiave delle progressioni</div>
  <ul>
    <li><strong>Termine $n$-esimo di una PA:</strong> $a_n = a_1 + (n - 1)d$.</li>
    <li><strong>Somma dei primi $n$ termini di una PA (Gauss):</strong> $S_n = \dfrac{n(a_1 + a_n)}{2}$.</li>
    <li><strong>Termine $n$-esimo di una PG:</strong> $a_n = a_1 \cdot q^{n-1}$.</li>
    <li><strong>Somma dei primi $n$ termini di una PG ($q \neq 1$):</strong> $S_n = a_1 \cdot \dfrac{1 - q^n}{1 - q}$.</li>
    <li><strong>Successione di Fibonacci:</strong> $F_1 = 1,\; F_2 = 1,\; F_n = F_{n-1} + F_{n-2}$ ($1, 1, 2, 3, 5, 8, 13, 21, 34\dots$).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Tipo di schema</th>
        <th>Esempio</th>
        <th>Firma diagnostica</th>
        <th>Termine successivo</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Aritmetica ($\Delta_1$ cost.)</strong></td>
        <td>$4, 11, 18, 25, \dots$</td>
        <td>$\Delta_1 = +7, +7, +7$</td>
        <td>$32$</td>
      </tr>
      <tr>
        <td><strong>Quadratica ($\Delta_2$ cost.)</strong></td>
        <td>$3, 6, 11, 18, 27, \dots$</td>
        <td>$\Delta_1 = 3,5,7,9$; $\Delta_2 = +2$</td>
        <td>$38$</td>
      </tr>
      <tr>
        <td><strong>Geometrica ($q$ cost.)</strong></td>
        <td>$3, 6, 12, 24, \dots$</td>
        <td>Rapporto costante $\times 2$</td>
        <td>$48$</td>
      </tr>
      <tr>
        <td><strong>Ricorrenza lineare</strong></td>
        <td>$2, 5, 11, 23, 47, \dots$</td>
        <td>$a_{n+1} = 2a_n + 1$ ($\Delta_1 = 3,6,12,24$)</td>
        <td>$95$</td>
      </tr>
      <tr>
        <td><strong>Alternata (2 canali)</strong></td>
        <td>$10, 3, 14, 6, 18, 12, \dots$</td>
        <td>Dispari $+4$; Pari $\times 2$</td>
        <td>$22$</td>
      </tr>
      <tr>
        <td><strong>Operazioni alternate</strong></td>
        <td>$2, 6, 5, 15, 14, 42, \dots$</td>
        <td>Alterna $\times 3$ e $-1$</td>
        <td>$41$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="note-box">
  <strong>Principio di semplicità (rasoio di Occam nei test):</strong> matematicamente, dati $5$ termini qualsiasi esistono infiniti polinomi che li interpolano. Nel TOLC-I la risposta corretta corrisponde sempre alla <strong>legge più semplice, regolare e compatta</strong> che spiega tutti i termini dati.
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché una successione quadratica ha differenze seconde costanti</div>
  <p>Sia $a_n = An^2 + Bn + C$ con $A \neq 0$. Calcoliamo la differenza prima $\Delta_1(n)$:</p>
  $$\Delta_1(n) = a_{n+1} - a_n = \big[A(n+1)^2 + B(n+1) + C\big] - \big[An^2 + Bn + C\big]$$
  $$= A(n^2 + 2n + 1 - n^2) + B(n + 1 - n) = 2An + (A + B).$$
  <p>La differenza prima è quindi una funzione <em>lineare</em> di $n$ (una progressione aritmetica di ragione $2A$). Calcoliamo ora la differenza seconda $\Delta_2(n)$:</p>
  $$\Delta_2(n) = \Delta_1(n+1) - \Delta_1(n) = \big[2A(n+1) + A + B\big] - \big[2An + A + B\big] = 2A.$$
  <p>Poiché $2A$ non dipende da $n$, le differenze seconde sono <strong>sempre costanti</strong> e valgono esattamente il doppio del coefficiente di $n^2$! (Così, se trovi $\Delta_2 = +2$ costante, sai subito che la formula contiene $n^2$; se trovi $\Delta_2 = +6$, contiene $3n^2$.) $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Somma dei primi $n$ numeri naturali (metodo di Gauss)</div>
  <p>Vogliamo calcolare $S_n = 1 + 2 + \dots + n$. Scriviamo la somma due volte, la seconda in ordine inverso:</p>
  $$S_n = 1 + 2 + \dots + (n-1) + n$$
  $$S_n = n + (n-1) + \dots + 2 + 1$$
  <p>Sommando colonna per colonna, ciascuna delle $n$ colonne vale esattamente $n + 1$:</p>
  $$2S_n = n(n+1) \implies S_n = \frac{n(n+1)}{2}. \quad \square$$
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Metodo delle differenze seconde</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Trova il termine mancante nella sequenza: <code>2, 7, 15, 26, 40, ?</code>.</p>
    <ol class="step-list">
      <li>Calcoliamo le <strong>differenze prime</strong> $\Delta_1$:
      $7 - 2 = 5$, $\;15 - 7 = 8$, $\;26 - 15 = 11$, $\;40 - 26 = 14$.</li>
      <li>Le differenze prime non sono costanti, ma crescono regolarmente! Calcoliamo le <strong>differenze seconde</strong> $\Delta_2$:
      $8 - 5 = 3$, $\;11 - 8 = 3$, $\;14 - 11 = 3$ (costante $= +3$!).</li>
      <li>La prossima differenza prima sarà dunque $14 + 3 = 17$.</li>
      <li>Il termine successivo della sequenza è $40 + 17 =$ <strong>$57$</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Sequenza alternata e sequenza alfabetica italiana</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Completa la sequenza alfanumerica (usando l'alfabeto italiano di $21$ lettere): <code>A, 3, C, 6, F, 12, L, 24, ?</code> (indica la lettera e il numero successivi).</p>
    <ol class="step-list">
      <li>Separiamo i due canali alternati:
        <ul>
          <li><strong>Canale numerico (posti pari):</strong> $3, 6, 12, 24, \dots$ è una progressione geometrica di ragione $\times 2$. Il prossimo numero è $24 \cdot 2 =$ <strong>$48$</strong>.</li>
          <li><strong>Canale alfabetico (posti dispari):</strong> convertiamo con l'alfabeto italiano ($21$ lettere): $A=1,\; C=3,\; F=6,\; L=10$ (ricorda: dopo I=9 c'è L=10, perché J e K non ci sono!).</li>
        </ul>
      </li>
      <li>Calcoliamo le differenze prime del canale alfabetico: $3-1=+2$, $\;6-3=+3$, $\;10-6=+4$.</li>
      <li>La prossima differenza è $+5$, quindi posizione $10 + 5 = 15$.</li>
      <li>Nell'alfabeto italiano: $L=10, M=11, N=12, O=13, P=14, \mathbf{Q=15}$.</li>
      <li>I due termini successivi sono dunque <strong><code>Q</code> e <code>48</code></strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Sequenza con ricorrenza e controllo delle opzioni</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Individua il numero mancante: <code>3, 4, 9, 28, 113, ?</code>.</p>
    <ol class="step-list">
      <li>Controlliamo le differenze prime: $+1, +5, +19, +85$. Crescono molto più in fretta di una progressione aritmetica! Proviamo dunque a guardare i <strong>rapporti approssimati</strong>:</li>
      <li>$4 \approx 3 \cdot 1 + 1$;</li>
      <li>$9 \approx 4 \cdot 2 + 1$;</li>
      <li>$28 \approx 9 \cdot 3 + 1$;</li>
      <li>$113 \approx 28 \cdot 4 + 1$.</li>
      <li>La regola ricorsiva esatta è $a_{n+1} = a_n \cdot n + 1$ (moltiplica per un intero crescente e aggiungi $1$).</li>
      <li>Per il termine successivo moltiplichiamo per $5$ e aggiungiamo $1$: $113 \cdot 5 + 1 = 565 + 1 =$ <strong>$566$</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 235" width="740" height="235" role="img" aria-label="Piramide delle differenze prime e seconde per la sequenza 3, 6, 11, 18, 27, 38">
    <!-- Row labels -->
    <text x="18" y="54" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3">Sequenza (aₙ)</text>
    <text x="18" y="122" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff">Diff. prime (Δ₁)</text>
    <text x="18" y="190" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">Diff. seconde (Δ₂)</text>

    <!-- Connector lines Row 0 -> Row 1 -->
    <g stroke="#444c56" stroke-width="1.4">
      <line x1="168" y1="68" x2="206" y2="99"></line>
      <line x1="244" y1="68" x2="206" y2="99"></line>
      <line x1="244" y1="68" x2="282" y2="99"></line>
      <line x1="320" y1="68" x2="282" y2="99"></line>
      <line x1="320" y1="68" x2="358" y2="99"></line>
      <line x1="396" y1="68" x2="358" y2="99"></line>
      <line x1="396" y1="68" x2="434" y2="99"></line>
      <line x1="472" y1="68" x2="434" y2="99"></line>
      <line x1="472" y1="68" x2="510" y2="99"></line>
      <line x1="548" y1="68" x2="510" y2="99"></line>
      <!-- Dashed projection to next -->
      <line x1="548" y1="68" x2="586" y2="99" stroke="#e3b341" stroke-dasharray="4,3"></line>
      <line x1="624" y1="68" x2="586" y2="99" stroke="#e3b341" stroke-dasharray="4,3"></line>
    </g>

    <!-- Connector lines Row 1 -> Row 2 -->
    <g stroke="#444c56" stroke-width="1.4">
      <line x1="206" y1="135" x2="244" y2="166"></line>
      <line x1="282" y1="135" x2="244" y2="166"></line>
      <line x1="282" y1="135" x2="320" y2="166"></line>
      <line x1="358" y1="135" x2="320" y2="166"></line>
      <line x1="358" y1="135" x2="396" y2="166"></line>
      <line x1="434" y1="135" x2="396" y2="166"></line>
      <line x1="434" y1="135" x2="472" y2="166"></line>
      <line x1="510" y1="135" x2="472" y2="166"></line>
      <line x1="510" y1="135" x2="548" y2="166" stroke="#3fb950" stroke-dasharray="4,3"></line>
      <line x1="586" y1="135" x2="548" y2="166" stroke="#3fb950" stroke-dasharray="4,3"></line>
    </g>

    <!-- Row 0 Nodes -->
    <g font-family="ui-monospace, monospace" font-size="14" font-weight="700" text-anchor="middle">
      <rect x="144" y="30" width="48" height="38" rx="6" fill="#1c2128" stroke="#c9d1d9" stroke-width="1.6"></rect>
      <text x="168" y="54" fill="#e6edf3">3</text>
      <rect x="220" y="30" width="48" height="38" rx="6" fill="#1c2128" stroke="#c9d1d9" stroke-width="1.6"></rect>
      <text x="244" y="54" fill="#e6edf3">6</text>
      <rect x="296" y="30" width="48" height="38" rx="6" fill="#1c2128" stroke="#c9d1d9" stroke-width="1.6"></rect>
      <text x="320" y="54" fill="#e6edf3">11</text>
      <rect x="372" y="30" width="48" height="38" rx="6" fill="#1c2128" stroke="#c9d1d9" stroke-width="1.6"></rect>
      <text x="396" y="54" fill="#e6edf3">18</text>
      <rect x="448" y="30" width="48" height="38" rx="6" fill="#1c2128" stroke="#c9d1d9" stroke-width="1.6"></rect>
      <text x="472" y="54" fill="#e6edf3">27</text>
      <rect x="524" y="30" width="48" height="38" rx="6" fill="#1c2128" stroke="#c9d1d9" stroke-width="1.6"></rect>
      <text x="548" y="54" fill="#e6edf3">38</text>
      <rect x="600" y="30" width="48" height="38" rx="6" fill="rgba(227, 179, 65, 0.20)" stroke="#e3b341" stroke-width="2" stroke-dasharray="4,3"></rect>
      <text x="624" y="54" fill="#e3b341">51</text>
    </g>

    <!-- Row 1 Nodes -->
    <g font-family="ui-monospace, monospace" font-size="13" font-weight="700" text-anchor="middle">
      <rect x="182" y="99" width="48" height="36" rx="5" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.6"></rect>
      <text x="206" y="122" fill="#58a6ff">+3</text>
      <rect x="258" y="99" width="48" height="36" rx="5" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.6"></rect>
      <text x="282" y="122" fill="#58a6ff">+5</text>
      <rect x="334" y="99" width="48" height="36" rx="5" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.6"></rect>
      <text x="358" y="122" fill="#58a6ff">+7</text>
      <rect x="410" y="99" width="48" height="36" rx="5" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.6"></rect>
      <text x="434" y="122" fill="#58a6ff">+9</text>
      <rect x="486" y="99" width="48" height="36" rx="5" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.6"></rect>
      <text x="510" y="122" fill="#58a6ff">+11</text>
      <rect x="562" y="99" width="48" height="36" rx="5" fill="rgba(227, 179, 65, 0.16)" stroke="#e3b341" stroke-width="1.8" stroke-dasharray="4,3"></rect>
      <text x="586" y="122" fill="#e3b341">+13</text>
    </g>

    <!-- Row 2 Nodes -->
    <g font-family="ui-monospace, monospace" font-size="13" font-weight="700" text-anchor="middle">
      <rect x="220" y="166" width="48" height="36" rx="5" fill="rgba(63, 185, 80, 0.16)" stroke="#3fb950" stroke-width="1.6"></rect>
      <text x="244" y="189" fill="#3fb950">+2</text>
      <rect x="296" y="166" width="48" height="36" rx="5" fill="rgba(63, 185, 80, 0.16)" stroke="#3fb950" stroke-width="1.6"></rect>
      <text x="320" y="189" fill="#3fb950">+2</text>
      <rect x="372" y="166" width="48" height="36" rx="5" fill="rgba(63, 185, 80, 0.16)" stroke="#3fb950" stroke-width="1.6"></rect>
      <text x="396" y="189" fill="#3fb950">+2</text>
      <rect x="448" y="166" width="48" height="36" rx="5" fill="rgba(63, 185, 80, 0.16)" stroke="#3fb950" stroke-width="1.6"></rect>
      <text x="472" y="189" fill="#3fb950">+2</text>
      <rect x="524" y="166" width="48" height="36" rx="5" fill="rgba(63, 185, 80, 0.16)" stroke="#3fb950" stroke-width="1.6" stroke-dasharray="4,3"></rect>
      <text x="548" y="189" fill="#3fb950">+2</text>
    </g>

    <text x="678" y="189" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950" text-anchor="middle">aₙ = n² + 2</text>
    <text x="678" y="54" font-family="system-ui, sans-serif" font-size="10.5" fill="#e3b341" text-anchor="middle">proiezione</text>
  </svg>
  <div class="visual-caption">Figura 1 — Piramide delle differenze finite: una differenza seconda costante ($+2$) identifica la legge quadratica $a_n = n^2 + 2$ e consente di proiettare subito $38 + 13 = 51$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Matrice visiva 3x3 con rotazione oraria di 90 gradi per riga e numero di pallini crescente per colonna">
    <!-- Left Matrix Grid (3x3) -->
    <g stroke="#30363d" stroke-width="1.5" fill="#1c2128">
      <!-- Row 1 -->
      <rect x="64" y="24" width="64" height="64" rx="4"></rect>
      <rect x="132" y="24" width="64" height="64" rx="4"></rect>
      <rect x="200" y="24" width="64" height="64" rx="4"></rect>
      <!-- Row 2 -->
      <rect x="64" y="92" width="64" height="64" rx="4"></rect>
      <rect x="132" y="92" width="64" height="64" rx="4"></rect>
      <rect x="200" y="92" width="64" height="64" rx="4"></rect>
      <!-- Row 3 -->
      <rect x="64" y="160" width="64" height="64" rx="4"></rect>
      <rect x="132" y="160" width="64" height="64" rx="4"></rect>
      <rect x="200" y="160" width="64" height="64" rx="4" fill="rgba(63, 185, 80, 0.14)" stroke="#3fb950" stroke-width="2" stroke-dasharray="5,3"></rect>
    </g>

    <!-- Row 1 Shapes: arrow UP -> RIGHT -> DOWN, 1 dot -->
    <g fill="#58a6ff" stroke="#58a6ff" stroke-width="2">
      <!-- (1,1) UP -->
      <line x1="96" y1="68" x2="96" y2="42"></line>
      <polygon points="96,38 90,48 102,48"></polygon>
      <circle cx="80" cy="72" r="3.5" fill="#e3b341" stroke="none"></circle>
      <!-- (1,2) RIGHT -->
      <line x1="148" y1="56" x2="174" y2="56"></line>
      <polygon points="178,56 168,50 168,62"></polygon>
      <circle cx="148" cy="40" r="3.5" fill="#e3b341" stroke="none"></circle>
      <circle cx="159" cy="40" r="3.5" fill="#e3b341" stroke="none"></circle>
      <!-- (1,3) DOWN -->
      <line x1="232" y1="42" x2="232" y2="68"></line>
      <polygon points="232,72 226,62 238,62"></polygon>
      <circle cx="242" cy="40" r="3.5" fill="#e3b341" stroke="none"></circle>
      <circle cx="252" cy="40" r="3.5" fill="#e3b341" stroke="none"></circle>
      <circle cx="252" cy="50" r="3.5" fill="#e3b341" stroke="none"></circle>
    </g>

    <!-- Row 2 Shapes: arrow RIGHT -> DOWN -> LEFT -->
    <g fill="#39c5cf" stroke="#39c5cf" stroke-width="2">
      <!-- (2,1) RIGHT -->
      <line x1="80" y1="124" x2="106" y2="124"></line>
      <polygon points="110,124 100,118 100,130"></polygon>
      <circle cx="80" cy="108" r="3.5" fill="#e3b341" stroke="none"></circle>
      <!-- (2,2) DOWN -->
      <line x1="164" y1="110" x2="164" y2="136"></line>
      <polygon points="164,140 158,130 170,130"></polygon>
      <circle cx="148" cy="108" r="3.5" fill="#e3b341" stroke="none"></circle>
      <circle cx="179" cy="108" r="3.5" fill="#e3b341" stroke="none"></circle>
      <!-- (2,3) LEFT -->
      <line x1="248" y1="124" x2="222" y2="124"></line>
      <polygon points="218,124 228,118 228,130"></polygon>
      <circle cx="216" cy="108" r="3.5" fill="#e3b341" stroke="none"></circle>
      <circle cx="232" cy="108" r="3.5" fill="#e3b341" stroke="none"></circle>
      <circle cx="248" cy="108" r="3.5" fill="#e3b341" stroke="none"></circle>
    </g>

    <!-- Row 3 Shapes: arrow DOWN -> LEFT -> ? (UP, 3 dots) -->
    <g fill="#d2a8ff" stroke="#d2a8ff" stroke-width="2">
      <!-- (3,1) DOWN -->
      <line x1="96" y1="178" x2="96" y2="204"></line>
      <polygon points="96,208 90,198 102,198"></polygon>
      <circle cx="80" cy="176" r="3.5" fill="#e3b341" stroke="none"></circle>
      <!-- (3,2) LEFT -->
      <line x1="180" y1="192" x2="154" y2="192"></line>
      <polygon points="150,192 160,186 160,198"></polygon>
      <circle cx="148" cy="208" r="3.5" fill="#e3b341" stroke="none"></circle>
      <circle cx="179" cy="208" r="3.5" fill="#e3b341" stroke="none"></circle>
    </g>
    <!-- (3,3) Solution: UP + 3 dots -->
    <g fill="#3fb950" stroke="#3fb950" stroke-width="2">
      <line x1="232" y1="206" x2="232" y2="180"></line>
      <polygon points="232,176 226,186 238,186"></polygon>
      <circle cx="216" cy="208" r="3.5" fill="#e3b341" stroke="none"></circle>
      <circle cx="232" cy="208" r="3.5" fill="#e3b341" stroke="none"></circle>
      <circle cx="248" cy="208" r="3.5" fill="#e3b341" stroke="none"></circle>
    </g>

    <!-- Arrows / Annotations on right -->
    <rect x="308" y="34" width="406" height="176" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="511" y="60" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Scomposizione per attributi indipendenti</text>
    <line x1="328" y1="70" x2="694" y2="70" stroke="#30363d" stroke-width="1"></line>

    <text x="330" y="96" font-family="system-ui, sans-serif" font-size="12" fill="#58a6ff" font-weight="700">1. Orientamento freccia:</text>
    <text x="330" y="114" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">Ruota di +90° in senso orario a ogni passo (riga e colonna):</text>
    <text x="330" y="131" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2">Riga 3: ↓  →  ←  →  ↑</text>

    <text x="330" y="158" font-family="system-ui, sans-serif" font-size="12" fill="#e3b341" font-weight="700">2. Numero di pallini gialli:</text>
    <text x="330" y="176" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">Cresce lungo ogni riga: 1 → 2 → 3 pallini.</text>
    <text x="330" y="196" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950"><tspan font-weight="700">Casella (3,3):</tspan> freccia verso l'alto (↑) + 3 pallini.</text>
  </svg>
  <div class="visual-caption">Figura 2 — Esempio di matrice visiva $3 \times 3$: isolare prima la rotazione della freccia e poi il conteggio dei pallini rende immediata la scelta della casella mancante.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare l'alfabeto sbagliato ($21$ vs $26$ lettere)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> contare J e K in un quesito basato sull'alfabeto italiano, oppure saltare J, K, W, X, Y in una serie che contiene W.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un solo salto sfalsato sposta la lettera finale di $2$ posizioni e porta dritto su un distrattore A–E!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> leggi il testo per confermare l'alfabeto; se non è specificato ma compaiono solo lettere italiane, verifica rapidamente se le distanze risultano regolari con l'alfabeto da $21$ lettere (in caso contrario prova $26$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Forzare una regola che funziona solo sui primi $3$ termini</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> vedendo <code>2, 4, 8, 14, 22</code> assumere subito «raddoppia sempre» ($2, 4, 8, 16\dots$) senza controllare il quarto termine.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> qui le differenze prime sono $+2, +4, +6, +8$ ($\Delta_2 = +2$ costante), non un raddoppio!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre la regola candidata su <strong>tutti</strong> i termini forniti prima di calcolare il valore incognito.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Ignorare l'ipotesi di due sequenze intrecciate</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> ostinarsi a calcolare le differenze di <code>1, 20, 4, 16, 7, 12</code> ottenendo $+19, -16, +12, -9, +5$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le alternanze brusche di segno indicano quasi sempre due canali indipendenti intrecciati.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> appena vedi un andamento a zig-zag (su–giù), spezza subito in posti dispari ($1, 4, 7$: $+3$) e posti pari ($20, 16, 12$: $-4$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere rotazione oraria e antioraria negli schemi grafici</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> ruotare una figura di $90^\circ$ in senso antiorario invece che orario o scambiare una rotazione di $180^\circ$ con una riflessione speculare.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> su figure asimmetriche (come una lettera <code>F</code> o <code>P</code>) la rotazione di $180^\circ$ e la riflessione verticale producono figure <em>diverse</em>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> segui un solo punto asimmetrico (un vertice, una coda, un pallino) come fosse la lancetta dell'orologio.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Algoritmo diagnostico:</strong> differenze prime $\Delta_1$ $\to$ differenze seconde $\Delta_2$ $\to$ rapporti ($q$) $\to$ operazioni alternate $\to$ ricorrenza $\to$ serie intrecciate (pari/dispari) $\to$ numeri notevoli.</li>
    <li><strong>Differenze finite:</strong> $\Delta_1$ costante $\implies$ PA ($a_n = a_1 + (n-1)d$); $\Delta_2$ costante $\implies$ legge quadratica ($a_n = An^2 + Bn + C$ con $\Delta_2 = 2A$).</li>
    <li><strong>Serie alternate/a coppie:</strong> un andamento a zig-zag segnala quasi sempre due sotto-sequenze indipendenti.</li>
    <li><strong>Alfabeto:</strong> traduci sempre le lettere in numeri controllando se si usa l'alfabeto italiano ($21$) o internazionale ($26$).</li>
    <li><strong>Matrici visive:</strong> scomponi ogni figura in attributi separati (orientamento, numero, posizione, riempimento, XOR).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Trova il termine successivo di ciascuna delle seguenti sequenze numeriche indicando chiaramente la regola individuata:</p><ol><li><code>5, 12, 19, 26, 33, ?</code></li><li><code>4, 12, 36, 108, ?</code></li><li><code>1, 4, 9, 16, 25, 36, ?</code></li></ol>`,
      answer: String.raw`1) $40$; 2) $324$; 3) $49$.`,
      solution: String.raw`
<ol>
  <li>Progressione aritmetica di ragione $d = +7$: $33 + 7 =$ <strong>$40$</strong>.</li>
  <li>Progressione geometrica di ragione $q = 3$: $108 \cdot 3 =$ <strong>$324$</strong>.</li>
  <li>Successione dei quadrati perfetti $a_n = n^2$: $7^2 =$ <strong>$49$</strong> (anche con differenze prime $+3, +5, +7, +9, +11, +13$: $36 + 13 = 49$).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Inserisci i <strong>due termini</strong> successivi nella seguente serie alternata: <code>2, 50, 6, 44, 10, 38, 14, 32, ?, ?</code>.</p>`,
      answer: String.raw`$18$ e $26$.`,
      solution: String.raw`
<p>La serie oscilla vistosamente, quindi separiamo i due canali:</p>
<ul>
  <li><strong>Posti dispari:</strong> $2, 6, 10, 14, \dots$ (PA con $d = +4$) $\implies$ termine successivo $14 + 4 =$ <strong>$18$</strong>.</li>
  <li><strong>Posti pari:</strong> $50, 44, 38, 32, \dots$ (PA con $d = -6$) $\implies$ termine successivo $32 - 6 =$ <strong>$26$</strong>.</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Individua il numero mancante usando il <strong>metodo delle differenze finite</strong>: <code>1, 4, 11, 24, 45, 76, ?</code>.</p>`,
      answer: String.raw`$119$.`,
      solution: String.raw`
<p>Calcoliamo le differenze successive fino a ottenere una riga costante:</p>
<ul>
  <li><strong>Sequenza:</strong> $1, 4, 11, 24, 45, 76$</li>
  <li><strong>$\Delta_1$:</strong> $3, 7, 13, 21, 31$</li>
  <li><strong>$\Delta_2$:</strong> $4, 6, 8, 10$</li>
  <li><strong>$\Delta_3$:</strong> $2, 2, 2$ (costante $= +2$!)</li>
</ul>
<p>Risaliamo la piramide di un passo verso destra:</p>
<ol>
  <li>Prossima $\Delta_2$: $10 + 2 = 12$.</li>
  <li>Prossima $\Delta_1$: $31 + 12 = 43$.</li>
  <li>Prossimo termine della sequenza: $76 + 43 =$ <strong>$119$</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Completa la seguente sequenza alfabetica (usando l'alfabeto italiano di $21$ lettere: <code>A B C D E F G H I L M N O P Q R S T U V Z</code>): <code>B, D, G, M, ?</code>.</p>`,
      answer: String.raw`<code>R</code> (posizione $16$).`,
      solution: String.raw`
<p>Convertiamo ogni lettera nella sua posizione ordinale nell'alfabeto italiano di $21$ lettere:</p>
<p><code>A=1, B=2, C=3, D=4, E=5, F=6, G=7, H=8, I=9, L=10, M=11, N=12, O=13, P=14, Q=15, R=16, S=17, T=18, U=19, V=20, Z=21</code>.</p>
<ol>
  <li><code>B</code> $\to 2$, <code>D</code> $\to 4$, <code>G</code> $\to 7$, <code>M</code> $\to 11$.</li>
  <li>Calcoliamo le differenze prime: $4 - 2 = +2$, $\;7 - 4 = +3$, $\;11 - 7 = +4$.</li>
  <li>La prossima differenza è $+5$: $11 + 5 = 16$.</li>
  <li>La lettera in posizione $16$ dell'alfabeto italiano è <strong><code>R</code></strong>.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale numero completa correttamente la seguente successione?</p><p style="text-align:center;"><strong><code>4, 8, 7, 14, 13, 26, 25, ?</code></strong></p>`,
      options: [
        { label: "A", text: "$37$" },
        { label: "B", text: "$38$" },
        { label: "C", text: "$49$" },
        { label: "D", text: "$50$" },
        { label: "E", text: "$52$" }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Osserviamo le transizioni consecutive tra un termine e il successivo:</p>
$$4 \xrightarrow{\times 2} 8 \xrightarrow{-1} 7 \xrightarrow{\times 2} 14 \xrightarrow{-1} 13 \xrightarrow{\times 2} 26 \xrightarrow{-1} 25 \xrightarrow{\times 2} \mathbf{50}.$$
<p>La sequenza alterna regolarmente le operazioni $\times 2$ e $-1$ fin dal primo termine (in alternativa, letta a coppie, ogni coppia è della forma $(x, 2x)$ con il termine successivo uguale a $2x - 1$). Il numero mancante è dunque <strong>$50$</strong> (opzione <strong>D</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($49$):</strong> calcola $25 \cdot 2 - 1 = 49$, applicando un $-1$ di troppo.</li>
    <li><strong>E ($52$):</strong> calcola $26 \cdot 2 = 52$, dimenticando il passo $-1$ ($26 \to 25$).</li>
    <li><strong>A ($37$) e B ($38$):</strong> applicano erroneamente un incremento additivo ($+12$) anziché il raddoppio.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Individua il numero mancante nella sequenza:</p><p style="text-align:center;"><strong><code>2, 5, 11, 23, 47, ?</code></strong></p>`,
      options: [
        { label: "A", text: "$71$" },
        { label: "B", text: "$83$" },
        { label: "C", text: "$94$" },
        { label: "D", text: "$95$" },
        { label: "E", text: "$96$" }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Questa sequenza ammette <strong>due letture equivalenti</strong> che si confermano a vicenda:</p>
<ol>
  <li><strong>Via differenze prime ($\Delta_1$):</strong> $5-2=3$, $\;11-5=6$, $\;23-11=12$, $\;47-23=24$. Le differenze formano una progressione geometrica di ragione $\times 2$! La prossima differenza è $24 \cdot 2 = 48$, quindi $47 + 48 =$ <strong>$95$</strong>.</li>
  <li><strong>Via ricorrenza diretta:</strong> ogni termine è «il doppio del precedente più $1$» ($a_{n+1} = 2a_n + 1$):
  $2\cdot 2+1=5$, $\;5\cdot 2+1=11$, $\;11\cdot 2+1=23$, $\;23\cdot 2+1=47$, $\;47\cdot 2+1=$ <strong>$95$</strong>.</li>
</ol>
<p>La risposta corretta è dunque <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($94$):</strong> calcola $47 \cdot 2$, dimenticando il $+1$ della ricorrenza.</li>
    <li><strong>E ($96$):</strong> calcola $(47+1)\cdot 2 = 96$, sbagliando la precedenza delle operazioni.</li>
    <li><strong>A ($71$):</strong> somma l'ultima differenza invariata ($47 + 24 = 71$) invece di raddoppiarla.</li>
    <li><strong>B ($83$):</strong> somma $+36$ (incremento $+12$ anziché raddoppio).</li>
  </ul>
</div>
`
    }
  ]
};
