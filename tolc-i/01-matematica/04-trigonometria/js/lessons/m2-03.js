window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-03"] = {
  id: "m2-03",
  sections: {
    intro: String.raw`
<p>Il <strong>grafico della funzione tangente</strong> — la <em>tangentoide</em> — ha un comportamento profondamente diverso rispetto a seno e coseno: non è continuo su tutto $\mathbb{R}$, presenta infiniti <strong>asintoti verticali</strong>, non è limitato (spazia da $-\infty$ a $+\infty$) e si ripete con periodo <strong>$\pi$</strong> anziché $2\pi$.</p>
<p>Nel TOLC-I la tangente genera alcune delle trappole più sottili dell'intero test: dimenticare gli asintoti verticali nel dominio, confondere il periodo $\pi$ con $2\pi$ o affermare erroneamente che «$\tan x$ è crescente su tutto il suo dominio». In questa lezione studiamo la tangentoide nei minimi dettagli, compresi gli effetti delle trasformazioni $y = A\tan(\omega x + \varphi) + B$.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Tracciare con precisione il grafico di $y = \tan x$ su almeno tre rami consecutivi, posizionando correttamente asintoti e zeri.</li>
  <li>Enunciare dominio, immagine, periodo $T = \pi$, disparità, asintoti verticali e pendenza all'origine.</li>
  <li>Spiegare con rigore perché $\tan x$ è strettamente crescente su ogni singolo ramo ma <strong>non</strong> è crescente sull'intero dominio.</li>
  <li>Determinare periodo, asintoti verticali e trasformazioni di $y = A\tan(\omega x + \varphi) + B$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Circonferenza goniometrica e retta $x = 1$ (<a href="#lesson/m1-02">Lezione 1.2</a>), definizione e dominio della tangente (<a href="#lesson/m1-03">Lezione 1.3</a>), simmetrie e disparità (<a href="#lesson/m1-04">Lezione 1.4</a>), trasformazioni di grafici (<a href="#lesson/m2-01">Lezione 2.1</a> e <a href="#lesson/m2-02">2.2</a>).</p>
`,
    theory: String.raw`
<h3>1. Costruzione della tangentoide dalla retta $x = 1$</h3>
<p>Ricordiamo che, per $\alpha \neq \frac{\pi}{2} + k\pi$, il valore $\tan x$ è l'ordinata del punto $T$ in cui la retta $OP_x$ incontra la retta tangente verticale $x = 1$. Seguendo il movimento di $T$ mentre $x$ percorre l'intervallo aperto $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$:</p>
<ul>
  <li>Quando $x$ si avvicina a $-\frac{\pi}{2}$ da destra ($x \to -\frac{\pi}{2}^+$), la retta $OP_x$ diventa quasi verticale puntando verso il basso: $y_T \to -\infty$.</li>
  <li>In $x = -\frac{\pi}{4}$: $\tan\!\left(-\frac{\pi}{4}\right) = -1$.</li>
  <li>In $x = 0$: la retta è orizzontale, quindi $\tan 0 = 0$. Qui il grafico ha un <strong>punto di flesso</strong> con retta tangente $y = x$ (pendenza $1$).</li>
  <li>In $x = \frac{\pi}{4}$: $\tan\frac{\pi}{4} = 1$.</li>
  <li>Quando $x$ si avvicina a $\frac{\pi}{2}$ da sinistra ($x \to \frac{\pi}{2}^-$), $\sin x \to 1$ e $\cos x \to 0^+$, quindi $\tan x \to +\infty$.</li>
</ul>
<p>Poiché per $\alpha + \pi$ la retta $OP_{\alpha+\pi}$ coincide con la retta $OP_\alpha$, il punto $T$ è identico: la tangente ha <strong>periodo minimo $T = \pi$</strong>. Pertanto l'intero ramo tracciato su $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ si replica identicamente in ogni intervallo aperto $\left(-\frac{\pi}{2} + k\pi,\; \frac{\pi}{2} + k\pi\right)$ con $k \in \mathbb{Z}$.</p>

<h3>2. La trappola della monotonia: crescente su ogni intervallo, NON su tutto il dominio</h3>
<p>Su ogni singolo ramo $\left(-\frac{\pi}{2} + k\pi,\; \frac{\pi}{2} + k\pi\right)$, la curva sale sempre da $-\infty$ a $+\infty$: è quindi <strong>strettamente crescente su ciascun intervallo</strong> di continuità.</p>
<p>Tuttavia, è <strong>falso</strong> dire che $\tan x$ è crescente su tutto il suo dominio $D = \mathbb{R}\setminus\{\frac{\pi}{2} + k\pi\}$! Per capirlo basta un controesempio: prendiamo $x_1 = \frac{\pi}{4}$ e $x_2 = \frac{3\pi}{4}$. Si ha $x_1 \lt x_2$, ma $\tan\frac{\pi}{4} = 1 \gt -1 = \tan\frac{3\pi}{4}$. Tra i due punti la curva ha saltato l'asintoto verticale $x = \frac{\pi}{2}$, passando bruscamente da $+\infty$ a $-\infty$.</p>

<h3>3. Trasformazioni: $y = A\tan(\omega x + \varphi) + B$</h3>
<p>A differenza di seno e coseno, per la tangente <strong>non esiste il concetto di ampiezza</strong> (resta illimitata: l'immagine è sempre tutto $\mathbb{R}$!). Vediamo cosa cambia davvero:</p>
<ul>
  <li><strong>Fattore $A \neq 0$:</strong> stira o schiaccia verticalmente ogni ramo (in particolare cambia la pendenza nel centro di simmetria). Se $A \lt 0$, ogni ramo si riflette rispetto all'asse orizzontale e diventa <strong>strettamente decrescente</strong> su ogni intervallo!</li>
  <li><strong>Pulsazione $\omega \neq 0$:</strong> modifica il periodo secondo la formula $T = \dfrac{\pi}{|\omega|}$ (nota bene: <strong>$\pi$</strong>, non $2\pi$!).</li>
  <li><strong>Asintoti verticali:</strong> si trovano imponendo che l'argomento sia un multiplo dispari di $\frac{\pi}{2}$:
  $$\omega x + \varphi = \frac{\pi}{2} + k\pi \implies x = \frac{\frac{\pi}{2} - \varphi + k\pi}{\omega} \quad (k \in \mathbb{Z}).$$</li>
  <li><strong>Traslazione verticale $B$:</strong> sposta i centri di simmetria (i flessi) dalla retta $y = 0$ alla retta $y = B$.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Asintoto verticale</div>
  <p>Una retta verticale $x = c$ è un <strong>asintoto verticale</strong> per una funzione $f$ se il modulo $|f(x)|$ tende a $+\infty$ quando $x$ si avvicina a $c$ da sinistra o da destra (o da entrambi i lati). Per $y = \tan x$ tutte le rette $x = \dfrac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$) sono asintoti verticali bilateri: $\lim_{x \to (\pi/2)^-} \tan x = +\infty$ e $\lim_{x \to (\pi/2)^+} \tan x = -\infty$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Tangentoide</div>
  <p>Si chiama <strong>tangentoide</strong> la curva grafico di $y = \tan x$, costituita da infiniti rami congruenti e disgiunti, separati dagli asintoti verticali $x = \frac{\pi}{2} + k\pi$, ciascuno simmetrico rispetto al proprio zero $(k\pi, 0)$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Carta d'identità della funzione $y = \tan x$</div>
  <ul>
    <li><strong>Dominio:</strong> $D = \mathbb{R} \setminus \left\{\dfrac{\pi}{2} + k\pi \;\middle|\; k \in \mathbb{Z}\right\}$.</li>
    <li><strong>Immagine (codominio):</strong> $\mathbb{R} = (-\infty, +\infty)$ (non limitata, priva di massimi e minimi).</li>
    <li><strong>Periodo minimo:</strong> $T = \pi$.</li>
    <li><strong>Simmetria:</strong> dispari ($\tan(-x) = -\tan x$, simmetrica rispetto all'origine $O$).</li>
    <li><strong>Zeri ($\tan x = 0$):</strong> $x = k\pi$, con $k \in \mathbb{Z}$.</li>
    <li><strong>Asintoti verticali:</strong> $x = \dfrac{\pi}{2} + k\pi$, con $k \in \mathbb{Z}$.</li>
    <li><strong>Segno sul ramo principale $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$:</strong> negativa su $\left(-\frac{\pi}{2}, 0\right)$, positiva su $\left(0, \frac{\pi}{2}\right)$.</li>
    <li><strong>Monotonia:</strong> strettamente crescente su ogni singolo intervallo $\left(-\frac{\pi}{2} + k\pi, \frac{\pi}{2} + k\pi\right)$ (ma <em>non</em> su $D$ intero!).</li>
    <li><strong>Concavità su $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$:</strong> concava verso il basso ($\cap$) su $\left(-\frac{\pi}{2}, 0\right)$; concava verso l'alto ($\cup$) su $\left(0, \frac{\pi}{2}\right)$.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Trasformazioni $y = A\tan(\omega x + \varphi) + B$ ($A \neq 0, \omega \neq 0$)</div>
  $$T = \frac{\pi}{|\omega|}, \qquad \text{Asintoti: } \omega x + \varphi = \frac{\pi}{2} + k\pi \quad (k \in \mathbb{Z}), \qquad \text{Zeri di } (\tan = 0): \omega x + \varphi = k\pi$$
  <p><strong>Immagine:</strong> sempre $\mathbb{R}$. <em>Caso particolare:</em> $y = |\tan x|$ ha immagine $[0, +\infty)$, conserva gli stessi asintoti verticali e lo stesso periodo $T = \pi$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Caratteristica</th>
        <th>$y = \sin x$</th>
        <th>$y = \cos x$</th>
        <th>$y = \tan x$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Dominio</td>
        <td>$\mathbb{R}$</td>
        <td>$\mathbb{R}$</td>
        <td>$\mathbb{R}\setminus\{\frac{\pi}{2}+k\pi\}$</td>
      </tr>
      <tr>
        <td>Immagine</td>
        <td>$[-1, 1]$</td>
        <td>$[-1, 1]$</td>
        <td>$\mathbb{R}$</td>
      </tr>
      <tr>
        <td>Periodo minimo</td>
        <td>$2\pi$</td>
        <td>$2\pi$</td>
        <td>$\pi$</td>
      </tr>
      <tr>
        <td>Parità</td>
        <td>Dispari</td>
        <td>Pari</td>
        <td>Dispari</td>
      </tr>
      <tr>
        <td>Asintoti verticali</td>
        <td>Nessuno</td>
        <td>Nessuno</td>
        <td>$x = \frac{\pi}{2}+k\pi$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Il periodo minimo della tangente è $T = \pi$</div>
  <p>Mostriamo prima che $\pi$ è un periodo, poi che non può esisterne uno positivo più piccolo.</p>
  <ol>
    <li>Per ogni $x$ nel dominio, usando gli angoli associati:
    $$\tan(x + \pi) = \frac{\sin(x + \pi)}{\cos(x + \pi)} = \frac{-\sin x}{-\cos x} = \frac{\sin x}{\cos x} = \tan x.$$
    Quindi $\pi$ è un periodo di $\tan x$.</li>
    <li>Supponiamo esista un periodo $0 \lt T \lt \pi$. Allora dovrebbe valere $\tan(0 + T) = \tan 0 = 0$, cioè $\tan T = 0$.</li>
    <li>Ma nell'intervallo $(0, \pi)$ la funzione $\sin T$ è strettamente positiva, quindi $\tan T = \frac{\sin T}{\cos T}$ non si annulla mai! Contraddizione.</li>
    <li>Pertanto il periodo minimo di $y = \tan x$ è esattamente $T = \pi$. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché $\tan x$ è strettamente crescente su $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$</div>
  <p>Siano $x_1, x_2 \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ con $x_1 \lt x_2$. Sulla circonferenza goniometrica i due punti $P_{x_1}$ e $P_{x_2}$ giacciono nella semicirconferenza destra ($x \gt 0$), e spostandosi in senso antiorario da $x_1$ a $x_2$ la semiretta uscente da $O$ ruota verso l'alto: di conseguenza il suo punto d'intersezione $T(1, \tan x)$ con la retta verticale $x = 1$ si sposta strettamente verso l'alto, ossia $\tan x_1 \lt \tan x_2$.</p>
  <p><em>Verifica algebrica con $0 \le x_1 \lt x_2 \lt \frac{\pi}{2}$:</em> $\sin x$ cresce strettamente mentre $\cos x \gt 0$ decresce strettamente, quindi il rapporto $\frac{\sin x}{\cos x}$ cresce strettamente. Per disparità la proprietà si estende anche a $\left(-\frac{\pi}{2}, 0\right]$, e per periodicità a ogni singolo ramo. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Dominio, periodo e asintoti di una tangente trasformata</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina dominio, periodo minimo, asintoti verticali e zeri della funzione $f(x) = \tan\!\left(2x - \dfrac{\pi}{3}\right)$.</p>
    <ol class="step-list">
      <li><strong>Periodo minimo:</strong> $\omega = 2 \implies T = \dfrac{\pi}{|\omega|} = \dfrac{\pi}{2}$.</li>
      <li><strong>Asintoti verticali (punti esclusi dal dominio):</strong> imponiamo che l'argomento sia $\frac{\pi}{2} + k\pi$:
      $$2x - \frac{\pi}{3} = \frac{\pi}{2} + k\pi \implies 2x = \frac{5\pi}{6} + k\pi \implies x = \frac{5\pi}{12} + \frac{k\pi}{2} \quad (k \in \mathbb{Z}).$$
      Quindi il dominio è $D = \mathbb{R}\setminus\left\{\frac{5\pi}{12} + \frac{k\pi}{2}\right\}$.</li>
      <li><strong>Zeri:</strong> imponiamo che l'argomento sia $k\pi$:
      $$2x - \frac{\pi}{3} = k\pi \implies x = \frac{\pi}{6} + \frac{k\pi}{2} \quad (k \in \mathbb{Z}).$$
      (Nota come ogni zero cada esattamente a metà strada tra due asintoti consecutivi: $\frac{5\pi}{12} - \frac{\pi}{6} = \frac{\pi}{4} = \frac{T}{2}$!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Conteggio degli asintoti e degli zeri in $[0, 2\pi]$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quanti asintoti verticali possiede la funzione $g(x) = 3\tan\!\left(\dfrac{x}{2}\right) - 1$ nell'intervallo $[0, 4\pi]$? E in quale punto di $[0, 2\pi]$ vale $g(x) = 2$?</p>
    <ol class="step-list">
      <li><strong>Asintoti:</strong> $\frac{x}{2} = \frac{\pi}{2} + k\pi \implies x = \pi + 2k\pi$ ($k \in \mathbb{Z}$). Il periodo è $T = \frac{\pi}{1/2} = 2\pi$.</li>
      <li>In $[0, 4\pi]$ gli interi $k$ ammessi sono $k = 0$ ($x = \pi$) e $k = 1$ ($x = 3\pi$): esattamente <strong>$2$ asintoti verticali</strong>.</li>
      <li><strong>Risolviamo $g(x) = 2$ in $[0, 2\pi]$:</strong>
      $$3\tan\!\left(\frac{x}{2}\right) - 1 = 2 \implies 3\tan\!\left(\frac{x}{2}\right) = 3 \implies \tan\!\left(\frac{x}{2}\right) = 1.$$
      Quindi $\frac{x}{2} = \frac{\pi}{4} + k\pi \implies x = \frac{\pi}{2} + 2k\pi$. L'unico valore in $[0, 2\pi]$ è $x = \dfrac{\pi}{2}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto rapido di valori di tangente con periodicità (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Ordina dal più piccolo al più grande i tre numeri $a = \tan(1)$, $b = \tan(2)$, $c = \tan(3)$ (angoli espressi in radianti).</p>
    <ol class="step-list">
      <li>Collochiamo ciascun angolo rispetto agli asintoti $\frac{\pi}{2} \approx 1{,}57$ e $\frac{3\pi}{2} \approx 4{,}71$:
        <ul>
          <li>$1 \in (0, \frac{\pi}{2})$ (I q.) $\implies a = \tan(1) \gt 0$! È sicuramente il più grande.</li>
          <li>$2 \in (\frac{\pi}{2}, \pi)$ (II q.) $\implies b = \tan(2) \lt 0$.</li>
          <li>$3 \in (\frac{\pi}{2}, \pi)$ (II q.) $\implies c = \tan(3) \lt 0$.</li>
        </ul>
      </li>
      <li>Poiché $2$ e $3$ appartengono entrambi al <strong>medesimo ramo</strong> di continuità $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$, sul quale $\tan x$ è <strong>strettamente crescente</strong>, da $2 \lt 3$ segue rigorosamente $\tan(2) \lt \tan(3)$, cioè $b \lt c$!</li>
      <li>(Controllo intuitivo: $3$ è molto vicino a $\pi$, quindi $\tan 3 \approx -0{,}14$; $2$ è più vicino all'asintoto $\frac{\pi}{2}$, quindi $\tan 2 \approx -2{,}19$.)</li>
      <li><strong>Ordinamento finale:</strong> $\tan(2) \lt \tan(3) \lt \tan(1)$, ossia $b \lt c \lt a$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 300" width="700" height="300" role="img" aria-label="Grafico della funzione y = tan x su (-3π/2, 3π/2) con asintoti verticali e punti notevoli">
    <!-- Grid -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="60" y1="122" x2="640" y2="122"></line>
      <line x1="60" y1="178" x2="640" y2="178"></line>
      <line x1="170" y1="35" x2="170" y2="265"></line>
      <line x1="530" y1="35" x2="530" y2="265"></line>
    </g>

    <!-- Vertical asymptotes: -3π/2=80, -π/2=260, π/2=440, 3π/2=620 -->
    <g stroke="#f78166" stroke-width="1.6" stroke-dasharray="6,5">
      <line x1="80" y1="32" x2="80" y2="268"></line>
      <line x1="260" y1="32" x2="260" y2="268"></line>
      <line x1="440" y1="32" x2="440" y2="268"></line>
      <line x1="620" y1="32" x2="620" y2="268"></line>
    </g>

    <!-- Axes -->
    <line x1="45" y1="150" x2="662" y2="150" stroke="#8b949e" stroke-width="1.6"></line>
    <polygon points="667,150 658,145 658,155" fill="#8b949e"></polygon>
    <text x="674" y="154" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">x</text>
    <line x1="350" y1="272" x2="350" y2="28" stroke="#8b949e" stroke-width="1.6"></line>
    <polygon points="350,24 345,33 355,33" fill="#8b949e"></polygon>
    <text x="360" y="34" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">y</text>

    <!-- Branch k = -1 -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.6"
      points="95.0,254.5 100.0,226.9 105.0,210.0 110.0,198.5 115.0,190.0 120.0,183.4 125.0,178.0 130.0,173.5 135.0,169.6 140.0,166.2 145.0,163.1 150.0,160.2 155.0,157.5 160.0,154.9 165.0,152.4 170.0,150.0 175.0,147.6 180.0,145.1 185.0,142.5 190.0,139.8 195.0,136.9 200.0,133.8 205.0,130.4 210.0,126.5 215.0,122.0 220.0,116.6 225.0,110.0 230.0,101.5 235.0,90.0 240.0,73.1 245.0,45.5"></polyline>

    <!-- Branch k = 0 (principal) -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="3"
      points="275.0,254.5 280.0,226.9 285.0,210.0 290.0,198.5 295.0,190.0 300.0,183.4 305.0,178.0 310.0,173.5 315.0,169.6 320.0,166.2 325.0,163.1 330.0,160.2 335.0,157.5 340.0,154.9 345.0,152.4 350.0,150.0 355.0,147.6 360.0,145.1 365.0,142.5 370.0,139.8 375.0,136.9 380.0,133.8 385.0,130.4 390.0,126.5 395.0,122.0 400.0,116.6 405.0,110.0 410.0,101.5 415.0,90.0 420.0,73.1 425.0,45.5"></polyline>

    <!-- Branch k = +1 -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.6"
      points="455.0,254.5 460.0,226.9 465.0,210.0 470.0,198.5 475.0,190.0 480.0,183.4 485.0,178.0 490.0,173.5 495.0,169.6 500.0,166.2 505.0,163.1 510.0,160.2 515.0,157.5 520.0,154.9 525.0,152.4 530.0,150.0 535.0,147.6 540.0,145.1 545.0,142.5 550.0,139.8 555.0,136.9 560.0,133.8 565.0,130.4 570.0,126.5 575.0,122.0 580.0,116.6 585.0,110.0 590.0,101.5 595.0,90.0 600.0,73.1 605.0,45.5"></polyline>

    <!-- Zeros -->
    <circle cx="170" cy="150" r="4" fill="#3fb950"></circle>
    <circle cx="350" cy="150" r="4.5" fill="#3fb950"></circle>
    <circle cx="530" cy="150" r="4" fill="#3fb950"></circle>

    <!-- Notable points on principal branch -->
    <circle cx="395" cy="122" r="4" fill="#e3b341"></circle>
    <circle cx="305" cy="178" r="4" fill="#e3b341"></circle>
    <text x="402" y="117" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341">(π/4, 1)</text>
    <text x="299" y="194" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341" text-anchor="end">(−π/4, −1)</text>

    <!-- Period bracket -->
    <line x1="260" y1="274" x2="440" y2="274" stroke="#d2a8ff" stroke-width="1.8"></line>
    <line x1="260" y1="269" x2="260" y2="279" stroke="#d2a8ff" stroke-width="1.8"></line>
    <line x1="440" y1="269" x2="440" y2="279" stroke="#d2a8ff" stroke-width="1.8"></line>
    <text x="350" y="290" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">Periodo T = π</text>

    <!-- Asymptote labels -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#f78166" text-anchor="middle">
      <text x="80" y="24">−3π/2</text>
      <text x="260" y="24">−π/2</text>
      <text x="440" y="24">π/2</text>
      <text x="620" y="24">3π/2</text>
    </g>

    <!-- X/Y labels -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="170" y="168">−π</text>
      <text x="530" y="168">π</text>
    </g>
    <g font-family="system-ui, sans-serif" font-size="11" fill="#c9d1d9" text-anchor="end">
      <text x="342" y="126">1</text>
      <text x="342" y="182">−1</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Tangentoide $y = \tan x$: asintoti verticali tratteggiati in rosso ($x = \frac{\pi}{2} + k\pi$), zeri in verde ($x = k\pi$) e punti notevoli $(\pm\frac{\pi}{4}, \pm 1)$ in ambra.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Attribuire a $\tan x$ il periodo $2\pi$ anziché $\pi$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere che il periodo di $y = \tan(3x)$ è $\dfrac{2\pi}{3}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si copia meccanicamente la formula di seno e coseno dimenticando che la tangente completa un ciclo già dopo mezzo giro ($\pi$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per la tangente usa sempre $T = \dfrac{\pi}{|\omega|}$. Quindi per $y = \tan(3x)$ si ha $T = \dfrac{\pi}{3}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Affermare che «$\tan x$ è crescente su tutto il suo dominio»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da $x_1 \lt x_2$ dedurre sempre $\tan x_1 \lt \tan x_2$ (ad es. $\tan 1 \lt \tan 2$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> tra $1$ e $2$ c'è l'asintoto verticale $\frac{\pi}{2} \approx 1{,}57$! Infatti $\tan 1 \approx +1{,}56 \gt -2{,}19 \approx \tan 2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il confronto di crescenza $\tan x_1 \lt \tan x_2$ è lecito <strong>solo</strong> se $x_1$ e $x_2$ appartengono allo <em>stesso intervallo</em> $\left(-\frac{\pi}{2} + k\pi, \frac{\pi}{2} + k\pi\right)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere l'ampiezza di $A\tan x$ con un limite superiore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che $y = 2\tan x$ ha massimo $2$ e minimo $-2$, oppure che $\tan x = 5$ è impossibile.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la tangente non è limitata! A differenza di seno e coseno, assume <em>tutti</em> i valori reali da $-\infty$ a $+\infty$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per $y = A\tan(\omega x + \varphi) + B$ l'immagine è sempre $\mathbb{R}$, e l'equazione $\tan x = m$ ha infinite soluzioni per <strong>qualsiasi</strong> $m \in \mathbb{R}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere zeri ($k\pi$) e asintoti ($\frac{\pi}{2}+k\pi$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> escludere $x = 0$ o $x = \pi$ dal dominio di $\tan x$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\tan x = \frac{\sin x}{\cos x}$ non esiste quando si annulla il <em>denominatore</em> ($\cos x = 0$), non il numeratore ($\sin x = 0$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\sin x = 0 \implies$ <strong>zeri</strong> della tangente ($k\pi$); $\cos x = 0 \implies$ <strong>asintoti verticali</strong> ($\frac{\pi}{2} + k\pi$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$y = \tan x$ ha dominio $\mathbb{R}\setminus\{\frac{\pi}{2}+k\pi\}$, immagine $\mathbb{R}$ (non limitata), periodo minimo $T = \pi$ ed è una funzione <strong>dispari</strong>.</li>
    <li>Zeri in $x = k\pi$ (con retta tangente di pendenza $1$); asintoti verticali bilateri in $x = \frac{\pi}{2} + k\pi$.</li>
    <li>È strettamente crescente su <em>ciascun singolo ramo</em> $\left(-\frac{\pi}{2}+k\pi, \frac{\pi}{2}+k\pi\right)$, ma <strong>non</strong> su tutto il dominio.</li>
    <li>Per $y = A\tan(\omega x + \varphi) + B$: periodo $T = \dfrac{\pi}{|\omega|}$, immagine $\mathbb{R}$, asintoti da $\omega x + \varphi = \frac{\pi}{2}+k\pi$. Se $A \lt 0$ ogni ramo è decrescente.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Determina periodo minimo, dominio e asintoti verticali delle seguenti funzioni:</p><ol><li>$f(x) = \tan(3x)$</li><li>$g(x) = 2\tan\!\left(\dfrac{x}{2} + \dfrac{\pi}{4}\right) - 1$</li></ol>`,
      answer: String.raw`1) $T=\frac{\pi}{3}$, asintoti $x=\frac{\pi}{6}+\frac{k\pi}{3}$; 2) $T=2\pi$, asintoti $x=\frac{\pi}{2}+2k\pi$.`,
      solution: String.raw`
<ol>
  <li>$f(x) = \tan(3x)$: $T = \frac{\pi}{3}$; asintoti da $3x = \frac{\pi}{2} + k\pi \implies x = \frac{\pi}{6} + \frac{k\pi}{3}$. Dominio: $\mathbb{R}\setminus\{\frac{\pi}{6}+\frac{k\pi}{3}\}$.</li>
  <li>$g(x) = 2\tan(\frac{x}{2}+\frac{\pi}{4}) - 1$: $T = \frac{\pi}{1/2} = 2\pi$; asintoti da $\frac{x}{2} + \frac{\pi}{4} = \frac{\pi}{2} + k\pi \implies \frac{x}{2} = \frac{\pi}{4} + k\pi \implies x = \frac{\pi}{2} + 2k\pi$. Dominio: $\mathbb{R}\setminus\{\frac{\pi}{2}+2k\pi\}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Trova tutti gli zeri della funzione $y = \tan\!\left(2x\right)$ nell'intervallo $[0, \pi]$ e indica in quali punti dello stesso intervallo la funzione non è definita.</p>`,
      answer: String.raw`Zeri: $0, \frac{\pi}{2}, \pi$; punti esclusi (asintoti): $\frac{\pi}{4}, \frac{3\pi}{4}$.`,
      solution: String.raw`
<ol>
  <li>Zeri: $\tan(2x) = 0 \iff 2x = k\pi \iff x = \frac{k\pi}{2}$. In $[0, \pi]$: $x = 0,\; \frac{\pi}{2},\; \pi$.</li>
  <li>Asintoti: $2x = \frac{\pi}{2} + k\pi \iff x = \frac{\pi}{4} + \frac{k\pi}{2}$. In $[0, \pi]$: $x = \frac{\pi}{4},\; \frac{3\pi}{4}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Stabilisci il dominio e il periodo minimo di $h(x) = \dfrac{1}{\tan x - 1}$ e trova il più piccolo asintoto verticale strettamente positivo.</p>`,
      answer: String.raw`Dominio: $\mathbb{R}\setminus\{\frac{\pi}{2}+k\pi,\; \frac{\pi}{4}+k\pi\}$; $T = \pi$; più piccolo asintoto positivo: $x = \frac{\pi}{4}$.`,
      solution: String.raw`
<ol>
  <li>Affinché $h(x)$ esista servono <strong>due</strong> condizioni:
    <ul>
      <li>deve esistere $\tan x$: $x \neq \frac{\pi}{2} + k\pi$;</li>
      <li>il denominatore non deve annullarsi: $\tan x \neq 1 \iff x \neq \frac{\pi}{4} + k\pi$.</li>
    </ul>
  </li>
  <li>Poiché la funzione dipende solo da $\tan x$, il periodo minimo è $T = \pi$.</li>
  <li>Attenzione: i punti $x = \frac{\pi}{2} + k\pi$ sono esclusi dal dominio ma <em>non</em> sono asintoti verticali (lì $|\tan x| \to \infty$, quindi $h(x) \to 0$: sono discontinuità eliminabili!). Gli asintoti verticali si hanno dove il denominatore si annulla, cioè in $x = \frac{\pi}{4} + k\pi$. Il più piccolo positivo è $x = \dfrac{\pi}{4}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Quante soluzioni possiede l'equazione $\tan x = x$ nell'intervallo $\left(-\frac{3\pi}{2},\; \frac{3\pi}{2}\right)$? Giustifica graficamente.</p>`,
      answer: String.raw`$3$ soluzioni reali.`,
      solution: String.raw`
<ol>
  <li>Tracciamo sullo stesso piano $y = \tan x$ e la bisettrice $y = x$.</li>
  <li>Sul ramo centrale $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$: entrambe passano per $O(0, 0)$ (prima soluzione). Poiché per $x \in (0, \frac{\pi}{2})$ la tangente cresce più velocemente di $x$ (anzi $\tan x \gt x$), non si incontrano altrove sul ramo centrale (e nemmeno per $x \lt 0$ per disparità).</li>
  <li>Sul ramo destro $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$: $\tan x$ è continua e strettamente crescente da $-\infty$ a $+\infty$, mentre la retta $y = x$ assume valori positivi finiti compresi in $(\frac{\pi}{2}, \frac{3\pi}{2})$. Le due curve devono quindi incrociarsi esattamente <strong>1 volta</strong> (poco sotto $\frac{3\pi}{2}$).</li>
  <li>Per simmetria dispari, sul ramo sinistro $\left(-\frac{3\pi}{2}, -\frac{\pi}{2}\right)$ esiste esattamente <strong>1</strong> intersezione simmetrica.</li>
  <li>Totale: <strong>$3$ soluzioni</strong>.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti affermazioni sulla funzione $f(x) = \tan x$ è <strong>vera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`È definita per ogni $x \in \mathbb{R}\setminus\{k\pi\}$, $k \in \mathbb{Z}$.` },
        { label: "B", text: String.raw`Per ogni $x_1, x_2$ nel dominio con $x_1 \lt x_2$, vale $\tan x_1 \lt \tan x_2$.` },
        { label: "C", text: String.raw`Il suo grafico è simmetrico rispetto all'asse delle ordinate.` },
        { label: "D", text: String.raw`Per ogni $x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ si ha $\tan(-x) = -\tan x$ e la curva è strettamente crescente.` },
        { label: "E", text: String.raw`Ha periodo minimo $T = 2\pi$ e immagine $[-1, 1]$.` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>L'opzione <strong>D</strong> è completamente rigorosa: la tangente è dispari ($\tan(-x) = -\tan x$) ed è strettamente crescente su ciascun singolo ramo, in particolare sull'intervallo principale $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> confonde gli zeri ($k\pi$) con i punti esclusi ($\frac{\pi}{2}+k\pi$); $k\pi$ sono i punti esclusi di $\cot x$, non di $\tan x$.</li>
    <li><strong>B:</strong> trappola classica! Non è crescente sull'intero dominio (controesempio: $\frac{\pi}{4} \lt \frac{3\pi}{4}$ ma $\tan\frac{\pi}{4}=1 \gt -1=\tan\frac{3\pi}{4}$).</li>
    <li><strong>C:</strong> è dispari (simmetrica rispetto all'origine), non pari.</li>
    <li><strong>E:</strong> attribuisce periodo e immagine di seno/coseno anziché $T = \pi$ e immagine $\mathbb{R}$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti funzioni ha periodo minimo $T = \dfrac{\pi}{2}$ e un asintoto verticale in $x = \dfrac{\pi}{4}$?</p>`,
      options: [
        { label: "A", text: String.raw`$y = \tan(2x)$` },
        { label: "B", text: String.raw`$y = \tan\!\left(\dfrac{x}{2}\right)$` },
        { label: "C", text: String.raw`$y = \tan\!\left(2x - \dfrac{\pi}{2}\right)$` },
        { label: "D", text: String.raw`$y = \sin(4x)$` },
        { label: "E", text: String.raw`$y = \tan(x) + \dfrac{\pi}{4}$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Controlliamo entrambe le condizioni su <strong>A</strong>: $y = \tan(2x)$.</p>
<ul>
  <li><strong>Periodo minimo:</strong> $T = \dfrac{\pi}{2}$. ✓</li>
  <li><strong>Asintoto in $x = \frac{\pi}{4}$:</strong> sostituendo $x = \frac{\pi}{4}$ nell'argomento otteniamo $2 \cdot \frac{\pi}{4} = \frac{\pi}{2}$, dove $\tan$ ha effettivamente un asintoto verticale! ✓</li>
</ul>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> ha periodo $T = 2\pi$ (non $\frac{\pi}{2}$).</li>
    <li><strong>C:</strong> ha periodo $\frac{\pi}{2}$, ma in $x = \frac{\pi}{4}$ l'argomento vale $0$ (è uno zero, non un asintoto).</li>
    <li><strong>D:</strong> ha periodo $\frac{\pi}{2}$, ma il seno non ha asintoti verticali.</li>
    <li><strong>E:</strong> ha periodo $\pi$ e asintoti in $\frac{\pi}{2} + k\pi$.</li>
  </ul>
</div>
`
    }
  ]
};
