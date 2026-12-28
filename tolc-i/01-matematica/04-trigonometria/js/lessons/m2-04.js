window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-04"] = {
  id: "m2-04",
  sections: {
    intro: String.raw`
<p>Ogni volta che ti trovi di fronte a un'equazione come $\sin x = \frac{1}{3}$ o $\cos x = -\frac{2}{5}$ — dove il valore non compare nella tabella degli angoli notevoli — hai bisogno di esprimere la soluzione esatta usando le <strong>funzioni goniometriche inverse</strong>: <em>arcoseno</em> ($\arcsin$), <em>arcocoseno</em> ($\arccos$) e <em>arcotangente</em> ($\arctan$).</p>
<p>Nel TOLC-I queste funzioni compaiono spesso come integrazione di goniometria e analisi: domini di composizioni, valori esatti come $\arccos(-\frac{1}{2})$, la celebre trappola $\arcsin(\sin\frac{5\pi}{6}) \neq \frac{5\pi}{6}$, e l'uso di $\arctan$ con i suoi asintoti orizzontali. Padroneggiarne gli intervalli principali elimina ogni ambiguità.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Spiegare perché occorre restringere i domini di $\sin, \cos, \tan$ per renderle invertibili e memorizzare i tre intervalli principali.</li>
  <li>Conoscere dominio, codominio, monotonia, simmetrie e asintoti orizzontali di $\arcsin x$, $\arccos x$ e $\arctan x$.</li>
  <li>Tracciare e riconoscere i grafici delle tre funzioni inverse come simmetrici rispetto alla bisettrice $y = x$.</li>
  <li>Distinguere correttamente $f(f^{-1}(x)) = x$ da $f^{-1}(f(x))$ (valido come identità solo dentro l'intervallo principale).</li>
  <li>Calcolare espressioni composte come $\cos(\arcsin x)$ e usare l'identità $\arcsin x + \arccos x = \frac{\pi}{2}$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Grafici e proprietà di seno, coseno e tangente (<a href="#lesson/m2-01">Lezione 2.1</a>, <a href="#lesson/m2-02">2.2</a>, <a href="#lesson/m2-03">2.3</a>), concetto di funzione invertibile (iniettiva e suriettiva) e simmetria rispetto a $y = x$.</p>
`,
    theory: String.raw`
<h3>1. Perché serve una restrizione del dominio?</h3>
<p>Una funzione è invertibile solo se è <strong>biiettiva</strong> (a ogni valore $y$ del codominio corrisponde esattamente <em>una</em> $x$ nel dominio). Seno, coseno e tangente sono periodiche, quindi violano clamorosamente l'iniettività: esistono infiniti angoli con $\sin x = \frac{1}{2}$!</p>
<p>Per definire un'inversa univoca si sceglie per ciascuna funzione un <strong>intervallo principale</strong> standard che sia il più possibile vicino a $0$ e su cui la funzione sia strettamente monotona e copra l'intera immagine:</p>
<ul>
  <li><strong>Arcoseno ($\arcsin x$):</strong> si restringe $\sin$ a $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ (IV e I quadrante), dove cresce strettamente da $-1$ a $1$. Quindi $\arcsin : [-1, 1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.</li>
  <li><strong>Arcocoseno ($\arccos x$):</strong> non si può usare $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ perché lì il coseno non è iniettivo! Si sceglie invece $[0, \pi]$ (I e II quadrante), dove $\cos$ decresce strettamente da $1$ a $-1$. Quindi $\arccos : [-1, 1] \to [0, \pi]$.</li>
  <li><strong>Arcotangente ($\arctan x$):</strong> si restringe $\tan$ al ramo principale aperto $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, dove cresce strettamente da $-\infty$ a $+\infty$. Quindi $\arctan : \mathbb{R} \to \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.</li>
</ul>

<h3>2. Simmetrie e asintoti</h3>
<p>I grafici delle inverse si ottengono riflettendo i rami ristretti rispetto alla bisettrice $y = x$. In particolare:</p>
<ul>
  <li>$\arcsin x$ e $\arctan x$ sono entrambe <strong>dispari</strong> e strettamente crescenti: $\arcsin(-x) = -\arcsin x$ e $\arctan(-x) = -\arctan x$.</li>
  <li>$\arccos x$ <strong>non è né pari né dispari</strong> (è strettamente decrescente e sempre $\ge 0$!): vale invece la simmetria $\arccos(-x) = \pi - \arccos x$. (Ad esempio $\arccos(-\frac{1}{2}) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$, non $-\frac{\pi}{3}$!)</li>
  <li>Poiché $\tan x$ ha due asintoti verticali in $x = \pm\frac{\pi}{2}$, la simmetria rispetto a $y = x$ li trasforma in due <strong>asintoti orizzontali</strong> per $y = \arctan x$: la retta $y = \frac{\pi}{2}$ (per $x \to +\infty$) e la retta $y = -\frac{\pi}{2}$ (per $x \to -\infty$).</li>
</ul>

<h3>3. La trappola delle funzioni composte: $f(f^{-1}(x))$ vs $f^{-1}(f(x))$</h3>
<p>In generale, la composizione «funzione esterna + inversa interna» si semplifica sempre (dentro il dominio dell'inversa): per esempio $\sin(\arcsin x) = x$ per ogni $x \in [-1, 1]$. Al contrario, quando l'inversa è <strong>esterna</strong>, il risultato <em>deve obbligatoriamente appartenere al codominio dell'inversa</em>!</p>
<p>Per esempio, calcolando $\arcsin\!\left(\sin\frac{5\pi}{6}\right)$: prima valutiamo $\sin\frac{5\pi}{6} = \frac{1}{2}$, poi cerchiamo l'unico angolo in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ il cui seno vale $\frac{1}{2}$: è $\dfrac{\pi}{6}$, <strong>non</strong> $\dfrac{5\pi}{6}$!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Arcoseno, arcocoseno e arcotangente</div>
  <ul>
    <li><strong>Arcoseno:</strong> $y = \arcsin x \iff \sin y = x \;\text{ e }\; y \in \left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ (per $x \in [-1, 1]$).</li>
    <li><strong>Arcocoseno:</strong> $y = \arccos x \iff \cos y = x \;\text{ e }\; y \in [0, \pi]$ (per $x \in [-1, 1]$).</li>
    <li><strong>Arcotangente:</strong> $y = \arctan x \iff \tan y = x \;\text{ e }\; y \in \left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ (per $x \in \mathbb{R}$).</li>
  </ul>
  <p><em>Notazione:</em> nella letteratura anglosassone e su molte calcolatrici si scrive anche $\sin^{-1} x$, $\cos^{-1} x$, $\tan^{-1} x$. Non confonderle mai con i reciproci $\frac{1}{\sin x}, \frac{1}{\cos x}, \frac{1}{\tan x}$!</p>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Funzione</th>
        <th>Dominio</th>
        <th>Codominio (Immagine)</th>
        <th>Monotonia</th>
        <th>Simmetria</th>
        <th>Asintoti</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$y = \arcsin x$</td>
        <td>$[-1, 1]$</td>
        <td>$\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$</td>
        <td>Strett. crescente</td>
        <td>Dispari: $\arcsin(-x) = -\arcsin x$</td>
        <td>Nessuno</td>
      </tr>
      <tr>
        <td>$y = \arccos x$</td>
        <td>$[-1, 1]$</td>
        <td>$[0, \pi]$</td>
        <td>Strett. decrescente</td>
        <td>$\arccos(-x) = \pi - \arccos x$</td>
        <td>Nessuno</td>
      </tr>
      <tr>
        <td>$y = \arctan x$</td>
        <td>$\mathbb{R}$</td>
        <td>$\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$</td>
        <td>Strett. crescente</td>
        <td>Dispari: $\arctan(-x) = -\arctan x$</td>
        <td>Orizz.: $y = \pm\dfrac{\pi}{2}$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Identità fondamentali delle inverse</div>
  <ul>
    <li><strong>Complementarietà</strong> ($\forall x \in [-1, 1]$): $\arcsin x + \arccos x = \dfrac{\pi}{2}$.</li>
    <li><strong>Composizioni dirette:</strong> $\sin(\arcsin x) = x$ e $\cos(\arccos x) = x$ per $x \in [-1, 1]$; $\tan(\arctan x) = x$ per $x \in \mathbb{R}$.</li>
    <li><strong>Composizioni miste</strong> ($\forall x \in [-1, 1]$):
      $$\cos(\arcsin x) = \sqrt{1 - x^2}, \qquad \sin(\arccos x) = \sqrt{1 - x^2}$$
      (sempre positive perché su $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ il coseno è $\ge 0$ e su $[0, \pi]$ il seno è $\ge 0$!).</li>
    <li><strong>Con l'arcotangente</strong> ($\forall x \in \mathbb{R}$):
      $$\cos(\arctan x) = \frac{1}{\sqrt{1 + x^2}}, \qquad \sin(\arctan x) = \frac{x}{\sqrt{1 + x^2}}.$$</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Identità $\arcsin x + \arccos x = \dfrac{\pi}{2}$</div>
  <p>Sia $x \in [-1, 1]$ e poniamo $\theta = \arcsin x$. Per definizione si ha $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ e $\sin\theta = x$.</p>
  <ol>
    <li>Consideriamo l'angolo $\varphi = \dfrac{\pi}{2} - \theta$. Dall'intervallo di $\theta$ segue:
    $$-\frac{\pi}{2} \le \theta \le \frac{\pi}{2} \implies 0 \le \frac{\pi}{2} - \theta \le \pi.$$
    Quindi $\varphi$ appartiene esattamente all'intervallo principale $[0, \pi]$ dell'arcocoseno!</li>
    <li>Calcoliamone il coseno con gli angoli complementari: $\cos\varphi = \cos\!\left(\frac{\pi}{2} - \theta\right) = \sin\theta = x$.</li>
    <li>Per unicità dell'arcocoseno in $[0, \pi]$ segue $\varphi = \arccos x$, ossia:
    $$\arccos x = \frac{\pi}{2} - \arcsin x \implies \arcsin x + \arccos x = \frac{\pi}{2}. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula $\cos(\arcsin x) = \sqrt{1 - x^2}$</div>
  <p>Poniamo $\theta = \arcsin x$ con $x \in [-1, 1]$. Sappiamo che $\sin\theta = x$ e $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.</p>
  <ol>
    <li>Per la prima relazione fondamentale, $\cos^2\theta = 1 - \sin^2\theta = 1 - x^2$, quindi $\cos\theta = \pm\sqrt{1 - x^2}$.</li>
    <li>Poiché $\theta$ giace nel IV o nel I quadrante (inclusi gli estremi $\pm\frac{\pi}{2}$), si ha sempre $\cos\theta \ge 0$.</li>
    <li>È dunque obbligatorio scegliere il segno positivo: $\cos(\arcsin x) = +\sqrt{1 - x^2}$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Valori esatti di arcoseno, arcocoseno e arcotangente</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il valore esatto di $\arcsin\!\left(-\dfrac{\sqrt{3}}{2}\right)$, $\arccos\!\left(-\dfrac{\sqrt{2}}{2}\right)$ e $\arctan(-1)$.</p>
    <ol class="step-list">
      <li>$\arcsin\!\left(-\frac{\sqrt{3}}{2}\right)$: cerchiamo $y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ con $\sin y = -\frac{\sqrt{3}}{2}$. Per disparità è $-\arcsin\frac{\sqrt{3}}{2} = -\dfrac{\pi}{3}$.</li>
      <li>$\arccos\!\left(-\frac{\sqrt{2}}{2}\right)$: cerchiamo $y \in [0, \pi]$ con $\cos y = -\frac{\sqrt{2}}{2}$ (II quadrante!). Quindi $\pi - \arccos\frac{\sqrt{2}}{2} = \pi - \frac{\pi}{4} = \dfrac{3\pi}{4}$.</li>
      <li>$\arctan(-1)$: cerchiamo $y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ con $\tan y = -1$. Per disparità è $-\arctan 1 = -\dfrac{\pi}{4}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Composizioni inverse e trappola degli angoli fuori intervallo</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola: (a) $\arccos\!\left(\cos\dfrac{4\pi}{3}\right)$; (b) $\arctan\!\left(\tan\dfrac{3\pi}{4}\right)$; (c) $\sin\!\left(\arccos\left(-\dfrac{3}{5}\right)\right)$.</p>
    <ol class="step-list">
      <li><strong>(a)</strong> $\frac{4\pi}{3}$ è <em>fuori</em> da $[0, \pi]$! Prima valutiamo $\cos\frac{4\pi}{3} = -\frac{1}{2}$. Poi cerchiamo l'angolo in $[0, \pi]$ con coseno $-\frac{1}{2}$: è $\dfrac{2\pi}{3}$.</li>
      <li><strong>(b)</strong> $\frac{3\pi}{4}$ è <em>fuori</em> da $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$! Prima valutiamo $\tan\frac{3\pi}{4} = -1$, poi $\arctan(-1) = -\dfrac{\pi}{4}$.</li>
      <li><strong>(c)</strong> Usiamo la formula $\sin(\arccos x) = \sqrt{1 - x^2}$ con $x = -\frac{3}{5}$:
      $$\sin\!\left(\arccos\left(-\frac{3}{5}\right)\right) = \sqrt{1 - \frac{9}{25}} = \sqrt{\frac{16}{25}} = +\frac{4}{5}$$
      (positivo perché $\arccos(-\frac{3}{5})$ cade nel II quadrante, dove il seno è positivo!).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Dominio di una funzione composta con arcoseno (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina il dominio naturale della funzione $f(x) = \arcsin(2x - 1)$.</p>
    <ol class="step-list">
      <li>Il dominio di $\arcsin(t)$ è $-1 \le t \le 1$.</li>
      <li>Imponiamo quindi la doppia disequazione per l'argomento $t = 2x - 1$:
      $$-1 \le 2x - 1 \le 1.$$</li>
      <li>Sommiamo $1$ a tutti e tre i membri: $0 \le 2x \le 2$.</li>
      <li>Dividiamo per $2$: $0 \le x \le 1$, ossia il dominio è l'intervallo chiuso $[0, 1]$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 280" width="700" height="280" role="img" aria-label="Grafici di arcsin x, arccos x e arctan x">
    <!-- Panel 1: arcsin x (center 120, 155) -->
    <text x="120" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#58a6ff" text-anchor="middle">y = arcsin x</text>
    <line x1="35" y1="155" x2="205" y2="155" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="120" y1="252" x2="120" y2="55" stroke="#8b949e" stroke-width="1.3"></line>
    <!-- Bounds dashed box -->
    <rect x="55" y="76.5" width="130" height="157" fill="none" stroke="#30363d" stroke-width="1" stroke-dasharray="4,4"></rect>
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.8"
      points="55.0,233.5 58.3,217.7 61.5,211.0 64.8,205.8 68.0,201.4 71.3,197.4 74.5,193.8 77.8,190.4 81.0,187.2 84.3,184.1 87.5,181.2 90.8,178.3 94.0,175.6 97.3,172.9 100.5,170.2 103.8,167.6 107.0,165.1 110.3,162.5 113.5,160.0 116.8,157.5 120.0,155.0 123.3,152.5 126.5,150.0 129.8,147.5 133.0,144.9 136.3,142.4 139.5,139.8 142.8,137.1 146.0,134.4 149.3,131.7 152.5,128.8 155.8,125.9 159.0,122.8 162.3,119.6 165.5,116.2 168.8,112.6 172.0,108.6 175.3,104.2 178.5,99.0 181.8,92.3 185.0,76.5"></polyline>
    <circle cx="55" cy="233.5" r="3.8" fill="#58a6ff"></circle>
    <circle cx="185" cy="76.5" r="3.8" fill="#58a6ff"></circle>
    <g font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">
      <text x="55" y="170" text-anchor="middle">−1</text>
      <text x="185" y="170" text-anchor="middle">1</text>
      <text x="115" y="72" text-anchor="end">π/2</text>
      <text x="125" y="242">−π/2</text>
    </g>
    <text x="120" y="268" font-family="system-ui, sans-serif" font-size="10.5" fill="#b1bac4" text-anchor="middle">[−1, 1] → [−π/2, π/2]</text>

    <!-- Separator 1 -->
    <line x1="234" y1="35" x2="234" y2="265" stroke="#30363d" stroke-width="1"></line>

    <!-- Panel 2: arccos x (center 355, base y=225) -->
    <text x="355" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#3fb950" text-anchor="middle">y = arccos x</text>
    <line x1="270" y1="225" x2="440" y2="225" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="355" y1="248" x2="355" y2="55" stroke="#8b949e" stroke-width="1.3"></line>
    <rect x="290" y="83.6" width="130" height="141.4" fill="none" stroke="#30363d" stroke-width="1" stroke-dasharray="4,4"></rect>
    <polyline fill="none" stroke="#3fb950" stroke-width="2.8"
      points="290.0,83.6 293.3,97.9 296.5,103.9 299.8,108.6 303.0,112.6 306.3,116.2 309.5,119.4 312.8,122.5 316.0,125.4 319.3,128.1 322.5,130.8 325.8,133.3 329.0,135.8 332.3,138.2 335.5,140.6 338.8,142.9 342.0,145.3 345.3,147.5 348.5,149.8 351.8,152.1 355.0,154.3 358.3,156.6 361.5,158.8 364.8,161.1 368.0,163.4 371.3,165.7 374.5,168.0 377.8,170.4 381.0,172.8 384.3,175.3 387.5,177.9 390.8,180.5 394.0,183.3 397.3,186.2 400.5,189.2 403.8,192.5 407.0,196.0 410.3,200.0 413.5,204.7 416.8,210.7 420.0,225.0"></polyline>
    <circle cx="290" cy="83.6" r="3.8" fill="#3fb950"></circle>
    <circle cx="355" cy="154.3" r="3.5" fill="#e3b341"></circle>
    <circle cx="420" cy="225" r="3.8" fill="#3fb950"></circle>
    <g font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">
      <text x="290" y="240" text-anchor="middle">−1</text>
      <text x="420" y="240" text-anchor="middle">1</text>
      <text x="361" y="80">π</text>
      <text x="362" y="156" fill="#e3b341">π/2</text>
    </g>
    <text x="355" y="268" font-family="system-ui, sans-serif" font-size="10.5" fill="#b1bac4" text-anchor="middle">[−1, 1] → [0, π]</text>

    <!-- Separator 2 -->
    <line x1="470" y1="35" x2="470" y2="265" stroke="#30363d" stroke-width="1"></line>

    <!-- Panel 3: arctan x (center 585, 155) -->
    <text x="585" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">y = arctan x</text>
    <line x1="485" y1="155" x2="682" y2="155" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="585" y1="252" x2="585" y2="55" stroke="#8b949e" stroke-width="1.3"></line>
    <!-- Horizontal asymptotes y = ±pi/2 -->
    <line x1="485" y1="79.6" x2="682" y2="79.6" stroke="#f78166" stroke-width="1.4" stroke-dasharray="5,4"></line>
    <line x1="485" y1="230.4" x2="682" y2="230.4" stroke="#f78166" stroke-width="1.4" stroke-dasharray="5,4"></line>
    <polyline fill="none" stroke="#d2a8ff" stroke-width="2.8"
      points="495.0,220.9 498.6,220.5 502.2,220.1 505.8,219.7 509.4,219.2 513.0,218.6 516.6,218.0 520.2,217.4 523.8,216.7 527.4,215.9 531.0,215.0 534.6,213.9 538.2,212.8 541.8,211.4 545.4,209.9 549.0,208.1 552.6,206.1 556.2,203.6 559.8,200.6 563.4,197.1 567.0,192.7 570.6,187.4 574.2,180.9 577.8,173.3 581.4,164.5 585.0,155.0 588.6,145.5 592.2,136.7 595.8,129.1 599.4,122.6 603.0,117.3 606.6,112.9 610.2,109.4 613.8,106.4 617.4,103.9 621.0,101.9 624.6,100.1 628.2,98.6 631.8,97.2 635.4,96.1 639.0,95.0 642.6,94.1 646.2,93.3 649.8,92.6 653.4,92.0 657.0,91.4 660.6,90.8 664.2,90.3 667.8,89.9 671.4,89.5 675.0,89.1"></polyline>
    <circle cx="585" cy="155" r="3.5" fill="#d2a8ff"></circle>
    <g font-family="system-ui, sans-serif" font-size="10.5" fill="#f78166">
      <text x="490" y="73">y = π/2</text>
      <text x="490" y="244">y = −π/2</text>
    </g>
    <text x="585" y="268" font-family="system-ui, sans-serif" font-size="10.5" fill="#b1bac4" text-anchor="middle">ℝ → (−π/2, π/2)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Grafici delle tre funzioni goniometriche inverse con evidenza dei domini, degli intervalli immagine e degli asintoti orizzontali di $\arctan x$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Semplificare ciecamente $\arcsin(\sin x) = x$ o $\arccos(\cos x) = x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\arcsin(\sin\pi) = \pi$ oppure $\arccos(\cos(-\frac{\pi}{3})) = -\frac{\pi}{3}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il risultato di $\arcsin$ deve <em>sempre</em> cadere in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, e quello di $\arccos$ in $[0, \pi]$. Né $\pi$ né $-\frac{\pi}{3}$ appartengono a tali intervalli!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> valuta prima la funzione interna: $\arcsin(\sin\pi) = \arcsin 0 = 0$; $\arccos(\cos(-\frac{\pi}{3})) = \arccos(\frac{1}{2}) = +\frac{\pi}{3}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che $\arccos(-x) = -\arccos x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\arccos\!\left(-\frac{1}{2}\right) = -\frac{\pi}{3}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\arccos$ non è dispari! Restituisce sempre angoli compresi tra $0$ e $\pi$, quindi non è mai negativo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa l'identità $\arccos(-x) = \pi - \arccos x$: qui $\arccos(-\frac{1}{2}) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere $\sin^{-1} x$ con $\dfrac{1}{\sin x}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\arcsin x = \dfrac{1}{\sin x}$ oppure calcolare $\arcsin(2)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\arcsin$ denota la funzione <em>inversa rispetto alla composizione</em>, non il reciproco moltiplicativo. Inoltre $\arcsin(2)$ non esiste perché $2 \notin [-1, 1]$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per il reciproco usa $(\sin x)^{-1}$ o $\csc x$; per $\arcsin x$ controlla sempre che $|x| \le 1$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Includere $\pm\frac{\pi}{2}$ nel codominio di $\arctan x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\arctan(\mathbb{R}) = \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> non esiste alcun numero reale $x$ tale che $\arctan x = \frac{\pi}{2}$, perché $\tan\frac{\pi}{2}$ non esiste.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il codominio di $\arctan$ è l'intervallo <strong>aperto</strong> $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$\arcsin : [-1, 1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ (crescente, dispari).</li>
    <li>$\arccos : [-1, 1] \to [0, \pi]$ (decrescente, $\arccos(-x) = \pi - \arccos x$).</li>
    <li>$\arctan : \mathbb{R} \to \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ (crescente, dispari, asintoti orizzontali $y = \pm\frac{\pi}{2}$).</li>
    <li>Identità chiave: $\arcsin x + \arccos x = \frac{\pi}{2}$ e $\cos(\arcsin x) = \sin(\arccos x) = \sqrt{1 - x^2}$ per $x \in [-1, 1]$.</li>
    <li>$f(f^{-1}(x)) = x$ vale sempre nel dominio di $f^{-1}$, mentre $f^{-1}(f(x))$ va sempre ricondotto all'intervallo principale!</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore esatto delle seguenti espressioni:</p><ol><li>$\arcsin\!\left(\dfrac{\sqrt{2}}{2}\right) + \arccos(0)$</li><li>$\arccos(-1) - \arcsin(-1)$</li><li>$\arctan(\sqrt{3}) + \arctan\!\left(-\dfrac{\sqrt{3}}{3}\right)$</li></ol>`,
      answer: String.raw`1) $\frac{3\pi}{4}$; 2) $\frac{3\pi}{2}$; 3) $\frac{\pi}{6}$.`,
      solution: String.raw`
<ol>
  <li>$\arcsin\frac{\sqrt{2}}{2} = \frac{\pi}{4}$ e $\arccos 0 = \frac{\pi}{2}$. Somma: $\frac{\pi}{4} + \frac{\pi}{2} = \dfrac{3\pi}{4}$.</li>
  <li>$\arccos(-1) = \pi$ e $\arcsin(-1) = -\frac{\pi}{2}$. Differenza: $\pi - \left(-\frac{\pi}{2}\right) = \dfrac{3\pi}{2}$.</li>
  <li>$\arctan\sqrt{3} = \frac{\pi}{3}$ e $\arctan\!\left(-\frac{\sqrt{3}}{3}\right) = -\frac{\pi}{6}$. Somma: $\frac{\pi}{3} - \frac{\pi}{6} = \dfrac{\pi}{6}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina il dominio naturale delle seguenti funzioni:</p><ol><li>$f(x) = \arccos(3x - 2)$</li><li>$g(x) = \arctan\!\left(\dfrac{1}{x - 4}\right)$</li></ol>`,
      answer: String.raw`1) $\left[\frac{1}{3}, 1\right]$; 2) $\mathbb{R}\setminus\{4\}$.`,
      solution: String.raw`
<ol>
  <li>Imponiamo $-1 \le 3x - 2 \le 1 \implies 1 \le 3x \le 3 \implies \dfrac{1}{3} \le x \le 1$, cioè $\left[\frac{1}{3}, 1\right]$.</li>
  <li>La funzione $\arctan$ è definita per qualsiasi argomento reale: basta quindi garantire che esista la frazione interna, ossia $x - 4 \neq 0 \implies x \neq 4$. Dominio: $\mathbb{R}\setminus\{4\}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Calcola il valore esatto di:</p><ol><li>$\cos\!\left(\arctan\dfrac{4}{3}\right)$</li><li>$\tan\!\left(\arcsin\left(-\dfrac{5}{13}\right)\right)$</li></ol>`,
      answer: String.raw`1) $\frac{3}{5}$; 2) $-\frac{5}{12}$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $\theta = \arctan\frac{4}{3} \in (0, \frac{\pi}{2})$, con $\tan\theta = \frac{4}{3}$. Poiché $\cos\theta \gt 0$:
  $$\cos\theta = \frac{1}{\sqrt{1 + \tan^2\theta}} = \frac{1}{\sqrt{1 + \frac{16}{9}}} = \frac{1}{\sqrt{\frac{25}{9}}} = \frac{3}{5}.$$</li>
  <li>Poniamo $\varphi = \arcsin\!\left(-\frac{5}{13}\right) \in (-\frac{\pi}{2}, 0)$, con $\sin\varphi = -\frac{5}{13}$. Qui $\cos\varphi \gt 0$:
  $$\cos\varphi = \sqrt{1 - \frac{25}{169}} = \frac{12}{13} \implies \tan\varphi = \frac{\sin\varphi}{\cos\varphi} = \frac{-5/13}{12/13} = -\frac{5}{12}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi l'equazione $\arccos x = 2\arcsin x$ (suggerimento: usa l'identità $\arcsin x + \arccos x = \frac{\pi}{2}$).</p>`,
      answer: String.raw`$x = \dfrac{1}{2}$.`,
      solution: String.raw`
<ol>
  <li>Condizione di esistenza: $x \in [-1, 1]$.</li>
  <li>Dall'identità fondamentale ricaviamo $\arccos x = \frac{\pi}{2} - \arcsin x$ e sostituiamo nell'equazione:
  $$\frac{\pi}{2} - \arcsin x = 2\arcsin x \implies 3\arcsin x = \frac{\pi}{2} \implies \arcsin x = \frac{\pi}{6}.$$</li>
  <li>Poiché $\frac{\pi}{6} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, possiamo applicare il seno ad entrambi i membri:
  $$x = \sin\frac{\pi}{6} = \frac{1}{2} \in [-1, 1].$$</li>
  <li><em>Verifica:</em> $\arccos\frac{1}{2} = \frac{\pi}{3} = 2\cdot\frac{\pi}{6} = 2\arcsin\frac{1}{2}$. ✓</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il valore esatto di $\arcsin\!\left(\sin\dfrac{5\pi}{6}\right) + \arccos\!\left(\cos\left(-\dfrac{2\pi}{3}\right)\right)$?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{\pi}{6}$` },
        { label: "B", text: String.raw`$\dfrac{5\pi}{6}$` },
        { label: "C", text: String.raw`$\dfrac{3\pi}{2}$` },
        { label: "D", text: String.raw`$-\dfrac{\pi}{2}$` },
        { label: "E", text: String.raw`$\pi$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Calcoliamo i due addendi con la massima cura rispetto ai codomini:</p>
<ul>
  <li>$\sin\dfrac{5\pi}{6} = \dfrac{1}{2} \implies \arcsin\!\left(\dfrac{1}{2}\right) = \dfrac{\pi}{6}$ (unico angolo in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$).</li>
  <li>$\cos\!\left(-\dfrac{2\pi}{3}\right) = \cos\dfrac{2\pi}{3} = -\dfrac{1}{2} \implies \arccos\!\left(-\dfrac{1}{2}\right) = \dfrac{2\pi}{3}$ (unico angolo in $[0, \pi]$).</li>
</ul>
<p>Sommando: $\dfrac{\pi}{6} + \dfrac{2\pi}{3} = \dfrac{\pi + 4\pi}{6} = \dfrac{5\pi}{6}$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\frac{\pi}{6}$):</strong> errore di chi cancella ciecamente le funzioni inverse ottenendo $\frac{5\pi}{6} + (-\frac{2\pi}{3}) = \frac{\pi}{6}$!</li>
    <li><strong>D ($-\frac{\pi}{2}$):</strong> chi valuta $\arccos(-\frac{1}{2}) = -\frac{2\pi}{3}$ anziché $+\frac{2\pi}{3}$ ($\frac{\pi}{6} - \frac{2\pi}{3} = -\frac{\pi}{2}$).</li>
    <li><strong>C ($\frac{3\pi}{2}$):</strong> somma $\frac{5\pi}{6} + \frac{2\pi}{3}$ dimenticando di ridurre $\arcsin(\sin\frac{5\pi}{6})$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante soluzioni reali possiede l'equazione $\arctan x = 2$?</p>`,
      options: [
        { label: "A", text: String.raw`$0$ (impossibile)` },
        { label: "B", text: String.raw`$1$ (pari a $\tan 2$)` },
        { label: "C", text: String.raw`$2$` },
        { label: "D", text: String.raw`Infinite, date da $\tan 2 + k\pi$` },
        { label: "E", text: String.raw`$1$ (pari a $\frac{1}{\tan 2}$)` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>L'immagine (codominio) di $y = \arctan x$ è l'intervallo aperto $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \approx (-1{,}57;\; +1{,}57)$. Poiché $2 \gt \frac{\pi}{2} \approx 1{,}57$, la retta orizzontale $y = 2$ sta <strong>interamente sopra</strong> l'asintoto orizzontale $y = \frac{\pi}{2}$ e non interseca mai il grafico di $y = \arctan x$. L'equazione è <strong>impossibile ($0$ soluzioni)</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($\tan 2$):</strong> trappola micidiale! Chi applica meccanicamente $\tan$ a entrambi i membri dimentica che $2$ è fuori dal codominio di $\arctan$ (infatti $\arctan(\tan 2) = 2 - \pi \approx -1{,}14 \neq 2$!).</li>
    <li><strong>D:</strong> confonde l'equazione $\arctan x = 2$ con $\tan x = 2$.</li>
    <li><strong>E:</strong> confonde funzione inversa e funzione reciproca.</li>
  </ul>
</div>
`
    }
  ]
};
