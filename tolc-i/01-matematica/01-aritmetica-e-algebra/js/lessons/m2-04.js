window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-04"] = {
  id: "m2-04",
  sections: {
    intro: String.raw`
<p>Il <strong>logaritmo</strong> è tra gli argomenti più presenti nella sezione Matematica del TOLC-I — e al tempo stesso uno di quelli che permettono di guadagnare punti rapidi se si conosce bene la definizione e non si cade nelle trappole algebriche. In sostanza, un logaritmo non è niente di misterioso: è <strong>l'esponente</strong> a cui bisogna elevare una base per ottenere un certo numero.</p>
<p>Questa lezione costruisce il logaritmo come operazione inversa dell'esponenziale, fissa le imprescindibili condizioni di esistenza, dimostra tutte le proprietà algebriche (prodotto, quoziente, potenza, cambio di base) e spiega il comportamento di $\log_a x$ al variare della base.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Tradurre istantaneamente tra forma logaritmica $\log_a b = c$ e forma esponenziale $a^c = b$.</li>
  <li>Imporre sempre le tre condizioni di esistenza: base $a \gt 0$, base $a \neq 1$, argomento $b \gt 0$.</li>
  <li>Riconoscere e usare correttamente i logaritmi decimali ($\log_{10}$) e naturali ($\ln = \log_e$).</li>
  <li>Dimostrare e applicare le proprietà del prodotto, del quoziente, della potenza e la formula del cambio di base.</li>
  <li>Distinguere la monotonia crescente ($a \gt 1$) da quella decrescente ($0 \lt a \lt 1$) e ricordare i segni di $\log_a b$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede la funzione esponenziale, le condizioni sulla base e la monotonia (Lezione 2.3).</p>
`,
    theory: String.raw`
<h3>1. Il logaritmo come esponente mancante</h3>
<p>Dati una base $a \gt 0$ ($a \neq 1$) e un numero positivo $b \gt 0$, la funzione esponenziale $a^x$ è strettamente monotona e assume tutti i valori di $(0, +\infty)$. Pertanto esiste ed è <strong>unico</strong> il numero reale $c$ tale che $a^c = b$. A questo numero unico diamo il nome di <strong>logaritmo in base $a$ di $b$</strong>, e scriviamo $c = \log_a b$.</p>
<p>Leggi sempre $\log_a b$ come una domanda: <em>«a che esponente devo elevare $a$ per ottenere $b$?»</em></p>
<ul>
  <li>$\log_2 8 = 3$ perché $2^3 = 8$.</li>
  <li>$\log_3 \frac{1}{9} = -2$ perché $3^{-2} = \frac{1}{9}$.</li>
  <li>$\log_{10} 1 = 0$ perché $10^0 = 1$.</li>
</ul>

<h3>2. Perché l'argomento $b$ deve essere strettamente positivo</h3>
<p>Poiché $a^c$ è sempre <strong>strettamente positivo</strong> per qualunque esponente reale $c$, non esiste alcun esponente che trasformi una base positiva $a$ in $0$ oppure in un numero negativo. Perciò $\log_2 0$ e $\log_2(-5)$ <strong>non esistono in $\mathbb{R}$</strong>! Ricordare invece che il <em>risultato</em> del logaritmo può benissimo essere negativo (o nullo): è l'argomento a dover essere $\gt 0$, non il valore del logaritmo!</p>

<h3>3. La forza delle proprietà: «abbassare» le operazioni</h3>
<p>I logaritmi trasformano le operazioni moltiplicative in addizioni/sottrazioni e le potenze in semplici moltiplicazioni:</p>
<ul>
  <li>Il logaritmo di un <strong>prodotto</strong> diventa una <strong>somma</strong> di logaritmi.</li>
  <li>Il logaritmo di un <strong>quoziente</strong> diventa una <strong>differenza</strong> di logaritmi.</li>
  <li>Il logaritmo di una <strong>potenza</strong> porta l'esponente <strong>davanti</strong> al logaritmo come fattore.</li>
</ul>
<p><em>Attenzione:</em> non esiste <strong>alcuna</strong> formula per semplificare $\log_a(x + y)$ o $\log_a(x - y)$!</p>

<h3>4. Monotonia e segno del logaritmo</h3>
<p>Come l'esponenziale, anche $\log_a x$ cambia comportamento allo spartiacque $a = 1$:</p>
<ul>
  <li>Per $a \gt 1$: $\log_a x$ è <strong>strettamente crescente</strong>; è positivo per $x \gt 1$, nullo per $x = 1$, negativo per $0 \lt x \lt 1$.</li>
  <li>Per $0 \lt a \lt 1$: $\log_a x$ è <strong>strettamente decrescente</strong>; è positivo per $0 \lt x \lt 1$, nullo per $x = 1$, negativo per $x \gt 1$.</li>
</ul>
<p>Regola d'oro per il segno: $\log_a b \gt 0$ se e solo se $a$ e $b$ stanno dalla <strong>stessa parte rispetto a $1$</strong> (entrambi $\gt 1$ oppure entrambi in $(0, 1)$).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Logaritmo e condizioni di esistenza</div>
  <p>Dati $a, b \in \mathbb{R}$ con <strong>$a \gt 0,\; a \neq 1,\; b \gt 0$</strong>, si definisce <strong>logaritmo in base $a$ di $b$</strong> l'unico numero reale $c$ tale che:</p>
  $$\log_a b = c \iff a^c = b.$$
  <p>Il numero $a$ è la <em>base</em>; il numero $b$ è l'<em>argomento</em>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Logaritmo decimale e logaritmo naturale</div>
  <ul>
    <li><strong>Logaritmo decimale (base $10$):</strong> si indica con $\log_{10} x$, oppure semplicemente $\log x$ o $\operatorname{Log} x$.</li>
    <li><strong>Logaritmo naturale (base $e \approx 2{,}71828$):</strong> si indica con $\ln x$ (o talvolta $\log x$ nei testi universitari: verifica sempre la notazione del quesito!).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Identità fondamentali di inversione</div>
  <p>Per ogni $a \gt 0,\; a \neq 1$:</p>
  <ul>
    <li>$\log_a 1 = 0$ $\quad$ e $\quad$ $\log_a a = 1$.</li>
    <li>$\log_a(a^x) = x$ $\quad$ per ogni $x \in \mathbb{R}$.</li>
    <li>$a^{\log_a b} = b$ $\quad$ per ogni $b \gt 0$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Proprietà algebriche dei logaritmi</div>
  <p><em>Condizioni di validità:</em> base $a \gt 0,\; a \neq 1$; argomenti $x \gt 0,\; y \gt 0$; esponente $k \in \mathbb{R}$.</p>
  <ol>
    <li><strong>Prodotto:</strong> $\quad \log_a(x \cdot y) = \log_a x + \log_a y$.</li>
    <li><strong>Quoziente:</strong> $\quad \log_a\!\left(\dfrac{x}{y}\right) = \log_a x - \log_a y$.</li>
    <li><strong>Reciproco:</strong> $\quad \log_a\!\left(\dfrac{1}{x}\right) = -\log_a x$.</li>
    <li><strong>Potenza dell'argomento:</strong> $\quad \log_a(x^k) = k \cdot \log_a x$.<br>
    <em>Attenzione ai segni con $k$ pari!</em> Per $x \in \mathbb{R}\setminus\{0\}$: $\log_a(x^2) = 2\log_a |x|$.</li>
    <li><strong>Potenza della base ($m \neq 0$):</strong> $\quad \log_{a^m}(x) = \dfrac{1}{m} \log_a x$. In particolare $\log_{1/a}(x) = -\log_a x$.</li>
  </ol>
</div>

<div class="formula-box">
  <div class="formula-box-title">Formula del cambio di base ($a, b, c \gt 0,\; a \neq 1,\; c \neq 1$)</div>
  $$\log_a b = \frac{\log_c b}{\log_c a}.$$
  <p><strong>Conseguenze utilissime nel TOLC-I:</strong></p>
  <ul>
    <li><strong>Inversione base–argomento</strong> (per $b \neq 1$): $\quad \log_a b = \dfrac{1}{\log_b a}$.</li>
    <li><strong>Prodotto a catena:</strong> $\quad \log_a b \cdot \log_b c = \log_a c$ (per $a,b \neq 1,\; c \gt 0$).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Base $a$</th>
        <th>$0 \lt x \lt 1$</th>
        <th>$x = 1$</th>
        <th>$x \gt 1$</th>
        <th>Disuguaglianza $\log_a x \lt \log_a y$ ($x, y \gt 0$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>$a \gt 1$</strong> (crescente)</td>
        <td>$\log_a x \lt 0$</td>
        <td>$0$</td>
        <td>$\log_a x \gt 0$</td>
        <td>$x \lt y$ (conserva il verso)</td>
      </tr>
      <tr>
        <td><strong>$0 \lt a \lt 1$</strong> (decrescente)</td>
        <td>$\log_a x \gt 0$</td>
        <td>$0$</td>
        <td>$\log_a x \lt 0$</td>
        <td>$x \gt y$ (inverte il verso)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Logaritmo del prodotto e della potenza</div>
  <p>Siano $a \gt 0, a \neq 1$ e $x, y \gt 0$. Poniamo $p = \log_a x$ e $q = \log_a y$. Per definizione abbiamo $a^p = x$ e $a^q = y$.</p>
  <ul>
    <li><strong>Prodotto:</strong> moltiplicando membro a membro otteniamo $x \cdot y = a^p \cdot a^q = a^{p+q}$. Passando alla forma logaritmica segue:
    $$\log_a(x \cdot y) = p + q = \log_a x + \log_a y.$$</li>
    <li><strong>Potenza:</strong> elevando $x = a^p$ all'esponente reale $k$ otteniamo $x^k = (a^p)^k = a^{k\cdot p}$. Passando alla forma logaritmica segue:
    $$\log_a(x^k) = k \cdot p = k \cdot \log_a x. \quad \square$$</li>
  </ul>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula del cambio di base</div>
  <p>Sia $t = \log_a b$. Per definizione di logaritmo ciò equivale a $a^t = b$. Applichiamo ora il logaritmo in una nuova base $c$ ($c \gt 0, c \neq 1$) a entrambi i membri (lecito perché entrambi sono positivi):</p>
  $$\log_c(a^t) = \log_c b \implies t \cdot \log_c a = \log_c b.$$
  <p>Poiché $a \neq 1$, si ha $\log_c a \neq 0$ e possiamo dividere entrambi i membri per $\log_c a$:</p>
  $$t = \log_a b = \frac{\log_c b}{\log_c a}. \quad \square$$
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Valutazione diretta di logaritmi tramite definizione</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola: (a) $\log_2 32$; (b) $\log_5 \frac{1}{25}$; (c) $\log_{1/3} 27$; (d) $\log_9 3$.</p>
    <ol class="step-list">
      <li>$\log_2 32 = 5$ perché $2^5 = 32$.</li>
      <li>$\log_5 \frac{1}{25} = \log_5(5^{-2}) = -2$.</li>
      <li>Cerchiamo $c$ tale che $(1/3)^c = 27 = 3^3$, ossia $3^{-c} = 3^3 \implies -c = 3 \implies c = -3$.</li>
      <li>Cerchiamo $c$ tale che $9^c = 3$, ossia $3^{2c} = 3^1 \implies 2c = 1 \implies c = \frac{1}{2}$ (infatti $\sqrt{9} = 3$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Semplificazione con proprietà e cambio di base</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il valore esatto di $E = \log_2 3 \cdot \log_3 5 \cdot \log_5 16 + \log_4 8$.</p>
    <ol class="step-list">
      <li>Nel primo termine usiamo il cambio di base portando tutto in base $10$ (o usando la regola a catena):
      $$\log_2 3 \cdot \log_3 5 \cdot \log_5 16 = \frac{\log 3}{\log 2} \cdot \frac{\log 5}{\log 3} \cdot \frac{\log 16}{\log 5} = \frac{\log 16}{\log 2} = \log_2 16 = 4.$$</li>
      <li>Nel secondo termine esprimiamo base e argomento come potenze di $2$:
      $$\log_4 8 = \log_{2^2}(2^3) = \frac{3}{2} \log_2 2 = \frac{3}{2}.$$</li>
      <li>Sommiamo: $E = 4 + \dfrac{3}{2} = \dfrac{11}{2}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Condizione di dominio e manipolazione con modulo</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina per quali valori di $x \in \mathbb{R}$ sono uguali le espressioni $\log_2(x^2)$ e $2\log_2 x$, e per quali esistono entrambe.</p>
    <ol class="step-list">
      <li>$\log_2(x^2)$ esiste quando $x^2 \gt 0$, cioè per ogni $x \neq 0$ (anche per $x$ negativi!).</li>
      <li>$2\log_2 x$ esiste soltanto quando $x \gt 0$.</li>
      <li>Per $x \gt 0$ le due espressioni sono identiche. Per $x \lt 0$, la prima è ben definita mentre la seconda <strong>non esiste</strong>: la vera identità valida per ogni $x \neq 0$ è $\log_2(x^2) = 2\log_2 |x|$!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 280" width="680" height="280" role="img" aria-label="Grafici cartesiani di y = log_2(x) e y = log_{1/2}(x) e simmetria con y = 2^x">
    <!-- Origin at (200, 140); scale x=65px/unit, y=40px/unit -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="265" y1="25" x2="265" y2="255"></line>
      <line x1="330" y1="25" x2="330" y2="255"></line>
      <line x1="395" y1="25" x2="395" y2="255"></line>
      <line x1="460" y1="25" x2="460" y2="255"></line>
      <line x1="525" y1="25" x2="525" y2="255"></line>
      <line x1="590" y1="25" x2="590" y2="255"></line>
      <line x1="150" y1="60" x2="620" y2="60"></line>
      <line x1="150" y1="100" x2="620" y2="100"></line>
      <line x1="150" y1="180" x2="620" y2="180"></line>
      <line x1="150" y1="220" x2="620" y2="220"></line>
    </g>

    <!-- Axes -->
    <line x1="145" y1="140" x2="625" y2="140" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="632,140 621,135 621,145" fill="#c9d1d9"></polygon>
    <text x="640" y="144" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#c9d1d9">x</text>

    <line x1="200" y1="260" x2="200" y2="20" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="200,14 195,25 205,25" fill="#c9d1d9"></polygon>
    <text x="210" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#c9d1d9">y</text>

    <!-- Asymptote note -->
    <rect x="148" y="25" width="52" height="230" fill="rgba(247, 129, 102, 0.20)" opacity="0.35"></rect>
    <text x="174" y="128" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#f78166" text-anchor="middle" transform="rotate(-90 174 128)">x ≤ 0: non esiste</text>

    <!-- y = log_2(x) (blue): (0.25,-2)->(216,220), (0.5,-1)->(232.5,180), (1,0)->(265,140), (2,1)->(330,100), (4,2)->(460,60), (6,2.58)->(590,37) -->
    <path d="M 208 250 C 212 232, 222 200, 232.5 180 C 244 160, 255 148, 265 140 C 285 124, 308 112, 330 100 C 375 82, 415 70, 460 60 C 508 50, 550 42, 595 36" fill="none" stroke="#58a6ff" stroke-width="3"></path>

    <!-- y = log_{1/2}(x) (teal): mirrored vertically across y=140 -->
    <path d="M 208 30 C 212 48, 222 80, 232.5 100 C 244 120, 255 132, 265 140 C 285 156, 308 168, 330 180 C 375 198, 415 210, 460 220 C 508 230, 550 238, 595 244" fill="none" stroke="#39c5cf" stroke-width="3"></path>

    <!-- Key points -->
    <circle cx="265" cy="140" r="5" fill="#e3b341"></circle>
    <circle cx="330" cy="100" r="4" fill="#58a6ff"></circle>
    <circle cx="460" cy="60" r="4" fill="#58a6ff"></circle>
    <circle cx="330" cy="180" r="4" fill="#39c5cf"></circle>
    <circle cx="460" cy="220" r="4" fill="#39c5cf"></circle>

    <!-- Labels -->
    <text x="530" y="34" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff">y = log₂(x)  (a &gt; 1)</text>
    <text x="515" y="254" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#39c5cf">y = log₁/₂(x)  (0 &lt; a &lt; 1)</text>
    <text x="275" y="132" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">(1, 0)</text>

    <!-- Ticks -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="265" y="156">1</text>
      <text x="330" y="156">2</text>
      <text x="395" y="156">3</text>
      <text x="460" y="156">4</text>
      <text x="525" y="156">5</text>
      <text x="590" y="156">6</text>
    </g>
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="end">
      <text x="194" y="64">2</text>
      <text x="194" y="104">1</text>
      <text x="194" y="184">-1</text>
      <text x="194" y="224">-2</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Entrambi i grafici esistono solo per $x \gt 0$ (asintoto verticale $x = 0$) e passano per $(1, 0)$. Cambiare base da $a$ a $1/a$ riflette il grafico rispetto all'asse $x$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Spezzare il logaritmo di una somma o differenza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\log_a(x + y) = \log_a x + \log_a y$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è il <em>prodotto</em> a diventare somma! Per $x=y=1$: $\log_2(1+1) = \log_2 2 = 1$, mentre $\log_2 1 + \log_2 1 = 0$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa $\log_a x + \log_a y = \log_a(x\cdot y)$; $\log_a(x + y)$ non si scompone!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere $\dfrac{\log_a x}{\log_a y}$ con $\log_a\!\left(\dfrac{x}{y}\right)$ e $(\log_a x)^2$ con $\log_a(x^2)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\dfrac{\log 100}{\log 10} = \log\!\left(\dfrac{100}{10}\right) = \log 10 = 1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in realtà $\frac{\log 100}{\log 10} = \frac{2}{1} = 2$! Il quoziente di logaritmi è il cambio di base ($\log_{10} 100 = 2$), non il logaritmo del quoziente!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda le coppie distinte: $\log_a(x/y) = \log_a x - \log_a y$, mentre $\frac{\log_a x}{\log_a y} = \log_y x$; e $(\log_a x)^2 \neq 2\log_a x = \log_a(x^2)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere $\log_a(x)$ negativo con $\log_a(-x)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\log_2(\frac{1}{4})$ non esiste perché i logaritmi non possono essere negativi».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ciò che non può essere negativo è l'<em>argomento</em> ($\frac{1}{4} \gt 0$, validissimo!). Il risultato invece è $-2$, perfettamente reale.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> impone sempre $b \gt 0$, $a \gt 0$, $a \neq 1$; il valore di $\log_a b$ può essere qualsiasi numero in $\mathbb{R}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare il valore assoluto scrivendo $\log_a(x^2) = 2\log_a x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> trasformare $\log_3(x^2) = 2$ in $2\log_3 x = 2 \implies x = 3$ perdendo $x = -3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $x^2 \gt 0$ è soddisfatta anche da $x \lt 0$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi $\log_3(x^2) = 2\log_3|x| = 2 \implies |x| = 3 \implies x = \pm 3$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$\log_a b = c \iff a^c = b$, con condizioni tassative: <strong>$a \gt 0,\; a \neq 1,\; b \gt 0$</strong>.</li>
    <li>Valori base: $\log_a 1 = 0$, $\log_a a = 1$, $\log_a(a^x) = x$, $a^{\log_a b} = b$.</li>
    <li>Proprietà: prodotto $\to$ somma; quoziente $\to$ differenza; potenza $\to$ fattore ($\log_a(x^2) = 2\log_a|x|$); potenza nella base $\to \frac{1}{m}$.</li>
    <li><strong>Non</strong> esistono formule per $\log_a(x \pm y)$, né $\frac{\log x}{\log y} = \log(x/y)$, né $(\log x)^n = n\log x$.</li>
    <li>Cambio di base: $\log_a b = \dfrac{\log_c b}{\log_c a}$ (e $\log_a b = \dfrac{1}{\log_b a}$).</li>
    <li>Segno: $\log_a b \gt 0$ se $a$ e $b$ sono entrambi $\gt 1$ o entrambi in $(0,1)$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore esatto dei seguenti logaritmi:</p><p>(a) $\log_3 81$ $\quad$ (b) $\log_2 \dfrac{1}{8}$ $\quad$ (c) $\log_{10} 0{,}001$ $\quad$ (d) $\log_8 4$ $\quad$ (e) $\ln(e^{-3})$.</p>`,
      answer: String.raw`(a) $4$; (b) $-3$; (c) $-3$; (d) $\frac{2}{3}$; (e) $-3$.`,
      solution: String.raw`
<ol>
  <li>(a) $3^4 = 81 \implies \log_3 81 = 4$.</li>
  <li>(b) $2^{-3} = \frac{1}{8} \implies \log_2 \frac{1}{8} = -3$.</li>
  <li>(c) $0{,}001 = 10^{-3} \implies \log_{10} 0{,}001 = -3$.</li>
  <li>(d) $\log_8 4 = \log_{2^3}(2^2) = \frac{2}{3}\log_2 2 = \frac{2}{3}$.</li>
  <li>(e) $\ln(e^{-3}) = \log_e(e^{-3}) = -3$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina le condizioni di esistenza (dominio) delle seguenti espressioni logaritmiche:</p><ol><li>$\log_5(2x - 6)$</li><li>$\log_{x}(7)$</li><li>$\log_2(x^2 + 1)$</li></ol>`,
      answer: String.raw`1) $x \gt 3$; 2) $x \gt 0 \land x \neq 1$; 3) $\forall x \in \mathbb{R}$.`,
      solution: String.raw`
<ol>
  <li>Argomento strettamente positivo: $2x - 6 \gt 0 \implies x \gt 3$.</li>
  <li>Qui la variabile è alla <em>base</em>: occorre $x \gt 0 \land x \neq 1$.</li>
  <li>Argomento $x^2 + 1$: poiché $x^2 \ge 0$ sempre, $x^2 + 1 \ge 1 \gt 0$ per ogni $x \in \mathbb{R}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Sapendo che $\log_{10} 2 \approx 0{,}301$ e $\log_{10} 3 \approx 0{,}477$, calcola senza calcolatrice un'approssimazione di:</p><ol><li>$\log_{10} 12$</li><li>$\log_{10} 5$</li><li>$\log_{10} \sqrt{18}$</li></ol>`,
      answer: String.raw`1) $1{,}079$; 2) $0{,}699$; 3) $0{,}6275$.`,
      solution: String.raw`
<ol>
  <li>$\log 12 = \log(2^2 \cdot 3) = 2\log 2 + \log 3 \approx 2(0{,}301) + 0{,}477 = 0{,}602 + 0{,}477 = 1{,}079$.</li>
  <li><em>Trucco classico!</em> $5 = \dfrac{10}{2}$, quindi $\log 5 = \log 10 - \log 2 = 1 - 0{,}301 = 0{,}699$.</li>
  <li>$\log \sqrt{18} = \frac{1}{2}\log(2 \cdot 3^2) = \frac{1}{2}(\log 2 + 2\log 3) \approx \frac{1}{2}(0{,}301 + 0{,}954) = \frac{1{,}255}{2} = 0{,}6275$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Semplifica l'espressione $P = \log_2 9 \cdot \log_3 4 - 2^{\log_2 5}$.</p>`,
      answer: String.raw`$P = -1$.`,
      solution: String.raw`
<ol>
  <li>Usiamo la proprietà delle potenze e la regola a catena:
  $$\log_2(3^2) \cdot \log_3(2^2) = (2\log_2 3)\cdot(2\log_3 2) = 4 \cdot (\log_2 3 \cdot \log_3 2) = 4 \cdot 1 = 4.$$</li>
  <li>Per l'identità fondamentale $a^{\log_a b} = b$, si ha $2^{\log_2 5} = 5$.</li>
  <li>Risultato: $P = 4 - 5 = -1$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per $x, y \gt 0$, quale delle seguenti uguaglianze è <strong>sempre corretta</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$\log_2(x + y) = \log_2 x + \log_2 y$` },
        { label: "B", text: String.raw`$\dfrac{\log_2 x}{\log_2 y} = \log_2 x - \log_2 y$` },
        { label: "C", text: String.raw`$\log_4 x = \dfrac{1}{2}\log_2 x$` },
        { label: "D", text: String.raw`$\left(\log_2 x\right)^3 = 3\log_2 x$` },
        { label: "E", text: String.raw`$\log_{1/2} x = \dfrac{1}{\log_2 x}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Applicando il cambio di base in base $2$:</p>
$$\log_4 x = \frac{\log_2 x}{\log_2 4} = \frac{\log_2 x}{2} = \frac{1}{2}\log_2 x.$$
<p>Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A falsa:</strong> la somma di logaritmi è il logaritmo del <em>prodotto</em>, non della somma.</li>
    <li><strong>B falsa:</strong> $\log_2 x - \log_2 y = \log_2(x/y)$, mentre $\frac{\log_2 x}{\log_2 y} = \log_y x$.</li>
    <li><strong>D falsa:</strong> è $\log_2(x^3)$ a valere $3\log_2 x$, non $(\log_2 x)^3$.</li>
    <li><strong>E falsa:</strong> $\log_{1/2} x = -\log_2 x$, mentre $\frac{1}{\log_2 x} = \log_x 2$!</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra i seguenti numeri reali è <strong>negativo</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$\log_{1/2}\!\left(\dfrac{1}{3}\right)$` },
        { label: "B", text: String.raw`$\log_3 2$` },
        { label: "C", text: String.raw`$\log_{1/5} 4$` },
        { label: "D", text: String.raw`$\log_{10} 1$` },
        { label: "E", text: String.raw`$\ln e^2$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Un logaritmo $\log_a b$ è negativo se e solo se base $a$ e argomento $b$ stanno da <strong>parti opposte rispetto a $1$</strong>.</p>
<p>In <strong>C</strong> la base è $\frac{1}{5} \in (0, 1)$ mentre l'argomento è $4 \gt 1$: stanno da parti opposte rispetto a $1$, dunque $\log_{1/5} 4 \lt 0$ (infatti $(1/5)^c = 4 \implies 5^{-c} = 4 \implies c \lt 0$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A positiva:</strong> sia $\frac{1}{2}$ sia $\frac{1}{3}$ sono in $(0, 1)$ $\Rightarrow$ stesso lato di $1$, risultato positivo!</li>
    <li><strong>B positiva:</strong> sia $3$ sia $2$ sono $\gt 1$.</li>
    <li><strong>D nulla:</strong> $\log_{10} 1 = 0$ (né positivo né negativo).</li>
    <li><strong>E positiva:</strong> $\ln e^2 = 2 \gt 0$.</li>
  </ul>
</div>
`
    }
  ]
};
