window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-02"] = {
  id: "m2-02",
  sections: {
    intro: String.raw`
<p>La <strong>circonferenza</strong> è la curva più simmetrica del piano euclideo: ogni suo punto ha la stessa distanza da un centro fisso. In geometria analitica questa proprietà si traduce immediatamente in un'equazione di secondo grado grazie alla formula della distanza tra due punti.</p>
<p>Nel TOLC-I la circonferenza compare con grande frequenza in tre tipologie di quesiti: riconoscere se un'equazione di secondo grado rappresenta davvero una circonferenza reale (la celebre condizione di realtà $a^2 + b^2 - 4c \gt 0$), ricavare centro e raggio mediante completamento del quadrato, e studiare tangenti o intersezioni con rette e altre circonferenze usando la distanza centro-retta ($d = r$) anziché lunghi sistemi algebrici.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Scrivere l'equazione canonica $(x - x_0)^2 + (y - y_0)^2 = r^2$ e convertirla nella forma espansa $x^2 + y^2 + ax + by + c = 0$ (e viceversa).</li>
  <li>Verificare la condizione di realtà $a^2 + b^2 - 4c \gt 0$ e riconoscere circonferenze degeneri o immaginarie.</li>
  <li>Riconoscere le condizioni sui coefficienti per circonferenze passanti per l'origine, con centro sugli assi o tangenti agli assi.</li>
  <li>Stabilire la posizione reciproca retta-circonferenza e determinare rette tangenti con il metodo rapido della distanza $d(C, r) = r$ (e con $\Delta = 0$).</li>
  <li>Classificare la posizione reciproca di due circonferenze confrontando la distanza tra i centri $d(C_1, C_2)$ con $r_1 + r_2$ e $|r_1 - r_2|$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 1.2 (distanza tra due punti), 1.4 (distanza punto-retta e perpendicolarità) e 2.1 (posizione reciproca e condizione $\Delta = 0$). Fondamentale padroneggiare il completamento del quadrato.</p>
`,
    theory: String.raw`
<h3>1. Dall'equazione canonica alla forma espansa</h3>
<p>Fissati il centro $C(x_0, y_0)$ e il raggio $r \gt 0$, un punto $P(x, y)$ appartiene alla circonferenza se e solo se $PC = r$. Elevando al quadrato otteniamo l'<strong>equazione canonica</strong> (o standard):</p>
$$(x - x_0)^2 + (y - y_0)^2 = r^2$$
<p>Sviluppando i due quadrati e raccogliendo i termini si arriva alla <strong>forma espansa</strong> (o generale):</p>
$$x^2 + y^2 + ax + by + c = 0$$
<p>dove $a = -2x_0$, $b = -2y_0$ e $c = x_0^2 + y_0^2 - r^2$. Si noti che nella forma normale i coefficienti di $x^2$ e $y^2$ sono entrambi uguali a $1$ e <strong>manca il termine misto $xy$</strong>. Se un'equazione presenta $kx^2 + ky^2 + \dots = 0$ con $k \neq 0$, occorre <em>prima dividere tutto per $k$</em> per leggere correttamente $a, b, c$!</p>

<h3>2. Centro, raggio e condizione di realtà</h3>
<p>Invertendo le relazioni precedenti si ricavano subito centro e raggio:</p>
$$C\!\left(-\frac{a}{2},\; -\frac{b}{2}\right), \qquad r = \sqrt{\left(\frac{a}{2}\right)^2 + \left(\frac{b}{2}\right)^2 - c} = \frac{1}{2}\sqrt{a^2 + b^2 - 4c}$$
<p>Perché la circonferenza sia una curva reale non degenere, il radicando deve essere <strong>strettamente positivo</strong>:</p>
<ul>
  <li>$a^2 + b^2 - 4c \gt 0$: <strong>circonferenza reale</strong> con raggio $r \gt 0$.</li>
  <li>$a^2 + b^2 - 4c = 0$: circonferenza <strong>degenere</strong>, ridotta al solo punto $C\!\left(-\frac{a}{2}, -\frac{b}{2}\right)$ ($r = 0$).</li>
  <li>$a^2 + b^2 - 4c \lt 0$: equazione <strong>impossibile</strong> in $\mathbb{R}^2$ (nessun punto reale la soddisfa).</li>
</ul>

<h3>3. Posizioni particolari rispetto agli assi</h3>
<ul>
  <li>$c = 0$: la circonferenza passa per l'<strong>origine</strong> $O(0, 0)$.</li>
  <li>$a = 0$: il centro appartiene all'<strong>asse $y$</strong> ($x_0 = 0$).</li>
  <li>$b = 0$: il centro appartiene all'<strong>asse $x$</strong> ($y_0 = 0$).</li>
  <li>$a = b = 0$: centro nell'origine, $x^2 + y^2 = r^2$ (con $c = -r^2 \lt 0$).</li>
  <li><strong>Tangenza all'asse $x$:</strong> la distanza del centro dall'asse $x$ è uguale al raggio, cioè $|y_0| = r$.</li>
  <li><strong>Tangenza all'asse $y$:</strong> la distanza del centro dall'asse $y$ è uguale al raggio, cioè $|x_0| = r$.</li>
</ul>

<h3>4. Posizione reciproca retta-circonferenza e tangenti</h3>
<p>Per stabilire se una retta $r: Ax + By + C = 0$ è esterna, tangente o secante rispetto a una circonferenza di centro $C$ e raggio $r_0$, si può usare la distanza $d = d(C, r)$ (molto più rapida del sistema con $\Delta$!):</p>
<ul>
  <li>$d \gt r_0$: retta <strong>esterna</strong> (0 intersezioni).</li>
  <li>$d = r_0$: retta <strong>tangente</strong> (1 punto di contatto doppio $T$, e il raggio $CT$ è <em>perpendicolare</em> alla tangente!).</li>
  <li>$d \lt r_0$: retta <strong>secante</strong> (2 intersezioni distinte $A, B$; la corda ha lunghezza $AB = 2\sqrt{r_0^2 - d^2}$ per Pitagora).</li>
</ul>
<p>Se inoltre il punto $P(x_P, y_P)$ appartiene <em>già</em> alla circonferenza, la tangente in $P$ è unica e si trova in due passaggi: è la retta per $P$ <strong>perpendicolare al raggio $CP$</strong> (oppure tramite la formula di sdoppiamento!).</p>

<h3>5. Posizione reciproca di due circonferenze</h3>
<p>Date due circonferenze $\mathcal{C}_1(C_1, r_1)$ e $\mathcal{C}_2(C_2, r_2)$ con $r_1 \ge r_2$ e posta $d = d(C_1, C_2)$:</p>
<ul>
  <li>$d \gt r_1 + r_2$: <strong>esterne</strong> (0 punti comuni).</li>
  <li>$d = r_1 + r_2$: <strong>tangenti esternamente</strong> (1 punto comune).</li>
  <li>$r_1 - r_2 \lt d \lt r_1 + r_2$: <strong>secanti</strong> (2 punti comuni).</li>
  <li>$d = r_1 - r_2$ ($d \gt 0$): <strong>tangenti internamente</strong> (1 punto comune).</li>
  <li>$d \lt r_1 - r_2$: <strong>una interna all'altra</strong> (0 punti comuni; se $d = 0$ sono <em>concentriche</em>).</li>
</ul>
<p>Sottraendo le due equazioni in forma normale si eliminano $x^2$ e $y^2$ e si ottiene l'<strong>asse radicale</strong>, una retta perpendicolare alla congiungente $C_1 C_2$ che passa per gli eventuali punti comuni.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Circonferenza come luogo geometrico</div>
  <p>Fissati un punto $C(x_0, y_0)$ (<strong>centro</strong>) e un numero reale $r \gt 0$ (<strong>raggio</strong>), la <strong>circonferenza</strong> è il luogo geometrico dei punti $P(x, y)$ del piano la cui distanza da $C$ è costante e uguale a $r$:</p>
  $$\mathcal{C} = \{P \in \mathbb{R}^2 \mid d(P, C) = r\}$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Forma normale dell'equazione</div>
  <p>Un'equazione di secondo grado in $x$ e $y$ è in <strong>forma normale</strong> di circonferenza quando è scritta come $x^2 + y^2 + ax + by + c = 0$, cioè con coefficienti di $x^2$ e $y^2$ uguali a $1$ e termine rettangolare $xy$ assente.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Asse radicale di due circonferenze</div>
  <p>Date due circonferenze non concentriche scritte in forma normale, l'<strong>asse radicale</strong> è la retta di equazione $(a_1 - a_2)x + (b_1 - b_2)y + (c_1 - c_2) = 0$. Quando le circonferenze sono secanti passa per i due punti di intersezione; quando sono tangenti coincide con la retta tangente comune.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Equazioni, centro, raggio e condizione di realtà</div>
  $$(x - x_0)^2 + (y - y_0)^2 = r^2 \iff x^2 + y^2 + ax + by + c = 0$$
  $$C\!\left(-\frac{a}{2},\; -\frac{b}{2}\right), \qquad r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c} = \frac{1}{2}\sqrt{a^2 + b^2 - 4c}$$
  <p><strong>Condizione di realtà:</strong> $a^2 + b^2 - 4c \gt 0$ (oppure $x_0^2 + y_0^2 - c \gt 0$). In un'equazione generale $Ax^2 + By^2 + Cxy + Dx + Ey + F = 0$, affinché rappresenti una circonferenza occorre: (1) $A = B \neq 0$, (2) $C = 0$, e dopo aver diviso per $A$, (3) $a^2 + b^2 - 4c \gt 0$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Lunghezza della corda e formula di sdoppiamento</div>
  <ul>
    <li><strong>Lunghezza della corda</strong> staccata da una retta secante a distanza $d \lt r$ dal centro:
      $$L = 2\sqrt{r^2 - d^2}$$</li>
    <li><strong>Retta tangente in un punto $P(x_P, y_P)$ appartenente alla circonferenza</strong> (formula di sdoppiamento):
      $$x x_P + y y_P + a\,\frac{x + x_P}{2} + b\,\frac{y + y_P}{2} + c = 0$$
      (In forma canonica: $(x - x_0)(x_P - x_0) + (y - y_0)(y_P - y_0) = r^2$.)</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Posizione di due circonferenze ($r_1 \ge r_2$)</th>
        <th>Relazione tra $d = C_1 C_2$ e raggi</th>
        <th>Punti in comune</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Esterne</td>
        <td>$d \gt r_1 + r_2$</td>
        <td>$0$</td>
      </tr>
      <tr>
        <td>Tangenti esternamente</td>
        <td>$d = r_1 + r_2$</td>
        <td>$1$</td>
      </tr>
      <tr>
        <td>Secanti</td>
        <td>$r_1 - r_2 \lt d \lt r_1 + r_2$</td>
        <td>$2$</td>
      </tr>
      <tr>
        <td>Tangenti internamente</td>
        <td>$d = r_1 - r_2$ (con $d \gt 0$)</td>
        <td>$1$</td>
      </tr>
      <tr>
        <td>Una interna all'altra / Concentriche</td>
        <td>$0 \le d \lt r_1 - r_2$ ($d = 0$: concentriche)</td>
        <td>$0$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Completamento del quadrato su $x^2 + y^2 + ax + by + c = 0$</div>
  <p>Raggruppiamo i termini in $x$ e quelli in $y$ e spostiamo $c$ a destra:</p>
  $$\left(x^2 + ax\right) + \left(y^2 + by\right) = -c$$
  <p>Aggiungiamo a entrambi i membri $\dfrac{a^2}{4}$ e $\dfrac{b^2}{4}$ per completare i due quadrati di binomio:</p>
  $$\left(x + \frac{a}{2}\right)^2 + \left(y + \frac{b}{2}\right)^2 = \frac{a^2}{4} + \frac{b^2}{4} - c = \frac{a^2 + b^2 - 4c}{4}$$
  <p>Il membro di sinistra è una somma di due quadrati reali, sempre $\ge 0$:</p>
  <ul>
    <li>Se $a^2 + b^2 - 4c \gt 0$, il secondo membro è positivo e possiamo scriverlo come $r^2$, ottenendo la circonferenza di centro $C\!\left(-\frac{a}{2}, -\frac{b}{2}\right)$ e raggio $r = \frac{1}{2}\sqrt{a^2 + b^2 - 4c}$.</li>
    <li>Se $a^2 + b^2 - 4c = 0$, la somma di due quadrati è nulla solo quando si annullano entrambi: $(x, y) = \left(-\frac{a}{2}, -\frac{b}{2}\right)$ (un solo punto).</li>
    <li>Se $a^2 + b^2 - 4c \lt 0$, nessuna coppia reale soddisfa l'equazione. $\square$</li>
  </ul>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché $d(C, t) = r$ caratterizza la tangenza</div>
  <p>Una retta $t$ è tangente alla circonferenza in $T$ se ha in comune con essa un solo punto $T$. Poiché ogni altro punto $Q \in t$ ($Q \neq T$) deve risultare esterno alla circonferenza, si ha $CQ \gt r = CT$. Pertanto $T$ è il punto della retta $t$ a <strong>minima distanza</strong> da $C$.</p>
  <p>Come sappiamo dalla geometria euclidea (e dalla Lezione 1.4), il punto di minima distanza di $C$ da una retta $t$ è unico ed è il piede della perpendicolare da $C$ a $t$: dunque il raggio $CT$ è perpendicolare alla tangente $t$ e la distanza $d(C, t)$ coincide esattamente con il raggio $r$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Centro, raggio e tangente in un punto della circonferenza</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Data l'equazione $x^2 + y^2 - 4x + 2y - 20 = 0$: (a) verifica che rappresenta una circonferenza reale e trovane centro e raggio; (b) verifica che $T(5, 3)$ le appartiene; (c) trova l'equazione della retta tangente in $T$.</p>
    <ol class="step-list">
      <li>Leggiamo $a = -4$, $b = 2$, $c = -20$.</li>
      <li><strong>Centro e realtà:</strong> $x_0 = -\dfrac{-4}{2} = 2$, $y_0 = -\dfrac{2}{2} = -1 \implies C(2, -1)$. Calcoliamo $r^2 = x_0^2 + y_0^2 - c = 4 + 1 - (-20) = 25 \gt 0$. È una circonferenza reale di raggio $r = 5$.</li>
      <li><strong>Appartenenza di $T(5, 3)$:</strong> $(5-2)^2 + (3+1)^2 = 3^2 + 4^2 = 9 + 16 = 25$. Verificato: $T \in \mathcal{C}$.</li>
      <li><strong>Tangente in $T$:</strong> il coefficiente angolare del raggio $CT$ è $m_{CT} = \dfrac{3 - (-1)}{5 - 2} = \dfrac{4}{3}$. La tangente è perpendicolare a $CT$, quindi ha $m_t = -\dfrac{3}{4}$ e passa per $T(5, 3)$:
      $$y - 3 = -\frac{3}{4}(x - 5) \implies 4y - 12 = -3x + 15 \implies 3x + 4y - 27 = 0.$$
      (Verifica con sdoppiamento: $(x-2)(5-2) + (y+1)(3+1) = 25 \implies 3x - 6 + 4y + 4 = 25 \implies 3x + 4y - 27 = 0$!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Tangenti da un punto esterno con il metodo $d(C, t) = r$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Trova le equazioni delle rette tangenti alla circonferenza $x^2 + y^2 - 4x - 2y + 1 = 0$ condotte dal punto $P(0, 4)$.</p>
    <ol class="step-list">
      <li>Ricaviamo centro e raggio: $C(2, 1)$ e $r = \sqrt{2^2 + 1^2 - 1} = \sqrt{4} = 2$.</li>
      <li>Controlliamo la posizione di $P(0, 4)$: $CP^2 = (0-2)^2 + (4-1)^2 = 4 + 9 = 13 \gt 4 = r^2$, quindi $P$ è esterno (esistono 2 tangenti).</li>
      <li><strong>Controllo preliminare della retta verticale $x = 0$:</strong> la sua distanza da $C(2, 1)$ è $|2 - 0| = 2 = r$! Dunque <strong>$x = 0$ (l'asse $y$) è già una delle due tangenti!</strong></li>
      <li>Scriviamo le rette non verticali per $P(0, 4)$: $y = mx + 4$, in forma implicita $mx - y + 4 = 0$. Imponiamo $d(C, t) = r = 2$:
      $$\frac{|2m - 1 + 4|}{\sqrt{m^2 + 1}} = 2 \implies |2m + 3| = 2\sqrt{m^2 + 1}.$$</li>
      <li>Eleviamo al quadrato: $4m^2 + 12m + 9 = 4m^2 + 4 \implies 12m = -5 \implies m = -\dfrac{5}{12}$. (Il fatto che $m^2$ si sia semplificato conferma che l'altra tangente era proprio la verticale $x = 0$!)</li>
      <li>Le due rette tangenti sono quindi $x = 0$ e $y = -\dfrac{5}{12}x + 4$ (ossia $5x + 12y - 48 = 0$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Parametro affinché un'equazione sia una circonferenza reale</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per quali valori reali di $k$ l'equazione $2x^2 + 2y^2 - 4kx + 8y + 10 = 0$ rappresenta una circonferenza reale non degenere?</p>
    <ol class="step-list">
      <li>Attenzione! I coefficienti di $x^2$ e $y^2$ valgono $2$, non $1$. <strong>Dividiamo tutta l'equazione per $2$</strong> per portarla in forma normale:
      $$x^2 + y^2 - 2kx + 4y + 5 = 0.$$</li>
      <li>Identifichiamo $a = -2k$, $b = 4$, $c = 5$.</li>
      <li>Imponiamo la condizione di realtà $a^2 + b^2 - 4c \gt 0$:
      $$(-2k)^2 + 4^2 - 4(5) \gt 0 \implies 4k^2 + 16 - 20 \gt 0 \implies 4k^2 - 4 \gt 0 \implies k^2 \gt 1.$$</li>
      <li>Soluzione: $k \lt -1 \;\lor\; k \gt 1$ (cioè $(-\infty, -1) \cup (1, +\infty)$). Per $k = \pm 1$ degenera in un punto; per $-1 \lt k \lt 1$ non ha punti reali.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 380" width="640" height="380" role="img" aria-label="Circonferenza di centro C(2,-1) e raggio 5 con raggio CT e retta tangente 3x + 4y - 27 = 0 nel punto T(5,3)">
    <!-- Griglia (O in 240, 175; scala 1u = 28px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="128" y1="20" x2="128" y2="356"></line>
      <line x1="156" y1="20" x2="156" y2="356"></line>
      <line x1="184" y1="20" x2="184" y2="356"></line>
      <line x1="212" y1="20" x2="212" y2="356"></line>
      <line x1="268" y1="20" x2="268" y2="356"></line>
      <line x1="296" y1="20" x2="296" y2="356"></line>
      <line x1="324" y1="20" x2="324" y2="356"></line>
      <line x1="352" y1="20" x2="352" y2="356"></line>
      <line x1="380" y1="20" x2="380" y2="356"></line>
      <line x1="408" y1="20" x2="408" y2="356"></line>
      <line x1="436" y1="20" x2="436" y2="356"></line>
      <line x1="464" y1="20" x2="464" y2="356"></line>
      <line x1="100" y1="35" x2="500" y2="35"></line>
      <line x1="100" y1="63" x2="500" y2="63"></line>
      <line x1="100" y1="91" x2="500" y2="91"></line>
      <line x1="100" y1="119" x2="500" y2="119"></line>
      <line x1="100" y1="147" x2="500" y2="147"></line>
      <line x1="100" y1="203" x2="500" y2="203"></line>
      <line x1="100" y1="231" x2="500" y2="231"></line>
      <line x1="100" y1="259" x2="500" y2="259"></line>
      <line x1="100" y1="287" x2="500" y2="287"></line>
      <line x1="100" y1="315" x2="500" y2="315"></line>
      <line x1="100" y1="343" x2="500" y2="343"></line>
    </g>

    <!-- Assi -->
    <line x1="90" y1="175" x2="508" y2="175" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="516,175 505,169 505,181" fill="#c9d1d9"></polygon>
    <text x="522" y="180" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">x</text>

    <line x1="240" y1="364" x2="240" y2="16" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="240,8 234,19 246,19" fill="#c9d1d9"></polygon>
    <text x="250" y="18" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">y</text>

    <!-- Circonferenza: C(2, -1) -> (296, 203), r = 5 -> 140px -->
    <circle cx="296" cy="203" r="140" fill="rgba(88, 166, 255, 0.08)" stroke="#58a6ff" stroke-width="2.6"></circle>

    <!-- Raggio CT: C(296, 203) -> T(5, 3) = (380, 91) -->
    <line x1="296" y1="203" x2="380" y2="91" stroke="#3fb950" stroke-width="2.2"></line>
    <text x="348" y="156" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">r = 5</text>

    <!-- Tangente t: 3x + 4y - 27 = 0 => y = -0.75x + 6.75
         x = 1 -> y = 6 -> (268, 7) -> usiamo x = 1.6 -> y = 5.55 -> (284.8, 19.6)
         x = 9 -> y = 0 -> (492, 175) -->
    <line x1="285" y1="20" x2="496" y2="178" stroke="#f78166" stroke-width="2.4"></line>
    <text x="415" y="76" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166">t: 3x+4y−27=0</text>
    <text x="415" y="92" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">(m_t = −3/4)</text>

    <!-- Angolo retto in T (versore lungo TC: (-3, 4)/5 = (-0.6, 0.8), lungo t: (4, 3)/5 = (0.8, 0.6)) -->
    <polyline points="372.8,100.6 382.4,107.8 389.6,98.2" fill="none" stroke="#e3b341" stroke-width="1.7"></polyline>

    <!-- Centro C e punto di tangenza T -->
    <circle cx="296" cy="203" r="5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="286" y="220" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="end">C(2, -1)</text>

    <circle cx="380" cy="91" r="5.5" fill="#f78166" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="372" y="80" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="end">T(5, 3)</text>

    <text x="196" y="324" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="end">(x−2)² + (y+1)² = 25</text>
  </svg>
  <div class="visual-caption">Figura 1 — Circonferenza dell'Esempio 1 di centro $C(2, -1)$ e raggio $r = 5$, con il raggio $CT$ perpendicolare alla retta tangente $t: 3x + 4y - 27 = 0$ nel punto $T(5, 3)$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 180" width="640" height="180" role="img" aria-label="Confronto tra le posizioni reciproche di una retta e una circonferenza: esterna, tangente, secante">
    <!-- Esterna -->
    <rect x="16" y="14" width="192" height="152" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <circle cx="96" cy="92" r="36" fill="rgba(88, 166, 255, 0.1)" stroke="#58a6ff" stroke-width="2"></circle>
    <line x1="158" y1="36" x2="158" y2="146" stroke="#f78166" stroke-width="2"></line>
    <line x1="96" y1="92" x2="158" y2="92" stroke="#e3b341" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <circle cx="96" cy="92" r="3" fill="#e6edf3"></circle>
    <text x="112" y="152" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">Esterna: d &gt; r (0 punti)</text>

    <!-- Tangente -->
    <rect x="224" y="14" width="192" height="152" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <circle cx="312" cy="92" r="36" fill="rgba(88, 166, 255, 0.1)" stroke="#58a6ff" stroke-width="2"></circle>
    <line x1="348" y1="36" x2="348" y2="146" stroke="#e3b341" stroke-width="2"></line>
    <line x1="312" y1="92" x2="348" y2="92" stroke="#e3b341" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <circle cx="312" cy="92" r="3" fill="#e6edf3"></circle>
    <circle cx="348" cy="92" r="4.2" fill="#e3b341"></circle>
    <text x="320" y="152" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">Tangente: d = r (1 punto)</text>

    <!-- Secante -->
    <rect x="432" y="14" width="192" height="152" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <circle cx="524" cy="92" r="36" fill="rgba(88, 166, 255, 0.1)" stroke="#58a6ff" stroke-width="2"></circle>
    <line x1="542" y1="36" x2="542" y2="146" stroke="#3fb950" stroke-width="2"></line>
    <line x1="524" y1="92" x2="542" y2="92" stroke="#e3b341" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <circle cx="524" cy="92" r="3" fill="#e6edf3"></circle>
    <circle cx="542" cy="60.9" r="3.8" fill="#3fb950"></circle>
    <circle cx="542" cy="123.1" r="3.8" fill="#3fb950"></circle>
    <text x="528" y="152" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Secante: d &lt; r (2 punti)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Criterio geometrico rapido per la posizione retta-circonferenza basato sul confronto tra $d(C, \text{retta})$ e il raggio $r$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare di dividere per il coefficiente comune di $x^2$ e $y^2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $2x^2 + 2y^2 - 8x + 4y - 6 = 0$, dire che il centro è $C(4, -2)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le formule $x_0 = -\frac{a}{2}$ e $y_0 = -\frac{b}{2}$ valgono <em>solo</em> se i coefficienti di $x^2$ e $y^2$ sono esattamente $1$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dividi sempre prima per $2$ ($x^2 + y^2 - 4x + 2y - 3 = 0$), ottenendo il vero centro $C(2, -1)$ e $r = \sqrt{4 + 1 + 3} = 2\sqrt{2}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dare per scontato che $x^2 + y^2 + ax + by + c = 0$ sia sempre una circonferenza reale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere centro $C(1, -2)$ da $x^2 + y^2 - 2x + 4y + 9 = 0$ senza controllare il segno di $r^2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> qui $r^2 = 1^2 + (-2)^2 - 9 = -4 \lt 0$! Nessun punto reale soddisfa $(x-1)^2 + (y+2)^2 = -4$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola sempre $r^2 = x_0^2 + y_0^2 - c$ (o $a^2 + b^2 - 4c$) e controlla che sia <strong>strettamente positivo</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Perdere la tangente verticale con $y - y_P = m(x - x_P)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> trovare un solo valore di $m$ (es. nell'Esempio 2) e concludere che ci sia una sola tangente.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> da qualsiasi punto <em>esterno</em> a una circonferenza escono sempre esattamente <strong>due</strong> tangenti. Se il termine $m^2$ si semplifica e resta un solo valore di $m$, l'altra tangente è inevitabilmente verticale ($x = x_P$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre $d(C, x = x_P) = |x_C - x_P| \stackrel{?}{=} r$ prima o dopo il calcolo di $m$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere $r$ con $r^2$ nell'equazione canonica</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che $(x - 3)^2 + (y + 1)^2 = 16$ ha raggio $16$ e centro $(-3, 1)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> a destra compare $r^2$, e dentro le parentesi compaiono $(x - x_0)$ e $(y - y_0)$ con i segni cambiati rispetto alle coordinate del centro.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> estrai la radice quadrata del secondo membro ($r = \sqrt{16} = 4$) e inverti i segni interni: $C(3, -1)$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Equazione canonica: $(x - x_0)^2 + (y - y_0)^2 = r^2$, con centro $C(x_0, y_0)$ e raggio $r \gt 0$.</li>
    <li>Forma espansa (coefficienti di $x^2, y^2$ uguali a $1$, termine $xy$ assente): $x^2 + y^2 + ax + by + c = 0$.</li>
    <li>Centro $C\!\left(-\frac{a}{2}, -\frac{b}{2}\right)$, raggio $r = \sqrt{x_0^2 + y_0^2 - c} = \frac{1}{2}\sqrt{a^2 + b^2 - 4c}$.</li>
    <li>Condizione di realtà: $a^2 + b^2 - 4c \gt 0$ (se $= 0$ un punto solo; se $\lt 0$ insieme vuoto).</li>
    <li>Retta e circonferenza: confronta $d(C, \text{retta})$ con $r$ (esterna $\gt$, tangente $=$, secante $\lt$); corda $L = 2\sqrt{r^2 - d^2}$.</li>
    <li>Controlla sempre a parte la tangente verticale $x = x_P$ quando imponi tangenza da un punto esterno $P(x_P, y_P)$.</li>
    <li>Due circonferenze ($r_1 \ge r_2$): confronta $d = C_1 C_2$ con $r_1 + r_2$ e $r_1 - r_2$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Determina centro e raggio delle seguenti circonferenze (verificando se sono reali): (a) $x^2 + y^2 + 6x - 8y = 0$; (b) $3x^2 + 3y^2 - 6x + 12y - 12 = 0$; (c) $x^2 + y^2 - 4x + 2y + 10 = 0$.</p>`,
      answer: String.raw`(a) $C(-3, 4)$, $r = 5$; (b) $C(1, -2)$, $r = 3$; (c) non reale (insieme vuoto).`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> $a = 6, b = -8, c = 0$: $C(-3, 4)$, $r^2 = (-3)^2 + 4^2 - 0 = 25 \gt 0 \implies r = 5$. (Passa per l'origine!)</li>
  <li><strong>(b)</strong> Dividiamo prima per $3$: $x^2 + y^2 - 2x + 4y - 4 = 0$. Allora $C(1, -2)$ e $r^2 = 1^2 + (-2)^2 - (-4) = 1 + 4 + 4 = 9 \gt 0 \implies r = 3$.</li>
  <li><strong>(c)</strong> $a = -4, b = 2, c = 10$: $C$ candidato $(2, -1)$, ma $r^2 = 4 + 1 - 10 = -5 \lt 0$. L'equazione non rappresenta alcuna circonferenza reale.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Scrivi l'equazione della circonferenza avente per diametro il segmento di estremi $A(-2, 3)$ e $B(4, -5)$.</p>`,
      answer: String.raw`$(x - 1)^2 + (y + 1)^2 = 25$, ossia $x^2 + y^2 - 2x + 2y - 23 = 0$.`,
      solution: String.raw`
<ol>
  <li>Il centro $C$ è il punto medio del diametro $AB$:
  $$C = \left(\frac{-2 + 4}{2},\; \frac{3 + (-5)}{2}\right) = (1, -1).$$</li>
  <li>Il raggio è la distanza $CA$:
  $$r^2 = (-2 - 1)^2 + (3 - (-1))^2 = (-3)^2 + 4^2 = 9 + 16 = 25 \implies r = 5.$$</li>
  <li>L'equazione canonica è $(x - 1)^2 + (y + 1)^2 = 25$. Sviluppando: $x^2 + y^2 - 2x + 2y - 23 = 0$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Stabilisci la posizione della retta $r: x - y + 1 = 0$ rispetto alla circonferenza $\mathcal{C}: x^2 + y^2 - 2x - 4y - 4 = 0$ e, se è secante, calcola la lunghezza della corda staccata.</p>`,
      answer: String.raw`Secante (passa per il centro); corda di lunghezza $L = 6$ (un diametro).`,
      solution: String.raw`
<ol>
  <li>Centro e raggio di $\mathcal{C}$: $C(1, 2)$, $r^2 = 1 + 4 - (-4) = 9 \implies r = 3$.</li>
  <li>Distanza del centro $C(1, 2)$ dalla retta $r: x - y + 1 = 0$:
  $$d(C, r) = \frac{|1 - 2 + 1|}{\sqrt{1^2 + (-1)^2}} = \frac{0}{\sqrt{2}} = 0.$$</li>
  <li>Poiché $d = 0 \lt 3 = r$, la retta è <strong>secante</strong> (in particolare passa per il centro $C$ della circonferenza!).</li>
  <li>La corda coincide dunque con un diametro e ha lunghezza $L = 2\sqrt{r^2 - d^2} = 2\sqrt{9 - 0} = 6$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Stabilisci la posizione reciproca delle due circonferenze $\mathcal{C}_1: x^2 + y^2 = 4$ e $\mathcal{C}_2: x^2 + y^2 - 10x + 16 = 0$.</p>`,
      answer: String.raw`Tangenti esternamente nel punto $(2, 0)$.`,
      solution: String.raw`
<ol>
  <li>$\mathcal{C}_1$: centro $C_1(0, 0)$, raggio $r_1 = \sqrt{4} = 2$.</li>
  <li>$\mathcal{C}_2$: centro $C_2(5, 0)$, raggio $r_2 = \sqrt{5^2 + 0^2 - 16} = \sqrt{9} = 3$.</li>
  <li>Distanza tra i centri: $d = d(C_1, C_2) = |5 - 0| = 5$.</li>
  <li>Somma dei raggi: $r_1 + r_2 = 2 + 3 = 5 = d$. Poiché $d = r_1 + r_2$, le due circonferenze sono <strong>tangenti esternamente</strong>.</li>
  <li>Sottraendo le due equazioni otteniamo l'asse radicale (tangente comune): $-10x + 16 = -4 \implies x = 2$, che sostituita in $\mathcal{C}_1$ dà $y^2 = 0 \implies y = 0$: il punto di tangenza è $(2, 0)$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quale valore reale di $k$ l'equazione $x^2 + y^2 - 2x + 6y + k = 0$ rappresenta una circonferenza di raggio $r = 4$?</p>`,
      options: [
        { label: "A", text: String.raw`$k = -6$` },
        { label: "B", text: String.raw`$k = 6$` },
        { label: "C", text: String.raw`$k = -12$` },
        { label: "D", text: String.raw`$k = 2$` },
        { label: "E", text: String.raw`$k = 10$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Il centro è $C(1, -3)$. Imponiamo $r^2 = 4^2 = 16$:</p>
$$x_0^2 + y_0^2 - k = 16 \implies 1^2 + (-3)^2 - k = 16 \implies 1 + 9 - k = 16 \implies 10 - k = 16 \implies k = -6.$$
<p>Risposta corretta: <strong>A</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($k = 6$):</strong> errore di chi usa $r = 4$ invece di $r^2 = 16$ ($10 - k = 4 \implies k = 6$).</li>
    <li><strong>C ($k = -12$):</strong> errore aritmetico nel calcolare $x_0^2 + y_0^2$.</li>
    <li><strong>D ($k = 2$):</strong> si ottiene usando $(1)^2 + (-3)^2 = 10$ con un segno sbagliato o $r = 2\sqrt{2}$.</li>
    <li><strong>E ($k = 10$):</strong> rende $r^2 = 0$ (circonferenza degenere ridotta al solo centro $C(1,-3)$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti equazioni rappresenta una circonferenza <strong>tangente all'asse $x$</strong> con centro nel punto $C(-3, 2)$?</p>`,
      options: [
        { label: "A", text: String.raw`$(x + 3)^2 + (y - 2)^2 = 9$` },
        { label: "B", text: String.raw`$(x + 3)^2 + (y - 2)^2 = 4$` },
        { label: "C", text: String.raw`$(x - 3)^2 + (y + 2)^2 = 4$` },
        { label: "D", text: String.raw`$(x + 3)^2 + (y - 2)^2 = 2$` },
        { label: "E", text: String.raw`$(x + 3)^2 + (y - 2)^2 = 13$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Con centro $C(-3, 2)$, la parte sinistra deve essere $(x - (-3))^2 + (y - 2)^2 = (x + 3)^2 + (y - 2)^2$. Essendo la circonferenza tangente all'asse $x$, il raggio è uguale alla distanza del centro dall'asse $x$, cioè $r = |y_C| = |2| = 2$, quindi $r^2 = 4$. Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($r^2 = 9$):</strong> è tangente all'asse $y$ ($r = |x_C| = 3$), non all'asse $x$!</li>
    <li><strong>C:</strong> ha il centro sbagliato $C(3, -2)$ (segni non invertiti).</li>
    <li><strong>D ($r^2 = 2$):</strong> dimentica di elevare al quadrato il raggio $r = 2$.</li>
    <li><strong>E ($r^2 = 13$):</strong> passa per l'origine ($r = OC = \sqrt{9+4}$), non è tangente all'asse $x$.</li>
  </ul>
</div>
`
    }
  ]
};
