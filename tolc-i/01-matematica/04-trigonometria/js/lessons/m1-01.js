window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-01"] = {
  id: "m1-01",
  sections: {
    intro: String.raw`
<p>Nel TOLC-I gli angoli compaiono quasi sempre espressi in <strong>radianti</strong> anziché in gradi sessagesimali: dalle equazioni trigonometriche come $\sin(2x) = \frac{1}{2}$ agli studi di funzione che coinvolgono $x$ e $\sin x$ nella stessa espressione, fino ai problemi di geometria piana e di fisica (moto circolare uniforme, onde, pendolo). Chi non padroneggia il passaggio istantaneo tra gradi e radianti — o confonde il senso positivo di rotazione — perde tempo prezioso e cade facilmente in errori di segno o di scala.</p>
<p>Questa lezione integra le basi indispensabili per affrontare tutta la trigonometria in modo rigoroso: definiamo cos'è un radiante, perché è l'unità naturale della matematica, come convertire con rapidità tra gradi e radianti, come calcolare archi e settori circolari e come gestire angoli orientati maggiori di $360^\circ$ o negativi.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Comprendere la definizione geometrica di radiante ($\alpha = s/r$) e la sua indipendenza dal raggio.</li>
  <li>Convertire rapidamente angoli da gradi a radianti e viceversa, memorizzando gli angoli notevoli.</li>
  <li>Calcolare la lunghezza di un arco di circonferenza e l'area di un settore circolare.</li>
  <li>Interpretare angoli orientati positivi (antiorari) e negativi (orari) di ampiezza arbitraria.</li>
  <li>Ricondurre qualsiasi angolo all'unico angolo coterminale appartenente a $[0, 2\pi)$ (o $[0^\circ, 360^\circ)$) e identificarne il quadrante.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>È la prima lezione della macroarea: richiede solo familiarità con le proporzioni, le frazioni, il numero $\pi$, la lunghezza della circonferenza ($C = 2\pi r$) e l'area del cerchio ($A = \pi r^2$).</p>
`,
    theory: String.raw`
<h3>1. Dai gradi sessagesimali ai radianti: perché cambiare unità?</h3>
<p>La misura in <strong>gradi sessagesimali</strong> divide convenzionalmente l'angolo giro in $360$ parti uguali ($1^\circ = \frac{1}{360}$ dell'angolo giro), con sottomultipli in primi ($1' = \frac{1}{60}^\circ$) e secondi ($1'' = \frac{1}{60}'$). È una convenzione storica di comodo, utile nella navigazione e nel disegno tecnico, ma artificiale dal punto di vista matematico: il numero $360$ non ha alcun legame intrinseco con la geometria del cerchio.</p>
<p>La misura in <strong>radianti</strong> nasce invece direttamente dalla circonferenza. Presa una circonferenza qualsiasi di centro $O$ e raggio $r \gt 0$, un angolo al centro $\alpha$ intercetta un arco di lunghezza $s$. Poiché archi e angoli al centro sono direttamente proporzionali, il rapporto $\dfrac{s}{r}$ <strong>non dipende dal raggio $r$</strong> scelto: se raddoppiamo il raggio, raddoppia anche la lunghezza dell'arco e il rapporto resta invariato. Questo rapporto è un numero puro che misura intrinsecamente l'apertura dell'angolo: è la sua misura in <strong>radianti</strong>.</p>
<p>In particolare, un angolo misura esattamente $1\text{ rad}$ quando l'arco intercettato ha la stessa lunghezza del raggio ($s = r$). Poiché l'intera circonferenza misura $s = 2\pi r$, l'angolo giro misura:</p>
$$\alpha_{\text{giro}} = \frac{2\pi r}{r} = 2\pi \text{ rad}.$$
<p>Di conseguenza l'angolo piatto ($180^\circ$) corrisponde a $\pi \text{ rad}$, l'angolo retto ($90^\circ$) a $\frac{\pi}{2} \text{ rad}$, e $1\text{ rad} = \frac{180^\circ}{\pi} \approx 57{,}3^\circ$.</p>

<h3>2. Relazione con archi e settori circolari</h3>
<p>Dalla stessa definizione $\alpha = \frac{s}{r}$ segue immediatamente che, <strong>a patto di esprimere $\alpha$ in radianti</strong>, la lunghezza dell'arco si ottiene con un semplice prodotto: $s = r\alpha$. Analogamente, l'area $A$ di un settore circolare è proporzionale all'ampiezza dell'angolo al centro rispetto all'angolo giro $2\pi$:</p>
$$\frac{A}{\pi r^2} = \frac{\alpha}{2\pi} \implies A = \frac{1}{2}r^2\alpha = \frac{1}{2}rs.$$
<p>Questa compattezza delle formule — senza fattori $\frac{\pi}{180}$ — è uno dei motivi principali per cui in analisi e in fisica si lavora quasi esclusivamente in radianti.</p>

<h3>3. Angoli orientati e angoli coterminali</h3>
<p>Nella geometria euclidea elementare un angolo è una figura statica compresa tra $0^\circ$ e $360^\circ$. In trigonometria, invece, un angolo è pensato come il risultato di una <strong>rotazione</strong> di una semiretta (il <em>lato termine</em>) attorno all'origine, a partire da una semiretta fissa (il <em>lato origine</em>, che nel piano cartesiano coincide con il semiasse positivo delle $x$).</p>
<ul>
  <li>Una rotazione in senso <strong>antiorario</strong> genera un angolo <strong>positivo</strong> ($\alpha \gt 0$).</li>
  <li>Una rotazione in senso <strong>orario</strong> genera un angolo <strong>negativo</strong> ($\alpha \lt 0$).</li>
  <li>Una rotazione può compiere più di un giro completo: per esempio $450^\circ$ equivale a un giro intero ($360^\circ$) più $90^\circ$.</li>
</ul>
<p>Due angoli orientati si dicono <strong>coterminali</strong> (o congruenti modulo $2\pi$) se, partendo dal semiasse positivo delle $x$, portano il lato termine nella <em>stessa</em> posizione finale. Ciò avviene esattamente quando la loro differenza è un multiplo intero dell'angolo giro: $\beta = \alpha + 2k\pi$ con $k \in \mathbb{Z}$. Per trovare in quale quadrante cade un angolo qualsiasi $\alpha$, lo si riconduce all'unico angolo coterminale $\alpha_0 \in [0, 2\pi)$ aggiungendo o sottraendo multipli opportuni di $2\pi$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Radiante</div>
  <p>Data una circonferenza di raggio $r \gt 0$, si definisce misura in <strong>radianti</strong> di un angolo al centro $\alpha$ il rapporto tra la lunghezza $s$ dell'arco sotteso dall'angolo e il raggio $r$:</p>
  $$\alpha = \frac{s}{r}.$$
  <p>Il radiante è una grandezza <em>adimensionale</em> (rapporto tra due lunghezze); quando non è specificata l'unità di misura accanto a un angolo, in matematica si intende sempre espresso in radianti.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Angolo orientato e posizione normale</div>
  <p>Un <strong>angolo orientato</strong> è una coppia ordinata di semirette aventi la stessa origine (lato origine e lato termine) munita di un verso di rotazione: <strong>positivo</strong> se antiorario, <strong>negativo</strong> se orario. Nel piano cartesiano un angolo è in <em>posizione normale</em> quando il vertice è nell'origine $O(0,0)$ e il lato origine coincide con il semiasse positivo delle $x$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Angoli coterminali</div>
  <p>Due angoli orientati $\alpha$ e $\beta$ in posizione normale si dicono <strong>coterminali</strong> se hanno lo stesso lato termine, cioè se esiste un intero $k \in \mathbb{Z}$ tale che:</p>
  $$\beta = \alpha + 2k\pi \qquad (\text{oppure } \beta^\circ = \alpha^\circ + k \cdot 360^\circ).$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Gradi decimali e sessagesimali (cenno)</div>
  <p>Nel sistema sessagesimale $1^\circ = 60'$ e $1' = 60''$, quindi $1^\circ = 3600''$. Per convertire un angolo in gradi, primi e secondi nella forma decimale si calcola $\alpha^\circ = g + \frac{p}{60} + \frac{s}{3600}$ (es. $30^\circ 30' = 30{,}5^\circ$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Conversione gradi $\leftrightarrow$ radianti</div>
  $$\frac{\alpha^\circ}{180^\circ} = \frac{\alpha_{\text{rad}}}{\pi}$$
  <ul>
    <li>Da gradi a radianti: $\alpha_{\text{rad}} = \alpha^\circ \cdot \dfrac{\pi}{180^\circ}$.</li>
    <li>Da radianti a gradi: $\alpha^\circ = \alpha_{\text{rad}} \cdot \dfrac{180^\circ}{\pi}$.</li>
  </ul>
  <p><em>Valori di riferimento rapido:</em> $1^\circ = \frac{\pi}{180}\text{ rad} \approx 0{,}0175\text{ rad}$ e $1\text{ rad} = \frac{180^\circ}{\pi} \approx 57{,}3^\circ$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Arco e settore circolare ($\alpha$ obbligatoriamente in radianti)</div>
  $$s = r\alpha, \qquad A_{\text{settore}} = \frac{1}{2}r^2\alpha = \frac{1}{2}rs$$
  <p><em>Ambito di validità:</em> $r \gt 0$ e $0 \le \alpha \le 2\pi$ (per un arco/settore non sovrapposto). Se il dato è fornito in gradi, convertire prima $\alpha$ in radianti oppure usare le proporzioni $s = \frac{\pi r \alpha^\circ}{180^\circ}$ e $A = \frac{\pi r^2 \alpha^\circ}{360^\circ}$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Riduzione di un angolo all'intervallo principale $[0, 2\pi)$</div>
  <p>Per ogni $\alpha \in \mathbb{R}$, esiste un unico $k \in \mathbb{Z}$ e un unico $\alpha_0 \in [0, 2\pi)$ tali che $\alpha = \alpha_0 + 2k\pi$.</p>
  <ul>
    <li><strong>I quadrante:</strong> $0 \lt \alpha_0 \lt \frac{\pi}{2}$ ($0^\circ \lt \alpha_0^\circ \lt 90^\circ$).</li>
    <li><strong>II quadrante:</strong> $\frac{\pi}{2} \lt \alpha_0 \lt \pi$ ($90^\circ \lt \alpha_0^\circ \lt 180^\circ$).</li>
    <li><strong>III quadrante:</strong> $\pi \lt \alpha_0 \lt \frac{3\pi}{2}$ ($180^\circ \lt \alpha_0^\circ \lt 270^\circ$).</li>
    <li><strong>IV quadrante:</strong> $\frac{3\pi}{2} \lt \alpha_0 \lt 2\pi$ ($270^\circ \lt \alpha_0^\circ \lt 360^\circ$).</li>
  </ul>
  <p>Gli angoli $0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}$ si dicono <em>quadrantali</em> e non appartengono strettamente a nessun quadrante.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Gradi</th>
        <th>$0^\circ$</th>
        <th>$30^\circ$</th>
        <th>$45^\circ$</th>
        <th>$60^\circ$</th>
        <th>$90^\circ$</th>
        <th>$120^\circ$</th>
        <th>$135^\circ$</th>
        <th>$150^\circ$</th>
        <th>$180^\circ$</th>
        <th>$270^\circ$</th>
        <th>$360^\circ$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Radianti</strong></td>
        <td>$0$</td>
        <td>$\dfrac{\pi}{6}$</td>
        <td>$\dfrac{\pi}{4}$</td>
        <td>$\dfrac{\pi}{3}$</td>
        <td>$\dfrac{\pi}{2}$</td>
        <td>$\dfrac{2\pi}{3}$</td>
        <td>$\dfrac{3\pi}{4}$</td>
        <td>$\dfrac{5\pi}{6}$</td>
        <td>$\pi$</td>
        <td>$\dfrac{3\pi}{2}$</td>
        <td>$2\pi$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Indipendenza del radiante dal raggio</div>
  <p>Consideriamo due circonferenze concentriche di centro $O$ e raggi $r_1, r_2 \gt 0$, e un medesimo angolo al centro $\alpha$ che intercetta rispettivamente gli archi $s_1$ e $s_2$.</p>
  <ol>
    <li>Per la proporzionalità tra archi e circonferenze corrispondenti allo stesso angolo al centro, si ha:
    $$\frac{s_1}{2\pi r_1} = \frac{s_2}{2\pi r_2}.$$</li>
    <li>Moltiplicando entrambi i membri per $2\pi$ (costante positiva) si ottiene:
    $$\frac{s_1}{r_1} = \frac{s_2}{r_2}.$$</li>
    <li>Pertanto il numero $\alpha = \frac{s}{r}$ dipende unicamente dall'apertura dell'angolo e non dal raggio della circonferenza usata per misurarlo. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula dell'area del settore circolare</div>
  <p>L'area $A$ di un settore circolare è direttamente proporzionale all'angolo al centro $\alpha$ (con $0 \le \alpha \le 2\pi$).</p>
  <ol>
    <li>Impostando la proporzione con il cerchio intero (angolo $2\pi$, area $\pi r^2$):
    $$\frac{A}{\pi r^2} = \frac{\alpha}{2\pi}.$$</li>
    <li>Ricavando $A$ e semplificando il fattore $\pi$:
    $$A = \pi r^2 \cdot \frac{\alpha}{2\pi} = \frac{1}{2}r^2\alpha.$$</li>
    <li>Sostituendo $s = r\alpha$ si ottiene anche la forma equivalente $A = \frac{1}{2}rs$, suggestivamente analoga all'area del triangolo ($\frac{1}{2}\cdot\text{base}\cdot\text{altezza}$). $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Conversioni rapide gradi $\leftrightarrow$ radianti</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Converti (a) $210^\circ$ in radianti; (b) $\dfrac{7\pi}{12}$ in gradi; (c) $3$ radianti in gradi (stima approssimata).</p>
    <ol class="step-list">
      <li><strong>(a) $210^\circ$ in radianti:</strong> moltiplichiamo per $\dfrac{\pi}{180^\circ}$ e semplifichiamo per $30$:
      $$210^\circ \cdot \frac{\pi}{180^\circ} = \frac{21}{18}\pi = \frac{7\pi}{6}.$$
      <em>Controllo veloce:</em> $210^\circ = 180^\circ + 30^\circ = \pi + \frac{\pi}{6} = \frac{7\pi}{6}$.</li>
      <li><strong>(b) $\frac{7\pi}{12}$ in gradi:</strong> sostituiamo semplicemente $\pi$ con $180^\circ$:
      $$\frac{7 \cdot 180^\circ}{12} = 7 \cdot 15^\circ = 105^\circ.$$</li>
      <li><strong>(c) $3\text{ rad}$ in gradi:</strong> usiamo la proporzione $3 \cdot \frac{180^\circ}{\pi} = \frac{540^\circ}{\pi}$. Poiché $\pi \approx 3{,}1416$, otteniamo circa $171{,}9^\circ$. Osservazione utilissima nel TOLC-I: $3\text{ rad}$ è leggermente <strong>minore</strong> di $\pi \approx 3{,}14$, quindi cade nel <strong>II quadrante</strong>!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Riduzione di angoli grandi e negativi al quadrante</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Trova l'angolo coterminale in $[0, 2\pi)$ e stabilisci il quadrante di: (a) $\alpha = \dfrac{29\pi}{6}$; (b) $\beta = -\dfrac{11\pi}{4}$.</p>
    <ol class="step-list">
      <li><strong>(a) $\alpha = \frac{29\pi}{6}$:</strong> un giro completo corrisponde a $2\pi = \frac{12\pi}{6}$. Dividiamo $29$ per $12$: $29 = 2 \cdot 12 + 5$, quindi:
      $$\frac{29\pi}{6} = 2 \cdot 2\pi + \frac{5\pi}{6} = 4\pi + \frac{5\pi}{6}.$$
      L'angolo coterminale principale è $\alpha_0 = \frac{5\pi}{6}$ ($150^\circ$). Poiché $\frac{\pi}{2} \lt \frac{5\pi}{6} \lt \pi$, l'angolo cade nel <strong>II quadrante</strong>.</li>
      <li><strong>(b) $\beta = -\frac{11\pi}{4}$:</strong> un giro completo è $2\pi = \frac{8\pi}{4}$. Aggiungiamo multipli positivi di $\frac{8\pi}{4}$ finché non entriamo in $[0, 2\pi)$:
      $$-\frac{11\pi}{4} + 2\cdot\frac{8\pi}{4} = -\frac{11\pi}{4} + \frac{16\pi}{4} = \frac{5\pi}{4}.$$
      Poiché $\pi = \frac{4\pi}{4} \lt \frac{5\pi}{4} \lt \frac{6\pi}{4} = \frac{3\pi}{2}$, l'angolo $\beta$ ($225^\circ$) cade nel <strong>III quadrante</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Settore circolare e perimetro di un arco (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un settore circolare ha raggio $r = 6\text{ cm}$ e area $A = 15\pi\text{ cm}^2$. Determina l'ampiezza dell'angolo al centro (sia in radianti sia in gradi) e il perimetro del settore.</p>
    <ol class="step-list">
      <li>Usiamo la formula dell'area del settore $A = \frac{1}{2}r^2\alpha$ con $r = 6$ e $A = 15\pi$:
      $$15\pi = \frac{1}{2} \cdot 36 \cdot \alpha = 18\alpha \implies \alpha = \frac{15\pi}{18} = \frac{5\pi}{6}\text{ rad}.$$</li>
      <li>Convertiamo in gradi sostituendo $\pi = 180^\circ$:
      $$\alpha^\circ = \frac{5 \cdot 180^\circ}{6} = 150^\circ.$$</li>
      <li>Calcoliamo la lunghezza dell'arco: $s = r\alpha = 6 \cdot \frac{5\pi}{6} = 5\pi\text{ cm}$.</li>
      <li><strong>Attenzione al perimetro:</strong> il bordo del settore è formato dall'arco <em>più i due raggi</em>:
      $$P = s + 2r = (5\pi + 12)\text{ cm}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 310" width="700" height="310" role="img" aria-label="Definizione di radiante su settore circolare e angoli notevoli su circonferenza orientata">
    <!-- Left Panel: Definition of 1 radian -->
    <text x="165" y="28" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Definizione di 1 radiante</text>
    <circle cx="165" cy="168" r="98" fill="none" stroke="#30363d" stroke-width="1.5" stroke-dasharray="5,5"></circle>
    <!-- Filled sector -->
    <path d="M 165 168 L 263 168 A 98 98 0 0 0 218 85.6 Z" fill="rgba(88, 166, 255, 0.14)" stroke="none"></path>
    <!-- Radii -->
    <line x1="165" y1="168" x2="263" y2="168" stroke="#58a6ff" stroke-width="2.5"></line>
    <line x1="165" y1="168" x2="218" y2="85.6" stroke="#58a6ff" stroke-width="2.5"></line>
    <!-- Arc s = r -->
    <path d="M 263 168 A 98 98 0 0 0 218 85.6" fill="none" stroke="#3fb950" stroke-width="3.5"></path>
    <!-- Angle arc -->
    <path d="M 200 168 A 35 35 0 0 0 184 138.6" fill="none" stroke="#e3b341" stroke-width="2"></path>
    <circle cx="165" cy="168" r="3.5" fill="#e6edf3"></circle>
    <circle cx="263" cy="168" r="4" fill="#3fb950"></circle>
    <circle cx="218" cy="85.6" r="4" fill="#3fb950"></circle>
    <!-- Labels -->
    <text x="152" y="182" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">O</text>
    <text x="215" y="186" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">r</text>
    <text x="180" y="124" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff">r</text>
    <text x="263" y="118" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950">arco s = r</text>
    <text x="210" y="152" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">1 rad</text>
    <text x="165" y="294" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">α = s / r = 1 rad ≈ 57,3°</text>

    <!-- Separator -->
    <line x1="340" y1="30" x2="340" y2="290" stroke="#30363d" stroke-width="1"></line>

    <!-- Right Panel: Oriented circle with notable angles -->
    <text x="520" y="28" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Angoli notevoli e orientamento</text>
    <!-- Axes -->
    <line x1="390" y1="168" x2="650" y2="168" stroke="#8b949e" stroke-width="1.5"></line>
    <polygon points="654,168 645,163 645,173" fill="#8b949e"></polygon>
    <line x1="520" y1="278" x2="520" y2="55" stroke="#8b949e" stroke-width="1.5"></line>
    <polygon points="520,51 515,60 525,60" fill="#8b949e"></polygon>
    <!-- Circle -->
    <circle cx="520" cy="168" r="88" fill="none" stroke="#c9d1d9" stroke-width="1.8"></circle>
    <!-- Orientation arrows -->
    <path d="M 480 120 A 62 62 0 0 0 462 158" fill="none" stroke="#3fb950" stroke-width="2"></path>
    <polygon points="461,163 457,154 466,155" fill="#3fb950"></polygon>
    <text x="456" y="128" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#3fb950" text-anchor="end">+ antiorario</text>
    <path d="M 555 218 A 62 62 0 0 0 578 182" fill="none" stroke="#f78166" stroke-width="2"></path>
    <polygon points="551,222 556,213 561,220" fill="#f78166"></polygon>
    <text x="580" y="216" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166">− orario</text>

    <!-- Notable rays in Q1 -->
    <line x1="520" y1="168" x2="596.2" y2="124" stroke="#58a6ff" stroke-width="1.2" stroke-dasharray="3,3"></line>
    <line x1="520" y1="168" x2="582.2" y2="105.8" stroke="#58a6ff" stroke-width="1.2" stroke-dasharray="3,3"></line>
    <line x1="520" y1="168" x2="564" y2="91.8" stroke="#58a6ff" stroke-width="1.2" stroke-dasharray="3,3"></line>

    <!-- Points -->
    <circle cx="608" cy="168" r="3.5" fill="#58a6ff"></circle>
    <circle cx="596.2" cy="124" r="3.5" fill="#58a6ff"></circle>
    <circle cx="582.2" cy="105.8" r="3.5" fill="#58a6ff"></circle>
    <circle cx="564" cy="91.8" r="3.5" fill="#58a6ff"></circle>
    <circle cx="520" cy="80" r="3.5" fill="#58a6ff"></circle>
    <circle cx="432" cy="168" r="3.5" fill="#58a6ff"></circle>
    <circle cx="520" cy="256" r="3.5" fill="#58a6ff"></circle>

    <!-- Labels -->
    <g font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9">
      <text x="615" y="160">0 / 2π</text>
      <text x="615" y="182" fill="#9aa4b2">(0° / 360°)</text>
      <text x="604" y="122" fill="#58a6ff">π/6 (30°)</text>
      <text x="589" y="100" fill="#58a6ff">π/4 (45°)</text>
      <text x="568" y="82" fill="#58a6ff">π/3 (60°)</text>
      <text x="530" y="72">π/2 (90°)</text>
      <text x="424" y="159" text-anchor="end">π</text>
      <text x="424" y="183" text-anchor="end" fill="#9aa4b2">(180°)</text>
      <text x="530" y="266">3π/2 (270°)</text>
    </g>
    <text x="520" y="294" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">Ogni giro completo aggiunge o toglie 2π</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: definizione geometrica di $1\text{ rad}$ ($s = r$). A destra: convenzione di orientamento positivo (antiorario) e negativo (orario) e principali angoli in radianti.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare i gradi nella formula $s = r\alpha$ o $A = \frac{1}{2}r^2\alpha$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> con $r = 10$ e $\alpha = 60^\circ$, calcolare $s = 10 \cdot 60 = 600$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la formula $s = r\alpha$ deriva direttamente dalla definizione di radiante ($\alpha = s/r$). Inserire $60$ equivale a considerare un angolo di $60\text{ rad} \approx 9{,}5$ giri completi!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> converti prima in radianti ($60^\circ = \frac{\pi}{3}$), quindi calcola $s = 10 \cdot \frac{\pi}{3} = \frac{10\pi}{3}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere $\pi$ radianti con $3{,}14^\circ$ o pensare che un angolo in radianti debba contenere $\pi$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\alpha = 2$ non può essere un angolo in radianti perché manca $\pi$» oppure «$\pi\text{ rad} = 3{,}14^\circ$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\pi$ è semplicemente il numero reale $\approx 3{,}1416$. Anche $1, 2, 3$ sono perfettamente validi come misure in radianti: $\pi\text{ rad} = 180^\circ$, non $3{,}14^\circ$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda la scala numerica dei quadranti in radianti: $0 \lt \frac{\pi}{2}\approx 1{,}57 \lt \pi \approx 3{,}14 \lt \frac{3\pi}{2}\approx 4{,}71 \lt 2\pi \approx 6{,}28$. Quindi $2\text{ rad} \approx 114{,}6^\circ$ sta nel II quadrante.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Sbagliare il segno nella riduzione di un angolo negativo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che $-\frac{\pi}{3}$ corrisponde a $\frac{\pi}{3}$ (I quadrante).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il segno meno indica una rotazione <em>oraria</em> dal semiasse positivo delle $x$, che porta nel IV quadrante, non nel I.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> aggiungi $2\pi$ per trovare l'angolo coterminale in $[0, 2\pi)$: $-\frac{\pi}{3} + 2\pi = \frac{5\pi}{3}$ ($300^\circ$, IV quadrante).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare i due raggi nel perimetro di un settore circolare</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> identificare il perimetro del settore circolare con la sola lunghezza dell'arco $s = r\alpha$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il settore circolare (uno «spicchio di torta») è delimitato dall'arco circolare <em>e</em> dai due raggi che congiungono il centro agli estremi dell'arco.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola sempre $P_{\text{settore}} = r\alpha + 2r$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Un radiante è l'angolo al centro che intercetta un arco lungo quanto il raggio: $\alpha = \dfrac{s}{r}$ (indipendente dal raggio).</li>
    <li>La relazione di conversione è $\dfrac{\alpha^\circ}{180^\circ} = \dfrac{\alpha_{\text{rad}}}{\pi}$: $\pi\text{ rad} = 180^\circ$, $2\pi\text{ rad} = 360^\circ$, $1\text{ rad} \approx 57{,}3^\circ$.</li>
    <li>Con $\alpha$ in radianti valgono le formule dirette $s = r\alpha$ e $A_{\text{settore}} = \frac{1}{2}r^2\alpha = \frac{1}{2}rs$.</li>
    <li>I confini approssimati dei quadranti in radianti sono $0$, $1{,}57$, $3{,}14$, $4{,}71$, $6{,}28$: indispensabili per collocare angoli senza $\pi$.</li>
    <li>Le rotazioni antiorarie sono positive, quelle orarie negative. Due angoli differiscono per $2k\pi$ ($k\in\mathbb{Z}$) se e solo se sono coterminali.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Converti i seguenti angoli da gradi a radianti (semplificando le frazioni) e da radianti a gradi:</p><ol><li>$135^\circ$, $240^\circ$, $-330^\circ$</li><li>$\dfrac{5\pi}{4}$, $\dfrac{11\pi}{6}$, $-\dfrac{2\pi}{3}$</li></ol>`,
      answer: String.raw`1) $\frac{3\pi}{4}$, $\frac{4\pi}{3}$, $-\frac{11\pi}{6}$; 2) $225^\circ$, $330^\circ$, $-120^\circ$.`,
      solution: String.raw`
<ol>
  <li>Moltiplichiamo ciascun angolo per $\dfrac{\pi}{180^\circ}$:
    <ul>
      <li>$135^\circ \cdot \dfrac{\pi}{180^\circ} = \dfrac{3\pi}{4}$ (dividendo per $45$).</li>
      <li>$240^\circ \cdot \dfrac{\pi}{180^\circ} = \dfrac{4\pi}{3}$ (dividendo per $60$).</li>
      <li>$-330^\circ \cdot \dfrac{\pi}{180^\circ} = -\dfrac{11\pi}{6}$ (dividendo per $30$).</li>
    </ul>
  </li>
  <li>Sostituiamo $\pi = 180^\circ$:
    <ul>
      <li>$\dfrac{5 \cdot 180^\circ}{4} = 5 \cdot 45^\circ = 225^\circ$.</li>
      <li>$\dfrac{11 \cdot 180^\circ}{6} = 11 \cdot 30^\circ = 330^\circ$.</li>
      <li>$-\dfrac{2 \cdot 180^\circ}{3} = -2 \cdot 60^\circ = -120^\circ$.</li>
    </ul>
  </li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un arco di circonferenza di raggio $r = 12\text{ cm}$ sottende un angolo al centro di $75^\circ$. Calcola la lunghezza esatta dell'arco e l'area del settore circolare corrispondente.</p>`,
      answer: String.raw`$s = 5\pi\text{ cm}$, $A = 30\pi\text{ cm}^2$.`,
      solution: String.raw`
<ol>
  <li>Convertiamo l'angolo in radianti: $\alpha = 75^\circ \cdot \dfrac{\pi}{180^\circ} = \dfrac{5\pi}{12}\text{ rad}$ (semplificando per $15$).</li>
  <li>Lunghezza dell'arco: $s = r\alpha = 12 \cdot \dfrac{5\pi}{12} = 5\pi\text{ cm}$.</li>
  <li>Area del settore: $A = \dfrac{1}{2}r s = \dfrac{1}{2} \cdot 12 \cdot 5\pi = 30\pi\text{ cm}^2$ (oppure $A = \frac{1}{2}\cdot 144 \cdot \frac{5\pi}{12} = 30\pi\text{ cm}^2$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Per ciascuno dei seguenti angoli determina l'angolo coterminale appartenente a $[0, 2\pi)$ e indica il quadrante di appartenenza:</p><ol><li>$\alpha = \dfrac{25\pi}{4}$</li><li>$\beta = -\dfrac{19\pi}{3}$</li><li>$\gamma = 5\text{ rad}$</li></ol>`,
      answer: String.raw`1) $\frac{\pi}{4}$ (I q.); 2) $\frac{5\pi}{3}$ (IV q.); 3) $5\text{ rad}$ (IV q.).`,
      solution: String.raw`
<ol>
  <li><strong>$\alpha = \frac{25\pi}{4}$:</strong> poiché $2\pi = \frac{8\pi}{4}$, dividiamo $25$ per $8$: $25 = 3\cdot 8 + 1$. Quindi $\alpha = 3\cdot 2\pi + \frac{\pi}{4}$. L'angolo principale è $\frac{\pi}{4}$ ($45^\circ$), nel <strong>I quadrante</strong>.</li>
  <li><strong>$\beta = -\frac{19\pi}{3}$:</strong> poiché $2\pi = \frac{6\pi}{3}$, aggiungiamo $4$ giri ($4 \cdot 2\pi = \frac{24\pi}{3}$): $-\frac{19\pi}{3} + \frac{24\pi}{3} = \frac{5\pi}{3}$. Poiché $\frac{3\pi}{2} = \frac{4{,}5\pi}{3} \lt \frac{5\pi}{3} \lt 2\pi$, si trova nel <strong>IV quadrante</strong>.</li>
  <li><strong>$\gamma = 5\text{ rad}$:</strong> $5$ appartiene già a $[0, 2\pi)$ perché $2\pi \approx 6{,}28$. Confrontiamo con $\frac{3\pi}{2} \approx 4{,}71$: poiché $4{,}71 \lt 5 \lt 6{,}28$, l'angolo cade nel <strong>IV quadrante</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Di quale angolo (in radianti e in gradi) ruota la lancetta dei minuti di un orologio tra le $14{,}10$ e le $14{,}35$? E quale angolo spazza nello stesso intervallo la lancetta delle ore? (Esprimi entrambi come ampiezze positive.)</p>`,
      answer: String.raw`Minuti: $\frac{5\pi}{6}\text{ rad}$ ($150^\circ$); ore: $\frac{5\pi}{72}\text{ rad}$ ($12{,}5^\circ$).`,
      solution: String.raw`
<ol>
  <li>L'intervallo di tempo è $\Delta t = 35 - 10 = 25$ minuti.</li>
  <li><strong>Lancetta dei minuti:</strong> compie un giro completo ($2\pi$ o $360^\circ$) in $60$ minuti. In $25$ minuti spazza la frazione $\frac{25}{60} = \frac{5}{12}$ di giro:
  $$\alpha_{\min} = \frac{5}{12} \cdot 2\pi = \frac{5\pi}{6}\text{ rad} = 150^\circ.$$</li>
  <li><strong>Lancetta delle ore:</strong> compie un giro completo in $12$ ore, ossia $12 \cdot 60 = 720$ minuti (è $12$ volte più lenta della lancetta dei minuti). Quindi:
  $$\alpha_{\text{ore}} = \frac{\alpha_{\min}}{12} = \frac{5\pi}{72}\text{ rad} = \frac{150^\circ}{12} = 12{,}5^\circ.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un settore circolare ha area uguale a $12\text{ cm}^2$ e raggio $r = 4\text{ cm}$. Qual è il <strong>perimetro</strong> del settore?</p>`,
      options: [
        { label: "A", text: String.raw`$6\text{ cm}$` },
        { label: "B", text: String.raw`$10\text{ cm}$` },
        { label: "C", text: String.raw`$14\text{ cm}$` },
        { label: "D", text: String.raw`$6\pi\text{ cm}$` },
        { label: "E", text: String.raw`$(8 + 3\pi)\text{ cm}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Usiamo la formula compatta $A = \frac{1}{2}rs$ (valida per qualsiasi angolo in radianti):</p>
$$12 = \frac{1}{2} \cdot 4 \cdot s = 2s \implies s = 6\text{ cm}.$$
<p>Il perimetro del settore circolare è la somma dell'arco e dei due raggi:</p>
$$P = s + 2r = 6 + 2 \cdot 4 = 14\text{ cm}.$$
<p>(Controllo: $\alpha = \frac{s}{r} = \frac{6}{4} = 1{,}5\text{ rad}$, e $\frac{1}{2}r^2\alpha = \frac{1}{2}\cdot 16 \cdot 1{,}5 = 12\text{ cm}^2$.)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($6\text{ cm}$):</strong> è la sola lunghezza dell'arco $s$, dimenticando i due raggi.</li>
    <li><strong>B ($10\text{ cm}$):</strong> errore di chi somma un solo raggio ($s + r = 6 + 4$).</li>
    <li><strong>D ($6\pi$) ed E ($8+3\pi$):</strong> inducono in errore chi inserisce un $\pi$ non richiesto anche quando l'area è espressa come numero intero privo di $\pi$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale dei seguenti angoli espressi in radianti ha il lato termine nel <strong>III quadrante</strong> (dopo essere stato riportato in $[0, 2\pi)$)?</p>`,
      options: [
        { label: "A", text: String.raw`$2$` },
        { label: "B", text: String.raw`$4$` },
        { label: "C", text: String.raw`$5$` },
        { label: "D", text: String.raw`$-\dfrac{\pi}{3}$` },
        { label: "E", text: String.raw`$\dfrac{11\pi}{4}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Il III quadrante corrisponde all'intervallo $(\pi, \frac{3\pi}{2})$, ossia numericamente circa $(3{,}14;\; 4{,}71)$. Il numero $4$ soddisfa $3{,}14 \lt 4 \lt 4{,}71$ (circa $229{,}2^\circ$), quindi cade nel <strong>III quadrante</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($2$):</strong> $1{,}57 \lt 2 \lt 3{,}14$ $\Rightarrow$ II quadrante.</li>
    <li><strong>C ($5$):</strong> $4{,}71 \lt 5 \lt 6{,}28$ $\Rightarrow$ IV quadrante.</li>
    <li><strong>D ($-\frac{\pi}{3}$):</strong> coterminale a $\frac{5\pi}{3}$ ($300^\circ$) $\Rightarrow$ IV quadrante.</li>
    <li><strong>E ($\frac{11\pi}{4}$):</strong> $\frac{11\pi}{4} - 2\pi = \frac{3\pi}{4}$ ($135^\circ$) $\Rightarrow$ II quadrante.</li>
  </ul>
</div>
`
    }
  ]
};
