window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-02"] = {
  id: "m2-02",
  sections: {
    intro: String.raw`
<p>Il <strong>grafico della funzione coseno</strong> — la <em>cosinusoide</em> — è gemello della sinusoide: ha esattamente la stessa forma, lo stesso periodo e la stessa immagine, ma è spostato di $\frac{\pi}{2}$ verso sinistra. Questa differenza di fase apparentemente innocua è proprio ciò che lo rende una funzione <strong>pari</strong> (simmetrica rispetto all'asse $y$) anziché dispari, e nei quesiti del TOLC-I è la trappola numero uno quando bisogna distinguere a colpo d'occhio un grafico in seno da uno in coseno.</p>
<p>In questa lezione costruiamo la cosinusoide $y = \cos x$, la confrontiamo sovrapponendola a $y = \sin x$ per individuarne le intersezioni esatte e le regioni in cui l'una domina sull'altra, e studiamo come riconoscere rapidamente le trasformazioni $y = A\cos(\omega x + \varphi) + B$.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Tracciare con precisione il grafico di $y = \cos x$ su $[-2\pi, 2\pi]$ evidenziando massimi, minimi e zeri.</li>
  <li>Comprendere l'identità $\cos x = \sin\!\left(x + \frac{\pi}{2}\right)$ e saper esprimere una stessa onda sia con $\sin$ sia con $\cos$.</li>
  <li>Confrontare graficamente $y = \cos x$ e $y = \sin x$ individuando tutte le intersezioni ($x = \frac{\pi}{4} + k\pi$).</li>
  <li>Determinare parametri e caratteristiche di $y = A\cos(\omega x + \varphi) + B$ a partire dall'equazione o dal grafico.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Circonferenza goniometrica (<a href="#lesson/m1-02">Lezione 1.2</a>), valori notevoli (<a href="#lesson/m1-03">Lezione 1.3</a>), angoli associati (<a href="#lesson/m1-04">Lezione 1.4</a>) e grafico del seno (<a href="#lesson/m2-01">Lezione 2.1</a>).</p>
`,
    theory: String.raw`
<h3>1. Costruzione della cosinusoide dalla circonferenza</h3>
<p>Seguendo l'<em>ascissa</em> del punto $P_x$ mentre ruota sulla circonferenza goniometrica:</p>
<ul>
  <li>In $x = 0$: $P_0 = (1, 0) \implies y = 1$ (la cosinusoide <strong>parte dal massimo!</strong>).</li>
  <li>Da $0$ a $\frac{\pi}{2}$ (I q.): l'ascissa scende da $1$ a $0$.</li>
  <li>Da $\frac{\pi}{2}$ a $\pi$ (II q.): l'ascissa diventa negativa e scende da $0$ a $-1$ (minimo).</li>
  <li>Da $\pi$ a $\frac{3\pi}{2}$ (III q.): l'ascissa risale da $-1$ a $0$.</li>
  <li>Da $\frac{3\pi}{2}$ a $2\pi$ (IV q.): l'ascissa risale da $0$ a $1$, chiudendo un periodo completo.</li>
</ul>
<p>La funzione $\cos x$ è quindi definita su tutto $\mathbb{R}$, continua, limitata in $[-1, 1]$ e periodica di periodo minimo $T = 2\pi$.</p>

<h3>2. Legame di traslazione con il seno</h3>
<p>Dagli angoli associati (<a href="#lesson/m1-04">Lezione 1.4</a>) sappiamo che $\cos x = \sin\!\left(\frac{\pi}{2} + x\right) = \sin\!\left(x + \frac{\pi}{2}\right)$. Geometricamente questo significa che il grafico di $y = \cos x$ si ottiene <strong>traslando il grafico di $y = \sin x$ di $\frac{\pi}{2}$ verso sinistra</strong> (oppure, in senso inverso, $\sin x = \cos\!\left(x - \frac{\pi}{2}\right)$: la sinusoide è la cosinusoide traslata di $\frac{\pi}{2}$ verso destra).</p>
<p>Da qui deriva una conseguenza pratica fondamentale: nei quesiti grafici del TOLC-I, per capire se scegliere $\sin$ o $\cos$, guarda <strong>cosa fa la curva in $x = 0$</strong>:</p>
<ul>
  <li>Se in $x = 0$ parte dal valore medio $B$ (salendo o scendendo), la forma più semplice è $y = \pm A\sin(\omega x) + B$.</li>
  <li>Se in $x = 0$ parte dal massimo $B + |A|$ o dal minimo $B - |A|$, la forma più semplice è $y = \pm A\cos(\omega x) + B$.</li>
</ul>

<h3>3. Confronto diretto tra $y = \cos x$ e $y = \sin x$</h3>
<p>Sovrapponendo le due curve sullo stesso piano cartesiano emerge una struttura molto pulita: le due onde si incrociano nei punti in cui $\sin x = \cos x$, cioè nel I quadrante ($\frac{\pi}{4}$, valore $\frac{\sqrt{2}}{2}$) e nel III quadrante ($\frac{5\pi}{4}$, valore $-\frac{\sqrt{2}}{2}$), e in generale in tutti i punti $x = \frac{\pi}{4} + k\pi$ ($k \in \mathbb{Z}$). Tra due intersezioni consecutive, le curve si alternano regolarmente: su $\left(-\frac{3\pi}{4}, \frac{\pi}{4}\right)$ sta sopra il coseno ($\cos x \gt \sin x$), su $\left(\frac{\pi}{4}, \frac{5\pi}{4}\right)$ sta sopra il seno ($\sin x \gt \cos x$).</p>

<h3>4. Trasformazioni: $y = A\cos(\omega x + \varphi) + B$</h3>
<p>I quattro parametri funzionano in modo identico a quelli della sinusoide: ampiezza $|A|$, periodo $T = \frac{2\pi}{|\omega|}$, valore medio $B$ (massimo $B + |A|$, minimo $B - |A|$), sfasamento orizzontale $x_0 = -\frac{\varphi}{\omega}$. Grazie alla <strong>parità</strong> del coseno, un segno meno dentro l'argomento si può sempre eliminare: $\cos(-\omega x) = \cos(\omega x)$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Cosinusoide</div>
  <p>Si chiama <strong>cosinusoide</strong> la curva piana grafico della funzione $f(x) = \cos x$, oppure di una sua trasformazione affine $f(x) = A\cos(\omega x + \varphi) + B$ ($A, \omega \neq 0$). Ogni cosinusoide è geometricamente congruente (a meno di traslazione orizzontale di $\frac{T}{4}$) alla corrispondente sinusoide.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Onda in fase e in quadratura</div>
  <p>Due onde sinusoidali con stesso periodo si dicono in <strong>quadratura di fase</strong> quando sono sfasate di un quarto di periodo ($\frac{\pi}{2}$ per $\sin x$ e $\cos x$), e in <strong>opposizione di fase</strong> quando sono sfasate di mezzo periodo ($\pi$, come $\cos x$ e $-\cos x = \cos(x+\pi)$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Carta d'identità della funzione $y = \cos x$</div>
  <ul>
    <li><strong>Dominio:</strong> $\mathbb{R}$.</li>
    <li><strong>Immagine:</strong> $[-1, 1]$.</li>
    <li><strong>Periodo minimo:</strong> $T = 2\pi$.</li>
    <li><strong>Simmetria:</strong> <strong>pari</strong> ($\cos(-x) = \cos x$, simmetrica rispetto all'asse $y$).</li>
    <li><strong>Intercetta sull'asse $y$:</strong> $(0, 1)$.</li>
    <li><strong>Zeri ($\cos x = 0$):</strong> $x = \dfrac{\pi}{2} + k\pi$, con $k \in \mathbb{Z}$.</li>
    <li><strong>Massimi ($\cos x = 1$):</strong> $x = 2k\pi$, con $k \in \mathbb{Z}$.</li>
    <li><strong>Minimi ($\cos x = -1$):</strong> $x = \pi + 2k\pi$, con $k \in \mathbb{Z}$.</li>
    <li><strong>Monotonia su $[0, 2\pi]$:</strong> strettamente decrescente su $[0, \pi]$; strettamente crescente su $[\pi, 2\pi]$.</li>
    <li><strong>Concavità su $[-\frac{\pi}{2}, \frac{3\pi}{2}]$:</strong> concava verso il basso ($\cap$) su $(-\frac{\pi}{2}, \frac{\pi}{2})$ (dove è positiva); concava verso l'alto ($\cup$) su $(\frac{\pi}{2}, \frac{3\pi}{2})$ (dove è negativa).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Proprietà</th>
        <th>$y = \sin x$</th>
        <th>$y = \cos x$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Valore in $x = 0$</td>
        <td>$0$ (cresce)</td>
        <td>$1$ (massimo)</td>
      </tr>
      <tr>
        <td>Simmetria rispetto a $O$ / asse $y$</td>
        <td>Dispari ($\sin(-x)=-\sin x$)</td>
        <td>Pari ($\cos(-x)=\cos x$)</td>
      </tr>
      <tr>
        <td>Zeri</td>
        <td>$x = k\pi$</td>
        <td>$x = \frac{\pi}{2} + k\pi$</td>
      </tr>
      <tr>
        <td>Massimi ($y = 1$)</td>
        <td>$x = \frac{\pi}{2} + 2k\pi$</td>
        <td>$x = 2k\pi$</td>
      </tr>
      <tr>
        <td>Minimi ($y = -1$)</td>
        <td>$x = \frac{3\pi}{2} + 2k\pi$</td>
        <td>$x = \pi + 2k\pi$</td>
      </tr>
      <tr>
        <td>Trasformazione reciproca</td>
        <td>$\sin x = \cos\!\left(x - \frac{\pi}{2}\right)$</td>
        <td>$\cos x = \sin\!\left(x + \frac{\pi}{2}\right)$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Punti di intersezione tra $y = \sin x$ e $y = \cos x$</div>
  <p>Cerchiamo tutti i numeri reali $x$ tali che $\sin x = \cos x$.</p>
  <ol>
    <li>Osserviamo che $\cos x$ non può essere $0$ in un punto di intersezione: se $\cos x = 0$, allora $\sin x = \pm 1 \neq 0$.</li>
    <li>È dunque lecito dividere entrambi i membri per $\cos x$, ottenendo l'equazione equivalente:
    $$\frac{\sin x}{\cos x} = 1 \iff \tan x = 1.$$</li>
    <li>Le soluzioni di $\tan x = 1$ sono esattamente $x = \dfrac{\pi}{4} + k\pi$ ($k \in \mathbb{Z}$).</li>
    <li>L'ordinata comune è $\sin\!\left(\frac{\pi}{4} + k\pi\right) = (-1)^k\dfrac{\sqrt{2}}{2}$, cioè $+\frac{\sqrt{2}}{2}$ per $k$ pari (I q.) e $-\frac{\sqrt{2}}{2}$ per $k$ dispari (III q.). $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché $\cos x$ è pari e il grafico si ottiene traslando $\sin x$ di $\frac{\pi}{2}$ a sinistra</div>
  <p>Dalla definizione sulla circonferenza goniometrica, il punto $P_{-x}$ è il simmetrico di $P_x$ rispetto all'asse $x$, quindi conserva la stessa ascissa: $\cos(-x) = \cos x$. Questo dimostra la simmetria del grafico rispetto all'asse $y$.</p>
  <p>Inoltre, per ogni $x \in \mathbb{R}$, la funzione $g(x) = f(x + a)$ (con $a \gt 0$) sposta il grafico di $f$ verso sinistra di $a$, perché $g(x)$ assume lo stesso valore che $f$ assumeva in $x + a$ (cioè «arriva in anticipo» di $a$). Essendo $\cos x = \sin\!\left(x + \frac{\pi}{2}\right)$, la cosinusoide è la sinusoide anticipata (spostata a sinistra) di $\frac{\pi}{2}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Identificare un'onda partendo dal massimo e dal minimo</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una funzione della forma $f(x) = A\cos(\omega x) + B$ ($\omega \gt 0$) è pari, ha un minimo in $(0, -2)$, un massimo successivo in $\left(\frac{\pi}{2}, 4\right)$ e si ripete regolarmente. Determina $A, \omega, B$.</p>
    <ol class="step-list">
      <li><strong>Valore medio $B$:</strong> $B = \dfrac{4 + (-2)}{2} = 1$.</li>
      <li><strong>Ampiezza $|A|$:</strong> $|A| = \dfrac{4 - (-2)}{2} = 3$. Poiché in $x = 0$ c'è un <em>minimo</em> (non un massimo!), il coefficiente $A$ deve essere <strong>negativo</strong>: $A = -3$.</li>
      <li><strong>Periodo e $\omega$:</strong> la distanza orizzontale tra un minimo e il massimo successivo è <em>mezzo periodo</em>: $\frac{T}{2} = \frac{\pi}{2} \implies T = \pi \implies \omega = \frac{2\pi}{\pi} = 2$.</li>
      <li><strong>Funzione cercata:</strong> $f(x) = -3\cos(2x) + 1$. Verifica: $f(0) = -3(1)+1 = -2$ e $f(\frac{\pi}{2}) = -3\cos\pi + 1 = 3+1 = 4$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Scrivere la stessa funzione come seno e come coseno</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Riscrivi la funzione $y = 2\cos\!\left(3x - \frac{\pi}{2}\right)$ nella forma $y = 2\sin(\omega x + \varphi)$, e verifica il risultato su due punti.</p>
    <ol class="step-list">
      <li>Usiamo la parità del coseno per ribaltare l'argomento:
      $$\cos\!\left(3x - \frac{\pi}{2}\right) = \cos\!\left(\frac{\pi}{2} - 3x\right).$$</li>
      <li>Per gli angoli complementari, $\cos\!\left(\frac{\pi}{2} - \theta\right) = \sin\theta$, quindi con $\theta = 3x$:
      $$y = 2\sin(3x)!$$</li>
      <li><em>Verifica su due punti:</em> in $x = 0$: $2\cos(-\frac{\pi}{2}) = 0 = 2\sin(0)$. In $x = \frac{\pi}{6}$: $2\cos(\frac{\pi}{2} - \frac{\pi}{2}) = 2\cos 0 = 2 = 2\sin\frac{\pi}{2}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto grafico tra $\cos x$ e $-\cos x$ e simmetrie (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Qual è l'intervallo più ampio in $[0, 2\pi]$ su cui la funzione $f(x) = \cos\!\left(2x\right)$ è contemporaneamente <em>negativa</em> e <em>crescente</em>?</p>
    <ol class="step-list">
      <li>Poniamo $t = 2x$. Mentre $x$ percorre $[0, 2\pi]$, $t$ percorre due periodi completi: $[0, 4\pi]$.</li>
      <li>La funzione $\cos t$ è negativa e crescente esclusivamente nei punti del <strong>III quadrante</strong>:
      $$\pi \lt t \lt \frac{3\pi}{2} \quad \text{oppure} \quad 3\pi \lt t \lt \frac{7\pi}{2}.$$</li>
      <li>Dividiamo per $2$ per tornare alla variabile $x$:
      $$\frac{\pi}{2} \lt x \lt \frac{3\pi}{4} \quad \text{oppure} \quad \frac{3\pi}{2} \lt x \lt \frac{7\pi}{4}.$$</li>
      <li>Entrambi gli intervalli hanno ampiezza $\dfrac{\pi}{4}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 265" width="700" height="265" role="img" aria-label="Confronto tra il grafico di y = cos x e y = sin x su [-2π, 2π] con punti di intersezione">
    <!-- Grid -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="70" y1="95" x2="630" y2="95"></line>
      <line x1="70" y1="195" x2="630" y2="195"></line>
      <line x1="70" y1="55" x2="70" y2="225"></line>
      <line x1="140" y1="55" x2="140" y2="225"></line>
      <line x1="210" y1="55" x2="210" y2="225"></line>
      <line x1="280" y1="55" x2="280" y2="225"></line>
      <line x1="420" y1="55" x2="420" y2="225"></line>
      <line x1="490" y1="55" x2="490" y2="225"></line>
      <line x1="560" y1="55" x2="560" y2="225"></line>
      <line x1="630" y1="55" x2="630" y2="225"></line>
    </g>

    <!-- Axes -->
    <line x1="48" y1="145" x2="660" y2="145" stroke="#8b949e" stroke-width="1.6"></line>
    <polygon points="665,145 656,140 656,150" fill="#8b949e"></polygon>
    <text x="672" y="149" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">x</text>
    <line x1="350" y1="238" x2="350" y2="48" stroke="#8b949e" stroke-width="1.6"></line>
    <polygon points="350,44 345,53 355,53" fill="#8b949e"></polygon>
    <text x="360" y="54" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">y</text>

    <!-- Reference y = sin x (dashed) -->
    <polyline fill="none" stroke="#3fb950" stroke-width="2" stroke-dasharray="5,4" opacity="0.85"
      points="70.0,145.0 81.7,132.1 93.3,120.0 105.0,109.6 116.7,101.7 128.3,96.7 140.0,95.0 151.7,96.7 163.3,101.7 175.0,109.6 186.7,120.0 198.3,132.1 210.0,145.0 221.7,157.9 233.3,170.0 245.0,180.4 256.7,188.3 268.3,193.3 280.0,195.0 291.7,193.3 303.3,188.3 315.0,180.4 326.7,170.0 338.3,157.9 350.0,145.0 361.7,132.1 373.3,120.0 385.0,109.6 396.7,101.7 408.3,96.7 420.0,95.0 431.7,96.7 443.3,101.7 455.0,109.6 466.7,120.0 478.3,132.1 490.0,145.0 501.7,157.9 513.3,170.0 525.0,180.4 536.7,188.3 548.3,193.3 560.0,195.0 571.7,193.3 583.3,188.3 595.0,180.4 606.7,170.0 618.3,157.9 630.0,145.0"></polyline>

    <!-- Main y = cos x -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="3"
      points="70.0,95.0 81.7,96.7 93.3,101.7 105.0,109.6 116.7,120.0 128.3,132.1 140.0,145.0 151.7,157.9 163.3,170.0 175.0,180.4 186.7,188.3 198.3,193.3 210.0,195.0 221.7,193.3 233.3,188.3 245.0,180.4 256.7,170.0 268.3,157.9 280.0,145.0 291.7,132.1 303.3,120.0 315.0,109.6 326.7,101.7 338.3,96.7 350.0,95.0 361.7,96.7 373.3,101.7 385.0,109.6 396.7,120.0 408.3,132.1 420.0,145.0 431.7,157.9 443.3,170.0 455.0,180.4 466.7,188.3 478.3,193.3 490.0,195.0 501.7,193.3 513.3,188.3 525.0,180.4 536.7,170.0 548.3,157.9 560.0,145.0 571.7,132.1 583.3,120.0 595.0,109.6 606.7,101.7 618.3,96.7 630.0,95.0"></polyline>

    <!-- Shift arrow between peaks (pi/2 -> 0) -->
    <line x1="418" y1="74" x2="354" y2="74" stroke="#e3b341" stroke-width="1.8"></line>
    <polygon points="350,74 358,70 358,78" fill="#e3b341"></polygon>
    <text x="386" y="67" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">−π/2</text>

    <!-- Intersection points sin x = cos x -->
    <circle cx="105" cy="109.6" r="4.5" fill="#d2a8ff"></circle>
    <circle cx="245" cy="180.4" r="4.5" fill="#d2a8ff"></circle>
    <circle cx="385" cy="109.6" r="4.5" fill="#d2a8ff"></circle>
    <circle cx="525" cy="180.4" r="4.5" fill="#d2a8ff"></circle>
    <text x="394" y="102" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#d2a8ff">π/4</text>
    <text x="531" y="196" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#d2a8ff">5π/4</text>

    <!-- Peak on y-axis -->
    <circle cx="350" cy="95" r="4" fill="#58a6ff"></circle>

    <!-- Y labels -->
    <g font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9" text-anchor="end">
      <text x="342" y="92">1</text>
      <text x="342" y="205">−1</text>
    </g>

    <!-- X labels -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="70" y="162">−2π</text>
      <text x="140" y="162">−3π/2</text>
      <text x="210" y="162">−π</text>
      <text x="280" y="162">−π/2</text>
      <text x="420" y="162">π/2</text>
      <text x="490" y="162">π</text>
      <text x="560" y="162">3π/2</text>
      <text x="630" y="162">2π</text>
    </g>

    <!-- Legend -->
    <line x1="70" y1="24" x2="98" y2="24" stroke="#58a6ff" stroke-width="3"></line>
    <text x="104" y="28" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff">y = cos x (pari)</text>
    <line x1="255" y1="24" x2="283" y2="24" stroke="#3fb950" stroke-width="2" stroke-dasharray="5,4"></line>
    <text x="289" y="28" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">y = sin x (dispari)</text>
    <circle cx="462" cy="24" r="4" fill="#d2a8ff"></circle>
    <text x="472" y="28" font-family="system-ui, sans-serif" font-size="12" fill="#d2a8ff">sin x = cos x (x = π/4 + kπ)</text>

    <text x="350" y="252" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">cos x = sin(x + π/2): la cosinusoide è la sinusoide traslata di π/2 verso sinistra</text>
  </svg>
  <div class="visual-caption">Figura 1 — Cosinusoide $y = \cos x$ sovrapposta alla sinusoide $y = \sin x$, con i punti di intersezione $x = \frac{\pi}{4} + k\pi$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere la direzione della traslazione in $\cos x = \sin\!\left(x + \frac{\pi}{2}\right)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> vedere «$+\frac{\pi}{2}$» e concludere che $y = \cos x$ è la sinusoide spostata a <em>destra</em> di $\frac{\pi}{2}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in $f(x + a)$ con $a \gt 0$, il punto dove l'argomento vale $0$ si sposta a $x = -a$ (a <em>sinistra</em>!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla su $x = 0$: $\sin(0 + \frac{\pi}{2}) = 1 = \cos 0$, mentre $\sin(0 - \frac{\pi}{2}) = -1 = -\cos 0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che $\cos(x + \pi) = \cos x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dimezzare il periodo del coseno scrivendo $\cos(x + \pi) = \cos x$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> aggiungere $\pi$ porta il punto $P_x$ al punto diametralmente opposto, che ha ascissa <em>opposta</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\cos(x + \pi) = -\cos x$. Il periodo minimo del coseno è $2\pi$; solo $|\cos x|$ e $\cos^2 x$ hanno periodo $\pi$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere $\cos(-2x) = -\cos(2x)$ quando si semplifica un'equazione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> portare fuori il segno meno davanti a un coseno con argomento negativo.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il coseno è una funzione <strong>pari</strong>: il suo grafico è simmetrico rispetto all'asse $y$, quindi cambiare segno a $x$ non cambia $y$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> elimina direttamente il meno interno: $\cos(-2x) = \cos(2x)$ e $A\cos(-\omega x) = A\cos(\omega x)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare l'intersezione negativa nel III quadrante per $\cos x = \sin x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> rispondere che in $[0, 2\pi)$ le curve $y = \sin x$ e $y = \cos x$ si intersecano una sola volta (in $x = \frac{\pi}{4}$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> oltre al I quadrante (entrambe $+\frac{\sqrt{2}}{2}$), anche nel III quadrante seno e coseno sono uguali (entrambe $-\frac{\sqrt{2}}{2}$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> risolvi $\sin x = \cos x \iff \tan x = 1 \iff x = \frac{\pi}{4} + k\pi$, che in $[0, 2\pi)$ fornisce <strong>due</strong> intersezioni: $\frac{\pi}{4}$ e $\frac{5\pi}{4}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$y = \cos x$ ha dominio $\mathbb{R}$, immagine $[-1, 1]$, periodo minimo $T = 2\pi$ ed è una funzione <strong>pari</strong> ($\cos(-x) = \cos x$, simmetrica rispetto all'asse $y$).</li>
    <li>In $x = 0$ assume il massimo $(0, 1)$; gli zeri sono in $x = \frac{\pi}{2} + k\pi$; i minimi ($-1$) in $x = \pi + 2k\pi$.</li>
    <li>Vale l'identità $\cos x = \sin\!\left(x + \frac{\pi}{2}\right)$: la cosinusoide è la sinusoide traslata di $\frac{\pi}{2}$ verso sinistra.</li>
    <li>Le curve $y = \sin x$ e $y = \cos x$ si intersecano nei punti $x = \frac{\pi}{4} + k\pi$ (ordinate $\pm\frac{\sqrt{2}}{2}$).</li>
    <li>Per $y = A\cos(\omega x + \varphi) + B$: ampiezza $|A|$, periodo $T = \frac{2\pi}{|\omega|}$, valore medio $B$, immagine $[B-|A|, B+|A|]$, sfasamento $-\frac{\varphi}{\omega}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Trova il periodo minimo, l'ampiezza, il massimo, il minimo e il valore in $x = 0$ delle seguenti funzioni:</p><ol><li>$f(x) = 3\cos(4x) - 1$</li><li>$g(x) = -2\cos\!\left(\dfrac{\pi}{3}x\right) + 5$</li></ol>`,
      answer: String.raw`1) $T=\frac{\pi}{2}$, amp. $3$, $\max=2$, $\min=-4$, $f(0)=2$; 2) $T=6$, amp. $2$, $\max=7$, $\min=3$, $g(0)=3$.`,
      solution: String.raw`
<ol>
  <li>$f(x) = 3\cos(4x) - 1$: $T = \frac{2\pi}{4} = \frac{\pi}{2}$; ampiezza $3$; $B = -1 \implies \max = -1+3 = 2$, $\min = -1-3 = -4$; $f(0) = 3(1)-1 = 2$.</li>
  <li>$g(x) = -2\cos(\frac{\pi}{3}x) + 5$: $T = \frac{2\pi}{\pi/3} = 6$; ampiezza $|-2| = 2$; $B = 5 \implies \max = 5+2 = 7$, $\min = 5-2 = 3$; $g(0) = -2(1)+5 = 3$ (il minimo!).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Indica per quali valori di $x \in [0, 2\pi]$ la funzione $y = \cos x$ soddisfa ciascuna condizione:</p><ol><li>$y = 0$</li><li>$y \gt \dfrac{1}{2}$</li><li>$y$ è strettamente crescente</li></ol>`,
      answer: String.raw`1) $\frac{\pi}{2}, \frac{3\pi}{2}$; 2) $[0, \frac{\pi}{3}) \cup (\frac{5\pi}{3}, 2\pi]$; 3) $[\pi, 2\pi]$.`,
      solution: String.raw`
<ol>
  <li>Gli zeri della cosinusoide in $[0, 2\pi]$ sono $x = \dfrac{\pi}{2}$ e $x = \dfrac{3\pi}{2}$.</li>
  <li>Si ha $\cos x = \frac{1}{2}$ in $x = \frac{\pi}{3}$ e $x = \frac{5\pi}{3}$. Guardando il grafico (o il lato destro della circonferenza), $\cos x \gt \frac{1}{2}$ su $\left[0, \frac{\pi}{3}\right) \cup \left(\frac{5\pi}{3}, 2\pi\right]$.</li>
  <li>La cosinusoide scende da $1$ a $-1$ su $[0, \pi]$ e risale da $-1$ a $1$ su $[\pi, 2\pi]$: è strettamente crescente su $[\pi, 2\pi]$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina tutti i valori di $x \in [0, 2\pi]$ per cui $2\cos(2x) = 0$ e stabilisci quali sono punti di massimo e quali di minimo per $f(x) = \sin(2x)$.</p>`,
      answer: String.raw`Zeri di $\cos(2x)$: $\frac{\pi}{4}, \frac{3\pi}{4}, \frac{5\pi}{4}, \frac{7\pi}{4}$; massimi di $\sin(2x)$ in $\frac{\pi}{4}, \frac{5\pi}{4}$; minimi in $\frac{3\pi}{4}, \frac{7\pi}{4}$.`,
      solution: String.raw`
<ol>
  <li>$2\cos(2x) = 0 \iff 2x = \frac{\pi}{2} + k\pi \iff x = \frac{\pi}{4} + \frac{k\pi}{2}$.</li>
  <li>In $[0, 2\pi]$ otteniamo $k = 0, 1, 2, 3$, ossia $x \in \left\{\frac{\pi}{4},\; \frac{3\pi}{4},\; \frac{5\pi}{4},\; \frac{7\pi}{4}\right\}$.</li>
  <li>Valutiamo $f(x) = \sin(2x)$ in ciascuno dei quattro punti:
    <ul>
      <li>$f(\frac{\pi}{4}) = \sin\frac{\pi}{2} = +1$ (massimo),</li>
      <li>$f(\frac{3\pi}{4}) = \sin\frac{3\pi}{2} = -1$ (minimo),</li>
      <li>$f(\frac{5\pi}{4}) = \sin\frac{5\pi}{2} = +1$ (massimo),</li>
      <li>$f(\frac{7\pi}{4}) = \sin\frac{7\pi}{2} = -1$ (minimo).</li>
    </ul>
  </li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Per quali valori di $x \in [-\pi, \pi]$ risulta $\cos x \ge \sin x$? Motiva con il confronto dei due grafici.</p>`,
      answer: String.raw`$-\dfrac{3\pi}{4} \le x \le \dfrac{\pi}{4}$.`,
      solution: String.raw`
<ol>
  <li>Le intersezioni tra le due curve in $[-\pi, \pi]$ si hanno in $x = \frac{\pi}{4} - \pi = -\frac{3\pi}{4}$ e $x = \frac{\pi}{4}$.</li>
  <li>Controlliamo i segni della differenza nei tre tratti:
    <ul>
      <li>In $x = 0 \in [-\frac{3\pi}{4}, \frac{\pi}{4}]$: $\cos 0 = 1 \gt 0 = \sin 0$ (la cosinusoide è <strong>sopra</strong>).</li>
      <li>In $x = \frac{\pi}{2} \in (\frac{\pi}{4}, \pi]$: $\cos\frac{\pi}{2} = 0 \lt 1 = \sin\frac{\pi}{2}$ (la sinusoide è sopra).</li>
      <li>In $x = -\pi \in [-\pi, -\frac{3\pi}{4})$: $\cos(-\pi) = -1 \lt 0 = \sin(-\pi)$ (la sinusoide è sopra).</li>
    </ul>
  </li>
  <li>Dunque $\cos x \ge \sin x$ esattamente per $-\dfrac{3\pi}{4} \le x \le \dfrac{\pi}{4}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti funzioni è <strong>pari</strong>, ha periodo minimo $T = \pi$ e passa per il punto $(0, 3)$?</p>`,
      options: [
        { label: "A", text: String.raw`$y = 3\sin(2x)$` },
        { label: "B", text: String.raw`$y = 3\cos(2x)$` },
        { label: "C", text: String.raw`$y = 3\cos\!\left(\dfrac{x}{2}\right)$` },
        { label: "D", text: String.raw`$y = 3\cos(x)$` },
        { label: "E", text: String.raw`$y = 2\cos(2x) + 1$ con $x$ traslato di $\dfrac{\pi}{2}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Verifichiamo le tre proprietà richieste su <strong>B</strong>: $y = 3\cos(2x)$.</p>
<ul>
  <li><strong>Pari:</strong> $3\cos(2(-x)) = 3\cos(-2x) = 3\cos(2x)$. ✓</li>
  <li><strong>Periodo minimo:</strong> $T = \frac{2\pi}{2} = \pi$. ✓</li>
  <li><strong>Passaggio per $(0, 3)$:</strong> $y(0) = 3\cos 0 = 3$. ✓</li>
</ul>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> è dispari e passa per $(0, 0)$, non $(0, 3)$.</li>
    <li><strong>C:</strong> ha periodo $T = 4\pi \neq \pi$.</li>
    <li><strong>D:</strong> ha periodo $T = 2\pi \neq \pi$.</li>
    <li><strong>E:</strong> traslando di $\frac{\pi}{2}$ si ottiene $2\cos(2x-\pi)+1 = -2\cos(2x)+1$, che in $x=0$ vale $-2+1 = -1 \neq 3$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante soluzioni ha l'equazione $\cos x = x^2 - 1$ nell'insieme dei numeri reali $\mathbb{R}$?</p>`,
      options: [
        { label: "A", text: String.raw`$0$` },
        { label: "B", text: String.raw`$1$` },
        { label: "C", text: String.raw`$2$` },
        { label: "D", text: String.raw`$3$` },
        { label: "E", text: String.raw`$4$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Confrontiamo graficamente la cosinusoide $f(x) = \cos x$ e la parabola $g(x) = x^2 - 1$ (entrambe funzioni <strong>pari</strong>!).</p>
<ul>
  <li>In $x = 0$: $f(0) = 1$ e $g(0) = -1$, quindi la parabola è nettamente <em>sotto</em> la cosinusoide.</li>
  <li>In $x = \frac{\pi}{2} \approx 1{,}57$: $f(\frac{\pi}{2}) = 0$, mentre $g(\frac{\pi}{2}) = \frac{\pi^2}{4} - 1 \approx 2{,}47 - 1 = 1{,}47 \gt 0$ (la parabola ha già superato la cosinusoide!).</li>
  <li>Per $x \gt \frac{\pi}{2}$ si ha $x^2 - 1 \gt 1{,}47 \gt 1 \ge \cos x$, quindi non può esserci alcun'altra intersezione.</li>
  <li>Su $(0, \frac{\pi}{2})$, $f(x) = \cos x$ è <em>strettamente decrescente</em> mentre $g(x) = x^2 - 1$ è <em>strettamente crescente</em>: dunque esiste esattamente <strong>1</strong> intersezione per $x \gt 0$.</li>
  <li>Per parità di entrambe le funzioni, esiste esattamente <strong>1</strong> intersezione simmetrica per $x \lt 0$. Totale: <strong>$2$ soluzioni reali</strong>!</li>
</ul>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($1$):</strong> dimentica la simmetria pari (trova solo la soluzione positiva).</li>
    <li><strong>D ($3$):</strong> errore tipico di chi pensa erroneamente che le due curve passino entrambe per $(0, 0)$ o $(0, 1)$.</li>
    <li><strong>E ($4$):</strong> crede che la parabola intersechi anche una seconda gobba della cosinusoide, ma per $|x| \ge \sqrt{2} \approx 1{,}41$ si ha $x^2 - 1 \ge 1 \ge \cos x$.</li>
  </ul>
</div>
`
    }
  ]
};
