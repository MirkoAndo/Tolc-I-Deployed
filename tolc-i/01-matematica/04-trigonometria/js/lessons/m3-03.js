window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-03"] = {
  id: "m3-03",
  sections: {
    intro: String.raw`
<p>Le <strong>formule di bisezione</strong> risolvono il problema opposto rispetto alla duplicazione: dato il coseno di un angolo $\alpha$, permettono di calcolare il seno, il coseno e la tangente della sua metà $\dfrac{\alpha}{2}$. Sono indispensabili per calcolare valori esatti come $\sin\dfrac{\pi}{8}$ ($22{,}5^\circ$) o $\cos\dfrac{\pi}{12}$ ($15^\circ$) e per semplificare espressioni in cui compaiono $\sqrt{1 \pm \cos x}$.</p>
<p>Nel TOLC-I le formule di bisezione nascondono una trappola celebre e ricorrente: <strong>il segno $\pm$ davanti alla radice si sceglie guardando il quadrante di $\dfrac{\alpha}{2}$, NON il quadrante di $\alpha$!</strong> Per la tangente esistono inoltre due forme razionali prive di radici e prive di ambiguità di segno che meritano di essere conosciute a fondo.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Ricavare le formule di bisezione di seno, coseno e tangente dalle formule di riduzione del grado.</li>
  <li>Determinare sempre il segno corretto $\pm$ individuando l'intervallo (e quindi il quadrante) in cui cade $\dfrac{\alpha}{2}$.</li>
  <li>Sfruttare le due formule razionali $\tan\frac{\alpha}{2} = \frac{\sin\alpha}{1+\cos\alpha} = \frac{1-\cos\alpha}{\sin\alpha}$ con le rispettive condizioni di esistenza.</li>
  <li>Calcolare valori esatti di angoli dimezzati come $\frac{\pi}{8}$ ($22{,}5^\circ$), $\frac{\pi}{12}$ ($15^\circ$) e $\frac{3\pi}{8}$ ($67{,}5^\circ$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Angoli associati e segni nei quadranti (<a href="#lesson/m1-04">Lezione 1.4</a>), formule di duplicazione e riduzione del grado (<a href="#lesson/m3-02">Lezione 3.2</a>), radicali e razionalizzazione.</p>
`,
    theory: String.raw`
<h3>1. Dalla riduzione del grado alla bisezione</h3>
<p>Nelle formule di riduzione del grado della lezione precedente ($\sin^2\theta = \frac{1 - \cos(2\theta)}{2}$ e $\cos^2\theta = \frac{1 + \cos(2\theta)}{2}$), sostituiamo $\theta = \dfrac{\alpha}{2}$ (così $2\theta = \alpha$) ed estraiamo la radice quadrata:</p>
$$\sin\frac{\alpha}{2} = \pm\sqrt{\frac{1 - \cos\alpha}{2}}, \qquad \cos\frac{\alpha}{2} = \pm\sqrt{\frac{1 + \cos\alpha}{2}}.$$
<p>I radicandi $\frac{1 - \cos\alpha}{2}$ e $\frac{1 + \cos\alpha}{2}$ sono <strong>sempre $\ge 0$</strong> per ogni $\alpha \in \mathbb{R}$, perché $-1 \le \cos\alpha \le 1$. Quindi le radici quadrate esistono sempre senza alcuna restrizione su $\alpha$!</p>

<h3>2. La regola aurea per il segno $\pm$</h3>
<p>A differenza delle funzioni della duplicazione (che non hanno segni $\pm$), qui compare una radice quadrata che impone una scelta esplicita. La regola è rigorosa: <strong>dimezza la doppia disuguaglianza che definisce il quadrante di $\alpha$</strong> per trovare dove cade $\dfrac{\alpha}{2}$.</p>
<p>Ad esempio, se $\pi \lt \alpha \lt \dfrac{3\pi}{2}$ (III quadrante, dove il coseno è negativo), dividendo per $2$ otteniamo:</p>
$$\frac{\pi}{2} \lt \frac{\alpha}{2} \lt \frac{3\pi}{4} \quad \text{(II quadrante!)}.$$
<p>Dunque, in questo esempio, $\sin\frac{\alpha}{2} \gt 0$, $\cos\frac{\alpha}{2} \lt 0$ e $\tan\frac{\alpha}{2} \lt 0$. Nota bene: se invece $\alpha$ è dato con un giro in più (ad esempio $2\pi \lt \alpha \lt \frac{5\pi}{2}$), dimezzando si ottiene $\pi \lt \frac{\alpha}{2} \lt \frac{5\pi}{4}$ (III quadrante, <strong>segni opposti</strong> rispetto al I quadrante!): quando dimezzi un angolo, il numero di giri interi conta!</p>

<h3>3. Le due formule razionali della tangente (senza $\pm$!)</h3>
<p>Dividendo $\sin\frac{\alpha}{2}$ per $\cos\frac{\alpha}{2}$ si ottiene $\tan\frac{\alpha}{2} = \pm\sqrt{\frac{1 - \cos\alpha}{1 + \cos\alpha}}$, che richiede ancora la scelta del segno e $1 + \cos\alpha \neq 0$ (ossia $\alpha \neq \pi + 2k\pi$). Tuttavia, esistono due forme razionali equivalenti che <strong>non contengono radici né doppi segni</strong>:</p>
$$\tan\frac{\alpha}{2} = \frac{\sin\alpha}{1 + \cos\alpha} \quad (\alpha \neq \pi + 2k\pi), \qquad \tan\frac{\alpha}{2} = \frac{1 - \cos\alpha}{\sin\alpha} \quad (\alpha \neq k\pi).$$
<p>Perché il segno viene automaticamente corretto? Perché sia $1 + \cos\alpha \ge 0$ sia $1 - \cos\alpha \ge 0$ non cambiano mai segno! Quindi il segno della frazione coincide automaticamente con il segno di $\sin\alpha$ — che è sempre uguale al segno di $\tan\frac{\alpha}{2}$ (verifica: per $\alpha \in (0, \pi)$, $\sin\alpha \gt 0$ e $\frac{\alpha}{2} \in (0, \frac{\pi}{2}) \implies \tan\frac{\alpha}{2} \gt 0$; per $\alpha \in (\pi, 2\pi)$, $\sin\alpha \lt 0$ e $\frac{\alpha}{2} \in (\frac{\pi}{2}, \pi) \implies \tan\frac{\alpha}{2} \lt 0$!).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Formule di bisezione</div>
  <p>Le <strong>formule di bisezione</strong> esprimono $\sin\frac{\alpha}{2}$, $\cos\frac{\alpha}{2}$ e $\tan\frac{\alpha}{2}$ in funzione delle funzioni goniometriche dell'angolo intero $\alpha$ (in particolare del solo $\cos\alpha$ nelle forme radicali).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule di bisezione di seno e coseno (valide $\forall \alpha \in \mathbb{R}$)</div>
  $$\sin\frac{\alpha}{2} = \pm\sqrt{\frac{1 - \cos\alpha}{2}}, \qquad \cos\frac{\alpha}{2} = \pm\sqrt{\frac{1 + \cos\alpha}{2}}$$
  <p><strong>Segno:</strong> determinato unicamente dal quadrante in cui cade $\dfrac{\alpha}{2}$ (ricavato dividendo per $2$ l'intervallo reale assegnato per $\alpha$).</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Formule di bisezione della tangente (radicali e razionali)</div>
  $$\tan\frac{\alpha}{2} = \pm\sqrt{\frac{1 - \cos\alpha}{1 + \cos\alpha}} = \frac{\sin\alpha}{1 + \cos\alpha} \qquad (\alpha \neq \pi + 2k\pi,\; k \in \mathbb{Z})$$
  $$\tan\frac{\alpha}{2} = \frac{1 - \cos\alpha}{\sin\alpha} \qquad (\alpha \neq k\pi,\; k \in \mathbb{Z})$$
  <p><em>Nota importante sulle CE:</em> la forma $\frac{\sin\alpha}{1+\cos\alpha}$ è definita anche in $\alpha = 2k\pi$ (dove dà correttamente $\tan(k\pi) = 0$), mentre $\frac{1-\cos\alpha}{\sin\alpha}$ esclude anche $\alpha = 2k\pi$ perché $\sin(2k\pi) = 0$ a denominatore! Entrambe escludono $\alpha = \pi + 2k\pi$, dove $\tan\frac{\alpha}{2} = \tan(\frac{\pi}{2}+k\pi)$ non esiste.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Intervallo di $\alpha$</th>
        <th>Intervallo di $\alpha/2$</th>
        <th>Quadrante di $\alpha/2$</th>
        <th>$\sin(\alpha/2)$</th>
        <th>$\cos(\alpha/2)$</th>
        <th>$\tan(\alpha/2)$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$(0, \pi)$ (I e II q.)</td>
        <td>$(0, \frac{\pi}{2})$</td>
        <td><strong>I quadrante</strong></td>
        <td>$+$</td>
        <td>$+$</td>
        <td>$+$</td>
      </tr>
      <tr>
        <td>$(\pi, 2\pi)$ (III e IV q.)</td>
        <td>$(\frac{\pi}{2}, \pi)$</td>
        <td><strong>II quadrante</strong></td>
        <td>$+$</td>
        <td>$-$</td>
        <td>$-$</td>
      </tr>
      <tr>
        <td>$(2\pi, 3\pi)$</td>
        <td>$(\pi, \frac{3\pi}{2})$</td>
        <td><strong>III quadrante</strong></td>
        <td>$-$</td>
        <td>$-$</td>
        <td>$+$</td>
      </tr>
      <tr>
        <td>$(3\pi, 4\pi)$ (o $(-\pi, 0)$)</td>
        <td>$(\frac{3\pi}{2}, 2\pi)$ (o $(-\frac{\pi}{2}, 0)$)</td>
        <td><strong>IV quadrante</strong></td>
        <td>$-$</td>
        <td>$+$</td>
        <td>$-$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formule razionali di $\tan\dfrac{\alpha}{2}$</div>
  <p>Supponiamo $\alpha \neq \pi + 2k\pi$, così $\cos\frac{\alpha}{2} \neq 0$ (e quindi $1 + \cos\alpha = 2\cos^2\frac{\alpha}{2} \neq 0$).</p>
  <ol>
    <li>Moltiplichiamo numeratore e denominatore di $\tan\frac{\alpha}{2} = \dfrac{\sin(\alpha/2)}{\cos(\alpha/2)}$ per $2\cos\frac{\alpha}{2}$ (non nullo!):
    $$\tan\frac{\alpha}{2} = \frac{2\sin\frac{\alpha}{2}\cos\frac{\alpha}{2}}{2\cos^2\frac{\alpha}{2}}.$$</li>
    <li>Applichiamo le formule di duplicazione all'angolo $\frac{\alpha}{2}$: a numeratore $2\sin\frac{\alpha}{2}\cos\frac{\alpha}{2} = \sin\alpha$; a denominatore $2\cos^2\frac{\alpha}{2} = 1 + \cos\alpha$. Si ottiene:
    $$\tan\frac{\alpha}{2} = \frac{\sin\alpha}{1 + \cos\alpha}.$$</li>
    <li>Se inoltre $\sin\alpha \neq 0$ (cioè $\alpha \neq k\pi$), moltiplichiamo numeratore e denominatore per $1 - \cos\alpha$ (sempre non nullo quando $\sin\alpha \neq 0$):
    $$\frac{\sin\alpha(1 - \cos\alpha)}{(1 + \cos\alpha)(1 - \cos\alpha)} = \frac{\sin\alpha(1 - \cos\alpha)}{1 - \cos^2\alpha} = \frac{\sin\alpha(1 - \cos\alpha)}{\sin^2\alpha} = \frac{1 - \cos\alpha}{\sin\alpha}. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Semplificazione di $\sqrt{\dfrac{1 - \cos x}{2}}$ (senza ignorare il modulo!)</div>
  <p>Per la prima formula di bisezione scritta al contrario, $\dfrac{1 - \cos x}{2} = \sin^2\dfrac{x}{2}$. Estraendo la radice quadrata aritmetica di un quadrato compare sempre il <strong>valore assoluto</strong>:</p>
  $$\sqrt{\frac{1 - \cos x}{2}} = \sqrt{\sin^2\frac{x}{2}} = \left|\sin\frac{x}{2}\right|.$$
  <p>Allo stesso modo, $\sqrt{\dfrac{1 + \cos x}{2}} = \left|\cos\dfrac{x}{2}\right|$. Dimenticare il valore assoluto è uno degli errori più frequenti nelle disequazioni e nello studio di funzione al TOLC-I! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Valori esatti di $\sin\dfrac{\pi}{8}$, $\cos\dfrac{\pi}{8}$ e $\tan\dfrac{\pi}{8}$</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il valore esatto di $\sin 22{,}5^\circ$, $\cos 22{,}5^\circ$ e $\tan 22{,}5^\circ$ (cioè $\frac{\alpha}{2} = \frac{\pi}{8}$, quindi $\alpha = \frac{\pi}{4} = 45^\circ$).</p>
    <ol class="step-list">
      <li>Poiché $\frac{\pi}{8}$ appartiene al <strong>I quadrante</strong>, seno, coseno e tangente sono tutti <strong>positivi</strong>. Inoltre $\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$.</li>
      <li>$$\sin\frac{\pi}{8} = +\sqrt{\frac{1 - \frac{\sqrt{2}}{2}}{2}} = \sqrt{\frac{2 - \sqrt{2}}{4}} = \frac{\sqrt{2 - \sqrt{2}}}{2}.$$</li>
      <li>$$\cos\frac{\pi}{8} = +\sqrt{\frac{1 + \frac{\sqrt{2}}{2}}{2}} = \sqrt{\frac{2 + \sqrt{2}}{4}} = \frac{\sqrt{2 + \sqrt{2}}}{2}.$$</li>
      <li>Per la tangente conviene usare la forma razionale $\tan\frac{\alpha}{2} = \dfrac{1 - \cos\alpha}{\sin\alpha}$:
      $$\tan\frac{\pi}{8} = \frac{1 - \frac{\sqrt{2}}{2}}{\frac{\sqrt{2}}{2}} = \frac{2 - \sqrt{2}}{\sqrt{2}} = \frac{\sqrt{2}(2 - \sqrt{2})}{2} = \sqrt{2} - 1!$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Scelta del segno quando $\alpha$ è nel III quadrante</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Sapendo che $\cos\alpha = -\dfrac{7}{25}$ e $\pi \lt \alpha \lt \dfrac{3\pi}{2}$, calcola $\sin\dfrac{\alpha}{2}$, $\cos\dfrac{\alpha}{2}$ e $\tan\dfrac{\alpha}{2}$.</p>
    <ol class="step-list">
      <li>Dividiamo l'intervallo di $\alpha$ per $2$:
      $$\pi \lt \alpha \lt \frac{3\pi}{2} \implies \frac{\pi}{2} \lt \frac{\alpha}{2} \lt \frac{3\pi}{4}.$$
      Quindi $\dfrac{\alpha}{2}$ cade nel <strong>II quadrante</strong>: $\sin\frac{\alpha}{2} \gt 0$, $\cos\frac{\alpha}{2} \lt 0$, $\tan\frac{\alpha}{2} \lt 0$.</li>
      <li>$$\sin\frac{\alpha}{2} = +\sqrt{\frac{1 - \left(-\frac{7}{25}\right)}{2}} = \sqrt{\frac{\frac{32}{25}}{2}} = \sqrt{\frac{16}{25}} = +\frac{4}{5}.$$</li>
      <li>$$\cos\frac{\alpha}{2} = -\sqrt{\frac{1 + \left(-\frac{7}{25}\right)}{2}} = -\sqrt{\frac{\frac{18}{25}}{2}} = -\sqrt{\frac{9}{25}} = -\frac{3}{5}.$$</li>
      <li>$$\tan\frac{\alpha}{2} = \frac{4/5}{-3/5} = -\frac{4}{3}.$$
      <em>Verifica con la forma razionale:</em> nel III q. $\sin\alpha = -\frac{24}{25}$, dunque $\frac{\sin\alpha}{1+\cos\alpha} = \frac{-24/25}{18/25} = -\frac{24}{18} = -\frac{4}{3}$ ✓!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Riconoscere una radicale di bisezione con segno (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per quali valori di $x \in [0, 2\pi]$ l'espressione $\sqrt{1 + \cos x}$ coincide con $-\sqrt{2}\cos\dfrac{x}{2}$?</p>
    <ol class="step-list">
      <li>Usando la bisezione del coseno: $1 + \cos x = 2\cos^2\dfrac{x}{2}$.</li>
      <li>Estraendo la radice aritmetica (con il valore assoluto obbligatorio!):
      $$\sqrt{1 + \cos x} = \sqrt{2\cos^2\frac{x}{2}} = \sqrt{2}\left|\cos\frac{x}{2}\right|.$$</li>
      <li>Affinché $\left|\cos\frac{x}{2}\right| = -\cos\frac{x}{2}$, occorre e basta che $\cos\dfrac{x}{2} \le 0$.</li>
      <li>Poiché $x \in [0, 2\pi]$, si ha $\frac{x}{2} \in [0, \pi]$. Il coseno è $\le 0$ su $\left[\frac{\pi}{2}, \pi\right]$, cioè per $\pi \le x \le 2\pi$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 285" width="700" height="285" role="img" aria-label="Effetto del dimezzamento di un angolo dal III quadrante al II quadrante sulla circonferenza goniometrica">
    <!-- Left Circle: alpha in (pi, 3pi/2) -->
    <text x="175" y="25" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Angolo α nel III quadrante</text>
    <line x1="65" y1="150" x2="285" y2="150" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="175" y1="260" x2="175" y2="42" stroke="#8b949e" stroke-width="1.3"></line>
    <circle cx="175" cy="150" r="88" fill="none" stroke="#c9d1d9" stroke-width="1.5"></circle>
    <!-- Highlight Q3 arc (180° to 270°) -->
    <path d="M 175 150 L 87 150 A 88 88 0 0 0 175 238 Z" fill="rgba(247, 129, 102, 0.16)" stroke="none"></path>
    <path d="M 87 150 A 88 88 0 0 0 175 238" fill="none" stroke="#f78166" stroke-width="4.5"></path>
    <text x="122" y="198" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">α ∈ (π, 3π/2)</text>
    <text x="122" y="214" font-family="system-ui, sans-serif" font-size="10.5" fill="#c9d1d9" text-anchor="middle">cos α &lt; 0</text>
    <text x="175" y="274" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">sin α &lt; 0 · cos α &lt; 0 · tan α &gt; 0</text>

    <!-- Middle arrow -->
    <text x="350" y="138" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e3b341" text-anchor="middle">dividi per 2</text>
    <line x1="312" y1="150" x2="388" y2="150" stroke="#e3b341" stroke-width="2.5"></line>
    <polygon points="393,150 383,144 383,156" fill="#e3b341"></polygon>
    <text x="350" y="170" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">il quadrante cambia!</text>

    <!-- Right Circle: alpha/2 in (pi/2, 3pi/4) -->
    <text x="525" y="25" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Angolo α/2 nel II quadrante</text>
    <line x1="415" y1="150" x2="635" y2="150" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="525" y1="260" x2="525" y2="42" stroke="#8b949e" stroke-width="1.3"></line>
    <circle cx="525" cy="150" r="88" fill="none" stroke="#c9d1d9" stroke-width="1.5"></circle>
    <!-- Highlight arc (90° to 135°): (525, 62) to (525-62.2, 150-62.2)=(462.8, 87.8) -->
    <path d="M 525 150 L 525 62 A 88 88 0 0 0 462.8 87.8 Z" fill="rgba(63, 185, 80, 0.20)" stroke="none"></path>
    <path d="M 525 62 A 88 88 0 0 0 462.8 87.8" fill="none" stroke="#3fb950" stroke-width="4.5"></path>
    <line x1="525" y1="150" x2="462.8" y2="87.8" stroke="#3fb950" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <text x="488" y="54" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">α/2 ∈ (π/2, 3π/4)</text>
    <text x="458" y="136" font-family="system-ui, sans-serif" font-size="10.5" fill="#c9d1d9" text-anchor="end">sin(α/2) &gt; 0</text>
    <text x="458" y="122" font-family="system-ui, sans-serif" font-size="10.5" fill="#f78166" text-anchor="end">cos(α/2) &lt; 0</text>
    <text x="525" y="274" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950" text-anchor="middle">sin &gt; 0 (+) · cos &lt; 0 (−) · tan &lt; 0 (−)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Dimezzare $\alpha \in (\pi, \frac{3\pi}{2})$ sposta l'angolo nel II quadrante ($\frac{\pi}{2}, \frac{3\pi}{4}$): il segno davanti alla radice si decide sempre sull'arco di $\frac{\alpha}{2}$!</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Scegliere il segno $\pm$ guardando il quadrante di $\alpha$ invece di $\dfrac{\alpha}{2}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> con $\pi \lt \alpha \lt \frac{3\pi}{2}$, scrivere $\sin\frac{\alpha}{2} = -\sqrt{\frac{1-\cos\alpha}{2}}$ «perché nel III quadrante il seno è negativo».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la funzione che stiamo calcolando è $\sin\!\left(\frac{\alpha}{2}\right)$, non $\sin\alpha$! Quando $\alpha$ è nel III quadrante, $\frac{\alpha}{2}$ è nel II quadrante, dove il seno è <strong>positivo</strong>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi sempre esplicitamente la disuguaglianza di $\alpha$, dividila per $2$ e leggi i segni sul quadrante di $\frac{\alpha}{2}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare i segni $+$ e $-$ tra $\sin\frac{\alpha}{2}$ e $\cos\frac{\alpha}{2}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\sin\frac{\alpha}{2} = \pm\sqrt{\frac{1+\cos\alpha}{2}}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> controlla subito in $\alpha = 0$ ($\cos 0 = 1$): $\sin 0$ deve valere $0$, quindi al numeratore ci vuole $1 - 1 = 0$, non $1 + 1 = 2$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda: $\sin\frac{\alpha}{2}$ ha il <strong>meno</strong> ($1 - \cos\alpha$), $\cos\frac{\alpha}{2}$ ha il <strong>più</strong> ($1 + \cos\alpha$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere $\sin\frac{\alpha}{2} = \frac{1}{2}\sin\alpha$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> semplificare $\sin 15^\circ = \frac{1}{2}\sin 30^\circ = \frac{1}{4}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\sin 15^\circ = \frac{\sqrt{6}-\sqrt{2}}{4} \approx 0{,}2588 \neq 0{,}25$. La differenza è piccola vicino a $0$, ma enorme per $\alpha = 180^\circ$: $\sin 90^\circ = 1$, mentre $\frac{1}{2}\sin 180^\circ = 0$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> applica sempre la formula di bisezione (o quella di sottrazione per $15^\circ = 45^\circ - 30^\circ$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare il numero di giri interi in $\alpha$ quando si dimezza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> credere che $\cos\frac{\alpha+2\pi}{2} = \cos\frac{\alpha}{2}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> dimezzando $2\pi$ si ottiene $\pi$ (non $2\pi$!), quindi $\cos\!\left(\frac{\alpha}{2} + \pi\right) = -\cos\frac{\alpha}{2}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> non eliminare $2\pi$ da $\alpha$ prima di applicare la bisezione: dimezza prima l'intervallo effettivamente assegnato per $\alpha$!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$\sin\dfrac{\alpha}{2} = \pm\sqrt{\dfrac{1 - \cos\alpha}{2}}$ e $\cos\dfrac{\alpha}{2} = \pm\sqrt{\dfrac{1 + \cos\alpha}{2}}$ (valide per ogni $\alpha \in \mathbb{R}$).</li>
    <li>Il segno $\pm$ davanti alla radice si sceglie <strong>esclusivamente in base al quadrante di $\dfrac{\alpha}{2}$</strong> (ottenuto dividendo per $2$ l'intervallo dato per $\alpha$).</li>
    <li>Per la tangente: $\tan\dfrac{\alpha}{2} = \pm\sqrt{\dfrac{1-\cos\alpha}{1+\cos\alpha}} = \dfrac{\sin\alpha}{1+\cos\alpha}$ ($\alpha \neq \pi+2k\pi$) oppure $\dfrac{1-\cos\alpha}{\sin\alpha}$ ($\alpha \neq k\pi$). Le forme razionali danno già il segno corretto!</li>
    <li>Attenzione: $\sqrt{\frac{1-\cos x}{2}} = |\sin\frac{x}{2}|$ e $\sqrt{\frac{1+\cos x}{2}} = |\cos\frac{x}{2}|$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Sapendo che $\cos\alpha = \dfrac{1}{3}$ e $0 \lt \alpha \lt \dfrac{\pi}{2}$, calcola il valore esatto di $\sin\dfrac{\alpha}{2}$, $\cos\dfrac{\alpha}{2}$ e $\tan\dfrac{\alpha}{2}$.</p>`,
      answer: String.raw`$\sin\frac{\alpha}{2} = \frac{\sqrt{3}}{3}$, $\cos\frac{\alpha}{2} = \frac{\sqrt{6}}{3}$, $\tan\frac{\alpha}{2} = \frac{\sqrt{2}}{2}$.`,
      solution: String.raw`
<ol>
  <li>$0 \lt \frac{\alpha}{2} \lt \frac{\pi}{4}$ (I quadrante): tutte le funzioni sono <strong>positive</strong>.</li>
  <li>$\sin\frac{\alpha}{2} = +\sqrt{\frac{1 - 1/3}{2}} = \sqrt{\frac{2/3}{2}} = \sqrt{\frac{1}{3}} = \dfrac{\sqrt{3}}{3}$.</li>
  <li>$\cos\frac{\alpha}{2} = +\sqrt{\frac{1 + 1/3}{2}} = \sqrt{\frac{4/3}{2}} = \sqrt{\frac{2}{3}} = \dfrac{\sqrt{6}}{3}$.</li>
  <li>$\tan\frac{\alpha}{2} = \dfrac{\sin(\alpha/2)}{\cos(\alpha/2)} = \dfrac{1/\sqrt{3}}{\sqrt{2}/\sqrt{3}} = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Usando le formule di bisezione (con $\alpha = \frac{\pi}{6} = 30^\circ$), calcola il valore esatto di $\cos 15^\circ$ e $\tan 15^\circ$.</p>`,
      answer: String.raw`$\cos 15^\circ = \dfrac{\sqrt{2+\sqrt{3}}}{2}$, $\tan 15^\circ = 2 - \sqrt{3}$.`,
      solution: String.raw`
<ol>
  <li>$15^\circ$ è nel I quadrante (tutti positivi), e $\cos 30^\circ = \frac{\sqrt{3}}{2}$, $\sin 30^\circ = \frac{1}{2}$.</li>
  <li>$$\cos 15^\circ = +\sqrt{\frac{1 + \frac{\sqrt{3}}{2}}{2}} = \sqrt{\frac{2 + \sqrt{3}}{4}} = \frac{\sqrt{2+\sqrt{3}}}{2}.$$
  (<em>Nota:</em> questo radicale doppio equivale esattamente a $\frac{\sqrt{6}+\sqrt{2}}{4}$ trovato con la sottrazione! Prova a elevare al quadrato entrambi: ottieni $\frac{2+\sqrt{3}}{4}$!)</li>
  <li>Usando la forma razionale $\tan\frac{\alpha}{2} = \dfrac{1-\cos\alpha}{\sin\alpha}$:
  $$\tan 15^\circ = \frac{1 - \frac{\sqrt{3}}{2}}{\frac{1}{2}} = 2 - \sqrt{3}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Sapendo che $\sin\alpha = -\dfrac{4}{5}$ e $\dfrac{3\pi}{2} \lt \alpha \lt 2\pi$, calcola $\sin\dfrac{\alpha}{2}$, $\cos\dfrac{\alpha}{2}$ e $\tan\dfrac{\alpha}{2}$.</p>`,
      answer: String.raw`$\sin\frac{\alpha}{2} = \frac{\sqrt{5}}{5}$, $\cos\frac{\alpha}{2} = -\frac{2\sqrt{5}}{5}$, $\tan\frac{\alpha}{2} = -\frac{1}{2}$.`,
      solution: String.raw`
<ol>
  <li>Dimezziamo l'intervallo: $\frac{3\pi}{4} \lt \frac{\alpha}{2} \lt \pi$ (<strong>II quadrante!</strong>). Quindi $\sin\frac{\alpha}{2} \gt 0$, $\cos\frac{\alpha}{2} \lt 0$, $\tan\frac{\alpha}{2} \lt 0$.</li>
  <li>Poiché $\alpha$ è nel IV q., $\cos\alpha = +\sqrt{1 - \frac{16}{25}} = +\dfrac{3}{5}$.</li>
  <li>$\sin\frac{\alpha}{2} = +\sqrt{\frac{1 - 3/5}{2}} = \sqrt{\frac{1}{5}} = \dfrac{\sqrt{5}}{5}$.</li>
  <li>$\cos\frac{\alpha}{2} = -\sqrt{\frac{1 + 3/5}{2}} = -\sqrt{\frac{4}{5}} = -\dfrac{2\sqrt{5}}{5}$.</li>
  <li>$\tan\frac{\alpha}{2} = \dfrac{\sin\alpha}{1+\cos\alpha} = \dfrac{-4/5}{1+3/5} = \dfrac{-4/5}{8/5} = -\dfrac{1}{2}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Calcola il valore esatto di $\cos\dfrac{5\pi}{8}$ ($112{,}5^\circ$) e verifica la coerenza del segno.</p>`,
      answer: String.raw`$\cos\dfrac{5\pi}{8} = -\dfrac{\sqrt{2 - \sqrt{2}}}{2}$.`,
      solution: String.raw`
<ol>
  <li>Riconosciamo $\dfrac{5\pi}{8} = \dfrac{5\pi/4}{2}$, quindi $\alpha = \dfrac{5\pi}{4}$ ($225^\circ$, III quadrante), dove $\cos\dfrac{5\pi}{4} = -\dfrac{\sqrt{2}}{2}$.</li>
  <li>Poiché $\frac{\pi}{2} \lt \frac{5\pi}{8} \lt \pi$, l'angolo metà è nel <strong>II quadrante</strong>, quindi $\cos\frac{5\pi}{8} \lt 0$.</li>
  <li>$$\cos\frac{5\pi}{8} = -\sqrt{\frac{1 + \left(-\frac{\sqrt{2}}{2}\right)}{2}} = -\sqrt{\frac{2 - \sqrt{2}}{4}} = -\frac{\sqrt{2 - \sqrt{2}}}{2}.$$
  (Controllo rapido: $\frac{5\pi}{8} = \frac{\pi}{2} + \frac{\pi}{8}$, dunque $\cos\frac{5\pi}{8} = -\sin\frac{\pi}{8} = -\frac{\sqrt{2-\sqrt{2}}}{2}$ ✓!)</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Sia $\alpha$ un angolo tale che $2\pi \lt \alpha \lt 3\pi$ e $\cos\alpha = -\dfrac{1}{2}$. Quanto vale $\cos\dfrac{\alpha}{2}$?</p>`,
      options: [
        { label: "A", text: String.raw`$+\dfrac{1}{2}$` },
        { label: "B", text: String.raw`$-\dfrac{1}{2}$` },
        { label: "C", text: String.raw`$+\dfrac{\sqrt{3}}{2}$` },
        { label: "D", text: String.raw`$-\dfrac{\sqrt{3}}{2}$` },
        { label: "E", text: String.raw`$0$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Dimezziamo con attenzione l'intervallo reale assegnato per $\alpha$:</p>
$$2\pi \lt \alpha \lt 3\pi \implies \pi \lt \frac{\alpha}{2} \lt \frac{3\pi}{2} \quad \text{(III quadrante!)}.$$
<p>Nel III quadrante il coseno è <strong>negativo</strong>! Applichiamo dunque la bisezione con il segno meno:</p>
$$\cos\frac{\alpha}{2} = -\sqrt{\frac{1 + \left(-\frac{1}{2}\right)}{2}} = -\sqrt{\frac{1/2}{2}} = -\sqrt{\frac{1}{4}} = -\frac{1}{2}.$$
<p>(Verifica esatta: in $(2\pi, 3\pi)$ si ha $\alpha = \frac{8\pi}{3}$, quindi $\frac{\alpha}{2} = \frac{4\pi}{3}$, e $\cos\frac{4\pi}{3} = -\frac{1}{2}$!)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($+\frac{1}{2}$):</strong> trappola mortale! Chi toglie il giro $2\pi$ prima di dimezzare crede che $\alpha \in (0, \pi) \implies \frac{\alpha}{2} \in (0, \frac{\pi}{2})$ e sbaglia il segno.</li>
    <li><strong>C e D ($\pm\frac{\sqrt{3}}{2}$):</strong> scambiano la formula del coseno ($1+\cos\alpha$) con quella del seno ($1-\cos\alpha$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti espressioni è identicamente uguale a $\tan\dfrac{x}{2}$ per ogni $x$ in cui entrambi i membri sono definiti?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{1 + \cos x}{\sin x}$` },
        { label: "B", text: String.raw`$\dfrac{1 - \cos x}{\sin x}$` },
        { label: "C", text: String.raw`$\dfrac{\cos x}{1 - \sin x}$` },
        { label: "D", text: String.raw`$\dfrac{\sin x}{1 - \cos x}$` },
        { label: "E", text: String.raw`$\dfrac{1}{2}\tan x$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>La formula razionale corretta è $\tan\dfrac{x}{2} = \dfrac{1 - \cos x}{\sin x}$ (valida per $x \neq k\pi$). Testiamo con $x = \frac{\pi}{3}$ ($\frac{x}{2} = \frac{\pi}{6}$, $\tan\frac{\pi}{6} = \frac{\sqrt{3}}{3}$):</p>
$$\frac{1 - \cos\frac{\pi}{3}}{\sin\frac{\pi}{3}} = \frac{1 - \frac{1}{2}}{\frac{\sqrt{3}}{2}} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}. \quad \checkmark$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\frac{1+\cos x}{\sin x}$):</strong> è in realtà $\cot\frac{x}{2}$ (cioè il reciproco di $\tan\frac{x}{2}$; per $x = \frac{\pi}{3}$ dà $\sqrt{3}$).</li>
    <li><strong>D ($\frac{\sin x}{1-\cos x}$):</strong> è anch'essa $\cot\frac{x}{2}$!</li>
    <li><strong>C:</strong> per $x = \frac{\pi}{3}$ dà $\frac{1/2}{1 - \sqrt{3}/2} \neq \frac{\sqrt{3}}{3}$.</li>
    <li><strong>E:</strong> errore di linearità ($\frac{1}{2}\tan\frac{\pi}{3} = \frac{\sqrt{3}}{2} \neq \frac{\sqrt{3}}{3}$).</li>
  </ul>
</div>
`
    }
  ]
};
