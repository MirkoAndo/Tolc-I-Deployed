window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-01"] = {
  id: "m1-01",
  sections: {
    intro: String.raw`
<p>Questa prima lezione apre il <strong>Modulo 1 — Calcolo combinatorio</strong> e costruisce le fondamenta indispensabili per affrontare correttamente permutazioni, combinazioni e probabilità classica nel TOLC-I.</p>
<p>Nel test TOLC-I il calcolo combinatorio raramente chiede di applicare una formula in modo meccanico: quasi sempre richiede di <strong>tradurre una situazione concreta</strong> (codici PIN, podi sportivi, targhe, percorsi, scelte di menu) in una sequenza ordinata di decisioni. Senza padroneggiare il principio della somma, il principio del prodotto, il fattoriale e le disposizioni, è facile confondere quando moltiplicare e quando sommare, oppure contare la stessa configurazione più volte.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere con certezza quando applicare il <strong>principio della somma</strong> (scelte alternative mutuamente esclusive) e quando il <strong>principio del prodotto</strong> (scelte successive indipendenti o condizionate nel numero).</li>
  <li>Rappresentare un processo di conteggio tramite un <strong>diagramma ad albero</strong> e leggerne il numero totale di esiti.</li>
  <li>Calcolare e semplificare espressioni con il <strong>fattoriale</strong> $n!$, comprendendo la motivazione algebrica della convenzione $0! = 1$.</li>
  <li>Riconoscere e applicare le formule delle <strong>disposizioni semplici</strong> $D_{n,k}$ e delle <strong>disposizioni con ripetizione</strong> $D'_{n,k}$.</li>
  <li>Gestire vincoli tipici del TOLC-I (cifra iniziale diversa da zero, numeri pari/dispari, codici senza cifre consecutive uguali).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa lezione non ha prerequisiti interni al modulo. È sufficiente conoscere l'aritmetica di base (moltiplicazione, divisione, semplificazione di frazioni e potenze a esponente naturale).</p>
`,
    theory: String.raw`
<h3>1. Contare senza elencare: i due pilastri del conteggio</h3>
<p>Quando il numero di possibilità è piccolo, possiamo scriverle tutte e contarle. Se però dobbiamo contare quanti codici di $4$ cifre si possono formare con le cifre da $0$ a $9$, l'elenco ha $10\,000$ righe: elencarle è impensabile. Il calcolo combinatorio sostituisce l'elenco con <strong>regole strutturate di conteggio</strong> basate su due principi logici.</p>
<p>Il <strong>principio della somma</strong> entra in gioco davanti a una congiunzione di tipo <strong>OPPURE esclusivo</strong> («scegli A oppure B, non entrambi»): se un compito può essere svolto in $m$ modi in un primo modo oppure in $n$ modi in un secondo modo completamente separato (disgiunto) dal primo, i modi totali sono $m + n$. Se invece esistono casi in comune (sovrapposizione), sommare $m + n$ li conterebbe due volte e occorre sottrarre la parte comune (<em>principio di inclusione-esclusione</em>).</p>
<p>Il <strong>principio del prodotto</strong> (o principio fondamentale del conteggio) entra in gioco davanti a una sequenza di scelte collegate dalla congiunzione <strong>E / POI</strong>: se una prima scelta può essere effettuata in $m$ modi e, <em>per ciascuno di questi</em>, una seconda scelta può essere effettuata in $n$ modi, allora la coppia ordinata di scelte può essere effettuata in $m \cdot n$ modi. Attenzione: non serve che le opzioni della seconda scelta siano le stesse in senso identico, basta che il loro <strong>numero</strong> $n$ sia lo stesso per ogni ramo del diagramma ad albero.</p>

<h3>2. I diagrammi ad albero</h3>
<p>Il <strong>diagramma ad albero</strong> traduce visivamente il principio del prodotto. Ogni livello verticale (o colonna da sinistra a destra) rappresenta una scelta successiva; da ogni nodo partono tanti rami quante sono le opzioni disponibili in quel passo. Le foglie finali corrispondono una a una a tutti gli esiti possibili. Quando il numero di rami uscenti da tutti i nodi di un livello è costante, il conteggio si ottiene moltiplicando quei numeri. Quando invece i vincoli rendono il numero di rami <em>diverso</em> a seconda della scelta precedente (albero asimmetrico), bisogna sommare i contributi dei vari rami (combinando prodotto e somma).</p>

<h3>3. Il fattoriale $n!$</h3>
<p>Nel conteggio di sequenze senza ripetizione compare continuamente il prodotto di interi consecutivi decrescenti: $5 \cdot 4 \cdot 3 \cdot 2 \cdot 1$, oppure $8 \cdot 7 \cdot 6 \cdot 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1$. Per scriverli in modo compatto e manipolarli algebricamente si definisce il <strong>fattoriale</strong> $n!$. Una proprietà utilissima nei calcoli rapidi del TOLC-I è la <strong>ricorrenza</strong> $n! = n \cdot (n-1)!$, che permette di semplificare rapporti come $\dfrac{10!}{8!}$ senza mai calcolare $10! = 3\,628\,800$, ma riducendo subito a $10 \cdot 9 = 90$.</p>

<h3>4. Disposizioni: quando l'ordine conta</h3>
<p>Immaginiamo di estrarre $k$ elementi da un insieme di $n$ oggetti distinti formando una <strong>sequenza ordinata</strong> (una $k$-upla): cambiare l'ordine degli stessi elementi produce una configurazione <em>diversa</em>. Ad esempio, su un podio olimpico, «Anna prima e Luca seconda» è diverso da «Luca primo e Anna seconda»; nel codice PIN, $1234$ è diverso da $4321$.</p>
<p>Distinguiamo due situazioni fondamentali:</p>
<ul>
  <li><strong>Disposizioni semplici ($D_{n,k}$):</strong> ogni oggetto dell'insieme può essere usato <em>al massimo una volta</em> (senza ripetizione). Per la prima posizione abbiamo $n$ scelte, per la seconda $n-1$, per la terza $n-2$, fino alla $k$-esima posizione per cui restano $n - k + 1$ scelte. Necessariamente deve valere $0 \le k \le n$.</li>
  <li><strong>Disposizioni con ripetizione ($D'_{n,k}$):</strong> ogni oggetto può essere riutilizzato più volte (con reimmissione). Per ciascuna delle $k$ posizioni restano sempre disponibili tutte le $n$ opzioni. In questo caso $k$ può anche essere <em>maggiore</em> di $n$ (ad esempio, un codice di $k=4$ cifre binarie usa solo $n=2$ simboli: $\{0,1\}$).</li>
</ul>

<h3>5. Come gestire i vincoli (strategia delle «caselle»)</h3>
<p>Quando compaiono restrizioni (es. «numeri di $4$ cifre distinte che non iniziano con $0$ e sono pari»), è pericoloso forzare subito una formula chiusa. Il metodo più affidabile nel TOLC-I è il <strong>metodo delle caselle</strong>: si disegnano $k$ caselle vuote, una per posizione, e si comincia <strong>sempre dalla posizione più vincolata</strong>. Se due vincoli interferiscono tra loro (come «prima cifra $\neq 0$» e «ultima cifra pari», perché lo $0$ è pari!), si <strong>divide il problema in casi disgiunti</strong> e poi si sommano i risultati.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Principio della somma e inclusione-esclusione</div>
  <p>Se $A$ e $B$ sono due insiemi finiti <strong>disgiunti</strong> ($A \cap B = \varnothing$), la cardinalità della loro unione è:</p>
  $$|A \cup B| = |A| + |B|.$$
  <p>Nel caso generale (insiemi non necessariamente disgiunti), vale il <strong>principio di inclusione-esclusione</strong>:</p>
  $$|A \cup B| = |A| + |B| - |A \cap B|.$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Principio del prodotto</div>
  <p>Se un'operazione è composta da $k$ scelte successive $S_1, S_2, \dots, S_k$ e, per ogni esito delle scelte precedenti, la scelta $S_i$ può avvenire in esattamente $m_i$ modi, allora il numero totale di sequenze ordinate di scelte è:</p>
  $$N_{\text{tot}} = m_1 \cdot m_2 \cdot \dots \cdot m_k.$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Fattoriale</div>
  <p>Per ogni numero naturale $n \in \mathbb{N}$ si definisce $n!$ («$n$ fattoriale») come:</p>
  $$0! = 1, \qquad n! = n \cdot (n-1) \cdot (n-2) \cdots 2 \cdot 1 \quad \text{per } n \ge 1.$$
  <p><em>Nota di dominio:</em> il fattoriale elementare è definito solo per numeri interi non negativi ($n \in \mathbb{N}$). Non esiste $(-3)!$ né $(2{,}5)!$ nel calcolo combinatorio liceale.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Disposizioni semplici</div>
  <p>Dati $n$ oggetti distinti e un intero $k$ con $1 \le k \le n$, si chiama <strong>disposizione semplice</strong> di $n$ elementi di classe $k$ ogni sequenza <strong>ordinata</strong> di $k$ elementi <strong>distinti</strong> scelti tra gli $n$ dati. Due disposizioni differiscono se cambia almeno un elemento oppure l'ordine degli stessi elementi. Il loro numero si indica con $D_{n,k}$ (o talvolta $D(n,k)$ o $P(n,k)$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Disposizioni con ripetizione</div>
  <p>Dati $n$ oggetti distinti e un intero $k \ge 1$, si chiama <strong>disposizione con ripetizione</strong> di $n$ elementi di classe $k$ ogni sequenza <strong>ordinata</strong> di $k$ elementi scelti tra gli $n$ dati, in cui ogni elemento può comparire <strong>fino a $k$ volte</strong> (ripetizione ammessa). Il loro numero si indica con $D'_{n,k}$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Proprietà fondamentali del fattoriale</div>
  <ul>
    <li><strong>Relazione ricorsiva:</strong> $n! = n \cdot (n-1)!$ per ogni $n \ge 1$. Più in generale, $n! = n(n-1)\cdots(n-k+1)\cdot(n-k)!$ per $0 \le k \le n$.</li>
    <li><strong>Primi valori da memorizzare per il TOLC-I:</strong>
      $$0!=1, \quad 1!=1, \quad 2!=2, \quad 3!=6, \quad 4!=24, \quad 5!=120, \quad 6!=720, \quad 7!=5040.$$</li>
    <li><strong>Attenzione non-linearità:</strong> in generale $(a+b)! \neq a! + b!$ e $(a \cdot b)! \neq a! \cdot b!$.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Disposizioni semplici $D_{n,k}$ e casi limite</div>
  $$D_{n,k} = \underbrace{n \cdot (n-1) \cdot (n-2) \cdots (n - k + 1)}_{k \text{ fattori decrescenti}} = \frac{n!}{(n-k)!}$$
  <p><strong>Condizioni di validità:</strong> $n, k \in \mathbb{N}$ con $0 \le k \le n$.</p>
  <ul>
    <li>$D_{n,1} = n$ (una sola posizione da riempire).</li>
    <li>$D_{n,n} = \dfrac{n!}{0!} = n!$ (tutti gli $n$ oggetti in ordine: anticipa le <em>permutazioni semplici</em>).</li>
    <li>$D_{n,0} = \dfrac{n!}{n!} = 1$ (l'unica sequenza vuota).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Disposizioni con ripetizione $D'_{n,k}$</div>
  $$D'_{n,k} = n^k$$
  <p><strong>Condizioni di validità:</strong> $n \ge 1$, $k \ge 0$ interi (qui $k$ può essere <em>maggiore</em>, uguale o minore di $n$!).</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Criterio</th>
        <th>Disposizioni semplici $D_{n,k}$</th>
        <th>Disposizioni con ripetizione $D'_{n,k}$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>L'ordine conta?</td>
        <td><strong>Sì</strong> ($AB \neq BA$)</td>
        <td><strong>Sì</strong> ($AB \neq BA$)</td>
      </tr>
      <tr>
        <td>Ripetizioni ammesse?</td>
        <td><strong>No</strong> (elementi distinti)</td>
        <td><strong>Sì</strong> (ogni simbolo è riutilizzabile)</td>
      </tr>
      <tr>
        <td>Vincolo su $k$ e $n$</td>
        <td>$0 \le k \le n$</td>
        <td>Qualsiasi $k \ge 0$ (anche $k \gt n$)</td>
      </tr>
      <tr>
        <td>Formula</td>
        <td>$\dfrac{n!}{(n-k)!} = n(n-1)\cdots(n-k+1)$</td>
        <td>$n^k$</td>
      </tr>
      <tr>
        <td>Esempio tipico TOLC-I</td>
        <td>Podio oro-argento-bronzo tra $10$ atleti: $D_{10,3} = 720$</td>
        <td>PIN di $4$ cifre decimali: $D'_{10,4} = 10^4 = 10\,000$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché si pone $0! = 1$?</div>
  <p>La definizione $0! = 1$ non è un arbitrio, ma l'<strong>unico valore</strong> che rende coerente la legge ricorsiva $n! = n \cdot (n-1)!$ anche per $n = 1$:</p>
  <ol>
    <li>Per ogni $n \ge 2$ vale $(n-1)! = \dfrac{n!}{n}$.</li>
    <li>Estendendo questa identità a $n = 1$ si ottiene:
    $$0! = \frac{1!}{1} = \frac{1}{1} = 1.$$</li>
    <li>Inoltre, con $0! = 1$, la formula delle disposizioni semplici $\dfrac{n!}{(n-k)!}$ resta valida senza eccezioni anche nel caso $k = n$: $D_{n,n} = \dfrac{n!}{(n-n)!} = \dfrac{n!}{0!} = n!$. In termini combinatori, esiste esattamente <em>un solo</em> modo di ordinare zero oggetti: la sequenza vuota. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula di $D_{n,k}$ tramite principio del prodotto</div>
  <p>Vogliamo contare le sequenze ordinate di lunghezza $k$ formate con $k$ elementi distinti tratti da un insieme $S$ di cardinalità $n$ (con $1 \le k \le n$).</p>
  <ol>
    <li>Costruiamo la sequenza riempiendo $k$ caselle successive: $1^\text{a}, 2^\text{a}, \dots, k^\text{a}$.</li>
    <li>Nella $1^\text{a}$ casella possiamo inserire uno qualunque degli $n$ elementi ($m_1 = n$).</li>
    <li>Scelto il primo elemento, ne rimangono $n-1$ disponibili per la $2^\text{a}$ casella ($m_2 = n-1$).</li>
    <li>In generale, riempite le prime $j-1$ caselle con elementi distinti, per la $j$-esima casella restano $m_j = n - (j - 1) = n - j + 1$ scelte.</li>
    <li>Per la $k$-esima casella restano quindi $m_k = n - k + 1$ scelte.</li>
    <li>Applicando il principio del prodotto otteniamo $D_{n,k} = n(n-1)\cdots(n-k+1)$. Moltiplicando e dividendo per $(n-k)!$ (che è non nullo):
    $$D_{n,k} = \frac{n(n-1)\cdots(n-k+1)\cdot(n-k)(n-k-1)\cdots 1}{(n-k)!} = \frac{n!}{(n-k)!}. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Principio di inclusione-esclusione per due insiemi</div>
  <p>Siano $A$ e $B$ due insiemi finiti. Possiamo scomporre $A \cup B$ in tre parti <em>a due a due disgiunte</em>: $A \setminus B$, $A \cap B$ e $B \setminus A$. Per il principio della somma:</p>
  $$|A \cup B| = |A \setminus B| + |A \cap B| + |B \setminus A|.$$
  <p>Poiché $|A| = |A \setminus B| + |A \cap B|$ e $|B| = |B \setminus A| + |A \cap B|$, sommando le due uguaglianze si ottiene $|A| + |B| = |A \cup B| + |A \cap B|$, da cui:</p>
  $$|A \cup B| = |A| + |B| - |A \cap B|. \quad \square$$
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Principio della somma, del prodotto e inclusione-esclusione</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per andare dalla città $A$ alla città $B$ ci sono $3$ linee ferroviarie e $2$ linee di autobus. Da $B$ a $C$ ci sono $4$ traghetti. Inoltre, esiste $1$ volo diretto da $A$ a $C$. In quanti modi diversi si può viaggiare da $A$ a $C$?</p>
    <ol class="step-list">
      <li><strong>Itinerari con scalo in $B$:</strong> per andare da $A$ a $B$ si sceglie un treno <em>oppure</em> un autobus (scelte disgiunte): per il principio della somma ci sono $3 + 2 = 5$ modi.</li>
      <li>Per completare il viaggio da $A$ a $C$ passando per $B$, si sceglie la tratta $A \to B$ <em>e poi</em> la tratta $B \to C$ ($4$ traghetti). Per il principio del prodotto ci sono $5 \cdot 4 = 20$ itinerari con scalo.</li>
      <li><strong>Itinerario diretto:</strong> c'è $1$ volo diretto, chiaramente disgiunto da tutti gli itinerari che passano per $B$.</li>
      <li><strong>Totale:</strong> applichiamo di nuovo il principio della somma: $20 + 1 = 21$ modi possibili.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Semplificazione algebrica di fattoriali e disposizioni</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il valore esatto di $E = \dfrac{11! - 10!}{9!}$ e risolvi l'equazione $D_{n,2} = 56$ con $n \in \mathbb{N}$, $n \ge 2$.</p>
    <ol class="step-list">
      <li><strong>Parte 1:</strong> riscriviamo $11! = 11 \cdot 10 \cdot 9!$ e $10! = 10 \cdot 9!$ usando la ricorrenza del fattoriale per raccogliere $9!$ al numeratore:
      $$E = \frac{11 \cdot 10 \cdot 9! - 10 \cdot 9!}{9!} = \frac{9!(110 - 10)}{9!} = 100.$$</li>
      <li><strong>Parte 2:</strong> per definizione $D_{n,2} = n(n-1)$. L'equazione diventa:
      $$n(n-1) = 56 \iff n^2 - n - 56 = 0.$$</li>
      <li>Risolviamo l'equazione di secondo grado (oppure cerchiamo due interi consecutivi il cui prodotto sia $56$: $8 \cdot 7 = 56$):
      $$(n - 8)(n + 7) = 0 \implies n = 8 \text{ oppure } n = -7.$$</li>
      <li><strong>Controllo di validità:</strong> poiché per le disposizioni deve valere $n \in \mathbb{N}$ con $n \ge 2$, la soluzione $n = -7$ si scarta. L'unica soluzione accettabile è $n = 8$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Numeri pari di $4$ cifre distinte (vincoli che interferiscono)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quanti numeri naturali di $4$ cifre <strong>tutte distinte</strong> e <strong>pari</strong> si possono formare utilizzando le cifre da $0$ a $9$? (Un numero di $4$ cifre non può iniziare con $0$.)</p>
    <ol class="step-list">
      <li>I due vincoli sono: prima cifra $c_1 \neq 0$ e ultima cifra $c_4 \in \{0, 2, 4, 6, 8\}$. Poiché lo $0$ appartiene all'insieme delle cifre pari, i due vincoli <strong>interferiscono</strong>: se $c_4 = 0$ la prima cifra ha $9$ opzioni, mentre se $c_4 \in \{2,4,6,8\}$ la prima cifra ha solo $8$ opzioni (escludendo sia $0$ sia $c_4$).</li>
      <li><strong>Caso 1 — L'ultima cifra è $0$ ($c_4 = 0$):</strong>
      $c_4$ ha $1$ scelta. Restano $9$ cifre disponibili (da $1$ a $9$), tutte diverse da $0$, quindi $c_1$ ha $9$ scelte, $c_2$ ne ha $8$, $c_3$ ne ha $7$. Totale Caso 1:
      $$9 \cdot 8 \cdot 7 \cdot 1 = 504.$$</li>
      <li><strong>Caso 2 — L'ultima cifra è pari e non nulla ($c_4 \in \{2, 4, 6, 8\}$):</strong>
      $c_4$ ha $4$ scelte. Per $c_1$ dobbiamo escludere sia lo $0$ sia la cifra usata in $c_4$, quindi restano $8$ scelte. Per $c_2$ possiamo finalmente reinserire lo $0$ (ma non $c_1$ né $c_4$): $10 - 2 = 8$ scelte. Per $c_3$ restano $7$ scelte. Totale Caso 2:
      $$8 \cdot 8 \cdot 7 \cdot 4 = 1792.$$</li>
      <li><strong>Somma dei casi disgiunti:</strong> $504 + 1792 = 2296$ numeri. (Nota di controllo rapido: la somma dei numeri dispari di $4$ cifre distinte è $8 \cdot 8 \cdot 7 \cdot 5 = 2240$; infatti $2296 + 2240 = 4536 = 9 \cdot D_{9,3}$, che è il totale di tutti i numeri di $4$ cifre distinte!)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 270" width="720" height="270" role="img" aria-label="Diagramma ad albero per il principio del prodotto: scelta primo piatto e dolce">
    <!-- Title labels -->
    <text x="80" y="28" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#9aa4b2" text-anchor="middle">INIZIO</text>
    <text x="275" y="28" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">1ª scelta (m = 3): Primo</text>
    <text x="515" y="28" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">2ª scelta (n = 2): Dolce</text>
    <text x="645" y="28" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Esiti (3×2=6)</text>

    <!-- Edges Start to Level 1 -->
    <line x1="95" y1="145" x2="220" y2="75" stroke="#58a6ff" stroke-width="2"></line>
    <line x1="95" y1="145" x2="220" y2="145" stroke="#58a6ff" stroke-width="2"></line>
    <line x1="95" y1="145" x2="220" y2="215" stroke="#58a6ff" stroke-width="2"></line>

    <!-- Edges Level 1 to Level 2 -->
    <line x1="330" y1="75" x2="455" y2="57" stroke="#39c5cf" stroke-width="1.8"></line>
    <line x1="330" y1="75" x2="455" y2="93" stroke="#39c5cf" stroke-width="1.8"></line>
    <line x1="330" y1="145" x2="455" y2="127" stroke="#39c5cf" stroke-width="1.8"></line>
    <line x1="330" y1="145" x2="455" y2="163" stroke="#39c5cf" stroke-width="1.8"></line>
    <line x1="330" y1="215" x2="455" y2="197" stroke="#39c5cf" stroke-width="1.8"></line>
    <line x1="330" y1="215" x2="455" y2="233" stroke="#39c5cf" stroke-width="1.8"></line>

    <!-- Dashed connectors to leaves -->
    <g stroke="#444c56" stroke-width="1.2" stroke-dasharray="3,3">
      <line x1="570" y1="57" x2="600" y2="57"></line>
      <line x1="570" y1="93" x2="600" y2="93"></line>
      <line x1="570" y1="127" x2="600" y2="127"></line>
      <line x1="570" y1="163" x2="600" y2="163"></line>
      <line x1="570" y1="197" x2="600" y2="197"></line>
      <line x1="570" y1="233" x2="600" y2="233"></line>
    </g>

    <!-- Root Node -->
    <circle cx="80" cy="145" r="16" fill="#1c2128" stroke="#c9d1d9" stroke-width="2"></circle>
    <text x="80" y="150" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">Start</text>

    <!-- Level 1 Nodes -->
    <rect x="220" y="59" width="110" height="32" rx="6" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="275" y="79" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="#e6edf3" text-anchor="middle">P₁ (Pasta)</text>

    <rect x="220" y="129" width="110" height="32" rx="6" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="275" y="149" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="#e6edf3" text-anchor="middle">P₂ (Riso)</text>

    <rect x="220" y="199" width="110" height="32" rx="6" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="275" y="219" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="#e6edf3" text-anchor="middle">P₃ (Zuppa)</text>

    <!-- Level 2 Nodes -->
    <g font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3" text-anchor="middle">
      <rect x="455" y="43" width="115" height="28" rx="5" fill="#1c2128" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="512" y="61">D₁ (Frutta)</text>
      <rect x="455" y="79" width="115" height="28" rx="5" fill="#1c2128" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="512" y="97">D₂ (Torta)</text>

      <rect x="455" y="113" width="115" height="28" rx="5" fill="#1c2128" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="512" y="131">D₁ (Frutta)</text>
      <rect x="455" y="149" width="115" height="28" rx="5" fill="#1c2128" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="512" y="167">D₂ (Torta)</text>

      <rect x="455" y="183" width="115" height="28" rx="5" fill="#1c2128" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="512" y="201">D₁ (Frutta)</text>
      <rect x="455" y="219" width="115" height="28" rx="5" fill="#1c2128" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="512" y="237">D₂ (Torta)</text>
    </g>

    <!-- Outcome tags -->
    <g font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#3fb950">
      <text x="608" y="61">(P₁, D₁)</text>
      <text x="608" y="97">(P₁, D₂)</text>
      <text x="608" y="131">(P₂, D₁)</text>
      <text x="608" y="167">(P₂, D₂)</text>
      <text x="608" y="201">(P₃, D₁)</text>
      <text x="608" y="237">(P₃, D₂)</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Diagramma ad albero del principio del prodotto: ogni ramo del primo livello genera lo stesso numero ($2$) di sotto-rami, quindi le foglie totali sono $3 \cdot 2 = 6$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 175" width="720" height="175" role="img" aria-label="Confronto visivo tra metodo delle caselle per disposizioni semplici e con ripetizione">
    <!-- Left panel: Simple dispositions -->
    <rect x="20" y="16" width="328" height="142" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="184" y="42" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Disposizioni semplici — D(5, 3)</text>
    <text x="184" y="60" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Senza ripetizione: le scelte calano di 1 a ogni passo</text>

    <rect x="58" y="76" width="66" height="44" rx="5" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="91" y="103" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#e6edf3" text-anchor="middle">5</text>
    <text x="137" y="103" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#9aa4b2" text-anchor="middle">×</text>

    <rect x="151" y="76" width="66" height="44" rx="5" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="184" y="103" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#e6edf3" text-anchor="middle">4</text>
    <text x="230" y="103" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#9aa4b2" text-anchor="middle">×</text>

    <rect x="244" y="76" width="66" height="44" rx="5" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="277" y="103" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#e6edf3" text-anchor="middle">3</text>

    <text x="184" y="143" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">= 60 sequenze distinte</text>

    <!-- Right panel: Dispositions with repetition -->
    <rect x="372" y="16" width="328" height="142" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="536" y="42" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e3b341" text-anchor="middle">Con ripetizione — D'(5, 3)</text>
    <text x="536" y="60" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Ripetizione ammessa: sempre 5 opzioni</text>

    <rect x="410" y="76" width="66" height="44" rx="5" fill="rgba(227, 179, 65, 0.14)" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="443" y="103" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#e6edf3" text-anchor="middle">5</text>
    <text x="489" y="103" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#9aa4b2" text-anchor="middle">×</text>

    <rect x="503" y="76" width="66" height="44" rx="5" fill="rgba(227, 179, 65, 0.14)" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="536" y="103" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#e6edf3" text-anchor="middle">5</text>
    <text x="582" y="103" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#9aa4b2" text-anchor="middle">×</text>

    <rect x="596" y="76" width="66" height="44" rx="5" fill="rgba(227, 179, 65, 0.14)" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="629" y="103" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#e6edf3" text-anchor="middle">5</text>

    <text x="536" y="143" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">= 5³ = 125 sequenze</text>
  </svg>
  <div class="visual-caption">Figura 2 — Metodo delle caselle applicato a $n = 5$ simboli e $k = 3$ posizioni: senza ripetizione i fattori decrescono; con ripetizione restano costanti.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Sommare invece di moltiplicare (o viceversa)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Ho $4$ maglie e $3$ pantaloni, quindi ho $4 + 3 = 7$ abbinamenti».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la somma vale per scelte alternative («una maglia <em>oppure</em> un pantalone»). Un abbinamento richiede sia una maglia <em>sia</em> un pantalone: ogni maglia si combina con tutti i pantaloni.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa la traduzione verbale «E» $\Rightarrow$ moltiplica ($4 \cdot 3 = 12$); «OPPURE esclusivo» $\Rightarrow$ somma.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare $n$ e $k$ nelle disposizioni con ripetizione ($k^n$ invece di $n^k$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il numero di esiti lanciando $3$ monete è $3^2 = 9$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in $D'_{n,k} = n^k$ la <strong>base</strong> $n$ è il numero di simboli disponibili per ogni posizione (qui $n = 2$: testa o croce), mentre l'<strong>esponente</strong> $k$ è il numero di posizioni o lanci (qui $k = 3$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> disegna sempre le $k$ caselle (una per lancio) e scrivi dentro ciascuna il numero $n$ di opzioni: $2 \cdot 2 \cdot 2 = 2^3 = 8$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Applicare proprietà lineari inesistenti al fattoriale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> semplificare $\dfrac{6!}{3!} = 2! = 2$ oppure $(3 + 2)! = 3! + 2! = 8$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il fattoriale non si distribuisce su somme, prodotti né quozienti: $6! = 720$, $3! = 6$, quindi $\frac{6!}{3!} = 120 \neq 2$; e $5! = 120 \neq 8$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sviluppa sempre il fattoriale maggiore fermandoti a quello minore: $\dfrac{6!}{3!} = \dfrac{6 \cdot 5 \cdot 4 \cdot 3!}{3!} = 6 \cdot 5 \cdot 4 = 120$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare l'interferenza tra vincoli (es. cifra $0$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> contare i numeri di $3$ cifre distinte pari come $9 \cdot 8 \cdot 5 = 360$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la cifra $0$ è sia vietata in prima posizione sia ammessa nell'ultima; se scegli prima la cifra iniziale tra $9$ opzioni, non sai più se tra le cifre pari finali ne restino $4$ o $5$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> spezza il problema in due casi disgiunti ($c_3 = 0$ oppure $c_3 \in \{2,4,6,8\}$) e somma: $9 \cdot 8 \cdot 1 + 8 \cdot 8 \cdot 4 = 72 + 256 = 328$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Principio della somma:</strong> scelte alternative disgiunte si sommano; se c'è sovrapposizione si applica l'inclusione-esclusione $|A \cup B| = |A| + |B| - |A \cap B|$.</li>
    <li><strong>Principio del prodotto:</strong> scelte successive di cardinalità costante $m_1, \dots, m_k$ si moltiplicano ($m_1 \cdots m_k$), visualizzabili con un diagramma ad albero.</li>
    <li><strong>Fattoriale:</strong> $n! = n(n-1)\cdots 1$ con $0! = 1$ e ricorrenza $n! = n(n-1)!$. Non è mai lineare né semplificabile dentro l'argomento.</li>
    <li><strong>Disposizioni semplici ($k \le n$):</strong> ordine importante, nessuna ripetizione $\Rightarrow D_{n,k} = \dfrac{n!}{(n-k)!}$ ($k$ fattori decrescenti a partire da $n$).</li>
    <li><strong>Disposizioni con ripetizione (qualsiasi $k$):</strong> ordine importante, ripetizione ammessa $\Rightarrow D'_{n,k} = n^k$ (base = scelte per casella, esponente = numero di caselle).</li>
    <li><strong>Metodo delle caselle:</strong> parti sempre dalle posizioni più vincolate e dividi in casi disgiunti quando due vincoli si sovrappongono (come «non inizia con $0$» e «termina con cifra pari»).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un menu fisso propone $4$ primi, $3$ secondi e $5$ contorni. Un cliente può ordinare <strong>un primo e un contorno</strong>, <em>oppure</em> <strong>un secondo e un contorno</strong>. Quanti pasti diversi può comporre?</p>`,
      answer: String.raw`$35$ pasti diversi.`,
      solution: String.raw`
<p>Le due opzioni principali («primo + contorno» oppure «secondo + contorno») sono <strong>mutuamente esclusive</strong>, quindi applichiamo prima il principio del prodotto a ciascuna opzione e poi il principio della somma:</p>
<ol>
  <li>Pasti di tipo «primo e contorno»: $4 \cdot 5 = 20$.</li>
  <li>Pasti di tipo «secondo e contorno»: $3 \cdot 5 = 15$.</li>
  <li>Totale: $20 + 15 = 35$ pasti diversi.</li>
</ol>
<p><em>Verifica rapida:</em> equivale a scegliere $(4+3) = 7$ piatti principali e poi $5$ contorni: $7 \cdot 5 = 35$.</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Calcola senza calcolatrice i seguenti valori:</p><ol><li>$\dfrac{9!}{7! \cdot 2!}$</li><li>$D_{7,3}$</li><li>$D'_{4,3}$</li></ol>`,
      answer: String.raw`1) $36$; 2) $210$; 3) $64$.`,
      solution: String.raw`
<ol>
  <li>$\dfrac{9!}{7! \cdot 2!} = \dfrac{9 \cdot 8 \cdot 7!}{7! \cdot 2} = \dfrac{72}{2} = 36$.</li>
  <li>$D_{7,3} = 7 \cdot 6 \cdot 5 = 210$ (tre fattori decrescenti a partire da $7$).</li>
  <li>$D'_{4,3} = 4^3 = 64$ (base $n = 4$ simboli, esponente $k = 3$ posizioni).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una password è formata da $2$ lettere maiuscole scelte tra le $21$ dell'alfabeto italiano (con ripetizione ammessa), seguite da $3$ cifre decimali <strong>tutte distinte</strong>. Quante password diverse si possono creare?</p>`,
      answer: String.raw`$317\,520$ password.`,
      solution: String.raw`
<p>La password si costruisce in due blocchi successivi indipendenti (principio del prodotto):</p>
<ol>
  <li><strong>Blocco di $2$ lettere con ripetizione:</strong> sono disposizioni con ripetizione di $21$ simboli di classe $2$:
  $$D'_{21,2} = 21^2 = 441.$$</li>
  <li><strong>Blocco di $3$ cifre distinte (lo $0$ iniziale è ammesso in una password!):</strong> sono disposizioni semplici di $10$ cifre di classe $3$:
  $$D_{10,3} = 10 \cdot 9 \cdot 8 = 720.$$</li>
  <li><strong>Totale:</strong> $441 \cdot 720 = 317\,520$. (Verifica: $441 \cdot 700 = 308\,700$ e $441 \cdot 20 = 8820$; somma $= 317\,520$.)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Quante sequenze di $4$ cifre decimali (anche con lo $0$ iniziale) hanno <strong>almeno una cifra ripetuta</strong>?</p>`,
      answer: String.raw`$4960$ sequenze.`,
      solution: String.raw`
<p>Contare direttamente «almeno una cifra ripetuta» richiederebbe di distinguere coppie uguali, terne uguali, due coppie, ecc. È molto più rapido usare la <strong>tecnica del complementare</strong>: $\text{Totale} - \text{Casi senza ripetizioni}$.</p>
<ol>
  <li><strong>Tutte le sequenze di $4$ cifre (con ripetizione):</strong> $D'_{10,4} = 10^4 = 10\,000$.</li>
  <li><strong>Sequenze con tutte le $4$ cifre distinte:</strong> $D_{10,4} = 10 \cdot 9 \cdot 8 \cdot 7 = 5040$.</li>
  <li><strong>Sequenze con almeno una ripetizione:</strong> $10\,000 - 5040 = 4960$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante targhe di un club sportivo formate da $3$ cifre scelte tra $\{1, 2, 3, 4, 5\}$ si possono formare se si vuole che <strong>due cifre adiacenti siano sempre diverse</strong> (ma la prima e la terza possano anche coincidere)?</p>`,
      options: [
        { label: "A", text: "$60$" },
        { label: "B", text: "$75$" },
        { label: "C", text: "$80$" },
        { label: "D", text: "$100$" },
        { label: "E", text: "$125$" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Applichiamo il metodo delle caselle da sinistra verso destra:</p>
<ul>
  <li><strong>1ª cifra:</strong> nessun vincolo, quindi $5$ scelte.</li>
  <li><strong>2ª cifra:</strong> deve essere diversa dalla 1ª, quindi $4$ scelte.</li>
  <li><strong>3ª cifra:</strong> deve essere diversa dalla 2ª, ma <em>può</em> coincidere con la 1ª! Quindi si esclude un solo simbolo e restano ancora $4$ scelte.</li>
</ul>
<p>Per il principio del prodotto il totale è $5 \cdot 4 \cdot 4 = 80$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($60$):</strong> calcola $5 \cdot 4 \cdot 3 = D_{5,3}$, imponendo erroneamente che anche la 3ª cifra sia diversa dalla 1ª.</li>
    <li><strong>D ($100$):</strong> calcola $5 \cdot 5 \cdot 4$ (dimentica il vincolo sulla 2ª cifra).</li>
    <li><strong>E ($125$):</strong> calcola $5^3 = D'_{5,3}$, ignorando del tutto il vincolo di diversità tra adiacenti.</li>
    <li><strong>B ($75$):</strong> tipico errore aritmetico o di conteggio parziale dei casi con prima e terza cifra uguali.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un'aula ha $30$ studenti: $18$ seguono il corso di robotica, $14$ quello di astronomia e $5$ non seguono nessuno dei due corsi. Quanti studenti seguono <strong>esattamente uno</strong> dei due corsi?</p>`,
      options: [
        { label: "A", text: "$7$" },
        { label: "B", text: "$18$" },
        { label: "C", text: "$22$" },
        { label: "D", text: "$25$" },
        { label: "E", text: "$32$" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Siano $R$ (robotica) e $A$ (astronomia). Gli studenti che seguono <em>almeno uno</em> dei due corsi sono $|R \cup A| = 30 - 5 = 25$.</p>
<ol>
  <li>Applichiamo il principio di inclusione-esclusione per trovare quanti li seguono <strong>entrambi</strong>:
  $$|R \cup A| = |R| + |A| - |R \cap A| \implies 25 = 18 + 14 - |R \cap A| \implies |R \cap A| = 32 - 25 = 7.$$</li>
  <li>Gli studenti che seguono <strong>esattamente uno</strong> dei due corsi sono $|R \cup A| - |R \cap A|$:
  $$(18 - 7) + (14 - 7) = 11 + 7 = 18.$$</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($7$):</strong> risponde con l'intersezione $|R \cap A|$ (entrambi i corsi), non «esattamente uno».</li>
    <li><strong>D ($25$):</strong> risponde con l'unione $|R \cup A|$ (almeno uno dei due corsi), includendo i $7$ che li seguono entrambi.</li>
    <li><strong>E ($32$):</strong> somma ingenuamente $18 + 14$ senza togliere la sovrapposizione (supera persino i $30$ studenti della classe!).</li>
    <li><strong>C ($22$):</strong> errore tipico di chi sottrae $5$ da $32$ senza distinguere unione e differenza simmetrica.</li>
  </ul>
</div>
`
    }
  ]
};
