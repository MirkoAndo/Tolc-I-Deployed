window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-04"] = {
  id: "m2-04",
  sections: {
    intro: String.raw`
<p><strong>Integrazione TOLC-I —</strong> Sebbene il programma essenziale citi esplicitamente parabola, circonferenza ed ellisse, l'<strong>iperbole</strong> compare regolarmente nei quesiti del TOLC-I sotto tre vesti fondamentali: come conica canonica (con fuochi, asintoti ed eccentricità $e \gt 1$), come <strong>iperbole equilatera</strong> riferita agli asintoti ($xy = k$, cioè la proporzionalità inversa!) e come <strong>funzione omografica</strong> ($y = \frac{ax + b}{cx + d}$), indispensabile nello studio di domini, asintoti e grafici elementari.</p>
<p>Questa lezione chiude il Modulo 2 completando il quadro delle quattro coniche non degeneri e collegando la geometria analitica al Modulo 3 sulle funzioni.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire l'iperbole come luogo geometrico ($|PF_1 - PF_2| = 2a$ o $2b$) e distinguere i due orientamenti $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ e $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = -1$.</li>
  <li>Determinare vertici reali, fuochi ($c^2 = a^2 + b^2$), equazioni degli asintoti ($y = \pm \frac{b}{a}x$) ed eccentricità ($e \gt 1$).</li>
  <li>Riconoscere e rappresentare l'iperbole equilatera ($a = b$) sia riferita agli assi ($x^2 - y^2 = \pm a^2$) sia riferita agli asintoti ($xy = k$).</li>
  <li>Trovare centro e asintoti di una funzione omografica $y = \dfrac{ax + b}{cx + d}$ in pochi secondi.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 1.2 (distanza tra due punti), 1.4 (rette perpendicolari) e 2.3 (ellisse canonica e confronto tra le equazioni).</p>
`,
    theory: String.raw`
<h3>1. L'iperbole come luogo geometrico</h3>
<p>Fissati due punti $F_1$ e $F_2$ (<strong>fuochi</strong>) a distanza $2c \gt 0$, l'<strong>iperbole</strong> è l'insieme dei punti $P$ del piano per i quali è costante il <strong>valore assoluto della differenza</strong> delle distanze dai due fuochi:</p>
$$|PF_1 - PF_2| = \text{costante}$$
<p>Per la disuguaglianza triangolare applicata a $PF_1 F_2$, la differenza tra due lati è sempre minore del terzo lato ($2c$): quindi per avere un'iperbole propria deve valere $0 \lt \text{costante} \lt 2c$. Il valore assoluto fa sì che la curva si componga di <strong>due rami distinti e simmetrici</strong> (uno più vicino a $F_1$, uno più vicino a $F_2$).</p>

<h3>2. Le due equazioni canoniche e gli asintoti</h3>
<p>Centrando l'iperbole nell'origine con gli assi sugli assi cartesiani, distinguiamo due orientamenti in base al segno del secondo membro:</p>
<ul>
  <li><strong>Fuochi sull'asse $x$ (segno $+1$):</strong> $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$.
    <br>Ponendo $y = 0$ si trovano i due <strong>vertici reali</strong> $(\pm a, 0)$; ponendo $x = 0$ si ha $y^2 = -b^2$, nessuna intersezione con l'asse $y$! Tutti i punti soddisfano $|x| \ge a$ (nessun punto nella striscia centrale $-a \lt x \lt a$).</li>
  <li><strong>Fuochi sull'asse $y$ (segno $-1$):</strong> $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = -1$ (equivalente a $\dfrac{y^2}{b^2} - \dfrac{x^2}{a^2} = 1$).
    <br>Ponendo $x = 0$ si trovano i due vertici reali $(0, \pm b)$; nessuna intersezione con l'asse $x$! Tutti i punti soddisfano $|y| \ge b$.</li>
</ul>
<p>In <strong>entrambi</strong> i casi valgono le stesse due formule fondamentali:</p>
<ul>
  <li><strong>Relazione focale:</strong> $c^2 = a^2 + b^2$ (con il segno <strong>$+$</strong>! Infatti $c$ è sempre maggiore sia di $a$ sia di $b$, perché i fuochi stanno dentro la concavità dei due rami, oltre i vertici).</li>
  <li><strong>Asintoti:</strong> le due rette passanti per l'origine $y = \pm \dfrac{b}{a}x$, che coincidono con le diagonali del rettangolo $[-a, a] \times [-b, b]$. La curva si avvicina indefinitamente agli asintoti senza mai toccarli.</li>
</ul>
<p>L'<strong>eccentricità</strong> è il rapporto tra $c$ e il semiasse <em>reale</em> (quello che porta il segno $+$): $e = \frac{c}{a}$ nel caso $+1$, $e = \frac{c}{b}$ nel caso $-1$. Poiché $c \gt a$ e $c \gt b$, vale sempre <strong>$e \gt 1$</strong>.</p>

<h3>3. Iperbole equilatera e proporzionalità inversa ($xy = k$)</h3>
<p>Quando $a = b$, gli asintoti $y = \pm x$ sono tra loro <strong>perpendicolari</strong> (le bisettrici dei quadranti): l'iperbole si dice <strong>equilatera</strong>. Ha eccentricità fissa $e = \sqrt{2}$ e forma $x^2 - y^2 = \pm a^2$.</p>
<p>Ruotando il sistema di riferimento di $45^\circ$ in modo che gli asintoti coincidano con gli assi cartesiani $x = 0$ e $y = 0$, l'iperbole equilatera assume la celeberrima forma:</p>
$$xy = k \iff y = \frac{k}{x} \qquad (k \neq 0)$$
<ul>
  <li>Se $k \gt 0$: i due rami giacciono nel <strong>I e III quadrante</strong> (è il grafico della proporzionalità inversa positiva!).</li>
  <li>Se $k \lt 0$: i due rami giacciono nel <strong>II e IV quadrante</strong>.</li>
</ul>

<h3>4. La funzione omografica</h3>
<p>Traslando un'iperbole equilatera $xy = k$ di centro $O(0,0)$ in un nuovo centro $C(x_0, y_0)$ si ottiene la <strong>funzione omografica</strong>:</p>
$$y = \frac{ax + b}{cx + d} \qquad (\text{con } c \neq 0 \text{ e } ad - bc \neq 0)$$
<p>Il vincolo $c \neq 0$ impedisce che diventi una retta; il vincolo $ad - bc \neq 0$ impedisce che numeratore e denominatore siano proporzionali (nel qual caso la frazione si semplificherebbe in una costante). Quando entrambe le condizioni valgono, la curva è un'iperbole equilatera con:</p>
<ul>
  <li><strong>asintoto verticale:</strong> $x = -\dfrac{d}{c}$ (valore che annulla il denominatore);</li>
  <li><strong>asintoto orizzontale:</strong> $y = \dfrac{a}{c}$ (rapporto tra i coefficienti della $x$);</li>
  <li><strong>centro di simmetria:</strong> $C\!\left(-\dfrac{d}{c},\; \dfrac{a}{c}\right)$.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Iperbole come luogo geometrico</div>
  <p>Fissati due punti $F_1$ e $F_2$ (<strong>fuochi</strong>) distanti $2c \gt 0$ e una costante $2M$ con $0 \lt 2M \lt 2c$, l'<strong>iperbole</strong> è il luogo dei punti $P(x, y)$ del piano tali che:</p>
  $$\big|d(P, F_1) - d(P, F_2)\big| = 2M$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Asintoti</div>
  <p>Si chiamano <strong>asintoti</strong> dell'iperbole le due rette passanti per il centro di simmetria verso cui i rami della curva si avvicinano arbitrariamente quando $|x|, |y| \to +\infty$, senza mai intersecarle. Per la forma canonica sono $y = \pm \dfrac{b}{a}x$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Iperbole equilatera e funzione omografica</div>
  <p>Un'iperbole è <strong>equilatera</strong> se $a = b$, ossia se i suoi asintoti sono perpendicolari ($e = \sqrt{2}$). Una <strong>funzione omografica</strong> è un'iperbole equilatera con asintoti paralleli agli assi cartesiani, di equazione $y = \dfrac{ax + b}{cx + d}$ ($c \neq 0$, $ad - bc \neq 0$).</p>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Grandezza</th>
        <th>Fuochi su $x$: $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$</th>
        <th>Fuochi su $y$: $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = -1$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Vertici reali</td>
        <td>$(\pm a, 0)$ (nessun punto con $|x| \lt a$)</td>
        <td>$(0, \pm b)$ (nessun punto con $|y| \lt b$)</td>
      </tr>
      <tr>
        <td>Relazione focale $c$</td>
        <td colspan="2">$c^2 = a^2 + b^2 \implies c = \sqrt{a^2 + b^2}$</td>
      </tr>
      <tr>
        <td>Fuochi $F_1, F_2$</td>
        <td>$(\pm c, 0)$</td>
        <td>$(0, \pm c)$</td>
      </tr>
      <tr>
        <td>Asintoti</td>
        <td colspan="2">$y = \pm \dfrac{b}{a}x$ &nbsp;(in forma unica: $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 0$)</td>
      </tr>
      <tr>
        <td>Eccentricità $e$</td>
        <td>$e = \dfrac{c}{a} = \sqrt{1 + \dfrac{b^2}{a^2}} \gt 1$</td>
        <td>$e = \dfrac{c}{b} = \sqrt{1 + \dfrac{a^2}{b^2}} \gt 1$</td>
      </tr>
      <tr>
        <td>Differenza $|PF_1 - PF_2|$</td>
        <td>$2a$</td>
        <td>$2b$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Iperbole equilatera riferita agli asintoti e funzione omografica</div>
  <ul>
    <li><strong>Riferita agli asintoti:</strong> $xy = k \iff y = \dfrac{k}{x}$ ($k \neq 0$). Asintoti: $x = 0, y = 0$; centro: $O(0,0)$; vertici: $(\sqrt{k}, \sqrt{k})$ e $(-\sqrt{k}, -\sqrt{k})$ se $k \gt 0$; $(\sqrt{|k|}, -\sqrt{|k|})$ e $(-\sqrt{|k|}, \sqrt{|k|})$ se $k \lt 0$.</li>
    <li><strong>Funzione omografica:</strong> $y = \dfrac{ax + b}{cx + d}$ ($c \neq 0$, $ad - bc \neq 0$).
      $$\text{Asintoto verticale: } x = -\frac{d}{c}, \qquad \text{Asintoto orizzontale: } y = \frac{a}{c}, \qquad \text{Centro: } C\!\left(-\frac{d}{c},\; \frac{a}{c}\right)$$</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché gli asintoti di $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ sono $y = \pm \frac{b}{a}x$</div>
  <p>Ricaviamo $|y|$ dall'equazione canonica (per $|x| \ge a$):</p>
  $$\frac{y^2}{b^2} = \frac{x^2}{a^2} - 1 \implies y^2 = \frac{b^2}{a^2}(x^2 - a^2) \implies y = \pm \frac{b}{a}\sqrt{x^2 - a^2}$$
  <p>Quando $|x|$ diventa molto grande ($|x| \gg a$), il termine costante $a^2$ sotto radice diventa trascurabile rispetto a $x^2$, dunque $\sqrt{x^2 - a^2} \lt |x|$ ma la differenza:</p>
  $$|x| - \sqrt{x^2 - a^2} = \frac{x^2 - (x^2 - a^2)}{|x| + \sqrt{x^2 - a^2}} = \frac{a^2}{|x| + \sqrt{x^2 - a^2}} \xrightarrow{|x| \to +\infty} 0$$
  <p>Pertanto la distanza verticale tra il punto dell'iperbole e la retta $y = \pm \dfrac{b}{a}x$ tende a $0$ rimanendo sempre strettamente positiva (l'iperbole non interseca mai gli asintoti). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Asintoti della funzione omografica tramite divisione polinomiale</div>
  <p>Riscriviamo $y = \dfrac{ax + b}{cx + d}$ (con $c \neq 0$) eseguendo una semplice divisione algebrica:</p>
  $$y = \frac{\frac{a}{c}(cx + d) + \left(b - \frac{ad}{c}\right)}{cx + d} = \frac{a}{c} + \frac{bc - ad}{c(cx + d)}$$
  <p>Spostando $\frac{a}{c}$ a sinistra e ponendo $x' = x + \frac{d}{c}$, $y' = y - \frac{a}{c}$ e $k = \frac{bc - ad}{c^2}$, l'equazione diventa esattamente:</p>
  $$x' \cdot y' = k$$
  <p>Poiché $ad - bc \neq 0 \iff k \neq 0$, si tratta di un'iperbole equilatera riferita agli assi traslati $x' = 0 \iff x = -\dfrac{d}{c}$ e $y' = 0 \iff y = \dfrac{a}{c}$, con centro $C\!\left(-\dfrac{d}{c}, \dfrac{a}{c}\right)$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Studio completo dell'iperbole $16x^2 - 9y^2 = 144$</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Riduci in forma canonica $16x^2 - 9y^2 = 144$ e determina vertici reali, fuochi, asintoti ed eccentricità.</p>
    <ol class="step-list">
      <li>Dividiamo tutto per $144$: $\dfrac{x^2}{9} - \dfrac{y^2}{16} = 1$.</li>
      <li>Il secondo membro è $+1$: i vertici reali e i fuochi stanno sull'<strong>asse $x$</strong>.</li>
      <li>Leggiamo $a = \sqrt{9} = 3$ e $b = \sqrt{16} = 4$. Vertici reali: $A_1(-3, 0)$ e $A_2(3, 0)$.</li>
      <li><strong>Fuochi:</strong> $c^2 = a^2 + b^2 = 9 + 16 = 25 \implies c = 5$. Quindi $F_1(-5, 0)$ e $F_2(5, 0)$.</li>
      <li><strong>Asintoti:</strong> $y = \pm \dfrac{b}{a}x = \pm \dfrac{4}{3}x$.</li>
      <li><strong>Eccentricità:</strong> $e = \dfrac{c}{a} = \dfrac{5}{3} \gt 1$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Iperbole con fuochi sull'asse $y$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Data $4x^2 - 9y^2 + 36 = 0$, determina se i fuochi stanno sull'asse $x$ o $y$, vertici reali, asintoti ed eccentricità.</p>
    <ol class="step-list">
      <li>Portiamo il termine noto a destra: $4x^2 - 9y^2 = -36$.</li>
      <li>Dividiamo per $+36$ (mantenendo il segno $-$ a destra per riconoscere subito l'orientamento):
      $$\frac{x^2}{9} - \frac{y^2}{4} = -1 \quad \left(\text{cioè } \frac{y^2}{4} - \frac{x^2}{9} = 1\right).$$</li>
      <li>Essendo presente il segno $-1$ (termine $+y^2$), i vertici reali e i fuochi stanno sull'<strong>asse $y$</strong>!</li>
      <li>Leggiamo $a = 3$ e $b = 2$. Vertici reali: $(0, -2)$ e $(0, 2)$.</li>
      <li>$c = \sqrt{a^2 + b^2} = \sqrt{9 + 4} = \sqrt{13} \implies$ fuochi $(0, \pm \sqrt{13})$.</li>
      <li>Asintoti: $y = \pm \dfrac{b}{a}x = \pm \dfrac{2}{3}x$ (la formula degli asintoti è sempre $\pm \frac{b}{a}x$!).</li>
      <li>Eccentricità (dividendo per il semiasse <em>reale</em> $b = 2$): $e = \dfrac{c}{b} = \dfrac{\sqrt{13}}{2} \gt 1$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Studio rapido di una funzione omografica</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina centro di simmetria, asintoti, dominio e intersezioni con gli assi della funzione omografica $y = \dfrac{2x - 1}{x + 3}$.</p>
    <ol class="step-list">
      <li>Identifichiamo $a = 2, b = -1, c = 1, d = 3$. Controlliamo che non sia degenere: $c = 1 \neq 0$ e $ad - bc = 2(3) - (-1)(1) = 7 \neq 0$. È una vera iperbole equilatera traslata!</li>
      <li><strong>Dominio e asintoto verticale:</strong> $x + 3 \neq 0 \implies x \neq -3$. Asintoto verticale: <strong>$x = -3$</strong>.</li>
      <li><strong>Asintoto orizzontale:</strong> $y = \dfrac{a}{c} = \dfrac{2}{1} = 2$, cioè <strong>$y = 2$</strong>.</li>
      <li><strong>Centro di simmetria:</strong> <strong>$C(-3, 2)$</strong>.</li>
      <li><strong>Intersezioni con gli assi:</strong> con $y$ ($x = 0$): $y = -\dfrac{1}{3} \implies \left(0, -\frac{1}{3}\right)$; con $x$ ($y = 0$): $2x - 1 = 0 \implies x = \dfrac{1}{2} \implies \left(\frac{1}{2}, 0\right)$. (Questi due punti giacciono nel quadrante in basso a destra rispetto al centro $C(-3, 2)$, confermando che la curva occupa il II e IV «quadrante» centrato in $C$!)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 350" width="640" height="350" role="img" aria-label="Iperbole x^2/9 - y^2/16 = 1 con asintoti y = ±(4/3)x, rettangolo degli asintoti, vertici (±3,0) e fuochi (±5,0)">
    <!-- Griglia (O in 320, 175; scala 1u = 28px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="152" y1="20" x2="152" y2="332"></line>
      <line x1="180" y1="20" x2="180" y2="332"></line>
      <line x1="208" y1="20" x2="208" y2="332"></line>
      <line x1="236" y1="20" x2="236" y2="332"></line>
      <line x1="264" y1="20" x2="264" y2="332"></line>
      <line x1="292" y1="20" x2="292" y2="332"></line>
      <line x1="348" y1="20" x2="348" y2="332"></line>
      <line x1="376" y1="20" x2="376" y2="332"></line>
      <line x1="404" y1="20" x2="404" y2="332"></line>
      <line x1="432" y1="20" x2="432" y2="332"></line>
      <line x1="460" y1="20" x2="460" y2="332"></line>
      <line x1="488" y1="20" x2="488" y2="332"></line>
      <line x1="120" y1="35" x2="520" y2="35"></line>
      <line x1="120" y1="63" x2="520" y2="63"></line>
      <line x1="120" y1="91" x2="520" y2="91"></line>
      <line x1="120" y1="119" x2="520" y2="119"></line>
      <line x1="120" y1="147" x2="520" y2="147"></line>
      <line x1="120" y1="203" x2="520" y2="203"></line>
      <line x1="120" y1="231" x2="520" y2="231"></line>
      <line x1="120" y1="259" x2="520" y2="259"></line>
      <line x1="120" y1="287" x2="520" y2="287"></line>
      <line x1="120" y1="315" x2="520" y2="315"></line>
    </g>

    <!-- Rettangolo fondamentale [-3, 3] x [-4, 4] -> x:[236,404], y:[63,287] -->
    <rect x="236" y="63" width="168" height="224" fill="none" stroke="#444c56" stroke-width="1.4" stroke-dasharray="4,4"></rect>

    <!-- Assi -->
    <line x1="104" y1="175" x2="536" y2="175" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="544,175 533,169 533,181" fill="#c9d1d9"></polygon>
    <text x="550" y="180" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">x</text>

    <line x1="320" y1="340" x2="320" y2="18" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="320,10 314,21 326,21" fill="#c9d1d9"></polygon>
    <text x="330" y="18" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">y</text>

    <!-- Asintoti y = ±(4/3)x -->
    <line x1="202.4" y1="331.8" x2="437.6" y2="18.2" stroke="#e3b341" stroke-width="1.7" stroke-dasharray="6,4"></line>
    <line x1="202.4" y1="18.2" x2="437.6" y2="331.8" stroke="#e3b341" stroke-width="1.7" stroke-dasharray="6,4"></line>
    <text x="444" y="28" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">y = (4/3)x</text>
    <text x="444" y="330" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">y = −(4/3)x</text>

    <!-- Ramo destro iperbole x^2/9 - y^2/16 = 1 -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"
      points="457.8,29.4 438.8,63.0 425.0,91.0 413.9,119.0 406.6,147.0 404.0,175.0 406.6,203.0 413.9,231.0 425.0,259.0 438.8,287.0 457.8,320.6"></polyline>

    <!-- Ramo sinistro -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"
      points="182.2,29.4 201.2,63.0 215.0,91.0 226.1,119.0 233.4,147.0 236.0,175.0 233.4,203.0 226.1,231.0 215.0,259.0 201.2,287.0 182.2,320.6"></polyline>

    <!-- Vertici reali -->
    <circle cx="236" cy="175" r="5" fill="#3fb950" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="242" y="192" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">(-3,0)</text>
    <circle cx="404" cy="175" r="5" fill="#3fb950" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="398" y="192" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="end">(3,0)</text>

    <!-- Fuochi -->
    <circle cx="180" cy="175" r="5.2" fill="#f78166" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="174" y="164" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="end">F₁(-5,0)</text>
    <circle cx="460" cy="175" r="5.2" fill="#f78166" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="466" y="164" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166">F₂(5,0)</text>

    <!-- Etichetta a, b -->
    <text x="362" y="168" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950" text-anchor="middle">a = 3</text>
    <text x="312" y="114" font-family="system-ui, sans-serif" font-size="11" fill="#d2a8ff" text-anchor="end">b = 4</text>
    <text x="320" y="344" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">c² = a² + b² = 9 + 16 = 25 → c = 5 • e = 5/3 &gt; 1</text>
  </svg>
  <div class="visual-caption">Figura 1 — L'iperbole $\dfrac{x^2}{9} - \dfrac{y^2}{16} = 1$ dell'Esempio 1 con il rettangolo fondamentale $[-3,3]\times[-4,4]$, gli asintoti $y = \pm \frac{4}{3}x$ (diagonali del rettangolo), i vertici $(\pm 3, 0)$ e i fuochi $(\pm 5, 0)$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 230" width="640" height="230" role="img" aria-label="Confronto tra iperbole equilatera xy = 2 (I e III quadrante) e xy = -2 (II e IV quadrante)">
    <!-- Pannello sinistro: xy = k > 0 -->
    <rect x="20" y="16" width="285" height="198" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="162" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">xy = k con k &gt; 0 (I e III quad.)</text>
    <line x1="46" y1="120" x2="278" y2="120" stroke="#9aa4b2" stroke-width="1.4" stroke-dasharray="4,3"></line>
    <line x1="162" y1="202" x2="162" y2="48" stroke="#9aa4b2" stroke-width="1.4" stroke-dasharray="4,3"></line>
    <!-- k = 1, scale 1u = 28px -> x*y = 784 px^2 -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.5" stroke-linecap="round"
      points="174,55 178,71 184,84 190,92 199,99 214,105 240,110 274,113"></polyline>
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.5" stroke-linecap="round"
      points="50,127 84,130 110,135 125,141 134,148 140,156 146,169 150,185"></polyline>
    <text x="234" y="78" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">y = k/x</text>

    <!-- Pannello destro: xy = k < 0 -->
    <rect x="335" y="16" width="285" height="198" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="477" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">xy = k con k &lt; 0 (II e IV quad.)</text>
    <line x1="361" y1="120" x2="593" y2="120" stroke="#9aa4b2" stroke-width="1.4" stroke-dasharray="4,3"></line>
    <line x1="477" y1="202" x2="477" y2="48" stroke="#9aa4b2" stroke-width="1.4" stroke-dasharray="4,3"></line>
    <polyline fill="none" stroke="#f78166" stroke-width="2.5" stroke-linecap="round"
      points="465,55 461,71 455,84 449,92 440,99 425,105 399,110 365,113"></polyline>
    <polyline fill="none" stroke="#f78166" stroke-width="2.5" stroke-linecap="round"
      points="589,127 555,130 529,135 514,141 505,148 499,156 493,169 489,185"></polyline>
    <text x="396" y="78" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">y = k/x</text>
  </svg>
  <div class="visual-caption">Figura 2 — Iperbole equilatera riferita agli asintoti $xy = k$ (proporzionalità inversa): il segno di $k$ determina i due quadranti occupati.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare $c^2 = |a^2 - b^2|$ invece di $c^2 = a^2 + b^2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $\dfrac{x^2}{16} - \dfrac{y^2}{9} = 1$, calcolare $c = \sqrt{16 - 9} = \sqrt{7}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quella è la formula dell'<em>ellisse</em>! Nell'iperbole i fuochi stanno sempre <em>oltre</em> i vertici, quindi $c$ deve essere maggiore sia di $a$ sia di $b$ (ed eccentricità $e \gt 1$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> memorizza il contrasto con l'ellisse: <strong>ellisse</strong> ($+$ nell'equazione $\to -$ in $c^2$); <strong>iperbole</strong> ($-$ nell'equazione $\to +$ in $c^2$). Qui $c = \sqrt{16 + 9} = 5$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scrivere gli asintoti come $y = \pm \frac{a}{b}x$ invece di $y = \pm \frac{b}{a}x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $\dfrac{x^2}{9} - \dfrac{y^2}{16} = 1$, scrivere $y = \pm \frac{3}{4}x$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> basta porre $\frac{x^2}{9} - \frac{y^2}{16} = 0$ e ricavare $y$: viene $\frac{y^2}{16} = \frac{x^2}{9} \implies y = \pm \frac{4}{3}x$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per non imparare formule a memoria, sostituisci mentalmente il termine noto con $0$ e risolvi rispetto a $y$! Funziona sia con $+1$ sia con $-1$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Sbagliare l'asintoto orizzontale della funzione omografica quando i termini sono riordinati</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $y = \dfrac{3 - 2x}{x + 1}$, dire che l'asintoto orizzontale è $y = 3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la formula $y = \frac{a}{c}$ prende il coefficiente della $x$ al numeratore diviso il coefficiente della $x$ al denominatore, <em>non</em> il primo numero scritto a caso!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riordina sempre in forma $y = \dfrac{-2x + 3}{1\cdot x + 1}$, ottenendo asintoto orizzontale $y = \dfrac{-2}{1} = -2$ e verticale $x = -1$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare il caso degenere $ad - bc = 0$ nella funzione omografica</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> classificare $y = \dfrac{2x + 4}{x + 2}$ come un'iperbole equilatera.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> qui $ad - bc = 2(2) - 4(1) = 0$: infatti $\dfrac{2(x + 2)}{x + 2} = 2$ per ogni $x \neq -2$! È una retta orizzontale privata del punto $(-2, 2)$, non un'iperbole.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre che numeratore e denominatore non siano proporzionali ($ad - bc \neq 0$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Equazione canonica: $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = +1$ (vertici/fuochi su $x$) oppure $-1$ (vertici/fuochi su $y$).</li>
    <li>Relazione focale (in entrambi i casi): $c^2 = a^2 + b^2$ (con il $+$!); eccentricità $e = \frac{c}{\text{semiasse reale}} \gt 1$.</li>
    <li>Asintoti (in entrambi i casi): $y = \pm \dfrac{b}{a}x$ (si ottengono ponendo $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 0$).</li>
    <li>Iperbole equilatera: $a = b$ ($e = \sqrt{2}$); riferita agli asintoti ha equazione $xy = k$ ($k \gt 0$ in I e III quad., $k \lt 0$ in II e IV quad.).</li>
    <li>Funzione omografica $y = \dfrac{ax + b}{cx + d}$ ($c \neq 0, ad - bc \neq 0$): asintoto verticale $x = -\frac{d}{c}$, asintoto orizzontale $y = \frac{a}{c}$, centro $C\!\left(-\frac{d}{c}, \frac{a}{c}\right)$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Data l'iperbole di equazione $\dfrac{x^2}{25} - \dfrac{y^2}{144} = 1$, determina vertici reali, fuochi, asintoti ed eccentricità.</p>`,
      answer: String.raw`Vertici $(\pm 5, 0)$; fuochi $(\pm 13, 0)$; asintoti $y = \pm \frac{12}{5}x$; $e = \frac{13}{5}$.`,
      solution: String.raw`
<ol>
  <li>$a^2 = 25 \implies a = 5$; $b^2 = 144 \implies b = 12$. Il segno è $+1$, quindi vertici e fuochi sono sull'asse $x$.</li>
  <li>Vertici reali: $(\pm 5, 0)$.</li>
  <li>$c = \sqrt{a^2 + b^2} = \sqrt{25 + 144} = \sqrt{169} = 13$ (terna pitagorica $5$-$12$-$13$!). Fuochi: $(\pm 13, 0)$.</li>
  <li>Asintoti: $y = \pm \dfrac{12}{5}x$. Eccentricità: $e = \dfrac{c}{a} = \dfrac{13}{5}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina centro di simmetria e asintoti delle seguenti funzioni omografiche: (a) $y = \dfrac{3x + 2}{x - 4}$; (b) $y = \dfrac{5 - x}{2x + 6}$.</p>`,
      answer: String.raw`(a) $C(4, 3)$, $x=4$, $y=3$; (b) $C\!\left(-3, -\frac{1}{2}\right)$, $x=-3$, $y=-\frac{1}{2}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> $a = 3, b = 2, c = 1, d = -4$ ($ad - bc = -14 \neq 0$): asintoto verticale $x = 4$, orizzontale $y = 3$, centro $C(4, 3)$.</li>
  <li><strong>(b)</strong> Riordiniamo: $y = \dfrac{-x + 5}{2x + 6}$ ($a = -1, b = 5, c = 2, d = 6$, $ad - bc = -16 \neq 0$): asintoto verticale $x = -\dfrac{6}{2} = -3$, orizzontale $y = -\dfrac{1}{2}$, centro $C\!\left(-3, -\frac{1}{2}\right)$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina l'equazione canonica dell'iperbole con centro nell'origine e fuochi sull'asse $x$ passante per il punto $P(5, 3)$ e avente un asintoto di equazione $y = \dfrac{3}{4}x$.</p>`,
      answer: String.raw`$\dfrac{x^2}{9} - \dfrac{16y^2}{81} = 1$, equivalente a $9x^2 - 16y^2 = 81$.`,
      solution: String.raw`
<ol>
  <li>Dall'asintoto $y = \dfrac{b}{a}x = \dfrac{3}{4}x$ ricaviamo $\dfrac{b}{a} = \dfrac{3}{4} \implies b = \dfrac{3}{4}a$, cioè $b^2 = \dfrac{9}{16}a^2$.</li>
  <li>Imponiamo il passaggio per $P(5, 3)$ nell'equazione $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$:
  $$\frac{25}{a^2} - \frac{9}{\frac{9}{16}a^2} = 1 \implies \frac{25}{a^2} - \frac{16}{a^2} = 1 \implies \frac{9}{a^2} = 1 \implies a^2 = 9.$$</li>
  <li>Ricaviamo $b^2 = \dfrac{9}{16}\cdot 9 = \dfrac{81}{16}$.</li>
  <li>L'equazione cercata è $\dfrac{x^2}{9} - \dfrac{16y^2}{81} = 1$ (equivalente a $9x^2 - 16y^2 = 81$). (Verifica: per $(5, 3)$, $\frac{25}{9} - \frac{144}{81} = \frac{25}{9} - \frac{16}{9} = 1$!)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Trova i punti di intersezione tra l'iperbole equilatera $xy = 6$ e la retta $x - y - 1 = 0$ e calcola la distanza tra i due punti trovati.</p>`,
      answer: String.raw`$A(-2, -3)$ e $B(3, 2)$; distanza $AB = 5\sqrt{2}$.`,
      solution: String.raw`
<ol>
  <li>Dalla retta ricaviamo $x = y + 1$ e sostituiamo in $xy = 6$:
  $$(y + 1)y = 6 \implies y^2 + y - 6 = 0 \implies (y + 3)(y - 2) = 0.$$</li>
  <li>Otteniamo $y_1 = -3 \implies x_1 = -2$ e $y_2 = 2 \implies x_2 = 3$. I punti sono $A(-2, -3)$ e $B(3, 2)$.</li>
  <li>La distanza è $AB = \sqrt{(3 - (-2))^2 + (2 - (-3))^2} = \sqrt{5^2 + 5^2} = \sqrt{50} = 5\sqrt{2}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti equazioni rappresenta un'<strong>iperbole equilatera</strong> nel piano cartesiano?</p>`,
      options: [
        { label: "A", text: String.raw`$x^2 + y^2 = 9$` },
        { label: "B", text: String.raw`$\dfrac{x^2}{4} - \dfrac{y^2}{9} = 1$` },
        { label: "C", text: String.raw`$x^2 - y^2 = -16$` },
        { label: "D", text: String.raw`$\dfrac{x^2}{4} + \dfrac{y^2}{9} = 1$` },
        { label: "E", text: String.raw`$y = \dfrac{x + 2}{2x + 4}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Un'iperbole è equilatera quando $a = b$ (asintoti perpendicolari $y = \pm x$). Riscrivendo <strong>C</strong> come $\dfrac{x^2}{16} - \dfrac{y^2}{16} = -1$ si vede subito che $a = b = 4$ (iperbole equilatera con fuochi sull'asse $y$!). Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> è una circonferenza (segno $+$ tra $x^2$ e $y^2$).</li>
    <li><strong>B:</strong> è un'iperbole <em>non</em> equilatera perché $a = 2 \neq 3 = b$.</li>
    <li><strong>D:</strong> è un'ellisse.</li>
    <li><strong>E:</strong> trappola classica! Poiché $ad - bc = 4 - 4 = 0$, si semplifica nella costante $y = \frac{1}{2}$ (con $x \neq -2$), non è un'iperbole.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quali valori reali del parametro $k$ l'equazione $\dfrac{x^2}{k - 3} + \dfrac{y^2}{k - 7} = 1$ rappresenta un'<strong>iperbole</strong> (con centro nell'origine)?</p>`,
      options: [
        { label: "A", text: String.raw`$k \gt 7$` },
        { label: "B", text: String.raw`$3 \lt k \lt 7$` },
        { label: "C", text: String.raw`$k \lt 3$` },
        { label: "D", text: String.raw`$k \neq 3$ e $k \neq 7$` },
        { label: "E", text: String.raw`$k \lt 3$ oppure $k \gt 7$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>L'equazione $\dfrac{x^2}{A} + \dfrac{y^2}{B} = 1$ rappresenta un'iperbole se e solo se i due denominatori $A$ e $B$ sono <strong>discordi</strong> ($A \cdot B \lt 0$):</p>
$$(k - 3)(k - 7) \lt 0 \iff 3 \lt k \lt 7.$$
<p>Infatti per $3 \lt k \lt 7$ si ha $k - 3 \gt 0$ e $k - 7 \lt 0$ (iperbole con fuochi sull'asse $x$)! Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($k \gt 7$):</strong> entrambi i denominatori sono positivi $\implies$ rappresenta un'<em>ellisse</em>.</li>
    <li><strong>C ($k \lt 3$):</strong> entrambi i denominatori sono negativi $\implies$ equazione <em>impossibile</em> (nessun punto reale).</li>
    <li><strong>D:</strong> include sia ellissi ($k \gt 7$) sia insiemi vuoti ($k \lt 3$).</li>
    <li><strong>E:</strong> corrisponde a $(k-3)(k-7) \gt 0$ (denominatori concordi, cioè il contrario!).</li>
  </ul>
</div>
`
    }
  ]
};
