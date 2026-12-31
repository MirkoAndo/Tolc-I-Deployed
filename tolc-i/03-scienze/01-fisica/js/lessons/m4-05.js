window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-05"] = {
  id: "m4-05",
  sections: {
    intro: String.raw`
<p>Mentre gli specchi deviano la luce per <em>riflessione</em>, le <strong>lenti sottili</strong> la deviano sfruttando la <strong>rifrazione</strong> su due superfici curve consecutive. Occhiali, lenti a contatto, macchine fotografiche, telescopi e microscopi si basano tutti su due famiglie di lenti: le <strong>lenti convesse (convergenti)</strong> e le <strong>lenti concave (divergenti)</strong>.</p>
<p>La buona notizia per chi studia Fisica per il TOLC-I è che la matematica è <em>identica</em> a quella degli specchi sferici: stessa equazione dei punti coniugati $\frac{1}{p} + \frac{1}{q} = \frac{1}{f}$, stesso ingrandimento $G = -q/p$, a cui si aggiunge il comodo <strong>potere diottrico</strong> $D = 1/f$ misurato in <strong>diottrie</strong> ($\text{m}^{-1}$).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere fisicamente e graficamente <strong>lenti convergenti (biconvesse, più spesse al centro)</strong> e <strong>lenti divergenti (biconcave, più sottili al centro)</strong>.</li>
  <li>Utilizzare l'<strong>equazione del costruttore di lenti</strong> per capire come $f$ dipenda da $n$ della lente e del mezzo esterno (es. immersione in acqua).</li>
  <li>Applicare l'<strong>equazione delle lenti sottili</strong>, la convenzione dei segni e la costruzione con i <strong>tre raggi principali</strong>.</li>
  <li>Calcolare il <strong>potere diottrico</strong> $D = 1/f$ in <strong>diottrie</strong> ($\text{m}^{-1}$), ricordando di convertire sempre $f$ in <em>metri</em>!</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 4.2, 4.3 e 4.4: rifrazione e indice di rifrazione, prisma ottico, equazione dei punti coniugati e ingrandimento negli specchi sferici.</p>
`,
    theory: String.raw`
<h3>1. Lenti convergenti (convesse) e divergenti (concave)</h3>
<p>Una <strong>lente sottile</strong> è un blocco trasparente (vetro o plastica, spessore trascurabile rispetto a $p, q, R$) delimitato da due superfici sferiche (o una sferica e una piana). In aria ($n_{\text{lente}} > n_{\text{aria}}$):</p>
<ul>
  <li><strong>Lenti convergenti (convesse):</strong> più <em>spesse al centro</em> che ai bordi (biconvesse, piano-convesse, menischi convergenti). Come due prismi uniti per la base, deviano i raggi paralleli all'asse verso il centro facendoli convergere nel <strong>fuoco reale</strong> posto oltre la lente ($f > 0$).</li>
  <li><strong>Lenti divergenti (concave):</strong> più <em>sottili al centro</em> che ai bordi (biconcave, piano-concave, menischi divergenti). Come due prismi uniti per il vertice, aprono i raggi paralleli facendoli sembrare provenienti dal <strong>fuoco virtuale</strong> posto davanti alla lente ($f < 0$).</li>
</ul>
<p>Una lente sottile possiede <strong>due fuochi simmetrici</strong> $F$ e $F'$ posti alla stessa distanza $|f|$ sui due lati della lente (anche se le due superfici hanno raggi diversi $R_1 \neq R_2$!). La distanza focale dipende dall'indice relativo $n_{\text{lente}}/n_{\text{mezzo}}$ secondo l'<strong>equazione del costruttore di lenti</strong>: se si immerge una lente di vetro in un liquido con $n_{\text{liq}} > n_{\text{lente}}$, una lente convessa si comporta addirittura da <em>divergente</em>!</p>

<h3>2. I tre raggi principali nelle lenti sottili</h3>
<ol>
  <li><strong>Raggio parallelo:</strong> parte parallelo all'asse ottico e viene rifratto passando per il fuoco immagine (lente convergente) o sembrando provenire dal fuoco oggetto (lente divergente).</li>
  <li><strong>Raggio centrale:</strong> passa per il <em>centro ottico $O$</em> della lente e prosegue <strong>indeviato</strong> in linea retta (le facce al centro sono parallele e la lente è sottile).</li>
  <li><strong>Raggio focale:</strong> passa per (o punta verso) il fuoco oggetto ed emerge <em>parallelo</em> all'asse ottico.</li>
</ol>

<h3>3. Convenzione dei segni e potere diottrico</h3>
<p>Ricorda l'analogia perfetta tra specchi e lenti: la <strong>lente convergente</strong> si comporta esattamente come lo <strong>specchio concavo</strong> ($f > 0$), e la <strong>lente divergente</strong> esattamente come lo <strong>specchio convesso</strong> ($f < 0$)! L'unica differenza fisica è da quale lato si trova l'immagine reale:</p>
<ul>
  <li>Per una lente, l'immagine <strong>reale ($q > 0$)</strong> si forma dal lato <em>opposto</em> all'oggetto (dove passano davvero i raggi rifratti, quindi proiettabile su uno schermo).</li>
  <li>L'immagine <strong>virtuale ($q < 0$)</strong> si forma dallo <em>stesso lato</em> dell'oggetto (osservabile guardando attraverso la lente, es. lente d'ingrandimento).</li>
</ul>
<p>In ottica oftalmica si usa il <strong>potere diottrico</strong> (o convergenza) $D = \dfrac{1}{f}$, espresso in <strong>diottrie</strong> ($\text{D} = \text{m}^{-1}$): è <em>positivo</em> per le lenti convergenti (es. $+2\,\text{D} \implies f = +0{,}50\,\text{m}$) e <em>negativo</em> per le lenti divergenti (es. $-4\,\text{D} \implies f = -0{,}25\,\text{m}$).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Lente convergente e lente divergente</div>
  <p>In aria, una lente è <strong>convergente</strong> (convessa, $f > 0$) se è più spessa al centro e fa convergere un fascio di raggi paralleli in un fuoco reale; è <strong>divergente</strong> (concava, $f < 0$) se è più sottile al centro e fa divergere i raggi paralleli come se provenissero da un fuoco virtuale.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Potere diottrico ($D$)</div>
  <p>Il <strong>potere diottrico</strong> (o potere convergente) di una lente sottile è il reciproco della sua distanza focale espressa in <strong>metri</strong>: $D = \dfrac{1}{f\,[\text{m}]}$. Unità SI: $\text{m}^{-1}$, denominata <strong>diottria ($\text{D}$)</strong>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Equazione delle lenti sottili</div>
  <p>Per una lente sottile in approssimazione parassiale valgono $\dfrac{1}{p} + \dfrac{1}{q} = \dfrac{1}{f}$ e $G = \dfrac{h_i}{h_o} = -\dfrac{q}{p}$, con $f > 0$ (convergente), $f < 0$ (divergente), $q > 0$ (reale, lato opposto all'oggetto) e $q < 0$ (virtuale, stesso lato dell'oggetto).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule delle lenti sottili e analogia con gli specchi</div>
  <ul>
    <li><strong>Equazione delle lenti sottili:</strong> $\dfrac{1}{p} + \dfrac{1}{q} = \dfrac{1}{f} = D \iff q = \dfrac{p\,f}{p - f}$.</li>
    <li><strong>Ingrandimento trasversale:</strong> $G = \dfrac{h_i}{h_o} = -\dfrac{q}{p}$.</li>
    <li><strong>Potere diottrico:</strong> $D = \dfrac{1}{f\,[\text{m}]}$ ($\text{D} = \text{m}^{-1}$).</li>
    <li><strong>Equazione del costruttore di lenti</strong> (lente di indice $n_l$ in mezzo di indice $n_m$):
    $$\frac{1}{f} = \left(\frac{n_l}{n_m} - 1\right)\left(\frac{1}{R_1} - \frac{1}{R_2}\right).$$
    (Convenzione per lente biconvessa simmetrica di raggio $R$ in aria: $R_1 = +R, R_2 = -R \implies \frac{1}{f} = (n - 1)\frac{2}{R}$.)</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Lente / Posizione oggetto</th>
        <th class="center">Segno di $f$ e $D$</th>
        <th class="center">Posizione $q$</th>
        <th class="center">Natura e orientamento</th>
        <th class="center">Dimensione</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Convergente:</strong> $p > 2f$</td><td class="center">$+$</td><td class="center">$f < q < 2f$</td><td class="center">Reale, capovolta</td><td class="center">Rimpicciolita (fotocamera)</td></tr>
      <tr><td><strong>Convergente:</strong> $p = 2f$</td><td class="center">$+$</td><td class="center">$q = 2f$</td><td class="center">Reale, capovolta</td><td class="center">Uguale ($G = -1$)</td></tr>
      <tr><td><strong>Convergente:</strong> $f < p < 2f$</td><td class="center">$+$</td><td class="center">$q > 2f$</td><td class="center">Reale, capovolta</td><td class="center">Ingrandita (proiettore)</td></tr>
      <tr><td><strong>Convergente:</strong> $p = f$</td><td class="center">$+$</td><td class="center">$q = \infty$</td><td class="center">Nessuna immagine</td><td class="center">Raggi emergenti $\parallel$</td></tr>
      <tr><td><strong>Convergente:</strong> $p < f$</td><td class="center">$+$</td><td class="center">$q < 0$</td><td class="center">Virtuale, diritta</td><td class="center">Ingrandita (lente d'ingr.)</td></tr>
      <tr><td><strong>Divergente:</strong> <em>qualunque</em> $p > 0$</td><td class="center">$-$</td><td class="center">$f < q < 0$</td><td class="center">Virtuale, diritta</td><td class="center"><strong>Sempre rimpicciolita</strong></td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Effetto dell'immersione in acqua sulla distanza focale</div>
  <p>Consideriamo una lente di vetro ($n_l = 1{,}50$) prima in aria ($n_m = 1$) e poi immersa in acqua ($n_m = 4/3 \approx 1{,}33$). Dall'equazione del costruttore, il fattore geometrico $\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$ non cambia, quindi:</p>
  $$\frac{f_{\text{acqua}}}{f_{\text{aria}}} = \frac{n_l / n_{\text{aria}} - 1}{n_l / n_{\text{acqua}} - 1} = \frac{1{,}50 - 1}{1{,}50 / (4/3) - 1} = \frac{0{,}50}{1{,}125 - 1} = \frac{0{,}50}{0{,}125} = 4.$$
  <p>In acqua la distanza focale <strong>quadruplica</strong> (la lente perde gran parte del suo potere convergente perché la differenza di indice col mezzo esterno diventa molto più piccola!). Se il liquido avesse $n_m = n_l$, sarebbe $1/f = 0$ ($f = \infty$, la lente diventerebbe invisibile!). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Distanza minima tra oggetto e immagine reale in una lente convergente ($4f$)</div>
  <p>La distanza tra un oggetto reale ($p > f$) e la sua immagine reale ($q = \frac{pf}{p-f} > 0$) è $L = p + q = \frac{p^2}{p - f}$. Poniamo $p - f = x > 0$ (quindi $p = f + x$):</p>
  $$L = \frac{(f + x)^2}{x} = \frac{f^2 + 2fx + x^2}{x} = x + \frac{f^2}{x} + 2f.$$
  <p>Per la disuguaglianza AM-GM ($x + \frac{f^2}{x} \ge 2\sqrt{x\cdot f^2/x} = 2f$), il valore minimo è $L_{\min} = 2f + 2f = 4f$, raggiunto esattamente per $x = f \implies p = 2f, q = 2f$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Lente convergente come proiettore e calcolo delle diottrie</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una diapositiva alta $2{,}0\,\text{cm}$ è posta a $p = 25\,\text{cm}$ da una lente convergente di distanza focale $f = +20\,\text{cm}$. Calcola il potere diottrico della lente, la posizione dello schermo su cui l'immagine è a fuoco e l'altezza dell'immagine proiettata.</p>
    <ol class="step-list">
      <li><strong>Potere diottrico:</strong> convertiamo $f = 20\,\text{cm} = 0{,}20\,\text{m}$:
      $$D = \frac{1}{0{,}20\,\text{m}} = +5{,}0\,\text{D}.$$</li>
      <li><strong>Posizione immagine:</strong>
      $$q = \frac{p f}{p - f} = \frac{25 \cdot 20}{25 - 20} = \frac{500}{5} = +100\,\text{cm} = +1{,}0\,\text{m}$$
      dal lato opposto alla diapositiva (reale).</li>
      <li><strong>Ingrandimento e altezza:</strong>
      $$G = -\frac{q}{p} = -\frac{100}{25} = -4{,}0 \implies h_i = -4{,}0 \cdot 2{,}0 = -8{,}0\,\text{cm} \quad (\text{capovolta, } 4\times).$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Lente d'ingrandimento (oggetto tra fuoco e lente)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un orologiaio usa una lente convergente di potere diottrico $D = +10\,\text{D}$ per esaminare un ingranaggio posto a $p = 7{,}5\,\text{cm}$ dalla lente. Dove appare l'immagine e di quanto è ingrandita?</p>
    <ol class="step-list">
      <li>Distanza focale: $f = \frac{1}{10\,\text{m}^{-1}} = 0{,}10\,\text{m} = +10\,\text{cm}$.</li>
      <li>Poiché $p = 7{,}5 < f = 10\,\text{cm}$, la lente funge da lente d'ingrandimento:
      $$\frac{1}{q} = \frac{1}{10} - \frac{1}{7{,}5} = \frac{3 - 4}{30} = -\frac{1}{30} \implies q = -30\,\text{cm}.$$</li>
      <li>Ingrandimento: $G = -\dfrac{-30}{7{,}5} = +4{,}0$ (immagine <strong>virtuale, diritta e ingrandita $4$ volte</strong> dallo stesso lato dell'oggetto).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Lente divergente con potere negativo</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una lente per miopia ha potere diottrico $D = -2{,}0\,\text{D}$. Se un oggetto reale si trova a $p = 50\,\text{cm}$ dalla lente, determina distanza focale, posizione e natura dell'immagine.</p>
    <ol class="step-list">
      <li>Distanza focale: $f = \frac{1}{-2{,}0\,\text{D}} = -0{,}50\,\text{m} = -50\,\text{cm}$.</li>
      <li>Posizione immagine (notare che qui $p = |f|$!):
      $$\frac{1}{q} = \frac{1}{-50} - \frac{1}{50} = -\frac{2}{50} = -\frac{1}{25} \implies q = -25\,\text{cm}.$$</li>
      <li>Ingrandimento: $G = -\dfrac{-25}{50} = +0{,}50$. L'immagine è <strong>virtuale, diritta e dimezzata</strong>, posta a $25\,\text{cm}$ dallo stesso lato dell'oggetto.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Costruzione con i tre raggi principali in una lente sottile convergente con oggetto tra f e 2f">
    <!-- Optical axis -->
    <line x1="25" y1="118" x2="715" y2="118" stroke="#9aa4b2" stroke-width="1.4" stroke-dasharray="6,4"></line>
    <!-- Converging lens at x=310 -->
    <path d="M 310 28 Q 332 118, 310 208 Q 288 118, 310 28 Z" fill="rgba(57, 197, 207, 0.20)" stroke="#39c5cf" stroke-width="2.2"></path>
    <text x="310" y="222" font-family="system-ui, sans-serif" font-size="10.5" fill="#39c5cf" text-anchor="middle">Lente convergente (f &gt; 0)</text>

    <!-- Foci at f = 110 -> F1=200, F2=420 -->
    <circle cx="200" cy="118" r="4" fill="#e3b341"></circle>
    <text x="200" y="136" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">F</text>
    <circle cx="420" cy="118" r="4" fill="#e3b341"></circle>
    <text x="420" y="136" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">F'</text>
    <circle cx="90" cy="118" r="3.5" fill="#58a6ff"></circle>
    <text x="90" y="136" font-family="ui-monospace, monospace" font-size="10" fill="#58a6ff" text-anchor="middle">2F</text>

    <!-- Object at x=135 (between 2F=90 and F=200), height=44 (tip at y=74) -->
    <!-- p = 175, f = 110 -> q = 175*110/65 ≈ 296 -> x_img = 606, G = -1.69 -> h_img ≈ 74 (tip y=192) -->
    <line x1="135" y1="118" x2="135" y2="80" stroke="#3fb950" stroke-width="3.5"></line>
    <polygon points="129,82 135,70 141,82" fill="#3fb950"></polygon>
    <text x="135" y="136" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">O</text>

    <!-- Ray 1: parallel -> lens (310,74) -> through F'(420,118) -> (606,192) -->
    <line x1="135" y1="74" x2="310" y2="74" stroke="#e3b341" stroke-width="2"></line>
    <line x1="310" y1="74" x2="635" y2="204" stroke="#e3b341" stroke-width="2"></line>

    <!-- Ray 2: straight through optical center O(310,118) -> (606,192) -->
    <line x1="135" y1="74" x2="635" y2="200" stroke="#58a6ff" stroke-width="2"></line>

    <!-- Image real inverted at x=606, tip y=192 -->
    <line x1="606" y1="118" x2="606" y2="184" stroke="#f78166" stroke-width="3.5"></line>
    <polygon points="600,182 606,194 612,182" fill="#f78166"></polygon>
    <text x="606" y="108" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">I (reale, ingrandita)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Lente convergente con $f < p < 2f$: il raggio parallelo $\to F'$ (giallo) e il raggio centrale indeviato (blu) formano un'immagine reale, capovolta e ingrandita oltre $2F'$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 205" width="720" height="205" role="img" aria-label="Costruzione con i raggi principali in una lente divergente">
    <line x1="30" y1="112" x2="690" y2="112" stroke="#9aa4b2" stroke-width="1.4" stroke-dasharray="6,4"></line>
    <!-- Diverging lens symbol at x=360 -->
    <path d="M 342 26 Q 360 112, 342 190 L 378 190 Q 360 112, 378 26 Z" fill="rgba(210, 168, 255, 0.18)" stroke="#d2a8ff" stroke-width="2"></path>
    <text x="360" y="201" font-family="system-ui, sans-serif" font-size="10.5" fill="#d2a8ff" text-anchor="middle">Lente divergente (f &lt; 0)</text>

    <!-- Focus F at x=250 (f=-110) -->
    <circle cx="250" cy="112" r="4" fill="#e3b341"></circle>
    <text x="250" y="130" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">F</text>

    <!-- Object at x=140 (p=220), tip y=52 (h=60) -->
    <!-- q = 220*(-110)/330 = -73.3 -> x_img = 286.7, h_img = 20 (tip y=92) -->
    <line x1="140" y1="112" x2="140" y2="60" stroke="#3fb950" stroke-width="3.5"></line>
    <polygon points="134,62 140,50 146,62" fill="#3fb950"></polygon>
    <text x="140" y="130" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">O</text>

    <!-- Ray 1: parallel to (360,52) -> diverges as if from F(250,112) -->
    <line x1="140" y1="52" x2="360" y2="52" stroke="#e3b341" stroke-width="2"></line>
    <line x1="360" y1="52" x2="470" y2="-8" stroke="#e3b341" stroke-width="2"></line>
    <line x1="250" y1="112" x2="360" y2="52" stroke="#e3b341" stroke-width="1.5" stroke-dasharray="4,3"></line>

    <!-- Ray 2: straight through optical center (360,112) -->
    <line x1="140" y1="52" x2="540" y2="161" stroke="#58a6ff" stroke-width="2"></line>

    <!-- Virtual image at x=287, tip y=92 -->
    <line x1="287" y1="112" x2="287" y2="96" stroke="#f78166" stroke-width="3" stroke-dasharray="4,2"></line>
    <polygon points="282,98 287,88 292,98" fill="#f78166"></polygon>
    <text x="287" y="130" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="middle">I (virt.)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Lente divergente: per qualsiasi posizione dell'oggetto reale, forma <strong>sempre</strong> un'immagine virtuale, diritta e rimpicciolita tra $F$ e la lente (stesso lato dell'oggetto).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Calcolare le diottrie usando la focale in centimetri</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $f = 25\,\text{cm}$, scrivere $D = 1/25 = 0{,}04\,\text{D}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la diottria è definita come $\text{m}^{-1}$, non $\text{cm}^{-1}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> converti sempre $f$ in <strong>metri</strong>: $f = 0{,}25\,\text{m} \implies D = 1/0{,}25 = +4\,\text{D}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che la lente convessa corrisponda allo specchio convesso</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Sia la lente convessa sia lo specchio convesso sono divergenti».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è il contrario! Lo specchio <em>concavo</em> e la lente <em>convessa</em> sono entrambi <strong>convergenti</strong> ($f > 0$); lo specchio <em>convesso</em> e la lente <em>concava</em> sono entrambi <strong>divergenti</strong> ($f < 0$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> in aria, lente spessa al centro (convessa) $\implies$ convergente ($f > 0$); lente sottile al centro (concava) $\implies$ divergente ($f < 0$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che coprendo metà di una lente sparisca metà dell'immagine</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se copro con un cartoncino la metà inferiore di una lente convergente, sull'immagine proiettata sparirà la parte inferiore».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> da ogni singolo punto dell'oggetto partono raggi che attraversano <em>tutta</em> la lente! Coprendone metà, l'immagine resta <strong>intera</strong> ma diventa meno luminosa (dimezzata l'intensità).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> coprire parte della lente riduce solo la <em>luminosità</em>, non taglia geometricamente l'immagine.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare l'effetto del mezzo esterno sulla distanza focale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> pensare che una lente di vetro abbia sempre la stessa focale sia in aria sia immersa in acqua.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la deviazione dipende dal <em>rapporto</em> $n_l / n_m$. In acqua il salto d'indice è minore, quindi la lente rifrange meno e la focale aumenta molto!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> se $n_m$ aumenta (avvicinandosi a $n_l$), $|f|$ aumenta; se $n_m > n_l$, la lente inverte il comportamento (da convergente diventa divergente!).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Lenti in aria:</strong> convessa (spessa al centro) = <em>convergente</em> ($f > 0, D > 0$); concava (sottile al centro) = <em>divergente</em> ($f < 0, D < 0$).</li>
    <li><strong>Equazioni:</strong> $\frac{1}{p} + \frac{1}{q} = \frac{1}{f} = D$; $\; G = -\frac{q}{p}$; $\; D = \frac{1}{f\,[\text{m}]}$ (diottrie).</li>
    <li><strong>Lente divergente:</strong> immagine sempre <em>virtuale, diritta e rimpicciolita</em>.</li>
    <li><strong>Lente convergente:</strong> $p > f \implies$ reale e capovolta; $p < f \implies$ virtuale, diritta e ingrandita (lente d'ingrandimento).</li>
    <li><strong>Equazione del costruttore:</strong> dipende da $n_l/n_m$; immersa in acqua, la focale di una lente di vetro aumenta.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il potere diottrico $D$ (in diottrie) di: (a) una lente convergente con distanza focale $f = +40\,\text{cm}$; (b) una lente divergente con distanza focale $f = -25\,\text{cm}$.</p>`,
      answer: String.raw`(a) $+2{,}5\,\text{D}$; (b) $-4{,}0\,\text{D}$.`,
      solution: String.raw`
<ol>
  <li>$f = +0{,}40\,\text{m} \implies D = \dfrac{1}{+0{,}40} = +2{,}5\,\text{D}$.</li>
  <li>$f = -0{,}25\,\text{m} \implies D = \dfrac{1}{-0{,}25} = -4{,}0\,\text{D}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un oggetto è posto a $p = 30\,\text{cm}$ da una lente convergente di focale $f = +10\,\text{cm}$. Determina la posizione dell'immagine $q$, la sua natura e l'ingrandimento lineare $G$.</p>`,
      answer: String.raw`$q = +15\,\text{cm}$ (reale); $G = -0{,}50$ (capovolta e dimezzata).`,
      solution: String.raw`
<ol>
  <li>$q = \dfrac{pf}{p-f} = \dfrac{30 \cdot 10}{30 - 10} = \dfrac{300}{20} = +15\,\text{cm}$ (reale, lato opposto).</li>
  <li>$G = -\dfrac{15}{30} = -0{,}50$ (capovolta, altezza dimezzata).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una lente sottile convergente di focale $f = +15\,\text{cm}$ deve proiettare su una parete un'immagine reale ingrandita $2$ volte ($|G| = 2$). Calcola la distanza tra l'oggetto e la parete ($p + q$).</p>`,
      answer: String.raw`$p = 22{,}5\,\text{cm}$; $q = 45\,\text{cm}$; distanza totale $= 67{,}5\,\text{cm}$.`,
      solution: String.raw`
<ol>
  <li>Immagine reale $\implies$ capovolta, quindi $G = -q/p = -2 \implies q = 2p$.</li>
  <li>Sostituendo nell'equazione delle lenti sottili:
  $$\frac{1}{p} + \frac{1}{2p} = \frac{1}{15} \implies \frac{3}{2p} = \frac{1}{15} \implies 2p = 45 \implies p = 22{,}5\,\text{cm}.$$</li>
  <li>$q = 2p = 45\,\text{cm}$. Distanza oggetto–parete: $p + q = 22{,}5 + 45 = 67{,}5\,\text{cm}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una lente biconvessa simmetrica ($|R_1| = |R_2| = 20\,\text{cm}$) è fatta di vetro con indice $n = 1{,}50$. Calcola la sua distanza focale $f$ e il potere diottrico $D$ in aria.</p>`,
      answer: String.raw`$f = +20\,\text{cm} = +0{,}20\,\text{m}$; $D = +5{,}0\,\text{D}$.`,
      solution: String.raw`
<p>Per una lente biconvessa simmetrica in aria ($R_1 = +20\,\text{cm}, R_2 = -20\,\text{cm}$):</p>
$$\frac{1}{f} = (n - 1)\frac{2}{R} = (1{,}50 - 1)\cdot\frac{2}{20\,\text{cm}} = 0{,}50 \cdot \frac{1}{10\,\text{cm}} = \frac{1}{20\,\text{cm}}.$$
<p>Quindi $f = +20\,\text{cm} = +0{,}20\,\text{m}$ e $D = 1/0{,}20 = +5{,}0\,\text{D}$.</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un'immagine nitida viene proiettata su uno schermo da una lente convergente. Se si copre con del nastro nero opaco la <strong>metà superiore</strong> della lente, che cosa accade all'immagine sullo schermo?</p>`,
      options: [
        { label: "A", text: String.raw`Scompare la metà superiore dell'immagine` },
        { label: "B", text: String.raw`Scompare la metà inferiore dell'immagine` },
        { label: "C", text: String.raw`L'immagine rimane completa e nitida, ma meno luminosa` },
        { label: "D", text: String.raw`L'immagine si rimpicciolisce della metà` },
        { label: "E", text: String.raw`L'immagine scompare completamente` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Ogni singolo punto dell'oggetto invia raggi luminosi su <em>tutta</em> la superficie della lente; la metà inferiore della lente basta comunque a rifrangere raggi da ogni punto dell'oggetto verso lo schermo. Quindi l'immagine resta <strong>completa e identica in posizione e grandezza</strong>, ma riceve metà luce e appare <strong>meno luminosa</strong> (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A e B:</strong> trappola intuitiva molto comune (si pensa erroneamente che la parte alta della lente formi solo la parte alta dell'immagine).</li>
    <li><strong>D:</strong> la dimensione dipende solo da $p$ e $f$, non dal diametro della lente.</li>
    <li><strong>E:</strong> occorrerebbe coprire l'intera lente.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un oggetto reale si trova davanti a una lente convergente di focale $f = 20\,\text{cm}$. Affinché si formi un'immagine <strong>virtuale e ingrandita</strong>, la distanza oggetto $p$ deve soddisfare:</p>`,
      options: [
        { label: "A", text: String.raw`$p > 40\,\text{cm}$` },
        { label: "B", text: String.raw`$p = 40\,\text{cm}$` },
        { label: "C", text: String.raw`$20\,\text{cm} < p < 40\,\text{cm}$` },
        { label: "D", text: String.raw`$p = 20\,\text{cm}$` },
        { label: "E", text: String.raw`$0 < p < 20\,\text{cm}$` }
      ],
      correctOption: "E",
      solution: String.raw`
<p>Una lente convergente forma un'immagine virtuale ($q < 0$), diritta e ingrandita ($G > +1$) solo quando l'oggetto è posto <strong>tra il fuoco e la lente</strong>, cioè $0 < p < f = 20\,\text{cm}$ (opzione <strong>E</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A, B e C:</strong> tutti i casi con $p > f$ generano un'immagine <em>reale e capovolta</em>.</li>
    <li><strong>D ($p = 20\,\text{cm}$):</strong> oggetto nel fuoco $\implies$ raggi emergenti paralleli (immagine all'infinito).</li>
  </ul>
</div>
`
    }
  ]
};
