window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-03"] = {
  id: "m1-03",
  sections: {
    intro: String.raw`
<p>Nel calcolo combinatorio, la trappola numero uno del TOLC-I è non distinguere quando l'ordine degli elementi conta da quando <strong>non conta</strong>. Se dobbiamo formare un podio (oro, argento, bronzo) scegliendo $3$ atleti su $10$, l'ordine conta (disposizioni). Se invece dobbiamo scegliere una <strong>squadra o una commissione</strong> di $3$ persone tutte con lo stesso ruolo, scambiare tra loro i $3$ nomi non cambia la squadra: stiamo contando <strong>combinazioni</strong>.</p>
<p>In questa lezione conclusiva del Modulo 1 definiamo in modo rigoroso le combinazioni semplici e con ripetizione, esploriamo il <strong>coefficiente binomiale</strong> $\binom{n}{k}$, le sue identità chiave (simmetria, Stifel, triangolo di Tartaglia, somma $2^n$ e binomio di Newton) e fissiamo una <strong>matrice decisionale definitiva</strong> per non sbagliare mai modello nei quesiti d'esame.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere le situazioni in cui l'ordine è irrilevante e applicare la formula delle <strong>combinazioni semplici</strong> $C_{n,k} = \binom{n}{k}$.</li>
  <li>Padroneggiare le proprietà fondamentali del coefficiente binomiale: simmetria, identità di Stifel, triangolo di Tartaglia, somma della riga $2^n$ e sviluppo del binomio di Newton.</li>
  <li>Contare selezioni con ripetizione senza ordine (distribuzione di oggetti identici in scatole distinte) mediante le <strong>combinazioni con ripetizione</strong> $\binom{n+k-1}{k}$.</li>
  <li>Scegliere istantaneamente tra disposizioni, permutazioni e combinazioni (semplici e con ripetizione) nei problemi misti TOLC-I.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede le lezioni <a href="#lesson/m1-01">1.1 — Principi fondamentali del conteggio, fattoriale e disposizioni</a> e <a href="#lesson/m1-02">1.2 — Permutazioni semplici, con ripetizione e circolari</a>.</p>
`,
    theory: String.raw`
<h3>1. Combinazioni semplici: contare sottoinsiemi</h3>
<p>Supponiamo di avere un insieme di $n$ elementi distinti e di voler estrarre un <strong>sottoinsieme di $k$ elementi</strong> (con $0 \le k \le n$), senza ripetizioni e <strong>senza badare all'ordine</strong>. Pensiamo alle mani di carte, ai gruppi di lavoro indistinti nei ruoli, alle diagonali di un poligono o alle strette di mano tra persone.</p>
<p>Se calcolassimo le disposizioni semplici $D_{n,k} = \dfrac{n!}{(n-k)!}$, conteremmo ogni stesso gruppo di $k$ persone tante volte quanti sono i modi di metterlo in fila, cioè $P_k = k!$ volte! Per «dimenticare» l'ordine dobbiamo quindi <strong>dividere $D_{n,k}$ per $k!$</strong>:</p>
$$C_{n,k} = \frac{D_{n,k}}{P_k} = \frac{n!}{k!\,(n-k)!} = \binom{n}{k}.$$
<p>Il simbolo $\binom{n}{k}$ si legge «$n$ su $k$» (o «coefficiente binomiale $n$ su $k$»). Per fare i conti a mente in pochi secondi al TOLC-I conviene quasi sempre semplificare direttamente $k$ fattori decrescenti a numeratore diviso $k!$ a denominatore:</p>
$$\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = 10 \cdot 3 \cdot 4 = 120.$$

<h3>2. Simmetria, triangolo di Tartaglia e somma dei sottoinsiemi</h3>
<p>Il coefficiente binomiale possiede due proprietà di enorme utilità pratica:</p>
<ul>
  <li><strong>Simmetria:</strong> $\binom{n}{k} = \binom{n}{n-k}$. Scegliere $k$ persone da <em>includere</em> in una squadra equivale esattamente a scegliere le $n - k$ persone da <em>lasciare fuori</em>! Così, invece di calcolare $\binom{12}{10}$ con $10$ fattori, si calcola istantaneamente $\binom{12}{2} = \dfrac{12 \cdot 11}{2} = 66$.</li>
  <li><strong>Identità di Stifel (ricorrenza di Tartaglia):</strong> $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$. Ogni numero nel <strong>triangolo di Tartaglia</strong> è la somma dei due numeri direttamente sopra di esso.</li>
  <li><strong>Somma di una riga e numero di sottoinsiemi:</strong> fissato $n$, la somma $\sum_{k=0}^n \binom{n}{k}$ conta <em>tutti</em> i sottoinsiemi possibili di un insieme di $n$ elementi (insieme delle parti $\mathcal{P}(S)$) e vale sempre $2^n$. Il motivo è intuitivo: per costruire un sottoinsieme si decide per ciascuno degli $n$ elementi se <em>includerlo</em> o <em>escluderlo</em> ($2$ scelte indipendenti per $n$ volte $\Rightarrow 2^n$).</li>
</ul>

<h3>3. Binomio di Newton</h3>
<p>Il nome «coefficiente binomiale» deriva dal fatto che $\binom{n}{k}$ compare come coefficiente nello sviluppo della potenza $n$-esima di un binomio:</p>
$$(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k.$$
<p>Nel TOLC-I raramente occorre sviluppare tutto per $n$ grandi; si chiede invece un <strong>singolo termine specifico</strong> (ad esempio «il coefficiente di $x^3$ in $(2x - 1)^5$»). Usando il termine generale $T_{k+1} = \binom{n}{k} a^{n-k} b^k$ lo si ricava in trenta secondi senza espandere l'intera potenza.</p>

<h3>4. Combinazioni con ripetizione (metodo stelle e barre)</h3>
<p>A volte l'ordine <strong>non conta</strong>, ma uno stesso tipo di oggetto <strong>può essere scelto più volte</strong>. Esempio classico: devo acquistare $k = 5$ gelati scegliendo tra $n = 3$ gusti (cioccolato, fragola, limone). Non mi interessa in quale ordine il gelataio li mette nel cono, ma solo <em>quanti</em> ne prendo per ciascun gusto.</p>
<p>Questo problema si risolve con la celebre tecnica <strong>stelle e barre</strong> (<em>stars and bars</em>): rappresentiamo i $k$ oggetti scelti come $k$ stelle ($\star$) identiche e li separiamo in $n$ scomparti (corrispondenti ai $n$ tipi) usando $n - 1$ divisori o barre ($|$). Ogni configurazione è una stringa di lunghezza $k + (n - 1)$ contenente $k$ stelle e $n - 1$ barre. Basta scegliere in quali delle $n + k - 1$ posizioni mettere le $k$ stelle:</p>
$$C'_{n,k} = \binom{n + k - 1}{k} = \binom{n + k - 1}{n - 1}.$$
<p>Questo stesso modello conta anche il numero di <strong>soluzioni intere non negative</strong> dell'equazione $x_1 + x_2 + \dots + x_n = k$ (con $x_i \ge 0$). Se invece si richiedono soluzioni <em>strettamente positive</em> ($x_i \ge 1$, cioè «almeno $1$ oggetto per tipo»), si assegna subito $1$ unità a ciascuna delle $n$ variabili e si distribuiscono le $k - n$ unità restanti in $\binom{k - 1}{n - 1}$ modi!</p>

<h3>5. Come scegliere il modello giusto in 5 secondi</h3>
<p>Davanti a qualunque quesito di conteggio del TOLC-I, poni sempre tre domande ordinate:</p>
<ol>
  <li><strong>L'ordine degli elementi conta?</strong> (Scambiare $A$ e $B$ genera un caso diverso?) $\to$ NO: è una <em>combinazione</em>. SÌ: prosegui.</li>
  <li><strong>Si usano tutti gli $n$ oggetti ($k = n$)?</strong> $\to$ SÌ: è una <em>permutazione</em>. NO: è una <em>disposizione</em>.</li>
  <li><strong>Sono ammesse ripetizioni?</strong> $\to$ Distingue tra formula semplice e formula con ripetizione.</li>
</ol>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Combinazioni semplici</div>
  <p>Dati $n$ elementi distinti e un intero $k$ con $0 \le k \le n$, si chiama <strong>combinazione semplice</strong> di $n$ elementi di classe $k$ ogni sottoinsieme (gruppo <strong>non ordinato</strong>) di $k$ elementi <strong>distinti</strong> estratti dagli $n$ dati. Due combinazioni coincidono se contengono gli stessi elementi, indipendentemente dall'ordine. Il loro numero è $C_{n,k} = \binom{n}{k}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Coefficiente binomiale</div>
  <p>Per ogni coppia di numeri naturali $n, k \in \mathbb{N}$ con $0 \le k \le n$, il <strong>coefficiente binomiale</strong> è definito da:</p>
  $$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}.$$
  <p><em>Casi particolari:</em> $\binom{n}{0} = 1$, $\binom{n}{n} = 1$, $\binom{n}{1} = n$, $\binom{n}{2} = \dfrac{n(n-1)}{2}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Combinazioni con ripetizione</div>
  <p>Dati $n$ tipi distinti di oggetti ($n \ge 1$) e un intero $k \ge 0$, si chiama <strong>combinazione con ripetizione</strong> di $n$ elementi di classe $k$ ogni selezione <strong>non ordinata</strong> di $k$ oggetti scelti tra gli $n$ tipi, in cui ciascun tipo può comparire <strong>più volte</strong> (da $0$ fino a $k$ volte). Il loro numero si indica con $C'_{n,k}$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Combinazioni semplici e proprietà del coefficiente binomiale</div>
  $$C_{n,k} = \binom{n}{k} = \frac{n!}{k!\,(n-k)!} = \frac{n(n-1)\cdots(n-k+1)}{k!} \qquad (0 \le k \le n)$$
  <ul>
    <li><strong>Simmetria:</strong> $\displaystyle \binom{n}{k} = \binom{n}{n-k}$.</li>
    <li><strong>Identità di Stifel (Tartaglia):</strong> $\displaystyle \binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ (per $1 \le k \le n-1$).</li>
    <li><strong>Somma della riga $n$-esima:</strong> $\displaystyle \sum_{k=0}^{n} \binom{n}{k} = 2^n$.</li>
    <li><strong>Somma a segni alterni:</strong> $\displaystyle \sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0$ (per $n \ge 1$).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Formula del binomio di Newton</div>
  $$(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k \qquad (n \in \mathbb{N})$$
  <p>Lo sviluppo possiede esattamente $n + 1$ termini; il termine di indice $k$ (posizione $k+1$) è $T_{k+1} = \binom{n}{k} a^{n-k} b^k$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Combinazioni con ripetizione</div>
  $$C'_{n,k} = \binom{n + k - 1}{k} = \binom{n + k - 1}{n - 1} \qquad (n \ge 1, \; k \ge 0)$$
  <p><strong>Equivalenza fondamentale:</strong> conta anche le $n$-uple di interi $(x_1, \dots, x_n)$ con $x_i \ge 0$ tali che $x_1 + \dots + x_n = k$. Con vincolo $x_i \ge 1$ (per $k \ge n$) diventa $\binom{k - 1}{n - 1}$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Modello</th>
        <th>L'ordine conta?</th>
        <th>Ripetizione?</th>
        <th>Usa tutti ($k=n$)?</th>
        <th>Formula</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Permutazioni semplici $P_n$</td>
        <td>Sì</td>
        <td>No</td>
        <td>Sì</td>
        <td>$n!$</td>
      </tr>
      <tr>
        <td>Permutazioni con rip. $P_n^{(k_1,\dots,k_r)}$</td>
        <td>Sì</td>
        <td>Sì (fisse)</td>
        <td>Sì</td>
        <td>$\dfrac{n!}{k_1! \cdots k_r!}$</td>
      </tr>
      <tr>
        <td>Disposizioni semplici $D_{n,k}$</td>
        <td>Sì</td>
        <td>No</td>
        <td>No ($k \le n$)</td>
        <td>$\dfrac{n!}{(n-k)!}$</td>
      </tr>
      <tr>
        <td>Disposizioni con rip. $D'_{n,k}$</td>
        <td>Sì</td>
        <td>Sì</td>
        <td>Qualsiasi $k$</td>
        <td>$n^k$</td>
      </tr>
      <tr>
        <td>Combinazioni semplici $C_{n,k}$</td>
        <td><strong>No</strong></td>
        <td>No</td>
        <td>No ($k \le n$)</td>
        <td>$\displaystyle\binom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$</td>
      </tr>
      <tr>
        <td>Combinazioni con rip. $C'_{n,k}$</td>
        <td><strong>No</strong></td>
        <td>Sì</td>
        <td>Qualsiasi $k$</td>
        <td>$\displaystyle\binom{n + k - 1}{k}$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula di $C_{n,k}$ e simmetria</div>
  <p>Ogni disposizione semplice di classe $k$ su $n$ elementi si può ottenere in modo univoco scegliendo prima un sottoinsieme non ordinato di $k$ elementi (in $C_{n,k}$ modi) e poi ordinando questi $k$ elementi (in $P_k = k!$ modi). Per il principio del prodotto:</p>
  $$D_{n,k} = C_{n,k} \cdot k! \implies C_{n,k} = \frac{D_{n,k}}{k!} = \frac{n!}{k!\,(n-k)!}.$$
  <p>La <strong>simmetria</strong> segue subito scambiando il ruolo dei due fattori al denominatore:</p>
  $$\binom{n}{n-k} = \frac{n!}{(n-k)!\,[n-(n-k)]!} = \frac{n!}{(n-k)!\,k!} = \binom{n}{k}. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Identità di Stifel (via combinatoria e algebrica)</div>
  <p><strong>Via combinatoria (elegantissima):</strong> per formare un sottoinsieme di $k$ elementi da un insieme di $n$ elementi, fissiamone uno speciale chiamato $x^*$. Ogni sottoinsieme di $k$ elementi appartiene a esattamente uno di due casi disgiunti:</p>
  <ul>
    <li><strong>$x^*$ è incluso:</strong> dobbiamo scegliere gli altri $k - 1$ elementi tra i restanti $n - 1$, in $\binom{n-1}{k-1}$ modi.</li>
    <li><strong>$x^*$ è escluso:</strong> dobbiamo scegliere tutti i $k$ elementi tra i restanti $n - 1$, in $\binom{n-1}{k}$ modi.</li>
  </ul>
  <p>Per il principio della somma otteniamo subito $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$.</p>
  <p><strong>Verifica algebrica:</strong></p>
  $$\binom{n-1}{k-1} + \binom{n-1}{k} = \frac{(n-1)!}{(k-1)!\,(n-k)!} + \frac{(n-1)!}{k!\,(n-k-1)!} = \frac{(n-1)!\,[k + (n-k)]}{k!\,(n-k)!} = \frac{n!}{k!\,(n-k)!} = \binom{n}{k}. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Somma della riga del triangolo di Tartaglia</div>
  <p>Nello sviluppo del binomio di Newton $(a + b)^n = \sum_{k=0}^n \binom{n}{k} a^{n-k} b^k$, poniamo $a = 1$ e $b = 1$:</p>
  $$(1 + 1)^n = \sum_{k=0}^n \binom{n}{k} 1^{n-k} 1^k \implies \sum_{k=0}^n \binom{n}{k} = 2^n.$$
  <p>Analogamente, ponendo $a = 1$ e $b = -1$ (per $n \ge 1$) si ottiene $(1 - 1)^n = 0 = \sum_{k=0}^n (-1)^k \binom{n}{k}$: in ogni insieme non vuoto il numero di sottoinsiemi di cardinalità pari uguaglia esattamente quello dei sottoinsiemi di cardinalità dispari! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Strette di mano e diagonali di un poligono</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> (a) A una riunione ci sono $12$ persone e ognuna stringe la mano una sola volta a tutte le altre. Quante strette di mano avvengono? (b) Quante diagonali ha un ottagono convesso ($n = 8$ lati)?</p>
    <ol class="step-list">
      <li><strong>Parte (a):</strong> una stretta di mano è determinata da una coppia <em>non ordinata</em> di persone distinte («Anna stringe la mano a Paolo» è lo stesso evento di «Paolo stringe la mano ad Anna»). Usiamo la simmetria:
      $$\binom{12}{2} = \frac{12 \cdot 11}{2} = 66 \text{ strette di mano}.$$</li>
      <li><strong>Parte (b):</strong> una coppia qualsiasi di vertici dell'ottagono individua o un <em>lato</em> o una <em>diagonale</em>. I segmenti totali che uniscono due vertici sono $\binom{8}{2} = \dfrac{8 \cdot 7}{2} = 28$.</li>
      <li>Togliamo gli $8$ lati (che uniscono vertici adiacenti):
      $$\text{Diagonali} = \binom{8}{2} - 8 = 28 - 8 = 20.$$
      (In generale un poligono convesso di $n$ lati ha $\dfrac{n(n-3)}{2}$ diagonali.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Commissioni miste e termine del binomio di Newton</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> (a) Da un gruppo di $6$ ingegneri e $5$ fisici si deve formare un comitato di $4$ persone con <strong>almeno $3$ ingegneri</strong>. In quanti modi è possibile? (b) Determina il coefficiente di $x^6$ nello sviluppo di $(2x^2 - 1)^5$.</p>
    <ol class="step-list">
      <li><strong>Parte (a):</strong> «almeno $3$ ingegneri» su $4$ membri si scompone in due casi disgiunti:
      <ul>
        <li><em>Esattamente $3$ ingegneri e $1$ fisico:</em> $\binom{6}{3} \cdot \binom{5}{1} = 20 \cdot 5 = 100$.</li>
        <li><em>Esattamente $4$ ingegneri e $0$ fisici:</em> $\binom{6}{4} \cdot \binom{5}{0} = \binom{6}{2} \cdot 1 = 15$.</li>
      </ul>
      Per il principio della somma, i comitati possibili sono $100 + 15 = 115$.</li>
      <li><strong>Parte (b):</strong> il termine generale dello sviluppo di $(2x^2 - 1)^5$ è:
      $$T_{k+1} = \binom{5}{k} (2x^2)^{5-k} (-1)^k = \binom{5}{k} 2^{5-k} (-1)^k x^{2(5-k)}.$$</li>
      <li>Imponiamo che l'esponente della $x$ sia $6$: $2(5-k) = 6 \implies 5 - k = 3 \implies k = 2$.</li>
      <li>Sostituiamo $k = 2$:
      $$\binom{5}{2} \cdot 2^3 \cdot (-1)^2 = 10 \cdot 8 \cdot 1 = 80.$$
      Il coefficiente richiesto è $+80$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Combinazioni con ripetizione (stelle e barre con vincolo minimo)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quante soluzioni intere <strong>positive</strong> ($x, y, z \ge 1$) ha l'equazione $x + y + z = 9$? E quante se sono ammesse anche soluzioni <strong>nulle</strong> ($x, y, z \ge 0$)?</p>
    <ol class="step-list">
      <li><strong>Caso $x, y, z \ge 0$ (combinazioni con ripetizione dirette):</strong> è equivalente a distribuire $k = 9$ palline identiche in $n = 3$ scatole distinte. Usiamo $n - 1 = 2$ barre e $k = 9$ stelle:
      $$C'_{3,9} = \binom{3 + 9 - 1}{9} = \binom{11}{9} = \binom{11}{2} = \frac{11 \cdot 10}{2} = 55.$$</li>
      <li><strong>Caso $x, y, z \ge 1$ (vincolo «almeno $1$»):</strong> introduciamo nuove variabili non negative $x' = x - 1$, $y' = y - 1$, $z' = z - 1$ (ora $x', y', z' \ge 0$).</li>
      <li>L'equazione diventa:
      $$(x' + 1) + (y' + 1) + (z' + 1) = 9 \iff x' + y' + z' = 6.$$</li>
      <li>Ora è di nuovo una combinazione con ripetizione con $n = 3$ e $k' = 6$:
      $$C'_{3,6} = \binom{3 + 6 - 1}{6} = \binom{8}{6} = \binom{8}{2} = \frac{8 \cdot 7}{2} = 28.$$
      (Verifica con la formula diretta $\binom{k-1}{n-1} = \binom{9-1}{3-1} = \binom{8}{2} = 28$!)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 265" width="720" height="265" role="img" aria-label="Triangolo di Tartaglia dalla riga 0 alla riga 5 con regola di Stifel evidenziata">
    <text x="360" y="25" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Triangolo di Tartaglia (righe n = 0 … 5) e Identità di Stifel</text>

    <!-- Row labels on left -->
    <g font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2">
      <text x="56" y="60">n = 0</text>
      <text x="56" y="96">n = 1</text>
      <text x="56" y="132">n = 2</text>
      <text x="56" y="168">n = 3</text>
      <text x="56" y="204">n = 4</text>
      <text x="56" y="240">n = 5</text>
    </g>

    <!-- Sum labels on right -->
    <g font-family="ui-monospace, monospace" font-size="11.5" fill="#3fb950">
      <text x="612" y="60">Σ = 2⁰ = 1</text>
      <text x="612" y="96">Σ = 2¹ = 2</text>
      <text x="612" y="132">Σ = 2² = 4</text>
      <text x="612" y="168">Σ = 2³ = 8</text>
      <text x="612" y="204">Σ = 2⁴ = 16</text>
      <text x="612" y="240">Σ = 2⁵ = 32</text>
    </g>

    <!-- Highlight Stifel arrows: (4,1)=4 + (4,2)=6 -> (5,2)=10 -->
    <line x1="300" y1="210" x2="328" y2="228" stroke="#e3b341" stroke-width="2.2"></line>
    <line x1="360" y1="210" x2="332" y2="228" stroke="#e3b341" stroke-width="2.2"></line>

    <!-- Row 0 -->
    <g font-family="ui-monospace, monospace" font-size="13" font-weight="700" text-anchor="middle">
      <rect x="341" y="42" width="38" height="26" rx="5" fill="#1c2128" stroke="#30363d"></rect>
      <text x="360" y="60" fill="#e6edf3">1</text>

      <!-- Row 1 -->
      <rect x="311" y="78" width="38" height="26" rx="5" fill="#1c2128" stroke="#30363d"></rect><text x="330" y="96" fill="#e6edf3">1</text>
      <rect x="371" y="78" width="38" height="26" rx="5" fill="#1c2128" stroke="#30363d"></rect><text x="390" y="96" fill="#e6edf3">1</text>

      <!-- Row 2 -->
      <rect x="281" y="114" width="38" height="26" rx="5" fill="#1c2128" stroke="#30363d"></rect><text x="300" y="132" fill="#e6edf3">1</text>
      <rect x="341" y="114" width="38" height="26" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.3"></rect><text x="360" y="132" fill="#58a6ff">2</text>
      <rect x="401" y="114" width="38" height="26" rx="5" fill="#1c2128" stroke="#30363d"></rect><text x="420" y="132" fill="#e6edf3">1</text>

      <!-- Row 3 -->
      <rect x="251" y="150" width="38" height="26" rx="5" fill="#1c2128" stroke="#30363d"></rect><text x="270" y="168" fill="#e6edf3">1</text>
      <rect x="311" y="150" width="38" height="26" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.3"></rect><text x="330" y="168" fill="#58a6ff">3</text>
      <rect x="371" y="150" width="38" height="26" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.3"></rect><text x="390" y="168" fill="#58a6ff">3</text>
      <rect x="431" y="150" width="38" height="26" rx="5" fill="#1c2128" stroke="#30363d"></rect><text x="450" y="168" fill="#e6edf3">1</text>

      <!-- Row 4 -->
      <rect x="221" y="186" width="38" height="26" rx="5" fill="#1c2128" stroke="#30363d"></rect><text x="240" y="204" fill="#e6edf3">1</text>
      <rect x="281" y="186" width="38" height="26" rx="5" fill="rgba(227, 179, 65, 0.16)" stroke="#e3b341" stroke-width="1.8"></rect><text x="300" y="204" fill="#e3b341">4</text>
      <rect x="341" y="186" width="38" height="26" rx="5" fill="rgba(227, 179, 65, 0.16)" stroke="#e3b341" stroke-width="1.8"></rect><text x="360" y="204" fill="#e3b341">6</text>
      <rect x="401" y="186" width="38" height="26" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.3"></rect><text x="420" y="204" fill="#58a6ff">4</text>
      <rect x="461" y="186" width="38" height="26" rx="5" fill="#1c2128" stroke="#30363d"></rect><text x="480" y="204" fill="#e6edf3">1</text>

      <!-- Row 5 -->
      <rect x="191" y="222" width="38" height="26" rx="5" fill="#1c2128" stroke="#30363d"></rect><text x="210" y="240" fill="#e6edf3">1</text>
      <rect x="251" y="222" width="38" height="26" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.3"></rect><text x="270" y="240" fill="#58a6ff">5</text>
      <rect x="311" y="222" width="38" height="26" rx="5" fill="rgba(227, 179, 65, 0.25)" stroke="#e3b341" stroke-width="2"></rect><text x="330" y="240" fill="#e6edf3">10</text>
      <rect x="371" y="222" width="38" height="26" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.3"></rect><text x="390" y="240" fill="#58a6ff">10</text>
      <rect x="431" y="222" width="38" height="26" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.3"></rect><text x="450" y="240" fill="#58a6ff">5</text>
      <rect x="491" y="222" width="38" height="26" rx="5" fill="#1c2128" stroke="#30363d"></rect><text x="510" y="240" fill="#e6edf3">1</text>
    </g>

    <text x="120" y="216" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341" text-anchor="middle">4 + 6 = 10</text>
    <text x="120" y="232" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">(identità di Stifel)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Triangolo di Tartaglia: la riga $n$ contiene i coefficienti $\binom{n}{0}, \dots, \binom{n}{n}$, è simmetrica, ha somma $2^n$ e soddisfa la regola di Stifel.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 275" width="720" height="275" role="img" aria-label="Diagramma decisionale per scegliere la formula del calcolo combinatorio">
    <!-- Root question -->
    <rect x="235" y="16" width="250" height="44" rx="8" fill="rgba(88, 166, 255, 0.16)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="360" y="43" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">1. L'ordine degli elementi conta?</text>

    <!-- Arrows from Q1 -->
    <line x1="295" y1="60" x2="180" y2="102" stroke="#3fb950" stroke-width="2"></line>
    <text x="218" y="80" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">NO</text>

    <line x1="425" y1="60" x2="540" y2="102" stroke="#e3b341" stroke-width="2"></line>
    <text x="488" y="80" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">SÌ</text>

    <!-- Q2 Left: Combinazioni -->
    <rect x="65" y="102" width="230" height="42" rx="7" fill="#1c2128" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="180" y="128" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">2. Ripetizioni ammesse?</text>

    <!-- Q2 Right: Usa tutti? -->
    <rect x="425" y="102" width="230" height="42" rx="7" fill="#1c2128" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="540" y="128" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">2. Usi tutti gli n oggetti (k = n)?</text>

    <!-- Left branches -->
    <line x1="125" y1="144" x2="90" y2="196" stroke="#9aa4b2" stroke-width="1.7"></line>
    <text x="90" y="172" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#9aa4b2">NO</text>
    <line x1="235" y1="144" x2="265" y2="196" stroke="#9aa4b2" stroke-width="1.7"></line>
    <text x="258" y="172" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#9aa4b2">SÌ</text>

    <!-- Right branches -->
    <line x1="485" y1="144" x2="450" y2="196" stroke="#9aa4b2" stroke-width="1.7"></line>
    <text x="448" y="172" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#9aa4b2">SÌ</text>
    <line x1="595" y1="144" x2="625" y2="196" stroke="#9aa4b2" stroke-width="1.7"></line>
    <text x="618" y="172" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#9aa4b2">NO</text>

    <!-- Final leaf boxes -->
    <g font-family="system-ui, sans-serif" text-anchor="middle">
      <rect x="18" y="196" width="144" height="62" rx="6" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="1.6"></rect>
      <text x="90" y="216" font-size="11.5" font-weight="700" fill="#3fb950">Combinazioni semplici</text>
      <text x="90" y="236" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3">n! / (k!(n−k)!)</text>
      <text x="90" y="251" font-size="10" fill="#9aa4b2">sottoinsiemi distinti</text>

      <rect x="186" y="196" width="154" height="62" rx="6" fill="rgba(57, 197, 207, 0.12)" stroke="#39c5cf" stroke-width="1.6"></rect>
      <text x="263" y="216" font-size="11.5" font-weight="700" fill="#39c5cf">Comb. con ripetizione</text>
      <text x="263" y="236" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3">C(n + k − 1, k)</text>
      <text x="263" y="251" font-size="10" fill="#9aa4b2">stelle e barre</text>

      <rect x="372" y="196" width="154" height="62" rx="6" fill="rgba(210, 168, 255, 0.12)" stroke="#d2a8ff" stroke-width="1.6"></rect>
      <text x="449" y="216" font-size="11.5" font-weight="700" fill="#d2a8ff">Permutazioni</text>
      <text x="449" y="235" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">n!  |  n! / (k₁!…kᵣ!)</text>
      <text x="449" y="251" font-size="10" fill="#9aa4b2">circolari: (n−1)!</text>

      <rect x="550" y="196" width="152" height="62" rx="6" fill="rgba(227, 179, 65, 0.12)" stroke="#e3b341" stroke-width="1.6"></rect>
      <text x="626" y="216" font-size="11.5" font-weight="700" fill="#e3b341">Disposizioni</text>
      <text x="626" y="235" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">D: n!/(n−k)!  |  D': nᵏ</text>
      <text x="626" y="251" font-size="10" fill="#9aa4b2">sequenze di lunghezza k</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 2 — Albero decisionale definitivo del calcolo combinatorio: tre domande per individuare immediatamente la formula corretta.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare le disposizioni quando i ruoli non sono distinti (o viceversa)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Scegliere $3$ rappresentanti da una classe di $20$ studenti: $20 \cdot 19 \cdot 18 = 6840$ modi».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $D_{20,3}$ distingue se uno è «primo», «secondo» o «terzo». Se i $3$ rappresentanti hanno lo stesso identico ruolo, ogni terna viene contata $3! = 6$ volte di troppo!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ruoli identici $\Rightarrow$ combinazioni $\binom{20}{3} = \dfrac{20 \cdot 19 \cdot 18}{6} = 1140$. Ruoli distinti (presidente, segretario, tesoriere) $\Rightarrow$ disposizioni $D_{20,3} = 6840$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sovraconteggiare i casi «almeno uno» moltiplicando le scelte</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Comitato di $3$ persone scelto tra $5$ uomini e $4$ donne con almeno $1$ donna: scelgo $1$ donna in $\binom{4}{1} = 4$ modi e poi le altre $2$ persone tra le $8$ rimaste in $\binom{8}{2} = 28$ modi $\Rightarrow 4 \cdot 28 = 112$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> questo calcolo conta <em>più volte</em> i comitati con $2$ o $3$ donne! Ad esempio $\{D_1, D_2, U_1\}$ viene contato una volta scegliendo $D_1$ per prima e un'altra volta scegliendo $D_2$ per prima! (Infatti il totale di <em>tutti</em> i comitati è solo $\binom{9}{3} = 84 \lt 112$!)</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per «almeno uno» usa sempre il <strong>complementare</strong>: $\binom{9}{3} - \binom{5}{3} = 84 - 10 = 74$ (oppure somma casi <em>disgiunti</em>: $1D+2U$, $2D+1U$, $3D+0U \Rightarrow 40 + 30 + 4 = 74$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare $n$ e $k$ nelle combinazioni con ripetizione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Comprare $5$ paste scegliendo tra $3$ tipi: $\binom{5+3-1}{3} = \binom{7}{3}$...» — e poi confondere «tipi» e «quantità» scrivendo $\binom{5-1}{3}$ o $3^5$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $3^5$ distingue l'ordine in cui le paste vengono messe nel vassoio (disposizione con ripetizione). Nelle combinazioni con ripetizione la formula $\binom{n+k-1}{k} = \binom{n+k-1}{n-1}$ usa sempre $n$ = <em>numero di categorie/scatole</em> e $k$ = <em>numero di oggetti scelti</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi sempre l'equazione di somma $x_1 + x_2 + \dots + x_n = k$: il numero di incognite è $n$ (quindi $n-1$ barre) e il totale a destra è $k$ (stelle). Qui $n=3, k=5 \Rightarrow \binom{3+5-1}{5} = \binom{7}{5} = \binom{7}{2} = 21$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare il segno negativo o l'esponente della costante nel binomio di Newton</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> nello sviluppo di $(2x - 3)^4$, scrivere il termine con $x^2$ come $\binom{4}{2} \cdot 2x^2 \cdot 3^2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quando si eleva $(2x)^2$ va elevato al quadrato anche il coefficiente $2$ ($2^2 = 4$), e nel secondo termine occorre includere sempre il segno $(-3)^k$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi $(a + b)^n$ con $a = 2x$ e $b = -3$ tra parentesi: $\binom{4}{2}(2x)^2(-3)^2 = 6 \cdot 4x^2 \cdot 9 = 216x^2$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Combinazioni semplici ($0 \le k \le n$):</strong> ordine irrilevante, senza ripetizione $\Rightarrow C_{n,k} = \binom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$.</li>
    <li><strong>Identità chiave del coefficiente binomiale:</strong> simmetria $\binom{n}{k} = \binom{n}{n-k}$; Stifel $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$; somma di riga $\sum_{k=0}^n \binom{n}{k} = 2^n$.</li>
    <li><strong>Binomio di Newton:</strong> $(a+b)^n = \sum_{k=0}^n \binom{n}{k} a^{n-k} b^k$, con il termine $T_{k+1}$ che permette di isolare subito una potenza specifica.</li>
    <li><strong>Combinazioni con ripetizione (stelle e barre):</strong> ordine irrilevante, ripetizione ammessa $\Rightarrow C'_{n,k} = \binom{n+k-1}{k}$. Equivale alle soluzioni intere $x_i \ge 0$ di $x_1+\dots+x_n = k$.</li>
    <li><strong>Attenzione al sovraconteggio nei vincoli «almeno uno»:</strong> usa sempre il <em>complementare</em> ($\text{totale} - \text{nessuno}$) oppure casi rigorosamente <em>disgiunti</em>.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola senza calcolatrice:</p><ol><li>$\binom{9}{7}$</li><li>$\binom{10}{3}$</li><li>Il numero totale di sottoinsiemi (compresi l'insieme vuoto e l'insieme stesso) di un insieme di $6$ elementi.</li></ol>`,
      answer: String.raw`1) $36$; 2) $120$; 3) $64$.`,
      solution: String.raw`
<ol>
  <li>Per la proprietà di simmetria: $\binom{9}{7} = \binom{9}{2} = \dfrac{9 \cdot 8}{2} = 36$.</li>
  <li>$\binom{10}{3} = \dfrac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = 10 \cdot 3 \cdot 4 = 120$.</li>
  <li>Il numero di tutti i sottoinsiemi di un insieme di $n = 6$ elementi è $\sum_{k=0}^6 \binom{6}{k} = 2^6 = 64$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Nel gioco di una lotteria semplificata si estraggono contemporaneamente $4$ numeri da un'urna che contiene i numeri da $1$ a $10$. Quante diverse combinazioni di $4$ numeri possono uscire?</p>`,
      answer: String.raw`$210$ combinazioni.`,
      solution: String.raw`
<p>L'estrazione è simultanea (l'ordine di uscita non conta) e senza ripetizioni (un numero estratto non rientra nell'urna): si tratta di combinazioni semplici di $n = 10$ elementi di classe $k = 4$:</p>
$$C_{10,4} = \binom{10}{4} = \frac{10 \cdot 9 \cdot 8 \cdot 7}{4 \cdot 3 \cdot 2 \cdot 1} = 10 \cdot 3 \cdot 7 = 210.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un gruppo è formato da $7$ ragazze e $5$ ragazzi. Quante delegazioni di $4$ persone si possono scegliere che contengano <strong>almeno una ragazza e almeno un ragazzo</strong>?</p>`,
      answer: String.raw`$455$ delegazioni.`,
      solution: String.raw`
<p>Applichiamo la tecnica del complementare (molto più rapida che sommare tre casi):</p>
<ol>
  <li><strong>Totale delegazioni di $4$ persone su $12$:</strong>
  $$\binom{12}{4} = \frac{12 \cdot 11 \cdot 10 \cdot 9}{24} = 495.$$</li>
  <li><strong>Delegazioni non valide (solo ragazze oppure solo ragazzi):</strong>
  <ul>
    <li>Tutte ragazze: $\binom{7}{4} = \binom{7}{3} = \dfrac{7 \cdot 6 \cdot 5}{6} = 35$.</li>
    <li>Tutti ragazzi: $\binom{5}{4} = \binom{5}{1} = 5$.</li>
  </ul></li>
  <li><strong>Differenza:</strong> $495 - (35 + 5) = 495 - 40 = 455$.</li>
</ol>
<p><em>Verifica diretta (casi disgiunti):</em> $(3R,1r) + (2R,2r) + (1R,3r) = \binom{7}{3}\binom{5}{1} + \binom{7}{2}\binom{5}{2} + \binom{7}{1}\binom{5}{3} = 175 + 210 + 70 = 455$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Calcola il termine <strong>indipendente da $x$</strong> (cioè il termine di grado $0$ rispetto a $x$) nello sviluppo del binomio $\left(x^2 + \dfrac{1}{x}\right)^6$.</p>`,
      answer: String.raw`$15$.`,
      solution: String.raw`
<p>Scriviamo il termine generale del binomio di Newton con $a = x^2$, $b = x^{-1}$ e $n = 6$:</p>
$$T_{k+1} = \binom{6}{k} (x^2)^{6-k} (x^{-1})^k = \binom{6}{k} x^{12 - 2k - k} = \binom{6}{k} x^{12 - 3k}.$$
<p>Per avere il termine indipendente da $x$ imponiamo che l'esponente di $x$ sia $0$:</p>
$$12 - 3k = 0 \implies k = 4.$$
<p>Sostituiamo $k = 4$:</p>
$$T_5 = \binom{6}{4} x^0 = \binom{6}{2} = \frac{6 \cdot 5}{2} = 15.$$
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Su una circonferenza sono fissati $8$ punti distinti. Quanti <strong>triangoli</strong> diversi si possono costruire avendo per vertici tre di questi punti?</p>`,
      options: [
        { label: "A", text: "$24$" },
        { label: "B", text: "$56$" },
        { label: "C", text: "$64$" },
        { label: "D", text: "$168$" },
        { label: "E", text: "$336$" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Tre punti distinti su una circonferenza non sono <strong>mai allineati</strong>, quindi qualunque terna non ordinata di punti individua un triangolo distinto. L'ordine in cui scegliamo i vertici ($ABC$, $BAC$, $CAB$, ...) non cambia il triangolo:</p>
$$C_{8,3} = \binom{8}{3} = \frac{8 \cdot 7 \cdot 6}{3 \cdot 2 \cdot 1} = 56.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>E ($336$):</strong> calcola le disposizioni $D_{8,3} = 8 \cdot 7 \cdot 6$, contando ogni triangolo $3! = 6$ volte.</li>
    <li><strong>D ($168$):</strong> divide $336$ per $2$ invece che per $3! = 6$.</li>
    <li><strong>A ($24$):</strong> moltiplica $8 \cdot 3$ senza modello combinatorio.</li>
    <li><strong>C ($64$):</strong> calcola $8^2$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una pasticceria vende $4$ tipi di bignè (crema, cioccolato, pistacchio, caffè). In quanti modi un cliente può comporre un vassoio di $6$ bignè (l'ordine nel vassoio non conta e si possono ripetere i gusti)?</p>`,
      options: [
        { label: "A", text: "$24$" },
        { label: "B", text: "$84$" },
        { label: "C", text: "$126$" },
        { label: "D", text: "$210$" },
        { label: "E", text: "$4096$" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>L'ordine non conta e le ripetizioni sono ammesse: sono <strong>combinazioni con ripetizione</strong> con $n = 4$ tipi di bignè e $k = 6$ pezzi scelti (equivalenti alle soluzioni intere non negative di $x_1 + x_2 + x_3 + x_4 = 6$):</p>
$$C'_{4,6} = \binom{n + k - 1}{k} = \binom{4 + 6 - 1}{6} = \binom{9}{6} = \binom{9}{3} = \frac{9 \cdot 8 \cdot 7}{3 \cdot 2 \cdot 1} = 84.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($126$):</strong> calcola $\binom{9}{4}$ scambiando $n - 1 = 3$ con $n = 4$.</li>
    <li><strong>D ($210$):</strong> calcola $\binom{10}{4}$ dimenticando il «$-1$» in $\binom{n+k-1}{n-1}$.</li>
    <li><strong>E ($4096$):</strong> calcola $4^6 = D'_{4,6}$, trattando erroneamente i bignè nel vassoio come una sequenza ordinata.</li>
    <li><strong>A ($24$):</strong> moltiplica semplicemente $4 \cdot 6$.</li>
  </ul>
</div>
`
    }
  ]
};
