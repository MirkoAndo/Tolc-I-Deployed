window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-03"] = {
  id: "m1-03",
  sections: {
    intro: String.raw`
<p><strong>Seno, coseno e tangente</strong> costituiscono l'alfabeto di base dell'intera trigonometria. Nel TOLC-I vengono impiegati continuamente: nel calcolo di espressioni numeriche esatte, nella semplificazione di identità tramite le relazioni fondamentali, nella risoluzione di triangoli rettangoli e nello studio di equazioni e funzioni.</p>
<p>In questa lezione raccordiamo le due definizioni — quella geometrica sul <em>triangolo rettangolo</em> (valida per angoli acuti) e quella generale sulla <em>circonferenza goniometrica</em> (valida per qualsiasi numero reale) — analizziamo domini, codomini e limitatezza, dimostriamo le relazioni fondamentali e impariamo la procedura sicura per determinare tutte le funzioni goniometriche conoscendone una e il quadrante dell'angolo.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Collegare la definizione di $\sin\alpha$, $\cos\alpha$ e $\tan\alpha$ nel triangolo rettangolo a quella sulla circonferenza goniometrica.</li>
  <li>Conoscere con precisione dominio, codominio e limitatezza di seno, coseno e tangente (e cenno a cotangente, secante, cosecante).</li>
  <li>Applicare la prima e la seconda relazione fondamentale e la formula $1 + \tan^2\alpha = \frac{1}{\cos^2\alpha}$.</li>
  <li>Calcolare $\sin\alpha$, $\cos\alpha$ e $\tan\alpha$ conoscendo il valore di una funzione e il quadrante dell'angolo, scegliendo sempre il segno corretto.</li>
  <li>Padroneggiare la tabella completa dei valori notevoli per $0, \frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}, \frac{\pi}{2}, \pi, \frac{3\pi}{2}, 2\pi$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Radianti e angoli orientati (<a href="#lesson/m1-01">Lezione 1.1</a>), circonferenza goniometrica e segni nei quattro quadranti (<a href="#lesson/m1-02">Lezione 1.2</a>), similitudine tra triangoli rettangoli, teorema di Pitagora e radicali.</p>
`,
    theory: String.raw`
<h3>1. Dal triangolo rettangolo a qualsiasi angolo reale</h3>
<p>Consideriamo un triangolo rettangolo $ABC$, retto in $C$, con ipotenusa $c$, angolo acuto $\alpha$ in $A$, cateto <em>opposto</em> $a$ e cateto <em>adiacente</em> $b$. Per tutti i triangoli rettangoli aventi lo stesso angolo acuto $\alpha$, la similitudine garantisce che i rapporti tra i lati dipendano solo da $\alpha$ e non dalla dimensione del triangolo. Si definiscono così i tre rapporti trigonometrici classici:</p>
$$\sin\alpha = \frac{\text{cateto opposto}}{\text{ipotenusa}} = \frac{a}{c}, \qquad \cos\alpha = \frac{\text{cateto adiacente}}{\text{ipotenusa}} = \frac{b}{c}, \qquad \tan\alpha = \frac{\text{cateto opposto}}{\text{cateto adiacente}} = \frac{a}{b}.$$
<p>Questa definizione, tuttavia, funziona solo per $0 \lt \alpha \lt \frac{\pi}{2}$ (gli angoli acuti di un triangolo rettangolo). Inserendo un triangolo rettangolo simile di ipotenusa unitaria $1$ nella circonferenza goniometrica, il cateto adiacente coincide con l'ascissa $x_P$ del punto $P_\alpha$ e il cateto opposto coincide con l'ordinata $y_P$. Così la definizione su $x^2 + y^2 = 1$ <strong>estende coerentemente</strong> seno, coseno e tangente a tutti gli angoli reali (compresi $0$, gli angoli ottusi, quelli maggiori di $2\pi$ e quelli negativi).</p>

<h3>2. Domini, codomini e limitatezza</h3>
<p>Poiché $P_\alpha = (\cos\alpha, \sin\alpha)$ appartiene sempre alla circonferenza unitaria, le funzioni $\sin$ e $\cos$ sono definite per <strong>ogni</strong> $\alpha \in \mathbb{R}$ e restano sempre confinate nell'intervallo chiuso $[-1, 1]$: non esiste alcun angolo reale il cui seno o coseno valga $1{,}2$ o $-3$. Questa proprietà di limitatezza ($|\sin\alpha| \le 1$, $|\cos\alpha| \le 1$) è usatissima nel TOLC-I per scartare soluzioni impossibili o stimare massimi e minimi.</p>
<p>La tangente è il quoziente $\dfrac{\sin\alpha}{\cos\alpha}$, quindi esiste solo quando il denominatore non si annulla: $\cos\alpha \neq 0$, ossia $\alpha \neq \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$). A differenza di seno e coseno, la tangente è <strong>illimitata</strong>: al tendere di $\alpha$ verso $\frac{\pi}{2}$ da sinistra, $\sin\alpha \to 1$ e $\cos\alpha \to 0^+$, per cui $\tan\alpha \to +\infty$. Il suo codominio è tutto $\mathbb{R}$.</p>

<h3>3. Le relazioni fondamentali e la scelta del segno</h3>
<p>Le tre funzioni non sono indipendenti: sono legate da due identità algebriche universali, la <strong>prima relazione fondamentale</strong> ($\sin^2\alpha + \cos^2\alpha = 1$) e la <strong>seconda relazione fondamentale</strong> ($\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$). Di conseguenza, se si conosce il valore di <em>una sola</em> funzione goniometrica e il <em>quadrante</em> di appartenenza di $\alpha$, è possibile determinare esattamente le altre due.</p>
<p>Perché serve anche il quadrante? Perché quando si estrae una radice quadrata (es. $\cos\alpha = \pm\sqrt{1 - \sin^2\alpha}$), la formula fornisce due valori opposti. Il segno corretto <strong>non va mai scelto a caso</strong>: si decide unicamente guardando il segno della funzione richiesta nel quadrante assegnato per $\alpha$.</p>

<h3>4. Funzioni reciproche (cenno utile per il TOLC-I)</h3>
<p>In alcuni quesiti compaiono anche le tre funzioni reciproche: <strong>cotangente</strong> ($\cot\alpha = \frac{\cos\alpha}{\sin\alpha} = \frac{1}{\tan\alpha}$ quando $\sin\alpha \neq 0$), <strong>secante</strong> ($\sec\alpha = \frac{1}{\cos\alpha}$ quando $\cos\alpha \neq 0$) e <strong>cosecante</strong> ($\csc\alpha = \frac{1}{\sin\alpha}$ quando $\sin\alpha \neq 0$). Tutte si riconducono istantaneamente a seno e coseno.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Funzioni seno, coseno e tangente</div>
  <p>Per ogni angolo reale $\alpha$, sia $P_\alpha(x_P, y_P)$ il corrispondente punto sulla circonferenza goniometrica $x^2 + y^2 = 1$. Si definiscono:</p>
  <ul>
    <li>$\sin\alpha = y_P$ — dominio $\mathbb{R}$, codominio (immagine) $[-1, 1]$.</li>
    <li>$\cos\alpha = x_P$ — dominio $\mathbb{R}$, codominio (immagine) $[-1, 1]$.</li>
    <li>$\tan\alpha = \dfrac{y_P}{x_P} = \dfrac{\sin\alpha}{\cos\alpha}$ — dominio $\mathbb{R}\setminus\left\{\dfrac{\pi}{2} + k\pi \;\middle|\; k \in \mathbb{Z}\right\}$, codominio $\mathbb{R}$.</li>
  </ul>
  <p><em>Notazione:</em> per indicare la potenza $n$-esima di $\sin\alpha$ si scrive $\sin^n\alpha = (\sin\alpha)^n$ (ad es. $\sin^2\alpha = (\sin\alpha)^2$). Attenzione: $\sin^{-1} x$ nei testi anglosassoni indica l'arcoseno, non $1/\sin x$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Cotangente, secante e cosecante</div>
  <ul>
    <li><strong>Cotangente:</strong> $\cot\alpha = \dfrac{\cos\alpha}{\sin\alpha}$ per $\alpha \neq k\pi$ ($k \in \mathbb{Z}$), codominio $\mathbb{R}$.</li>
    <li><strong>Secante:</strong> $\sec\alpha = \dfrac{1}{\cos\alpha}$ per $\alpha \neq \dfrac{\pi}{2} + k\pi$, codominio $(-\infty, -1] \cup [1, +\infty)$.</li>
    <li><strong>Cosecante:</strong> $\csc\alpha = \dfrac{1}{\sin\alpha}$ per $\alpha \neq k\pi$, codominio $(-\infty, -1] \cup [1, +\infty)$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Le relazioni fondamentali e le formule derivate</div>
  $$\sin^2\alpha + \cos^2\alpha = 1 \quad (\forall \alpha \in \mathbb{R}) \qquad\qquad \tan\alpha = \frac{\sin\alpha}{\cos\alpha} \quad \left(\alpha \neq \frac{\pi}{2} + k\pi\right)$$
  <p><strong>Formule inverse (segno da scegliere in base al quadrante di $\alpha$):</strong></p>
  $$\sin\alpha = \pm\sqrt{1 - \cos^2\alpha}, \qquad \cos\alpha = \pm\sqrt{1 - \sin^2\alpha}$$
  <p><strong>Legame diretto tra tangente e coseno/seno</strong> (valido per $\alpha \neq \frac{\pi}{2} + k\pi$):</p>
  $$1 + \tan^2\alpha = \frac{1}{\cos^2\alpha} \implies \cos\alpha = \frac{\pm 1}{\sqrt{1 + \tan^2\alpha}}, \qquad \sin\alpha = \frac{\pm \tan\alpha}{\sqrt{1 + \tan^2\alpha}}$$
  <p><em>Nota sul segno di $\sin\alpha$ da $\tan\alpha$:</em> il segno di $\cos\alpha$ si sceglie dal quadrante; poi conviene calcolare $\sin\alpha = \tan\alpha \cdot \cos\alpha$ così il segno viene automatico e coerente!</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Angolo (gradi / rad)</th>
        <th>$0^\circ$ ($0$)</th>
        <th>$30^\circ$ ($\frac{\pi}{6}$)</th>
        <th>$45^\circ$ ($\frac{\pi}{4}$)</th>
        <th>$60^\circ$ ($\frac{\pi}{3}$)</th>
        <th>$90^\circ$ ($\frac{\pi}{2}$)</th>
        <th>$180^\circ$ ($\pi$)</th>
        <th>$270^\circ$ ($\frac{3\pi}{2}$)</th>
        <th>$360^\circ$ ($2\pi$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>$\sin\alpha$</strong></td>
        <td>$0$</td>
        <td>$\dfrac{1}{2}$</td>
        <td>$\dfrac{\sqrt{2}}{2}$</td>
        <td>$\dfrac{\sqrt{3}}{2}$</td>
        <td>$1$</td>
        <td>$0$</td>
        <td>$-1$</td>
        <td>$0$</td>
      </tr>
      <tr>
        <td><strong>$\cos\alpha$</strong></td>
        <td>$1$</td>
        <td>$\dfrac{\sqrt{3}}{2}$</td>
        <td>$\dfrac{\sqrt{2}}{2}$</td>
        <td>$\dfrac{1}{2}$</td>
        <td>$0$</td>
        <td>$-1$</td>
        <td>$0$</td>
        <td>$1$</td>
      </tr>
      <tr>
        <td><strong>$\tan\alpha$</strong></td>
        <td>$0$</td>
        <td>$\dfrac{\sqrt{3}}{3}$</td>
        <td>$1$</td>
        <td>$\sqrt{3}$</td>
        <td>non def.</td>
        <td>$0$</td>
        <td>non def.</td>
        <td>$0$</td>
      </tr>
    </tbody>
  </table>
</div>
<div class="note-box"><strong>Trucco mnemonico per il I quadrante:</strong> per $\sin\alpha$ a $0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ$ i valori sono $\dfrac{\sqrt{0}}{2}, \dfrac{\sqrt{1}}{2}, \dfrac{\sqrt{2}}{2}, \dfrac{\sqrt{3}}{2}, \dfrac{\sqrt{4}}{2}$. Per $\cos\alpha$ si leggono nell'ordine inverso!</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Prima relazione fondamentale ($\sin^2\alpha + \cos^2\alpha = 1$)</div>
  <p>Per ogni $\alpha \in \mathbb{R}$, il punto $P_\alpha = (\cos\alpha, \sin\alpha)$ appartiene per definizione alla circonferenza goniometrica centrata in $O(0,0)$ e di raggio $1$.</p>
  <ol>
    <li>La distanza di $P_\alpha$ dall'origine vale $OP_\alpha = 1$, cioè (per il teorema di Pitagora o la formula della distanza euclidea):
    $$\sqrt{x_P^2 + y_P^2} = 1.$$</li>
    <li>Elevando entrambi i membri al quadrato e sostituendo $x_P = \cos\alpha$, $y_P = \sin\alpha$:
    $$\cos^2\alpha + \sin^2\alpha = 1.$$</li>
    <li>Poiché vale per ogni punto della circonferenza, l'identità è valida in <strong>tutti</strong> i quadranti e anche per gli angoli quadrantali. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Identità $1 + \tan^2\alpha = \dfrac{1}{\cos^2\alpha}$</div>
  <p>Supponiamo $\cos\alpha \neq 0$, cioè $\alpha \neq \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$), in modo che sia $\tan\alpha$ sia $\frac{1}{\cos^2\alpha}$ siano ben definiti.</p>
  <ol>
    <li>Partiamo dalla prima relazione fondamentale $\sin^2\alpha + \cos^2\alpha = 1$.</li>
    <li>Dividiamo ogni termine per $\cos^2\alpha$ (lecito perché $\cos^2\alpha \gt 0$):
    $$\frac{\sin^2\alpha}{\cos^2\alpha} + \frac{\cos^2\alpha}{\cos^2\alpha} = \frac{1}{\cos^2\alpha}.$$</li>
    <li>Poiché $\dfrac{\sin^2\alpha}{\cos^2\alpha} = \left(\dfrac{\sin\alpha}{\cos\alpha}\right)^2 = \tan^2\alpha$ e $\dfrac{\cos^2\alpha}{\cos^2\alpha} = 1$, otteniamo:
    $$1 + \tan^2\alpha = \frac{1}{\cos^2\alpha}.$$
    Analogamente, dividendo per $\sin^2\alpha$ (per $\alpha \neq k\pi$) si ottiene $1 + \cot^2\alpha = \dfrac{1}{\sin^2\alpha}$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Calcolo di un'espressione con angoli notevoli</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il valore esatto di $E = 2\sin\dfrac{\pi}{3}\cos\dfrac{\pi}{6} - \tan^2\dfrac{\pi}{4} + 3\cos\pi$.</p>
    <ol class="step-list">
      <li>Sostituiamo ciascun valore notevole: $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$, $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$, $\tan\frac{\pi}{4} = 1$, $\cos\pi = -1$.</li>
      <li>Eseguiamo i prodotti e le potenze:
      $$E = 2 \cdot \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{3}}{2} - (1)^2 + 3\cdot(-1) = \frac{3}{2} - 1 - 3.$$</li>
      <li>Sommiamo le frazioni: $E = \frac{3}{2} - 4 = \frac{3 - 8}{2} = -\dfrac{5}{2}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Ricavare $\sin\alpha$ e $\cos\alpha$ conoscendo $\tan\alpha$ e il quadrante</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Sapendo che $\tan\alpha = -\dfrac{5}{12}$ e che $\dfrac{3\pi}{2} \lt \alpha \lt 2\pi$, calcola $\cos\alpha$ e $\sin\alpha$.</p>
    <ol class="step-list">
      <li>L'angolo $\alpha$ appartiene al <strong>IV quadrante</strong>, quindi $\cos\alpha \gt 0$ e $\sin\alpha \lt 0$.</li>
      <li>Usiamo l'identità $1 + \tan^2\alpha = \dfrac{1}{\cos^2\alpha}$:
      $$\frac{1}{\cos^2\alpha} = 1 + \left(-\frac{5}{12}\right)^2 = 1 + \frac{25}{144} = \frac{169}{144} \implies \cos^2\alpha = \frac{144}{169}.$$</li>
      <li>Estraiamo la radice scegliendo il segno <strong>positivo</strong> (IV quadrante): $\cos\alpha = +\dfrac{12}{13}$.</li>
      <li>Ricaviamo $\sin\alpha$ dalla seconda relazione fondamentale:
      $$\sin\alpha = \tan\alpha \cdot \cos\alpha = \left(-\frac{5}{12}\right)\cdot\frac{12}{13} = -\frac{5}{13}.$$
      <em>Verifica:</em> $\left(\frac{12}{13}\right)^2 + \left(-\frac{5}{13}\right)^2 = \frac{144+25}{169} = 1$ e $\sin\alpha \lt 0$ (coerente col IV quadrante).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Semplificazione di un'espressione letterale (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per ogni $\alpha$ in cui è definita, semplifica l'espressione $F = \dfrac{\sin^2\alpha}{1 - \cos\alpha} - \cos\alpha$.</p>
    <ol class="step-list">
      <li>Condizione di esistenza: $1 - \cos\alpha \neq 0 \iff \cos\alpha \neq 1 \iff \alpha \neq 2k\pi$.</li>
      <li>Sostituiamo $\sin^2\alpha = 1 - \cos^2\alpha$ (dalla prima relazione fondamentale) e scomponiamo come differenza di quadrati:
      $$\frac{1 - \cos^2\alpha}{1 - \cos\alpha} - \cos\alpha = \frac{(1 - \cos\alpha)(1 + \cos\alpha)}{1 - \cos\alpha} - \cos\alpha.$$</li>
      <li>Poiché $1 - \cos\alpha \neq 0$, semplifichiamo il fattore comune:
      $$F = (1 + \cos\alpha) - \cos\alpha = 1.$$
      L'espressione vale costantemente $1$ per ogni $\alpha \neq 2k\pi$!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 280" width="700" height="280" role="img" aria-label="Raccordo tra triangolo rettangolo e circonferenza goniometrica tramite similitudine">
    <!-- Left: Right Triangle -->
    <text x="175" y="28" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Triangolo rettangolo (0 &lt; α &lt; π/2)</text>
    <!-- Triangle vertices: A(55,220), C(275,220), B(275,90) -->
    <polygon points="55,220 275,220 275,90" fill="rgba(88, 166, 255, 0.08)" stroke="none"></polygon>
    <!-- Sides colored -->
    <line x1="55" y1="220" x2="275" y2="220" stroke="#58a6ff" stroke-width="3"></line>
    <line x1="275" y1="220" x2="275" y2="90" stroke="#3fb950" stroke-width="3"></line>
    <line x1="55" y1="220" x2="275" y2="90" stroke="#d2a8ff" stroke-width="3"></line>
    <!-- Right angle -->
    <polyline points="262,220 262,207 275,207" fill="none" stroke="#c9d1d9" stroke-width="1.5"></polyline>
    <!-- Angle alpha -->
    <path d="M 102 220 A 47 47 0 0 0 95.4 196.1" fill="none" stroke="#e3b341" stroke-width="2"></path>
    <text x="112" y="210" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341">α</text>
    <!-- Vertex dots -->
    <circle cx="55" cy="220" r="3.5" fill="#e6edf3"></circle>
    <circle cx="275" cy="220" r="3.5" fill="#e6edf3"></circle>
    <circle cx="275" cy="90" r="3.5" fill="#e6edf3"></circle>
    <!-- Labels -->
    <text x="44" y="236" font-family="system-ui, sans-serif" font-size="12.5" fill="#c9d1d9">A</text>
    <text x="278" y="236" font-family="system-ui, sans-serif" font-size="12.5" fill="#c9d1d9">C</text>
    <text x="278" y="84" font-family="system-ui, sans-serif" font-size="12.5" fill="#c9d1d9">B</text>
    <text x="165" y="242" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">b = cateto adiacente</text>
    <text x="285" y="155" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">a =</text>
    <text x="285" y="170" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950">opposto</text>
    <text x="148" y="138" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="end">c = ipotenusa</text>
    <text x="175" y="266" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">sin α = a/c · cos α = b/c · tan α = a/b</text>

    <!-- Similarity arrow -->
    <text x="368" y="148" font-family="system-ui, sans-serif" font-size="11.5" fill="#e3b341" text-anchor="middle">scala 1/c</text>
    <line x1="342" y1="158" x2="394" y2="158" stroke="#e3b341" stroke-width="2"></line>
    <polygon points="398,158 389,153 389,163" fill="#e3b341"></polygon>
    <text x="368" y="176" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">triangoli simili</text>

    <!-- Right: Unit circle triangle -->
    <text x="545" y="28" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Ipotenusa unitaria (c = 1)</text>
    <line x1="425" y1="220" x2="665" y2="220" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="465" y1="245" x2="465" y2="58" stroke="#8b949e" stroke-width="1.3"></line>
    <!-- Quarter circle + dashed rest -->
    <path d="M 605 220 A 140 140 0 0 0 465 80" fill="none" stroke="#c9d1d9" stroke-width="1.8"></path>
    <!-- Angle matching atan(130/220) = 30.58°: cos=0.861, sin=0.509 -->
    <!-- P = (465 + 120.5, 220 - 71.2) = (585.5, 148.8) -->
    <polygon points="465,220 585.5,220 585.5,148.8" fill="rgba(63, 185, 80, 0.09)" stroke="none"></polygon>
    <line x1="465" y1="220" x2="585.5" y2="220" stroke="#58a6ff" stroke-width="3.5"></line>
    <line x1="585.5" y1="220" x2="585.5" y2="148.8" stroke="#3fb950" stroke-width="3.5"></line>
    <line x1="465" y1="220" x2="585.5" y2="148.8" stroke="#d2a8ff" stroke-width="3"></line>
    <polyline points="575.5,220 575.5,210 585.5,210" fill="none" stroke="#c9d1d9" stroke-width="1.3"></polyline>
    <path d="M 500 220 A 35 35 0 0 0 495.1 202.2" fill="none" stroke="#e3b341" stroke-width="2"></path>
    <text x="506" y="211" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">α</text>
    <circle cx="465" cy="220" r="3.5" fill="#e6edf3"></circle>
    <circle cx="585.5" cy="148.8" r="4" fill="#d2a8ff"></circle>
    <text x="525" y="238" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">b/c = cos α</text>
    <text x="593" y="186" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">a/c = sin α</text>
    <text x="515" y="168" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="end">r = 1</text>
    <text x="592" y="140" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff">P(cos α, sin α)</text>
    <text x="545" y="266" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">La circonferenza estende α a tutto ℝ</text>
  </svg>
  <div class="visual-caption">Figura 1 — Raccordo tra triangolo rettangolo di ipotenusa $c$ e triangolo simile di ipotenusa $1$ inscritto nella circonferenza goniometrica.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Scegliere sempre la radice positiva in $\cos\alpha = \sqrt{1 - \sin^2\alpha}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> sapendo $\sin\alpha = \frac{3}{5}$ con $\alpha$ nel II quadrante, scrivere $\cos\alpha = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la radice quadrata aritmetica restituisce sempre un numero non negativo, ma l'equazione $\cos^2\alpha = \frac{16}{25}$ ha due soluzioni: $\pm\frac{4}{5}$. Nel II quadrante il coseno è negativo!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre il quadrante prima di togliere il segno $\pm$: qui $\cos\alpha = -\frac{4}{5}$ (e di conseguenza $\tan\alpha = -\frac{3}{4}$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere $\sin^2\alpha$ con $\sin(\alpha^2)$ o $\sin(2\alpha)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> valutare $\sin^2\left(\frac{\pi}{6}\right)$ come $\sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}$ oppure pensare che $\sin(\alpha + \beta) = \sin\alpha + \sin\beta$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il seno non è una funzione lineare né moltiplicativa; la notazione $\sin^2\alpha$ indica il quadrato del <em>valore</em> del seno, $(\sin\alpha)^2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola prima $\sin\frac{\pi}{6} = \frac{1}{2}$, poi eleva al quadrato: $\sin^2\frac{\pi}{6} = \left(\frac{1}{2}\right)^2 = \frac{1}{4}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scordare che $|\sin\alpha| \le 1$ e $|\cos\alpha| \le 1$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> accettare un risultato come $\cos\alpha = \frac{\sqrt{5}}{2}$ (che vale circa $1{,}12 \gt 1$) oppure pensare che $\sin\alpha = 1{,}5$ abbia soluzione.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le coordinate di un punto su $x^2 + y^2 = 1$ non possono superare $1$ in valore assoluto.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre che $\sin\alpha, \cos\alpha \in [-1, 1]$. Al contrario, $\tan\alpha$ può assumere qualunque valore reale (anche $\tan\alpha = 100$ è perfettamente lecito!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere i valori di $\sin$ e $\cos$ a $30^\circ$ e $60^\circ$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\sin\frac{\pi}{6} = \frac{\sqrt{3}}{2}$ e $\cos\frac{\pi}{6} = \frac{1}{2}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> a $30^\circ$ ($\frac{\pi}{6}$) il punto sulla circonferenza è molto più vicino all'asse $x$ che all'asse $y$, quindi l'ascissa ($\cos$) deve essere più grande dell'ordinata ($\sin$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda che $\frac{\sqrt{3}}{2} \approx 0{,}87 \gt 0{,}5 = \frac{1}{2}$, quindi $\cos 30^\circ = \frac{\sqrt{3}}{2}$ e $\sin 30^\circ = \frac{1}{2}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Per $0 \lt \alpha \lt \frac{\pi}{2}$: $\sin\alpha = \text{opposto}/\text{ipotenusa}$, $\cos\alpha = \text{adiacente}/\text{ipotenusa}$, $\tan\alpha = \text{opposto}/\text{adiacente}$. La circonferenza unitaria estende queste definizioni a tutto $\mathbb{R}$.</li>
    <li>Domini e immagini: $\sin, \cos : \mathbb{R} \to [-1, 1]$; $\tan : \mathbb{R}\setminus\{\frac{\pi}{2}+k\pi\} \to \mathbb{R}$.</li>
    <li>Relazioni fondamentali: $\sin^2\alpha + \cos^2\alpha = 1$, $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$, e $1 + \tan^2\alpha = \frac{1}{\cos^2\alpha}$.</li>
    <li>Quando si calcolano le altre funzioni da una data funzione, il segno di ogni radice è determinato <strong>esclusivamente dal quadrante</strong> di $\alpha$.</li>
    <li>Funzioni reciproche: $\cot\alpha = \frac{\cos\alpha}{\sin\alpha}$, $\sec\alpha = \frac{1}{\cos\alpha}$, $\csc\alpha = \frac{1}{\sin\alpha}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore esatto della seguente espressione:</p><p>$$A = 4\sin\frac{\pi}{6} - 2\cos^2\frac{\pi}{4} + \sqrt{3}\tan\frac{\pi}{6} - \sin\frac{3\pi}{2}$$</p>`,
      answer: String.raw`$A = 3$.`,
      solution: String.raw`
<p>Sostituiamo i valori notevoli: $\sin\frac{\pi}{6} = \frac{1}{2}$, $\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, $\tan\frac{\pi}{6} = \frac{\sqrt{3}}{3}$, $\sin\frac{3\pi}{2} = -1$:</p>
$$A = 4\cdot\frac{1}{2} - 2\cdot\left(\frac{\sqrt{2}}{2}\right)^2 + \sqrt{3}\cdot\frac{\sqrt{3}}{3} - (-1) = 2 - 2\cdot\frac{1}{2} + \frac{3}{3} + 1 = 2 - 1 + 1 + 1 = 3.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>In un triangolo rettangolo $ABC$, retto in $C$, l'ipotenusa misura $AB = 10\text{ cm}$ e $\sin\hat{A} = \dfrac{3}{5}$. Calcola $\cos\hat{A}$, $\tan\hat{A}$ e le lunghezze dei due cateti.</p>`,
      answer: String.raw`$\cos\hat{A} = \frac{4}{5}$, $\tan\hat{A} = \frac{3}{4}$; cateto opposto $BC = 6\text{ cm}$, cateto adiacente $AC = 8\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Poiché $\hat{A}$ è un angolo acuto (I quadrante), $\cos\hat{A} \gt 0$:
  $$\cos\hat{A} = \sqrt{1 - \sin^2\hat{A}} = \sqrt{1 - \frac{9}{25}} = \sqrt{\frac{16}{25}} = \frac{4}{5}.$$</li>
  <li>Dalla seconda relazione fondamentale: $\tan\hat{A} = \dfrac{\sin\hat{A}}{\cos\hat{A}} = \dfrac{3/5}{4/5} = \dfrac{3}{4}$.</li>
  <li>Dalla definizione sul triangolo rettangolo:
  $$BC = AB\sin\hat{A} = 10 \cdot \frac{3}{5} = 6\text{ cm}, \qquad AC = AB\cos\hat{A} = 10 \cdot \frac{4}{5} = 8\text{ cm}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Sapendo che $\cos\alpha = -\dfrac{8}{17}$ e che $\pi \lt \alpha \lt \dfrac{3\pi}{2}$, calcola il valore esatto di $\sin\alpha$, $\tan\alpha$ e $\cot\alpha$.</p>`,
      answer: String.raw`$\sin\alpha = -\frac{15}{17}$, $\tan\alpha = \frac{15}{8}$, $\cot\alpha = \frac{8}{15}$.`,
      solution: String.raw`
<ol>
  <li>Poiché $\pi \lt \alpha \lt \frac{3\pi}{2}$, l'angolo si trova nel <strong>III quadrante</strong>, dove $\sin\alpha \lt 0$ e $\tan\alpha \gt 0$.</li>
  <li>Applichiamo la prima relazione fondamentale scegliendo il segno negativo:
  $$\sin\alpha = -\sqrt{1 - \cos^2\alpha} = -\sqrt{1 - \frac{64}{289}} = -\sqrt{\frac{225}{289}} = -\frac{15}{17}.$$</li>
  <li>Calcoliamo tangente e cotangente:
  $$\tan\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{-15/17}{-8/17} = \frac{15}{8}, \qquad \cot\alpha = \frac{1}{\tan\alpha} = \frac{8}{15}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Per ogni $\alpha$ in cui entrambe le espressioni hanno significato, dimostra che vale l'identità:</p><p>$$\frac{1 + \tan^2\alpha}{\tan^2\alpha} = \frac{1}{\sin^2\alpha}.$$</p>`,
      answer: String.raw`Identità verificata per $\alpha \neq \frac{k\pi}{2}$ ($k\in\mathbb{Z}$).`,
      solution: String.raw`
<ol>
  <li><strong>Condizioni di esistenza:</strong> devono essere non nulli $\cos\alpha$ (per $\tan\alpha$) e $\sin\alpha$ (per $\tan^2\alpha$ a denominatore e $\frac{1}{\sin^2\alpha}$), cioè $\alpha \neq \frac{k\pi}{2}$.</li>
  <li>Trasformiamo il primo membro usando $1 + \tan^2\alpha = \dfrac{1}{\cos^2\alpha}$ e $\tan^2\alpha = \dfrac{\sin^2\alpha}{\cos^2\alpha}$:
  $$\frac{1 + \tan^2\alpha}{\tan^2\alpha} = \frac{1/\cos^2\alpha}{\sin^2\alpha/\cos^2\alpha} = \frac{1}{\cos^2\alpha} \cdot \frac{\cos^2\alpha}{\sin^2\alpha} = \frac{1}{\sin^2\alpha}.$$</li>
  <li>Il primo membro coincide con il secondo membro: l'identità è dimostrata. $\square$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Sapendo che $\sin\alpha + \cos\alpha = \dfrac{1}{2}$, quanto vale il prodotto $\sin\alpha\cos\alpha$?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{1}{4}$` },
        { label: "B", text: String.raw`$-\dfrac{3}{8}$` },
        { label: "C", text: String.raw`$-\dfrac{3}{4}$` },
        { label: "D", text: String.raw`$\dfrac{3}{8}$` },
        { label: "E", text: String.raw`$-\dfrac{1}{2}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Eleviamo al quadrato entrambi i membri dell'uguaglianza $\sin\alpha + \cos\alpha = \frac{1}{2}$:</p>
$$(\sin\alpha + \cos\alpha)^2 = \frac{1}{4} \implies \sin^2\alpha + 2\sin\alpha\cos\alpha + \cos^2\alpha = \frac{1}{4}.$$
<p>Per la prima relazione fondamentale $\sin^2\alpha + \cos^2\alpha = 1$, quindi:</p>
$$1 + 2\sin\alpha\cos\alpha = \frac{1}{4} \implies 2\sin\alpha\cos\alpha = -\frac{3}{4} \implies \sin\alpha\cos\alpha = -\frac{3}{8}.$$
<p>(Controllo di fattibilità: $\sin\alpha\cos\alpha \in [-\frac{1}{2}, \frac{1}{2}]$, e $-\frac{3}{8} = -0{,}375$ è pienamente compatibile.)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($-\frac{3}{4}$):</strong> dimentica di dividere per $2$ il doppio prodotto $2\sin\alpha\cos\alpha$.</li>
    <li><strong>D ($\frac{3}{8}$):</strong> errore di segno spostando $1$ a secondo membro ($\frac{1}{4} - 1 = -\frac{3}{4}$, non $+\frac{3}{4}$).</li>
    <li><strong>A ($\frac{1}{4}$):</strong> eleva al quadrato solo il secondo membro pensando erroneamente che $\sin^2\alpha+\cos^2\alpha$ si elida o che $(\sin+\cos)^2 = \sin\cos$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Se $\tan\alpha = 2$ e $\alpha \in \left(\pi, \dfrac{3\pi}{2}\right)$, qual è il valore esatto di $\sin\alpha + \cos\alpha$?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{3\sqrt{5}}{5}$` },
        { label: "B", text: String.raw`$-\dfrac{3\sqrt{5}}{5}$` },
        { label: "C", text: String.raw`$-\dfrac{\sqrt{5}}{5}$` },
        { label: "D", text: String.raw`$\dfrac{\sqrt{5}}{5}$` },
        { label: "E", text: String.raw`$-3$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Nel III quadrante sia $\sin\alpha$ sia $\cos\alpha$ sono <strong>negativi</strong>, quindi la loro somma deve essere negativa (escludiamo subito A e D).</p>
<p>Calcoliamo $\cos\alpha$ da $1 + \tan^2\alpha = \frac{1}{\cos^2\alpha}$:</p>
$$\frac{1}{\cos^2\alpha} = 1 + 4 = 5 \implies \cos^2\alpha = \frac{1}{5} \implies \cos\alpha = -\frac{1}{\sqrt{5}} = -\frac{\sqrt{5}}{5}.$$
<p>Poi $\sin\alpha = \tan\alpha \cdot \cos\alpha = 2\cdot\left(-\frac{\sqrt{5}}{5}\right) = -\frac{2\sqrt{5}}{5}$. Sommando:</p>
$$\sin\alpha + \cos\alpha = -\frac{2\sqrt{5}}{5} - \frac{\sqrt{5}}{5} = -\frac{3\sqrt{5}}{5}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\frac{3\sqrt{5}}{5}$):</strong> trappola classicissima! Ignora il vincolo del III quadrante e usa solo radici positive.</li>
    <li><strong>C ($-\frac{\sqrt{5}}{5}$):</strong> errore di segno tra i due addendi ($-2 + 1 = -1$ invece di $-2 - 1 = -3$).</li>
    <li><strong>E ($-3$):</strong> dimentica la divisione per $\sqrt{1+\tan^2\alpha} = \sqrt{5}$.</li>
  </ul>
</div>
`
    }
  ]
};
