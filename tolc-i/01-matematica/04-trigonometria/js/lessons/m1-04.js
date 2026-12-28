window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-04"] = {
  id: "m1-04",
  sections: {
    intro: String.raw`
<p>Imparare a memoria una tabella di 16 angoli notevoli è lento e fonte continua di errori. Con gli <strong>angoli associati</strong> basta conoscere i tre angoli del primo quadrante ($\frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}$) per ricavare istantaneamente il seno, il coseno e la tangente di qualsiasi angolo — anche negativo o molto grande come $\frac{17\pi}{6}$ o $-240^\circ$ — e per semplificare espressioni come $\sin(\pi - x) + \cos\left(\frac{\pi}{2} + x\right)$.</p>
<p>Questa lezione integra il percorso goniometrico offrendo un <strong>metodo visivo universale</strong> basato sulle simmetrie della circonferenza goniometrica: nessuna formula va imparata meccanicamente se sai leggere quale asse fa da specchio.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Ricavare per simmetria le formule degli angoli opposti ($-\alpha$), supplementari ($\pi - \alpha$), che differiscono di $\pi$ ($\pi + \alpha$) ed esplementari ($2\pi - \alpha$).</li>
  <li>Ricavare per simmetria rispetto alla bisettrice $y = x$ le formule per gli angoli complementari ($\frac{\pi}{2} - \alpha$) e di conseguenza $\frac{\pi}{2} + \alpha$ e $\frac{3\pi}{2} \pm \alpha$.</li>
  <li>Applicare la regola generale (asse orizzontale mantiene la funzione, asse verticale scambia $\sin \leftrightarrow \cos$) per semplificare qualunque angolo composto.</li>
  <li>Ridurre al primo quadrante angoli negativi o maggiori di $2\pi$ in modo rapido e privo di errori di segno.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Radianti e angoli coterminali (<a href="#lesson/m1-01">Lezione 1.1</a>), circonferenza goniometrica e segni nei quadranti (<a href="#lesson/m1-02">Lezione 1.2</a>), valori notevoli di seno, coseno e tangente (<a href="#lesson/m1-03">Lezione 1.3</a>).</p>
`,
    theory: String.raw`
<h3>1. L'idea chiave: le simmetrie sulla circonferenza goniometrica</h3>
<p>Per capire gli angoli associati si immagina provvisoriamente $\alpha$ come un <strong>piccolo angolo acuto</strong> del primo quadrante (es. $\alpha = 20^\circ$, così è facile distinguere a colpo d'occhio la coordinata più lunga da quella più corta!). Le identità che si ottengono risultano poi vere per <em>qualsiasi</em> $\alpha \in \mathbb{R}$, indipendentemente dal quadrante reale di $\alpha$.</p>

<h3>2. Simmetrie rispetto agli assi e all'origine (la funzione NON cambia)</h3>
<p>Quando si somma o sottrae $\alpha$ a un multiplo di $\pi$ ($0, \pi, 2\pi$, cioè gli angoli che stanno sull'<strong>asse orizzontale</strong> $x$), il triangolo rettangolo di riferimento resta appoggiato all'asse $x$: l'ascissa resta in modulo $\cos\alpha$ e l'ordinata resta in modulo $\sin\alpha$. Cambiano solo eventualmente i segni:</p>
<ul>
  <li><strong>Angoli opposti ($-\alpha$, o esplementari $2\pi - \alpha$):</strong> simmetria rispetto all'<em>asse $x$</em>. L'ascissa non cambia, l'ordinata si oppone: $\cos(-\alpha) = \cos\alpha$ (funzione <strong>pari</strong>) e $\sin(-\alpha) = -\sin\alpha$ (funzione <strong>dispari</strong>). La tangente è dispari: $\tan(-\alpha) = -\tan\alpha$.</li>
  <li><strong>Angoli supplementari ($\pi - \alpha$):</strong> simmetria rispetto all'<em>asse $y$</em>. L'ordinata non cambia, l'ascissa si oppone: $\sin(\pi - \alpha) = \sin\alpha$, $\cos(\pi - \alpha) = -\cos\alpha$, $\tan(\pi - \alpha) = -\tan\alpha$.</li>
  <li><strong>Angoli che differiscono di $\pi$ ($\pi + \alpha$):</strong> simmetria centrale rispetto all'<em>origine $O$</em>. Entrambe le coordinate cambiano segno: $\sin(\pi + \alpha) = -\sin\alpha$, $\cos(\pi + \alpha) = -\cos\alpha$, mentre il loro rapporto resta invariato: $\tan(\pi + \alpha) = \tan\alpha$.</li>
</ul>

<h3>3. Simmetrie legate all'asse verticale ($\frac{\pi}{2} \pm \alpha$, $\frac{3\pi}{2} \pm \alpha$: la funzione CAMBIA)</h3>
<p>Quando invece si somma o sottrae $\alpha$ a $\frac{\pi}{2}$ o $\frac{3\pi}{2}$ (gli angoli sull'<strong>asse verticale</strong> $y$), il triangolo rettangolo di riferimento si appoggia all'asse $y$: rispetto all'angolo $\alpha$ di partenza, il cateto orizzontale e quello verticale si <strong>scambiano di ruolo</strong>! Pertanto:</p>
<ul>
  <li>il seno si trasforma in coseno ($\sin \to \pm\cos$),</li>
  <li>il coseno si trasforma in seno ($\cos \to \pm\sin$),</li>
  <li>la tangente si trasforma in cotangente ($\tan \to \pm\cot = \pm\frac{1}{\tan}$).</li>
</ul>
<p>Come si decide il segno $\pm$? Con una regola di assoluta sicurezza: <strong>fingi $\alpha$ acuto</strong>, individua in quale quadrante cade l'angolo composto (es. $\frac{\pi}{2} + \alpha$ sta nel II quadrante) e assegna il segno che la <em>funzione di partenza</em> ha in quel quadrante. Così $\cos(\frac{\pi}{2}+\alpha)$ ha il segno del coseno nel II quadrante ($-$), quindi $\cos(\frac{\pi}{2}+\alpha) = -\sin\alpha$!</p>

<h3>4. Algoritmo di riduzione al primo quadrante</h3>
<p>Per valutare una funzione goniometrica in un angolo qualunque $\theta$:</p>
<ol>
  <li>Se $\theta$ è negativo o maggiore di $2\pi$, riportalo in $[0, 2\pi)$ aggiungendo o sottraendo multipli interi di $2\pi$ (o di $\pi$ se si tratta di $\tan$).</li>
  <li>Riconosci il quadrante di $\theta$ e riscrivilo come $\pi - \alpha$ (II q.), $\pi + \alpha$ (III q.) oppure $2\pi - \alpha$ (IV q.), con $\alpha \in (0, \frac{\pi}{2})$. (Usare $\pi$ e $2\pi$ è più comodo perché non cambia il nome della funzione!)</li>
  <li>Applica il segno della funzione nel quadrante di $\theta$ e calcola il valore in $\alpha$.</li>
</ol>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Funzioni pari e dispari</div>
  <p>Una funzione $f$ definita su un dominio simmetrico rispetto a $0$ si dice:</p>
  <ul>
    <li><strong>Pari</strong> se $f(-x) = f(x)$ per ogni $x$ nel dominio (grafico simmetrico rispetto all'asse $y$). Tra le goniometriche: $\cos$ (e $\sec$).</li>
    <li><strong>Dispari</strong> se $f(-x) = -f(x)$ per ogni $x$ nel dominio (grafico simmetrico rispetto all'origine $O$). Tra le goniometriche: $\sin$ e $\tan$ (e $\cot, \csc$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Coppie di angoli associati</div>
  <p>Dato un angolo $\alpha$, si dicono <strong>angoli associati</strong> ad $\alpha$ gli angoli $-\alpha$ (<em>opposto</em>), $\frac{\pi}{2}-\alpha$ (<em>complementare</em>), $\frac{\pi}{2}+\alpha$, $\pi-\alpha$ (<em>supplementare</em>), $\pi+\alpha$, $\frac{3\pi}{2}-\alpha$, $\frac{3\pi}{2}+\alpha$ e $2\pi-\alpha$ (<em>esplementare</em>).</p>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Angolo associato $\theta$</th>
        <th>Quadrante (per $\alpha$ acuto)</th>
        <th>$\sin\theta$</th>
        <th>$\cos\theta$</th>
        <th>$\tan\theta$ (dove esiste)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$-\alpha$ oppure $2\pi - \alpha$</td>
        <td>IV q.</td>
        <td>$-\sin\alpha$</td>
        <td>$\cos\alpha$</td>
        <td>$-\tan\alpha$</td>
      </tr>
      <tr>
        <td>$\pi - \alpha$</td>
        <td>II q.</td>
        <td>$\sin\alpha$</td>
        <td>$-\cos\alpha$</td>
        <td>$-\tan\alpha$</td>
      </tr>
      <tr>
        <td>$\pi + \alpha$</td>
        <td>III q.</td>
        <td>$-\sin\alpha$</td>
        <td>$-\cos\alpha$</td>
        <td>$\tan\alpha$</td>
      </tr>
      <tr>
        <td>$\dfrac{\pi}{2} - \alpha$</td>
        <td>I q.</td>
        <td>$\cos\alpha$</td>
        <td>$\sin\alpha$</td>
        <td>$\cot\alpha = \dfrac{1}{\tan\alpha}$</td>
      </tr>
      <tr>
        <td>$\dfrac{\pi}{2} + \alpha$</td>
        <td>II q.</td>
        <td>$\cos\alpha$</td>
        <td>$-\sin\alpha$</td>
        <td>$-\cot\alpha = -\dfrac{1}{\tan\alpha}$</td>
      </tr>
      <tr>
        <td>$\dfrac{3\pi}{2} - \alpha$</td>
        <td>III q.</td>
        <td>$-\cos\alpha$</td>
        <td>$-\sin\alpha$</td>
        <td>$\cot\alpha = \dfrac{1}{\tan\alpha}$</td>
      </tr>
      <tr>
        <td>$\dfrac{3\pi}{2} + \alpha$</td>
        <td>IV q.</td>
        <td>$-\cos\alpha$</td>
        <td>$\sin\alpha$</td>
        <td>$-\cot\alpha = -\dfrac{1}{\tan\alpha}$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regola sintetica universale (validità: $\forall \alpha \in \mathbb{R}$, purché le tangenti/cotangenti esistano)</div>
  <ul>
    <li><strong>Riferimento orizzontale</strong> ($k\pi \pm \alpha$): la funzione <strong>resta la stessa</strong> ($\sin \to \sin$, $\cos \to \cos$, $\tan \to \tan$).</li>
    <li><strong>Riferimento verticale</strong> ($\frac{\pi}{2} + k\pi \pm \alpha$): la funzione <strong>passa alla cofunzione</strong> ($\sin \leftrightarrow \cos$, $\tan \leftrightarrow \cot$).</li>
    <li><strong>Segno:</strong> sempre il segno che la <em>funzione originaria</em> possiede nel quadrante in cui cade l'angolo composto quando si immagina $0 \lt \alpha \lt \frac{\pi}{2}$.</li>
  </ul>
  <p><em>Ambito di esistenza per la tangente:</em> nelle formule con $\cot\alpha = \frac{1}{\tan\alpha}$ si richiede inoltre $\sin\alpha \neq 0$ (cioè $\alpha \neq k\pi$) e $\cos\alpha \neq 0$ (cioè $\alpha \neq \frac{\pi}{2}+k\pi$).</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula degli angoli complementari ($\frac{\pi}{2} - \alpha$)</div>
  <p>Consideriamo il punto $P_\alpha = (x, y) = (\cos\alpha, \sin\alpha)$ sulla circonferenza goniometrica (per comodità con $0 \lt \alpha \lt \frac{\pi}{2}$).</p>
  <ol>
    <li>La retta bisettrice $y = x$ forma un angolo di $\frac{\pi}{4}$ con entrambi gli assi e biseca l'angolo retto del I quadrante.</li>
    <li>Il punto simmetrico di $P_\alpha$ rispetto alla bisettrice $y = x$ ha coordinate scambiate: $P' = (y, x)$.</li>
    <li>Geometricamente, se il raggio $OP_\alpha$ forma un angolo $\alpha$ con il semiasse positivo delle $x$, il suo simmetrico $OP'$ forma lo stesso angolo $\alpha$ con il semiasse positivo delle $y$, dunque un angolo $\frac{\pi}{2} - \alpha$ con il semiasse positivo delle $x$: cioè $P' = P_{\pi/2 - \alpha}$.</li>
    <li>Uguagliando le coordinate di $P_{\pi/2 - \alpha} = (\cos(\frac{\pi}{2}-\alpha), \sin(\frac{\pi}{2}-\alpha))$ con $(y, x) = (\sin\alpha, \cos\alpha)$ si ottiene:
    $$\cos\!\left(\frac{\pi}{2} - \alpha\right) = \sin\alpha, \qquad \sin\!\left(\frac{\pi}{2} - \alpha\right) = \cos\alpha.$$
    (Per gli angoli acuti la stessa proprietà è immediata nel triangolo rettangolo: il cateto opposto ad $\alpha$ è adiacente a $\frac{\pi}{2}-\alpha$.) $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Derivazione di $\frac{\pi}{2} + \alpha$ dagli angoli opposti e complementari</div>
  <p>Una volta note le simmetrie di $-\alpha$ e $\frac{\pi}{2} - \alpha$, non serve una nuova figura per $\frac{\pi}{2} + \alpha$: basta osservare che $\frac{\pi}{2} + \alpha = \frac{\pi}{2} - (-\alpha)$.</p>
  <ol>
    <li>$\sin\!\left(\frac{\pi}{2} + \alpha\right) = \sin\!\left(\frac{\pi}{2} - (-\alpha)\right) = \cos(-\alpha) = \cos\alpha$ (usando la parità del coseno).</li>
    <li>$\cos\!\left(\frac{\pi}{2} + \alpha\right) = \cos\!\left(\frac{\pi}{2} - (-\alpha)\right) = \sin(-\alpha) = -\sin\alpha$ (usando la disparità del seno).</li>
    <li>Dividendo (per $\sin\alpha \neq 0$): $\tan\!\left(\frac{\pi}{2} + \alpha\right) = \dfrac{\cos\alpha}{-\sin\alpha} = -\cot\alpha$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Calcolo esatto tramite riduzione al primo quadrante</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola senza calcolatrice $\sin\dfrac{5\pi}{6}$, $\cos\dfrac{4\pi}{3}$ e $\tan\dfrac{7\pi}{4}$.</p>
    <ol class="step-list">
      <li>$\sin\dfrac{5\pi}{6} = \sin\!\left(\pi - \dfrac{\pi}{6}\right)$: angolo nel II q., dove il seno è positivo $\Rightarrow +\sin\dfrac{\pi}{6} = \dfrac{1}{2}$.</li>
      <li>$\cos\dfrac{4\pi}{3} = \cos\!\left(\pi + \dfrac{\pi}{3}\right)$: angolo nel III q., dove il coseno è negativo $\Rightarrow -\cos\dfrac{\pi}{3} = -\dfrac{1}{2}$.</li>
      <li>$\tan\dfrac{7\pi}{4} = \tan\!\left(2\pi - \dfrac{\pi}{4}\right)$: angolo nel IV q., dove la tangente è negativa $\Rightarrow -\tan\dfrac{\pi}{4} = -1$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Angoli maggiori di $2\pi$ e negativi</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il valore esatto di $E = \cos\!\left(-\dfrac{13\pi}{3}\right) + \sin\!\left(\dfrac{17\pi}{6}\right) - \tan\!\left(\dfrac{15\pi}{4}\right)$.</p>
    <ol class="step-list">
      <li><strong>Primo termine:</strong> per parità $\cos\!\left(-\frac{13\pi}{3}\right) = \cos\!\left(\frac{13\pi}{3}\right)$. Poiché $\frac{13\pi}{3} = 4\pi + \frac{\pi}{3} = 2\cdot 2\pi + \frac{\pi}{3}$, otteniamo $\cos\frac{\pi}{3} = \dfrac{1}{2}$.</li>
      <li><strong>Secondo termine:</strong> $\frac{17\pi}{6} = 2\pi + \frac{5\pi}{6}$. Quindi $\sin\frac{17\pi}{6} = \sin\frac{5\pi}{6} = \sin\!\left(\pi - \frac{\pi}{6}\right) = \sin\frac{\pi}{6} = \dfrac{1}{2}$.</li>
      <li><strong>Terzo termine:</strong> ricordiamo che la tangente ha periodo $\pi$! Quindi $\frac{15\pi}{4} = 4\pi - \frac{\pi}{4}$, da cui $\tan\!\left(\frac{15\pi}{4}\right) = \tan\!\left(-\frac{\pi}{4}\right) = -\tan\frac{\pi}{4} = -1$.</li>
      <li><strong>Somma finale:</strong> $E = \dfrac{1}{2} + \dfrac{1}{2} - (-1) = 1 + 1 = 2$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Semplificazione simbolica con angoli associati (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Semplifica l'espressione $S(x) = \sin(\pi - x)\cos\!\left(\dfrac{\pi}{2} + x\right) - \sin(-x)\cos\!\left(\dfrac{3\pi}{2} - x\right)$.</p>
    <ol class="step-list">
      <li>Applichiamo una per una le identità degli angoli associati (immaginando $x$ acuto per determinare i segni):
        <ul>
          <li>$\sin(\pi - x) = +\sin x$ (II q., riferimento orizzontale).</li>
          <li>$\cos\!\left(\frac{\pi}{2} + x\right) = -\sin x$ (II q., riferimento verticale $\cos\to\sin$, segno del coseno in II q. è $-$).</li>
          <li>$\sin(-x) = -\sin x$ (IV q., disparità).</li>
          <li>$\cos\!\left(\frac{3\pi}{2} - x\right) = -\sin x$ (III q., riferimento verticale $\cos\to\sin$, segno del coseno in III q. è $-$).</li>
        </ul>
      </li>
      <li>Sostituiamo in $S(x)$ prestando massima attenzione ai segni meno:
      $$S(x) = (\sin x)(-\sin x) - (-\sin x)(-\sin x) = -\sin^2 x - \sin^2 x = -2\sin^2 x.$$</li>
      <li><em>Controllo rapido con $x = \frac{\pi}{6}$:</em> $\sin\frac{5\pi}{6}\cos\frac{2\pi}{3} - \sin(-\frac{\pi}{6})\cos\frac{4\pi}{3} = (\frac{1}{2})(-\frac{1}{2}) - (-\frac{1}{2})(-\frac{1}{2}) = -\frac{1}{4} - \frac{1}{4} = -\frac{1}{2}$. E $-2\sin^2\frac{\pi}{6} = -2\cdot\frac{1}{4} = -\frac{1}{2}$. Coincide perfettamente!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 320" width="700" height="320" role="img" aria-label="Simmetrie degli angoli associati rispetto agli assi, all'origine e alla bisettrice y=x">
    <!-- Left Circle: Horizontal/Vertical axis and origin symmetries -->
    <text x="175" y="24" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Simmetrie: α, π−α, π+α, −α</text>
    <line x1="45" y1="170" x2="305" y2="170" stroke="#8b949e" stroke-width="1.4"></line>
    <line x1="175" y1="295" x2="175" y2="45" stroke="#8b949e" stroke-width="1.4"></line>
    <circle cx="175" cy="170" r="102" fill="none" stroke="#c9d1d9" stroke-width="1.6"></circle>

    <!-- Rectangle connecting the 4 symmetric points (alpha = 32 deg: cos=0.848, sin=0.530 -> dx=86.5, dy=54) -->
    <rect x="88.5" y="116" width="173" height="108" fill="rgba(88, 166, 255, 0.06)" stroke="#58a6ff" stroke-width="1.4" stroke-dasharray="5,4"></rect>
    <!-- Diagonals through origin -->
    <line x1="88.5" y1="224" x2="261.5" y2="116" stroke="#d2a8ff" stroke-width="1.3"></line>
    <line x1="88.5" y1="116" x2="261.5" y2="224" stroke="#e3b341" stroke-width="1.3"></line>

    <!-- Points -->
    <circle cx="261.5" cy="116" r="4.5" fill="#3fb950"></circle>
    <circle cx="88.5" cy="116" r="4.5" fill="#e3b341"></circle>
    <circle cx="88.5" cy="224" r="4.5" fill="#d2a8ff"></circle>
    <circle cx="261.5" cy="224" r="4.5" fill="#f78166"></circle>

    <!-- Labels -->
    <text x="268" y="106" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">α (x, y)</text>
    <text x="82" y="106" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="end">π−α (−x, y)</text>
    <text x="82" y="242" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="end">π+α (−x, −y)</text>
    <text x="268" y="242" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166">−α (x, −y)</text>
    <text x="175" y="308" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">|cos| e |sin| restano invariati (cambia solo il segno)</text>

    <!-- Separator -->
    <line x1="350" y1="25" x2="350" y2="305" stroke="#30363d" stroke-width="1"></line>

    <!-- Right Circle: Reflection across y = x for complement -->
    <text x="525" y="24" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Complementari: α e π/2−α (e π/2+α)</text>
    <line x1="395" y1="170" x2="655" y2="170" stroke="#8b949e" stroke-width="1.4"></line>
    <line x1="525" y1="295" x2="525" y2="45" stroke="#8b949e" stroke-width="1.4"></line>
    <circle cx="525" cy="170" r="102" fill="none" stroke="#c9d1d9" stroke-width="1.6"></circle>

    <!-- Bisector y = x -->
    <line x1="435" y1="260" x2="615" y2="80" stroke="#39c5cf" stroke-width="1.5" stroke-dasharray="6,4"></line>
    <text x="619" y="79" font-family="system-ui, sans-serif" font-size="11.5" fill="#39c5cf">y = x</text>

    <!-- alpha = 22 deg: cos=0.927, sin=0.375 -> dx=94.6, dy=38.2 -->
    <!-- P_alpha = (619.6, 131.8) -->
    <!-- P_pi/2-alpha = (563.2, 75.4) -->
    <!-- P_pi/2+alpha = (486.8, 75.4) -->
    <line x1="525" y1="170" x2="619.6" y2="131.8" stroke="#3fb950" stroke-width="2"></line>
    <line x1="525" y1="170" x2="563.2" y2="75.4" stroke="#58a6ff" stroke-width="2"></line>
    <line x1="525" y1="170" x2="486.8" y2="75.4" stroke="#f78166" stroke-width="2"></line>
    <!-- Symmetry connector -->
    <line x1="619.6" y1="131.8" x2="563.2" y2="75.4" stroke="#39c5cf" stroke-width="1" stroke-dasharray="3,3"></line>
    <line x1="563.2" y1="75.4" x2="486.8" y2="75.4" stroke="#f78166" stroke-width="1" stroke-dasharray="3,3"></line>

    <!-- Points -->
    <circle cx="619.6" cy="131.8" r="4.5" fill="#3fb950"></circle>
    <circle cx="563.2" cy="75.4" r="4.5" fill="#58a6ff"></circle>
    <circle cx="486.8" cy="75.4" r="4.5" fill="#f78166"></circle>

    <!-- Labels -->
    <text x="626" y="130" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">α (x, y)</text>
    <text x="568" y="64" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff">π/2−α (y, x)</text>
    <text x="480" y="64" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="end">π/2+α (−y, x)</text>

    <text x="525" y="308" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Riferimento verticale: si scambiano sin ↔ cos</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le simmetrie sulla circonferenza goniometrica spiegano tutte le formule degli angoli associati senza studio mnemonico.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Guardare il segno della funzione di <em>arrivo</em> anziché di quella di <em>partenza</em></p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $\cos\!\left(\frac{\pi}{2} + \alpha\right)$ scrivere $+\sin\alpha$, pensando che nel II quadrante il seno sia positivo!</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il segno dipende dal valore di $\cos\!\left(\frac{\pi}{2}+\alpha\right)$, che è il <strong>coseno</strong> di un angolo del II quadrante (negativo), non dal seno.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> determina prima il segno della funzione <em>a sinistra dell'uguale</em> (qui $\cos$ in II q. è $-$), poi scrivi la cofunzione: $\cos\!\left(\frac{\pi}{2}+\alpha\right) = -\sin\alpha$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che le formule valgano solo quando $\alpha$ è acuto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> credere che $\sin(\pi - x) = \sin x$ sia falso se $x$ è un angolo ottuso o negativo.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> fingere $\alpha$ acuto è solo un <em>trucco visivo</em> per dedurre rapidamente il segno davanti al risultato; le simmetrie geometriche valgono su tutta la circonferenza.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> applica liberamente le formule per qualsiasi $x \in \mathbb{R}$. Verifica: se $x = \frac{4\pi}{3}$, $\sin(\pi - \frac{4\pi}{3}) = \sin(-\frac{\pi}{3}) = -\frac{\sqrt{3}}{2} = \sin\frac{4\pi}{3}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere $\cos(-\alpha) = -\cos\alpha$ (confondere parità e disparità)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «portare fuori il segno meno» dal coseno come si fa per il seno e la tangente.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> riflettere rispetto all'asse $x$ inverte l'ordinata ($y \to -y$) ma lascia intatta l'ascissa ($x \to x$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda che il coseno <strong>assorbe</strong> il segno meno ($\cos(-\alpha) = \cos\alpha$), mentre seno e tangente lo <strong>estraggono</strong> ($\sin(-\alpha) = -\sin\alpha$, $\tan(-\alpha) = -\tan\alpha$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere $\sin(\pi - x)$ con $\sin(x - \pi)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\sin(x - \pi) = +\sin x$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $x - \pi = -(\pi - x)$, quindi i due angoli sono opposti! Poiché il seno è dispari, cambiano segno.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> raccogli il segno meno: $\sin(x - \pi) = -\sin(\pi - x) = -\sin x$. Per il coseno invece (pari): $\cos(x - \pi) = \cos(\pi - x) = -\cos x$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Parità e disparità:</strong> $\cos(-x) = \cos x$ (pari); $\sin(-x) = -\sin x$ e $\tan(-x) = -\tan x$ (dispari).</li>
    <li><strong>Riferimento orizzontale ($k\pi \pm \alpha$):</strong> mantiene la funzione ($\sin\to\sin$, $\cos\to\cos$, $\tan\to\tan$). Es.: $\sin(\pi-\alpha)=\sin\alpha$, $\cos(\pi+\alpha)=-\cos\alpha$, $\tan(\pi+\alpha)=\tan\alpha$.</li>
    <li><strong>Riferimento verticale ($\frac{\pi}{2}+k\pi \pm \alpha$):</strong> scambia la funzione con la cofunzione ($\sin\leftrightarrow\cos$, $\tan\leftrightarrow\cot$). Es.: $\sin(\frac{\pi}{2}-\alpha)=\cos\alpha$, $\cos(\frac{\pi}{2}+\alpha)=-\sin\alpha$.</li>
    <li>Il <strong>segno</strong> è sempre quello della funzione di partenza nel quadrante dell'angolo composto (supponendo $\alpha$ acuto).</li>
    <li>Per ridurre un angolo qualunque al I quadrante: riportarlo prima in $[0, 2\pi)$ e poi esprimerlo rispetto a $\pi$ o $2\pi$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore esatto delle seguenti espressioni riducendo gli angoli al primo quadrante:</p><ol><li>$\cos\dfrac{5\pi}{6} + \sin\dfrac{4\pi}{3}$</li><li>$\tan\dfrac{2\pi}{3} \cdot \cos\left(-\dfrac{\pi}{4}\right)$</li><li>$\sin 210^\circ - \cos 330^\circ$</li></ol>`,
      answer: String.raw`1) $-\sqrt{3}$; 2) $-\frac{\sqrt{6}}{2}$; 3) $-\frac{1+\sqrt{3}}{2}$.`,
      solution: String.raw`
<ol>
  <li>$\cos\frac{5\pi}{6} = \cos(\pi - \frac{\pi}{6}) = -\cos\frac{\pi}{6} = -\frac{\sqrt{3}}{2}$; $\sin\frac{4\pi}{3} = \sin(\pi + \frac{\pi}{3}) = -\sin\frac{\pi}{3} = -\frac{\sqrt{3}}{2}$. Somma: $-\frac{\sqrt{3}}{2} - \frac{\sqrt{3}}{2} = -\sqrt{3}$.</li>
  <li>$\tan\frac{2\pi}{3} = \tan(\pi - \frac{\pi}{3}) = -\tan\frac{\pi}{3} = -\sqrt{3}$; $\cos(-\frac{\pi}{4}) = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$. Prodotto: $-\sqrt{3}\cdot\frac{\sqrt{2}}{2} = -\frac{\sqrt{6}}{2}$.</li>
  <li>$\sin 210^\circ = \sin(180^\circ + 30^\circ) = -\sin 30^\circ = -\frac{1}{2}$; $\cos 330^\circ = \cos(360^\circ - 30^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}$. Differenza: $-\frac{1}{2} - \frac{\sqrt{3}}{2} = -\frac{1+\sqrt{3}}{2}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Riscrivi ciascuna delle seguenti espressioni in termini di $\sin\alpha$ o $\cos\alpha$:</p><ol><li>$\sin(2\pi - \alpha)$</li><li>$\cos\!\left(\dfrac{\pi}{2} + \alpha\right)$</li><li>$\sin\!\left(\dfrac{3\pi}{2} - \alpha\right)$</li><li>$\cos(\alpha - \pi)$</li></ol>`,
      answer: String.raw`1) $-\sin\alpha$; 2) $-\sin\alpha$; 3) $-\cos\alpha$; 4) $-\cos\alpha$.`,
      solution: String.raw`
<ol>
  <li>$2\pi - \alpha$ è nel IV q. (riferimento orizzontale, seno negativo): $-\sin\alpha$.</li>
  <li>$\frac{\pi}{2} + \alpha$ è nel II q. (riferimento verticale $\cos\to\sin$, coseno negativo): $-\sin\alpha$.</li>
  <li>$\frac{3\pi}{2} - \alpha$ è nel III q. (riferimento verticale $\sin\to\cos$, seno negativo): $-\cos\alpha$.</li>
  <li>Per parità del coseno: $\cos(\alpha - \pi) = \cos(\pi - \alpha) = -\cos\alpha$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Calcola il valore esatto di:</p><p>$$K = \frac{\sin\left(\frac{13\pi}{6}\right) - \cos\left(-\frac{11\pi}{3}\right)}{\tan\left(\frac{11\pi}{4}\right) + \sin\left(\frac{19\pi}{2}\right)}$$</p>`,
      answer: String.raw`$K = 0$.`,
      solution: String.raw`
<ol>
  <li>$\sin\frac{13\pi}{6} = \sin(2\pi + \frac{\pi}{6}) = \sin\frac{\pi}{6} = \frac{1}{2}$.</li>
  <li>$\cos(-\frac{11\pi}{3}) = \cos\frac{11\pi}{3} = \cos(4\pi - \frac{\pi}{3}) = \cos(-\frac{\pi}{3}) = \cos\frac{\pi}{3} = \frac{1}{2}$.</li>
  <li>$\tan\frac{11\pi}{4} = \tan(3\pi - \frac{\pi}{4}) = \tan(-\frac{\pi}{4}) = -1$.</li>
  <li>$\sin\frac{19\pi}{2} = \sin(8\pi + \frac{3\pi}{2}) = \sin\frac{3\pi}{2} = -1$.</li>
  <li>Sostituendo: $K = \dfrac{\frac{1}{2} - \frac{1}{2}}{-1 + (-1)} = \dfrac{0}{-2} = 0$ (il denominatore è non nullo, quindi l'espressione è ben definita).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Semplifica completamente la seguente espressione (assumendo $\alpha \neq k\pi$ e $\alpha \neq \frac{\pi}{2}+k\pi$):</p><p>$$E = \frac{\cos(\pi + \alpha)\tan\!\left(\frac{\pi}{2} + \alpha\right)}{\sin\!\left(\frac{3\pi}{2} + \alpha\right)} + \sin(\pi - \alpha)$$</p>`,
      answer: String.raw`$E = \sin\alpha - \cot\alpha$.`,
      solution: String.raw`
<ol>
  <li>Riduciamo ogni termine singolarmente:
    <ul>
      <li>$\cos(\pi + \alpha) = -\cos\alpha$</li>
      <li>$\tan\!\left(\frac{\pi}{2} + \alpha\right) = -\cot\alpha = -\dfrac{\cos\alpha}{\sin\alpha}$</li>
      <li>$\sin\!\left(\frac{3\pi}{2} + \alpha\right) = -\cos\alpha$</li>
      <li>$\sin(\pi - \alpha) = \sin\alpha$</li>
    </ul>
  </li>
  <li>Sostituiamo nella frazione e semplifichiamo $-\cos\alpha$ (non nullo per ipotesi):
  $$\frac{(-\cos\alpha)\left(-\dfrac{\cos\alpha}{\sin\alpha}\right)}{-\cos\alpha} = -\frac{\cos\alpha}{\sin\alpha} = -\cot\alpha.$$</li>
  <li>Sommando il secondo termine si ottiene: $E = \sin\alpha - \cot\alpha$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Sapendo che $\sin\alpha = \dfrac{2}{3}$, quanto vale l'espressione $\cos\!\left(\dfrac{\pi}{2} + \alpha\right) + \sin(\pi - \alpha) - \sin(-\alpha)$?</p>`,
      options: [
        { label: "A", text: String.raw`$-\dfrac{2}{3}$` },
        { label: "B", text: String.raw`$\dfrac{2}{3}$` },
        { label: "C", text: String.raw`$\dfrac{4}{3}$` },
        { label: "D", text: String.raw`$2$` },
        { label: "E", text: String.raw`$0$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Applichiamo le formule degli angoli associati a ciascun addendo:</p>
<ul>
  <li>$\cos\!\left(\frac{\pi}{2} + \alpha\right) = -\sin\alpha$ (II q., il coseno è negativo).</li>
  <li>$\sin(\pi - \alpha) = +\sin\alpha$ (II q., il seno è positivo).</li>
  <li>$-\sin(-\alpha) = -(-\sin\alpha) = +\sin\alpha$ (disparità del seno).</li>
</ul>
<p>Sommando: $-\sin\alpha + \sin\alpha + \sin\alpha = \sin\alpha = \dfrac{2}{3}$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($-\frac{2}{3}$):</strong> chi scrive $\sin(-\alpha) = -\sin\alpha$ ma perde il segno meno esterno, ottenendo $-\sin\alpha + \sin\alpha - \sin\alpha$.</li>
    <li><strong>C ($\frac{4}{3}$):</strong> chi sbaglia il segno di $\cos(\frac{\pi}{2}+\alpha)$ scrivendo $+\sin\alpha$ e perde un segno su $-\sin(-\alpha)$.</li>
    <li><strong>D ($2$):</strong> chi sbaglia il segno di $\cos(\frac{\pi}{2}+\alpha)$ ottenendo $3\sin\alpha = 2$.</li>
    <li><strong>E ($0$):</strong> chi sbaglia il segno di $\sin(\pi - \alpha)$ scrivendo $-\sin\alpha$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti uguaglianze è <strong>falsa</strong> per un generico angolo $\alpha$ (dove entrambe le espressioni sono definite)?</p>`,
      options: [
        { label: "A", text: String.raw`$\sin(\pi + \alpha) = -\sin\alpha$` },
        { label: "B", text: String.raw`$\cos(\alpha - \pi) = -\cos\alpha$` },
        { label: "C", text: String.raw`$\tan(\pi - \alpha) = -\tan\alpha$` },
        { label: "D", text: String.raw`$\sin\!\left(\dfrac{3\pi}{2} - \alpha\right) = -\cos\alpha$` },
        { label: "E", text: String.raw`$\cos\!\left(\dfrac{3\pi}{2} - \alpha\right) = \sin\alpha$` }
      ],
      correctOption: "E",
      solution: String.raw`
<p>Analizziamo l'opzione <strong>E</strong>: per $\alpha$ acuto, $\frac{3\pi}{2} - \alpha$ cade nel <strong>III quadrante</strong>, dove il coseno è <strong>negativo</strong>. Poiché il riferimento $\frac{3\pi}{2}$ è verticale, $\cos$ diventa $\sin$, quindi l'identità corretta è:</p>
$$\cos\!\left(\frac{3\pi}{2} - \alpha\right) = -\sin\alpha \neq +\sin\alpha.$$
<p>Controesempio rapido: per $\alpha = \frac{\pi}{6}$, $\cos(\frac{3\pi}{2} - \frac{\pi}{6}) = \cos\frac{4\pi}{3} = -\frac{1}{2}$, mentre $\sin\frac{\pi}{6} = +\frac{1}{2}$.</p>
<div class="distractor-note">
  <strong>Analisi delle altre opzioni (tutte vere):</strong>
  <ul>
    <li><strong>A:</strong> III q., riferimento orizzontale, seno negativo $\Rightarrow -\sin\alpha$.</li>
    <li><strong>B:</strong> per parità $\cos(\alpha-\pi)=\cos(\pi-\alpha)=-\cos\alpha$.</li>
    <li><strong>C:</strong> II q., riferimento orizzontale, tangente negativa $\Rightarrow -\tan\alpha$.</li>
    <li><strong>D:</strong> III q., riferimento verticale, seno negativo $\Rightarrow -\cos\alpha$.</li>
  </ul>
</div>
`
    }
  ]
};
