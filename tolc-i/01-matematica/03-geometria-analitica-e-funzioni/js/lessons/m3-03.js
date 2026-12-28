window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-03"] = {
  id: "m3-03",
  sections: {
    intro: String.raw`
<p>Prima di imparare a trasformare, traslare e combinare grafici complessi, ogni studente che prepara il TOLC-I deve possedere un <strong>atlante mentale istantaneo</strong> dei grafici delle funzioni elementari. Riconoscere a colpo d'occhio la forma di $y = x^2$, $y = x^3$, $y = |x|$, $y = \sqrt{x}$, $y = \sqrt[3]{x}$ e $y = \frac{1}{x}$ — insieme ai rispettivi domini, immagini, zeri, simmetrie e asintoti — permette di risparmiare minuti preziosissimi durante il test.</p>
<p>In questa lezione raccogliamo in modo organico e comparativo tutte le funzioni algebriche elementari (rimandando le potenze generali, le esponenziali e le logaritmiche al Modulo 4), completando il quadro con la funzione segno e la funzione parte intera.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Associare senza esitazione espressione analitica e grafico delle funzioni: costante, identità, affine, quadratica, cubica, valore assoluto, segno, radice quadrata, radice cubica e reciproca.</li>
  <li>Indicare dominio, immagine, monotonia, parità/disparità, intersezioni con gli assi ed eventuali asintoti per ciascuna funzione elementare.</li>
  <li>Confrontare l'andamento reciproco di $x$, $x^2$, $x^3$ e $\sqrt{x}$ negli intervalli chiave $(0, 1)$ e $(1, +\infty)$.</li>
  <li>Leggere da un grafico qualitativo l'equazione più plausibile escludendo distrattori tramite punti notevoli, segno e simmetria.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 1.3 (retta), 2.1 (parabola), 2.4 (iperbole equilatera $xy = k$), 3.1 (dominio e immagine) e 3.2 (parità, monotonia, iniettività e funzione inversa).</p>
`,
    theory: String.raw`
<h3>1. Funzioni costante, identità e affini</h3>
<ul>
  <li><strong>Funzione costante $f(x) = c$:</strong> retta orizzontale. Dominio $\mathbb{R}$, immagine $\{c\}$, funzione <em>pari</em>, né strettamente crescente né strettamente decrescente, non iniettiva.</li>
  <li><strong>Funzione identità $f(x) = x$:</strong> bisettrice del I e III quadrante. Dominio $\mathbb{R}$, immagine $\mathbb{R}$, <em>dispari</em>, strettamente crescente, biiettiva (inversa di sé stessa!).</li>
  <li><strong>Funzione affine $f(x) = mx + q$ ($m \neq 0$):</strong> retta obliqua con intercetta $(0, q)$ e zero $(-q/m, 0)$. Dominio $\mathbb{R}$, immagine $\mathbb{R}$, biiettiva; strettamente crescente se $m \gt 0$, strettamente decrescente se $m \lt 0$. È dispari solo se $q = 0$.</li>
</ul>

<h3>2. Funzioni quadratica ($x^2$) e cubica ($x^3$)</h3>
<ul>
  <li><strong>Quadratica $f(x) = x^2$:</strong> parabola con vertice nell'origine e concavità verso l'alto. Dominio $\mathbb{R}$, immagine $[0, +\infty)$, <strong>pari</strong>, decrescente su $(-\infty, 0]$ e crescente su $[0, +\infty)$. Non iniettiva su $\mathbb{R}$.</li>
  <li><strong>Cubica $f(x) = x^3$:</strong> curva a «S» passante per $(-1,-1)$, $(0,0)$, $(1,1)$ con flesso a tangente orizzontale nell'origine. Dominio $\mathbb{R}$, immagine $\mathbb{R}$, <strong>dispari</strong>, strettamente crescente su tutto $\mathbb{R}$, biiettiva!</li>
</ul>

<h3>3. Valore assoluto ($|x|$) e funzione segno ($\operatorname{sgn}(x)$)</h3>
<ul>
  <li><strong>Valore assoluto $f(x) = |x|$:</strong> coincide con $y = x$ per $x \ge 0$ e con $y = -x$ per $x \lt 0$, formando una caratteristica «V» con vertice (punto angoloso!) nell'origine. Dominio $\mathbb{R}$, immagine $[0, +\infty)$, <strong>pari</strong>, decrescente su $(-\infty, 0]$ e crescente su $[0, +\infty)$.</li>
  <li><strong>Funzione segno $f(x) = \operatorname{sgn}(x)$:</strong> definita a tratti come $+1$ se $x \gt 0$, $0$ se $x = 0$, $-1$ se $x \lt 0$. Per $x \neq 0$ coincide con $\dfrac{|x|}{x} = \dfrac{x}{|x|}$. Dominio $\mathbb{R}$, immagine $\{-1, 0, 1\}$, <strong>dispari</strong>, ha un salto in $x = 0$.</li>
</ul>

<h3>4. Radice quadrata ($\sqrt{x}$) e radice cubica ($\sqrt[3]{x}$)</h3>
<ul>
  <li><strong>Radice quadrata $f(x) = \sqrt{x}$:</strong> è la funzione <em>inversa</em> di $x^2$ ristretta a $[0, +\infty)$, quindi è il ramo superiore della parabola orizzontale $x = y^2$ (simmetrico di $y = x^2$ rispetto a $y = x$). Dominio $[0, +\infty)$, immagine $[0, +\infty)$, strettamente crescente, né pari né dispari. <em>Ricorda:</em> per $0 \lt x \lt 1$ sta <strong>sopra</strong> $y = x$ (es. $\sqrt{0{,}25} = 0{,}5 \gt 0{,}25$)!</li>
  <li><strong>Radice cubica $f(x) = \sqrt[3]{x}$:</strong> è la funzione <em>inversa</em> di $x^3$ su tutto $\mathbb{R}$ (simmetrica di $y = x^3$ rispetto a $y = x$). Dominio $\mathbb{R}$, immagine $\mathbb{R}$, <strong>dispari</strong>, strettamente crescente, biiettiva, con tangente verticale nell'origine.</li>
</ul>

<h3>5. Funzione reciproca ($1/x$)</h3>
<p>La funzione $f(x) = \dfrac{1}{x}$ descrive l'iperbole equilatera $xy = 1$ situata nel I e III quadrante. Dominio $\mathbb{R}\setminus\{0\}$, immagine $\mathbb{R}\setminus\{0\}$, <strong>dispari</strong>, biiettiva sul proprio dominio, con asintoto verticale $x = 0$ e asintoto orizzontale $y = 0$.</p>
<p><em>Attenzione a un tranello classico sulla monotonia:</em> $f(x) = \dfrac{1}{x}$ è strettamente decrescente su $(-\infty, 0)$ e strettamente decrescente su $(0, +\infty)$, ma <strong>non è decrescente su tutto $\mathbb{R}\setminus\{0\}$</strong>! Infatti $-1 \lt 1$, ma $f(-1) = -1 \lt 1 = f(1)$.</p>

<h3>6. Confronto rapido tra grafici in $(0, 1)$ e $(1, +\infty)$</h3>
<p>Per distinguere velocemente curve che passano tutte per $(0, 0)$ e $(1, 1)$ è indispensabile memorizzare il loro ordinamento verticale:</p>
<ul>
  <li>Per <strong>$x \gt 1$</strong>: $x^3 \gt x^2 \gt x \gt \sqrt{x} \gt \sqrt[3]{x} \gt \dfrac{1}{x}$ (elevare a potenza maggiore ingrandisce il numero!).</li>
  <li>Per <strong>$0 \lt x \lt 1$</strong>: l'ordine si <strong>inverte completamente</strong>! $\dfrac{1}{x} \gt \sqrt[3]{x} \gt \sqrt{x} \gt x \gt x^2 \gt x^3$ (es. per $x = \frac{1}{8}$: $x^3 = \frac{1}{512}$, $x^2 = \frac{1}{64}$, $x = \frac{1}{8}$, $\sqrt[3]{x} = \frac{1}{2}$, $\frac{1}{x} = 8$!).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Funzione valore assoluto e funzione segno</div>
  $$|x| = \begin{cases} x & \text{se } x \ge 0 \\ -x & \text{se } x \lt 0 \end{cases}, \qquad \operatorname{sgn}(x) = \begin{cases} 1 & \text{se } x \gt 0 \\ 0 & \text{se } x = 0 \\ -1 & \text{se } x \lt 0 \end{cases}$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Punto angoloso e punto di flesso a tangente verticale/orizzontale</div>
  <ul>
    <li>Il punto $(0, 0)$ per $y = |x|$ è un <strong>punto angoloso</strong> (la curva cambia pendenza bruscamente da $-1$ a $+1$).</li>
    <li>Il punto $(0, 0)$ per $y = x^3$ è un <strong>flesso a tangente orizzontale</strong> (la curva attraversa la retta $y = 0$ cambiando concavità).</li>
    <li>Il punto $(0, 0)$ per $y = \sqrt[3]{x}$ è un <strong>flesso a tangente verticale</strong> (simmetrico di quello di $x^3$ rispetto a $y = x$).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Funzione</th>
        <th>Dominio $D_f$</th>
        <th>Immagine $\operatorname{Im}(f)$</th>
        <th>Parità</th>
        <th>Monotonia</th>
        <th>Asintoti / Punti chiave</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$f(x) = c$</td>
        <td>$\mathbb{R}$</td>
        <td>$\{c\}$</td>
        <td>Pari</td>
        <td>Costante</td>
        <td>Intercetta $(0, c)$</td>
      </tr>
      <tr>
        <td>$f(x) = x$</td>
        <td>$\mathbb{R}$</td>
        <td>$\mathbb{R}$</td>
        <td>Dispari</td>
        <td>Strett. cresc. su $\mathbb{R}$</td>
        <td>Passa per $(-1,-1),(0,0),(1,1)$</td>
      </tr>
      <tr>
        <td>$f(x) = x^2$</td>
        <td>$\mathbb{R}$</td>
        <td>$[0, +\infty)$</td>
        <td>Pari</td>
        <td>Decr. $(-\infty,0]$, cresc. $[0,+\infty)$</td>
        <td>Vertice minimo $(0,0)$, passa per $(\pm 1, 1)$</td>
      </tr>
      <tr>
        <td>$f(x) = x^3$</td>
        <td>$\mathbb{R}$</td>
        <td>$\mathbb{R}$</td>
        <td>Dispari</td>
        <td>Strett. cresc. su $\mathbb{R}$</td>
        <td>Flesso $(0,0)$, passa per $(\pm 1, \pm 1)$</td>
      </tr>
      <tr>
        <td>$f(x) = |x|$</td>
        <td>$\mathbb{R}$</td>
        <td>$[0, +\infty)$</td>
        <td>Pari</td>
        <td>Decr. $(-\infty,0]$, cresc. $[0,+\infty)$</td>
        <td>Punto angoloso $(0,0)$, rami $y = \pm x$</td>
      </tr>
      <tr>
        <td>$f(x) = \sqrt{x}$</td>
        <td>$[0, +\infty)$</td>
        <td>$[0, +\infty)$</td>
        <td>Né p. né d.</td>
        <td>Strett. cresc. su $[0, +\infty)$</td>
        <td>Origine $(0,0)$, $(1,1)$, $(4,2)$</td>
      </tr>
      <tr>
        <td>$f(x) = \sqrt[3]{x}$</td>
        <td>$\mathbb{R}$</td>
        <td>$\mathbb{R}$</td>
        <td>Dispari</td>
        <td>Strett. cresc. su $\mathbb{R}$</td>
        <td>$(-8,-2),(-1,-1),(0,0),(1,1),(8,2)$</td>
      </tr>
      <tr>
        <td>$f(x) = \dfrac{1}{x}$</td>
        <td>$\mathbb{R}\setminus\{0\}$</td>
        <td>$\mathbb{R}\setminus\{0\}$</td>
        <td>Dispari</td>
        <td>Decr. su $(-\infty,0)$ e su $(0,+\infty)$</td>
        <td>Asintoti $x=0$ e $y=0$; passa per $(\pm 1, \pm 1)$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Punti fissi comuni e ordinamento in $(0, 1)$ e $(1, +\infty)$</div>
  <ul>
    <li>Tutte le funzioni $x, x^2, x^3, |x|, \sqrt{x}, \sqrt[3]{x}, \frac{1}{x}$ passano per il punto <strong>$(1, 1)$</strong>!</li>
    <li>Per $0 \lt x \lt 1$: $x^3 \lt x^2 \lt x \lt \sqrt{x} \lt \sqrt[3]{x} \lt \dfrac{1}{x}$.</li>
    <li>Per $x \gt 1$: $\dfrac{1}{x} \lt \sqrt[3]{x} \lt \sqrt{x} \lt x \lt x^2 \lt x^3$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione 1 — Perché $\sqrt{x} \gt x$ per $0 \lt x \lt 1$ e $\sqrt{x} \lt x$ per $x \gt 1$</div>
  <p>Per $x \gt 0$, sia $\sqrt{x}$ sia $x$ sono strettamente positivi, quindi la disuguaglianza $\sqrt{x} \gt x$ equivale (elevando al quadrato) a:</p>
  $$x \gt x^2 \iff x - x^2 \gt 0 \iff x(1 - x) \gt 0$$
  <p>Con $x \gt 0$, questo prodotto è positivo se e solo se $1 - x \gt 0$, cioè <strong>$0 \lt x \lt 1$</strong>! Al contrario, per $x \gt 1$ si ha $1 - x \lt 0$, quindi $x^2 \gt x \gt \sqrt{x}$. Questo spiega anche perché i grafici di $y = x^2$, $y = x$ e $y = \sqrt{x}$ si incrociano esattamente in $(0, 0)$ e in $(1, 1)$ scambiandosi le posizioni! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Motivazione 2 — Perché $\sqrt{x^2} = |x|$ e non $x$</div>
  <p>Per definizione, il simbolo $\sqrt{u}$ indica sempre la radice quadrata <em>aritmetica</em>, cioè l'unico numero <strong>non negativo</strong> il cui quadrato è $u$. Se proviamo $x = -3$, otteniamo $\sqrt{(-3)^2} = \sqrt{9} = +3 \neq -3$.</p>
  <p>L'unica espressione sempre $\ge 0$ il cui quadrato coincide con $x^2$ per ogni $x \in \mathbb{R}$ è esattamente il <strong>valore assoluto $|x|$</strong>! Pertanto il grafico di $y = \sqrt{x^2}$ è la «V» di $y = |x|$, non la bisettrice $y = x$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Identificare un grafico elementare tramite proprietà chiave</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Riconosci quale funzione elementare soddisfa contemporaneamente: (1) dominio $\mathbb{R}$, (2) immagine $[0, +\infty)$, (3) funzione pari, (4) per $x = 2$ vale $2$, per $x = 3$ vale $3$, per $x = -4$ vale $4$.</p>
    <ol class="step-list">
      <li>Le condizioni (1), (2), (3) selezionano funzioni come $x^2$, $|x|$, $x^4$, $\sqrt{x^2}$... (escludendo $\sqrt{x}$ perché ha dominio $[0,+\infty)$, e $x^3$, $1/x$ perché sono dispari).</li>
      <li>La condizione (4) fissa la crescita lineare per $x \ge 0$ ($f(2)=2, f(3)=3$, scarta $x^2$ che darebbe $4$ e $9$) e la simmetria pari per $x \lt 0$ ($f(-4)=4$).</li>
      <li>La funzione cercata è <strong>$f(x) = |x|$</strong> (equivalente a $\sqrt{x^2}$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Confronto di valori senza calcolatrice</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Disponi in ordine crescente i numeri: $a = \left(\dfrac{2}{3}\right)^3$, $b = \left(\dfrac{2}{3}\right)^2$, $c = \sqrt{\dfrac{2}{3}}$, $d = \dfrac{3}{2}$, $e = \sqrt[3]{\dfrac{2}{3}}$.</p>
    <ol class="step-list">
      <li>Osserviamo che la base è $x = \dfrac{2}{3}$, che appartiene all'intervallo <strong>$(0, 1)$</strong>!</li>
      <li>Inoltre $d = \dfrac{3}{2} = \dfrac{1}{x} \gt 1$.</li>
      <li>Ricordiamo l'ordinamento nell'intervallo $(0, 1)$: potenze con esponente più grande sono <em>più piccole</em>; radici con indice più grande sono <em>più grandi</em> (più vicine a $1$)!</li>
      <li>Quindi:
      $$\left(\frac{2}{3}\right)^3 \lt \left(\frac{2}{3}\right)^2 \lt \sqrt{\frac{2}{3}} \lt \sqrt[3]{\frac{2}{3}} \lt \frac{3}{2}, \qquad \text{ossia } a \lt b \lt c \lt e \lt d.$$</li>
      <li>(Controllo approssimato: $a \approx 0{,}296$, $b \approx 0{,}444$, $c \approx 0{,}816$, $e \approx 0{,}874$, $d = 1{,}5$.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Risoluzione grafica della disequazione $\sqrt{x} \gt x^2$</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per quali valori reali di $x$ è verificata la disequazione $\sqrt{x} \gt x^2$?</p>
    <ol class="step-list">
      <li>Dominio: la presenza di $\sqrt{x}$ impone <strong>$x \ge 0$</strong>.</li>
      <li>Osserviamo i grafici di $y = \sqrt{x}$ e $y = x^2$ per $x \ge 0$: si intersecano in $x = 0$ ($\sqrt{0} = 0^2 = 0$) e in $x = 1$ ($\sqrt{1} = 1^2 = 1$).</li>
      <li>Tra $0$ e $1$ il grafico di $\sqrt{x}$ sta <strong>sopra</strong> quello di $x^2$; per $x \gt 1$ il grafico di $x^2$ supera rapidamente $\sqrt{x}$.</li>
      <li>(Controllo algebrico: per $x \ge 0$, elevando al quadrato $\sqrt{x} \gt x^2 \iff x \gt x^4 \iff x(1 - x^3) \gt 0 \iff 0 \lt x \lt 1$.)</li>
      <li>Poiché la disuguaglianza è stretta, $0$ e $1$ sono esclusi: soluzione <strong>$0 \lt x \lt 1$</strong>, cioè $(0, 1)$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 330" width="640" height="330" role="img" aria-label="Galleria dei sei grafici delle funzioni elementari: x^2, x^3, |x|, radice quadrata, radice cubica e 1/x">
    <!-- Griglia 3x2: ogni card 198x146 -->
    <!-- 1. y = x^2 -->
    <rect x="12" y="12" width="198" height="146" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="111" y="31" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">y = x² (pari)</text>
    <line x1="28" y1="128" x2="194" y2="128" stroke="#8b949e" stroke-width="1.2"></line>
    <line x1="111" y1="146" x2="111" y2="40" stroke="#8b949e" stroke-width="1.2"></line>
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.4" stroke-linecap="round"
      points="55,44 69,75 83,100 97,118 104,125 111,128 118,125 125,118 139,100 153,75 167,44"></polyline>
    <circle cx="111" cy="128" r="3" fill="#e3b341"></circle>
    <text x="111" y="149" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">D: ℝ | Im: [0,+∞)</text>

    <!-- 2. y = x^3 -->
    <rect x="221" y="12" width="198" height="146" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="320" y="31" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">y = x³ (dispari)</text>
    <line x1="237" y1="88" x2="403" y2="88" stroke="#8b949e" stroke-width="1.2"></line>
    <line x1="320" y1="140" x2="320" y2="40" stroke="#8b949e" stroke-width="1.2"></line>
    <polyline fill="none" stroke="#d2a8ff" stroke-width="2.4" stroke-linecap="round"
      points="270,136 280,118 290,104 300,95 310,89 320,88 330,87 340,81 350,72 360,58 370,40"></polyline>
    <circle cx="320" cy="88" r="3" fill="#e3b341"></circle>
    <text x="320" y="149" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">D: ℝ | Im: ℝ</text>

    <!-- 3. y = |x| -->
    <rect x="430" y="12" width="198" height="146" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="529" y="31" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">y = |x| (pari)</text>
    <line x1="446" y1="128" x2="612" y2="128" stroke="#8b949e" stroke-width="1.2"></line>
    <line x1="529" y1="146" x2="529" y2="40" stroke="#8b949e" stroke-width="1.2"></line>
    <polyline fill="none" stroke="#3fb950" stroke-width="2.4" stroke-linejoin="miter" stroke-linecap="round"
      points="461,60 529,128 597,60"></polyline>
    <circle cx="529" cy="128" r="3" fill="#e3b341"></circle>
    <text x="529" y="149" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">D: ℝ | Im: [0,+∞)</text>

    <!-- 4. y = sqrt(x) -->
    <rect x="12" y="172" width="198" height="146" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="111" y="191" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">y = √x (né p. né d.)</text>
    <line x1="28" y1="280" x2="194" y2="280" stroke="#8b949e" stroke-width="1.2"></line>
    <line x1="56" y1="298" x2="56" y2="200" stroke="#8b949e" stroke-width="1.2"></line>
    <!-- O=(56,280), x:1u=26px, y:1u=26px -->
    <polyline fill="none" stroke="#39c5cf" stroke-width="2.4" stroke-linecap="round"
      points="56,280 62.5,267 69,261.6 82,254 108,243.2 134,234.9 160,228 186,221.9"></polyline>
    <circle cx="56" cy="280" r="3.2" fill="#39c5cf"></circle>
    <circle cx="82" cy="254" r="3" fill="#e3b341"></circle>
    <text x="111" y="309" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">D: [0,+∞) | Im: [0,+∞)</text>

    <!-- 5. y = cbrt(x) -->
    <rect x="221" y="172" width="198" height="146" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="320" y="191" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e3b341" text-anchor="middle">y = ∛x (dispari)</text>
    <line x1="237" y1="248" x2="403" y2="248" stroke="#8b949e" stroke-width="1.2"></line>
    <line x1="320" y1="298" x2="320" y2="200" stroke="#8b949e" stroke-width="1.2"></line>
    <polyline fill="none" stroke="#e3b341" stroke-width="2.4" stroke-linecap="round"
      points="244,274 268,269 294,262 312,255 318,251 320,248 322,245 328,241 346,234 372,227 396,222"></polyline>
    <circle cx="320" cy="248" r="3" fill="#e3b341"></circle>
    <text x="320" y="309" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">D: ℝ | Im: ℝ</text>

    <!-- 6. y = 1/x -->
    <rect x="430" y="172" width="198" height="146" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="529" y="191" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">y = 1/x (dispari)</text>
    <line x1="446" y1="248" x2="612" y2="248" stroke="#8b949e" stroke-width="1.2" stroke-dasharray="3,3"></line>
    <line x1="529" y1="298" x2="529" y2="200" stroke="#8b949e" stroke-width="1.2" stroke-dasharray="3,3"></line>
    <polyline fill="none" stroke="#f78166" stroke-width="2.4" stroke-linecap="round"
      points="537,204 542,222 549,232 558,238 574,242 606,245"></polyline>
    <polyline fill="none" stroke="#f78166" stroke-width="2.4" stroke-linecap="round"
      points="452,251 484,254 500,258 509,264 516,274 521,292"></polyline>
    <text x="529" y="309" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">D: ℝ\{0} | Im: ℝ\{0}</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le sei curve fondamentali da memorizzare visivamente: forma, simmetria, dominio e immagine.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 280" width="640" height="280" role="img" aria-label="Confronto nel primo quadrante tra x^3, x^2, x, radice quadrata e 1/x evidenziando il punto di incrocio (1,1)">
    <!-- O=(100, 240), scala: 1u = 160px su x (fino a 2.5 -> 500), 1u = 80px su y (fino a 2.5 -> 40) -->
    <!-- Usiamo scala uniforme 1u = 92px: O=(120, 236), (1,1)=(212,144), (2,2)=(304,52) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="212" y1="30" x2="212" y2="236"></line>
      <line x1="304" y1="30" x2="304" y2="236"></line>
      <line x1="396" y1="30" x2="396" y2="236"></line>
      <line x1="488" y1="30" x2="488" y2="236"></line>
      <line x1="120" y1="144" x2="500" y2="144"></line>
      <line x1="120" y1="52" x2="500" y2="52"></line>
    </g>

    <!-- Evidenziazione regione 0 < x < 1 -->
    <rect x="120" y="36" width="92" height="200" fill="rgba(227, 179, 65, 0.06)"></rect>
    <text x="166" y="48" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#e3b341" text-anchor="middle">0 &lt; x &lt; 1</text>

    <!-- Assi -->
    <line x1="100" y1="236" x2="516" y2="236" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="524,236 513,230 513,242" fill="#c9d1d9"></polygon>
    <text x="532" y="240" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">x</text>
    <line x1="120" y1="252" x2="120" y2="26" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="120,18 114,29 126,29" fill="#c9d1d9"></polygon>
    <text x="130" y="26" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">y</text>

    <!-- y = x -->
    <line x1="120" y1="236" x2="322" y2="34" stroke="#9aa4b2" stroke-width="1.8" stroke-dasharray="5,4"></line>
    <text x="328" y="42" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#9aa4b2">y = x</text>

    <!-- y = sqrt(x): x=0, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 4 -->
    <polyline fill="none" stroke="#39c5cf" stroke-width="2.5" stroke-linecap="round"
      points="120,236 143,190 166,171 189,156.3 212,144 258,123.3 304,105.9 350,90.5 396,76.7 488,52"></polyline>
    <text x="494" y="56" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#39c5cf">y = √x</text>

    <!-- y = x^2: x=0, 0.25, 0.5, 0.75, 1, 1.25, 1.48 -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.5" stroke-linecap="round"
      points="120,236 143,230.2 166,213 189,184.2 212,144 235,92.2 256,34.5"></polyline>
    <text x="262" y="40" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff">y = x²</text>

    <!-- y = x^3: x=0, 0.3, 0.5, 0.75, 1, 1.15, 1.3 -->
    <polyline fill="none" stroke="#d2a8ff" stroke-width="2.5" stroke-linecap="round"
      points="120,236 147.6,233.5 166,224.5 189,197.2 212,144 225.8,96.1 239.6,34"></polyline>
    <text x="206" y="42" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="end">y = x³</text>

    <!-- y = 1/x: x=0.46 -> y=2.17(36), 0.6, 0.8, 1, 1.5, 2, 3, 4 -->
    <polyline fill="none" stroke="#f78166" stroke-width="2.4" stroke-linecap="round"
      points="162.3,36 175.2,82.7 193.6,121 212,144 258,174.7 304,190 396,205.3 488,213"></polyline>
    <text x="494" y="216" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166">y = 1/x</text>

    <!-- Punto comune (1,1) -->
    <circle cx="212" cy="144" r="5.5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="220" y="158" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">(1, 1)</text>
    <text x="212" y="253" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">1</text>
    <text x="304" y="253" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">2</text>
    <text x="396" y="253" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">3</text>
    <text x="488" y="253" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">4</text>
    <text x="110" y="148" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="end">1</text>
    <text x="110" y="56" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="end">2</text>
  </svg>
  <div class="visual-caption">Figura 2 — Inversione dell'ordine in $(1, 1)$: per $0 \lt x \lt 1$ vale $x^3 \lt x^2 \lt x \lt \sqrt{x} \lt \frac{1}{x}$; per $x \gt 1$ l'ordine si capovolge completamente.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Disegnare $y = \sqrt{x}$ anche sotto l'asse $x$ (come una parabola orizzontale intera)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> segnare sia $(4, 2)$ sia $(4, -2)$ sul grafico di $y = \sqrt{x}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $y = \sqrt{x}$ è una <em>funzione</em> e per convenzione restituisce solo la radice non negativa! Il ramo inferiore corrisponde a $y = -\sqrt{x}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il grafico di $y = \sqrt{x}$ giace interamente nel <strong>I quadrante</strong> (più l'origine).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che $\sqrt{x} \lt x$ e $x^2 \gt x$ valgano per tutti i numeri positivi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\left(\frac{1}{2}\right)^2 \gt \frac{1}{2}$ oppure $\sqrt{0{,}09} \lt 0{,}09$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> tra $0$ e $1$ il comportamento si capovolge: $(0{,}5)^2 = 0{,}25 \lt 0{,}5$ e $\sqrt{0{,}09} = 0{,}3 \gt 0{,}09$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> chiediti sempre se la base $x$ sta in $(0, 1)$ oppure in $(1, +\infty)$ prima di confrontare potenze o radici.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere che $y = \frac{1}{x}$ è «decrescente su tutto il dominio»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Poiché $f(x) = \frac{1}{x}$ è decrescente e $-2 \lt 3$, allora $-\frac{1}{2} \gt \frac{1}{3}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $-\frac{1}{2}$ è negativo mentre $\frac{1}{3}$ è positivo! La monotonia vale separatamente su ciascun intervallo connesso $(-\infty, 0)$ e $(0, +\infty)$, non scavalcando l'asintoto $x = 0$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> confronta con la monotonia di $1/x$ solo se i due numeri hanno lo <strong>stesso segno</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il grafico di $y = x^2$ con $y = |x|$ vicino a $0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> trattare $y = |x|$ come una curva liscia a fondo tondo o $y = x^2$ come due semirette.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $|x|$ ha pendenza costante $\pm 1$ e un <em>punto angoloso</em> in $(0,0)$; $x^2$ ha tangente <em>orizzontale</em> in $(0,0)$ e sta sotto $|x|$ per $0 \lt |x| \lt 1$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per riconoscerli rapidamente testa $x = \frac{1}{2}$: $|\frac{1}{2}| = \frac{1}{2}$ mentre $(\frac{1}{2})^2 = \frac{1}{4}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Pari</strong> (asse $y$): $c$, $x^2$, $|x|$. <strong>Dispari</strong> (origine $O$): $x$, $x^3$, $\sqrt[3]{x}$, $1/x$, $\operatorname{sgn}(x)$. <strong>Né pari né dispari:</strong> $\sqrt{x}$.</li>
    <li><strong>Domini limitati:</strong> $\sqrt{x}$ ha $D = [0, +\infty)$; $1/x$ ha $D = \mathbb{R}\setminus\{0\}$ (con asintoti $x=0, y=0$).</li>
    <li><strong>Identità importante:</strong> $\sqrt{x^2} = |x|$ per ogni $x \in \mathbb{R}$ (non $x$!).</li>
    <li><strong>Ordinamento per $x \in (0, 1)$:</strong> $x^3 \lt x^2 \lt x \lt \sqrt{x} \lt \sqrt[3]{x} \lt \frac{1}{x}$.</li>
    <li><strong>Ordinamento per $x \gt 1$:</strong> $\frac{1}{x} \lt \sqrt[3]{x} \lt \sqrt{x} \lt x \lt x^2 \lt x^3$.</li>
    <li>La funzione $1/x$ è decrescente su $(-\infty, 0)$ e su $(0, +\infty)$ separatamente, <em>non</em> su tutto $\mathbb{R}\setminus\{0\}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Associa ciascuna funzione al suo esatto insieme immagine: (a) $f(x) = \sqrt{x}$; (b) $g(x) = \sqrt[3]{x}$; (c) $h(x) = -|x|$; (d) $k(x) = \dfrac{1}{x}$.</p>`,
      answer: String.raw`(a) $[0, +\infty)$; (b) $\mathbb{R}$; (c) $(-\infty, 0]$; (d) $\mathbb{R}\setminus\{0\}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $\sqrt{x}$:</strong> assume tutti i valori reali non negativi $\implies [0, +\infty)$.</li>
  <li><strong>(b) $\sqrt[3]{x}$:</strong> definita e suriettiva su tutto $\mathbb{R} \implies \mathbb{R}$.</li>
  <li><strong>(c) $-|x|$:</strong> poiché $|x| \ge 0$, il suo opposto soddisfa $-|x| \le 0$ e raggiunge $0$ per $x = 0 \implies (-\infty, 0]$.</li>
  <li><strong>(d) $1/x$:</strong> assume tutti i reali tranne lo $0 \implies \mathbb{R}\setminus\{0\}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Ordina in senso crescente i seguenti cinque numeri senza calcolatrice: $A = (0{,}4)^2$, $B = (0{,}4)^3$, $C = \sqrt{0{,}4}$, $D = 0{,}4$, $E = \dfrac{1}{0{,}4}$.</p>`,
      answer: String.raw`$B \lt A \lt D \lt C \lt E$.`,
      solution: String.raw`
<p>Poiché la base è $0{,}4 \in (0, 1)$, le potenze con esponente maggiore risultano più piccole, la radice quadrata è maggiore della base (ma minore di $1$), e il reciproco $\frac{1}{0{,}4} = 2{,}5$ è maggiore di $1$:</p>
$$(0{,}4)^3 \lt (0{,}4)^2 \lt 0{,}4 \lt \sqrt{0{,}4} \lt \frac{1}{0{,}4} \implies B \lt A \lt D \lt C \lt E.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi graficamente la disequazione $\dfrac{1}{x} \gt x$ determinando tutti i valori reali di $x$ che la soddisfano.</p>`,
      answer: String.raw`$(-\infty, -1) \cup (0, 1)$.`,
      solution: String.raw`
<ol>
  <li>Dominio: $x \neq 0$.</li>
  <li>Cerchiamo le intersezioni tra $y = \frac{1}{x}$ e la bisettrice $y = x$: $\frac{1}{x} = x \iff x^2 = 1 \iff x = -1$ oppure $x = 1$.</li>
  <li>Confrontiamo i due grafici nei quattro intervalli delimitati da $-1, 0, 1$:
    <ul>
      <li>$x \lt -1$: l'iperbole sta tra $-1$ e $0$, la retta sta sotto $-1 \implies \frac{1}{x} \gt x$ (<strong>sì</strong>!).</li>
      <li>$-1 \lt x \lt 0$: l'iperbole scende a $-\infty$ sotto la retta (no).</li>
      <li>$0 \lt x \lt 1$: l'iperbole sta sopra $1$, la retta tra $0$ e $1 \implies \frac{1}{x} \gt x$ (<strong>sì</strong>!).</li>
      <li>$x \gt 1$: la retta sale sopra $1$, l'iperbole scende sotto $1$ (no).</li>
    </ul>
  </li>
  <li>Soluzione: $(-\infty, -1) \cup (0, 1)$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Quante soluzioni reali ha l'equazione $x^3 = |x|$? Determinale tutte esattamente.</p>`,
      answer: String.raw`$2$ soluzioni reali: $x = 0$ e $x = 1$.`,
      solution: String.raw`
<ol>
  <li>Per $x \lt 0$: il primo membro $x^3$ è strettamente negativo, mentre il secondo membro $|x|$ è strettamente positivo! Non ci possono essere soluzioni negative.</li>
  <li>Per $x \ge 0$: $|x| = x$, quindi l'equazione diventa $x^3 = x \implies x(x^2 - 1) = 0 \implies x(x - 1)(x + 1) = 0$.</li>
  <li>Con il vincolo $x \ge 0$, scartiamo $x = -1$ e restano esattamente <strong>2 soluzioni</strong>: $x = 0$ e $x = 1$.</li>
  <li><em>Verifica grafica:</em> nel II quadrante la cubica scende sotto l'asse $x$ mentre la «V» di $|x|$ sale sopra; nel I quadrante si incontrano solo in $(0, 0)$ e $(1, 1)$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nel piano cartesiano il grafico della funzione $f(x) = \sqrt{x^2}$ coincide con il grafico di quale delle seguenti funzioni?</p>`,
      options: [
        { label: "A", text: String.raw`$g(x) = x$` },
        { label: "B", text: String.raw`$g(x) = |x|$` },
        { label: "C", text: String.raw`$g(x) = x$ per $x \ge 0$ (non definita per $x \lt 0$)` },
        { label: "D", text: String.raw`$g(x) = (\sqrt{x})^2$` },
        { label: "E", text: String.raw`$g(x) = x^2$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Poiché $x^2 \ge 0$ per <strong>ogni</strong> $x \in \mathbb{R}$, il dominio di $f(x) = \sqrt{x^2}$ è tutto $\mathbb{R}$, e la radice quadrata aritmetica restituisce sempre un valore non negativo: $\sqrt{x^2} = |x|$. Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($x$):</strong> errore classico di chi semplifica radice e quadrato ignorando i numeri negativi ($\sqrt{(-2)^2} = +2 \neq -2$).</li>
    <li><strong>C:</strong> sbaglia il dominio pensando che la radice escluda le $x$ negative; in realtà è $x^2$ (non $x$) a stare sotto radice!</li>
    <li><strong>D ($(\sqrt{x})^2$):</strong> ha dominio $[0, +\infty)$, diverso da quello di $\sqrt{x^2}$ che è tutto $\mathbb{R}$.</li>
    <li><strong>E ($x^2$):</strong> confonde $\sqrt{x^2}$ con $x^2$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti affermazioni riferite all'equazione $x^2 = \sqrt[3]{x}$ è <strong>vera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Ha una sola soluzione reale, $x = 1$.` },
        { label: "B", text: String.raw`Ha esattamente due soluzioni reali, $x = 0$ e $x = 1$.` },
        { label: "C", text: String.raw`Ha esattamente tre soluzioni reali, $x = -1, 0, 1$.` },
        { label: "D", text: String.raw`Non ha soluzioni reali negative perché $\sqrt[3]{x}$ non esiste per $x \lt 0$.` },
        { label: "E", text: String.raw`Ha esattamente due soluzioni reali, $x = -1$ e $x = 1$.` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Studiamo i segni dei due membri (entrambi definiti su tutto $\mathbb{R}$):</p>
<ul>
  <li>Per $x \lt 0$: $x^2 \gt 0$ (sopra l'asse $x$) mentre $\sqrt[3]{x} \lt 0$ (sotto l'asse $x$). Nessuna soluzione negativa!</li>
  <li>Per $x \ge 0$: elevando al cubo si ottiene $x^6 = x \iff x(x^5 - 1) = 0 \iff x = 0$ oppure $x = 1$.</li>
</ul>
<p>Quindi ci sono esattamente <strong>2 soluzioni reali</strong>: $x = 0$ e $x = 1$. Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> dimentica la soluzione banale $x = 0$ (tipico errore di chi divide per $x$!).</li>
    <li><strong>C:</strong> per $x = -1$, $(-1)^2 = +1 \neq -1 = \sqrt[3]{-1}$!</li>
    <li><strong>D:</strong> motivazione falsa: $\sqrt[3]{x}$ esiste eccome per $x \lt 0$, ma assume valori negativi.</li>
    <li><strong>E:</strong> include $-1$ (falso) e dimentica $0$.</li>
  </ul>
</div>
`
    }
  ]
};
