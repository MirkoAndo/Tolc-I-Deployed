window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-01"] = {
  id: "m2-01",
  sections: {
    intro: String.raw`
<p>Nel TOLC-I il <strong>grafico della funzione seno</strong> — la <em>sinusoide</em> — è uno dei grandi classici della sezione di Matematica: compare sia in quesiti diretti di riconoscimento grafico ("quale equazione corrisponde al grafico in figura?"), sia in problemi su ampiezza, periodo, massimi, minimi e numero di intersezioni con una retta orizzontale, oltre a rappresentare il modello base di ogni fenomeno ondulatorio in Fisica.</p>
<p>In questa lezione srotoliamo la circonferenza goniometrica sull'asse cartesiano per ottenere la curva $y = \sin x$, ne analizziamo sistematicamente tutte le proprietà (dominio, immagine, periodo, disparità, zeri, estremi, monotonia e concavità) e padroneggiamo la famiglia generale delle trasformazioni sinusoidali $y = A\sin(\omega x + \varphi) + B$.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Tracciare con precisione il grafico di $y = \sin x$ almeno su $[-2\pi, 2\pi]$ individuando zeri, massimi e minimi.</li>
  <li>Enunciare e giustificare dominio, immagine, periodicità $T = 2\pi$, disparità, intervalli di monotonia e concavità.</li>
  <li>Determinare ampiezza, periodo, sfasamento, traslazione verticale, massimo e minimo di $y = A\sin(\omega x + \varphi) + B$.</li>
  <li>Riconoscere l'equazione di una sinusoide trasformata a partire dal suo grafico o da una descrizione verbale.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Circonferenza goniometrica (<a href="#lesson/m1-02">Lezione 1.2</a>), definizione e valori notevoli del seno (<a href="#lesson/m1-03">Lezione 1.3</a>), simmetrie e disparità (<a href="#lesson/m1-04">Lezione 1.4</a>).</p>
`,
    theory: String.raw`
<h3>1. Dalla circonferenza goniometrica alla sinusoide</h3>
<p>Per tracciare il grafico cartesiano di $f(x) = \sin x$ associamo a ogni ascissa reale $x$ (l'angolo in radianti) l'ordinata $y = \sin x$, che corrisponde esattamente all'<em>altezza</em> del punto $P_x$ sulla circonferenza goniometrica:</p>
<ul>
  <li>Per $x = 0$: $P_0 = (1, 0) \implies y = 0$.</li>
  <li>Da $0$ a $\frac{\pi}{2}$ (I q.): $P_x$ sale fino al punto più alto $(0, 1)$, quindi $y$ cresce da $0$ a $1$ (con pendenza decrescente: si appiattisce vicino al massimo).</li>
  <li>Da $\frac{\pi}{2}$ a $\pi$ (II q.): $P_x$ scende fino a $(-1, 0)$, quindi $y$ decresce da $1$ a $0$.</li>
  <li>Da $\pi$ a $\frac{3\pi}{2}$ (III q.): $P_x$ scende ancora fino a $(0, -1)$, quindi $y$ decresce da $0$ a $-1$.</li>
  <li>Da $\frac{3\pi}{2}$ a $2\pi$ (IV q.): $P_x$ risale fino a $(1, 0)$, quindi $y$ cresce da $-1$ a $0$.</li>
</ul>
<p>Al termine di un giro completo ($2\pi$), il punto $P_x$ ripercorre identicamente la stessa traiettoria: la curva si ripete uguale all'infinito sia verso destra sia verso sinistra, disegnando l'onda regolare detta <strong>sinusoide</strong>.</p>

<h3>2. Proprietà qualitative e simmetrie</h3>
<p>Il seno è definito su tutto $\mathbb{R}$ (è continuo e derivabile ovunque), assume valori esclusivamente nella striscia orizzontale $-1 \le y \le 1$, e soddisfa $\sin(-x) = -\sin x$: il suo grafico è quindi <strong>simmetrico rispetto all'origine $O(0,0)$</strong>. In aggiunta, ogni verticale per un punto di massimo o di minimo ($x = \frac{\pi}{2} + k\pi$) è un <em>asse di simmetria</em> della curva, e ogni zero ($x = k\pi$) è un <em>centro di simmetria</em> (punto di flesso con pendenza alternativamente $+1$ e $-1$).</p>

<h3>3. La sinusoide generale: $y = A\sin(\omega x + \varphi) + B$</h3>
<p>Nei quesiti del TOLC-I il seno raramente compare «nudo»: quasi sempre è sottoposto a dilatazioni e traslazioni. È fondamentale leggere il ruolo geometrico di ciascuno dei quattro parametri reali ($A \neq 0$, $\omega \neq 0$):</p>
<ul>
  <li><strong>Ampiezza $|A|$:</strong> dilata verticalmente la curva. Il valore assoluto $|A|$ è la semidifferenza tra massimo e minimo: se $A \lt 0$, oltre alla dilatazione avviene anche una <em>riflessione rispetto all'asse $x$</em>.</li>
  <li><strong>Pulsazione $\omega$ e periodo $T$:</strong> dilata o comprime orizzontalmente l'onda. Poiché l'argomento $\omega x + \varphi$ completa un ciclo quando varia di $2\pi$, il nuovo periodo è $T = \dfrac{2\pi}{|\omega|}$. Più grande è $|\omega|$, più le onde sono <em>fitte</em> (frequenza maggiore).</li>
  <li><strong>Traslazione verticale $B$:</strong> sposta l'intero asse centrale (la <em>linea di equilibrio</em>) da $y = 0$ a $y = B$. Quindi il valore massimo è $B + |A|$ e il minimo è $B - |A|$.</li>
  <li><strong>Fase $\varphi$ e sfasamento orizzontale $x_0$:</strong> raccogliendo $\omega$ dentro la parentesi si ottiene $\omega\!\left(x + \frac{\varphi}{\omega}\right)$. La curva è dunque traslata orizzontalmente di $x_0 = -\dfrac{\varphi}{\omega}$ (verso destra se $x_0 \gt 0$, verso sinistra se $x_0 \lt 0$).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Funzione periodica e periodo minimo</div>
  <p>Una funzione $f: D \to \mathbb{R}$ si dice <strong>periodica</strong> se esiste un numero reale $T \gt 0$ tale che, per ogni $x \in D$, anche $x \pm T \in D$ e:</p>
  $$f(x + T) = f(x).$$
  <p>Il più piccolo $T \gt 0$ che soddisfa tale uguaglianza si chiama <strong>periodo minimo</strong> (o semplicemente <em>periodo</em>). Per $y = \sin x$ il periodo minimo è $T = 2\pi$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Parametri di una funzione sinusoidale</div>
  <p>Per la funzione $y = A\sin(\omega x + \varphi) + B$ (con $A, \omega \neq 0$):</p>
  <ul>
    <li><strong>Ampiezza:</strong> $|A| = \dfrac{y_{\max} - y_{\min}}{2}$.</li>
    <li><strong>Valore medio (asse centrale):</strong> $B = \dfrac{y_{\max} + y_{\min}}{2}$.</li>
    <li><strong>Periodo minimo:</strong> $T = \dfrac{2\pi}{|\omega|}$.</li>
    <li><strong>Sfasamento (traslazione orizzontale):</strong> $x_0 = -\dfrac{\varphi}{\omega}$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Carta d'identità della funzione $y = \sin x$</div>
  <ul>
    <li><strong>Dominio:</strong> $\mathbb{R} = (-\infty, +\infty)$.</li>
    <li><strong>Immagine (codominio):</strong> $[-1, 1]$.</li>
    <li><strong>Periodo minimo:</strong> $T = 2\pi$.</li>
    <li><strong>Simmetria:</strong> dispari ($\sin(-x) = -\sin x$, simmetrica rispetto all'origine $O$).</li>
    <li><strong>Zeri ($\sin x = 0$):</strong> $x = k\pi$, con $k \in \mathbb{Z}$.</li>
    <li><strong>Massimi ($\sin x = 1$):</strong> $x = \dfrac{\pi}{2} + 2k\pi$, con $k \in \mathbb{Z}$.</li>
    <li><strong>Minimi ($\sin x = -1$):</strong> $x = \dfrac{3\pi}{2} + 2k\pi$ (o $-\frac{\pi}{2}+2k\pi$), con $k \in \mathbb{Z}$.</li>
    <li><strong>Monotonia su $[-\frac{\pi}{2}, \frac{3\pi}{2}]$:</strong> strettamente crescente su $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$; strettamente decrescente su $\left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$.</li>
    <li><strong>Segno e concavità su $[0, 2\pi]$:</strong> positiva e <em>concava verso il basso</em> ($\cap$) su $(0, \pi)$; negativa e <em>concava verso l'alto</em> ($\cup$) su $(\pi, 2\pi)$.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Estremi, periodo e zeri di $y = A\sin(\omega x + \varphi) + B$ ($A \neq 0, \omega \neq 0$)</div>
  $$T = \frac{2\pi}{|\omega|}, \qquad y_{\max} = B + |A|, \qquad y_{\min} = B - |A|$$
  <p><strong>Immagine:</strong> $[B - |A|,\; B + |A|]$.<br>
  <em>Attenzione al segno di $\omega$ e $A$:</em> nel periodo compare $|\omega|$ (un periodo è sempre positivo!), nell'ampiezza compare $|A|$ (anche se $A = -3$, l'ampiezza è $3$, non $-3$!).<br>
  <em>Nota sul valore assoluto:</em> la funzione $y = |\sin x|$ ribalta sopra l'asse $x$ le gobbe negative, quindi ha immagine $[0, 1]$ e periodo dimezzato $T = \pi$.</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché il periodo minimo di $\sin(\omega x + \varphi)$ è $\dfrac{2\pi}{|\omega|}$</div>
  <p>Cerchiamo il minimo $T \gt 0$ tale che, per ogni $x \in \mathbb{R}$, valga $\sin(\omega(x + T) + \varphi) = \sin(\omega x + \varphi)$.</p>
  <ol>
    <li>Svolgiamo l'argomento a primo membro: $\omega(x + T) + \varphi = (\omega x + \varphi) + \omega T$.</li>
    <li>Poiché il periodo minimo della funzione seno è $2\pi$, l'uguaglianza vale identicamente per ogni $x$ se e solo se lo spostamento $\omega T$ è un multiplo intero di $2\pi$:
    $$\omega T = 2k\pi \quad (k \in \mathbb{Z}\setminus\{0\}).$$</li>
    <li>Affinché $T \gt 0$ sia il più piccolo possibile, dobbiamo prendere $|\omega T| = 2\pi$, cioè:
    $$T = \frac{2\pi}{|\omega|}.$$</li>
    <li>Notiamo infine che l'aggiunta di $B$ o il fattore $A \neq 0$ e la fase $\varphi$ non alterano la periodicità (al più spostano o scalano verticalmente la curva). $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché $\sin x \lt x$ per ogni $x \gt 0$ (stima utile nel TOLC-I)</div>
  <p>Per un angolo acuto $0 \lt x \lt \frac{\pi}{2}$ sulla circonferenza goniometrica, il segmento verticale di lunghezza $\sin x$ è la proiezione ortogonale del punto $P_x$ sull'asse $x$, quindi è più corto della corda $AP_x$, che a sua volta è più corta dell'arco $\widehat{AP_x}$ di lunghezza $x$ (perché il segmento è il percorso minimo tra due punti). Pertanto:</p>
  $$0 \lt \sin x \lt x \quad \text{per } 0 \lt x \lt \frac{\pi}{2}.$$
  <p>Per $x \ge \frac{\pi}{2}$ si ha $\sin x \le 1 \lt \frac{\pi}{2} \le x$, dunque $\sin x \lt x$ vale per <strong>ogni</strong> $x \gt 0$! (Geometricamente, il grafico di $y = \sin x$ sta sempre sotto la bisettrice $y = x$ per $x \gt 0$ e sopra per $x \lt 0$.) $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Ampiezza, periodo, sfasamento ed estremi</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina ampiezza, periodo, sfasamento orizzontale, valore massimo, valore minimo e immagine di $f(x) = -3\sin\!\left(2x - \dfrac{\pi}{3}\right) + 1$.</p>
    <ol class="step-list">
      <li>Raccogliamo $\omega = 2$ nell'argomento: $f(x) = -3\sin\!\left(2\left(x - \frac{\pi}{6}\right)\right) + 1$.</li>
      <li><strong>Ampiezza:</strong> $|A| = |-3| = 3$. (Il segno meno indica solo il ribaltamento rispetto all'asse centrale.)</li>
      <li><strong>Periodo:</strong> $T = \dfrac{2\pi}{|\omega|} = \dfrac{2\pi}{2} = \pi$.</li>
      <li><strong>Sfasamento:</strong> $x_0 = +\dfrac{\pi}{6}$ (traslazione di $\frac{\pi}{6}$ verso <em>destra</em>).</li>
      <li><strong>Massimo e minimo:</strong> $B = 1$, quindi $y_{\max} = 1 + 3 = 4$ e $y_{\min} = 1 - 3 = -2$. L'immagine è $[-2, 4]$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Conteggio degli zeri di $\sin(2x)$ in un intervallo</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quante soluzioni ha l'equazione $\sin(3x) = \dfrac{1}{2}$ nell'intervallo $[0, 2\pi]$?</p>
    <ol class="step-list">
      <li>Poiché $\omega = 3$, il periodo di $y = \sin(3x)$ è $T = \dfrac{2\pi}{3}$.</li>
      <li>Nell'intervallo $[0, 2\pi]$ di lunghezza $2\pi$ stanno esattamente $\dfrac{2\pi}{2\pi/3} = 3$ periodi completi.</li>
      <li>In ciascun periodo completo, la retta orizzontale $y = \frac{1}{2}$ (che è strettamente compresa tra $-1$ e $1$) interseca una sinusoide in esattamente <strong>2 punti</strong>.</li>
      <li>Controllo degli estremi: per $x = 0$ e $x = 2\pi$ si ha $\sin(0) = \sin(6\pi) = 0 \neq \frac{1}{2}$, quindi nessuna intersezione coincide con gli estremi.</li>
      <li><strong>Conclusione:</strong> ci sono esattamente $3 \times 2 = 6$ soluzioni in $[0, 2\pi]$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Ricostruire la formula dal grafico (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una funzione sinusoidale $f(x) = A\sin(\omega x) + B$ (con $A \gt 0, \omega \gt 0$) oscilla tra il minimo $-1$ e il massimo $5$, passa per $(0, 2)$ crescendo, e raggiunge il primo massimo positivo in $x = \frac{\pi}{4}$. Determina $A, \omega, B$.</p>
    <ol class="step-list">
      <li><strong>Valore medio $B$:</strong> $B = \dfrac{y_{\max} + y_{\min}}{2} = \dfrac{5 + (-1)}{2} = 2$. (Coerente con $f(0) = B = 2$.)</li>
      <li><strong>Ampiezza $A$:</strong> $A = \dfrac{y_{\max} - y_{\min}}{2} = \dfrac{5 - (-1)}{2} = 3$.</li>
      <li><strong>Periodo e $\omega$:</strong> in una sinusoide standard che parte crescente dall'equilibrio in $x = 0$, il primo massimo si raggiunge dopo $\frac{1}{4}$ di periodo. Dunque $\dfrac{T}{4} = \dfrac{\pi}{4} \implies T = \pi$.</li>
      <li>Da $T = \dfrac{2\pi}{\omega} = \pi$ ricaviamo $\omega = 2$.</li>
      <li><strong>Equazione finale:</strong> $f(x) = 3\sin(2x) + 2$. (Verifica: $f(0) = 2$, $f(\frac{\pi}{4}) = 3\sin\frac{\pi}{2} + 2 = 5$.)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 290" width="700" height="290" role="img" aria-label="Grafico di y = sin x confrontato con y = 2 sin(2x) su [-2π, 2π]">
    <!-- Subtle grid -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="70" y1="45" x2="630" y2="45"></line>
      <line x1="70" y1="95" x2="630" y2="95"></line>
      <line x1="70" y1="195" x2="630" y2="195"></line>
      <line x1="70" y1="245" x2="630" y2="245"></line>
      <line x1="70" y1="30" x2="70" y2="260"></line>
      <line x1="140" y1="30" x2="140" y2="260"></line>
      <line x1="210" y1="30" x2="210" y2="260"></line>
      <line x1="280" y1="30" x2="280" y2="260"></line>
      <line x1="420" y1="30" x2="420" y2="260"></line>
      <line x1="490" y1="30" x2="490" y2="260"></line>
      <line x1="560" y1="30" x2="560" y2="260"></line>
      <line x1="630" y1="30" x2="630" y2="260"></line>
    </g>

    <!-- Axes -->
    <line x1="48" y1="145" x2="660" y2="145" stroke="#8b949e" stroke-width="1.6"></line>
    <polygon points="665,145 656,140 656,150" fill="#8b949e"></polygon>
    <text x="672" y="149" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">x</text>
    <line x1="350" y1="268" x2="350" y2="24" stroke="#8b949e" stroke-width="1.6"></line>
    <polygon points="350,20 345,29 355,29" fill="#8b949e"></polygon>
    <text x="360" y="30" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">y</text>

    <!-- Transformed curve: y = 2 sin(2x) -->
    <polyline fill="none" stroke="#d2a8ff" stroke-width="2" stroke-dasharray="6,4" opacity="0.9"
      points="70.0,145.0 81.7,95.0 93.3,58.4 105.0,45.0 116.7,58.4 128.3,95.0 140.0,145.0 151.7,195.0 163.3,231.6 175.0,245.0 186.7,231.6 198.3,195.0 210.0,145.0 221.7,95.0 233.3,58.4 245.0,45.0 256.7,58.4 268.3,95.0 280.0,145.0 291.7,195.0 303.3,231.6 315.0,245.0 326.7,231.6 338.3,195.0 350.0,145.0 361.7,95.0 373.3,58.4 385.0,45.0 396.7,58.4 408.3,95.0 420.0,145.0 431.7,195.0 443.3,231.6 455.0,245.0 466.7,231.6 478.3,195.0 490.0,145.0 501.7,95.0 513.3,58.4 525.0,45.0 536.7,58.4 548.3,95.0 560.0,145.0 571.7,195.0 583.3,231.6 595.0,245.0 606.7,231.6 618.3,195.0 630.0,145.0"></polyline>

    <!-- Main curve: y = sin(x) -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="3"
      points="70.0,145.0 81.7,132.1 93.3,120.0 105.0,109.6 116.7,101.7 128.3,96.7 140.0,95.0 151.7,96.7 163.3,101.7 175.0,109.6 186.7,120.0 198.3,132.1 210.0,145.0 221.7,157.9 233.3,170.0 245.0,180.4 256.7,188.3 268.3,193.3 280.0,195.0 291.7,193.3 303.3,188.3 315.0,180.4 326.7,170.0 338.3,157.9 350.0,145.0 361.7,132.1 373.3,120.0 385.0,109.6 396.7,101.7 408.3,96.7 420.0,95.0 431.7,96.7 443.3,101.7 455.0,109.6 466.7,120.0 478.3,132.1 490.0,145.0 501.7,157.9 513.3,170.0 525.0,180.4 536.7,188.3 548.3,193.3 560.0,195.0 571.7,193.3 583.3,188.3 595.0,180.4 606.7,170.0 618.3,157.9 630.0,145.0"></polyline>

    <!-- Key points on y = sin x -->
    <circle cx="70" cy="145" r="3.5" fill="#3fb950"></circle>
    <circle cx="210" cy="145" r="3.5" fill="#3fb950"></circle>
    <circle cx="350" cy="145" r="4" fill="#3fb950"></circle>
    <circle cx="490" cy="145" r="3.5" fill="#3fb950"></circle>
    <circle cx="630" cy="145" r="3.5" fill="#3fb950"></circle>
    <circle cx="420" cy="95" r="4" fill="#e3b341"></circle>
    <circle cx="560" cy="195" r="4" fill="#f78166"></circle>

    <!-- Period bracket for y = sin x -->
    <line x1="350" y1="262" x2="630" y2="262" stroke="#58a6ff" stroke-width="1.8"></line>
    <line x1="350" y1="257" x2="350" y2="267" stroke="#58a6ff" stroke-width="1.8"></line>
    <line x1="630" y1="257" x2="630" y2="267" stroke="#58a6ff" stroke-width="1.8"></line>
    <text x="490" y="278" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Periodo T = 2π (sin x)</text>

    <!-- Y labels -->
    <g font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9" text-anchor="end">
      <text x="342" y="49">2</text>
      <text x="342" y="99">1</text>
      <text x="342" y="199">−1</text>
      <text x="342" y="249">−2</text>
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
    <line x1="66" y1="22" x2="94" y2="22" stroke="#58a6ff" stroke-width="3"></line>
    <text x="100" y="26" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff">y = sin x (A = 1, T = 2π)</text>
    <line x1="400" y1="22" x2="428" y2="22" stroke="#d2a8ff" stroke-width="2" stroke-dasharray="6,4"></line>
    <text x="434" y="26" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff">y = 2 sin(2x) (A = 2, T = π)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Sinusoide fondamentale $y = \sin x$ (linea continua blu) a confronto con $y = 2\sin(2x)$ (linea tratteggiata viola, ampiezza raddoppiata e periodo dimezzato).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che $\sin(2x)$ abbia periodo $4\pi$ anziché $\pi$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> moltiplicare il periodo per $\omega$ ($T = 2\pi \cdot 2 = 4\pi$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> moltiplicare la variabile $x$ per $2$ fa scorrere l'angolo <em>due volte più velocemente</em>, quindi un giro completo si compie nella <em>metà</em> dello spazio.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il periodo si <strong>divide</strong> sempre per $|\omega|$: $T = \dfrac{2\pi}{|\omega|}$. Per $\sin(2x)$, $T = \pi$; per $\sin(x/2)$, $T = 4\pi$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Leggere lo sfasamento come $-\varphi$ dimenticando di dividere per $\omega$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che $y = \sin\!\left(2x - \frac{\pi}{3}\right)$ è traslata verso destra di $\frac{\pi}{3}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la traslazione orizzontale $x_0$ si legge sostituendo $x - x_0$ alla $x$, non all'espressione $2x$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> raccogli sempre $\omega$: $2x - \frac{\pi}{3} = 2\!\left(x - \frac{\pi}{6}\right)$. La traslazione effettiva è $+\frac{\pi}{6}$ verso destra (dove si annulla l'argomento!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere un'ampiezza negativa quando $A \lt 0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che $y = -4\sin x$ ha ampiezza $-4$ e massimo $-4$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'ampiezza misura la semi-escursione verticale ed è per definizione non negativa ($|A|$); il segno meno scambia semplicemente massimi e minimi.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> l'ampiezza è $|-4| = 4$, il massimo è $+4$ (raggiunto in $x = \frac{3\pi}{2}$) e il minimo è $-4$ (raggiunto in $x = \frac{\pi}{2}$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il periodo di $\sin^2 x$ o $|\sin x|$ con quello di $\sin x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> attribuire periodo $2\pi$ a $y = |\sin x|$ o a $y = \sin^2 x$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> sia il valore assoluto sia il quadrato trasformano la gobba negativa su $(\pi, 2\pi)$ in una gobba positiva identica a quella su $(0, \pi)$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre $f(x + \pi)$: $|\sin(x+\pi)| = |-\sin x| = |\sin x|$ e $\sin^2(x+\pi) = (-\sin x)^2 = \sin^2 x$. Entrambe hanno periodo minimo $T = \pi$!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$y = \sin x$ ha dominio $\mathbb{R}$, immagine $[-1, 1]$, periodo minimo $T = 2\pi$ ed è una funzione <strong>dispari</strong> ($\sin(-x) = -\sin x$, simmetrica rispetto all'origine).</li>
    <li>Zeri in $x = k\pi$; massimi ($+1$) in $x = \frac{\pi}{2} + 2k\pi$; minimi ($-1$) in $x = \frac{3\pi}{2} + 2k\pi$.</li>
    <li>Per $y = A\sin(\omega x + \varphi) + B$: ampiezza $|A|$, periodo $T = \dfrac{2\pi}{|\omega|}$, valore medio $B$, sfasamento $x_0 = -\dfrac{\varphi}{\omega}$.</li>
    <li>L'immagine della sinusoide trasformata è sempre $[B - |A|,\; B + |A|]$.</li>
    <li>Attenzione alle varianti: $|\sin x|$ e $\sin^2 x$ hanno entrambe periodo minimo dimezzato $T = \pi$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Determina ampiezza, periodo minimo, valore massimo e valore minimo di ciascuna funzione:</p><ol><li>$f(x) = 4\sin(3x)$</li><li>$g(x) = -\dfrac{1}{2}\sin\!\left(\dfrac{x}{2}\right) + 3$</li></ol>`,
      answer: String.raw`1) $A=4$, $T=\frac{2\pi}{3}$, $\max=4$, $\min=-4$; 2) ampiezza $\frac{1}{2}$, $T=4\pi$, $\max=\frac{7}{2}$, $\min=\frac{5}{2}$.`,
      solution: String.raw`
<ol>
  <li>Per $f(x) = 4\sin(3x)$: ampiezza $|4|=4$; periodo $T = \frac{2\pi}{3}$; $B=0$, quindi $\max = 4$ e $\min = -4$.</li>
  <li>Per $g(x) = -\frac{1}{2}\sin(\frac{x}{2}) + 3$: ampiezza $|-\frac{1}{2}| = \frac{1}{2}$; $\omega = \frac{1}{2}$, quindi $T = \frac{2\pi}{1/2} = 4\pi$; $B = 3$, quindi $\max = 3 + \frac{1}{2} = \frac{7}{2}$ e $\min = 3 - \frac{1}{2} = \frac{5}{2}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Trova tutti gli zeri (cioè i punti d'intersezione con l'asse $x$) della funzione $y = \sin\!\left(x - \dfrac{\pi}{4}\right)$ appartenenti all'intervallo $[0, 2\pi]$.</p>`,
      answer: String.raw`$x = \dfrac{\pi}{4}$ e $x = \dfrac{5\pi}{4}$.`,
      solution: String.raw`
<p>Imponiamo $y = 0 \iff \sin\!\left(x - \frac{\pi}{4}\right) = 0 \iff x - \frac{\pi}{4} = k\pi$ ($k \in \mathbb{Z}$), da cui:</p>
$$x = \frac{\pi}{4} + k\pi.$$
<p>Testiamo i valori interi di $k$ per stare in $[0, 2\pi]$:</p>
<ul>
  <li>$k = -1$: $x = -\frac{3\pi}{4} \lt 0$ (escluso).</li>
  <li>$k = 0$: $x = \frac{\pi}{4} \in [0, 2\pi]$ (accettato).</li>
  <li>$k = 1$: $x = \frac{5\pi}{4} \in [0, 2\pi]$ (accettato).</li>
  <li>$k = 2$: $x = \frac{9\pi}{4} \gt 2\pi$ (escluso).</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina il periodo minimo e lo sfasamento orizzontale della funzione $h(x) = 2\sin\!\left(\pi x + \dfrac{\pi}{2}\right) - 1$, poi calcola $h(0)$, $h\!\left(\dfrac{1}{2}\right)$ e $h(1)$.</p>`,
      answer: String.raw`$T = 2$, sfasamento $-\frac{1}{2}$ (sinistra); $h(0) = 1$, $h(\frac{1}{2}) = -1$, $h(1) = -3$.`,
      solution: String.raw`
<ol>
  <li>Raccogliamo $\omega = \pi$: $\pi x + \frac{\pi}{2} = \pi\!\left(x + \frac{1}{2}\right)$.</li>
  <li><strong>Periodo minimo:</strong> $T = \dfrac{2\pi}{\pi} = 2$ (numero razionale intero!).</li>
  <li><strong>Sfasamento:</strong> $x_0 = -\dfrac{1}{2}$, cioè traslazione di $\frac{1}{2}$ verso sinistra.</li>
  <li>Valutazioni dirette:
    <ul>
      <li>$h(0) = 2\sin\frac{\pi}{2} - 1 = 2(1) - 1 = 1$.</li>
      <li>$h\!\left(\frac{1}{2}\right) = 2\sin\pi - 1 = 2(0) - 1 = -1$.</li>
      <li>$h(1) = 2\sin\frac{3\pi}{2} - 1 = 2(-1) - 1 = -3$.</li>
    </ul>
  </li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Quante soluzioni reali possiede l'equazione $\sin x = \dfrac{x}{4}$? (Suggerimento: ragiona graficamente confrontando $y = \sin x$ e la retta $y = \frac{x}{4}$.) </p>`,
      answer: String.raw`$3$ soluzioni reali.`,
      solution: String.raw`
<ol>
  <li>Entrambe le funzioni $y = \sin x$ e $y = \frac{x}{4}$ sono dispari: passano per $O(0, 0)$ (prima soluzione: $x = 0$) e hanno intersezioni simmetriche rispetto all'origine (quante per $x \gt 0$, altrettante per $x \lt 0$).</li>
  <li>Cerchiamo le intersezioni per $x \gt 0$. Poiché $\sin x \le 1$, eventuali soluzioni devono soddisfare $\frac{x}{4} \le 1 \implies x \le 4$.</li>
  <li>Confrontiamo le due curve su $(0, 4]$:
    <ul>
      <li>All'origine la pendenza di $\sin x$ è $1$, mentre la pendenza di $\frac{x}{4}$ è $\frac{1}{4} \lt 1$: quindi subito dopo $0$, $\sin x$ sta <em>sopra</em> la retta.</li>
      <li>In $x = \frac{\pi}{2} \approx 1{,}57$: $\sin\frac{\pi}{2} = 1 \gt \frac{1{,}57}{4} \approx 0{,}39$ (la sinusoide è ancora sopra).</li>
      <li>In $x = \pi \approx 3{,}14$: $\sin\pi = 0 \lt \frac{\pi}{4} \approx 0{,}79$ (ora la retta è sopra!).</li>
      <li>Per continuità esiste un'intersezione in $(\frac{\pi}{2}, \pi)$ (e poiché $\sin x$ è strettamente decrescente lì mentre $\frac{x}{4}$ è strettamente crescente, l'intersezione è <strong>unica</strong>).</li>
      <li>Su $[\pi, 4] \subset [\pi, 2\pi]$ si ha $\sin x \le 0 \lt \frac{x}{4}$, quindi nessuna altra soluzione.</li>
    </ul>
  </li>
  <li>Totale: $1$ soluzione in $x = 0$, $1$ per $x \gt 0$ e $1$ simmetrica per $x \lt 0$, ossia esattamente <strong>$3$ soluzioni</strong>.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il <strong>periodo minimo</strong> e il <strong>valore massimo</strong> della funzione $f(x) = 2 - 5\sin\!\left(\dfrac{x}{3} + 1\right)$?</p>`,
      options: [
        { label: "A", text: String.raw`$T = 6\pi$, $\max = 7$` },
        { label: "B", text: String.raw`$T = 6\pi$, $\max = -3$` },
        { label: "C", text: String.raw`$T = \dfrac{2\pi}{3}$, $\max = 7$` },
        { label: "D", text: String.raw`$T = 6\pi$, $\max = 5$` },
        { label: "E", text: String.raw`$T = \dfrac{2\pi}{3}$, $\max = 2$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Riscriviamo la funzione in ordine standard: $f(x) = -5\sin\!\left(\frac{1}{3}x + 1\right) + 2$, quindi $A = -5$, $\omega = \frac{1}{3}$, $B = 2$.</p>
<ul>
  <li><strong>Periodo minimo:</strong> $T = \dfrac{2\pi}{|\omega|} = \dfrac{2\pi}{1/3} = 6\pi$.</li>
  <li><strong>Valore massimo:</strong> quando $\sin\!\left(\frac{x}{3}+1\right) = -1$ (il minimo del seno, moltiplicato per $-5$ diventa $+5$!), si ha $y_{\max} = B + |A| = 2 + 5 = 7$.</li>
</ul>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($-3$):</strong> è il valore <em>minimo</em> ($2 - 5 = -3$), ottenuto scambiando il ruolo del segno meno davanti a $5$.</li>
    <li><strong>C ed E ($T = \frac{2\pi}{3}$):</strong> moltiplicano $2\pi$ per $\omega = \frac{1}{3}$ invece di dividere!</li>
    <li><strong>D ($\max = 5$):</strong> dimentica la traslazione verticale $B = +2$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Tra le seguenti funzioni, quale ha periodo minimo $T = \pi$ e immagine $[0, 4]$?</p>`,
      options: [
        { label: "A", text: String.raw`$y = 2\sin(2x) + 2$` },
        { label: "B", text: String.raw`$y = 4\sin(2x)$` },
        { label: "C", text: String.raw`$y = 2\sin(x) + 2$` },
        { label: "D", text: String.raw`$y = 4|\sin(2x)|$` },
        { label: "E", text: String.raw`$y = 4\sin^2\!\left(\dfrac{x}{2}\right)$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Controlliamo entrambe le condizioni ($T = \pi$ e immagine $[0, 4]$) su <strong>A</strong>: $y = 2\sin(2x) + 2$ ha $\omega = 2 \implies T = \frac{2\pi}{2} = \pi$; $A = 2$ e $B = 2 \implies$ immagine $[B-|A|, B+|A|] = [2-2, 2+2] = [0, 4]$. Entrambe verificate!</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> ha $T = \pi$, ma immagine $[-4, 4]$.</li>
    <li><strong>C:</strong> ha immagine $[0, 4]$, ma periodo $T = 2\pi$.</li>
    <li><strong>D:</strong> ha immagine $[0, 4]$, ma il valore assoluto dimezza già il periodo di $\sin(2x)$ ($\pi$), portandolo a $T = \frac{\pi}{2}$.</li>
    <li><strong>E:</strong> $\sin^2(\frac{x}{2}) = \frac{1-\cos x}{2}$ ha immagine $[0, 4]$ ma periodo $T = 2\pi$ (non $\pi$!).</li>
  </ul>
</div>
`
    }
  ]
};
