window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-04"] = {
  id: "m3-04",
  sections: {
    intro: String.raw`
<p>Una volta memorizzati i grafici delle funzioni elementari, non serve impararne centinaia di nuovi: grazie alle <strong>trasformazioni geometriche dei grafici</strong> possiamo costruire istantaneamente l'andamento di funzioni come $y = -|x - 2| + 3$, $y = 2\sqrt{1 - x}$, $y = |x^2 - 4|$ o $y = \ln(|x|)$ partendo dal grafico base.</p>
<p>Nel TOLC-I le trasformazioni grafiche rappresentano una vera scorciatoia strategica: consentono di trovare massimi, minimi, immagine, zeri e numero di soluzioni di equazioni complesse senza alcun calcolo di derivate o analisi avanzata.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere chiaramente trasformazioni <strong>esterne</strong> (che agiscono sulla $y$ in modo «diretto») e trasformazioni <strong>interne</strong> (che agiscono sulla $x$ in modo «controintuitivo/inverso»).</li>
  <li>Applicare traslazioni verticali $f(x)+k$ e orizzontali $f(x-h)$, simmetrie $-f(x)$, $f(-x)$, $-f(-x)$, e dilatazioni/compressioni $k f(x)$ e $f(kx)$.</li>
  <li>Costruire rapidamente i grafici con valore assoluto: $|f(x)|$, $f(|x|)$ e $|f(|x|)|$.</li>
  <li>Comporre più trasformazioni rispettando l'<strong>ordine corretto</strong> (soprattutto nel caso di $f(ax + b)$!).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 1.1 (simmetrie nel piano), 2.1 (parabola in forma del vertice), 3.2 (funzioni pari e dispari) e 3.3 (grafici delle funzioni elementari).</p>
`,
    theory: String.raw`
<h3>1. La regola d'oro: fuori ($y$) vs dentro ($x$)</h3>
<p>Tutte le trasformazioni di un grafico $y = f(x)$ obbediscono a un principio unitario facilissimo da ricordare:</p>
<ul>
  <li><strong>Trasformazione ESTERNA</strong> (agisce sull'uscita $f(x)$, cioè sulla coordinata $y$): produce un effetto <strong>verticale e diretto</strong> (esattamente come indicato dal simbolo: $+k$ sale di $k$, $\cdot k$ moltiplica le altezze per $k$).</li>
  <li><strong>Trasformazione INTERNA</strong> (agisce sull'ingresso $x$, prima di applicare $f$): produce un effetto <strong>orizzontale e inverso</strong> ($x - h$ sposta a <em>destra</em> di $h$, $k x$ <em>comprime</em> orizzontalmente di un fattore $k$).</li>
</ul>

<h3>2. Traslazioni</h3>
<ul>
  <li><strong>Verticale $y = f(x) + k$:</strong> sposta il grafico verso l'<strong>alto</strong> di $k$ se $k \gt 0$, verso il <strong>basso</strong> di $|k|$ se $k \lt 0$. Il dominio non cambia; l'immagine trasla di $+k$.</li>
  <li><strong>Orizzontale $y = f(x - h)$:</strong> sposta il grafico verso <strong>destra</strong> di $h$ se $h \gt 0$, verso <strong>sinistra</strong> di $|h|$ se $h \lt 0$. (Esempio: $y = (x - 3)^2$ ha vertice in $(3, 0)$, non in $(-3, 0)$! Il motivo è semplice: per ritrovare il valore $f(0)$ ora bisogna inserire $x = 3$.)</li>
</ul>

<h3>3. Simmetrie</h3>
<ul>
  <li><strong>$y = -f(x)$ (rispetto all'asse $x$):</strong> si ribalta il grafico verticalmente (sopra $\leftrightarrow$ sotto). Gli zeri ($y = 0$) restano fissi.</li>
  <li><strong>$y = f(-x)$ (rispetto all'asse $y$):</strong> si ribalta il grafico orizzontalmente (destra $\leftrightarrow$ sinistra). Il punto sull'asse $y$ ($x = 0$) resta fisso.</li>
  <li><strong>$y = -f(-x)$ (rispetto all'origine $O$):</strong> si combinano entrambi i ribaltamenti (rotazione di $180^\circ$ attorno a $O$).</li>
</ul>

<h3>4. Dilatazioni e compressioni</h3>
<ul>
  <li><strong>Verticale $y = k\,f(x)$ ($k \gt 0$):</strong> ogni ordinata viene moltiplicata per $k$. Se $k \gt 1$ il grafico si <em>dilata</em> (si stira in verticale); se $0 \lt k \lt 1$ si <em>comprime</em> (si schiaccia verso l'asse $x$). Gli zeri non si muovono.</li>
  <li><strong>Orizzontale $y = f(kx)$ ($k \gt 0$):</strong> ogni ascissa viene <strong>divisa</strong> per $k$! Se $k \gt 1$ il grafico si <em>comprime</em> orizzontalmente (oscilla/cresce più in fretta); se $0 \lt k \lt 1$ si <em>dilata</em> orizzontalmente. L'intercetta su $y$ non si muove.</li>
</ul>

<h3>5. Valori assoluti: $|f(x)|$ vs $f(|x|)$</h3>
<p>Queste due trasformazioni sono tra le preferite degli autori del TOLC-I:</p>
<ul>
  <li><strong>$y = |f(x)|$ (modulo esterno):</strong> la parte del grafico già sopra l'asse $x$ ($f(x) \ge 0$) <strong>resta identica</strong>; la parte sotto l'asse $x$ ($f(x) \lt 0$) viene <strong>ribaltata simmetricamente verso l'alto</strong> rispetto all'asse $x$. Il risultato sta tutto nel semipiano $y \ge 0$.</li>
  <li><strong>$y = f(|x|)$ (modulo interno):</strong> si <strong>cancella</strong> tutto ciò che sta a sinistra dell'asse $y$ ($x \lt 0$); si <strong>mantiene</strong> la parte a destra ($x \ge 0$) e la si <strong>riflette simmetricamente</strong> rispetto all'asse $y$ anche a sinistra! Il risultato è sempre una funzione <strong>pari</strong>.</li>
</ul>

<h3>6. Composizione di trasformazioni: attenzione all'ordine!</h3>
<p>Quando compaiono insieme una dilatazione/simmetria e una traslazione orizzontale, come in $y = f(ax + b)$ ($a \neq 0$), è fondamentale <strong>raccogliere $a$</strong> prima di leggere la traslazione:</p>
$$f(ax + b) = f\!\left(a\!\left(x + \frac{b}{a}\right)\right)$$
<p>Ad esempio, $y = f(2x - 6) = f(2(x - 3))$ si ottiene comprimendo di un fattore $2$ e poi traslando a destra di <strong>$3$</strong> (<em>non</em> di $6$!). In alternativa, si può procedere in ordine inverso: prima traslare a destra di $6$ ($f(x - 6)$) e poi comprimere tutto di un fattore $2$ ($f(2x - 6)$): in tal caso anche la traslazione si dimezza da $6$ a $3$! Raccogliere $a$ elimina ogni ambiguità.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Trasformazioni isometriche vs non isometriche</div>
  <p>Le <strong>traslazioni</strong> e le <strong>simmetrie</strong> sono <em>isometrie</em>: conservano forma, distanze e angoli del grafico. Le <strong>dilatazioni/compressioni</strong> (affinità con $|k| \neq 1$) alterano le scale lungo uno degli assi, mentre i <strong>valori assoluti</strong> modificano localmente la curva tramite ribaltamenti selettivi.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Funzioni $y = |f(x)|$ e $y = f(|x|)$ a tratti</div>
  $$|f(x)| = \begin{cases} f(x) & \text{se } f(x) \ge 0 \\ -f(x) & \text{se } f(x) \lt 0 \end{cases}, \qquad f(|x|) = \begin{cases} f(x) & \text{se } x \ge 0 \\ f(-x) & \text{se } x \lt 0 \end{cases}$$
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Nuova funzione</th>
        <th>Effetto geometrico su $y = f(x)$</th>
        <th>Mappa del punto $(x, y)$</th>
        <th>Impatto su $D_f$ e $\operatorname{Im}(f)$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$f(x) + k$</td>
        <td>Traslazione verticale di $+k$ (alto se $k \gt 0$)</td>
        <td>$(x,\; y + k)$</td>
        <td>$D$ invariato; $\operatorname{Im} + k$</td>
      </tr>
      <tr>
        <td>$f(x - h)$</td>
        <td>Traslazione orizzontale di $+h$ (destra se $h \gt 0$)</td>
        <td>$(x + h,\; y)$</td>
        <td>$D + h$; $\operatorname{Im}$ invariata</td>
      </tr>
      <tr>
        <td>$-f(x)$</td>
        <td>Simmetria rispetto all'asse $x$</td>
        <td>$(x,\; -y)$</td>
        <td>$D$ invariato; $\operatorname{Im}$ opposta</td>
      </tr>
      <tr>
        <td>$f(-x)$</td>
        <td>Simmetria rispetto all'asse $y$</td>
        <td>$(-x,\; y)$</td>
        <td>$D$ opposto; $\operatorname{Im}$ invariata</td>
      </tr>
      <tr>
        <td>$-f(-x)$</td>
        <td>Simmetria rispetto all'origine $O$</td>
        <td>$(-x,\; -y)$</td>
        <td>$D$ e $\operatorname{Im}$ opposti</td>
      </tr>
      <tr>
        <td>$k\,f(x)$ ($k \gt 0$)</td>
        <td>Dilatazione ($k \gt 1$) / compressione ($k \lt 1$) verticale</td>
        <td>$(x,\; k y)$</td>
        <td>$D$ invariato; $\operatorname{Im} \cdot k$</td>
      </tr>
      <tr>
        <td>$f(k x)$ ($k \gt 0$)</td>
        <td>Compressione ($k \gt 1$) / dilatazione ($k \lt 1$) orizzontale</td>
        <td>$(x/k,\; y)$</td>
        <td>$D / k$; $\operatorname{Im}$ invariata</td>
      </tr>
      <tr>
        <td>$|f(x)|$</td>
        <td>Ribalta verso l'alto la parte con $y \lt 0$</td>
        <td>$(x,\; |y|)$</td>
        <td>$D$ invariato; $\operatorname{Im} \subseteq [0, +\infty)$</td>
      </tr>
      <tr>
        <td>$f(|x|)$</td>
        <td>Mantiene $x \ge 0$ e duplica simmetricamente su $x \lt 0$</td>
        <td>$x \ge 0 \to (\pm x, y)$</td>
        <td>$D$ diventa simmetrico; sempre <strong>pari</strong></td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Procedura sicura per $y = a\,f\big(b(x - h)\big) + k$</div>
  <ol>
    <li><strong>Riscrivi sempre l'interno in forma fattorizzata:</strong> es. $2 - x = -(x - 2)$, $3x + 6 = 3(x + 2)$.</li>
    <li>Applica prima i fattori di scala e simmetrie ($b$ su $x$, $a$ su $y$).</li>
    <li>Applica per ultime le traslazioni ($+h$ in orizzontale, $+k$ in verticale).</li>
    <li><strong>Controllo rapido:</strong> scegli 2 punti notevoli del grafico di base $f$ e verifica con la mappa $(x, y) \mapsto \left(\frac{x}{b} + h,\; ay + k\right)$ che appartengano davvero al nuovo grafico!</li>
  </ol>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione 1 — Perché $f(x - h)$ sposta il grafico a DESTRA (e non a sinistra)</div>
  <p>Supponiamo $h \gt 0$ e consideriamo la nuova funzione $g(x) = f(x - h)$. Un punto $(X, Y)$ appartiene al grafico di $g$ se e solo se $Y = f(X - h)$. Poniamo $x = X - h$ (l'ingresso che diamo alla funzione originaria $f$): allora $Y = f(x)$, cioè $(x, Y)$ è un punto del grafico originario di $f$, e ricavando $X$ otteniamo:</p>
  $$X = x + h, \qquad Y = y$$
  <p>Ogni singolo punto $(x, y)$ di $f$ si ritrova quindi spostato in $(x + h, y)$, cioè a <strong>destra</strong> di $h$ unità! Un ragionamento identico spiega perché in $g(x) = f(kx)$ ($k \gt 0$) ponendo $x = kX$ si ottiene $X = x/k$, cioè una <em>compressione</em> quando $k \gt 1$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Motivazione 2 — Perché $|f(x)|$ e $f(|x|)$ non coincidono quasi mai</div>
  <p>Confrontiamoli su una funzione semplice come $f(x) = x - 2$:</p>
  <ul>
    <li>$|f(x)| = |x - 2|$: il vertice è in $(2, 0)$ (si annulla dove $f$ si annulla) e per $x = -3$ vale $|-5| = 5$.</li>
    <li>$f(|x|) = |x| - 2$: il vertice è in $(0, -2)$ (scende sotto l'asse $x$!) e per $x = -3$ vale $|-3| - 2 = 1$.</li>
  </ul>
  <p>Infatti $|f(x)|$ può rendere <em>non negativo</em> un valore negativo, ma non crea simmetria pari; $f(|x|)$ rende sempre la funzione <em>pari</em>, ma può assumere valori negativi! Coincidono solo in casi molto particolari (es. $f(x) = x$, dove $|x| = |x|$, ma non per $f(x) = -x$, dove $|-x| = |x|$ mentre $f(|x|) = -|x|$!). $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Tracciare $y = 2 - \sqrt{x + 1}$ passo dopo passo</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Descrivi le trasformazioni che portano dal grafico elementare $y = \sqrt{x}$ al grafico di $g(x) = 2 - \sqrt{x + 1}$, poi trova dominio, immagine e zeri di $g$.</p>
    <ol class="step-list">
      <li>Riscriviamo la funzione evidenziando le trasformazioni: $g(x) = -\sqrt{x - (-1)} + 2$.</li>
      <li>Partiamo da $y = \sqrt{x}$ (origine in $(0,0)$, $D = [0,+\infty)$, $\operatorname{Im} = [0,+\infty)$):
        <ol>
          <li>Simmetria rispetto all'asse $x$ ($\to y = -\sqrt{x}$): ora scende nel IV quadrante, $\operatorname{Im} = (-\infty, 0]$.</li>
          <li>Traslazione orizzontale a sinistra di $1$ ($\to y = -\sqrt{x + 1}$): punto iniziale $(-1, 0)$, $D = [-1, +\infty)$.</li>
          <li>Traslazione verticale in alto di $2$ ($\to y = -\sqrt{x + 1} + 2$): punto iniziale <strong>$(-1, 2)$</strong>, $\operatorname{Im} = (-\infty, 2]$.</li>
        </ol>
      </li>
      <li><strong>Zero di $g$:</strong> $2 - \sqrt{x + 1} = 0 \implies \sqrt{x + 1} = 2 \implies x + 1 = 4 \implies x = 3$. (Intercetta su $x$: $(3, 0)$; intercetta su $y$: $(0, 1)$.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Confronto tra $|x^2 - 4|$ e $|x|^2 - 4$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Partendo dalla parabola $f(x) = x^2 - 4$, determina immagine, zeri e numero di soluzioni di $g(x) = 3$ sia per $g_1(x) = |f(x)| = |x^2 - 4|$ sia per $g_2(x) = f(|x|) = |x|^2 - 4$.</p>
    <ol class="step-list">
      <li><strong>Per $g_1(x) = |x^2 - 4|$:</strong> la parabola $x^2 - 4$ ha vertice $(0, -4)$ e zeri in $x = \pm 2$. Ribaltando verso l'alto la parte compresa in $(-2, 2)$, il vertice sale in <strong>$(0, +4)$</strong>!
        <ul>
          <li>Immagine: $[0, +\infty)$. Zeri: $\pm 2$.</li>
          <li>Intersezioni con la retta orizzontale $y = 3$: poiché $0 \lt 3 \lt 4$, taglia <strong>4 punti</strong> (due «gobbe» esterne e due interne: $x = \pm\sqrt{7}$ e $x = \pm 1$)!</li>
        </ul>
      </li>
      <li><strong>Per $g_2(x) = |x|^2 - 4$:</strong> poiché $|x|^2 = x^2$, la funzione $f(x) = x^2 - 4$ è <em>già pari</em>, quindi $g_2(x) = x^2 - 4$!
        <ul>
          <li>Immagine: $[-4, +\infty)$. Zeri: $\pm 2$.</li>
          <li>Intersezioni con $y = 3$: solo <strong>2 punti</strong> ($x = \pm\sqrt{7}$).</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Trasformazione con dilatazione e traslazione interna: $y = \sqrt{4 - 2x}$</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Indica dominio, immagine e sequenza esatta delle trasformazioni per ottenere $y = \sqrt{4 - 2x}$ a partire da $y = \sqrt{x}$.</p>
    <ol class="step-list">
      <li><strong>Passo decisivo: raccogliere il coefficiente della $x$!</strong>
      $$\sqrt{4 - 2x} = \sqrt{-2(x - 2)}.$$</li>
      <li>Partendo da $y = \sqrt{x}$:
        <ol>
          <li>Simmetria rispetto all'asse $y$ ($\to \sqrt{-x}$): curva rivolta a sinistra, $D = (-\infty, 0]$.</li>
          <li>Compressione orizzontale di fattore $2$ ($\to \sqrt{-2x}$): le ascisse si dimezzano.</li>
          <li>Traslazione orizzontale a <strong>destra di $2$</strong> ($\to \sqrt{-2(x - 2)}$): il punto iniziale si sposta in $(2, 0)$!</li>
        </ol>
      </li>
      <li><strong>Verifica dominio:</strong> $4 - 2x \ge 0 \iff x \le 2 \implies D = (-\infty, 2]$. <strong>Immagine:</strong> $[0, +\infty)$. <strong>Intercetta su $y$:</strong> $(0, \sqrt{4}) = (0, 2)$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 330" width="640" height="330" role="img" aria-label="Trasformazione della parabola y = x^2 - 4 in y = |x^2 - 4| con ribaltamento della parte negativa sopra l'asse x e retta y = 3 che incontra 4 punti">
    <!-- Griglia (O in 320, 185; scala x:1u=48px, y:1u=30px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="176" y1="30" x2="176" y2="310"></line>
      <line x1="224" y1="30" x2="224" y2="310"></line>
      <line x1="272" y1="30" x2="272" y2="310"></line>
      <line x1="368" y1="30" x2="368" y2="310"></line>
      <line x1="416" y1="30" x2="416" y2="310"></line>
      <line x1="464" y1="30" x2="464" y2="310"></line>
      <line x1="130" y1="65" x2="510" y2="65"></line>
      <line x1="130" y1="95" x2="510" y2="95"></line>
      <line x1="130" y1="125" x2="510" y2="125"></line>
      <line x1="130" y1="155" x2="510" y2="155"></line>
      <line x1="130" y1="215" x2="510" y2="215"></line>
      <line x1="130" y1="245" x2="510" y2="245"></line>
      <line x1="130" y1="275" x2="510" y2="275"></line>
      <line x1="130" y1="305" x2="510" y2="305"></line>
    </g>

    <!-- Assi -->
    <line x1="114" y1="185" x2="526" y2="185" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="534,185 523,179 523,191" fill="#c9d1d9"></polygon>
    <text x="540" y="190" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">x</text>

    <line x1="320" y1="320" x2="320" y2="24" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="320,16 314,27 326,27" fill="#c9d1d9"></polygon>
    <text x="330" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">y</text>

    <!-- Parte originale negativa tratteggiata: y = x^2 - 4 per x in [-2, 2] -->
    <polyline fill="none" stroke="#8b949e" stroke-width="2" stroke-dasharray="5,5" stroke-linecap="round"
      points="224,185 248,237.5 272,275 296,297.5 320,305 344,297.5 368,275 392,237.5 416,185"></polyline>
    <circle cx="320" cy="305" r="4" fill="#8b949e"></circle>
    <text x="330" y="309" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2">(0, -4) originale</text>

    <!-- Curva trasformata y = |x^2 - 4| -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"
      points="185.6,69.8 193.0,95 200,117.5 224,185 248,132.5 272,95 296,72.5 320,65 344,72.5 368,95 392,132.5 416,185 440,117.5 447.0,95 454.4,69.8"></polyline>
    <text x="462" y="64" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff">y = |x² − 4|</text>

    <!-- Retta orizzontale y = 3 -> py = 95 -->
    <line x1="130" y1="95" x2="510" y2="95" stroke="#e3b341" stroke-width="1.8" stroke-dasharray="6,4"></line>
    <text x="514" y="99" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">y = 3</text>

    <!-- 4 intersezioni con y = 3 -->
    <circle cx="193" cy="95" r="4.8" fill="#3fb950" stroke="#0d1117" stroke-width="1.4"></circle>
    <circle cx="272" cy="95" r="4.8" fill="#3fb950" stroke="#0d1117" stroke-width="1.4"></circle>
    <circle cx="368" cy="95" r="4.8" fill="#3fb950" stroke="#0d1117" stroke-width="1.4"></circle>
    <circle cx="447" cy="95" r="4.8" fill="#3fb950" stroke="#0d1117" stroke-width="1.4"></circle>

    <!-- Vertice ribaltato (0, 4) -->
    <circle cx="320" cy="65" r="5" fill="#d2a8ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="320" y="51" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">V'(0, 4) ribaltato</text>

    <!-- Zeri (-2,0) e (2,0) -->
    <text x="224" y="202" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">-2</text>
    <text x="416" y="202" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">2</text>
    <text x="312" y="198" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="end">0</text>
  </svg>
  <div class="visual-caption">Figura 1 — Costruzione di $y = |x^2 - 4|$ (Esempio 2): la parte negativa tratteggiata si ribalta verso l'alto spostando il vertice da $(0,-4)$ a $(0,4)$. La retta $y = 3$ taglia esattamente $4$ punti ($x = \pm\sqrt{7}, \pm 1$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 220" width="640" height="220" role="img" aria-label="Confronto diretto tra |f(x)| = |x - 2| e f(|x|) = |x| - 2 a partire da f(x) = x - 2">
    <!-- Pannello sinistro: |f(x)| = |x - 2| -->
    <rect x="20" y="16" width="285" height="188" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="162" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">|f(x)| = |x − 2|</text>
    <!-- O=(140, 148), 1u=22px -> x=2 at 184 -->
    <line x1="42" y1="148" x2="282" y2="148" stroke="#9aa4b2" stroke-width="1.3"></line>
    <line x1="140" y1="186" x2="140" y2="48" stroke="#9aa4b2" stroke-width="1.3"></line>
    <!-- Originale f(x)=x-2 tratteggiata per x<2 -->
    <line x1="112" y1="180" x2="184" y2="148" stroke="#8b949e" stroke-width="1.5" stroke-dasharray="4,4"></line>
    <!-- |x-2| -->
    <polyline fill="none" stroke="#3fb950" stroke-width="2.6" points="86,50 184,148 262,70"></polyline>
    <circle cx="184" cy="148" r="4" fill="#e3b341"></circle>
    <text x="184" y="166" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341" text-anchor="middle">(2, 0)</text>
    <text x="162" y="194" font-family="system-ui, sans-serif" font-size="10.8" fill="#9aa4b2" text-anchor="middle">Ribalta sotto→sopra (sempre ≥ 0)</text>

    <!-- Pannello destro: f(|x|) = |x| - 2 -->
    <rect x="335" y="16" width="285" height="188" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="477" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#d2a8ff" text-anchor="middle">f(|x|) = |x| − 2</text>
    <!-- O=(477, 128), 1u=22px -> (0,-2) at (477,172) -->
    <line x1="357" y1="128" x2="597" y2="128" stroke="#9aa4b2" stroke-width="1.3"></line>
    <line x1="477" y1="186" x2="477" y2="48" stroke="#9aa4b2" stroke-width="1.3"></line>
    <!-- |x| - 2 -->
    <polyline fill="none" stroke="#d2a8ff" stroke-width="2.6" points="373,68 477,172 581,68"></polyline>
    <circle cx="477" cy="172" r="4" fill="#e3b341"></circle>
    <text x="492" y="177" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341">(0, -2)</text>
    <text x="477" y="194" font-family="system-ui, sans-serif" font-size="10.8" fill="#9aa4b2" text-anchor="middle">Copia destra→sinistra (sempre pari)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Differenza netta tra modulo esterno $|f(x)|$ (sinistra) e modulo interno $f(|x|)$ (destra) applicati a $f(x) = x - 2$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Spostare $f(x - 3)$ a sinistra anziché a destra</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che il vertice di $y = (x - 3)^2$ si trova in $(-3, 0)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il vertice si trova dove l'argomento del quadrato si annulla, cioè $x - 3 = 0 \implies x = +3$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per leggere ogni traslazione orizzontale, risolvi sempre $x - h = 0 \implies x = h$: qui il vertice è in $(3, 0)$ (spostamento a <strong>destra</strong>).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Non raccogliere il coefficiente della $x$ in $f(ax + b)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che $y = f(2x - 6)$ è traslata di $6$ unità verso destra rispetto a $f(2x)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'espressione va scritta come $f(2(x - 3))$: l'argomento si annulla in $x = 3$, non in $x = 6$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> raccogli sempre il coefficiente di $x$ prima di leggere lo spostamento orizzontale: $ax + b = a\!\left(x + \frac{b}{a}\right)$, quindi traslazione di $-\dfrac{b}{a}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare l'effetto di $|f(x)|$ con quello di $f(|x|)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> disegnare $y = \ln(|x|)$ ribaltando verso l'alto la parte negativa di $\ln x$ per $0 \lt x \lt 1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quello è $y = |\ln x|$! In $\ln(|x|)$ il modulo è <em>interno</em>: il grafico resta negativo per $0 \lt |x| \lt 1$, ma si duplica simmetricamente nel semipiano $x \lt 0$ (dominio $\mathbb{R}\setminus\{0\}$!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> modulo <strong>fuori</strong> $\to$ ribalto il <em>sotto</em> in <em>alto</em> (mai negativo); modulo <strong>dentro</strong> $\to$ cancello la <em>sinistra</em> e copio la <em>destra</em> a sinistra (sempre pari).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere $2f(x)$ con $f(2x)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> pensare che $y = \sqrt{2x}$ e $y = 2\sqrt{x}$ siano la stessa trasformazione.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\sqrt{2x} = \sqrt{2}\cdot\sqrt{x}$, diversa da $2\sqrt{x}$! Inoltre per funzioni non omogenee (es. $x^2 - 1$), $2(x^2 - 1) = 2x^2 - 2$ sposta il vertice a $(0, -2)$, mentre $(2x)^2 - 1 = 4x^2 - 1$ lascia il vertice in $(0, -1)$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $k\,f(x)$ lascia fissi gli <em>zeri</em> e scala le altezze $y$; $f(kx)$ lascia fissa l'<em>intercetta su $y$</em> e divide le ascisse $x$ per $k$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Esterno ($y$):</strong> effetto verticale e diretto — $f(x)+k$ trasla in alto di $k$; $-f(x)$ simmetrizza rispetto a $x$; $k f(x)$ scala le altezze per $k$.</li>
    <li><strong>Interno ($x$):</strong> effetto orizzontale e inverso — $f(x-h)$ trasla a destra di $h$; $f(-x)$ simmetrizza rispetto a $y$; $f(kx)$ divide le ascisse per $k$.</li>
    <li>In $f(ax + b)$ <strong>raccogli sempre $a$</strong>: $f\!\left(a\!\left(x + \frac{b}{a}\right)\right)$, traslazione orizzontale $-\frac{b}{a}$.</li>
    <li><strong>$|f(x)|$:</strong> conserva $y \ge 0$, ribalta $y \lt 0$ verso l'alto (sempre $\ge 0$).</li>
    <li><strong>$f(|x|)$:</strong> cancella $x \lt 0$, mantiene $x \ge 0$ e lo riflette simmetricamente rispetto all'asse $y$ (sempre pari).</li>
    <li>Verifica rapida: scegli 2 punti chiave di $f$ e applica la mappa $(x, y) \mapsto \left(\frac{x}{b}+h,\; ay+k\right)$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Data la funzione $f(x) = |x|$, scrivi l'espressione analitica e indica le coordinate del vertice per ciascuna funzione trasformata: (a) $f(x - 3) + 2$; (b) $-f(x + 1) + 4$; (c) $f(2x - 4)$.</p>`,
      answer: String.raw`(a) $|x - 3| + 2$, $V(3, 2)$; (b) $-|x + 1| + 4$, $V(-1, 4)$; (c) $|2x - 4|$, $V(2, 0)$.`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> Traslazione destra $3$, alto $2$: $y = |x - 3| + 2$, vertice $V(3, 2)$.</li>
  <li><strong>(b)</strong> Ribaltamento rispetto a $x$, traslazione sinistra $1$ e alto $4$: $y = -|x + 1| + 4$, vertice (massimo!) $V(-1, 4)$.</li>
  <li><strong>(c)</strong> Raccogliendo $2$: $|2(x - 2)| = 2|x - 2|$. Il vertice è in $V(2, 0)$ (non $(4, 0)$!).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina dominio e immagine delle seguenti funzioni trasformate: (a) $y = \sqrt{x - 3} - 2$; (b) $y = 5 - x^2$; (c) $y = \dfrac{1}{x + 2} + 1$.</p>`,
      answer: String.raw`(a) $D=[3,+\infty)$, $\operatorname{Im}=[-2,+\infty)$; (b) $D=\mathbb{R}$, $\operatorname{Im}=(-\infty,5]$; (c) $D=\mathbb{R}\setminus\{-2\}$, $\operatorname{Im}=\mathbb{R}\setminus\{1\}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> $y = \sqrt{x}$ ha $D=[0,+\infty), \operatorname{Im}=[0,+\infty)$. Traslando a destra di $3$ e in basso di $2$: $D=[3,+\infty)$, $\operatorname{Im}=[-2,+\infty)$.</li>
  <li><strong>(b)</strong> $y = x^2$ ha $\operatorname{Im}=[0,+\infty)$; $-x^2$ ha $(-\infty, 0]$; $+5$ la porta a $(-\infty, 5]$ (con $D=\mathbb{R}$).</li>
  <li><strong>(c)</strong> $y = 1/x$ ha asintoti $x=0, y=0$. Traslando a sinistra di $2$ e in alto di $1$, i nuovi asintoti sono $x=-2$ e $y=1$, quindi $D=\mathbb{R}\setminus\{-2\}$ e $\operatorname{Im}=\mathbb{R}\setminus\{1\}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>La funzione $f(x)$ ha dominio $[-4, 2]$ e immagine $[-1, 5]$. Determina il dominio e l'immagine delle seguenti funzioni trasformate: (a) $g(x) = 2f(x - 1) + 3$; (b) $h(x) = -f(2x)$; (c) $k(x) = |f(x)|$.</p>`,
      answer: String.raw`(a) $D=[-3,3]$, $\operatorname{Im}=[1,13]$; (b) $D=[-2,1]$, $\operatorname{Im}=[-5,1]$; (c) $D=[-4,2]$, $\operatorname{Im}=[0,5]$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $g(x) = 2f(x - 1) + 3$:</strong>
    <ul>
      <li>Dominio: $-4 \le x - 1 \le 2 \implies -3 \le x \le 3$, cioè $[-3, 3]$.</li>
      <li>Immagine: $-1 \le f \le 5 \implies -2 \le 2f \le 10 \implies 1 \le 2f + 3 \le 13$, cioè $[1, 13]$.</li>
    </ul>
  </li>
  <li><strong>(b) $h(x) = -f(2x)$:</strong>
    <ul>
      <li>Dominio: $-4 \le 2x \le 2 \implies -2 \le x \le 1$, cioè $[-2, 1]$.</li>
      <li>Immagine: $-1 \le f \le 5 \implies -5 \le -f \le 1$, cioè $[-5, 1]$.</li>
    </ul>
  </li>
  <li><strong>(c) $k(x) = |f(x)|$:</strong> dominio invariato $[-4, 2]$. Poiché l'immagine $[-1, 5]$ contiene lo $0$ e il valore assoluto più grande è $5$, si ottiene $\operatorname{Im}(k) = [0, 5]$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina quante soluzioni reali distinte ammette l'equazione $\big||x| - 2\big| = 1$ risolvendola graficamente tramite trasformazioni a partire da $y = |x|$.</p>`,
      answer: String.raw`$4$ soluzioni reali: $x = -3, -1, 1, 3$.`,
      solution: String.raw`
<ol>
  <li>Partiamo da $y = |x|$ («V» con vertice in $(0, 0)$).</li>
  <li>Trasliamo in basso di $2$: $y = |x| - 2$, vertice in $(0, -2)$ e zeri in $x = \pm 2$.</li>
  <li>Applichiamo il valore assoluto esterno: $y = \big||x| - 2\big|$. La parte compresa tra $x = -2$ e $x = 2$ si ribalta verso l'alto formando un picco a «W» in $(0, 2)$!</li>
  <li>Tracciamo la retta orizzontale $y = 1$. Poiché $0 \lt 1 \lt 2$, la retta interseca i quattro rami della «W» in esattamente <strong>$4$ punti</strong>:
    <ul>
      <li>$|x| - 2 = 1 \implies |x| = 3 \implies x = \pm 3$;</li>
      <li>$|x| - 2 = -1 \implies |x| = 1 \implies x = \pm 1$.</li>
    </ul>
  </li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Il punto $P(4, -3)$ appartiene al grafico di una funzione $y = f(x)$. Quale dei seguenti punti appartiene sicuramente al grafico di $g(x) = 2f(x + 1) - 5$?</p>`,
      options: [
        { label: "A", text: String.raw`$(5, -11)$` },
        { label: "B", text: String.raw`$(3, -11)$` },
        { label: "C", text: String.raw`$(3, -1)$` },
        { label: "D", text: String.raw`$(5, -1)$` },
        { label: "E", text: String.raw`$(3, -8)$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Sappiamo che $f(4) = -3$. Affinché dentro $f(x + 1)$ compaia $4$, occorre $x + 1 = 4 \implies x = 3$! Sostituendo $x = 3$ in $g$:</p>
$$g(3) = 2f(3 + 1) - 5 = 2f(4) - 5 = 2(-3) - 5 = -6 - 5 = -11.$$
<p>Quindi appartiene al grafico il punto <strong>$(3, -11)$</strong>. Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($(5, -11)$):</strong> errore di segno nella traslazione orizzontale (sposta a destra invece che a sinistra).</li>
    <li><strong>C ($(3, -1)$):</strong> errore di segno nel calcolo $2(-3) - 5$ (scambia $-6$ con $+6$ oppure calcola $2(3)-5$?).</li>
    <li><strong>D ($(5, -1)$):</strong> doppio errore su $x$ e su $y$.</li>
    <li><strong>E ($(3, -8)$):</strong> dimentica di moltiplicare $f(4) = -3$ per $2$ (calcola $-3 - 5 = -8$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Sia $f: \mathbb{R} \to \mathbb{R}$ una funzione tale che $f(x) \lt 0$ per $-1 \lt x \lt 3$ e $f(x) \gt 0$ altrove. Quale affermazione sulla funzione $g(x) = f(-x)$ è <strong>sicuramente vera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$g(x) \lt 0$ per $-3 \lt x \lt 1$` },
        { label: "B", text: String.raw`$g(x) \gt 0$ per $-1 \lt x \lt 3$` },
        { label: "C", text: String.raw`$g(x) \lt 0$ per $-1 \lt x \lt 3$` },
        { label: "D", text: String.raw`$g(x) \gt 0$ per tutto $\mathbb{R}$` },
        { label: "E", text: String.raw`$g(x) \lt 0$ per $x \lt -3$ oppure $x \gt 1$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Sostituiamo $-x$ nella condizione che rende $f$ negativa:</p>
$$g(x) \lt 0 \iff f(-x) \lt 0 \iff -1 \lt -x \lt 3$$
<p>Moltiplicando per $-1$ (e <strong>invertendo entrambi i versi</strong>!) otteniamo:</p>
$$1 \gt x \gt -3 \iff -3 \lt x \lt 1.$$
<p>Geometricamente $g(x) = f(-x)$ riflette il grafico rispetto all'asse $y$, quindi l'intervallo $(-1, 3)$ si riflette in $(-3, 1)$! Risposta corretta: <strong>A</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> confonde $f(-x)$ (simmetria rispetto all'asse $y$) con $-f(x)$ (simmetria rispetto all'asse $x$!).</li>
    <li><strong>C:</strong> non applica alcuna trasformazione all'intervallo.</li>
    <li><strong>D:</strong> confonde con una funzione sempre positiva (non vale neppure per $|f(x)|$, che si annulla in $-1$ e $3$).</li>
    <li><strong>E:</strong> identifica la zona dove $g(x) \gt 0$ anziché dove $g(x) \lt 0$.</li>
  </ul>
</div>
`
    }
  ]
};
