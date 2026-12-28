window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-01"] = {
  id: "m3-01",
  sections: {
    intro: String.raw`
<p>Il concetto di <strong>funzione</strong> è il pilastro della matematica moderna e la colonna portante di tutta la seconda metà di questa macroarea. Mentre la geometria analitica descrive curve arbitrarie (come una circonferenza o un'ellisse), una funzione descrive una dipendenza univoca in cui a ogni ingresso $x$ corrisponde <em>un solo</em> risultato $y = f(x)$.</p>
<p>Nel TOLC-I il <strong>calcolo del dominio naturale</strong> (detto anche <em>campo di esistenza</em>) è uno degli esercizi più ricorrenti in assoluto: saper riconoscere con rapidità e precisione tutti i vincoli di denominatori, radici di indice pari, logaritmi e potenze — e metterli a sistema senza perdere casi limite o parentesi quadre/tonde — garantisce punti preziosi in quasi ogni prova.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Comprendere la definizione rigorosa di funzione reale di variabile reale e distinguere dominio, codominio e insieme immagine.</li>
  <li>Applicare il <strong>test della retta verticale</strong> per riconoscere se un grafico rappresenta o meno una funzione.</li>
  <li>Padroneggiare le condizioni di esistenza di tutte le operazioni elementari (frazioni, radicali pari/dispari, logaritmi, esponenziali, potenze a esponente non intero).</li>
  <li>Determinare il dominio naturale di funzioni composte risolvendo sistemi di disequazioni e scrivendo il risultato correttamente in notazione di intervalli.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezione 1.1 (piano cartesiano e lettura di coordinate), notazione degli intervalli reali e risoluzione di equazioni e disequazioni di primo, secondo grado e fratte.</p>
`,
    theory: String.raw`
<h3>1. Che cos'è una funzione?</h3>
<p>Dati due insiemi non vuoti $A$ (detto <strong>dominio</strong>) e $B$ (detto <strong>codominio</strong>), una <strong>funzione</strong> $f: A \to B$ è una legge che associa a <em>ogni</em> elemento $x \in A$ <strong>uno e un solo</strong> elemento $y = f(x) \in B$.</p>
<p>Due elementi diversi del dominio ($x_1 \neq x_2$) possono benissimo avere la stessa immagine (si pensi a $f(x) = x^2$, dove $f(-2) = f(2) = 4$): ciò che è assolutamente vietato è che uno <em>stesso</em> $x$ venga spedito in due valori diversi di $y$! Inoltre, nel dominio non può restare alcun elemento privo di immagine.</p>

<h3>2. Dominio naturale, codominio e immagine</h3>
<p>Quando in un esercizio viene assegnata solo l'espressione analitica $y = f(x)$ senza specificare gli insiemi $A$ e $B$, si assume $B = \mathbb{R}$ e si definisce <strong>dominio naturale</strong> (o <em>campo di esistenza</em>, $D_f$) il più grande sottoinsieme di $\mathbb{R}$ su cui l'espressione $f(x)$ ha significato in $\mathbb{R}$.</p>
<p>L'<strong>insieme immagine</strong> (o <em>rango</em>) $\operatorname{Im}(f) = \{f(x) \mid x \in D_f\}$ è invece il sottoinsieme di $B$ formato dai valori effettivamente raggiunti dalla funzione (cioè la proiezione del grafico sull'asse $y$). Ad esempio, per $f(x) = x^2$ da $\mathbb{R}$ in $\mathbb{R}$: dominio $\mathbb{R}$, codominio $\mathbb{R}$, ma immagine $[0, +\infty)$!</p>

<h3>3. Riconoscimento grafico: il test della retta verticale</h3>
<p>Il grafico di una funzione $f$ è l'insieme dei punti $\{(x, f(x)) \mid x \in D_f\}$. Poiché a ogni $x \in D_f$ corrisponde <em>al massimo</em> una $y$, ogni retta verticale $x = k$ deve intersecare il grafico in <strong>al più un punto</strong> (nessun punto se $k \notin D_f$, esattamente un punto se $k \in D_f$).</p>
<p>Applicando questo test alle coniche del Modulo 2 si vede subito che: una retta non verticale e una parabola ad asse verticale sono funzioni; una circonferenza, un'ellisse, un'iperbole canonica e una parabola ad asse orizzontale <strong>non sono funzioni</strong> $y = f(x)$ perché esistono rette verticali che le tagliano in due punti.</p>

<h3>4. Come costruire il sistema delle condizioni di esistenza</h3>
<p>Per determinare il dominio di una funzione composta o formata da più pezzi, occorre individuare <strong>tutte</strong> le operazioni che presentano restrizioni e imporle <em>contemporaneamente</em> in un <strong>sistema</strong> (intersezione insiemistica delle singole soluzioni):</p>
<ol>
  <li><strong>Polinomi</strong> ($a_n x^n + \dots + a_0$): nessuna restrizione, definiti su tutto $\mathbb{R}$.</li>
  <li><strong>Frazioni</strong> ($\dfrac{N(x)}{D(x)}$): il denominatore non può annullarsi $\implies D(x) \neq 0$.</li>
  <li><strong>Radicali di indice pari</strong> ($\sqrt[2n]{A(x)}$): il radicando deve essere non negativo $\implies A(x) \ge 0$.</li>
  <li><strong>Radicali di indice dispari</strong> ($\sqrt[2n+1]{A(x)}$): nessuna restrizione aggiuntiva sul segno (basta che esista $A(x)$).</li>
  <li><strong>Logaritmi</strong> ($\log_a A(x)$ con $a \gt 0, a \neq 1$): l'argomento deve essere <em>strettamente</em> positivo $\implies A(x) \gt 0$. (Se anche la base dipende da $x$, si impone $a(x) \gt 0 \;\land\; a(x) \neq 1$.)</li>
  <li><strong>Esponenziali</strong> ($a^{A(x)}$ con $a \gt 0$): nessuna restrizione sull'esponente (basta che esista $A(x)$).</li>
  <li><strong>Radice pari al denominatore</strong> ($\dfrac{1}{\sqrt[2n]{A(x)}}$): unendo $A(x) \ge 0$ e $\sqrt[2n]{A(x)} \neq 0$ si ottiene la condizione unica <strong>$A(x) \gt 0$</strong>!</li>
</ol>
<p>Nota fondamentale: se una funzione è del tipo $\sqrt{\dfrac{P(x)}{Q(x)}}$, non bisogna imporre separatamente $P \ge 0$ e $Q \gt 0$! La frazione intera deve essere $\ge 0$, il che è vero anche quando $P \le 0$ e $Q \lt 0$ (segni concordi!). Si risolve quindi la disequazione fratta $\dfrac{P(x)}{Q(x)} \ge 0$ con la tabella dei segni.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Funzione reale di variabile reale</div>
  <p>Una <strong>funzione reale di variabile reale</strong> è una legge $f: D \to \mathbb{R}$, con $D \subseteq \mathbb{R}$ non vuoto, che associa a ogni numero reale $x \in D$ un unico numero reale $y = f(x)$. $x$ è detta <em>variabile indipendente</em>, $y$ <em>variabile dipendente</em> (o immagine di $x$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Dominio naturale e immagine</div>
  <ul>
    <li>Il <strong>dominio naturale</strong> (C.E.) di $f(x)$ è $D_f = \{x \in \mathbb{R} \mid f(x) \text{ è definita in } \mathbb{R}\}$.</li>
    <li>L'<strong>immagine</strong> (o insieme dei valori) è $\operatorname{Im}(f) = \{y \in \mathbb{R} \mid \exists x \in D_f : f(x) = y\}$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Zeri e segno di una funzione</div>
  <p>Un numero $x_0 \in D_f$ si dice <strong>zero</strong> (o radice) della funzione se $f(x_0) = 0$ (graficamente, intersezione con l'asse $x$). Lo <strong>studio del segno</strong> consiste nel determinare per quali $x \in D_f$ si ha $f(x) \gt 0$ (grafico sopra l'asse $x$) e $f(x) \lt 0$ (grafico sotto l'asse $x$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Test della retta verticale</div>
  <p>Una curva $\Gamma$ nel piano cartesiano è il grafico di una funzione $y = f(x)$ se e solo se <strong>ogni retta verticale</strong> $x = k$ ($k \in \mathbb{R}$) interseca $\Gamma$ in <strong>al più un punto</strong>.</p>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Tipo di funzione / espressione</th>
        <th>Condizione di esistenza (C.E.)</th>
        <th>Nota / Caso limite</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Polinomiale $P(x)$</td>
        <td>Nessuna ($D = \mathbb{R}$)</td>
        <td>Include costanti, rette, parabole verticali</td>
      </tr>
      <tr>
        <td>Razionale fratta $\dfrac{N(x)}{D(x)}$</td>
        <td>$D(x) \neq 0$</td>
        <td>Non semplificare i fattori comuni <em>prima</em> di porre la C.E.!</td>
      </tr>
      <tr>
        <td>Irrazionale pari $\sqrt[2n]{A(x)}$</td>
        <td>$A(x) \ge 0$</td>
        <td>Lo zero è <strong>ammesso</strong> ($\sqrt{0} = 0$)</td>
      </tr>
      <tr>
        <td>Irrazionale dispari $\sqrt[2n+1]{A(x)}$</td>
        <td>C.E. di $A(x)$</td>
        <td>$\sqrt[3]{-8} = -2$ è definita in $\mathbb{R}$</td>
      </tr>
      <tr>
        <td>Radice pari al denominatore $\dfrac{1}{\sqrt[2n]{A(x)}}$</td>
        <td>$A(x) \gt 0$</td>
        <td>Strettamente maggiore ($0$ escluso)</td>
      </tr>
      <tr>
        <td>Logaritmica $\log_a A(x)$ ($a \gt 0, a \neq 1$)</td>
        <td>$A(x) \gt 0$</td>
        <td>Strettamente maggiore ($\log_a 0$ non esiste)</td>
      </tr>
      <tr>
        <td>Logaritmo con base variabile $\log_{b(x)} A(x)$</td>
        <td>$A(x) \gt 0 \;\land\; b(x) \gt 0 \;\land\; b(x) \neq 1$</td>
        <td>Tre condizioni simultanee</td>
      </tr>
      <tr>
        <td>Esponenziale $a^{A(x)}$ ($a \gt 0$)</td>
        <td>C.E. di $A(x)$</td>
        <td>Es. $2^{1/x}$ ha dominio $x \neq 0$</td>
      </tr>
      <tr>
        <td>Potenza con base variabile $[f(x)]^{g(x)}$ ($g$ non intero)</td>
        <td>$f(x) \gt 0$ (oppure $\ge 0$ se $g(x)$ costante positiva)</td>
        <td>In presenza di esponente irrazionale o variabile si impone sempre $f(x) \gt 0$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Dominio della somma, prodotto e quoziente</div>
  <ul>
    <li>$D_{f \pm g} = D_{f \cdot g} = D_f \cap D_g$.</li>
    <li>$D_{f/g} = D_f \cap D_g \cap \{x \in \mathbb{R} \mid g(x) \neq 0\}$.</li>
    <li><strong>Regola aurea:</strong> una semplificazione algebrica (es. $\frac{x^2 - 1}{x - 1} = x + 1$) va eseguita <em>dopo</em> aver determinato il dominio! Le due funzioni <strong>non sono uguali</strong> perché la prima non è definita in $x = 1$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione 1 — Perché $\sqrt{A(x)}$ e $\log_a A(x)$ impongono restrizioni diverse sullo zero</div>
  <p>La radice quadrata $\sqrt{u}$ è il numero reale $y \ge 0$ tale che $y^2 = u$. Poiché il quadrato di qualunque numero reale è $\ge 0$, l'equazione $y^2 = u$ non ha soluzioni reali se $u \lt 0$, ma ha la soluzione valida $y = 0$ se $u = 0$. Pertanto il dominio di $\sqrt{u}$ è $[0, +\infty)$ (cioè $u \ge 0$).</p>
  <p>Il logaritmo $\log_a u$ (con $a \gt 0, a \neq 1$) è il numero reale $y$ tale che $a^y = u$. Poiché una potenza a base strettamente positiva $a \gt 0$ è <strong>sempre strettamente positiva</strong> per ogni esponente reale $y$ (non può essere né negativa né uguale a $0$!), l'equazione $a^y = u$ ha soluzione reale se e solo se $u \gt 0$. Pertanto il dominio di $\log_a u$ è $(0, +\infty)$, con lo zero <em>escluso</em>. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Motivazione 2 — Perché $\sqrt{x^2 - 4} \neq \sqrt{x - 2} \cdot \sqrt{x + 2}$ nel dominio</div>
  <p>Consideriamo $f(x) = \sqrt{x^2 - 4}$ e $g(x) = \sqrt{x - 2}\cdot\sqrt{x + 2}$. Per la prima si impone $x^2 - 4 \ge 0$, il cui dominio è $(-\infty, -2] \cup [2, +\infty)$.</p>
  <p>Per la seconda, essendo presenti due radici quadrate distinte, si impone il sistema $x - 2 \ge 0 \;\land\; x + 2 \ge 0$, il cui dominio è soltanto $[2, +\infty)$! Infatti per $x = -3$, $f(-3) = \sqrt{9 - 4} = \sqrt{5}$ esiste in $\mathbb{R}$, mentre $g(-3) = \sqrt{-5}\cdot\sqrt{-1}$ non è definita in $\mathbb{R}$. Le due funzioni coincidono soltanto su $[2, +\infty)$! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Dominio di una funzione fratta con radice pari</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina il dominio naturale di $f(x) = \dfrac{\sqrt{x + 3}}{x^2 - 4}$.</p>
    <ol class="step-list">
      <li>Individuiamo i due vincoli presenti: una radice quadrata al numeratore ($x + 3 \ge 0$) e un denominatore ($x^2 - 4 \neq 0$).</li>
      <li>Impostiamo il sistema:
      $$\begin{cases} x + 3 \ge 0 \\ x^2 - 4 \neq 0 \end{cases} \iff \begin{cases} x \ge -3 \\ x \neq -2 \;\land\; x \neq 2 \end{cases}$$</li>
      <li>Poiché sia $-2$ sia $2$ cadono dentro l'intervallo $[-3, +\infty)$, vanno entrambi esclusi.</li>
      <li>Scriviamo il dominio in notazione di intervalli:
      $$D_f = [-3, -2) \cup (-2, 2) \cup (2, +\infty).$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Dominio con radice quadrata di una frazione</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina il dominio naturale di $g(x) = \sqrt{\dfrac{x - 1}{x + 2}}$.</p>
    <ol class="step-list">
      <li>L'intero argomento della radice quadrata deve essere $\ge 0$ (questo ingloba già la condizione $x + 2 \neq 0$ purché la escludiamo nello studio dei segni!):
      $$\frac{x - 1}{x + 2} \ge 0.$$</li>
      <li>Studiamo i segni di numeratore e denominatore:
        <ul>
          <li>Numeratore: $x - 1 \ge 0 \iff x \ge 1$ (zero $x = 1$ incluso).</li>
          <li>Denominatore: $x + 2 \gt 0 \iff x \gt -2$ (zero $x = -2$ <strong>escluso</strong>).</li>
        </ul>
      </li>
      <li>Quadro dei segni:
        <ul>
          <li>per $x \lt -2$: $(-) / (-) = (+) \implies$ <strong>accettato</strong>;</li>
          <li>per $-2 \lt x \lt 1$: $(-) / (+) = (-) \implies$ scartato;</li>
          <li>per $x \ge 1$: $(+) / (+) = (+) \implies$ <strong>accettato</strong>.</li>
        </ul>
      </li>
      <li>Dominio: $D_g = (-\infty, -2) \cup [1, +\infty)$. (Si noti la parentesi tonda in $-2$ e quadra in $1$!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Dominio composto con logaritmo, radice e denominatore</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina il dominio naturale della funzione $h(x) = \dfrac{\ln(5 - x)}{\sqrt{x^2 - 1}}$.</p>
    <ol class="step-list">
      <li>Individuiamo tutte le condizioni simultanee:
        <ul>
          <li>Argomento del logaritmo strettamente positivo: $5 - x \gt 0$.</li>
          <li>Radicando al denominatore strettamente positivo (combina $\ge 0$ e $\neq 0$): $x^2 - 1 \gt 0$.</li>
        </ul>
      </li>
      <li>Risolviamo ciascuna disequazione:
        <ul>
          <li>$5 - x \gt 0 \iff x \lt 5$.</li>
          <li>$x^2 - 1 \gt 0 \iff x \lt -1 \;\lor\; x \gt 1$.</li>
        </ul>
      </li>
      <li>Intersechiamo $(-\infty, 5)$ con $(-\infty, -1) \cup (1, +\infty)$:
      $$D_h = (-\infty, -1) \cup (1, 5).$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 230" width="640" height="230" role="img" aria-label="Test della retta verticale applicato a una parabola verticale (funzione) e a una circonferenza (non funzione)">
    <!-- Pannello sinistro: Funzione (parabola verticale) -->
    <rect x="20" y="16" width="285" height="198" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="162" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">È una funzione (al più 1 intersezione)</text>
    <line x1="46" y1="158" x2="278" y2="158" stroke="#9aa4b2" stroke-width="1.4"></line>
    <line x1="162" y1="196" x2="162" y2="52" stroke="#9aa4b2" stroke-width="1.4"></line>
    <path d="M 88 64 Q 162 232 236 64" fill="none" stroke="#58a6ff" stroke-width="2.6"></path>
    <!-- Retta verticale -->
    <line x1="202" y1="54" x2="202" y2="194" stroke="#e3b341" stroke-width="1.8" stroke-dasharray="5,4"></line>
    <circle cx="202" cy="124.2" r="5" fill="#3fb950" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="210" y="122" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">1 punto</text>
    <text x="162" y="204" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">y = f(x) supera il test</text>

    <!-- Pannello destro: Non funzione (circonferenza) -->
    <rect x="335" y="16" width="285" height="198" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="477" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">NON è funzione (2 intersezioni)</text>
    <line x1="361" y1="122" x2="593" y2="122" stroke="#9aa4b2" stroke-width="1.4"></line>
    <line x1="477" y1="196" x2="477" y2="52" stroke="#9aa4b2" stroke-width="1.4"></line>
    <circle cx="477" cy="122" r="52" fill="rgba(247, 129, 102, 0.08)" stroke="#d2a8ff" stroke-width="2.6"></circle>
    <!-- Retta verticale x = 477 + 28 = 505 -->
    <line x1="505" y1="54" x2="505" y2="192" stroke="#e3b341" stroke-width="1.8" stroke-dasharray="5,4"></line>
    <circle cx="505" cy="78.2" r="5" fill="#f78166" stroke="#0d1117" stroke-width="1.5"></circle>
    <circle cx="505" cy="165.8" r="5" fill="#f78166" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="514" y="78" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166">y₁</text>
    <text x="514" y="170" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166">y₂</text>
    <text x="477" y="204" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Stessa x, due y diverse!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Test della retta verticale: la parabola ad asse verticale è una funzione, la circonferenza non lo è.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 155" width="640" height="155" role="img" aria-label="Retta reale per l'intersezione del dominio dell'Esempio 3: x minore di 5 e x minore di -1 oppure x maggiore di 1">
    <line x1="40" y1="100" x2="594" y2="100" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="602,100 591,94 591,106" fill="#c9d1d9"></polygon>
    <text x="608" y="105" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">x</text>

    <!-- Scala: -3 -> 100, -1 -> 200, 0 -> 250, 1 -> 300, 5 -> 500, 7 -> 600 -->
    <g font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">
      <line x1="200" y1="94" x2="200" y2="106" stroke="#8b949e"></line><text x="200" y="122">-1</text>
      <line x1="250" y1="94" x2="250" y2="106" stroke="#8b949e"></line><text x="250" y="122">0</text>
      <line x1="300" y1="94" x2="300" y2="106" stroke="#8b949e"></line><text x="300" y="122">1</text>
      <line x1="500" y1="94" x2="500" y2="106" stroke="#8b949e"></line><text x="500" y="122">5</text>
    </g>

    <!-- Condizione 1: x < 5 -->
    <line x1="52" y1="42" x2="500" y2="42" stroke="#58a6ff" stroke-width="3.5"></line>
    <circle cx="500" cy="42" r="4.8" fill="#161b22" stroke="#58a6ff" stroke-width="2.2"></circle>
    <text x="56" y="33" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff">5 − x &gt; 0  (x &lt; 5)</text>

    <!-- Condizione 2: x < -1 o x > 1 -->
    <line x1="52" y1="68" x2="200" y2="68" stroke="#39c5cf" stroke-width="3.5"></line>
    <circle cx="200" cy="68" r="4.8" fill="#161b22" stroke="#39c5cf" stroke-width="2.2"></circle>
    <line x1="300" y1="68" x2="584" y2="68" stroke="#39c5cf" stroke-width="3.5"></line>
    <circle cx="300" cy="68" r="4.8" fill="#161b22" stroke="#39c5cf" stroke-width="2.2"></circle>
    <text x="316" y="59" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#39c5cf">x² − 1 &gt; 0  (x &lt; −1 ∨ x &gt; 1)</text>

    <!-- Intersezione D_h = (-inf, -1) U (1, 5) -->
    <line x1="52" y1="100" x2="200" y2="100" stroke="#3fb950" stroke-width="6" opacity="0.7"></line>
    <line x1="300" y1="100" x2="500" y2="100" stroke="#3fb950" stroke-width="6" opacity="0.7"></line>
    <circle cx="200" cy="100" r="4.8" fill="#161b22" stroke="#3fb950" stroke-width="2.2"></circle>
    <circle cx="300" cy="100" r="4.8" fill="#161b22" stroke="#3fb950" stroke-width="2.2"></circle>
    <circle cx="500" cy="100" r="4.8" fill="#161b22" stroke="#3fb950" stroke-width="2.2"></circle>
    <text x="320" y="143" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Dominio D_h = (−∞, −1) ∪ (1, 5)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Intersezione delle condizioni di esistenza dell'Esempio 3 sulla retta reale: pallino vuoto = estremo escluso.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Semplificare una frazione algebrica prima di trovare il dominio</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $f(x) = \dfrac{x^2 - 9}{x - 3} = x + 3 \implies D_f = \mathbb{R}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = 3$ la funzione originale vale $\frac{0}{0}$, che è indefinito! Il punto $x = 3$ manca dal grafico (è un «buco»).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi <em>prima</em> la condizione di esistenza $x - 3 \neq 0 \implies D_f = \mathbb{R}\setminus\{3\}$, e solo dopo semplifica se devi studiare il segno o gli zeri.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere $\ge 0$ (radice pari) con $\gt 0$ (logaritmo o radice al denominatore)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $D = [2, +\infty)$ per $\ln(x - 2)$ oppure $D = (2, +\infty)$ per $\sqrt{x - 2}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\sqrt{0} = 0$ esiste benissimo in $\mathbb{R}$, mentre $\ln(0)$ e $\frac{1}{\sqrt{0}}$ non esistono!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> radice pari al numeratore $\to \ge 0$ (quadra); logaritmo o radice pari al denominatore $\to \gt 0$ (tonda).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Porre $\ge 0$ anche per le radici di indice dispari</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $f(x) = \sqrt[3]{x - 5}$, scrivere $D_f = [5, +\infty)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ogni numero reale, positivo, nullo o negativo, ha una radice cubica reale (es. $\sqrt[3]{-8} = -2$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre l'indice della radice: dispari $\implies$ nessuna condizione di segno ($D = \mathbb{R}$ se il radicando è un polinomio).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Imporre numeratore e denominatore separatamente positivi in $\sqrt{N/D}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $\sqrt{\dfrac{x - 1}{x + 2}}$, risolvere il sistema $x - 1 \ge 0 \;\land\; x + 2 \gt 0$ ottenendo solo $[1, +\infty)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> così si perdono tutti i valori in cui numeratore e denominatore sono entrambi negativi (es. $x = -5$: $\frac{-6}{-3} = 2 \ge 0$, la radice esiste!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> risolvi l'unica disequazione fratta $\dfrac{N(x)}{D(x)} \ge 0$ tramite il quadro dei segni.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Una funzione $f: D \to \mathbb{R}$ associa a ogni $x \in D$ un <strong>unico</strong> $y = f(x)$; graficamente deve superare il <strong>test della retta verticale</strong> (al più 1 intersezione).</li>
    <li>Dominio naturale $D_f$ = valori di $x$ per cui l'espressione ha senso in $\mathbb{R}$. Immagine $\operatorname{Im}(f)$ = valori effettivamente assunti da $y$.</li>
    <li>Condizioni fondamentali (da mettere sempre a <strong>sistema</strong>): denominatore $\neq 0$; radice pari $\ge 0$; radice pari al denominatore $\gt 0$; argomento del logaritmo $\gt 0$; base variabile di logaritmo $\gt 0$ e $\neq 1$; radice dispari e polinomio nessuna restrizione.</li>
    <li>Non semplificare mai la funzione <em>prima</em> di calcolare il dominio.</li>
    <li>Per $\sqrt{\frac{N(x)}{D(x)}}$ risolvi la disequazione fratta $\frac{N(x)}{D(x)} \ge 0$ (anche $(-)/(-) = (+)$!).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Determina il dominio naturale delle seguenti funzioni: (a) $f(x) = \dfrac{x - 2}{x^2 - 5x + 6}$; (b) $g(x) = \sqrt{4 - 2x}$; (c) $h(x) = \sqrt[3]{x^2 - 9}$.</p>`,
      answer: String.raw`(a) $\mathbb{R}\setminus\{2, 3\}$; (b) $(-\infty, 2]$; (c) $\mathbb{R}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> Scomponiamo il denominatore: $x^2 - 5x + 6 = (x - 2)(x - 3) \neq 0 \implies x \neq 2$ e $x \neq 3$. (Non semplificare $(x-2)$ prima della C.E.!) Quindi $D_f = \mathbb{R}\setminus\{2, 3\}$.</li>
  <li><strong>(b)</strong> Radice quadrata: $4 - 2x \ge 0 \implies -2x \ge -4 \implies x \le 2$, cioè $D_g = (-\infty, 2]$.</li>
  <li><strong>(c)</strong> Radice di indice dispari di un polinomio: nessuna restrizione, $D_h = \mathbb{R}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina il dominio naturale delle seguenti funzioni: (a) $f(x) = \ln(2x + 6)$; (b) $g(x) = \dfrac{1}{\sqrt{x^2 + 4}}$.</p>`,
      answer: String.raw`(a) $(-3, +\infty)$; (b) $\mathbb{R}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> Argomento del logaritmo strettamente positivo: $2x + 6 \gt 0 \implies x \gt -3$, ossia $D_f = (-3, +\infty)$.</li>
  <li><strong>(b)</strong> Radice pari al denominatore: imponiamo $x^2 + 4 \gt 0$. Poiché $x^2 \ge 0$ per ogni $x \in \mathbb{R}$, si ha $x^2 + 4 \ge 4 \gt 0$ sempre! Dunque $D_g = \mathbb{R}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina il dominio naturale della funzione $f(x) = \sqrt{\dfrac{x^2 - 4}{x - 1}}$.</p>`,
      answer: String.raw`$[-2, 1) \cup [2, +\infty)$.`,
      solution: String.raw`
<ol>
  <li>Imponiamo $\dfrac{x^2 - 4}{x - 1} \ge 0$, cioè $\dfrac{(x - 2)(x + 2)}{x - 1} \ge 0$.</li>
  <li>Studiamo i segni dei tre fattori:
    <ul>
      <li>$x + 2 \ge 0 \iff x \ge -2$ ($-2$ incluso);</li>
      <li>$x - 1 \gt 0 \iff x \gt 1$ ($1$ <strong>escluso</strong> perché al denominatore);</li>
      <li>$x - 2 \ge 0 \iff x \ge 2$ ($2$ incluso).</li>
    </ul>
  </li>
  <li>Prodotto dei segni nei quattro intervalli determinati da $-2, 1, 2$:
    <ul>
      <li>$x \lt -2$: $(-)(-)(-) = (-)$ (no);</li>
      <li>$-2 \le x \lt 1$: $(+)(-)(-) = (+)$ (<strong>sì</strong>);</li>
      <li>$1 \lt x \lt 2$: $(+)(+)(-) = (-)$ (no);</li>
      <li>$x \ge 2$: $(+)(+)(+) = (+)$ (<strong>sì</strong>).</li>
    </ul>
  </li>
  <li>Dominio: $D_f = [-2, 1) \cup [2, +\infty)$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina il dominio naturale di $f(x) = \dfrac{\sqrt{x + 4}}{\ln(x - 1)}$.</p>`,
      answer: String.raw`$(1, 2) \cup (2, +\infty)$.`,
      solution: String.raw`
<p>Imponiamo simultaneamente tutte e tre le condizioni presenti:</p>
$$\begin{cases} x + 4 \ge 0 & (\text{radice al numeratore}) \\ x - 1 \gt 0 & (\text{argomento del logaritmo}) \\ \ln(x - 1) \neq 0 & (\text{denominatore}) \end{cases}$$
<ol>
  <li>$x \ge -4$.</li>
  <li>$x \gt 1$.</li>
  <li>$\ln(x - 1) \neq 0 \iff x - 1 \neq e^0 = 1 \iff x \neq 2$.</li>
</ol>
<p>Intersecando le tre condizioni ($x \gt 1$ ingloba già $x \ge -4$) si ottiene $x \gt 1$ con $x \neq 2$, ossia $D_f = (1, 2) \cup (2, +\infty)$.</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il dominio naturale della funzione $f(x) = \log_2(4 - x^2) + \dfrac{1}{\sqrt{x}}$?</p>`,
      options: [
        { label: "A", text: String.raw`$(-2, 2)$` },
        { label: "B", text: String.raw`$[0, 2)$` },
        { label: "C", text: String.raw`$(0, 2)$` },
        { label: "D", text: String.raw`$(0, 2]$` },
        { label: "E", text: String.raw`$(-\infty, 2)$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Mettiamo a sistema le condizioni di esistenza dei due addendi:</p>
$$\begin{cases} 4 - x^2 \gt 0 \\ x \gt 0 \end{cases} \iff \begin{cases} -2 \lt x \lt 2 \\ x \gt 0 \end{cases} \iff 0 \lt x \lt 2.$$
<p>Sia $0$ (denominatore nullo) sia $2$ (argomento del logaritmo nullo) sono <strong>esclusi</strong>, quindi $D_f = (0, 2)$. Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($(-2, 2)$):</strong> dimentica completamente la condizione sulla radice al denominatore ($x \gt 0$).</li>
    <li><strong>B ($[0, 2)$):</strong> include erroneamente $x = 0$, che annulla il denominatore $\sqrt{0} = 0$.</li>
    <li><strong>D ($(0, 2]$):</strong> include erroneamente $x = 2$, che annulla l'argomento del logaritmo ($\log_2 0$ non esiste).</li>
    <li><strong>E ($(-\infty, 2)$):</strong> trascura sia $x \gt -2$ sia $x \gt 0$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti equazioni cartesiane definisce una <strong>funzione</strong> $y = f(x)$ su un opportuno sottoinsieme di $\mathbb{R}$?</p>`,
      options: [
        { label: "A", text: String.raw`$x^2 + y^2 = 1$` },
        { label: "B", text: String.raw`$x = y^2 - 4$` },
        { label: "C", text: String.raw`$x^2 - y^2 = 1$` },
        { label: "D", text: String.raw`$y^2 = 2x + 1$` },
        { label: "E", text: String.raw`$x^2 + 2y = 5$` }
      ],
      correctOption: "E",
      solution: String.raw`
<p>Una relazione in $x$ e $y$ definisce una funzione $y = f(x)$ se è possibile associare a ogni $x$ del dominio un <strong>unico</strong> valore reale di $y$. In <strong>E</strong> possiamo isolare univocamente la $y$:</p>
$$y = \frac{5 - x^2}{2}$$
<p>È una parabola ad asse verticale: supera il test della retta verticale! Risposta corretta: <strong>E</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (circonferenza), B (parabola orizzontale), C (iperbole), D (parabola orizzontale):</strong> in tutte compare $y^2$! Esplicitando $y$ si ottiene $\pm\sqrt{\dots}$, cioè <em>due</em> valori distinti di $y$ per la stessa $x$, violando la definizione di funzione.</li>
  </ul>
</div>
`
    }
  ]
};
