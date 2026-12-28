window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-02"] = {
  id: "m3-02",
  sections: {
    intro: String.raw`
<p>Quando nelle formule di addizione poniamo $\beta = \alpha$, otteniamo le <strong>formule di duplicazione</strong>: uno degli strumenti più utilizzati dell'intero TOLC-I. Permettono di passare da un angolo doppio ($2\alpha$) all'angolo semplice ($\alpha$), ma soprattutto — lette in senso inverso — consentono di semplificare prodotti come $\sin x\cos x = \frac{1}{2}\sin(2x)$, risolvere equazioni miste come $\cos(2x) + \sin x = 0$ e trovare massimi e minimi in pochi secondi.</p>
<p>In questa lezione padroneggiamo $\sin(2\alpha)$, tutte e <strong>tre le forme equivalenti</strong> di $\cos(2\alpha)$, la formula per $\tan(2\alpha)$ con le sue condizioni di esistenza, le fondamentali <strong>formule di riduzione del grado</strong> (ponte verso la bisezione e il calcolo integrale) e un cenno alle formule parametriche in $t = \tan(\alpha/2)$.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Applicare le formule di duplicazione di seno, coseno (scegliendo la forma più conveniente tra le tre) e tangente (rispettandone le CE).</li>
  <li>Riconoscere e comprimere espressioni come $2\sin x\cos x$, $\cos^2 x - \sin^2 x$, $1 - 2\sin^2 x$ e $2\cos^2 x - 1$.</li>
  <li>Utilizzare le formule di riduzione del grado $\sin^2\alpha = \frac{1-\cos 2\alpha}{2}$ e $\cos^2\alpha = \frac{1+\cos 2\alpha}{2}$ per abbassare potenze pari e trovare estremi/periodi.</li>
  <li>Conoscere il cenno alle formule parametriche razionali in $t = \tan\frac{\alpha}{2}$ e il loro punto escluso ($\alpha \neq \pi + 2k\pi$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Formule di addizione e sottrazione (<a href="#lesson/m3-01">Lezione 3.1</a>) e prima relazione fondamentale $\sin^2\alpha + \cos^2\alpha = 1$ (<a href="#lesson/m1-03">Lezione 1.3</a>).</p>
`,
    theory: String.raw`
<h3>1. Duplicazione del seno e del coseno: perché non basta raddoppiare</h3>
<p>Proprio come non vale $\sin(\alpha+\beta) = \sin\alpha+\sin\beta$, non vale neppure $\sin(2\alpha) = 2\sin\alpha$! Sostituendo $\beta = \alpha$ nella formula di addizione si ottiene:</p>
$$\sin(2\alpha) = 2\sin\alpha\cos\alpha.$$
<p>Una lettura inversa utilissima è $\sin\alpha\cos\alpha = \dfrac{1}{2}\sin(2\alpha)$: essa dimostra subito che il prodotto $\sin x\cos x$ ha periodo minimo $\pi$ (non $2\pi$) e oscilla tra $-\dfrac{1}{2}$ e $+\dfrac{1}{2}$ (il massimo si raggiunge in $x = \frac{\pi}{4} + k\pi$).</p>

<p>Per il coseno, ponendo $\beta = \alpha$ in $\cos(\alpha+\beta)$ si ottiene la prima forma:</p>
$$\cos(2\alpha) = \cos^2\alpha - \sin^2\alpha.$$
<p>Sfruttando la prima relazione fondamentale ($\sin^2\alpha = 1 - \cos^2\alpha$ oppure $\cos^2\alpha = 1 - \sin^2\alpha$), ricaviamo le due forme «pure»:</p>
$$\cos(2\alpha) = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha.$$
<p>Saper scegliere al volo la forma giusta ti fa risparmiare minuti preziosi: in un'equazione che contiene anche $\sin x$ conviene sostituire $\cos(2x) = 1 - 2\sin^2 x$ (ottenendo subito un'equazione di 2° grado nel solo $\sin x$); se compare $\cos x$, conviene $\cos(2x) = 2\cos^2 x - 1$!</p>

<h3>2. Riduzione del grado (abbassamento di potenza)</h3>
<p>Invertendo le due forme pure di $\cos(2\alpha)$ si ricavano immediatamente le <strong>formule di riduzione del grado</strong>:</p>
$$\sin^2\alpha = \frac{1 - \cos(2\alpha)}{2}, \qquad \cos^2\alpha = \frac{1 + \cos(2\alpha)}{2}.$$
<p>Queste identità hanno due applicazioni enormi: trasformano una potenza di grado $2$ in un'espressione di grado $1$ (con angolo doppio) — rendendo banale trovare periodo minimo e immagine di $\sin^2 x$ e $\cos^2 x$ — e costituiscono il punto di partenza diretto per ricavare le <em>formule di bisezione</em> nella prossima lezione.</p>

<h3>3. Duplicazione della tangente e cenno alle parametriche</h3>
<p>Ponendo $\beta = \alpha$ in $\tan(\alpha+\beta)$ si ottiene $\tan(2\alpha) = \dfrac{2\tan\alpha}{1 - \tan^2\alpha}$. Qui le condizioni di esistenza sono più restrittive del solito: devono esistere sia $\tan\alpha$ ($\alpha \neq \frac{\pi}{2}+k\pi$) sia $\tan(2\alpha)$ ($2\alpha \neq \frac{\pi}{2}+k\pi$, cioè $\alpha \neq \frac{\pi}{4} + k\frac{\pi}{2}$).</p>
<p>Le stesse formule di duplicazione, applicate a $\alpha = 2\cdot\frac{\alpha}{2}$ e poi scritte in funzione del parametro $t = \tan\frac{\alpha}{2}$, producono le <strong>formule parametriche</strong>, capaci di esprimere $\sin\alpha$, $\cos\alpha$ e $\tan\alpha$ come frazioni algebriche razionali in $t$ (senza radici quadrate!).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Formule di duplicazione</div>
  <p>Le <strong>formule di duplicazione</strong> esprimono le funzioni goniometriche dell'angolo doppio $2\alpha$ in funzione delle funzioni goniometriche dell'angolo semplice $\alpha$ (e si estendono immediatamente a qualunque coppia $4\alpha$ vs $2\alpha$, $\alpha$ vs $\frac{\alpha}{2}$, ecc.).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Formule di riduzione del grado</div>
  <p>Identità equivalenti alle forme pure di $\cos(2\alpha)$ che riscrivono $\sin^2\alpha$ e $\cos^2\alpha$ in funzione lineare di $\cos(2\alpha)$, abbassando il grado da $2$ a $1$ al prezzo del raddoppio dell'argomento.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule di duplicazione</div>
  $$\sin(2\alpha) = 2\sin\alpha\cos\alpha \qquad (\forall \alpha \in \mathbb{R})$$
  $$\cos(2\alpha) = \cos^2\alpha - \sin^2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha \qquad (\forall \alpha \in \mathbb{R})$$
  $$\tan(2\alpha) = \frac{2\tan\alpha}{1 - \tan^2\alpha} \qquad \left(\alpha \neq \frac{\pi}{2}+k\pi \;\land\; \alpha \neq \frac{\pi}{4}+k\frac{\pi}{2},\; k\in\mathbb{Z}\right)$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Formule di riduzione del grado (valide $\forall \alpha \in \mathbb{R}$)</div>
  $$\sin^2\alpha = \frac{1 - \cos(2\alpha)}{2}, \qquad \cos^2\alpha = \frac{1 + \cos(2\alpha)}{2}$$
  <p><em>Estremo rapido per il prodotto:</em> $\sin\alpha\cos\alpha = \dfrac{1}{2}\sin(2\alpha) \implies -\dfrac{1}{2} \le \sin\alpha\cos\alpha \le +\dfrac{1}{2}$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Cenno: formule parametriche razionali (con $t = \tan\dfrac{\alpha}{2}$)</div>
  $$\sin\alpha = \frac{2t}{1 + t^2}, \qquad \cos\alpha = \frac{1 - t^2}{1 + t^2}, \qquad \tan\alpha = \frac{2t}{1 - t^2}$$
  <p><strong>Condizione di esistenza fondamentale:</strong> richiedono $\alpha \neq \pi + 2k\pi$ ($k \in \mathbb{Z}$), perché in $\alpha = \pi$ si ha $\tan\frac{\pi}{2}$ non definita! Per $\tan\alpha$ occorre inoltre $\alpha \neq \frac{\pi}{2}+k\pi$ (cioè $t \neq \pm 1$).</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Derivazione di $\sin(2\alpha)$, $\cos(2\alpha)$ e $\tan(2\alpha)$</div>
  <p>Poniamo $\beta = \alpha$ nelle formule di addizione della <a href="#lesson/m3-01">Lezione 3.1</a>:</p>
  <ol>
    <li>$\sin(2\alpha) = \sin(\alpha+\alpha) = \sin\alpha\cos\alpha + \cos\alpha\sin\alpha = 2\sin\alpha\cos\alpha$.</li>
    <li>$\cos(2\alpha) = \cos(\alpha+\alpha) = \cos\alpha\cos\alpha - \sin\alpha\sin\alpha = \cos^2\alpha - \sin^2\alpha$.
      <ul>
        <li>Sostituendo $\sin^2\alpha = 1 - \cos^2\alpha$: $\cos^2\alpha - (1 - \cos^2\alpha) = 2\cos^2\alpha - 1$.</li>
        <li>Sostituendo $\cos^2\alpha = 1 - \sin^2\alpha$: $(1 - \sin^2\alpha) - \sin^2\alpha = 1 - 2\sin^2\alpha$.</li>
      </ul>
    </li>
    <li>$\tan(2\alpha) = \tan(\alpha+\alpha) = \dfrac{\tan\alpha + \tan\alpha}{1 - \tan\alpha\tan\alpha} = \dfrac{2\tan\alpha}{1 - \tan^2\alpha}$ (per $\alpha \neq \frac{\pi}{2}+k\pi$ e $2\alpha \neq \frac{\pi}{2}+k\pi$, cioè $1 - \tan^2\alpha \neq 0$). $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Le formule parametriche ($\alpha \neq \pi + 2k\pi$)</div>
  <p>Scriviamo $\alpha = 2\theta$ con $\theta = \frac{\alpha}{2}$ (e $\cos\theta \neq 0$, cioè $\alpha \neq \pi + 2k\pi$) e dividiamo per $1 = \cos^2\theta + \sin^2\theta$:</p>
  $$\sin(2\theta) = \frac{2\sin\theta\cos\theta}{\cos^2\theta + \sin^2\theta} = \frac{\frac{2\sin\theta\cos\theta}{\cos^2\theta}}{\frac{\cos^2\theta}{\cos^2\theta} + \frac{\sin^2\theta}{\cos^2\theta}} = \frac{2\tan\theta}{1 + \tan^2\theta} = \frac{2t}{1 + t^2},$$
  $$\cos(2\theta) = \frac{\cos^2\theta - \sin^2\theta}{\cos^2\theta + \sin^2\theta} = \frac{1 - \tan^2\theta}{1 + \tan^2\theta} = \frac{1 - t^2}{1 + t^2}. \quad \square$$
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Calcolo di $\sin(2\alpha)$, $\cos(2\alpha)$ e $\tan(2\alpha)$ da un dato</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Sapendo che $\sin\alpha = -\dfrac{3}{5}$ e $\pi \lt \alpha \lt \dfrac{3\pi}{2}$, calcola $\sin(2\alpha)$, $\cos(2\alpha)$ e $\tan(2\alpha)$ e stabilisci in quale quadrante cade $2\alpha$.</p>
    <ol class="step-list">
      <li>Nel III quadrante $\cos\alpha \lt 0$: $\cos\alpha = -\sqrt{1 - \frac{9}{25}} = -\dfrac{4}{5}$.</li>
      <li>$\sin(2\alpha) = 2\sin\alpha\cos\alpha = 2\left(-\frac{3}{5}\right)\left(-\frac{4}{5}\right) = +\dfrac{24}{25}$.</li>
      <li>$\cos(2\alpha) = 1 - 2\sin^2\alpha = 1 - 2\cdot\frac{9}{25} = 1 - \frac{18}{25} = +\dfrac{7}{25}$.</li>
      <li>$\tan(2\alpha) = \dfrac{\sin(2\alpha)}{\cos(2\alpha)} = \dfrac{24}{7}$. (Verifica: $\tan\alpha = \frac{3}{4} \implies \frac{2(3/4)}{1 - 9/16} = \frac{3/2}{7/16} = \frac{24}{7}$ ✓.)</li>
      <li>Poiché sia $\sin(2\alpha) \gt 0$ sia $\cos(2\alpha) \gt 0$, l'angolo $2\alpha$ (ridotto in $[0, 2\pi)$) si trova nel <strong>I quadrante</strong>! (Infatti $2\pi \lt 2\alpha \lt 3\pi$ e qui $2\alpha - 2\pi \in (0, \frac{\pi}{2})$.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Semplificare e trovare massimo/minimo e periodo</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Riduci a un'unica funzione sinusoidale $f(x) = 4\sin x\cos x + 2\cos^2 x - 1$, poi determinane immagine e periodo minimo.</p>
    <ol class="step-list">
      <li>Riconosciamo subito le formule di duplicazione: $4\sin x\cos x = 2(2\sin x\cos x) = 2\sin(2x)$, e $2\cos^2 x - 1 = \cos(2x)$.</li>
      <li>Quindi $f(x) = 2\sin(2x) + \cos(2x)$.</li>
      <li>Applichiamo l'angolo aggiunto (<a href="#lesson/m3-01">Lezione 3.1</a>) con $a = 2, b = 1$: $R = \sqrt{2^2 + 1^2} = \sqrt{5}$.</li>
      <li>Pertanto $f(x) = \sqrt{5}\sin(2x + \varphi)$: l'<strong>immagine</strong> è $[-\sqrt{5},\; +\sqrt{5}]$ e il <strong>periodo minimo</strong> è $T = \dfrac{2\pi}{2} = \pi$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Verifica di identità e calcolo di $\cos^4 x - \sin^4 x$ (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Semplifica $E = \cos^4\dfrac{\pi}{8} - \sin^4\dfrac{\pi}{8}$ senza usare la bisezione.</p>
    <ol class="step-list">
      <li>Riconosciamo la differenza di quadrati $a^4 - b^4 = (a^2 - b^2)(a^2 + b^2)$:
      $$\cos^4 x - \sin^4 x = (\cos^2 x - \sin^2 x)(\cos^2 x + \sin^2 x).$$</li>
      <li>Il secondo fattore vale $1$ (prima relazione fondamentale), il primo fattore è $\cos(2x)$ (duplicazione!):
      $$\cos^4 x - \sin^4 x = \cos(2x)!$$</li>
      <li>Sostituiamo $x = \dfrac{\pi}{8}$:
      $$E = \cos\!\left(2 \cdot \frac{\pi}{8}\right) = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 265" width="700" height="265" role="img" aria-label="Confronto tra y = sin x, y = sin(2x) = 2 sin x cos x e y = cos(2x) su [0, 2π]">
    <!-- Grid -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="75" y1="72" x2="635" y2="72"></line>
      <line x1="75" y1="208" x2="635" y2="208"></line>
      <line x1="215" y1="45" x2="215" y2="232"></line>
      <line x1="355" y1="45" x2="355" y2="232"></line>
      <line x1="495" y1="45" x2="495" y2="232"></line>
      <line x1="635" y1="45" x2="635" y2="232"></line>
    </g>

    <!-- Axes -->
    <line x1="52" y1="140" x2="660" y2="140" stroke="#8b949e" stroke-width="1.6"></line>
    <polygon points="665,140 656,135 656,145" fill="#8b949e"></polygon>
    <text x="672" y="144" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">x</text>
    <line x1="75" y1="238" x2="75" y2="42" stroke="#8b949e" stroke-width="1.6"></line>
    <polygon points="75,38 70,47 80,47" fill="#8b949e"></polygon>
    <text x="84" y="48" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">y</text>

    <!-- y = sin(x) reference -->
    <polyline fill="none" stroke="#8b949e" stroke-width="1.8" stroke-dasharray="5,5"
      points="75.0,140.0 86.7,131.1 98.3,122.4 110.0,114.0 121.7,106.0 133.3,98.6 145.0,91.9 156.7,86.1 168.3,81.1 180.0,77.2 191.7,74.3 203.3,72.6 215.0,72.0 226.7,72.6 238.3,74.3 250.0,77.2 261.7,81.1 273.3,86.1 285.0,91.9 296.7,98.6 308.3,106.0 320.0,114.0 331.7,122.4 343.3,131.1 355.0,140.0 366.7,148.9 378.3,157.6 390.0,166.0 401.7,174.0 413.3,181.4 425.0,188.1 436.7,193.9 448.3,198.9 460.0,202.8 471.7,205.7 483.3,207.4 495.0,208.0 506.7,207.4 518.3,205.7 530.0,202.8 541.7,198.9 553.3,193.9 565.0,188.1 576.7,181.4 588.3,174.0 600.0,166.0 611.7,157.6 623.3,148.9 635.0,140.0"></polyline>

    <!-- y = sin(2x) -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.8"
      points="75.0,140.0 86.7,122.4 98.3,106.0 110.0,91.9 121.7,81.1 133.3,74.3 145.0,72.0 156.7,74.3 168.3,81.1 180.0,91.9 191.7,106.0 203.3,122.4 215.0,140.0 226.7,157.6 238.3,174.0 250.0,188.1 261.7,198.9 273.3,205.7 285.0,208.0 296.7,205.7 308.3,198.9 320.0,188.1 331.7,174.0 343.3,157.6 355.0,140.0 366.7,122.4 378.3,106.0 390.0,91.9 401.7,81.1 413.3,74.3 425.0,72.0 436.7,74.3 448.3,81.1 460.0,91.9 471.7,106.0 483.3,122.4 495.0,140.0 506.7,157.6 518.3,174.0 530.0,188.1 541.7,198.9 553.3,205.7 565.0,208.0 576.7,205.7 588.3,198.9 600.0,188.1 611.7,174.0 623.3,157.6 635.0,140.0"></polyline>

    <!-- y = cos(2x) -->
    <polyline fill="none" stroke="#3fb950" stroke-width="2.4" opacity="0.92"
      points="75.0,72.0 86.7,74.3 98.3,81.1 110.0,91.9 121.7,106.0 133.3,122.4 145.0,140.0 156.7,157.6 168.3,174.0 180.0,188.1 191.7,198.9 203.3,205.7 215.0,208.0 226.7,205.7 238.3,198.9 250.0,188.1 261.7,174.0 273.3,157.6 285.0,140.0 296.7,122.4 308.3,106.0 320.0,91.9 331.7,81.1 343.3,74.3 355.0,72.0 366.7,74.3 378.3,81.1 390.0,91.9 401.7,106.0 413.3,122.4 425.0,140.0 436.7,157.6 448.3,174.0 460.0,188.1 471.7,198.9 483.3,205.7 495.0,208.0 506.7,205.7 518.3,198.9 530.0,188.1 541.7,174.0 553.3,157.6 565.0,140.0 576.7,122.4 588.3,106.0 600.0,91.9 611.7,81.1 623.3,74.3 635.0,72.0"></polyline>

    <!-- Markers -->
    <circle cx="145" cy="72" r="3.8" fill="#58a6ff"></circle>
    <circle cx="215" cy="208" r="3.8" fill="#3fb950"></circle>
    <text x="145" y="61" font-family="system-ui, sans-serif" font-size="10.5" fill="#58a6ff" text-anchor="middle">π/4</text>

    <!-- Y labels -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#c9d1d9" text-anchor="end">
      <text x="67" y="76">1</text>
      <text x="67" y="212">−1</text>
    </g>

    <!-- X labels -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="215" y="157">π/2</text>
      <text x="355" y="157">π</text>
      <text x="495" y="157">3π/2</text>
      <text x="635" y="157">2π</text>
    </g>

    <!-- Legend -->
    <line x1="75" y1="22" x2="103" y2="22" stroke="#58a6ff" stroke-width="2.8"></line>
    <text x="109" y="26" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff">sin(2x) = 2 sin x cos x</text>
    <line x1="275" y1="22" x2="303" y2="22" stroke="#3fb950" stroke-width="2.4"></line>
    <text x="309" y="26" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">cos(2x) = cos²x − sin²x</text>
    <line x1="485" y1="22" x2="513" y2="22" stroke="#8b949e" stroke-width="1.8" stroke-dasharray="5,5"></line>
    <text x="519" y="26" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2">sin x (rif.)</text>

    <text x="355" y="250" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Sia sin(2x) sia cos(2x) compiono 2 cicli completi in [0, 2π] (periodo T = π)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Effetto della duplicazione dell'angolo: $\sin(2x)$ e $\cos(2x)$ hanno frequenza raddoppiata rispetto a $\sin x$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — «Portare fuori il 2» scrivendo $\sin(2\alpha) = 2\sin\alpha$ o $\cos(2\alpha) = 2\cos\alpha$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> semplificare $\dfrac{\sin(2x)}{\sin x} = 2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il $2$ è dentro l'argomento del seno, non è un fattore moltiplicativo esterno! Per $x = \frac{\pi}{2}$ si avrebbe $\frac{0}{1} = 0 \neq 2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa la formula di duplicazione: $\dfrac{\sin(2x)}{\sin x} = \dfrac{2\sin x\cos x}{\sin x} = 2\cos x$ (per $\sin x \neq 0$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere $\cos(2\alpha) = \cos^2\alpha - \sin^2\alpha$ con la relazione fondamentale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\cos(2\alpha) = \cos^2\alpha + \sin^2\alpha = 1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nella prima relazione fondamentale c'è il segno $+$, nella duplicazione del coseno c'è il segno $-$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla subito con $\alpha = \frac{\pi}{2}$: $\cos\pi = -1 = 0^2 - 1^2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scordare che il massimo di $\sin x\cos x$ è $\dfrac{1}{2}$, non $1$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> poiché $|\sin x| \le 1$ e $|\cos x| \le 1$, concludere che il massimo di $\sin x\cos x$ è $1\cdot 1 = 1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> seno e coseno non possono valere entrambi $1$ nello stesso angolo ($1^2 + 1^2 = 2 \neq 1$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riscrivi $\sin x\cos x = \frac{1}{2}\sin(2x)$: il massimo è $+\dfrac{1}{2}$ (per $x = \frac{\pi}{4}+k\pi$) e il minimo è $-\dfrac{1}{2}$ (per $x = \frac{3\pi}{4}+k\pi$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare le condizioni di esistenza di $\tan(2\alpha)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> applicare $\tan(2\alpha) = \frac{2\tan\alpha}{1-\tan^2\alpha}$ per $\alpha = \frac{\pi}{4}$ o $\alpha = \frac{\pi}{2}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in $\alpha = \frac{\pi}{4}$ il denominatore $1 - 1^2$ si annulla (infatti $\tan\frac{\pi}{2}$ non esiste); in $\alpha = \frac{\pi}{2}$ non esiste $\tan\alpha$ (anche se $\tan\pi = 0$!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> imponi sempre $\alpha \neq \frac{\pi}{2}+k\pi$ e $\alpha \neq \frac{\pi}{4}+k\frac{\pi}{2}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$\sin(2\alpha) = 2\sin\alpha\cos\alpha$ (da cui $\sin\alpha\cos\alpha = \frac{1}{2}\sin(2\alpha) \in [-\frac{1}{2}, \frac{1}{2}]$).</li>
    <li>$\cos(2\alpha) = \cos^2\alpha - \sin^2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha$.</li>
    <li>$\tan(2\alpha) = \dfrac{2\tan\alpha}{1 - \tan^2\alpha}$ (per $\alpha \neq \frac{\pi}{2}+k\pi$ e $\alpha \neq \frac{\pi}{4}+k\frac{\pi}{2}$).</li>
    <li><strong>Riduzione del grado:</strong> $\sin^2\alpha = \dfrac{1 - \cos(2\alpha)}{2}$ e $\cos^2\alpha = \dfrac{1 + \cos(2\alpha)}{2}$.</li>
    <li><strong>Parametriche</strong> ($t = \tan\frac{\alpha}{2}$, $\alpha \neq \pi + 2k\pi$): $\sin\alpha = \frac{2t}{1+t^2}$, $\cos\alpha = \frac{1-t^2}{1+t^2}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore esatto di ciascuna espressione riconoscendo una formula di duplicazione:</p><ol><li>$2\sin\dfrac{\pi}{12}\cos\dfrac{\pi}{12}$</li><li>$1 - 2\sin^2\dfrac{\pi}{8}$</li><li>$\dfrac{2\tan 15^\circ}{1 - \tan^2 15^\circ}$</li></ol>`,
      answer: String.raw`1) $\frac{1}{2}$; 2) $\frac{\sqrt{2}}{2}$; 3) $\frac{\sqrt{3}}{3}$.`,
      solution: String.raw`
<ol>
  <li>$2\sin\frac{\pi}{12}\cos\frac{\pi}{12} = \sin\!\left(2\cdot\frac{\pi}{12}\right) = \sin\frac{\pi}{6} = \dfrac{1}{2}$.</li>
  <li>$1 - 2\sin^2\frac{\pi}{8} = \cos\!\left(2\cdot\frac{\pi}{8}\right) = \cos\frac{\pi}{4} = \dfrac{\sqrt{2}}{2}$.</li>
  <li>$\dfrac{2\tan 15^\circ}{1 - \tan^2 15^\circ} = \tan(2\cdot 15^\circ) = \tan 30^\circ = \dfrac{\sqrt{3}}{3}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Sapendo che $\cos\alpha = \dfrac{5}{13}$ e $\dfrac{3\pi}{2} \lt \alpha \lt 2\pi$, calcola $\sin(2\alpha)$ e $\cos(2\alpha)$.</p>`,
      answer: String.raw`$\sin(2\alpha) = -\dfrac{120}{169}$, $\cos(2\alpha) = -\dfrac{119}{169}$.`,
      solution: String.raw`
<ol>
  <li>Nel IV quadrante $\sin\alpha \lt 0$: $\sin\alpha = -\sqrt{1 - \frac{25}{169}} = -\dfrac{12}{13}$.</li>
  <li>$\sin(2\alpha) = 2\left(-\frac{12}{13}\right)\left(\frac{5}{13}\right) = -\dfrac{120}{169}$.</li>
  <li>$\cos(2\alpha) = 2\cos^2\alpha - 1 = 2\cdot\frac{25}{169} - 1 = \frac{50 - 169}{169} = -\dfrac{119}{169}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Semplifica la seguente espressione (assumendo che il denominatore sia non nullo):</p><p>$$E(x) = \frac{\sin(2x)}{1 + \cos(2x)}.$$</p>`,
      answer: String.raw`$E(x) = \tan x$ (per $x \neq \frac{\pi}{2} + k\pi$).`,
      solution: String.raw`
<ol>
  <li>Condizione di esistenza: $1 + \cos(2x) \neq 0 \iff \cos(2x) \neq -1 \iff 2x \neq \pi + 2k\pi \iff x \neq \frac{\pi}{2} + k\pi$.</li>
  <li>Sostituiamo $\sin(2x) = 2\sin x\cos x$ a numeratore e $\cos(2x) = 2\cos^2 x - 1$ a denominatore (scelta strategica per eliminare l'$1$!):
  $$E(x) = \frac{2\sin x\cos x}{1 + (2\cos^2 x - 1)} = \frac{2\sin x\cos x}{2\cos^2 x} = \frac{\sin x}{\cos x} = \tan x.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Usa la riduzione del grado per riscrivere $f(x) = 6\sin^2(x) - 2$ nella forma $A\cos(\omega x) + B$, quindi determinane ampiezza, periodo minimo, massimo e minimo.</p>`,
      answer: String.raw`$f(x) = -3\cos(2x) + 1$; ampiezza $3$, $T = \pi$, $\max = 4$, $\min = -2$.`,
      solution: String.raw`
<ol>
  <li>Sostituiamo $\sin^2 x = \dfrac{1 - \cos(2x)}{2}$:
  $$f(x) = 6\cdot\frac{1 - \cos(2x)}{2} - 2 = 3(1 - \cos(2x)) - 2 = 3 - 3\cos(2x) - 2 = -3\cos(2x) + 1.$$</li>
  <li>Leggiamo subito i parametri: ampiezza $|-3| = 3$, periodo minimo $T = \frac{2\pi}{2} = \pi$, valore medio $B = 1$.</li>
  <li>Quindi $y_{\max} = 1 + 3 = 4$ e $y_{\min} = 1 - 3 = -2$. (Verifica: per $\sin^2 x = 1$ si ha $6-2=4$; per $\sin^2 x = 0$ si ha $0-2=-2$ ✓.)</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il valore massimo assunto dalla funzione $f(x) = 3\sin x\cos x + 1$ al variare di $x \in \mathbb{R}$?</p>`,
      options: [
        { label: "A", text: String.raw`$4$` },
        { label: "B", text: String.raw`$\dfrac{5}{2}$` },
        { label: "C", text: String.raw`$\dfrac{7}{2}$` },
        { label: "D", text: String.raw`$3$` },
        { label: "E", text: String.raw`$2$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Applichiamo la formula di duplicazione al contrario: $\sin x\cos x = \dfrac{1}{2}\sin(2x)$. Quindi:</p>
$$f(x) = \frac{3}{2}\sin(2x) + 1.$$
<p>Poiché il valore massimo di $\sin(2x)$ è $+1$ (raggiunto in $x = \frac{\pi}{4} + k\pi$), si ottiene:</p>
$$f_{\max} = \frac{3}{2}\cdot 1 + 1 = \frac{5}{2}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($4$):</strong> errore tipico di chi pone simultaneamente $\sin x = 1$ e $\cos x = 1$ ($3\cdot 1\cdot 1 + 1 = 4$).</li>
    <li><strong>C ($\frac{7}{2}$):</strong> somma sbagliata $\frac{3}{2} + 2$ o confusione con il fattore $2$ di duplicazione.</li>
    <li><strong>D ($3$):</strong> dimentica di dividere per $2$ e dimentica $+1$.</li>
    <li><strong>E ($2$):</strong> si ottiene in $x = \frac{\pi}{6}$ o valutando male $\sin x\cos x \le \frac{1}{3}$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Sapendo che $\sin\alpha + \cos\alpha = \dfrac{1}{3}$, quanto vale $\cos(2\alpha)$ in valore assoluto (cioè $|\cos(2\alpha)|$)?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{8}{9}$` },
        { label: "B", text: String.raw`$\dfrac{\sqrt{17}}{9}$` },
        { label: "C", text: String.raw`$\dfrac{1}{9}$` },
        { label: "D", text: String.raw`$\dfrac{4}{9}$` },
        { label: "E", text: String.raw`$\dfrac{\sqrt{7}}{9}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Elevando al quadrato $\sin\alpha + \cos\alpha = \frac{1}{3}$ compare direttamente $\sin(2\alpha)$:</p>
$$\sin^2\alpha + \cos^2\alpha + 2\sin\alpha\cos\alpha = \frac{1}{9} \implies 1 + \sin(2\alpha) = \frac{1}{9} \implies \sin(2\alpha) = -\frac{8}{9}.$$
<p>Applichiamo ora la prima relazione fondamentale all'angolo $2\alpha$:</p>
$$|\cos(2\alpha)| = \sqrt{1 - \sin^2(2\alpha)} = \sqrt{1 - \left(-\frac{8}{9}\right)^2} = \sqrt{1 - \frac{64}{81}} = \sqrt{\frac{17}{81}} = \frac{\sqrt{17}}{9}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\frac{8}{9}$):</strong> è $|\sin(2\alpha)|$, non $|\cos(2\alpha)|$!</li>
    <li><strong>C ($\frac{1}{9}$):</strong> è semplicemente $(\frac{1}{3})^2$, errore di chi confonde $\cos(2\alpha)$ con $(\sin\alpha+\cos\alpha)^2$.</li>
    <li><strong>E ($\frac{\sqrt{7}}{9}$):</strong> errore aritmetico nel sottrarre $81 - 64 = 17$ (scambiato con $7$).</li>
  </ul>
</div>
`
    }
  ]
};
