window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-02"] = {
  id: "m3-02",
  sections: {
    intro: String.raw`
<p><strong>Integrazione TOLC-I —</strong> Per comprendere davvero le trasformazioni dei grafici, la funzione logaritmica come inversa dell'esponenziale e il comportamento delle funzioni potenza, occorre padroneggiare un blocco di concetti strutturali che il TOLC-I testa direttamente in moltissimi quesiti: <strong>iniettività, suriettività, biiettività, parità/disparità, monotonia, composizione e funzione inversa</strong>.</p>
<p>Molte domande a risposta multipla chiedono ad esempio: «Quale tra queste funzioni è invertibile su $\mathbb{R}$?», «Qual è la funzione dispari?», oppure «Calcola $f(g(x))$ e il suo dominio». Dopo questa lezione saprai rispondere a ciascuna in modo rigoroso e veloce.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere funzioni iniettive, suriettive e biiettive e applicare il <strong>test della retta orizzontale</strong>.</li>
  <li>Verificare algebricamente e graficamente se una funzione è <strong>pari</strong>, <strong>dispari</strong> o né pari né dispari (ricordando il controllo preliminare sulla simmetria del dominio!).</li>
  <li>Definire funzioni crescenti, decrescenti e strettamente monotone su un intervallo.</li>
  <li>Calcolare la <strong>funzione composta</strong> $(f \circ g)(x) = f(g(x))$ e il suo esatto dominio naturale (notando che $f \circ g \neq g \circ f$!).</li>
  <li>Determinare la <strong>funzione inversa</strong> $f^{-1}$, il suo dominio/immagine e la sua simmetria rispetto alla bisettrice $y = x$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezione 3.1 (concetto di funzione, dominio naturale, immagine e test della retta verticale) e Lezione 1.1 (simmetria rispetto agli assi, all'origine e a $y = x$).</p>
`,
    theory: String.raw`
<h3>1. Iniettività, suriettività e biiettività</h3>
<p>Sia $f: A \to B$ una funzione:</p>
<ul>
  <li><strong>Iniettiva:</strong> elementi <em>distinti</em> del dominio hanno immagini <em>distinte</em> ($x_1 \neq x_2 \implies f(x_1) \neq f(x_2)$, oppure equivalentemente $f(x_1) = f(x_2) \implies x_1 = x_2$). Graficamente, <strong>ogni retta orizzontale</strong> $y = k$ interseca il grafico in <strong>al più un punto</strong> (<em>test della retta orizzontale</em>).</li>
  <li><strong>Suriettiva:</strong> l'immagine coincide con tutto il codominio $B$ ($\operatorname{Im}(f) = B$), cioè per ogni $y \in B$ esiste almeno un $x \in A$ tale che $f(x) = y$. Graficamente, ogni retta orizzontale $y = k$ (con $k \in B$) interseca il grafico in <strong>almeno un punto</strong>.</li>
  <li><strong>Biiettiva (o biunivoca):</strong> contemporaneamente iniettiva <em>e</em> suriettiva. Ogni retta orizzontale $y = k$ (con $k \in B$) interseca il grafico in <strong>esattamente un punto</strong>.</li>
</ul>
<p>Un risultato utilissimo: <strong>ogni funzione strettamente monotona (strettamente crescente o strettamente decrescente) è sempre iniettiva</strong>! Tuttavia il viceversa non vale in generale (una funzione non continua o a tratti può essere iniettiva senza essere monotona).</p>

<h3>2. Simmetrie: funzioni pari e dispari</h3>
<p>Prima ancora di controllare la formula, occorre verificare che il <strong>dominio $D_f$ sia simmetrico rispetto all'origine</strong> (cioè: se $x \in D_f$, allora anche $-x \in D_f$). Se il dominio non è simmetrico — come accade per $\sqrt{x}$ o $\ln x$ — la funzione è automaticamente <em>né pari né dispari</em>.</p>
<ul>
  <li><strong>Pari:</strong> per ogni $x \in D_f$, $f(-x) = f(x)$. Il grafico è simmetrico rispetto all'<strong>asse $y$</strong> (es. $x^2$, $|x|$, $\cos x$).</li>
  <li><strong>Dispari:</strong> per ogni $x \in D_f$, $f(-x) = -f(x)$. Il grafico è simmetrico rispetto all'<strong>origine $O$</strong> (es. $x^3$, $x$, $1/x$, $\sin x$). Se $0 \in D_f$, allora necessariamente $f(0) = 0$!</li>
</ul>
<p>La maggior parte delle funzioni (es. $f(x) = x^2 + x$ o $f(x) = e^x$) non è né pari né dispari.</p>

<h3>3. Monotonia</h3>
<p>Su un intervallo $I \subseteq D_f$, una funzione si dice:</p>
<ul>
  <li><strong>strettamente crescente</strong> se per ogni $x_1, x_2 \in I$ con $x_1 \lt x_2$ risulta $f(x_1) \lt f(x_2)$ (preserva il verso delle disuguaglianze!);</li>
  <li><strong>strettamente decrescente</strong> se per ogni $x_1, x_2 \in I$ con $x_1 \lt x_2$ risulta $f(x_1) \gt f(x_2)$ (inverte il verso delle disuguaglianze!).</li>
</ul>
<p>Questa proprietà è l'anima delle disequazioni esponenziali e logaritmiche del Modulo 5!</p>

<h3>4. Composizione di funzioni: $(f \circ g)(x) = f(g(x))$</h3>
<p>Date due funzioni $g$ e $f$, la <strong>funzione composta</strong> $f \circ g$ (si legge «$f$ composto $g$», oppure «$f$ di $g$ di $x$») si ottiene applicando <em>prima</em> la funzione interna $g$ a $x$ e <em>poi</em> la funzione esterna $f$ al risultato $g(x)$. L'ordine è fondamentale: in generale <strong>$f(g(x)) \neq g(f(x))$</strong>.</p>
<p>Anche il <strong>dominio di $f \circ g$</strong> va calcolato con rigore: un numero $x$ appartiene a $D_{f \circ g}$ se e solo se (1) $x \in D_g$ (esiste $g(x)$) <strong>e</strong> (2) $g(x) \in D_f$ (il risultato di $g$ è un ingresso valido per $f$).</p>

<h3>5. Funzione inversa $f^{-1}$</h3>
<p>Una funzione $f: A \to B$ ammette una <strong>funzione inversa</strong> $f^{-1}: B \to A$ se e solo se $f$ è <strong>biiettiva</strong> (se si restringe il codominio a $\operatorname{Im}(f)$, basta che $f$ sia <strong>iniettiva</strong>!). L'inversa «disfa» l'azione di $f$:</p>
$$f^{-1}(y) = x \iff f(x) = y$$
<p>Di conseguenza:</p>
<ul>
  <li>Il dominio di $f^{-1}$ coincide con l'immagine di $f$, e l'immagine di $f^{-1}$ coincide con il dominio di $f$.</li>
  <li>Valgono le identità $f^{-1}(f(x)) = x$ per ogni $x \in D_f$ e $f(f^{-1}(y)) = y$ per ogni $y \in \operatorname{Im}(f)$.</li>
  <li>Geometricamente, i punti $(x, y)$ del grafico di $f$ diventano i punti $(y, x)$ del grafico di $f^{-1}$: dunque <strong>il grafico di $f^{-1}$ è il simmetrico del grafico di $f$ rispetto alla bisettrice $y = x$</strong>!</li>
</ul>
<p>Attenzione alla notazione: $f^{-1}(x)$ indica la funzione inversa, <strong>non</strong> il reciproco $\dfrac{1}{f(x)}$!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Funzioni iniettiva, suriettiva, biiettiva</div>
  <p>Sia $f: A \to B$:</p>
  <ul>
    <li><strong>Iniettiva:</strong> $\forall x_1, x_2 \in A,\; f(x_1) = f(x_2) \implies x_1 = x_2$.</li>
    <li><strong>Suriettiva:</strong> $\forall y \in B,\; \exists x \in A : f(x) = y$ (ossia $\operatorname{Im}(f) = B$).</li>
    <li><strong>Biiettiva (invertibile):</strong> sia iniettiva sia suriettiva.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Funzione pari e funzione dispari</div>
  <p>Sia $f: D \to \mathbb{R}$ con $D$ <strong>simmetrico rispetto a $0$</strong> ($\forall x \in D \implies -x \in D$):</p>
  <ul>
    <li>$f$ è <strong>pari</strong> se $f(-x) = f(x)$ per ogni $x \in D$.</li>
    <li>$f$ è <strong>dispari</strong> se $f(-x) = -f(x)$ per ogni $x \in D$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Composizione e inversa</div>
  <ul>
    <li><strong>Composta:</strong> $(f \circ g)(x) = f(g(x))$, con dominio $D_{f \circ g} = \{x \in D_g \mid g(x) \in D_f\}$.</li>
    <li><strong>Inversa:</strong> se $f: A \to B$ è biiettiva, la funzione $f^{-1}: B \to A$ definita da $f^{-1}(y) = x \iff f(x) = y$ è la <strong>funzione inversa</strong> di $f$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Procedura operativa per trovare l'inversa $f^{-1}(x)$</div>
  <ol>
    <li>Verifica che $f$ sia iniettiva sul suo dominio (eventualmente restringendo il dominio, es. $x^2$ su $[0, +\infty)$).</li>
    <li>Scrivi $y = f(x)$ e risolvi l'equazione ricavando $x$ in funzione di $y$: $x = g(y)$.</li>
    <li>Scambia i nomi delle variabili ($x \leftrightarrow y$) per ottenere $y = f^{-1}(x) = g(x)$.</li>
    <li>Imposta $D_{f^{-1}} = \operatorname{Im}(f)$ e $\operatorname{Im}(f^{-1}) = D_f$.</li>
  </ol>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Algebra delle parità (su dominio simmetrico comune)</th>
        <th>Somma / Differenza</th>
        <th>Prodotto / Quoziente</th>
        <th>Composizione $f(g(x))$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Pari con Pari</td>
        <td>Pari</td>
        <td>Pari</td>
        <td>Pari</td>
      </tr>
      <tr>
        <td>Dispari con Dispari</td>
        <td>Dispari</td>
        <td><strong>Pari</strong> (come $(-)(-)=+$!)</td>
        <td>Dispari</td>
      </tr>
      <tr>
        <td>Pari con Dispari</td>
        <td>Né pari né dispari (se non nulle)</td>
        <td><strong>Dispari</strong> (come $(+)(-)=-$!)</td>
        <td><strong>Pari</strong> (sia $P(D)$ sia $D(P)$!)</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Funzione inversa di una funzione omografica</div>
  <p>Per $f(x) = \dfrac{ax + b}{cx + d}$ ($c \neq 0, ad - bc \neq 0$), isolando $x$ si ottiene rapidamente:</p>
  $$f^{-1}(x) = \frac{-dx + b}{cx - a}$$
  <p>con dominio $\mathbb{R}\setminus\{a/c\}$ e immagine $\mathbb{R}\setminus\{-d/c\}$ (esattamente asintoto orizzontale e verticale scambiati!).</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Ogni funzione strettamente monotona è iniettiva</div>
  <p>Supponiamo $f: I \to \mathbb{R}$ strettamente crescente su $I$. Prendiamo due elementi distinti qualsiasi $x_1, x_2 \in I$ con $x_1 \neq x_2$. Per la legge di tricotomia si ha o $x_1 \lt x_2$ o $x_2 \lt x_1$:</p>
  <ul>
    <li>se $x_1 \lt x_2$, per stretta crescenza segue $f(x_1) \lt f(x_2)$, dunque $f(x_1) \neq f(x_2)$;</li>
    <li>se $x_2 \lt x_1$, per stretta crescenza segue $f(x_2) \lt f(x_1)$, dunque $f(x_1) \neq f(x_2)$.</li>
  </ul>
  <p>In ogni caso $x_1 \neq x_2 \implies f(x_1) \neq f(x_2)$, cioè $f$ è iniettiva (e quindi invertibile sulla propria immagine!). La dimostrazione per una funzione strettamente decrescente è identica invertendo il segno delle disuguaglianze. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Se $f$ è dispari e $0 \in D_f$, allora $f(0) = 0$</div>
  <p>Poiché $f$ è dispari, per ogni $x \in D_f$ vale $f(-x) = -f(x)$. Sostituendo $x = 0$ (lecito perché $0 \in D_f$) otteniamo:</p>
  $$f(-0) = -f(0) \implies f(0) = -f(0) \implies 2f(0) = 0 \implies f(0) = 0.$$
  <p>Graficamente, ogni funzione dispari definita in $0$ passa necessariamente per l'origine $O(0, 0)$! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Perché i grafici di $f$ e $f^{-1}$ sono simmetrici rispetto a $y = x$</div>
  <p>Un punto $P(x_0, y_0)$ appartiene al grafico di $f$ se e solo se $y_0 = f(x_0)$. Per definizione di funzione inversa, ciò equivale esattamente a $x_0 = f^{-1}(y_0)$, il che significa che il punto $P'(y_0, x_0)$ appartiene al grafico di $f^{-1}$.</p>
  <p>Come abbiamo visto nella Lezione 1.1, la trasformazione $(x_0, y_0) \mapsto (y_0, x_0)$ è proprio la <strong>simmetria assiale rispetto alla bisettrice $y = x$</strong>. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Composizione $f \circ g$ e $g \circ f$ con dominio esatto</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Date $f(x) = \sqrt{x - 1}$ e $g(x) = x^2 + 2$, determina $(f \circ g)(x)$, $(g \circ f)(x)$ e i rispettivi domini naturali.</p>
    <ol class="step-list">
      <li><strong>Dominio delle singole funzioni:</strong> $D_f = [1, +\infty)$, $D_g = \mathbb{R}$.</li>
      <li><strong>$(f \circ g)(x) = f(g(x))$:</strong> sostituiamo $g(x)$ al posto della $x$ in $f$:
      $$f(g(x)) = \sqrt{(x^2 + 2) - 1} = \sqrt{x^2 + 1}.$$
      Condizione di dominio: $x \in D_g$ ($\mathbb{R}$) e $g(x) \in D_f \iff x^2 + 2 \ge 1 \iff x^2 \ge -1$ (sempre vera!). Quindi $D_{f \circ g} = \mathbb{R}$.</li>
      <li><strong>$(g \circ f)(x) = g(f(x))$:</strong> sostituiamo $f(x)$ al posto della $x$ in $g$:
      $$g(f(x)) = \big(\sqrt{x - 1}\big)^2 + 2 = (x - 1) + 2 = x + 1.$$
      <strong>Attenzione al dominio!</strong> Anche se la formula semplificata è $x + 1$, occorre prima che esista $f(x) = \sqrt{x - 1}$, ossia $x \ge 1$! Dunque $D_{g \circ f} = [1, +\infty)$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Verifica di parità e disparità</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Stabilisci se le seguenti funzioni sono pari, dispari o né pari né dispari: (a) $f(x) = \dfrac{x^3 - 2x}{x^2 + 1}$; (b) $g(x) = \dfrac{x^2 + 1}{x - 1}$.</p>
    <ol class="step-list">
      <li><strong>(a) $f(x) = \dfrac{x^3 - 2x}{x^2 + 1}$:</strong>
        <ul>
          <li>Dominio: $x^2 + 1 \neq 0 \implies D_f = \mathbb{R}$, simmetrico rispetto a $0$.</li>
          <li>Calcoliamo $f(-x)$:
          $$f(-x) = \frac{(-x)^3 - 2(-x)}{(-x)^2 + 1} = \frac{-x^3 + 2x}{x^2 + 1} = -\frac{x^3 - 2x}{x^2 + 1} = -f(x).$$</li>
          <li>Quindi $f$ è <strong>dispari</strong>. (Verifica rapida: numeratore dispari $\div$ denominatore pari = dispari!)</li>
        </ul>
      </li>
      <li><strong>(b) $g(x) = \dfrac{x^2 + 1}{x - 1}$:</strong>
        <ul>
          <li>Dominio: $D_g = \mathbb{R}\setminus\{1\}$. <strong>Non è simmetrico rispetto a $0$!</strong> (Infatti $-1 \in D_g$ ma $1 \notin D_g$.)</li>
          <li>Si può concludere subito, senza alcun calcolo, che $g$ è <strong>né pari né dispari</strong>!</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Calcolo della funzione inversa con dominio ristretto</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina l'espressione analitica, il dominio e l'immagine dell'inversa della funzione $f(x) = \dfrac{3x - 2}{x + 1}$.</p>
    <ol class="step-list">
      <li>Il dominio di $f$ è $D_f = \mathbb{R}\setminus\{-1\}$. Essendo una funzione omografica non degenere ($ad - bc = 3 - (-2) = 5 \neq 0$), è iniettiva e ha immagine $\operatorname{Im}(f) = \mathbb{R}\setminus\{3\}$ (l'asintoto orizzontale $y = 3$ non viene mai raggiunto).</li>
      <li>Poniamo $y = \dfrac{3x - 2}{x + 1}$ e ricaviamo $x$ in funzione di $y$:
      $$y(x + 1) = 3x - 2 \implies xy + y = 3x - 2 \implies x(y - 3) = -y - 2 \implies x = \frac{-y - 2}{y - 3} = \frac{y + 2}{3 - y}.$$</li>
      <li>Scambiamo le variabili $x$ e $y$:
      $$f^{-1}(x) = \frac{x + 2}{3 - x} \qquad \text{con } D_{f^{-1}} = \mathbb{R}\setminus\{3\},\; \operatorname{Im}(f^{-1}) = \mathbb{R}\setminus\{-1\}.$$</li>
      <li><strong>Verifica rapida:</strong> $f(0) = -2$; controlliamo $f^{-1}(-2) = \dfrac{-2 + 2}{3 - (-2)} = 0$. Perfetto!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 280" width="640" height="280" role="img" aria-label="Confronto grafico tra funzione pari (x^2), funzione dispari (x^3) e simmetria di una funzione con la sua inversa rispetto a y = x">
    <!-- Pannello 1: Pari -->
    <rect x="14" y="16" width="194" height="248" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="111" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Pari: f(-x) = f(x)</text>
    <line x1="32" y1="190" x2="190" y2="190" stroke="#9aa4b2" stroke-width="1.3"></line>
    <line x1="111" y1="226" x2="111" y2="52" stroke="#e3b341" stroke-width="1.6" stroke-dasharray="4,3"></line>
    <path d="M 48 64 Q 111 314 174 64" fill="none" stroke="#58a6ff" stroke-width="2.5"></path>
    <circle cx="72" cy="144.8" r="4" fill="#3fb950"></circle>
    <circle cx="150" cy="144.8" r="4" fill="#3fb950"></circle>
    <line x1="72" y1="144.8" x2="150" y2="144.8" stroke="#3fb950" stroke-width="1.2" stroke-dasharray="3,3"></line>
    <text x="111" y="248" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Simmetrica rispetto asse y</text>

    <!-- Pannello 2: Dispari -->
    <rect x="223" y="16" width="194" height="248" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="320" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">Dispari: f(-x) = −f(x)</text>
    <line x1="241" y1="140" x2="399" y2="140" stroke="#9aa4b2" stroke-width="1.3"></line>
    <line x1="320" y1="226" x2="320" y2="52" stroke="#9aa4b2" stroke-width="1.3"></line>
    <!-- y = x^3 scaled: O=(320,140), 1u=36px -> y_px = 140 - (x/36)^3 * 16 -->
    <polyline fill="none" stroke="#d2a8ff" stroke-width="2.5" stroke-linecap="round"
      points="256,228 268,195 280,171 292,155 304,145 312,141 320,140 328,139 336,135 348,125 360,109 372,85 384,52"></polyline>
    <circle cx="320" cy="140" r="4.2" fill="#e3b341"></circle>
    <circle cx="280" cy="171" r="4" fill="#3fb950"></circle>
    <circle cx="360" cy="109" r="4" fill="#3fb950"></circle>
    <line x1="280" y1="171" x2="360" y2="109" stroke="#3fb950" stroke-width="1.2" stroke-dasharray="3,3"></line>
    <text x="320" y="248" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Simmetrica rispetto origine O</text>

    <!-- Pannello 3: Funzione e inversa rispetto a y = x -->
    <rect x="432" y="16" width="194" height="248" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="529" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">Inversa: f e f⁻¹</text>
    <!-- O=(482, 196), scala 1u = 28px -->
    <line x1="448" y1="196" x2="612" y2="196" stroke="#9aa4b2" stroke-width="1.3"></line>
    <line x1="482" y1="226" x2="482" y2="52" stroke="#9aa4b2" stroke-width="1.3"></line>
    <!-- Bisettrice y = x -->
    <line x1="456" y1="222" x2="608" y2="70" stroke="#e3b341" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <text x="598" y="64" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#e3b341">y=x</text>
    <!-- f(x) = x^2 (x>=0): (0,0)(482,196), (1,1)(510,168), (1.5,2.25)(524,133), (2,4)(538,84), (2.25,5.06)(545,54) -->
    <polyline fill="none" stroke="#39c5cf" stroke-width="2.4" stroke-linecap="round"
      points="482,196 496,189 510,168 524,133 538,84 545,54"></polyline>
    <text x="550" y="66" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#39c5cf">x²</text>
    <!-- f^-1(x) = sqrt(x): (0,0)(482,196), (1,1)(510,168), (2.25,1.5)(545,154), (4,2)(594,140) -->
    <polyline fill="none" stroke="#3fb950" stroke-width="2.4" stroke-linecap="round"
      points="482,196 489,182 510,168 545,154 594,140"></polyline>
    <text x="596" y="133" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#3fb950">√x</text>
    <circle cx="510" cy="168" r="3.8" fill="#e3b341"></circle>
    <text x="529" y="248" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Simmetriche rispetto a y = x</text>
  </svg>
  <div class="visual-caption">Figura 1 — Riepilogo visivo delle tre simmetrie fondamentali: funzione pari (asse $y$), funzione dispari (origine $O$) e coppia funzione/inversa ($y = x$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere la funzione inversa $f^{-1}(x)$ con il reciproco $\frac{1}{f(x)}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che l'inversa di $f(x) = 2x + 1$ sia $f^{-1}(x) = \dfrac{1}{2x + 1}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'esponente $-1$ sulla lettera $f$ indica la funzione che annulla l'effetto di $f$ tramite composizione ($f^{-1}(f(x)) = x$), <em>non</em> tramite moltiplicazione ($f(x)\cdot \frac{1}{f(x)} = 1$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> poni $y = 2x + 1$, isola $x = \dfrac{y - 1}{2}$, poi scambia le lettere: $f^{-1}(x) = \dfrac{x - 1}{2}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Controllare la parità senza verificare la simmetria del dominio</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che $f(x) = x^2$ definita su $[-2, 5]$ è pari, perché $(-x)^2 = x^2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = 4 \in D_f$ il valore $f(-4)$ non è neppure definito! L'identità $f(-x) = f(x)$ deve valere per <em>ogni</em> $x \in D_f$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre come passo 1 se $D_f$ è simmetrico rispetto a $0$; se non lo è, la funzione è immediatamente né pari né dispari.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare l'ordine della composizione ($f \circ g$ vs $g \circ f$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare $(f \circ g)(2)$ sostituendo prima $2$ in $f$ e poi il risultato in $g$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la composizione di funzioni <strong>non è commutativa</strong>: si legge da destra verso sinistra (prima si applica la funzione più vicina a $x$, cioè $g$!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riscrivi sempre $(f \circ g)(x)$ come $f\big(g(x)\big)$ con le parentesi esplicite, e valuta partendo dall'interno.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare il dominio della funzione interna in $g(f(x))$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $f(x) = \sqrt{x}$ e $g(x) = x^2$, scrivere $(g \circ f)(x) = (\sqrt{x})^2 = x$ con dominio $\mathbb{R}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se $x = -3$, l'espressione originale $(\sqrt{-3})^2$ non esiste in $\mathbb{R}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> imponi sempre $x \in D_f$ <em>prima</em> di semplificare: qui $(\sqrt{x})^2 = x$ soltanto per $x \in [0, +\infty)$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Iniettiva:</strong> $x_1 \neq x_2 \implies f(x_1) \neq f(x_2)$ (test retta orizzontale: al più 1 punto). Ogni funzione strettamente monotona è iniettiva.</li>
    <li><strong>Suriettiva:</strong> $\operatorname{Im}(f) = B$ (almeno 1 punto). <strong>Biiettiva:</strong> sia iniettiva sia suriettiva (esattamente 1 punto) $\iff$ invertibile.</li>
    <li><strong>Pari:</strong> $D_f$ simmetrico e $f(-x) = f(x)$ (asse $y$). <strong>Dispari:</strong> $D_f$ simmetrico e $f(-x) = -f(x)$ (origine $O$; se $0 \in D_f$, $f(0) = 0$).</li>
    <li><strong>Composta:</strong> $(f \circ g)(x) = f(g(x))$, in generale $f \circ g \neq g \circ f$; dominio $D_{f \circ g} = \{x \in D_g \mid g(x) \in D_f\}$.</li>
    <li><strong>Inversa $f^{-1}$:</strong> $f^{-1}(y) = x \iff f(x) = y$ (<em>non</em> è $1/f(x)$!). Dominio e immagine si scambiano; il grafico è simmetrico a quello di $f$ rispetto alla bisettrice $y = x$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Stabilisci se ciascuna delle seguenti funzioni (considerate sul proprio dominio naturale) è pari, dispari o né pari né dispari: (a) $f(x) = x^4 - 3x^2 + 1$; (b) $g(x) = x^5 + 2x$; (c) $h(x) = x^3 + x^2$.</p>`,
      answer: String.raw`(a) pari; (b) dispari; (c) né pari né dispari.`,
      solution: String.raw`
<p>Tutte e tre sono polinomi, quindi hanno dominio $\mathbb{R}$ (simmetrico rispetto a $0$).</p>
<ol>
  <li><strong>(a)</strong> $f(-x) = (-x)^4 - 3(-x)^2 + 1 = x^4 - 3x^2 + 1 = f(x) \implies$ <strong>pari</strong>.</li>
  <li><strong>(b)</strong> $g(-x) = (-x)^5 + 2(-x) = -x^5 - 2x = -(x^5 + 2x) = -g(x) \implies$ <strong>dispari</strong>.</li>
  <li><strong>(c)</strong> $h(-x) = -x^3 + x^2$, che non è uguale né a $h(x) = x^3 + x^2$ né a $-h(x) = -x^3 - x^2 \implies$ <strong>né pari né dispari</strong>.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Date le funzioni $f(x) = 3x - 2$ e $g(x) = x^2 + 1$, calcola: (a) $(f \circ g)(2)$; (b) $(g \circ f)(2)$; (c) l'espressione analitica di $f^{-1}(x)$.</p>`,
      answer: String.raw`(a) $13$; (b) $17$; (c) $f^{-1}(x) = \dfrac{x + 2}{3}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> $g(2) = 2^2 + 1 = 5 \implies f(g(2)) = f(5) = 3(5) - 2 = 13$.</li>
  <li><strong>(b)</strong> $f(2) = 3(2) - 2 = 4 \implies g(f(2)) = g(4) = 4^2 + 1 = 17$. (Conferma che $f \circ g \neq g \circ f$!)</li>
  <li><strong>(c)</strong> Da $y = 3x - 2$ ricaviamo $3x = y + 2 \implies x = \dfrac{y + 2}{3}$. Scambiando $x$ e $y$: $f^{-1}(x) = \dfrac{x + 2}{3}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Considera $f(x) = x^2 - 4x + 5$ definita su tutto $\mathbb{R}$. (a) Stabilisci se $f: \mathbb{R} \to \mathbb{R}$ è iniettiva e/o suriettiva e trova $\operatorname{Im}(f)$. (b) Su quale intervallo $[a, +\infty)$ è possibile restringere il dominio affinché $f$ risulti iniettiva e crescente? Scrivi l'inversa su tale restrizione.</p>`,
      answer: String.raw`(a) Né iniettiva né suriettiva, $\operatorname{Im}(f) = [1, +\infty)$; (b) $x \in [2, +\infty)$, $f^{-1}(x) = 2 + \sqrt{x - 1}$ con dominio $[1, +\infty)$.`,
      solution: String.raw`
<ol>
  <li>Completiamo il quadrato: $f(x) = (x - 2)^2 + 1$. È una parabola con concavità verso l'alto e vertice $V(2, 1)$.</li>
  <li><strong>(a)</strong> Non è iniettiva (ad es. $f(1) = f(3) = 2$); la sua immagine è $[1, +\infty) \neq \mathbb{R}$, quindi non è nemmeno suriettiva su $\mathbb{R}$.</li>
  <li><strong>(b)</strong> A destra del vertice, cioè per $x \in [2, +\infty)$, la parabola è strettamente crescente e dunque iniettiva! Isoliamo $x$ da $y = (x - 2)^2 + 1$ ($y \ge 1$):
  $$(x - 2)^2 = y - 1 \implies x - 2 = \pm\sqrt{y - 1}.$$
  Poiché abbiamo imposto $x \ge 2$, vale $x - 2 \ge 0$, quindi va scelto il segno <strong>$+$</strong>: $x = 2 + \sqrt{y - 1}$. Scambiando le variabili: $f^{-1}(x) = 2 + \sqrt{x - 1}$, con dominio $[1, +\infty)$ e immagine $[2, +\infty)$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Date $f(x) = \ln(x)$ e $g(x) = 4 - x^2$, determina l'espressione analitica e il dominio naturale sia di $f \circ g$ sia di $g \circ f$.</p>`,
      answer: String.raw`$(f \circ g)(x) = \ln(4 - x^2)$ con $D = (-2, 2)$; $(g \circ f)(x) = 4 - (\ln x)^2$ con $D = (0, +\infty)$.`,
      solution: String.raw`
<ol>
  <li>Sappiamo che $D_f = (0, +\infty)$ e $D_g = \mathbb{R}$.</li>
  <li><strong>$f \circ g$:</strong> $(f \circ g)(x) = \ln(4 - x^2)$. Dominio: $x \in \mathbb{R}$ e $g(x) \in (0, +\infty) \iff 4 - x^2 \gt 0 \iff -2 \lt x \lt 2$, cioè $D_{f \circ g} = (-2, 2)$.</li>
  <li><strong>$g \circ f$:</strong> $(g \circ f)(x) = 4 - (\ln x)^2$. Dominio: $x \in D_f = (0, +\infty)$ e $f(x) \in \mathbb{R}$ (sempre vera!), quindi $D_{g \circ f} = (0, +\infty)$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti funzioni $f: \mathbb{R} \to \mathbb{R}$ è <strong>biiettiva</strong> (sia iniettiva sia suriettiva su tutto $\mathbb{R}$)?</p>`,
      options: [
        { label: "A", text: String.raw`$f(x) = x^2 + 1$` },
        { label: "B", text: String.raw`$f(x) = |x|$` },
        { label: "C", text: String.raw`$f(x) = x^3 + x$` },
        { label: "D", text: String.raw`$f(x) = e^x$` },
        { label: "E", text: String.raw`$f(x) = \dfrac{1}{x^2 + 1}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>In <strong>C</strong>, sia $x^3$ sia $x$ sono funzioni strettamente crescenti su tutto $\mathbb{R}$: la loro somma $f(x) = x^3 + x$ è dunque strettamente crescente (quindi <strong>iniettiva</strong>) e assume tutti i valori da $-\infty$ a $+\infty$ (quindi <strong>suriettiva</strong> su $\mathbb{R}$). Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($x^2 + 1$):</strong> funzione pari $\implies$ né iniettiva ($f(-1)=f(1)$) né suriettiva ($\operatorname{Im} = [1, +\infty)$).</li>
    <li><strong>B ($|x|$):</strong> funzione pari $\implies$ né iniettiva né suriettiva ($\operatorname{Im} = [0, +\infty)$).</li>
    <li><strong>D ($e^x$):</strong> è iniettiva, ma <strong>non è suriettiva</strong> su $\mathbb{R}$ perché la sua immagine è solo $(0, +\infty)$ (non assume mai valori $\le 0$!).</li>
    <li><strong>E ($\frac{1}{x^2+1}$):</strong> pari e limitata in $(0, 1]$, né iniettiva né suriettiva.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Sia $f: \mathbb{R} \to \mathbb{R}$ una funzione <strong>dispari</strong>. Quale delle seguenti funzioni è <strong>sicuramente pari</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$g(x) = f(x) + 1$` },
        { label: "B", text: String.raw`$g(x) = x + f(x)$` },
        { label: "C", text: String.raw`$g(x) = x \cdot [f(x)]^2$` },
        { label: "D", text: String.raw`$g(x) = f(x^2)$` },
        { label: "E", text: String.raw`$g(x) = f(x) \cdot |x| + x$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Testiamo $g(-x)$ per la risposta <strong>D</strong>:</p>
$$g(-x) = f\big((-x)^2\big) = f(x^2) = g(x)!$$
<p>Non serve neppure sapere che $f$ sia dispari: la composizione di qualsiasi funzione con una funzione pari interna ($x^2$) è <strong>sempre pari</strong>! Risposta corretta: <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($f(x) + 1$):</strong> $g(-x) = -f(x) + 1 \neq f(x) + 1$ (somma dispari + pari = né pari né dispari).</li>
    <li><strong>B ($x + f(x)$):</strong> somma di due dispari = <em>dispari</em>.</li>
    <li><strong>C ($x \cdot [f(x)]^2$):</strong> prodotto tra $x$ (dispari) e $[f(x)]^2$ (pari) = <em>dispari</em>!</li>
    <li><strong>E ($f(x)|x| + x$):</strong> sia $f(x)|x|$ (dispari $\cdot$ pari) sia $x$ sono dispari, quindi la loro somma è <em>dispari</em>.</li>
  </ul>
</div>
`
    }
  ]
};
