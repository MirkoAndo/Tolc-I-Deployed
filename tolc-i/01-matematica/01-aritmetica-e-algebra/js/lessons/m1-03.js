window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-03"] = {
  id: "m1-03",
  sections: {
    intro: String.raw`
<p><strong>[Integrazione essenziale TOLC-I]</strong> Anche quando l'elenco sintetico degli argomenti passa direttamente alle frazioni, nel TOLC-I compaiono quasi in ogni prova quesiti basati su <strong>divisibilità, numeri primi, resti, MCD e mcm</strong>: problemi su cicli periodici («ogni quanti giorni si incontrano?»), suddivisioni in gruppi uguali senza avanzi, numero di divisori di un intero e semplificazione veloce di frazioni con grandi numeratori.</p>
<p>Inoltre MCD e mcm tra interi sono l'esatto modello concettuale di MCD e mcm tra monomi e polinomi, fondamentali per il Modulo 3 (scomposizioni e frazioni algebriche).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere multipli e divisori di un intero e applicare i principali criteri di divisibilità ($2, 3, 4, 5, 6, 8, 9, 10, 11, 25$).</li>
  <li>Comprendere il Teorema fondamentale dell'aritmetica e scomporre rapidamente qualsiasi intero in fattori primi.</li>
  <li>Calcolare il numero totale di divisori positivi di un intero dalla sua fattorizzazione prima.</li>
  <li>Determinare $\operatorname{MCD}$ e $\operatorname{mcm}$ e riconoscere quando due interi sono coprimi.</li>
  <li>Tradurre problemi verbali di periodicità e ripartizione ottima in calcoli di $\operatorname{mcm}$ o $\operatorname{MCD}$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede la padronanza di moltiplicazione, divisione euclidea con resto e proprietà delle operazioni (Lezione 1.2).</p>
`,
    theory: String.raw`
<h3>1. Divisibilità, numeri primi e Teorema fondamentale dell'aritmetica</h3>
<p>Dati due naturali $a, b \in \mathbb{N}$ con $b \neq 0$, diciamo che <strong>$b$ divide $a$</strong> (oppure che $a$ è <em>multiplo</em> di $b$, scritto $b \mid a$) se esiste $k \in \mathbb{N}$ tale che $a = b \cdot k$, ossia se la divisione euclidea $a : b$ dà resto $r = 0$.</p>
<p>Un numero naturale maggiore di $1$ si dice <strong>primo</strong> se ammette come divisori positivi soltanto $1$ e se stesso: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, \dots$. Si noti che <strong>$1$ non è primo</strong> (altrimenti verrebbe meno l'unicità della scomposizione: $6 = 2\cdot 3 = 1\cdot 2\cdot 3 = 1^2\cdot 2\cdot 3\dots$) e <strong>$2$ è l'unico numero primo pari</strong>.</p>
<p>Il <strong>Teorema fondamentale dell'aritmetica</strong> garantisce che ogni intero $n \ge 2$ si scrive in modo <em>unico</em> (a meno dell'ordine dei fattori) come prodotto di potenze di numeri primi: i numeri primi sono dunque i «mattoni atomici» della moltiplicazione.</p>

<h3>2. Come verificare rapidamente se un numero è primo</h3>
<p>Per stabilire se $n$ è primo non serve provare a dividerlo per tutti gli interi minori di $n$: basta testare i soli <strong>numeri primi $p \le \sqrt{n}$</strong>. Infatti, se $n = a \cdot b$ fosse composto con $a \le b$, allora non potrebbero essere entrambi maggiori di $\sqrt{n}$ (altrimenti il loro prodotto supererebbe $n$). Ad esempio, per verificare se $97$ è primo, poiché $\sqrt{97} \lt 10$, basta controllare i primi $2, 3, 5, 7$: nessuno lo divide, quindi $97$ è primo.</p>

<h3>3. MCD e mcm: due idee complementari</h3>
<ul>
  <li>Il <strong>Massimo Comune Divisore</strong> ($\operatorname{MCD}$) è il più grande divisore comune a due o più interi: si ottiene moltiplicando i soli fattori primi <strong>comuni</strong>, presi ciascuno con il <strong>minimo</strong> esponente.</li>
  <li>Il <strong>minimo comune multiplo</strong> ($\operatorname{mcm}$) è il più piccolo multiplo positivo comune: si ottiene moltiplicando tutti i fattori primi <strong>comuni e non comuni</strong>, presi ciascuno con il <strong>massimo</strong> esponente.</li>
</ul>
<p>Nei problemi del TOLC-I è facile riconoscere quale dei due serve: quando si vuole <strong>suddividere/tagliare</strong> quantità in parti uguali il più grandi possibile (piastrelle, sacchetti, squadre) serve il $\operatorname{MCD}$; quando si vuole trovare il prossimo <strong>incontro/sincronizzazione</strong> di eventi periodici (autobus, campane, semafori) serve il $\operatorname{mcm}$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Divisibilità, numeri primi e coprimi</div>
  <ul>
    <li>$b \mid a$ ($b \neq 0$) significa $\exists k \in \mathbb{Z}$ tale che $a = b \cdot k$.</li>
    <li>$p \in \mathbb{N}$ è <strong>primo</strong> se $p \ge 2$ e i suoi unici divisori positivi sono $1$ e $p$. Un naturale $n \ge 2$ non primo si dice <strong>composto</strong>.</li>
    <li>Due interi positivi $a$ e $b$ sono <strong>coprimi</strong> (o <em>primi tra loro</em>) se $\operatorname{MCD}(a, b) = 1$ (non è necessario che $a$ e $b$ siano singolarmente primi: ad esempio $8$ e $9$ sono coprimi!).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Teorema fondamentale dell'aritmetica</div>
  <p>Ogni numero naturale $n \ge 2$ può essere scritto in modo unico (a meno dell'ordine dei fattori) nella forma:</p>
  $$n = p_1^{\alpha_1} \cdot p_2^{\alpha_2} \cdots p_k^{\alpha_k}$$
  <p>dove $p_1 \lt p_2 \lt \dots \lt p_k$ sono numeri primi distinti e $\alpha_1, \dots, \alpha_k \in \mathbb{N}\setminus\{0\}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — $\operatorname{MCD}$ e $\operatorname{mcm}$</div>
  <p>Dati $a, b \in \mathbb{N}\setminus\{0\}$:</p>
  <ul>
    <li>$\operatorname{MCD}(a, b)$ è il massimo intero positivo $d$ tale che $d \mid a$ e $d \mid b$.</li>
    <li>$\operatorname{mcm}(a, b)$ è il minimo intero positivo $m$ tale che $a \mid m$ e $b \mid m$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Relazione fondamentale e numero di divisori</div>
  <ul>
    <li><strong>Per esattamente DUE interi positivi $a, b$:</strong>
    $$\operatorname{MCD}(a, b) \cdot \operatorname{mcm}(a, b) = a \cdot b.$$
    <em>Attenzione al limite di validità:</em> questa formula <strong>non vale in generale per tre o più numeri!</strong> (Esempio: per $2, 4, 6$ si ha $\operatorname{MCD} = 2$, $\operatorname{mcm} = 12$, prodotto $24 \neq 2\cdot 4\cdot 6 = 48$.)</li>
    <li><strong>Numero totale dei divisori positivi di $n = p_1^{\alpha_1} \cdot p_2^{\alpha_2} \cdots p_k^{\alpha_k}$:</strong>
    $$d(n) = (\alpha_1 + 1)(\alpha_2 + 1)\cdots(\alpha_k + 1).$$</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Criterio di primalità e algoritmo di Euclide</div>
  <ul>
    <li>$n \ge 2$ è primo $\iff$ nessun primo $p \le \sqrt{n}$ divide $n$.</li>
    <li><strong>Algoritmo di Euclide (utile per numeri grandi):</strong> se $a = bq + r$, allora $\operatorname{MCD}(a, b) = \operatorname{MCD}(b, r)$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Divisibile per</th>
        <th>Criterio rapido</th>
        <th>Esempio</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>2</strong></td><td>L'ultima cifra è pari ($0, 2, 4, 6, 8$).</td><td>$1358 \to$ sì</td></tr>
      <tr><td><strong>3</strong></td><td>La somma delle cifre è multipla di $3$.</td><td>$2751 \to 2+7+5+1=15 \to$ sì</td></tr>
      <tr><td><strong>4</strong></td><td>Le ultime due cifre formano un multiplo di $4$ (o $00$).</td><td>$1928 \to 28 \to$ sì</td></tr>
      <tr><td><strong>5</strong></td><td>L'ultima cifra è $0$ oppure $5$.</td><td>$4075 \to$ sì</td></tr>
      <tr><td><strong>6</strong></td><td>Divisibile contemporaneamente per $2$ <strong>e</strong> per $3$.</td><td>$534 \to$ pari e $5+3+4=12 \to$ sì</td></tr>
      <tr><td><strong>8</strong></td><td>Le ultime tre cifre formano un multiplo di $8$.</td><td>$7120 \to 120 = 8\cdot 15 \to$ sì</td></tr>
      <tr><td><strong>9</strong></td><td>La somma delle cifre è multipla di $9$.</td><td>$4824 \to 4+8+2+4=18 \to$ sì</td></tr>
      <tr><td><strong>10</strong></td><td>L'ultima cifra è $0$.</td><td>$920 \to$ sì</td></tr>
      <tr><td><strong>11</strong></td><td>La differenza tra (somma cifre in posto dispari) e (somma cifre in posto pari) è $0$ o multiplo di $11$.</td><td>$2915 \to (2+1)-(9+5) = -11 \to$ sì</td></tr>
      <tr><td><strong>25</strong></td><td>Le ultime due cifre sono $00, 25, 50, 75$.</td><td>$1375 \to$ sì</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula del numero di divisori $d(n) = (\alpha_1+1)\cdots(\alpha_k+1)$</div>
  <p>Sia $n = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_k^{\alpha_k}$. Un intero positivo $t$ divide $n$ se e solo se nella sua scomposizione compaiono solo i primi $p_1, \dots, p_k$ con esponenti $\beta_i$ tali che:</p>
  $$0 \le \beta_1 \le \alpha_1, \quad 0 \le \beta_2 \le \alpha_2, \quad \dots, \quad 0 \le \beta_k \le \alpha_k.$$
  <p>Per ciascun primo $p_i$ possiamo quindi scegliere l'esponente $\beta_i$ in esattamente $\alpha_i + 1$ modi distinti (da $0$ fino ad $\alpha_i$ inclusi). Poiché le scelte sono indipendenti tra loro, il numero totale di divisori distinti è il prodotto $(\alpha_1+1)(\alpha_2+1)\cdots(\alpha_k+1)$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché $\operatorname{MCD}(a,b) \cdot \operatorname{mcm}(a,b) = a \cdot b$</div>
  <p>Scriviamo $a = \prod p_i^{\alpha_i}$ e $b = \prod p_i^{\beta_i}$ includendo tutti i primi che compaiono in almeno uno dei due (eventualmente con esponente $0$). Per ogni singolo primo $p_i$, l'esponente in $\operatorname{MCD}(a,b)$ è $\min(\alpha_i, \beta_i)$ e l'esponente in $\operatorname{mcm}(a,b)$ è $\max(\alpha_i, \beta_i)$.</p>
  <p>Ma per qualsiasi coppia di numeri reali vale l'identità elementare:</p>
  $$\min(\alpha_i, \beta_i) + \max(\alpha_i, \beta_i) = \alpha_i + \beta_i.$$
  <p>Sommando gli esponenti nel prodotto $\operatorname{MCD}(a,b)\cdot\operatorname{mcm}(a,b)$, ogni primo $p_i$ compare quindi con esponente $\alpha_i + \beta_i$, esattamente lo stesso che possiede in $a \cdot b$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Scomposizione, MCD, mcm e numero di divisori</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dati $a = 84$ e $b = 90$, calcola $\operatorname{MCD}(a,b)$, $\operatorname{mcm}(a,b)$ e il numero di divisori positivi di $a$.</p>
    <ol class="step-list">
      <li>Scomponiamo in fattori primi: $84 = 4 \cdot 21 = 2^2 \cdot 3^1 \cdot 7^1$; $90 = 9 \cdot 10 = 2^1 \cdot 3^2 \cdot 5^1$.</li>
      <li>$\operatorname{MCD}(84, 90)$: fattori comuni con minimo esponente $\Rightarrow 2^1 \cdot 3^1 = 6$.</li>
      <li>$\operatorname{mcm}(84, 90)$: tutti i fattori (comuni e non) con massimo esponente $\Rightarrow 2^2 \cdot 3^2 \cdot 5^1 \cdot 7^1 = 4 \cdot 9 \cdot 35 = 1260$.</li>
      <li>Verifica rapida: $6 \cdot 1260 = 7560$ e $84 \cdot 90 = 7560$. Corretto!</li>
      <li>Numero di divisori positivi di $84 = 2^2 \cdot 3^1 \cdot 7^1$: $(2+1)(1+1)(1+1) = 3 \cdot 2 \cdot 2 = 12$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Problema di sincronizzazione (applicazione del mcm)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Tre navette partono insieme dal capolinea alle $08:00$. La linea A effettua un giro completo in $18$ minuti, la linea B in $24$ minuti e la linea C in $30$ minuti. A che ora si ritroveranno nuovamente tutte e tre al capolinea?</p>
    <ol class="step-list">
      <li>Il tempo cercato deve essere un multiplo comune di $18$, $24$ e $30$, e il più piccolo positivo: quindi serve $\operatorname{mcm}(18, 24, 30)$.</li>
      <li>Fattorizziamo: $18 = 2 \cdot 3^2$, $24 = 2^3 \cdot 3$, $30 = 2 \cdot 3 \cdot 5$.</li>
      <li>$\operatorname{mcm}(18, 24, 30) = 2^3 \cdot 3^2 \cdot 5 = 8 \cdot 9 \cdot 5 = 360$ minuti.</li>
      <li>Convertiamo in ore: $360 : 60 = 6$ ore.</li>
      <li>Risposta: si ritroveranno insieme alle $08:00 + 6\text{ h} = 14:00$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Criteri di divisibilità con cifra incognita</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina tutte le coppie di cifre $(x, y)$ affinché il numero a cinque cifre $N = 4x72y$ sia divisibile per $36$.</p>
    <ol class="step-list">
      <li>Poiché $36 = 4 \cdot 9$ e $\operatorname{MCD}(4, 9) = 1$, $N$ è divisibile per $36$ se e solo se è divisibile contemporaneamente per $4$ e per $9$.</li>
      <li><strong>Divisibilità per $4$:</strong> le ultime due cifre $2y$ devono formare un multiplo di $4$. I soli valori possibili sono $y = 0$ ($20$), $y = 4$ ($24$) e $y = 8$ ($28$).</li>
      <li><strong>Divisibilità per $9$:</strong> la somma delle cifre $4 + x + 7 + 2 + y = 13 + x + y$ deve essere multipla di $9$.</li>
      <li>Esaminiamo i tre casi per $y$ (ricordando $0 \le x \le 9$):
        <ul>
          <li>$y = 0 \Rightarrow 13 + x$ multiplo di $9 \Rightarrow 13 + x = 18 \Rightarrow x = 5$.</li>
          <li>$y = 4 \Rightarrow 17 + x$ multiplo di $9 \Rightarrow 17 + x = 18$ oppure $27 \Rightarrow x = 1$ (per $27$ servirebbe $x = 10$, non è una cifra).</li>
          <li>$y = 8 \Rightarrow 21 + x$ multiplo di $9 \Rightarrow 21 + x = 27 \Rightarrow x = 6$.</li>
        </ul>
      </li>
      <li>Le coppie valide sono esattamente tre: $(5, 0)$, $(1, 4)$ e $(6, 8)$ (numeri $45720, 41724, 46728$).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 220" width="700" height="220" role="img" aria-label="Diagramma di Venn dei fattori primi di 84 e 90 per visualizzare MCD e mcm">
    <text x="350" y="26" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#e6edf3" text-anchor="middle">Lettura visiva di MCD e mcm: fattori primi di 84 e 90</text>

    <!-- Circle 84 -->
    <circle cx="265" cy="118" r="78" fill="rgba(88, 166, 255, 0.12)" fill-opacity="0.75" stroke="#58a6ff" stroke-width="2.5"></circle>
    <!-- Circle 90 -->
    <circle cx="435" cy="118" r="78" fill="rgba(57, 197, 207, 0.11)" fill-opacity="0.75" stroke="#39c5cf" stroke-width="2.5"></circle>

    <!-- Headers -->
    <text x="200" y="64" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#58a6ff" text-anchor="middle">84 = 2·2·3·7</text>
    <text x="500" y="64" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#39c5cf" text-anchor="middle">90 = 2·3·3·5</text>

    <!-- Only 84 -->
    <text x="228" y="114" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#58a6ff" text-anchor="middle">2,  7</text>
    <text x="228" y="136" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">solo in 84</text>

    <!-- Intersection -->
    <text x="350" y="114" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#e3b341" text-anchor="middle">2,  3</text>
    <text x="350" y="136" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">MCD = 2·3 = 6</text>

    <!-- Only 90 -->
    <text x="472" y="114" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#39c5cf" text-anchor="middle">3,  5</text>
    <text x="472" y="136" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">solo in 90</text>

    <!-- Bottom mcm -->
    <rect x="175" y="182" width="350" height="28" rx="6" fill="rgba(227, 179, 65, 0.20)" stroke="#e3b341" stroke-width="1.5"></rect>
    <text x="350" y="201" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">Unione (mcm) = (2·7) · (2·3) · (3·5) = 1260</text>
  </svg>
  <div class="visual-caption">Figura 1 — L'intersezione dei multinsiemi dei fattori primi dà il $\operatorname{MCD}$; la loro unione (tutti i fattori presenti nel diagramma moltiplicati una sola volta ciascuno) dà il $\operatorname{mcm}$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Considerare $1$ come numero primo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «I primi cinque numeri primi sono $1, 2, 3, 5, 7$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un numero primo deve avere esattamente <em>due</em> divisori positivi distinti; $1$ ne ha uno solo. Includerlo distruggerebbe l'unicità della scomposizione.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> i primi cinque numeri primi sono $2, 3, 5, 7, 11$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Usare il criterio del prodotto con fattori non coprimi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un numero divisibile per $4$ e per $6$ è divisibile per $4 \cdot 6 = 24$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $4$ e $6$ non sono coprimi ($\operatorname{MCD}(4,6) = 2$). Ad esempio $12$ è divisibile per $4$ e per $6$, ma non per $24$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> un numero divisibile sia per $a$ sia per $b$ è certamente divisibile per $\operatorname{mcm}(a,b)$ (qui $\operatorname{mcm}(4,6)=12$), che coincide con $a\cdot b$ solo se $\operatorname{MCD}(a,b) = 1$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere $\operatorname{MCD}$ e $\operatorname{mcm}$ nei problemi verbali</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> usare il $\operatorname{MCD}$ per scoprire quando ripartono insieme due treni, o il $\operatorname{mcm}$ per tagliare due nastri nella misura massima possibile.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il $\operatorname{MCD}$ è sempre $\le$ del più piccolo numero dato (serve a <em>dividere</em>); il $\operatorname{mcm}$ è sempre $\ge$ del più grande (serve a <em>estendere/moltiplicare</em>).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> chiediti prima se la risposta cercata deve essere più piccola dei dati (divisore $\to \operatorname{MCD}$) o più grande dei dati (multiplo $\to \operatorname{mcm}$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Applicare $\operatorname{MCD}\cdot\operatorname{mcm} = a\cdot b\cdot c$ a tre numeri</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dati $a, b, c$, calcolare $\operatorname{mcm}(a,b,c) = \dfrac{abc}{\operatorname{MCD}(a,b,c)}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> fattori primi condivisi solo da due dei tre numeri verrebbero contati erroneamente più volte.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per tre o più numeri usa sempre la scomposizione in fattori primi.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Il numero $1$ non è primo; il numero $2$ è l'unico primo pari; per verificare se $n$ è primo basta provare i primi $p \le \sqrt{n}$.</li>
    <li>Ogni intero $n \ge 2$ si scompone in modo unico come $p_1^{\alpha_1}\cdots p_k^{\alpha_k}$, e possiede $(\alpha_1+1)\cdots(\alpha_k+1)$ divisori positivi.</li>
    <li>$\operatorname{MCD}$ = fattori primi <em>comuni</em> con <em>minimo</em> esponente; $\operatorname{mcm}$ = fattori <em>comuni e non</em> con <em>massimo</em> esponente.</li>
    <li>Per due interi positivi vale $\operatorname{MCD}(a,b)\cdot\operatorname{mcm}(a,b) = a\cdot b$ (falsa in generale per tre o più numeri).</li>
    <li>Un numero divisibile per $a$ e per $b$ è divisibile per $a\cdot b$ solo se $a$ e $b$ sono <strong>coprimi</strong> ($\operatorname{MCD}(a,b)=1$).</li>
    <li>Memorizza i criteri per $2, 3, 4, 5, 6, 8, 9, 10, 11, 25$: nel TOLC-I fanno risparmiare minuti preziosi.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Scomponi in fattori primi i numeri $120$, $150$ e $180$, quindi calcola $\operatorname{MCD}(120, 150, 180)$ e $\operatorname{mcm}(120, 150, 180)$.</p>`,
      answer: String.raw`$\operatorname{MCD} = 30$; $\operatorname{mcm} = 1800$.`,
      solution: String.raw`
<ol>
  <li>Scomposizioni:
    <ul>
      <li>$120 = 8 \cdot 15 = 2^3 \cdot 3^1 \cdot 5^1$</li>
      <li>$150 = 6 \cdot 25 = 2^1 \cdot 3^1 \cdot 5^2$</li>
      <li>$180 = 4 \cdot 45 = 2^2 \cdot 3^2 \cdot 5^1$</li>
    </ul>
  </li>
  <li>$\operatorname{MCD}$ (fattori comuni con esponente minimo): $2^1 \cdot 3^1 \cdot 5^1 = 30$.</li>
  <li>$\operatorname{mcm}$ (tutti i fattori con esponente massimo): $2^3 \cdot 3^2 \cdot 5^2 = 8 \cdot 9 \cdot 25 = 1800$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina quanti divisori positivi possiede il numero $360$ ed elenca tutti i numeri primi compresi tra $40$ e $60$.</p>`,
      answer: String.raw`$d(360) = 24$; primi tra $40$ e $60$: $41, 43, 47, 53, 59$.`,
      solution: String.raw`
<ol>
  <li>Fattorizziamo $360 = 36 \cdot 10 = (2^2 \cdot 3^2)(2 \cdot 5) = 2^3 \cdot 3^2 \cdot 5^1$.</li>
  <li>Applichiamo la formula dei divisori: $d(360) = (3+1)(2+1)(1+1) = 4 \cdot 3 \cdot 2 = 24$.</li>
  <li>Tra $40$ e $60$, escludiamo i pari e i multipli di $5$; restano $41, 43, 47, 49, 51, 53, 57, 59$. Poiché $\sqrt{60} \lt 8$, basta scartare i multipli di $3$ ($51=3\cdot 17$, $57=3\cdot 19$) e di $7$ ($49=7^2$). Restano i cinque primi: $41, 43, 47, 53, 59$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un fiorista dispone di $108$ rose rosse, $144$ rose bianche e $180$ tulipani. Vuole preparare il maggior numero possibile di mazzi tutti identici tra loro, utilizzando tutti i fiori senza avanzi. Quanti mazzi può preparare e come sarà composto ciascun mazzo?</p>`,
      answer: String.raw`$36$ mazzi, ciascuno formato da $3$ rose rosse, $4$ rose bianche e $5$ tulipani.`,
      solution: String.raw`
<ol>
  <li>Il numero di mazzi $M$ deve dividere esattamente $108$, $144$ e $180$, ed essere il massimo possibile: quindi $M = \operatorname{MCD}(108, 144, 180)$.</li>
  <li>Fattorizziamo: $108 = 2^2 \cdot 3^3$, $144 = 2^4 \cdot 3^2$, $180 = 2^2 \cdot 3^2 \cdot 5$.</li>
  <li>$\operatorname{MCD} = 2^2 \cdot 3^2 = 4 \cdot 9 = 36$ mazzi.</li>
  <li>Composizione di ogni mazzo: $108:36 = 3$ rose rosse, $144:36 = 4$ rose bianche, $180:36 = 5$ tulipani.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due numeri naturali positivi $a$ e $b$ soddisfano $\operatorname{MCD}(a, b) = 12$ e $\operatorname{mcm}(a, b) = 180$. Se $a = 36$, determina $b$.</p>`,
      answer: String.raw`$b = 60$`,
      solution: String.raw`
<ol>
  <li>Poiché sono esattamente <strong>due</strong> interi positivi, vale la formula $\operatorname{MCD}(a, b) \cdot \operatorname{mcm}(a, b) = a \cdot b$.</li>
  <li>Sostituiamo i valori noti: $12 \cdot 180 = 36 \cdot b$.</li>
  <li>Isoliamo $b$: $b = \dfrac{12 \cdot 180}{36} = \dfrac{180}{3} = 60$.</li>
  <li>Verifica: $36 = 2^2\cdot 3^2$, $60 = 2^2\cdot 3\cdot 5$ $\Rightarrow$ $\operatorname{MCD} = 2^2\cdot 3 = 12$ e $\operatorname{mcm} = 2^2\cdot 3^2\cdot 5 = 180$. Corretto!</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il più piccolo intero positivo $n$ tale che il prodotto $252 \cdot n$ sia un <strong>quadrato perfetto</strong>?</p>`,
      options: [
        { label: "A", text: "2" },
        { label: "B", text: "3" },
        { label: "C", text: "6" },
        { label: "D", text: "7" },
        { label: "E", text: "14" }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Un numero naturale è un quadrato perfetto se e solo se nella sua scomposizione in fattori primi <strong>tutti gli esponenti sono pari</strong>.</p>
<p>Scomponiamo $252$: $252 = 4 \cdot 63 = 2^2 \cdot 3^2 \cdot 7^1$. Gli esponenti di $2$ e $3$ sono già pari ($2$), mentre $7$ compare con esponente $1$ (dispari). Per rendere pari anche l'esponente di $7$ col più piccolo fattore possibile basta moltiplicare per $n = 7$, ottenendo $252 \cdot 7 = 2^2 \cdot 3^2 \cdot 7^2 = (2\cdot 3\cdot 7)^2 = 42^2 = 1764$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (2), B (3), C (6):</strong> lasciano l'esponente di $7$ uguale a $1$ e rendono dispari quelli di $2$ o $3$.</li>
    <li><strong>E (14):</strong> è $2\cdot 7$, che rende dispari l'esponente di $2$ ($2^3 \cdot 3^2 \cdot 7^2$, non è un quadrato).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Se $k$ è un numero intero dispari, quale delle seguenti espressioni è <strong>sicuramente divisibile per $8$</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$k^2 + 1$` },
        { label: "B", text: String.raw`$k^2 - 1$` },
        { label: "C", text: String.raw`$2k + 6$` },
        { label: "D", text: String.raw`$k^2 + 3$` },
        { label: "E", text: String.raw`$4k$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Scriviamo il generico intero dispari come $k = 2m + 1$ ($m \in \mathbb{Z}$). Calcoliamo $k^2 - 1$:</p>
$$k^2 - 1 = (2m + 1)^2 - 1 = 4m^2 + 4m + 1 - 1 = 4m(m + 1).$$
<p>Ora osserviamo che $m$ e $m + 1$ sono <strong>due interi consecutivi</strong>, quindi esattamente uno dei due è pari, ossia $m(m+1)$ è sempre multiplo di $2$. Moltiplicato per $4$, il prodotto $4m(m+1)$ è sempre <strong>divisibile per $8$</strong>!</p>
<p><em>Trucco rapido TOLC-I:</em> testando $k = 3$ si ha A $= 10$, B $= 8$, C $= 12$, D $= 12$, E $= 12$: solo B è divisibile per $8$!</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($k^2+1$):</strong> per $k=1$ vale $2$, non divisibile per $8$.</li>
    <li><strong>C ($2k+6 = 2(k+3)$):</strong> per $k=3$ vale $12$, divisibile per $4$ ma non per $8$.</li>
    <li><strong>D ($k^2+3$):</strong> per $k=3$ vale $12$, non divisibile per $8$.</li>
    <li><strong>E ($4k$):</strong> poiché $k$ è dispari, $4k$ è multiplo di $4$ ma mai di $8$.</li>
  </ul>
</div>
`
    }
  ]
};
