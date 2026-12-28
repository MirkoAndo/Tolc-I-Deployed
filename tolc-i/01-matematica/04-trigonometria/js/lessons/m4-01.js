window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-01"] = {
  id: "m4-01",
  sections: {
    intro: String.raw`
<p>Le <strong>equazioni trigonometriche</strong> rappresentano il culmine di tutto il lavoro svolto finora: mettono in gioco contemporaneamente la circonferenza goniometrica, i valori notevoli, gli angoli associati, le funzioni inverse e le formule di addizione, duplicazione e bisezione. Nel TOLC-I sono tra i quesiti più frequenti, quasi sempre nella variante: «<strong>quante soluzioni</strong> ha l'equazione nell'intervallo $[0, 2\pi]$?» oppure nella ricerca della somma/valore delle soluzioni.</p>
<p>In questa lezione costruiamo una mappa risolutiva completa e affidabile: dalle equazioni elementari ($\sin x = m$, $\cos x = m$, $\tan x = m$) e di confronto ($\sin f = \sin g$), fino alle equazioni di 2° grado, alle equazioni lineari $a\sin x + b\cos x + c = 0$ (risolte con tutti e tre i metodi) e alle equazioni omogenee di 1° e 2° grado, evidenziando sempre i controlli per non perdere soluzioni (come $\cos x = 0$ o $x = \pi + 2k\pi$).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Risolvere senza esitazione le equazioni elementari $\sin x = m$, $\cos x = m$, $\tan x = m$ (inclusi i casi impossibili e i casi particolari $0, \pm 1$).</li>
  <li>Risolvere equazioni del tipo $\sin f(x) = \sin g(x)$, $\cos f(x) = \cos g(x)$, $\tan f(x) = \tan g(x)$ e con argomenti composti.</li>
  <li>Risolvere equazioni riconducibili a elementari tramite sostituzione, fattorizzazione o formule di duplicazione.</li>
  <li>Applicare i tre metodi per le equazioni lineari $a\sin x + b\cos x + c = 0$ (grafico, angolo aggiunto, parametrico con controllo di $\pi + 2k\pi$).</li>
  <li>Risolvere equazioni omogenee di 1° e 2° grado verificando preliminarmente il caso $\cos x = 0$.</li>
  <li>Contare correttamente le soluzioni appartenenti a un intervallo assegnato (es. $[0, 2\pi]$ o $[0, \pi)$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Angoli associati (<a href="#lesson/m1-04">Lezione 1.4</a>), grafici e periodicità (<a href="#lesson/m2-01">2.1</a>–<a href="#lesson/m2-03">2.3</a>), funzioni inverse (<a href="#lesson/m2-04">2.4</a>), formule di addizione, duplicazione e bisezione (<a href="#lesson/m3-01">3.1</a>–<a href="#lesson/m3-03">3.3</a>).</p>
`,
    theory: String.raw`
<h3>1. Le equazioni elementari: lettura sulla circonferenza</h3>
<p>Un'equazione trigonometrica elementare ha la forma $\sin x = m$, $\cos x = m$ oppure $\tan x = m$ ($m \in \mathbb{R}$). A differenza delle equazioni algebriche, a causa della periodicità essa ammette <strong>zero oppure infinite soluzioni</strong>:</p>
<ul>
  <li><strong>$\sin x = m$:</strong> cerchiamo sulla circonferenza goniometrica i punti di ordinata $y = m$ (intersezione con la retta orizzontale $y = m$). Se $|m| \gt 1$ è <strong>impossibile</strong>. Se $|m| \le 1$, chiamiamo $\alpha = \arcsin m$: troviamo due famiglie supplementari, $x = \alpha + 2k\pi \;\lor\; x = (\pi - \alpha) + 2k\pi$ (che si fondono in una sola per $m = \pm 1$, e in $x = k\pi$ per $m = 0$).</li>
  <li><strong>$\cos x = m$:</strong> cerchiamo i punti di ascissa $x = m$ (intersezione con la retta verticale $x = m$). Se $|m| \gt 1$ è <strong>impossibile</strong>. Se $|m| \le 1$, con $\alpha = \arccos m$: troviamo due famiglie opposte, $x = \pm\alpha + 2k\pi$ (una sola per $m = \pm 1$, e $x = \frac{\pi}{2} + k\pi$ per $m = 0$).</li>
  <li><strong>$\tan x = m$:</strong> ha <strong>sempre</strong> soluzioni per ogni $m \in \mathbb{R}$! Con $\alpha = \arctan m$, l'unica famiglia (periodo $\pi$) è $x = \alpha + k\pi$.</li>
</ul>

<h3>2. Equazioni di secondo grado e riconducibili a elementari</h3>
<p>Quando compare un'unica funzione elevata al quadrato (es. $2\sin^2 x - 3\sin x + 1 = 0$), si usa una variabile ausiliaria $t = \sin x$ (oppure $\cos x$, $\tan x$), si risolve l'equazione algebrica in $t$, si <strong>scartano</strong> eventuali radici con $|t| \gt 1$ (per seno e coseno) e si risolvono le equazioni elementari rimaste.</p>
<p>Quando compaiono funzioni diverse o angoli doppi (es. $\cos(2x) + \sin x = 0$), conviene prima uniformare l'argomento e il nome della funzione usando la prima relazione fondamentale ($\cos^2 x = 1 - \sin^2 x$) o la formula di duplicazione appropriata ($\cos(2x) = 1 - 2\sin^2 x$).</p>

<h3>3. Equazioni lineari in seno e coseno: $a\sin x + b\cos x + c = 0$ ($a, b \neq 0$)</h3>
<p>Un'equazione lineare ammette soluzione reale se e solo se $|c| \le \sqrt{a^2 + b^2}$! Esistono tre metodi efficaci:</p>
<ol>
  <li><strong>Metodo dell'angolo aggiunto (il più veloce nel TOLC-I):</strong> riscrivi $a\sin x + b\cos x = \sqrt{a^2+b^2}\sin(x+\varphi)$, trasformando l'equazione in una elementare: $\sin(x+\varphi) = \dfrac{-c}{\sqrt{a^2+b^2}}$.</li>
  <li><strong>Metodo grafico:</strong> poni $X = \cos x$ e $Y = \sin x$ e metti a sistema la circonferenza $X^2 + Y^2 = 1$ con la retta $aY + bX + c = 0$.</li>
  <li><strong>Metodo parametrico:</strong> sostituisci $\sin x = \frac{2t}{1+t^2}$ e $\cos x = \frac{1-t^2}{1+t^2}$ con $t = \tan\frac{x}{2}$. <strong>Attenzione obbligatoria:</strong> le parametriche non coprono $x = \pi + 2k\pi$! Devi sempre sostituire $x = \pi$ nell'equazione di partenza (cioè controllare se $-b + c = 0$) per non perdere una soluzione!</li>
</ol>

<h3>4. Equazioni omogenee di 1° e 2° grado</h3>
<p>Un'equazione si dice <strong>omogenea</strong> in $\sin x$ e $\cos x$ quando tutti i suoi termini hanno lo stesso grado (es. 1° grado: $a\sin x + b\cos x = 0$; 2° grado: $a\sin^2 x + b\sin x\cos x + c\cos^2 x = 0$, oppure con termine noto $d$ che si riscrive $d(\sin^2 x + \cos^2 x)$). L'idea è dividere tutto per $\cos x$ (1° grado) o per $\cos^2 x$ (2° grado) per ridursi a un'equazione nella sola $\tan x$.</p>
<p><strong>Controllo obbligatorio prima di dividere:</strong> verifica sempre se $\cos x = 0$ (cioè $x = \frac{\pi}{2} + k\pi$, dove $\sin x = \pm 1$) è soluzione dell'equazione di partenza! Se $a = 0$, $\cos x = 0$ <em>è</em> soluzione e verrebbe persa dividendo per $\cos x$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Equazione goniometrica</div>
  <p>Si chiama <strong>equazione goniometrica</strong> (o trigonometrica) un'equazione in cui l'incognita $x$ compare come argomento di almeno una funzione goniometrica ($\sin, \cos, \tan, \dots$). Risolvere in $\mathbb{R}$ significa trovare <em>tutte</em> le famiglie periodiche di soluzioni (indicando sempre $k \in \mathbb{Z}$); risolvere in un intervallo $I$ significa estrarre le sole soluzioni appartenenti ad $I$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Equazione lineare e omogenea</div>
  <ul>
    <li><strong>Lineare:</strong> della forma $a\sin x + b\cos x + c = 0$ ($a, b \neq 0$).</li>
    <li><strong>Omogenea di 2° grado:</strong> della forma $a\sin^2 x + b\sin x\cos x + c\cos^2 x = 0$. Se è presente un termine noto $d$, la si rende omogenea sostituendo $d = d(\sin^2 x + \cos^2 x)$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Equazione</th>
        <th>Condizione di esistenza soluzioni</th>
        <th>Soluzioni generali ($k \in \mathbb{Z}$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$\sin x = m$</td>
        <td>$|m| \le 1$ (altrimenti impossibile)</td>
        <td>$x = \alpha + 2k\pi \;\lor\; x = (\pi - \alpha) + 2k\pi$, con $\alpha = \arcsin m$</td>
      </tr>
      <tr>
        <td>$\cos x = m$</td>
        <td>$|m| \le 1$ (altrimenti impossibile)</td>
        <td>$x = \pm\alpha + 2k\pi$, con $\alpha = \arccos m$</td>
      </tr>
      <tr>
        <td>$\tan x = m$</td>
        <td>Sempre risolubile ($\forall m \in \mathbb{R}$)</td>
        <td>$x = \alpha + k\pi$, con $\alpha = \arctan m$</td>
      </tr>
      <tr>
        <td>$\sin f(x) = \sin g(x)$</td>
        <td>—</td>
        <td>$f(x) = g(x) + 2k\pi \;\lor\; f(x) = \pi - g(x) + 2k\pi$</td>
      </tr>
      <tr>
        <td>$\cos f(x) = \cos g(x)$</td>
        <td>—</td>
        <td>$f(x) = \pm g(x) + 2k\pi$</td>
      </tr>
      <tr>
        <td>$\tan f(x) = \tan g(x)$</td>
        <td>$f(x), g(x) \neq \frac{\pi}{2} + n\pi$</td>
        <td>$f(x) = g(x) + k\pi$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Casi particolari immediati ($k \in \mathbb{Z}$)</div>
  <ul>
    <li>$\sin x = 0 \iff x = k\pi$ &nbsp;|&nbsp; $\sin x = 1 \iff x = \frac{\pi}{2} + 2k\pi$ &nbsp;|&nbsp; $\sin x = -1 \iff x = \frac{3\pi}{2} + 2k\pi$.</li>
    <li>$\cos x = 0 \iff x = \frac{\pi}{2} + k\pi$ &nbsp;|&nbsp; $\cos x = 1 \iff x = 2k\pi$ &nbsp;|&nbsp; $\cos x = -1 \iff x = \pi + 2k\pi$.</li>
    <li>$\tan x = 0 \iff x = k\pi$.</li>
  </ul>
  <p><strong>Condizione di risolubilità per le lineari:</strong> $a\sin x + b\cos x + c = 0$ ha soluzioni reali $\iff |c| \le \sqrt{a^2 + b^2}$.</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché $\sin f = \sin g$ genera esattamente due famiglie</div>
  <p>Due punti $P_{f}$ e $P_{g}$ sulla circonferenza goniometrica hanno la stessa ordinata ($\sin f = \sin g$) se e solo se giacciono sulla stessa retta orizzontale $y = \text{cost}$. Una retta orizzontale incontra la circonferenza in due punti che sono <strong>simmetrici rispetto all'asse $y$</strong>:</p>
  <ol>
    <li>o i due punti coincidono: $f = g + 2k\pi$ ($k \in \mathbb{Z}$);</li>
    <li>oppure uno è il simmetrico dell'altro rispetto all'asse $y$ (angolo supplementare): $f = (\pi - g) + 2k\pi$ ($k \in \mathbb{Z}$).</li>
  </ol>
  <p>(Analogamente, per $\cos f = \cos g$ la retta verticale $x = \text{cost}$ individua due punti simmetrici rispetto all'asse $x$, cioè $f = g + 2k\pi$ oppure $f = -g + 2k\pi$.) $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Condizione $|c| \le \sqrt{a^2 + b^2}$ per le equazioni lineari</div>
  <p>Siano $a, b \in \mathbb{R}$ non entrambi nulli e poniamo $R = \sqrt{a^2 + b^2} \gt 0$. Per il metodo dell'angolo aggiunto (<a href="#lesson/m3-01">Lezione 3.1</a>), l'equazione $a\sin x + b\cos x + c = 0$ equivale a:</p>
  $$\sin(x + \varphi) = -\frac{c}{\sqrt{a^2 + b^2}}.$$
  <p>Poiché l'immagine della funzione seno è $[-1, 1]$, questa equazione elementare ammette soluzioni reali se e solo se $\left|-\dfrac{c}{\sqrt{a^2 + b^2}}\right| \le 1$, ossia $|c| \le \sqrt{a^2 + b^2}$. (Geometricamente: la distanza della retta $bX + aY + c = 0$ dall'origine, $\frac{|c|}{\sqrt{a^2+b^2}}$, deve essere $\le 1$, il raggio della circonferenza!) $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Equazione con argomento composto e selezione in $[0, 2\pi)$</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi $2\cos\!\left(2x - \dfrac{\pi}{3}\right) = \sqrt{3}$ in $\mathbb{R}$ e indica tutte le soluzioni in $[0, 2\pi)$.</p>
    <ol class="step-list">
      <li>Isoliamo il coseno: $\cos\!\left(2x - \frac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2}$.</li>
      <li>L'angolo base è $\alpha = \arccos\frac{\sqrt{3}}{2} = \frac{\pi}{6}$. Quindi:
      $$2x - \frac{\pi}{3} = \pm\frac{\pi}{6} + 2k\pi \quad (k \in \mathbb{Z}).$$</li>
      <li>Risolviamo separatamente i due rami dividendo anche la periodicità per $2$:
        <ul>
          <li>Ramo $+$: $2x = \frac{\pi}{6} + \frac{\pi}{3} + 2k\pi = \frac{\pi}{2} + 2k\pi \implies x = \dfrac{\pi}{4} + k\pi$.</li>
          <li>Ramo $-$: $2x = -\frac{\pi}{6} + \frac{\pi}{3} + 2k\pi = \frac{\pi}{6} + 2k\pi \implies x = \dfrac{\pi}{12} + k\pi$.</li>
        </ul>
      </li>
      <li>In $[0, 2\pi)$ (prendendo $k = 0, 1$ per ciascun ramo) otteniamo <strong>$4$ soluzioni</strong>:
      $$x \in \left\{\frac{\pi}{12},\; \frac{\pi}{4},\; \frac{13\pi}{12},\; \frac{5\pi}{4}\right\}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Equazione di 2° grado mista con duplicazione</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$ l'equazione $\cos(2x) - \sin x = 0$.</p>
    <ol class="step-list">
      <li>Scegliamo la forma di duplicazione del coseno che contiene solo $\sin x$: $\cos(2x) = 1 - 2\sin^2 x$.</li>
      <li>Sostituiamo e poniamo $t = \sin x$ (con il vincolo $|t| \le 1$):
      $$1 - 2\sin^2 x - \sin x = 0 \implies 2t^2 + t - 1 = 0.$$</li>
      <li>Risolviamo la quadratica: $\Delta = 1 + 8 = 9 \implies t = \dfrac{-1 \pm 3}{4}$, da cui $t_1 = -1$ e $t_2 = \dfrac{1}{2}$ (entrambe accettabili!).</li>
      <li>Torniamo alla variabile $x$:
        <ul>
          <li>$\sin x = -1 \implies x = \dfrac{3\pi}{2} + 2k\pi$.</li>
          <li>$\sin x = \dfrac{1}{2} \implies x = \dfrac{\pi}{6} + 2k\pi \;\lor\; x = \dfrac{5\pi}{6} + 2k\pi$.</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Equazione lineare (angolo aggiunto) e omogenea (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi (a) $\sin x + \cos x = 1$ in $[0, 2\pi)$ e (b) $\sin^2 x - 2\sin x\cos x = 0$ in $\mathbb{R}$.</p>
    <ol class="step-list">
      <li><strong>(a) Lineare $\sin x + \cos x = 1$:</strong> con l'angolo aggiunto sappiamo che $\sin x + \cos x = \sqrt{2}\sin\!\left(x + \frac{\pi}{4}\right)$. Quindi:
      $$\sin\!\left(x + \frac{\pi}{4}\right) = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}.$$
      I due rami sono $x + \frac{\pi}{4} = \frac{\pi}{4} + 2k\pi$ ($\implies x = 2k\pi$) e $x + \frac{\pi}{4} = \frac{3\pi}{4} + 2k\pi$ ($\implies x = \frac{\pi}{2} + 2k\pi$).<br>
      In $[0, 2\pi)$: $x = 0$ e $x = \dfrac{\pi}{2}$. (<em>Nota:</em> se avessi usato le parametriche, avresti dovuto testare anche $x = \pi$: $\sin\pi + \cos\pi = -1 \neq 1$, non era soluzione.)</li>
      <li><strong>(b) Omogenea $\sin^2 x - 2\sin x\cos x = 0$:</strong> <em>attenzione!</em> Non dividere subito per $\cos x$ senza raccogliere: basta fattorizzare!
      $$\sin x(\sin x - 2\cos x) = 0.$$
      Per legge di annullamento del prodotto:
        <ul>
          <li>$\sin x = 0 \implies x = k\pi$.</li>
          <li>$\sin x - 2\cos x = 0$: qui $\cos x = 0$ darebbe $\pm 1 = 0$ (impossibile), quindi dividiamo per $\cos x$: $\tan x = 2 \implies x = \arctan 2 + k\pi$.</li>
        </ul>
      </li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 285" width="700" height="285" role="img" aria-label="Risoluzione grafica di sin x = 1/2 e cos x = -radice(2)/2 sulla circonferenza goniometrica">
    <!-- Left Circle: sin x = 1/2 -->
    <text x="180" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">sin x = 1/2 (retta y = 1/2)</text>
    <line x1="65" y1="155" x2="295" y2="155" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="180" y1="265" x2="180" y2="45" stroke="#8b949e" stroke-width="1.3"></line>
    <circle cx="180" cy="155" r="90" fill="none" stroke="#c9d1d9" stroke-width="1.6"></circle>
    <!-- Horizontal line y = 1/2 (y = 110) -->
    <line x1="65" y1="110" x2="295" y2="110" stroke="#e3b341" stroke-width="2" stroke-dasharray="5,4"></line>
    <text x="292" y="104" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="end">y = 1/2</text>
    <!-- Radii to solutions pi/6=(257.9,110) and 5pi/6=(102.1,110) -->
    <line x1="180" y1="155" x2="257.9" y2="110" stroke="#58a6ff" stroke-width="1.8"></line>
    <line x1="180" y1="155" x2="102.1" y2="110" stroke="#58a6ff" stroke-width="1.8"></line>
    <circle cx="257.9" cy="110" r="5" fill="#3fb950"></circle>
    <circle cx="102.1" cy="110" r="5" fill="#3fb950"></circle>
    <text x="264" y="103" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">π/6</text>
    <text x="96" y="103" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="end">5π/6</text>
    <text x="180" y="274" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">x = π/6 + 2kπ  ∨  x = 5π/6 + 2kπ</text>

    <!-- Separator -->
    <line x1="350" y1="25" x2="350" y2="275" stroke="#30363d" stroke-width="1"></line>

    <!-- Right Circle: cos x = -sqrt(2)/2 -->
    <text x="520" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">cos x = −√2/2 (retta x = −√2/2)</text>
    <line x1="405" y1="155" x2="635" y2="155" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="520" y1="265" x2="520" y2="45" stroke="#8b949e" stroke-width="1.3"></line>
    <circle cx="520" cy="155" r="90" fill="none" stroke="#c9d1d9" stroke-width="1.6"></circle>
    <!-- Vertical line x = -sqrt(2)/2 (x = 456.4) -->
    <line x1="456.4" y1="45" x2="456.4" y2="265" stroke="#e3b341" stroke-width="2" stroke-dasharray="5,4"></line>
    <text x="451" y="57" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="end">x = −√2/2</text>
    <!-- Radii to 3pi/4=(456.4,91.4) and 5pi/4=(456.4,218.6) -->
    <line x1="520" y1="155" x2="456.4" y2="91.4" stroke="#58a6ff" stroke-width="1.8"></line>
    <line x1="520" y1="155" x2="456.4" y2="218.6" stroke="#58a6ff" stroke-width="1.8"></line>
    <circle cx="456.4" cy="91.4" r="5" fill="#3fb950"></circle>
    <circle cx="456.4" cy="218.6" r="5" fill="#3fb950"></circle>
    <text x="448" y="88" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="end">3π/4</text>
    <text x="448" y="226" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="end">5π/4 (−3π/4)</text>
    <text x="520" y="274" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">x = ±3π/4 + 2kπ  (k ∈ ℤ)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Lettura geometrica immediata delle soluzioni di $\sin x = m$ (retta orizzontale) e $\cos x = m$ (retta verticale) sulla circonferenza goniometrica.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare di dividere anche il periodo $2k\pi$ per $\omega$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da $\sin(2x) = 1 \implies 2x = \frac{\pi}{2} + 2k\pi$ ricavare $x = \frac{\pi}{4} + 2k\pi$ (perdendo la seconda soluzione $\frac{5\pi}{4}$ in $[0, 2\pi)$!).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> dividendo un'equazione per $2$ si deve dividere <em>tutto</em> il secondo membro, compreso il termine periodico $2k\pi$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $2x = \frac{\pi}{2} + 2k\pi \implies x = \frac{\pi}{4} + k\pi$. In $[0, 2\pi)$ ci sono <strong>due</strong> soluzioni: $\frac{\pi}{4}$ e $\frac{5\pi}{4}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dividere per $\sin x$ o $\cos x$ senza controllare quando si annullano</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $\sin x\cos x = \sin x$, semplificare $\sin x$ ottenendo solo $\cos x = 1 \implies x = 2k\pi$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> semplificare un'espressione contenente l'incognita fa perdere per strada tutte le soluzioni che la annullano (qui $\sin x = 0$, cioè $x = k\pi$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> porta tutto a sinistra e <strong>raccogli</strong>: $\sin x(\cos x - 1) = 0 \implies \sin x = 0 \;\lor\; \cos x = 1 \implies x = k\pi$ (che già include $2k\pi$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare il controllo $x = \pi + 2k\pi$ con le formule parametriche</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> risolvere $\sin x - \cos x = 1$ con $t = \tan\frac{x}{2}$, trovando $t = 1$ ($x = \frac{\pi}{2} + 2k\pi$) e fermarsi lì.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la sostituzione $t = \tan\frac{x}{2}$ non esiste per $x = \pi + 2k\pi$, e in questo esempio $\sin\pi - \cos\pi = 0 - (-1) = 1$: $x = \pi + 2k\pi$ <em>è</em> soluzione!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ogni volta che usi le parametriche, sostituisci manualmente $x = \pi$ nell'equazione originale (oppure usa il metodo dell'angolo aggiunto!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare la seconda famiglia in $\sin x = m$ o $\cos x = m$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> risolvere $\cos x = \frac{1}{2}$ scrivendo solo $x = \frac{\pi}{3} + 2k\pi$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> sulla circonferenza ci sono due punti con ascissa $\frac{1}{2}$ (I e IV quadrante).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre il grafico o la circonferenza: $\cos x = \frac{1}{2}$ ha soluzioni $x = \pm\frac{\pi}{3} + 2k\pi$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$\sin x = m$ ($|m|\le 1$): $x = \alpha + 2k\pi \;\lor\; x = (\pi-\alpha) + 2k\pi$; $\cos x = m$ ($|m|\le 1$): $x = \pm\alpha + 2k\pi$; $\tan x = m$ ($\forall m\in\mathbb{R}$): $x = \alpha + k\pi$.</li>
    <li>Quando dividi l'argomento per $\omega$, <strong>dividi anche la periodicità</strong> ($\frac{2k\pi}{\omega}$ o $\frac{k\pi}{\omega}$).</li>
    <li><strong>Mai dividere per $\sin x$ o $\cos x$</strong> senza raccogliere o verificare separatamente i casi in cui si annullano.</li>
    <li>Lineari $a\sin x + b\cos x + c = 0$: risolubili $\iff |c| \le \sqrt{a^2+b^2}$; l'angolo aggiunto è il metodo più rapido e sicuro. Se usi le parametriche, controlla sempre $x = \pi + 2k\pi$!</li>
    <li>Nei quesiti TOLC-I sul <em>numero di soluzioni</em> in $[0, 2\pi]$, controlla con cura se gli estremi sono inclusi o esclusi e quante volte si ripete il periodo.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ le seguenti equazioni elementari:</p><ol><li>$2\sin x + \sqrt{2} = 0$</li><li>$2\cos x - 1 = 0$</li><li>$\sqrt{3}\tan x - 3 = 0$</li></ol>`,
      answer: String.raw`1) $x = \frac{5\pi}{4}+2k\pi \lor x = \frac{7\pi}{4}+2k\pi$; 2) $x = \pm\frac{\pi}{3}+2k\pi$; 3) $x = \frac{\pi}{3}+k\pi$.`,
      solution: String.raw`
<ol>
  <li>$\sin x = -\frac{\sqrt{2}}{2}$ (III e IV q.): $x = \dfrac{5\pi}{4} + 2k\pi \;\lor\; x = \dfrac{7\pi}{4} + 2k\pi$ (equivalente a $-\frac{\pi}{4}+2k\pi$ e $\frac{5\pi}{4}+2k\pi$).</li>
  <li>$\cos x = \frac{1}{2}$ (I e IV q.): $x = \pm\dfrac{\pi}{3} + 2k\pi$.</li>
  <li>$\tan x = \frac{3}{\sqrt{3}} = \sqrt{3}$: $x = \dfrac{\pi}{3} + k\pi$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi nell'intervallo $[0, 2\pi)$ l'equazione $2\sin^2 x - \sin x - 1 = 0$.</p>`,
      answer: String.raw`$x \in \left\{\dfrac{\pi}{2},\; \dfrac{7\pi}{6},\; \dfrac{11\pi}{6}\right\}$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $t = \sin x$ ($|t| \le 1$): $2t^2 - t - 1 = 0 \implies \Delta = 1 + 8 = 9 \implies t = \dfrac{1 \pm 3}{4}$.</li>
  <li>Le radici sono $t_1 = 1$ e $t_2 = -\frac{1}{2}$ (entrambe in $[-1, 1]$).</li>
  <li>$\sin x = 1$ in $[0, 2\pi)$ dà $x = \dfrac{\pi}{2}$.</li>
  <li>$\sin x = -\frac{1}{2}$ in $[0, 2\pi)$ dà $x = \dfrac{7\pi}{6}$ e $x = \dfrac{11\pi}{6}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ l'equazione lineare $\sqrt{3}\sin x - \cos x = \sqrt{2}$ usando il metodo dell'angolo aggiunto.</p>`,
      answer: String.raw`$x = \dfrac{5\pi}{12} + 2k\pi \;\lor\; x = \dfrac{11\pi}{12} + 2k\pi$ ($k \in \mathbb{Z}$).`,
      solution: String.raw`
<ol>
  <li>Calcoliamo $R = \sqrt{(\sqrt{3})^2 + (-1)^2} = 2$ e dividiamo tutta l'equazione per $2$:
  $$\frac{\sqrt{3}}{2}\sin x - \frac{1}{2}\cos x = \frac{\sqrt{2}}{2}.$$</li>
  <li>Riconosciamo $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$ e $\sin\frac{\pi}{6} = \frac{1}{2}$, quindi il primo membro è $\sin\!\left(x - \frac{\pi}{6}\right)$:
  $$\sin\!\left(x - \frac{\pi}{6}\right) = \frac{\sqrt{2}}{2}.$$</li>
  <li>I due rami sono:
    <ul>
      <li>$x - \frac{\pi}{6} = \frac{\pi}{4} + 2k\pi \implies x = \frac{2\pi + 3\pi}{12} + 2k\pi = \dfrac{5\pi}{12} + 2k\pi$.</li>
      <li>$x - \frac{\pi}{6} = \frac{3\pi}{4} + 2k\pi \implies x = \frac{2\pi + 9\pi}{12} + 2k\pi = \dfrac{11\pi}{12} + 2k\pi$.</li>
    </ul>
  </li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ l'equazione omogenea di secondo grado $\sin^2 x - 3\sin x\cos x + 2\cos^2 x = 0$.</p>`,
      answer: String.raw`$x = \dfrac{\pi}{4} + k\pi \;\lor\; x = \arctan 2 + k\pi$ ($k \in \mathbb{Z}$).`,
      solution: String.raw`
<ol>
  <li><strong>Verifica $\cos x = 0$:</strong> sostituendo $\cos x = 0$ (quindi $\sin^2 x = 1$) otteniamo $1 - 0 + 0 = 0$, falso! Dunque $\cos x = 0$ non è soluzione ed è lecito dividere per $\cos^2 x$.</li>
  <li>Dividendo per $\cos^2 x$:
  $$\tan^2 x - 3\tan x + 2 = 0.$$</li>
  <li>Scomponiamo il trinomio: $(\tan x - 1)(\tan x - 2) = 0 \implies \tan x = 1 \;\lor\; \tan x = 2$.</li>
  <li>Soluzioni generali: $x = \dfrac{\pi}{4} + k\pi \;\lor\; x = \arctan 2 + k\pi$ ($k \in \mathbb{Z}$).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante soluzioni distinte possiede l'equazione $\sin(2x) = \cos x$ nell'intervallo $[0, 2\pi)$?</p>`,
      options: [
        { label: "A", text: String.raw`$1$` },
        { label: "B", text: String.raw`$2$` },
        { label: "C", text: String.raw`$3$` },
        { label: "D", text: String.raw`$4$` },
        { label: "E", text: String.raw`$5$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Applichiamo la duplicazione del seno e portiamo tutto a primo membro (<strong>mai</strong> dividere per $\cos x$!):</p>
$$2\sin x\cos x - \cos x = 0 \implies \cos x(2\sin x - 1) = 0.$$
<p>Per la legge di annullamento del prodotto:</p>
<ul>
  <li>$\cos x = 0 \implies$ in $[0, 2\pi)$: $x = \dfrac{\pi}{2},\; \dfrac{3\pi}{2}$ ($2$ soluzioni).</li>
  <li>$\sin x = \dfrac{1}{2} \implies$ in $[0, 2\pi)$: $x = \dfrac{\pi}{6},\; \dfrac{5\pi}{6}$ ($2$ soluzioni).</li>
</ul>
<p>Le quattro soluzioni sono tutte distinte: totale <strong>$4$ soluzioni</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($2$):</strong> è l'errore classicissimo di chi divide entrambi i membri per $\cos x$, perdendo le due soluzioni $\frac{\pi}{2}$ e $\frac{3\pi}{2}$!</li>
    <li><strong>C ($3$):</strong> chi dimentica una delle due soluzioni di $\sin x = \frac{1}{2}$ o di $\cos x = 0$.</li>
    <li><strong>A ($1$):</strong> divide per $\cos x$ e dimentica anche $\frac{5\pi}{6}$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quali valori del parametro reale $k$ l'equazione $3\sin x + 4\cos x = k$ ammette <strong>almeno una soluzione reale</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$-7 \le k \le 7$` },
        { label: "B", text: String.raw`$-5 \le k \le 5$` },
        { label: "C", text: String.raw`$-1 \le k \le 1$` },
        { label: "D", text: String.raw`$0 \le k \le 5$` },
        { label: "E", text: String.raw`Per ogni $k \in \mathbb{R}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>L'equazione lineare $a\sin x + b\cos x = k$ ha soluzione reale se e solo se $|k| \le \sqrt{a^2 + b^2}$. Qui $a = 3$, $b = 4$, quindi:</p>
$$\sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5 \implies -5 \le k \le 5.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($-7 \le k \le 7$):</strong> somma erroneamente le ampiezze $3 + 4 = 7$ (seno e coseno non valgono mai $1$ insieme!).</li>
    <li><strong>C ($-1 \le k \le 1$):</strong> ignora i coefficienti $3$ e $4$.</li>
    <li><strong>D ($0 \le k \le 5$):</strong> dimentica che $3\sin x + 4\cos x$ assume anche valori negativi fino a $-5$.</li>
  </ul>
</div>
`
    }
  ]
};
