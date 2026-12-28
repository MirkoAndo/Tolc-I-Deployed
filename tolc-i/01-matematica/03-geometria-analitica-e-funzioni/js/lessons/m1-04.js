window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-04"] = {
  id: "m1-04",
  sections: {
    intro: String.raw`
<p>Il coefficiente angolare $m$ è il «motore geometrico» della retta: racchiude in un solo numero la sua inclinazione, il verso di crescita o decrescita e il modo in cui interagisce con tutte le altre rette del piano. In questa lezione completiamo lo studio delle rette analizzando parallelismo, perpendicolarità, sistemi lineari di intersezione, distanza punto-retta e asse di un segmento.</p>
<p>Nel TOLC-I questi concetti sono protagonisti assoluti: dai quesiti sulla retta perpendicolare passante per un punto fino alla distanza di un vertice da una retta per calcolare l'altezza di un triangolo o la condizione di tangenza di una circonferenza.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Interpretare geometricamente il coefficiente angolare $m = \frac{\Delta y}{\Delta x}$ (pendenza, segno, angolo di inclinazione $\tan\alpha$).</li>
  <li>Applicare le condizioni di parallelismo ($m_1 = m_2$) e di perpendicolarità ($m_1 m_2 = -1$), inclusi i casi con rette orizzontali e verticali.</li>
  <li>Classificare la posizione reciproca di due rette (incidenti, parallele distinte, coincidenti) tramite forma esplicita o determinante del sistema lineare $2 \times 2$.</li>
  <li>Calcolare la distanza di un punto da una retta e scrivere l'equazione dell'asse di un segmento.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 1.2 (distanza tra due punti, punto medio) e 1.3 (forma implicita ed esplicita della retta, retta per un punto o due punti). Utile conoscere la risoluzione dei sistemi lineari $2 \times 2$.</p>
`,
    theory: String.raw`
<h3>1. Significato geometrico del coefficiente angolare</h3>
<p>Data una retta non verticale $y = mx + q$ e due suoi punti distinti $A(x_1, y_1)$ e $B(x_2, y_2)$, il coefficiente angolare è il rapporto incrementale costante:</p>
$$m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\Delta y}{\Delta x}$$
<p>In termini pratici, $m$ dice <strong>di quanto varia $y$ ogni volta che $x$ aumenta di $1$ unità</strong>:</p>
<ul>
  <li>se $m \gt 0$, la retta è <em>crescente</em> (sale andando da sinistra verso destra) e forma un angolo acuto con il semiasse positivo delle $x$;</li>
  <li>se $m \lt 0$, la retta è <em>decrescente</em> (scende andando da sinistra verso destra) e forma un angolo ottuso con il semiasse positivo delle $x$;</li>
  <li>se $m = 0$, la retta è <em>orizzontale</em>;</li>
  <li>maggiore è $|m|$, più la retta è <strong>ripida</strong> (vicina alla verticale).</li>
</ul>
<p>In trigonometria si dimostra inoltre che $m = \tan \alpha$, dove $\alpha \in [0^\circ, 180^\circ) \setminus \{90^\circ\}$ è l'angolo orientato in senso antiorario formato dalla retta con il semiasse positivo delle $x$ (es. $\alpha = 45^\circ \Rightarrow m = 1$; $\alpha = 135^\circ \Rightarrow m = -1$; $\alpha = 60^\circ \Rightarrow m = \sqrt{3}$).</p>

<h3>2. Parallelismo e perpendicolarità</h3>
<p>Siano $r_1: y = m_1 x + q_1$ e $r_2: y = m_2 x + q_2$ due rette non verticali:</p>
<ul>
  <li><strong>Parallelismo:</strong> $r_1 \parallel r_2 \iff m_1 = m_2$. Più precisamente, se $q_1 \neq q_2$ sono <em>parallele distinte</em> (nessun punto in comune); se $q_1 = q_2$ sono <em>coincidenti</em> (infiniti punti in comune). Anche due rette verticali $x = k_1$ e $x = k_2$ sono tra loro parallele.</li>
  <li><strong>Perpendicolarità:</strong> $r_1 \perp r_2 \iff m_1 \cdot m_2 = -1$, cioè $m_2 = -\dfrac{1}{m_1}$ (l'<strong>antireciproco</strong>: si inverte la frazione e si cambia il segno). Attenzione al caso speciale: una retta orizzontale ($y = k$, $m = 0$) è perpendicolare a una retta verticale ($x = h$, $m$ non definito).</li>
</ul>

<h3>3. Posizione reciproca e intersezione tra due rette</h3>
<p>Trovare i punti comuni a due rette $r_1: a_1 x + b_1 y + c_1 = 0$ e $r_2: a_2 x + b_2 y + c_2 = 0$ equivale a risolvere il sistema lineare $2 \times 2$ formato dalle loro equazioni. Possono verificarsi esattamente tre casi:</p>
<ul>
  <li><strong>Rette incidenti</strong> (sistema <em>determinato</em>): esattamente una soluzione $P(x_P, y_P)$. Accade quando $m_1 \neq m_2$, oppure in forma implicita $a_1 b_2 - a_2 b_1 \neq 0$.</li>
  <li><strong>Rette parallele distinte</strong> (sistema <em>impossibile</em>): nessuna soluzione. Accade quando $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} \neq \dfrac{c_1}{c_2}$ (stesso $m$, diverso $q$).</li>
  <li><strong>Rette coincidenti</strong> (sistema <em>indeterminato</em>): infinite soluzioni (l'intera retta). Accade quando $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$ (coefficienti proporzionali).</li>
</ul>

<h3>4. Distanza punto-retta e asse di un segmento</h3>
<p>La <strong>distanza</strong> di un punto $P(x_0, y_0)$ da una retta $r$ è la lunghezza del segmento perpendicolare $PH$, dove $H$ è la proiezione ortogonale di $P$ su $r$. Fortunatamente non serve trovare ogni volta le coordinate di $H$: se la retta è scritta in <strong>forma implicita</strong> $ax + by + c = 0$, vale la celebre formula compatta:</p>
$$d(P, r) = \frac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}}$$
<p>Infine, l'<strong>asse di un segmento</strong> $AB$ è la retta perpendicolare ad $AB$ passante per il suo punto medio $M$. Equivalentemente, come luogo geometrico, è l'insieme di tutti i punti $P(x, y)$ equidistanti dagli estremi $A$ e $B$ ($PA = PB \iff PA^2 = PB^2$).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Coefficiente angolare (pendenza)</div>
  <p>Per ogni retta non verticale passante per due punti distinti $A(x_1, y_1)$ e $B(x_2, y_2)$, si definisce <strong>coefficiente angolare</strong> il numero reale $m = \dfrac{y_2 - y_1}{x_2 - x_1}$, indipendente dalla coppia di punti scelta sulla retta.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Distanza di un punto da una retta</div>
  <p>Dati un punto $P$ e una retta $r$, la <strong>distanza punto-retta</strong> $d(P, r)$ è la minima distanza tra $P$ e un punto variabile $Q \in r$. Essa viene raggiunta unicamente nel piede $H$ della perpendicolare condotta da $P$ a $r$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Asse di un segmento</div>
  <p>L'<strong>asse</strong> del segmento $AB$ è la retta perpendicolare al segmento nel suo punto medio $M$. Coincide con il luogo geometrico dei punti $P$ del piano equidistanti da $A$ e da $B$: $\{P \in \mathbb{R}^2 \mid PA = PB\}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Proiezione ortogonale</div>
  <p>La <strong>proiezione ortogonale</strong> $H$ di un punto $P$ su una retta $r$ è l'unico punto di intersezione tra la retta $r$ e la retta perpendicolare a $r$ passante per $P$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Parallelismo e perpendicolarità</div>
  <ul>
    <li><strong>Forma esplicita ($y = m_1 x + q_1$, $y = m_2 x + q_2$):</strong>
      $$r_1 \parallel r_2 \iff m_1 = m_2, \qquad r_1 \perp r_2 \iff m_1 \cdot m_2 = -1 \iff m_2 = -\frac{1}{m_1}$$</li>
    <li><strong>Forma implicita ($a_1 x + b_1 y + c_1 = 0$, $a_2 x + b_2 y + c_2 = 0$, valida anche con rette verticali!):</strong>
      $$r_1 \parallel r_2 \iff a_1 b_2 - a_2 b_1 = 0, \qquad r_1 \perp r_2 \iff a_1 a_2 + b_1 b_2 = 0$$</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Distanza punto-retta e distanza tra due rette parallele</div>
  <p>Con $P(x_0, y_0)$ e $r: ax + by + c = 0$ (obbligatoriamente in <strong>forma implicita</strong> con $a, b$ non entrambi nulli):</p>
  $$d(P, r) = \frac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}}$$
  <p>Se $r_1: ax + by + c_1 = 0$ e $r_2: ax + by + c_2 = 0$ sono parallele (<em>stessi</em> coefficienti $a$ e $b$!), la loro distanza è:</p>
  $$d(r_1, r_2) = \frac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$$
  <p><em>Caso particolare:</em> se $r$ è data in forma esplicita $y = mx + q$, prima riscrivila come $mx - y + q = 0$, ottenendo $d(P, r) = \dfrac{|m x_0 - y_0 + q|}{\sqrt{m^2 + 1}}$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Posizione reciproca di $r_1$ e $r_2$</th>
        <th>Sistema $2 \times 2$</th>
        <th>Condizione esplicita</th>
        <th>Condizione implicita (con $a_2, b_2, c_2 \neq 0$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Incidenti (1 punto comune)</td>
        <td>Determinato</td>
        <td>$m_1 \neq m_2$</td>
        <td>$\dfrac{a_1}{a_2} \neq \dfrac{b_1}{b_2}$ (ovvero $a_1 b_2 - a_2 b_1 \neq 0$)</td>
      </tr>
      <tr>
        <td>Parallele distinte (0 punti)</td>
        <td>Impossibile</td>
        <td>$m_1 = m_2 \;\land\; q_1 \neq q_2$</td>
        <td>$\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} \neq \dfrac{c_1}{c_2}$</td>
      </tr>
      <tr>
        <td>Coincidenti ($\infty$ punti)</td>
        <td>Indeterminato</td>
        <td>$m_1 = m_2 \;\land\; q_1 = q_2$</td>
        <td>$\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Condizione di perpendicolarità $m_1 \cdot m_2 = -1$</div>
  <p>Poiché il parallelismo conserva gli angoli, possiamo traslare entrambe le rette nell'origine senza cambiare i coefficienti angolari: consideriamo $r_1: y = m_1 x$ e $r_2: y = m_2 x$ (con $m_1, m_2 \neq 0$).</p>
  <p>Prendiamo i punti $A(1, m_1) \in r_1$ e $B(1, m_2) \in r_2$ aventi entrambi ascissa $1$. Le rette $r_1$ e $r_2$ sono perpendicolari in $O(0,0)$ se e solo se il triangolo $AOB$ è rettangolo in $O$, ossia (per il teorema di Pitagora e il suo inverso) se e solo se $OA^2 + OB^2 = AB^2$:</p>
  $$(1^2 + m_1^2) + (1^2 + m_2^2) = (1 - 1)^2 + (m_2 - m_1)^2$$
  $$2 + m_1^2 + m_2^2 = m_2^2 - 2 m_1 m_2 + m_1^2$$
  <p>Semplificando $m_1^2 + m_2^2$ da entrambi i membri si ottiene $2 = -2 m_1 m_2$, da cui dividendo per $-2$: <strong>$m_1 m_2 = -1$</strong>. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula della distanza punto-retta (via triangolo rettangolo)</div>
  <p>Siano $P(x_0, y_0)$ e $r: ax + by + c = 0$ con $a \neq 0$ e $b \neq 0$. (Se $a = 0$, $r$ è $y = -c/b$ e $d = |y_0 + c/b| = |by_0 + c|/|b|$, che coincide con la formula; analogo per $b = 0$.)</p>
  <p>Se $P \in r$, allora $ax_0 + by_0 + c = 0$ e $d = 0$. Se $P \notin r$, tracciamo da $P$ la parallela all'asse $y$ che incontra $r$ in $Q\!\left(x_0, -\frac{ax_0 + c}{b}\right)$ e la parallela all'asse $x$ che incontra $r$ in $R\!\left(-\frac{by_0 + c}{a}, y_0\right)$.</p>
  <p>Il triangolo $PQR$ è rettangolo in $P$, con cateti:</p>
  $$PQ = \left|y_0 + \frac{ax_0 + c}{b}\right| = \frac{|ax_0 + by_0 + c|}{|b|}, \qquad PR = \frac{|ax_0 + by_0 + c|}{|a|}$$
  <p>Chiamiamo $N = |ax_0 + by_0 + c|$. L'ipotenusa vale:</p>
  $$QR = \sqrt{PQ^2 + PR^2} = N\sqrt{\frac{1}{b^2} + \frac{1}{a^2}} = \frac{N\sqrt{a^2 + b^2}}{|ab|}$$
  <p>La distanza $d = PH$ è l'altezza relativa all'ipotenusa $QR$, quindi $d = \dfrac{PQ \cdot PR}{QR}$:</p>
  $$d = \frac{\frac{N}{|b|} \cdot \frac{N}{|a|}}{\frac{N\sqrt{a^2 + b^2}}{|ab|}} = \frac{N}{\sqrt{a^2 + b^2}} = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}. \quad \square$$
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Retta parallela e retta perpendicolare passanti per un punto</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Data la retta $r: 2x - 3y + 6 = 0$ e il punto $P(4, -1)$, determina: (a) la retta $s$ parallela a $r$ passante per $P$; (b) la retta $t$ perpendicolare a $r$ passante per $P$.</p>
    <ol class="step-list">
      <li>Ricaviamo il coefficiente angolare di $r$: $m_r = -\dfrac{2}{-3} = \dfrac{2}{3}$.</li>
      <li><strong>Retta parallela $s$:</strong> ha stesso coefficiente angolare $m_s = m_r = \dfrac{2}{3}$ e passa per $P(4, -1)$:
      $$y + 1 = \frac{2}{3}(x - 4) \implies 3y + 3 = 2x - 8 \implies 2x - 3y - 11 = 0.$$</li>
      <li><strong>Retta perpendicolare $t$:</strong> ha coefficiente angolare antireciproco $m_t = -\dfrac{1}{m_r} = -\dfrac{3}{2}$ e passa per $P(4, -1)$:
      $$y + 1 = -\frac{3}{2}(x - 4) \implies 2y + 2 = -3x + 12 \implies 3x + 2y - 10 = 0.$$</li>
      <li><em>Verifica rapida con la forma implicita:</em> in $s$ i coefficienti di $x, y$ restano $(2, -3)$; in $t$ si scambiano cambiando un segno $(3, 2)$, e $2(3) + (-3)(2) = 0$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Intersezione, distanza punto-retta e distanza tra parallele</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Date le rette $r_1: y = 2x + 1$ e $r_2: x + y - 7 = 0$: (a) trova il loro punto di intersezione $A$; (b) calcola la distanza di $P(3, 2)$ da $r_1$; (c) trova la distanza tra $r_1$ e la retta parallela $r_3: 4x - 2y + 10 = 0$.</p>
    <ol class="step-list">
      <li><strong>Intersezione $A$:</strong> sostituiamo $y = 2x + 1$ in $r_2$:
      $$x + (2x + 1) - 7 = 0 \implies 3x = 6 \implies x = 2 \implies y = 2(2) + 1 = 5.$$
      Quindi $A(2, 5)$.</li>
      <li><strong>Distanza $d(P, r_1)$:</strong> riscriviamo $r_1$ in forma implicita $2x - y + 1 = 0$ e applichiamo la formula con $P(3, 2)$:
      $$d(P, r_1) = \frac{|2(3) - 1(2) + 1|}{\sqrt{2^2 + (-1)^2}} = \frac{|6 - 2 + 1|}{\sqrt{5}} = \frac{5}{\sqrt{5}} = \sqrt{5}.$$</li>
      <li><strong>Distanza $d(r_1, r_3)$:</strong> prima <em>dividiamo</em> $r_3$ per $2$ per ottenere gli stessi coefficienti $a, b$ di $r_1$ ($2x - y + 1 = 0$):
      $$r_3: 2x - y + 5 = 0.$$
      Ora possiamo applicare la formula tra parallele:
      $$d(r_1, r_3) = \frac{|5 - 1|}{\sqrt{2^2 + (-1)^2}} = \frac{4}{\sqrt{5}} = \frac{4\sqrt{5}}{5}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Equazione dell'asse di un segmento</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Trova l'equazione dell'asse del segmento di estremi $A(-2, 3)$ e $B(4, 1)$ usando sia il metodo geometrico (punto medio + perpendicolare) sia il metodo del luogo ($PA^2 = PB^2$).</p>
    <ol class="step-list">
      <li><strong>Metodo 1 (punto medio + perpendicolare):</strong>
        $M = \left(\frac{-2+4}{2}, \frac{3+1}{2}\right) = (1, 2)$.
        $m_{AB} = \frac{1 - 3}{4 - (-2)} = \frac{-2}{6} = -\frac{1}{3}$, quindi l'asse ha coefficiente angolare antireciproco $m_{\perp} = 3$.
        Equazione per $M(1, 2)$: $y - 2 = 3(x - 1) \implies y = 3x - 1$ (o $3x - y - 1 = 0$).</li>
      <li><strong>Metodo 2 (luogo $PA^2 = PB^2$):</strong>
        $$(x + 2)^2 + (y - 3)^2 = (x - 4)^2 + (y - 1)^2$$
        $$x^2 + 4x + 4 + y^2 - 6y + 9 = x^2 - 8x + 16 + y^2 - 2y + 1$$
        Elidendo $x^2$ e $y^2$: $12x - 4y - 4 = 0 \xrightarrow{:4} 3x - y - 1 = 0$. Stesso risultato!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 380" width="640" height="380" role="img" aria-label="Piano cartesiano con retta r, retta parallela s, retta perpendicolare t passanti per P(4,-1) e proiezione ortogonale H">
    <!-- Griglia (O in 220, 220; scala 1u = 42px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="94" y1="26" x2="94" y2="352"></line>
      <line x1="136" y1="26" x2="136" y2="352"></line>
      <line x1="178" y1="26" x2="178" y2="352"></line>
      <line x1="262" y1="26" x2="262" y2="352"></line>
      <line x1="304" y1="26" x2="304" y2="352"></line>
      <line x1="346" y1="26" x2="346" y2="352"></line>
      <line x1="388" y1="26" x2="388" y2="352"></line>
      <line x1="430" y1="26" x2="430" y2="352"></line>
      <line x1="472" y1="26" x2="472" y2="352"></line>
      <line x1="514" y1="26" x2="514" y2="352"></line>
      <line x1="60" y1="52" x2="540" y2="52"></line>
      <line x1="60" y1="94" x2="540" y2="94"></line>
      <line x1="60" y1="136" x2="540" y2="136"></line>
      <line x1="60" y1="178" x2="540" y2="178"></line>
      <line x1="60" y1="262" x2="540" y2="262"></line>
      <line x1="60" y1="304" x2="540" y2="304"></line>
      <line x1="60" y1="346" x2="540" y2="346"></line>
    </g>

    <!-- Assi -->
    <line x1="50" y1="220" x2="554" y2="220" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="562,220 551,214 551,226" fill="#c9d1d9"></polygon>
    <text x="568" y="225" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">x</text>

    <line x1="220" y1="358" x2="220" y2="22" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="220,14 214,25 226,25" fill="#c9d1d9"></polygon>
    <text x="230" y="22" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">y</text>

    <!-- Retta r: 2x - 3y + 6 = 0 => y = (2/3)x + 2
         x = -3 -> y = 0 -> (94, 220)
         x = 0  -> y = 2 -> (220, 136)
         x = 6  -> y = 6 -> (472, -32) -> usiamo x = 5 -> y = 16/3 -> (430, -4)
         x = -3.8 -> y = -0.53 -> (60.4, 242.4)
         x = 4.8 -> y = 5.2 -> (421.6, 1.6) -->
    <line x1="60" y1="242" x2="395" y2="20" stroke="#58a6ff" stroke-width="2.6"></line>
    <text x="150" y="152" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff">r: 2x−3y+6=0</text>
    <text x="150" y="168" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">(m = 2/3)</text>

    <!-- Retta s parallela per P(4, -1): y = (2/3)x - 11/3
         x = -1 -> y = -4.33 -> (178, 402)
         x = 0.5 -> y = -3.33 -> (241, 360)
         x = 4   -> y = -1    -> (388, 262)
         x = 7   -> y = 1     -> (514, 178)
         x = 1   -> y = -3    -> (262, 346) -->
    <line x1="250" y1="354" x2="532" y2="166" stroke="#3fb950" stroke-width="2.4"></line>
    <text x="458" y="246" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">s ∥ r (m = 2/3)</text>

    <!-- Retta t perpendicolare per P(4, -1): 3x + 2y - 10 = 0 => y = -1.5x + 5
         Intersezione H tra r e t:
         2x - 3y + 6 = 0 e 3x + 2y - 10 = 0
         4x - 6y + 12 = 0 e 9x + 6y - 30 = 0 => 13x = 18 => x = 18/13 ≈ 1.385
         y = (2/3)(18/13) + 2 = 12/13 + 26/13 = 38/13 ≈ 2.923
         In px: H = (220 + 1.385*42, 220 - 2.923*42) = (278.2, 97.2)
         P = (4, -1) -> (388, 262)
         t: x = 0.5 -> y = 4.25 -> (241, 41.5); x = 5.2 -> y = -2.8 -> (438.4, 337.6) -->
    <line x1="241" y1="42" x2="438" y2="338" stroke="#f78166" stroke-width="2.3"></line>
    <text x="348" y="182" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166">t ⊥ r (m = −3/2)</text>

    <!-- Segmento distanza PH evidenziato -->
    <line x1="278" y1="97" x2="388" y2="262" stroke="#e3b341" stroke-width="3.2"></line>
    <text x="312" y="200" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="end">d = 17/√13</text>

    <!-- Simbolo angolo retto in H (versori: lungo r (3, -2)/sqrt(13), lungo t (2, 3)/sqrt(13)) -->
    <polyline points="288.2,90.5 294.9,100.5 284.9,107.2" fill="none" stroke="#e3b341" stroke-width="1.6"></polyline>

    <!-- Punti P e H -->
    <circle cx="388" cy="262" r="5.5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="398" y="268" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">P(4, -1)</text>

    <circle cx="278" cy="97" r="5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="268" y="88" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="end">H(18/13, 38/13)</text>

    <!-- Origine -->
    <circle cx="220" cy="220" r="3.5" fill="#e6edf3"></circle>
    <text x="210" y="236" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="end">O</text>
  </svg>
  <div class="visual-caption">Figura 1 — Rappresentazione dell'Esempio 1: la retta $r: 2x - 3y + 6 = 0$, la sua parallela $s$ e la sua perpendicolare $t$ passanti per $P(4,-1)$. Il segmento $PH$ rappresenta la distanza minima $d(P, r) = \dfrac{|2(4) - 3(-1) + 6|}{\sqrt{2^2 + (-3)^2}} = \dfrac{17}{\sqrt{13}} = \dfrac{17\sqrt{13}}{13}$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare il reciproco senza cambiare segno (o solo l'opposto) per la perpendicolare</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che la perpendicolare a $y = 2x + 1$ ha $m = \frac{1}{2}$ oppure $m = -2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il prodotto $2 \cdot \frac{1}{2} = +1 \neq -1$ e $2 \cdot (-2) = -4 \neq -1$. Una retta crescente deve avere una perpendicolare decrescente, e la sua pendenza va anche capovolta!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> fai sempre entrambi i passi — inverti e cambia segno ($m_{\perp} = -\frac{1}{2}$) — e controlla subito che $m_1 \cdot m_2 = -1$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Applicare la formula della distanza punto-retta alla forma esplicita</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> con $r: y = 3x - 2$ e $P(1, 5)$, scrivere $d = \dfrac{|3(1) - 2|}{\sqrt{3^2 + (-2)^2}}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la formula richiede la forma implicita $ax + by + c = 0$, dove $y$ è <em>dentro</em> il numeratore e $b = -1$ è al denominatore!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> porta sempre tutti i termini a sinistra ($3x - y - 2 = 0$), identifica $a=3, b=-1, c=-2$ e calcola $d = \dfrac{|3(1) - 5 - 2|}{\sqrt{3^2 + (-1)^2}} = \dfrac{4}{\sqrt{10}}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Applicare la formula tra rette parallele senza uguagliare $a$ e $b$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $x - 2y + 3 = 0$ e $2x - 4y + 10 = 0$, scrivere $d = \dfrac{|10 - 3|}{\sqrt{1^2 + (-2)^2}}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la formula $\frac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$ presuppone che $a$ e $b$ siano <em>identici</em> nelle due equazioni; qui la seconda è moltiplicata per $2$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dividi la seconda equazione per $2$ ($x - 2y + 5 = 0$), poi calcola $d = \dfrac{|5 - 3|}{\sqrt{5}} = \dfrac{2}{\sqrt{5}}$. In alternativa, prendi un punto qualsiasi della prima retta e usa $d(P, r_2)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il coefficiente angolare $m$ con l'angolo $\alpha$ in gradi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> pensare che $y = 2x$ sia inclinata il doppio di $y = x$, cioè a $90^\circ$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $m = \tan \alpha$, e la tangente non è proporzionale all'angolo! A $90^\circ$ la retta è verticale ($m$ non definito); per $m = 2$, $\alpha \approx 63{,}4^\circ$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> memorizza i valori esatti principali: $m = 0 \leftrightarrow 0^\circ$, $m = \frac{1}{\sqrt{3}} \leftrightarrow 30^\circ$, $m = 1 \leftrightarrow 45^\circ$, $m = \sqrt{3} \leftrightarrow 60^\circ$, $m = -1 \leftrightarrow 135^\circ$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Coefficiente angolare: $m = \dfrac{y_2 - y_1}{x_2 - x_1} = \tan \alpha$; misura la variazione di $y$ per incremento unitario di $x$.</li>
    <li>Parallelismo: $m_1 = m_2$ (o $a_1 b_2 - a_2 b_1 = 0$); rette verticali sono tutte parallele tra loro.</li>
    <li>Perpendicolarità: $m_1 m_2 = -1$ (antireciproco), oppure $a_1 a_2 + b_1 b_2 = 0$; rette orizzontali sono perpendicolari a rette verticali.</li>
    <li>Intersezione tra due rette = sistema lineare $2 \times 2$: determinato (incidenti), impossibile (parallele distinte), indeterminato (coincidenti).</li>
    <li>Distanza punto-retta (forma implicita obbligatoria!): $d(P, r) = \dfrac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}}$.</li>
    <li>Asse del segmento $AB$: perpendicolare ad $AB$ nel punto medio $M$, oppure luogo $PA^2 = PB^2$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Determina l'equazione della retta passante per $P(-2, 5)$ che risulta: (a) parallela alla retta $y = -\frac{1}{2}x + 3$; (b) perpendicolare alla retta $y = -\frac{1}{2}x + 3$.</p>`,
      answer: String.raw`(a) $y = -\frac{1}{2}x + 4$; (b) $y = 2x + 9$.`,
      solution: String.raw`
<ol>
  <li>La retta assegnata ha coefficiente angolare $m = -\dfrac{1}{2}$.</li>
  <li><strong>Parallela:</strong> stesso $m = -\dfrac{1}{2}$:
  $$y - 5 = -\frac{1}{2}(x + 2) \implies y = -\frac{1}{2}x - 1 + 5 \implies y = -\frac{1}{2}x + 4.$$</li>
  <li><strong>Perpendicolare:</strong> antireciproco $m_{\perp} = -\dfrac{1}{-1/2} = 2$:
  $$y - 5 = 2(x + 2) \implies y = 2x + 4 + 5 \implies y = 2x + 9.$$</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Calcola la distanza del punto $P(2, -3)$ dalla retta $r: 3x - 4y + 7 = 0$ e la distanza tra le due rette parallele $r_1: 3x + 4y - 2 = 0$ e $r_2: 6x + 8y + 16 = 0$.</p>`,
      answer: String.raw`$d(P, r) = 5$; $d(r_1, r_2) = 2$.`,
      solution: String.raw`
<ol>
  <li><strong>Distanza punto-retta:</strong> $r$ è già in forma implicita ($a = 3, b = -4, c = 7$):
  $$d(P, r) = \frac{|3(2) - 4(-3) + 7|}{\sqrt{3^2 + (-4)^2}} = \frac{|6 + 12 + 7|}{\sqrt{9 + 16}} = \frac{25}{5} = 5.$$</li>
  <li><strong>Distanza tra rette parallele:</strong> dividiamo $r_2$ per $2$ per ottenere gli stessi coefficienti $(3, 4)$: $r_2: 3x + 4y + 8 = 0$.
  $$d(r_1, r_2) = \frac{|8 - (-2)|}{\sqrt{3^2 + 4^2}} = \frac{10}{5} = 2.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina il punto di intersezione $A$ delle rette $r: 3x - 2y + 4 = 0$ e $s: x + 4y - 8 = 0$, poi calcola la distanza di $A$ dall'origine $O(0, 0)$.</p>`,
      answer: String.raw`$A(0, 2)$, $OA = 2$.`,
      solution: String.raw`
<ol>
  <li>Risolviamo il sistema lineare:
  $$\begin{cases} 3x - 2y + 4 = 0 \\ x + 4y - 8 = 0 \end{cases}$$
  Dalla seconda ricaviamo $x = 8 - 4y$ e sostituiamo nella prima:
  $$3(8 - 4y) - 2y + 4 = 0 \implies 24 - 12y - 2y + 4 = 0 \implies -14y = -28 \implies y = 2.$$</li>
  <li>Sostituiamo $y = 2$: $x = 8 - 4(2) = 0$. Quindi $A(0, 2)$ (sull'asse $y$).</li>
  <li>La distanza dall'origine è $OA = |2| = 2$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Trova l'equazione dell'asse del segmento di estremi $A(1, -2)$ e $B(5, 6)$ e determina le coordinate del suo punto di intersezione $Q$ con la retta $y = 4$.</p>`,
      answer: String.raw`Asse: $x + 2y - 7 = 0$ (cioè $y = -\frac{1}{2}x + \frac{7}{2}$); $Q(-1, 4)$.`,
      solution: String.raw`
<ol>
  <li>Punto medio di $AB$: $M\!\left(\frac{1+5}{2}, \frac{-2+6}{2}\right) = (3, 2)$.</li>
  <li>Coefficiente angolare di $AB$: $m_{AB} = \dfrac{6 - (-2)}{5 - 1} = \dfrac{8}{4} = 2$.</li>
  <li>L'asse ha pendenza antireciproca $m_{\perp} = -\dfrac{1}{2}$ e passa per $M(3, 2)$:
  $$y - 2 = -\frac{1}{2}(x - 3) \implies 2y - 4 = -x + 3 \implies x + 2y - 7 = 0.$$</li>
  <li>Intersezione con $y = 4$: $x + 2(4) - 7 = 0 \implies x = -1$, quindi $Q(-1, 4)$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quale valore reale del parametro $k$ le due rette di equazioni $r_1: (k - 1)x + 2y - 3 = 0$ e $r_2: 3x + (k + 2)y + 1 = 0$ risultano <strong>perpendicolari</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$k = -\dfrac{1}{5}$` },
        { label: "B", text: String.raw`$k = \dfrac{1}{5}$` },
        { label: "C", text: String.raw`$k = -2$` },
        { label: "D", text: String.raw`$k = 4$` },
        { label: "E", text: String.raw`$k = 1$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Applichiamo la condizione generale di perpendicolarità in forma implicita $a_1 a_2 + b_1 b_2 = 0$ (che funziona senza dividere per $k + 2$ e senza perdere casi particolari!):</p>
$$(k - 1)\cdot 3 + 2\cdot(k + 2) = 0 \implies 3k - 3 + 2k + 4 = 0 \implies 5k + 1 = 0 \implies k = -\frac{1}{5}.$$
<p>Risposta corretta: <strong>A</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($k = \frac{1}{5}$):</strong> errore di segno nel risolvere $5k + 1 = 0$.</li>
    <li><strong>C ($k = -2$):</strong> annulla il coefficiente di $y$ in $r_2$ (rendendo $r_2$ verticale), ma in $r_1$ resta $-3x + 2y - 3 = 0$ (obliqua, non orizzontale!).</li>
    <li><strong>D ($k = 4$):</strong> errore tipico di chi impone il parallelismo $a_1 b_2 - a_2 b_1 = 0$? (In realtà $k=4$ dà $3x+2y-3=0$ e $3x+6y+1=0$, nemmeno parallele.)</li>
    <li><strong>E ($k = 1$):</strong> rende $r_1$ orizzontale ($2y-3=0$), ma $r_2$ è obliqua ($3x+3y+1=0$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nel piano cartesiano sono assegnate le rette $r: y = 2x - 1$ e $s: y = (k^2 - 2)x + 3$. Per quali valori di $k \in \mathbb{R}$ le due rette <strong>non hanno alcun punto in comune</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Per $k = 2$` },
        { label: "B", text: String.raw`Per $k = -2$ oppure $k = 2$` },
        { label: "C", text: String.raw`Per $k = 0$` },
        { label: "D", text: String.raw`Per nessun valore reale di $k$` },
        { label: "E", text: String.raw`Per $-2 \lt k \lt 2$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Due rette nel piano non hanno punti in comune se e solo se sono <strong>parallele e distinte</strong> ($m_1 = m_2$ e $q_1 \neq q_2$). Le intercette sono $q_1 = -1$ e $q_2 = 3$, già diverse per ogni $k$! Basta quindi uguagliare i coefficienti angolari:</p>
$$k^2 - 2 = 2 \implies k^2 = 4 \implies k = \pm 2.$$
<p>Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (solo $k = 2$):</strong> classico errore di chi dimentica la radice negativa di $k^2 = 4$.</li>
    <li><strong>C ($k = 0$):</strong> corrisponde a $m_2 = -2$, retta incidente (non parallela).</li>
    <li><strong>D:</strong> falso perché $k^2 = 4$ ammette due soluzioni reali.</li>
    <li><strong>E ($-2 \lt k \lt 2$):</strong> confonde un'equazione con una disequazione ($k^2 - 4 \lt 0$).</li>
  </ul>
</div>
`
    }
  ]
};
