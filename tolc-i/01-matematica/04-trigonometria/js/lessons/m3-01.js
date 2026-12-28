window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-01"] = {
  id: "m3-01",
  sections: {
    intro: String.raw`
<p>Le <strong>formule di addizione e sottrazione</strong> rappresentano il motore algebrico dell'intera trigonometria: da una sola formula — quella di $\cos(\alpha - \beta)$ — discendono a cascata tutte le altre formule di questo modulo (duplicazione, bisezione, riduzione del grado) e gran parte delle tecniche per risolvere equazioni lineari come $\sin x + \sqrt{3}\cos x = 1$.</p>
<p>Nel TOLC-I compaiono frequentemente per calcolare valori esatti di angoli non notevoli (come $15^\circ = \frac{\pi}{12}$ o $75^\circ = \frac{5\pi}{12}$), per riconoscere espressioni sviluppate da «richiudere» al contrario, e per trovare rapidamente il massimo e il minimo di combinazioni lineari $a\sin x + b\cos x$ grazie al <strong>metodo dell'angolo aggiunto</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Ricordare e applicare correttamente le sei formule di addizione e sottrazione per seno, coseno e tangente (con relative condizioni di esistenza).</li>
  <li>Comprendere la dimostrazione geometrica di $\cos(\alpha - \beta)$ tramite congruenza di corde sulla circonferenza goniometrica e la derivazione delle altre cinque formule.</li>
  <li>Calcolare valori esatti di angoli come $\frac{\pi}{12}$ ($15^\circ$), $\frac{5\pi}{12}$ ($75^\circ$) e $\frac{7\pi}{12}$ ($105^\circ$).</li>
  <li>Applicare le formule «al contrario» per comprimere espressioni goniometriche e padroneggiare il metodo dell'angolo aggiunto per $a\sin x + b\cos x$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Circonferenza goniometrica (<a href="#lesson/m1-02">Lezione 1.2</a>), relazioni fondamentali (<a href="#lesson/m1-03">Lezione 1.3</a>), angoli associati (<a href="#lesson/m1-04">Lezione 1.4</a>) e formula della distanza tra due punti nel piano cartesiano.</p>
`,
    theory: String.raw`
<h3>1. Perché seno e coseno NON sono lineari</h3>
<p>L'errore più diffuso in trigonometria è pensare che $\sin(\alpha + \beta)$ sia uguale a $\sin\alpha + \sin\beta$. Basta un attimo per smentirlo: per $\alpha = \beta = \frac{\pi}{2}$ si avrebbe $\sin\pi = 0$, mentre $\sin\frac{\pi}{2} + \sin\frac{\pi}{2} = 1 + 1 = 2$! Le funzioni goniometriche non distribuiscono la somma: sommare due angoli corrisponde geometricamente a <em>comporre due rotazioni</em>, e le coordinate risultanti mescolano seni e coseni di entrambi gli angoli.</p>

<h3>2. Struttura simmetrica delle formule</h3>
<p>Per memorizzare le formule senza mai confondere un segno, osserva la loro perfetta simmetria:</p>
<ul>
  <li><strong>Coseno (raggruppa uguali, <em>cambia</em> il segno):</strong>
    $$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta, \qquad \cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta.$$
    ("cos-cos, sin-sin; segno opposto!")</li>
  <li><strong>Seno (alterna misti, <em>mantiene</em> il segno):</strong>
    $$\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta, \qquad \sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta.$$
    ("sin-cos, cos-sin; stesso segno!")</li>
  <li><strong>Tangente (numeratore con lo stesso segno, denominatore con il segno opposto):</strong>
    $$\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}, \qquad \tan(\alpha - \beta) = \frac{\tan\alpha - \tan\beta}{1 + \tan\alpha\tan\beta}.$$</li>
</ul>

<h3>3. Lettura bidirezionale e calcolo di nuovi angoli esatti</h3>
<p>Nei quesiti del TOLC-I l'abilità più premiata è leggere le formule <strong>da destra verso sinistra</strong>: riconoscere subito che $\sin 40^\circ\cos 20^\circ + \cos 40^\circ\sin 20^\circ = \sin(40^\circ + 20^\circ) = \sin 60^\circ = \frac{\sqrt{3}}{2}$, evitando qualsiasi calcolo complesso. In senso diretto, combinando $45^\circ$ e $30^\circ$ (o $60^\circ$ e $45^\circ$), si ottengono i valori esatti di $15^\circ = 45^\circ - 30^\circ$ e $75^\circ = 45^\circ + 30^\circ$.</p>

<h3>4. Il metodo dell'angolo aggiunto</h3>
<p>Ogni combinazione lineare $f(x) = a\sin x + b\cos x$ (con $a, b \in \mathbb{R}$ non entrambi nulli) può essere scritta come un'unica sinusoide. Ponendo l'ampiezza $R = \sqrt{a^2 + b^2} \gt 0$, i due numeri $\frac{a}{R}$ e $\frac{b}{R}$ hanno somma dei quadrati uguale a $1$: esiste dunque un angolo $\varphi$ tale che $\cos\varphi = \frac{a}{R}$ e $\sin\varphi = \frac{b}{R}$. Raccogliendo $R$ si ottiene:</p>
$$a\sin x + b\cos x = R\left(\sin x\cos\varphi + \cos x\sin\varphi\right) = \sqrt{a^2 + b^2}\,\sin(x + \varphi).$$
<p>Da qui discende subito una formula d'oro per il TOLC-I: il valore massimo di $a\sin x + b\cos x$ è sempre $+\sqrt{a^2 + b^2}$ e il valore minimo è sempre $-\sqrt{a^2 + b^2}$! Per esempio, $\sin x + \cos x = \sqrt{2}\sin\!\left(x + \frac{\pi}{4}\right)$ oscilla tra $-\sqrt{2}$ e $+\sqrt{2}$ (non tra $-2$ e $+2$!).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Formule di addizione e sottrazione</div>
  <p>Si definiscono <strong>formule di addizione e sottrazione</strong> le identità algebriche che esprimono $\sin(\alpha \pm \beta)$, $\cos(\alpha \pm \beta)$ e $\tan(\alpha \pm \beta)$ esclusivamente in funzione di seno, coseno e tangente dei singoli angoli $\alpha$ e $\beta$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Ampiezza e angolo aggiunto</div>
  <p>Data una combinazione lineare $a\sin x + b\cos x$ con $(a, b) \neq (0, 0)$, si chiama <strong>ampiezza risultante</strong> il numero $R = \sqrt{a^2 + b^2} \gt 0$ e <strong>angolo aggiunto</strong> l'angolo $\varphi \in [0, 2\pi)$ univocamente individuato da $\cos\varphi = \dfrac{a}{R}$ e $\sin\varphi = \dfrac{b}{R}$, tale che $a\sin x + b\cos x = R\sin(x + \varphi)$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Addizione e sottrazione di coseno e seno (valide $\forall \alpha, \beta \in \mathbb{R}$)</div>
  $$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$$
  $$\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$$
  $$\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$$
  $$\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Addizione e sottrazione della tangente (con condizioni di esistenza!)</div>
  $$\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}, \qquad \tan(\alpha - \beta) = \frac{\tan\alpha - \tan\beta}{1 + \tan\alpha\tan\beta}$$
  <p><strong>Condizioni di esistenza obbligatorie:</strong> affinché esistano sia il primo sia il secondo membro occorre:</p>
  $$\alpha \neq \frac{\pi}{2} + k\pi, \qquad \beta \neq \frac{\pi}{2} + k\pi, \qquad \alpha \pm \beta \neq \frac{\pi}{2} + k\pi \quad (k \in \mathbb{Z}).$$
  <p>L'ultima condizione garantisce anche che il denominatore $1 \mp \tan\alpha\tan\beta$ non si annulli (infatti si annulla esattamente quando $\alpha \pm \beta = \frac{\pi}{2} + k\pi$).</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Forma dell'angolo aggiunto e valori estremi</div>
  $$a\sin x + b\cos x = \sqrt{a^2 + b^2}\,\sin(x + \varphi), \quad \text{con } \cos\varphi = \frac{a}{\sqrt{a^2+b^2}},\; \sin\varphi = \frac{b}{\sqrt{a^2+b^2}}$$
  $$\max_{x\in\mathbb{R}}(a\sin x + b\cos x) = +\sqrt{a^2 + b^2}, \qquad \min_{x\in\mathbb{R}}(a\sin x + b\cos x) = -\sqrt{a^2 + b^2}$$
  <p><em>Casi notevoli rapidi da ricordare:</em> $\sin x + \cos x = \sqrt{2}\sin\!\left(x + \frac{\pi}{4}\right)$ e $\sin x - \cos x = \sqrt{2}\sin\!\left(x - \frac{\pi}{4}\right)$.</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula fondamentale $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$</div>
  <p>Consideriamo sulla circonferenza goniometrica i punti $P(\cos\alpha, \sin\alpha)$ e $Q(\cos\beta, \sin\beta)$, e poi i punti $R(\cos(\alpha-\beta), \sin(\alpha-\beta))$ e $A(1, 0)$.</p>
  <ol>
    <li>Sia l'angolo al centro tra $OQ$ e $OP$ sia l'angolo tra $OA$ e $OR$ hanno la stessa ampiezza $|\alpha - \beta|$ (modulo $2\pi$). A angoli al centro congruenti corrispondono <strong>corde congruenti</strong>: $PQ = AR \implies PQ^2 = AR^2$.</li>
    <li>Calcoliamo $PQ^2$ con la formula della distanza euclidea e usiamo $\cos^2 + \sin^2 = 1$:
    $$\begin{aligned} PQ^2 &= (\cos\alpha - \cos\beta)^2 + (\sin\alpha - \sin\beta)^2 \\ &= (\cos^2\alpha + \sin^2\alpha) + (\cos^2\beta + \sin^2\beta) - 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta) \\ &= 2 - 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta). \end{aligned}$$</li>
    <li>Analogamente calcoliamo $AR^2$:
    $$AR^2 = (\cos(\alpha-\beta) - 1)^2 + (\sin(\alpha-\beta) - 0)^2 = 2 - 2\cos(\alpha-\beta).$$</li>
    <li>Uguagliando $PQ^2 = AR^2$: $2 - 2\cos(\alpha-\beta) = 2 - 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta)$. Semplificando $2$ e dividendo per $-2$:
    $$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Derivazione a cascata di $\cos(\alpha+\beta)$, $\sin(\alpha\pm\beta)$ e $\tan(\alpha+\beta)$</div>
  <ol>
    <li><strong>$\cos(\alpha+\beta)$:</strong> scriviamo $\alpha + \beta = \alpha - (-\beta)$ e usiamo parità/disparità:
    $$\cos(\alpha+\beta) = \cos\alpha\cos(-\beta) + \sin\alpha\sin(-\beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta.$$</li>
    <li><strong>$\sin(\alpha+\beta)$:</strong> usiamo i complementari $\sin\theta = \cos(\frac{\pi}{2}-\theta)$:
    $$\sin(\alpha+\beta) = \cos\!\left(\left(\frac{\pi}{2}-\alpha\right) - \beta\right) = \cos\!\left(\frac{\pi}{2}-\alpha\right)\cos\beta + \sin\!\left(\frac{\pi}{2}-\alpha\right)\sin\beta = \sin\alpha\cos\beta + \cos\alpha\sin\beta.$$</li>
    <li><strong>$\sin(\alpha-\beta)$:</strong> sostituiamo $\beta$ con $-\beta$ nella precedente: $\sin(\alpha-\beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta$.</li>
    <li><strong>$\tan(\alpha+\beta)$:</strong> dividiamo numeratore e denominatore di $\dfrac{\sin(\alpha+\beta)}{\cos(\alpha+\beta)}$ per $\cos\alpha\cos\beta$ (lecito per le CE):
    $$\tan(\alpha+\beta) = \frac{\frac{\sin\alpha\cos\beta}{\cos\alpha\cos\beta} + \frac{\cos\alpha\sin\beta}{\cos\alpha\cos\beta}}{\frac{\cos\alpha\cos\beta}{\cos\alpha\cos\beta} - \frac{\sin\alpha\sin\beta}{\cos\alpha\cos\beta}} = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}. \quad \square$$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Valori esatti di $\sin 15^\circ$ e $\cos 75^\circ$</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il valore esatto di $\sin\dfrac{\pi}{12}$ ($15^\circ$) e $\tan\dfrac{5\pi}{12}$ ($75^\circ$).</p>
    <ol class="step-list">
      <li>Scriviamo $\frac{\pi}{12} = 15^\circ = 45^\circ - 30^\circ = \frac{\pi}{4} - \frac{\pi}{6}$:
      $$\sin\frac{\pi}{12} = \sin\frac{\pi}{4}\cos\frac{\pi}{6} - \cos\frac{\pi}{4}\sin\frac{\pi}{6} = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4}.$$
      (Poiché $75^\circ$ è complementare a $15^\circ$, anche $\cos 75^\circ = \sin 15^\circ = \frac{\sqrt{6}-\sqrt{2}}{4}$.)</li>
      <li>Scriviamo $\frac{5\pi}{12} = 75^\circ = 45^\circ + 30^\circ = \frac{\pi}{4} + \frac{\pi}{6}$:
      $$\tan 75^\circ = \frac{\tan 45^\circ + \tan 30^\circ}{1 - \tan 45^\circ\tan 30^\circ} = \frac{1 + \frac{1}{\sqrt{3}}}{1 - \frac{1}{\sqrt{3}}} = \frac{\sqrt{3} + 1}{\sqrt{3} - 1}.$$</li>
      <li>Razionalizziamo moltiplicando per $\frac{\sqrt{3}+1}{\sqrt{3}+1}$:
      $$\tan 75^\circ = \frac{(\sqrt{3}+1)^2}{3 - 1} = \frac{3 + 2\sqrt{3} + 1}{2} = 2 + \sqrt{3}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Calcolo di $\sin(\alpha + \beta)$ noti i valori in quadranti diversi</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Sapendo che $\sin\alpha = \frac{3}{5}$ con $\alpha$ nel II quadrante e $\cos\beta = -\frac{12}{13}$ con $\beta$ nel III quadrante, calcola $\cos(\alpha + \beta)$.</p>
    <ol class="step-list">
      <li>Calcoliamo le funzioni mancanti rispettando i segni dei quadranti:
        <ul>
          <li>$\alpha$ nel II q. $\implies \cos\alpha \lt 0$: $\cos\alpha = -\sqrt{1 - \frac{9}{25}} = -\dfrac{4}{5}$.</li>
          <li>$\beta$ nel III q. $\implies \sin\beta \lt 0$: $\sin\beta = -\sqrt{1 - \frac{144}{169}} = -\dfrac{5}{13}$.</li>
        </ul>
      </li>
      <li>Applichiamo $\cos(\alpha+\beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$:
      $$\cos(\alpha+\beta) = \left(-\frac{4}{5}\right)\left(-\frac{12}{13}\right) - \left(\frac{3}{5}\right)\left(-\frac{5}{13}\right) = \frac{48}{65} + \frac{15}{65} = \frac{63}{65}.$$</li>
      <li>Controllo di ragionevolezza: $|\frac{63}{65}| \lt 1$ ✓. Inoltre II q. $+$ III q. può cadere nel IV q. o I q., dove il coseno è positivo!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Metodo dell'angolo aggiunto per estremi e semplificazione (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Scrivi la funzione $f(x) = \sqrt{3}\sin x - \cos x$ nella forma $R\sin(x + \varphi)$ e determinane il valore massimo, il valore minimo e il più piccolo $x \ge 0$ in cui raggiunge il massimo.</p>
    <ol class="step-list">
      <li>Qui $a = \sqrt{3}$ e $b = -1$. Calcoliamo l'ampiezza risultante:
      $$R = \sqrt{(\sqrt{3})^2 + (-1)^2} = \sqrt{3 + 1} = 2.$$</li>
      <li>Raccogliamo $2$:
      $$f(x) = 2\left(\frac{\sqrt{3}}{2}\sin x - \frac{1}{2}\cos x\right).$$</li>
      <li>Cerchiamo $\varphi$ tale che $\cos\varphi = \frac{\sqrt{3}}{2}$ e $\sin\varphi = -\frac{1}{2}$ (IV quadrante): $\varphi = -\dfrac{\pi}{6}$! Dunque:
      $$f(x) = 2\sin\!\left(x - \frac{\pi}{6}\right).$$</li>
      <li><strong>Estremi:</strong> valore massimo $+2$, valore minimo $-2$. Il massimo si raggiunge quando $x - \frac{\pi}{6} = \frac{\pi}{2} + 2k\pi \implies x = \frac{2\pi}{3} + 2k\pi$. Il più piccolo $x \ge 0$ è $x = \dfrac{2\pi}{3}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 300" width="700" height="300" role="img" aria-label="Dimostrazione geometrica di cos(alpha - beta) tramite congruenza delle corde PQ e AR">
    <!-- Left Circle: P(alpha) and Q(beta) -->
    <text x="180" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">1. Angolo tra OQ e OP = α − β</text>
    <line x1="60" y1="165" x2="300" y2="165" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="180" y1="280" x2="180" y2="48" stroke="#8b949e" stroke-width="1.3"></line>
    <circle cx="180" cy="165" r="96" fill="none" stroke="#c9d1d9" stroke-width="1.6"></circle>

    <!-- Radii to P(110°)=(147.2,74.8) and Q(30°)=(263.1,117.0) -->
    <line x1="180" y1="165" x2="147.2" y2="74.8" stroke="#58a6ff" stroke-width="2"></line>
    <line x1="180" y1="165" x2="263.1" y2="117.0" stroke="#3fb950" stroke-width="2"></line>
    <!-- Chord PQ -->
    <line x1="147.2" y1="74.8" x2="263.1" y2="117.0" stroke="#e3b341" stroke-width="3.2"></line>
    <!-- Angle arc alpha - beta -->
    <path d="M 214.6 145 A 40 40 0 0 0 166.3 127.4" fill="rgba(210, 168, 255, 0.16)" stroke="#d2a8ff" stroke-width="1.8"></path>
    <text x="196" y="118" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff">α−β</text>

    <circle cx="147.2" cy="74.8" r="4.5" fill="#58a6ff"></circle>
    <circle cx="263.1" cy="117.0" r="4.5" fill="#3fb950"></circle>
    <text x="139" y="65" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="end">P(cos α, sin α)</text>
    <text x="270" y="114" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">Q(cos β, sin β)</text>
    <text x="215" y="84" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">PQ</text>

    <!-- Equality sign in the middle -->
    <text x="350" y="155" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">rotazione di −β</text>
    <text x="350" y="176" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#e3b341" text-anchor="middle">PQ = AR</text>

    <!-- Right Circle: R(alpha - beta) and A(1, 0) -->
    <text x="520" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">2. Angolo tra OA e OR = α − β</text>
    <line x1="400" y1="165" x2="640" y2="165" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="520" y1="280" x2="520" y2="48" stroke="#8b949e" stroke-width="1.3"></line>
    <circle cx="520" cy="165" r="96" fill="none" stroke="#c9d1d9" stroke-width="1.6"></circle>

    <!-- Radii to R(80°)=(536.7,70.5) and A(0°)=(616,165) -->
    <line x1="520" y1="165" x2="536.7" y2="70.5" stroke="#58a6ff" stroke-width="2"></line>
    <line x1="520" y1="165" x2="616.0" y2="165.0" stroke="#3fb950" stroke-width="2"></line>
    <!-- Chord AR -->
    <line x1="536.7" y1="70.5" x2="616.0" y2="165.0" stroke="#e3b341" stroke-width="3.2"></line>
    <!-- Angle arc alpha - beta -->
    <path d="M 560 165 A 40 40 0 0 0 526.9 125.6" fill="rgba(210, 168, 255, 0.16)" stroke="#d2a8ff" stroke-width="1.8"></path>
    <text x="550" y="138" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff">α−β</text>

    <circle cx="536.7" cy="70.5" r="4.5" fill="#58a6ff"></circle>
    <circle cx="616.0" cy="165.0" r="4.5" fill="#3fb950"></circle>
    <text x="544" y="61" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff">R(cos(α−β), sin(α−β))</text>
    <text x="622" y="182" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">A(1, 0)</text>
    <text x="588" y="110" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">AR</text>

    <text x="350" y="294" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Uguagliando PQ² = AR² si ricava immediatamente cos(α − β) = cos α cos β + sin α sin β</text>
  </svg>
  <div class="visual-caption">Figura 1 — Schema geometrico della dimostrazione di $\cos(\alpha - \beta)$: la rotazione di $-\beta$ conserva la lunghezza della corda ($PQ = AR$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Distribuire seno, coseno o tangente sulla somma</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\sin(x + y) = \sin x + \sin y$ oppure $\cos(x - y) = \cos x - \cos y$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le funzioni goniometriche <em>non sono lineari</em>. Controllo istantaneo: $\cos(30^\circ - 30^\circ) = \cos 0^\circ = 1$, non $0$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre le formule complete di addizione/sottrazione con prodotti misti o omogenei.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare il segno nelle formule di $\cos(\alpha \pm \beta)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\cos(\alpha + \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per il coseno il segno a secondo membro è <strong>opposto</strong> a quello a primo membro! Infatti per $\alpha = \beta = \frac{\pi}{2}$ si deve ottenere $\cos\pi = -1 = 0 - 1$, non $+1$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> memorizza la regola: «il <strong>s</strong>eno mantiene lo <strong>s</strong>tesso segno, il <strong>c</strong>oseno lo <strong>c</strong>ambia».</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Sommare le ampiezze per trovare il massimo di $a\sin x + b\cos x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che il massimo di $3\sin x + 4\cos x$ sia $3 + 4 = 7$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\sin x$ e $\cos x$ non raggiungono <em>mai</em> il valore $1$ nello stesso angolo $x$! (Quando $\sin x = 1$, $\cos x = 0$.)</div>
  <div class="error-right"><strong>Procedura corretta:</strong> applica il teorema dell'angolo aggiunto: $\max = \sqrt{a^2 + b^2} = \sqrt{3^2 + 4^2} = 5$, $\min = -5$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare le condizioni di esistenza in $\tan(\alpha \pm \beta)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> usare $\tan(\frac{\pi}{2} + \beta) = \frac{\tan(\pi/2) + \tan\beta}{1 - \tan(\pi/2)\tan\beta}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\tan\frac{\pi}{2}$ non esiste! La formula della tangente non può essere applicata quando uno degli angoli $\alpha$, $\beta$ o $\alpha \pm \beta$ è $\frac{\pi}{2} + k\pi$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per angoli del tipo $\frac{\pi}{2} \pm \beta$ usa gli angoli associati ($\tan(\frac{\pi}{2}+\beta) = -\cot\beta$) oppure passa a $\frac{\sin(\alpha+\beta)}{\cos(\alpha+\beta)}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Coseno (cambia segno):</strong> $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$.</li>
    <li><strong>Seno (stesso segno):</strong> $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$.</li>
    <li><strong>Tangente:</strong> $\tan(\alpha \pm \beta) = \dfrac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta}$ (richiede $\alpha, \beta, \alpha\pm\beta \neq \frac{\pi}{2} + k\pi$).</li>
    <li>Impara a leggere le formule anche <strong>al contrario</strong> per comprimere espressioni sviluppate in un singolo seno/coseno/tangente.</li>
    <li><strong>Angolo aggiunto:</strong> $a\sin x + b\cos x = \sqrt{a^2+b^2}\,\sin(x+\varphi)$, con valore massimo $+\sqrt{a^2+b^2}$ e minimo $-\sqrt{a^2+b^2}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore esatto delle seguenti espressioni usando le formule di addizione/sottrazione:</p><ol><li>$\cos 15^\circ$</li><li>$\sin 105^\circ$</li><li>$\tan 15^\circ$</li></ol>`,
      answer: String.raw`1) $\frac{\sqrt{6}+\sqrt{2}}{4}$; 2) $\frac{\sqrt{6}+\sqrt{2}}{4}$; 3) $2 - \sqrt{3}$.`,
      solution: String.raw`
<ol>
  <li>$\cos(45^\circ - 30^\circ) = \cos 45^\circ\cos 30^\circ + \sin 45^\circ\sin 30^\circ = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \dfrac{\sqrt{6}+\sqrt{2}}{4}$.</li>
  <li>$\sin(60^\circ + 45^\circ) = \sin 60^\circ\cos 45^\circ + \cos 60^\circ\sin 45^\circ = \frac{\sqrt{3}}{2}\cdot\frac{\sqrt{2}}{2} + \frac{1}{2}\cdot\frac{\sqrt{2}}{2} = \dfrac{\sqrt{6}+\sqrt{2}}{4}$. (Infatti $\sin 105^\circ = \cos 15^\circ$!)</li>
  <li>$\tan(45^\circ - 30^\circ) = \dfrac{1 - \frac{1}{\sqrt{3}}}{1 + \frac{1}{\sqrt{3}}} = \dfrac{\sqrt{3}-1}{\sqrt{3}+1} = \dfrac{(\sqrt{3}-1)^2}{2} = \dfrac{4 - 2\sqrt{3}}{2} = 2 - \sqrt{3}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Riconosci la formula e calcola senza calcolatrice il valore esatto di:</p><ol><li>$\sin 50^\circ\cos 10^\circ - \cos 50^\circ\sin 10^\circ$</li><li>$\cos\dfrac{\pi}{5}\cos\dfrac{3\pi}{10} - \sin\dfrac{\pi}{5}\sin\dfrac{3\pi}{10}$</li><li>$\dfrac{\tan 20^\circ + \tan 25^\circ}{1 - \tan 20^\circ\tan 25^\circ}$</li></ol>`,
      answer: String.raw`1) $\sin 40^\circ$; 2) $0$; 3) $1$.`,
      solution: String.raw`
<ol>
  <li>Riconosciamo lo sviluppo di $\sin(\alpha - \beta)$ con $\alpha = 50^\circ, \beta = 10^\circ$:
  $$\sin(50^\circ - 10^\circ) = \sin 40^\circ.$$
  (Si esprime in forma compatta come $\sin 40^\circ$, non è un angolo notevole.)</li>
  <li>Riconosciamo lo sviluppo di $\cos(\alpha + \beta)$:
  $$\cos\!\left(\frac{\pi}{5} + \frac{3\pi}{10}\right) = \cos\!\left(\frac{2\pi + 3\pi}{10}\right) = \cos\frac{\pi}{2} = 0.$$</li>
  <li>Riconosciamo lo sviluppo di $\tan(\alpha + \beta)$:
  $$\tan(20^\circ + 25^\circ) = \tan 45^\circ = 1.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Sapendo che $\cos\alpha = \dfrac{4}{5}$ ($0 \lt \alpha \lt \frac{\pi}{2}$) e $\tan\beta = -\dfrac{1}{2}$ ($\frac{\pi}{2} \lt \beta \lt \pi$), calcola $\tan(\alpha + \beta)$.</p>`,
      answer: String.raw`$\tan(\alpha + \beta) = \dfrac{2}{11}$.`,
      solution: String.raw`
<ol>
  <li>Poiché $\alpha$ è nel I quadrante: $\sin\alpha = \sqrt{1 - \frac{16}{25}} = \frac{3}{5}$, dunque $\tan\alpha = \dfrac{3/5}{4/5} = \dfrac{3}{4}$.</li>
  <li>Applichiamo la formula di addizione della tangente (verificando che il denominatore non sia nullo):
  $$\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta} = \frac{\frac{3}{4} + \left(-\frac{1}{2}\right)}{1 - \left(\frac{3}{4}\right)\left(-\frac{1}{2}\right)} = \frac{\frac{1}{4}}{1 + \frac{3}{8}} = \frac{\frac{1}{4}}{\frac{11}{8}} = \frac{1}{4}\cdot\frac{8}{11} = \frac{2}{11}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina il valore massimo, il valore minimo e il periodo minimo della funzione $f(x) = 5\sin(2x) - 12\cos(2x) + 3$.</p>`,
      answer: String.raw`$\max = 16$, $\min = -10$, $T = \pi$.`,
      solution: String.raw`
<ol>
  <li>Applichiamo il metodo dell'angolo aggiunto alla parte oscillante $5\sin(2x) - 12\cos(2x)$:
  $$R = \sqrt{5^2 + (-12)^2} = \sqrt{25 + 144} = \sqrt{169} = 13.$$</li>
  <li>Quindi $f(x) = 13\sin(2x + \varphi) + 3$ per un opportuno angolo $\varphi$ (non serve neppure conoscerlo per estremi e periodo!).</li>
  <li><strong>Massimo e minimo:</strong> $y_{\max} = 3 + 13 = 16$ e $y_{\min} = 3 - 13 = -10$.</li>
  <li><strong>Periodo minimo:</strong> $\omega = 2 \implies T = \dfrac{2\pi}{2} = \pi$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Semplifica l'espressione $\sin\!\left(x + \dfrac{\pi}{3}\right) + \sin\!\left(x - \dfrac{\pi}{3}\right)$:</p>`,
      options: [
        { label: "A", text: String.raw`$\sin x$` },
        { label: "B", text: String.raw`$\sqrt{3}\cos x$` },
        { label: "C", text: String.raw`$2\sin x$` },
        { label: "D", text: String.raw`$-\sin x$` },
        { label: "E", text: String.raw`$\sqrt{3}\sin x$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Sviluppiamo entrambi gli addendi con le formule di addizione e sottrazione del seno:</p>
$$\sin\!\left(x + \frac{\pi}{3}\right) = \sin x\cos\frac{\pi}{3} + \cos x\sin\frac{\pi}{3} = \frac{1}{2}\sin x + \frac{\sqrt{3}}{2}\cos x,$$
$$\sin\!\left(x - \frac{\pi}{3}\right) = \sin x\cos\frac{\pi}{3} - \cos x\sin\frac{\pi}{3} = \frac{1}{2}\sin x - \frac{\sqrt{3}}{2}\cos x.$$
<p>Sommando, i termini in $\cos x$ si elidono e resta:</p>
$$\frac{1}{2}\sin x + \frac{1}{2}\sin x = \sin x.$$
<p>(Verifica lampo con $x = \frac{\pi}{2}$: $\sin\frac{5\pi}{6} + \sin\frac{\pi}{6} = \frac{1}{2} + \frac{1}{2} = 1 = \sin\frac{\pi}{2}$!)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($2\sin x$):</strong> errore di chi distribuisce il seno scrivendo $(\sin x + \sin\frac{\pi}{3}) + (\sin x - \sin\frac{\pi}{3}) = 2\sin x$!</li>
    <li><strong>B ($\sqrt{3}\cos x$):</strong> è invece il risultato della <em>differenza</em> $\sin(x+\frac{\pi}{3}) - \sin(x-\frac{\pi}{3})$.</li>
    <li><strong>E ($\sqrt{3}\sin x$):</strong> scambia i valori di $\cos\frac{\pi}{3} = \frac{1}{2}$ e $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Se due angoli acuti $\alpha$ e $\beta$ soddisfano $\tan\alpha = \dfrac{1}{2}$ e $\tan\beta = \dfrac{1}{3}$, quanto vale la loro somma $\alpha + \beta$?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{\pi}{6}$` },
        { label: "B", text: String.raw`$\dfrac{\pi}{4}$` },
        { label: "C", text: String.raw`$\dfrac{\pi}{3}$` },
        { label: "D", text: String.raw`$\dfrac{5\pi}{12}$` },
        { label: "E", text: String.raw`$\dfrac{\pi}{2}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Applichiamo la formula di addizione della tangente:</p>
$$\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta} = \frac{\frac{1}{2} + \frac{1}{3}}{1 - \frac{1}{2}\cdot\frac{1}{3}} = \frac{\frac{5}{6}}{1 - \frac{1}{6}} = \frac{\frac{5}{6}}{\frac{5}{6}} = 1.$$
<p>Poiché $\alpha$ e $\beta$ sono entrambi acuti con tangenti minori di $1$ (quindi $0 \lt \alpha, \beta \lt \frac{\pi}{4}$), la loro somma appartiene a $\left(0, \frac{\pi}{2}\right)$. L'unico angolo in $(0, \frac{\pi}{2})$ con tangente $1$ è $\alpha + \beta = \dfrac{\pi}{4}$ ($45^\circ$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($\frac{\pi}{3}$) e A ($\frac{\pi}{6}$):</strong> derivano da errori di calcolo sul denominatore $1 - \frac{1}{6}$ (es. dimenticarlo ottenendo $\frac{5}{6} \approx 0{,}83$).</li>
    <li><strong>E ($\frac{\pi}{2}$):</strong> richiederebbe denominatore nullo ($1 - \tan\alpha\tan\beta = 0$, cioè $\tan\alpha\tan\beta = 1$).</li>
  </ul>
</div>
`
    }
  ]
};
