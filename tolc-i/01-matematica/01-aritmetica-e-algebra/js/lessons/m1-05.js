window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-05"] = {
  id: "m1-05",
  sections: {
    intro: String.raw`
<p>Il <strong>valore assoluto</strong> (o <em>modulo</em>) $|x|$ è uno dei concetti più eleganti — e più fraintesi — dell'algebra di base. Quasi tutti ricordano la regola informale «toglie il segno meno», ma appena davanti alla $x$ compare un parametro o una lettera (come in $|{-x}|$ o in $\sqrt{x^2}$), quella frase intuitiva diventa una fonte sicura di errori.</p>
<p>Studiare bene il valore assoluto ora è indispensabile per affrontare senza scivoloni i <strong>radicali</strong> (Lezione 2.2, dove $\sqrt{a^2} = |a|$ e <em>non</em> $a$!), la distanza in geometria analitica e le <strong>equazioni e disequazioni con modulo</strong> (Lezione 6.3).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Padroneggiare la definizione algebrica a tratti di $|x|$ e di $|f(x)|$, comprendendo perché $-x$ può essere positivo.</li>
  <li>Interpretare geometricamente $|x - x_0|$ come distanza tra i punti $x$ e $x_0$ sulla retta reale.</li>
  <li>Applicare le proprietà fondamentali (moltiplicatività, quoziente, relazione con il quadrato e disuguaglianza triangolare).</li>
  <li>Risolvere equazioni e disequazioni elementari $|x - c| = r$, $|x - c| \lt r$ e $|x - c| \gt r$ sia algebricamente sia sulla retta reale.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede la retta reale e gli intervalli (Lezione 1.1) e la regola dei segni e il concetto di opposto (Lezione 1.2).</p>
`,
    theory: String.raw`
<h3>1. La definizione algebrica a tratti</h3>
<p>Il valore assoluto di un numero reale $x$ è sempre una quantità <strong>non negativa</strong>: restituisce il numero stesso se è positivo o nullo, e restituisce il suo <em>opposto</em> se è negativo. Scriviamo $-x$ nel secondo ramo non perché vogliamo un numero negativo, ma esattamente il contrario: se $x$ è negativo (ad esempio $x = -7$), il suo opposto $-x = -(-7) = +7$ è positivo!</p>
<p>Quando l'argomento è un'espressione qualsiasi $f(x)$, si ragiona sul segno di $f(x)$: per sciogliere $|f(x)|$ bisogna stabilire per quali valori di $x$ si ha $f(x) \ge 0$ (in tal caso $|f(x)| = f(x)$) e per quali $f(x) \lt 0$ (in tal caso $|f(x)| = -f(x)$).</p>

<h3>2. Significato geometrico: la distanza</h3>
<p>Sulla retta reale, $|x|$ rappresenta la <strong>distanza</strong> del punto $x$ dall'origine $0$. Generalizzando, per due qualsiasi numeri reali $a$ e $b$, la quantità $|a - b|$ rappresenta la <strong>distanza</strong> tra $a$ e $b$ (che è simmetrica: $|a - b| = |b - a|$, non dipende dall'ordine dei due punti).</p>
<p>Questa interpretazione permette di risolvere in due secondi molti quesiti del TOLC-I senza aprire alcun caso algebrico! Per esempio, $|x - 3| \lt 2$ si legge: «l'insieme dei numeri $x$ che distano <em>meno</em> di $2$ dal punto $3$», ossia l'intervallo $(1, 5)$.</p>

<h3>3. Proprietà algebriche e legame con il quadrato</h3>
<p>Il valore assoluto si comporta molto bene con moltiplicazione, divisione ed elevamento a potenza: il modulo di un prodotto è il prodotto dei moduli, e il modulo di un quadrato coincide con il quadrato stesso ($|x|^2 = x^2$). Al contrario, <strong>non è additivo</strong>: in generale $|a + b| \neq |a| + |b|$. Vale invece la celebre <strong>disuguaglianza triangolare</strong>: $|a + b| \le |a| + |b|$ (l'uguaglianza si ha solo quando $a$ e $b$ sono concordi o almeno uno è nullo).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Valore assoluto di un numero reale</div>
  <p>Per ogni $x \in \mathbb{R}$, il <strong>valore assoluto</strong> (o modulo) di $x$ è definito da:</p>
  $$|x| = \begin{cases} x & \text{se } x \ge 0 \\ -x & \text{se } x \lt 0. \end{cases}$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Valore assoluto di un'espressione</div>
  <p>Data un'espressione algebrica $A(x)$ definita in un dominio $D \subseteq \mathbb{R}$:</p>
  $$|A(x)| = \begin{cases} A(x) & \text{se } A(x) \ge 0 \\ -A(x) & \text{se } A(x) \lt 0. \end{cases}$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Distanza euclidea sulla retta reale</div>
  <p>Dati due punti $a, b \in \mathbb{R}$, la loro <strong>distanza</strong> è il numero reale non negativo:</p>
  $$d(a, b) = |a - b| = |b - a|.$$
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Proprietà fondamentali del valore assoluto ($\forall a, b \in \mathbb{R}$)</div>
  <ul>
    <li><strong>Non negatività e annullamento:</strong> $|a| \ge 0$ sempre; inoltre $|a| = 0 \iff a = 0$.</li>
    <li><strong>Simmetria (parità):</strong> $|-a| = |a|$ e $|a - b| = |b - a|$.</li>
    <li><strong>Maggiorazione:</strong> $-|a| \le a \le |a|$.</li>
    <li><strong>Prodotto e quoziente:</strong> $|a \cdot b| = |a| \cdot |b|$; $\quad \left|\dfrac{a}{b}\right| = \dfrac{|a|}{|b|}$ (per $b \neq 0$).</li>
    <li><strong>Quadrato e radice quadrata:</strong> $|a|^2 = a^2$ e <strong>$\sqrt{a^2} = |a|$</strong> (identità cruciale per tutto il resto dell'algebra!).</li>
    <li><strong>Disuguaglianza triangolare:</strong> $|a + b| \le |a| + |b|$ (e forma inversa $\big||a| - |b|\big| \le |a - b|$).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Risoluzione rapida di forme elementari (con $k \in \mathbb{R}$)</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Forma</th>
          <th>Se $k \lt 0$</th>
          <th>Se $k = 0$</th>
          <th>Se $k \gt 0$</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>$|x - c| = k$</td>
          <td>Impossibile ($\varnothing$)</td>
          <td>$x = c$</td>
          <td>$x = c - k \;\lor\; x = c + k$</td>
        </tr>
        <tr>
          <td>$|x - c| \lt k$</td>
          <td>Impossibile ($\varnothing$)</td>
          <td>Impossibile ($\varnothing$)</td>
          <td>$c - k \lt x \lt c + k$ (intervallo interno)</td>
        </tr>
        <tr>
          <td>$|x - c| \le k$</td>
          <td>Impossibile ($\varnothing$)</td>
          <td>$x = c$</td>
          <td>$c - k \le x \le c + k$</td>
        </tr>
        <tr>
          <td>$|x - c| \gt k$</td>
          <td>Sempre vera ($\mathbb{R}$)</td>
          <td>$x \neq c$</td>
          <td>$x \lt c - k \;\lor\; x \gt c + k$ (intervalli esterni)</td>
        </tr>
        <tr>
          <td>$|x - c| \ge k$</td>
          <td>Sempre vera ($\mathbb{R}$)</td>
          <td>Sempre vera ($\mathbb{R}$)</td>
          <td>$x \le c - k \;\lor\; x \ge c + k$</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché $\sqrt{a^2} = |a|$ (e non semplicemente $a$)</div>
  <p>Per definizione, la radice quadrata aritmetica $\sqrt{y}$ (con $y \ge 0$) è l'<strong>unico numero reale non negativo</strong> il cui quadrato è $y$. Cerchiamo quindi l'unico numero $z \ge 0$ tale che $z^2 = a^2$:</p>
  <ul>
    <li>Il candidato $z = |a|$ verifica $|a| \ge 0$ (sempre!).</li>
    <li>Inoltre $|a|^2 = a^2$: se $a \ge 0$ si ha $a^2 = a^2$; se $a \lt 0$ si ha $(-a)^2 = a^2$.</li>
  </ul>
  <p>Per l'unicità della radice aritmetica segue $\sqrt{a^2} = |a|$. Ad esempio, per $a = -5$: $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5| \neq -5$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Disuguaglianza triangolare $|a + b| \le |a| + |b|$</div>
  <p>Sappiamo che $-|a| \le a \le |a|$ e $-|b| \le b \le |b|$ per qualsiasi $a, b \in \mathbb{R}$. Sommando membro a membro le due catene di disuguaglianze otteniamo:</p>
  $$-(|a| + |b|) \le a + b \le |a| + |b|.$$
  <p>Ma per qualsiasi numero reale $u$ e qualsiasi $k \ge 0$, vale l'equivalenza $-k \le u \le k \iff |u| \le k$. Applicandola con $u = a + b$ e $k = |a| + |b| \ge 0$ otteniamo subito:</p>
  $$|a + b| \le |a| + |b|. \quad \square$$
  <p><em>Condizione di uguaglianza:</em> elevando al quadrato entrambi i membri non negativi si ha $(a+b)^2 = (|a|+|b|)^2 \iff 2ab = 2|ab| \iff ab \ge 0$ (cioè $a$ e $b$ concordi o almeno uno nullo).</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Valutazione e scioglimento di un valore assoluto con radice</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola senza calcolatrice $|2 - \sqrt{5}| + |\sqrt{5} - 3|$.</p>
    <ol class="step-list">
      <li>Stimiamo il valore di $\sqrt{5}$: poiché $2^2 = 4 \lt 5 \lt 9 = 3^2$, abbiamo $2 \lt \sqrt{5} \lt 3$ (circa $2{,}236$).</li>
      <li>Determiniamo il segno del primo argomento: $2 - \sqrt{5} \lt 0$ (negativo!), quindi $|2 - \sqrt{5}| = -(2 - \sqrt{5}) = \sqrt{5} - 2$.</li>
      <li>Determiniamo il segno del secondo argomento: $\sqrt{5} - 3 \lt 0$ (negativo!), quindi $|\sqrt{5} - 3| = -(\sqrt{5} - 3) = 3 - \sqrt{5}$.</li>
      <li>Sommiamo i due risultati: $(\sqrt{5} - 2) + (3 - \sqrt{5}) = 1$.</li>
    </ol>
    <p><em>Nota geometrica:</em> è la somma della distanza tra $2$ e $\sqrt{5}$ e della distanza tra $\sqrt{5}$ e $3$: poiché $\sqrt{5}$ sta tra $2$ e $3$, la somma delle due distanze deve fare esattamente $3 - 2 = 1$!</p>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Semplificazione algebrica su un intervallo assegnato</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Sapendo che $x \lt -2$, semplifica l'espressione $E = |x + 2| - |3 - x| + \sqrt{x^2}$ eliminando tutti i simboli di modulo e radice.</p>
    <ol class="step-list">
      <li>Usiamo prima l'identità $\sqrt{x^2} = |x|$: $E = |x + 2| - |3 - x| + |x|$.</li>
      <li>Studiamo il segno di ciascun argomento nell'ipotesi $x \lt -2$:
        <ul>
          <li>$x + 2 \lt 0 \implies |x + 2| = -(x + 2) = -x - 2$.</li>
          <li>$3 - x \gt 5 \gt 0 \implies |3 - x| = 3 - x$.</li>
          <li>$x \lt -2 \lt 0 \implies |x| = -x$.</li>
        </ul>
      </li>
      <li>Sostituiamo facendo attenzione al segno meno davanti al secondo modulo:
      $$E = (-x - 2) - (3 - x) + (-x) = -x - 2 - 3 + x - x = -x - 5.$$</li>
      <li><strong>Controllo rapido:</strong> scegliamo un valore valido come $x = -4$. Originale: $|-2| - |7| + \sqrt{16} = 2 - 7 + 4 = -1$. Formula ottenuta: $-(-4) - 5 = 4 - 5 = -1$. Coincidono!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Risoluzione geometrica di $|x - 2| \le 3$ e $|2x + 4| \gt 6$</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Trova i valori di $x \in \mathbb{R}$ che soddisfano (a) $|x - 2| \le 3$ e (b) $|2x + 4| \gt 6$.</p>
    <ol class="step-list">
      <li><strong>Caso (a):</strong> $|x - 2| \le 3$ significa «distanza di $x$ dal punto $2$ al massimo $3$», ovvero $-3 \le x - 2 \le 3$. Sommando $2$ a tutti i membri otteniamo $-1 \le x \le 5$, cioè $x \in [-1, 5]$.</li>
      <li><strong>Caso (b):</strong> riscriviamo raccogliendo il coefficiente positivo $2$: $|2(x + 2)| = 2|x + 2| \gt 6 \implies |x + 2| \gt 3$.</li>
      <li>Leggiamolo come distanza dal punto $-2$: «distanza di $x$ da $-2$ strettamente maggiore di $3$». Ciò vale per $x \lt -2 - 3$ oppure $x \gt -2 + 3$, ossia $x \lt -5 \;\lor\; x \gt 1$, cioè $x \in (-\infty, -5) \cup (1, +\infty)$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 230" width="680" height="230" role="img" aria-label="Grafico cartesiano della funzione y = |x| e lettura di |x| <= 2">
    <!-- Grid -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="140" y1="30" x2="140" y2="195"></line>
      <line x1="190" y1="30" x2="190" y2="195"></line>
      <line x1="240" y1="30" x2="240" y2="195"></line>
      <line x1="290" y1="30" x2="290" y2="195"></line>
      <line x1="390" y1="30" x2="390" y2="195"></line>
      <line x1="440" y1="30" x2="440" y2="195"></line>
      <line x1="490" y1="30" x2="490" y2="195"></line>
      <line x1="540" y1="30" x2="540" y2="195"></line>
      <line x1="120" y1="145" x2="560" y2="145"></line>
      <line x1="120" y1="105" x2="560" y2="105"></line>
      <line x1="120" y1="65" x2="560" y2="65"></line>
    </g>

    <!-- Axes (origin at 340, 185; scale x=50px/unit, y=40px/unit) -->
    <line x1="115" y1="185" x2="575" y2="185" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="580,185 570,180 570,190" fill="#c9d1d9"></polygon>
    <text x="586" y="189" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#c9d1d9">x</text>

    <line x1="340" y1="205" x2="340" y2="22" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="340,17 335,27 345,27" fill="#c9d1d9"></polygon>
    <text x="350" y="25" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#c9d1d9">y</text>

    <!-- Horizontal line y = 2 -->
    <line x1="120" y1="105" x2="560" y2="105" stroke="#e3b341" stroke-width="1.8" stroke-dasharray="6,4"></line>
    <text x="564" y="109" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">y = 2</text>

    <!-- Vertical guides from intersections (-2, 2) and (2, 2) -->
    <line x1="240" y1="105" x2="240" y2="185" stroke="#39c5cf" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <line x1="440" y1="105" x2="440" y2="185" stroke="#39c5cf" stroke-width="1.5" stroke-dasharray="4,3"></line>

    <!-- Highlight interval [-2, 2] on x-axis -->
    <line x1="240" y1="185" x2="440" y2="185" stroke="#39c5cf" stroke-width="5" opacity="0.8"></line>
    <circle cx="240" cy="185" r="4.5" fill="#39c5cf"></circle>
    <circle cx="440" cy="185" r="4.5" fill="#39c5cf"></circle>

    <!-- Graph y = |x|: (-3.5, 3.5) -> (165, 45), (0,0) -> (340, 185), (3.5, 3.5) -> (515, 45) -->
    <polyline points="165,45 340,185 515,45" fill="none" stroke="#58a6ff" stroke-width="3"></polyline>
    <circle cx="240" cy="105" r="4" fill="#e3b341"></circle>
    <circle cx="440" cy="105" r="4" fill="#e3b341"></circle>

    <!-- Labels -->
    <text x="200" y="64" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="end">y = -x (x &lt; 0)</text>
    <text x="480" y="64" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff">y = x (x ≥ 0)</text>
    <g font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">
      <text x="240" y="203" font-weight="700" fill="#39c5cf">-2</text>
      <text x="290" y="203">-1</text>
      <text x="331" y="203">0</text>
      <text x="390" y="203">1</text>
      <text x="440" y="203" font-weight="700" fill="#39c5cf">2</text>
    </g>
    <text x="340" y="222" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">Soluzione di |x| ≤ 2 : intervallo [-2, 2]</text>
  </svg>
  <div class="visual-caption">Figura 1 — Grafico di $y = |x|$: simmetrico rispetto all'asse $y$, con vertice nell'origine $(0,0)$. I punti in cui il grafico sta sotto $y=2$ hanno ascissa in $[-2, 2]$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che $|-x| = x$ oppure che $-x$ sia sempre negativo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Per $x \lt 0$ il valore assoluto di $x$ non può essere $-x$ perché c'è il segno meno!».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il segno meno davanti a una variabile significa «l'opposto di». Se $x$ è negativo (es. $-3$), il suo opposto $-x = -(-3) = +3$ è positivo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre sostituendo un numero negativo concreto: se $x = -3$, allora $|x| = |-3| = 3 = -x$, mentre $|-x| = |x|$ (non $x$!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scrivere $\sqrt{x^2} = x$ ignorando i valori negativi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> semplificare $\sqrt{(x-3)^2} = x - 3$ per ogni $x \in \mathbb{R}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se $x = 1$, si otterrebbe $\sqrt{(-2)^2} = \sqrt{4} = 2$, mentre $x - 3 = -2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi sempre $\sqrt{(x-3)^2} = |x - 3|$ e sciogli il modulo solo dopo aver controllato il segno di $x - 3$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Spezzare il modulo di una somma come somma dei moduli</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $|x - 2| = |x| - 2$ oppure $|a + b| = |a| + |b|$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il modulo distribuisce su moltiplicazioni e divisioni, <em>non</em> su addizioni e sottrazioni. Per $x = 0$: $|0-2| = 2 \neq 0 - 2 = -2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda la disuguaglianza triangolare $|a+b| \le |a| + |b|$, e per sciogliere $|x - 2|$ studia il segno dell'intero argomento $x - 2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere l'intervallo di $|x| \lt k$ con quello di $|x| \gt k$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> risolvere $|x| \gt 3$ scrivendo $-3 \lt x \lt 3$, oppure $|x| \lt 3$ scrivendo $x \lt -3 \lor x \gt 3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si perde di vista il significato di distanza dall'origine.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> «minore» ($|x| \lt k$) significa <em>vicino</em> a $0$ $\to$ valori <strong>interni</strong> $(-k, k)$; «maggiore» ($|x| \gt k$) significa <em>lontano</em> da $0$ $\to$ valori <strong>esterni</strong> $(-\infty, -k) \cup (k, +\infty)$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Definizione a tratti: $|x| = x$ se $x \ge 0$, e $|x| = -x$ se $x \lt 0$. In particolare $|x| \ge 0$ sempre e $|x|=0 \iff x=0$.</li>
    <li>Significato geometrico: $|a - b|$ è la distanza tra $a$ e $b$ sulla retta reale.</li>
    <li>Identità chiave: $\sqrt{a^2} = |a|$ e $|a|^2 = a^2$; inoltre $|ab| = |a|\cdot|b|$ e $|a/b| = |a|/|b|$ ($b\neq 0$).</li>
    <li>Il modulo non è additivo: vale la disuguaglianza triangolare $|a+b| \le |a| + |b|$.</li>
    <li>Per $k \gt 0$: $|x-c| \lt k \iff c-k \lt x \lt c+k$ (valori interni); $|x-c| \gt k \iff x \lt c-k \lor x \gt c+k$ (valori esterni).</li>
    <li>Per $k \lt 0$: $|f(x)| = k$ e $|f(x)| \lt k$ sono <strong>impossibili</strong>; $|f(x)| \gt k$ è <strong>sempre vera</strong> (dove $f(x)$ è definita).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore esatto delle seguenti espressioni:</p><ol><li>$|-7| - |-3 + 8| + |{-2}\cdot(-4)|$</li><li>$|\sqrt{2} - 2| + |\pi - 3| - |1 - \sqrt{2}|$</li></ol>`,
      answer: String.raw`1) $10$; 2) $\pi - 2\sqrt{2}$.`,
      solution: String.raw`
<ol>
  <li>$|-7| = 7$; $|-3+8| = |5| = 5$; $|(-2)(-4)| = |8| = 8$. Risultato: $7 - 5 + 8 = 10$.</li>
  <li>Controlliamo i segni:
    <ul>
      <li>$\sqrt{2} \approx 1{,}41 \lt 2 \implies |\sqrt{2} - 2| = 2 - \sqrt{2}$.</li>
      <li>$\pi \approx 3{,}14 \gt 3 \implies |\pi - 3| = \pi - 3$.</li>
      <li>$1 \lt \sqrt{2} \implies |1 - \sqrt{2}| = \sqrt{2} - 1$.</li>
    </ul>
    Sostituiamo: $(2 - \sqrt{2}) + (\pi - 3) - (\sqrt{2} - 1) = 2 - \sqrt{2} + \pi - 3 - \sqrt{2} + 1 = \pi - 2\sqrt{2}$.
  </li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ le seguenti equazioni e disequazioni elementari:</p><ol><li>$|x - 4| = 6$</li><li>$|x + 1| \le 5$</li><li>$|x - 3| \lt -2$</li></ol>`,
      answer: String.raw`1) $x = -2 \lor x = 10$; 2) $[-6, 4]$; 3) $\varnothing$ (impossibile).`,
      solution: String.raw`
<ol>
  <li>$x - 4 = 6 \lor x - 4 = -6 \implies x = 10 \lor x = -2$.</li>
  <li>$-5 \le x + 1 \le 5$. Sottraendo $1$ a tutti i membri: $-6 \le x \le 4$, ossia $x \in [-6, 4]$.</li>
  <li>Un valore assoluto non può mai essere strettamente minore di un numero negativo ($-2$): la disequazione è <strong>impossibile</strong> ($S = \varnothing$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Semplifica l'espressione $E = \dfrac{|a|}{a} + \dfrac{|b|}{b}$ al variare dei segni di $a, b \in \mathbb{R}\setminus\{0\}$. Quali sono tutti i possibili valori che può assumere $E$?</p>`,
      answer: String.raw`$-2,\; 0,\; 2$.`,
      solution: String.raw`
<p>Ricordiamo che per ogni $t \in \mathbb{R}\setminus\{0\}$, il rapporto $\dfrac{|t|}{t}$ vale $+1$ se $t \gt 0$ e $-1$ se $t \lt 0$ (funzione <em>segno</em>).</p>
<ul>
  <li>Se $a \gt 0$ e $b \gt 0$: $E = 1 + 1 = 2$.</li>
  <li>Se $a$ e $b$ sono discordi ($a \gt 0, b \lt 0$ oppure $a \lt 0, b \gt 0$): $E = 1 + (-1) = 0$.</li>
  <li>Se $a \lt 0$ e $b \lt 0$: $E = -1 + (-1) = -2$.</li>
</ul>
<p>Quindi i soli valori possibili di $E$ sono $\{-2, 0, 2\}$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Riscrivi l'espressione $F(x) = |x + 1| - |2x - 4|$ senza valore assoluto, distinguendo opportunamente i tre intervalli individuati dagli zeri degli argomenti.</p>`,
      answer: String.raw`$x - 5$ per $x \lt -1$; $3x - 3$ per $-1 \le x \lt 2$; $-x + 5$ per $x \ge 2$.`,
      solution: String.raw`
<p>Gli argomenti si annullano in $x = -1$ (da $x+1=0$) e in $x = 2$ (da $2x-4=0$). Si individuano tre intervalli:</p>
<ol>
  <li><strong>Per $x \lt -1$:</strong> $x+1 \lt 0$ e $2x-4 \lt 0$.
  $$F(x) = -(x+1) - [-(2x-4)] = -x - 1 + 2x - 4 = x - 5.$$</li>
  <li><strong>Per $-1 \le x \lt 2$:</strong> $x+1 \ge 0$ e $2x-4 \lt 0$.
  $$F(x) = (x+1) - [-(2x-4)] = x + 1 + 2x - 4 = 3x - 3.$$</li>
  <li><strong>Per $x \ge 2$:</strong> $x+1 \gt 0$ e $2x-4 \ge 0$.
  $$F(x) = (x+1) - (2x-4) = x + 1 - 2x + 4 = -x + 5.$$</li>
</ol>
<p><em>Controllo di continuità nei punti di raccordo:</em> in $x = -1$, $x - 5 = -6$ e $3x - 3 = -6$. In $x = 2$, $3x - 3 = 3$ e $-x + 5 = 3$. Entrambi combaciano perfettamente!</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Se $x \lt 0$, a quale delle seguenti espressioni è uguale $\sqrt{4x^2} - |-3x|$?</p>`,
      options: [
        { label: "A", text: String.raw`$-x$` },
        { label: "B", text: String.raw`$x$` },
        { label: "C", text: String.raw`$5x$` },
        { label: "D", text: String.raw`$-5x$` },
        { label: "E", text: String.raw`$0$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Applichiamo rigorosamente la proprietà $\sqrt{a^2} = |a|$:</p>
$$\sqrt{4x^2} = \sqrt{(2x)^2} = |2x| = 2|x|, \qquad |-3x| = 3|x|.$$
<p>L'espressione diventa quindi $2|x| - 3|x| = -|x|$. Poiché per ipotesi $x \lt 0$, si ha $|x| = -x$, e sostituendo otteniamo:</p>
$$-|x| = -(-x) = x.$$
<p><strong>Controllo numerico rapido:</strong> per $x = -1$ si ha $\sqrt{4(-1)^2} - |-3(-1)| = \sqrt{4} - |3| = 2 - 3 = -1 = x$. La risposta esatta è <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($-x$):</strong> si ottiene sbagliando un segno quando si scioglie $|x| = -x$ dentro $-|x|$, oppure dimenticando il segno meno davanti al secondo termine.</li>
    <li><strong>C ($5x$) e D ($-5x$):</strong> si ottengono sommando $2|x| + 3|x|$ invece di sottrarre.</li>
    <li><strong>E ($0$):</strong> errore di chi confonde il modulo della costante ($2$ vs $3$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra i seguenti insiemi descrive tutte le soluzioni reali della disequazione $|2x - 1| \gt 5$?</p>`,
      options: [
        { label: "A", text: String.raw`$(-2, 3)$` },
        { label: "B", text: String.raw`$(-\infty, -2) \cup (3, +\infty)$` },
        { label: "C", text: String.raw`$(-\infty, -3) \cup (2, +\infty)$` },
        { label: "D", text: String.raw`$(3, +\infty)$` },
        { label: "E", text: String.raw`$(-\infty, -2] \cup [3, +\infty)$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Trattandosi di $|A(x)| \gt k$ con $k = 5 \gt 0$, le soluzioni sono esterne:</p>
$$2x - 1 \lt -5 \quad \lor \quad 2x - 1 \gt 5.$$
<p>Risolviamo entrambe le disequazioni lineari:</p>
<ul>
  <li>$2x - 1 \lt -5 \implies 2x \lt -4 \implies x \lt -2$.</li>
  <li>$2x - 1 \gt 5 \implies 2x \gt 6 \implies x \gt 3$.</li>
</ul>
<p>L'insieme soluzione è quindi $(-\infty, -2) \cup (3, +\infty)$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> è la soluzione della disequazione opposta $|2x - 1| \lt 5$.</li>
    <li><strong>C:</strong> inversione dei segni degli estremi ($-3$ e $2$ al posto di $-2$ e $3$).</li>
    <li><strong>D:</strong> dimentica il ramo negativo $2x - 1 \lt -5$.</li>
    <li><strong>E:</strong> include erroneamente gli estremi $-2$ e $3$ nonostante il simbolo stretto $\gt$.</li>
  </ul>
</div>
`
    }
  ]
};
