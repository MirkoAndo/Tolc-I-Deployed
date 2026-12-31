window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-04"] = {
  id: "m4-04",
  sections: {
    intro: String.raw`
<p>Oltre agli specchi piani, nella vita quotidiana e nella fisica compaiono ovunque <strong>specchi sferici</strong>: lo specchio <strong>concavo</strong> (usato per ingrandire nei cosmetici o concentrare i raggi solari e la luce nei fari) e lo specchio <strong>convesso</strong> (usato come specchietto retrovisore delle auto o agli incroci stradali per ampliare il campo visivo).</p>
<p>L'aspetto più bello dell'ottica parassiale è che una sola equazione semplicissima — la <strong>legge dei punti coniugati</strong> $\frac{1}{p} + \frac{1}{q} = \frac{1}{f}$ — unita all'<strong>ingrandimento lineare</strong> $G = -q/p$ permette di prevedere posizione, dimensione, verso e natura (reale o virtuale) di qualunque immagine.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere <strong>specchio concavo (convergente)</strong> e <strong>specchio convesso (divergente)</strong>, individuando vertice $V$, centro di curvatura $C$, asse ottico e fuoco ($f = R/2$).</li>
  <li>Applicare rigorosamente la <strong>convenzione dei segni</strong> e l'<strong>equazione dei punti coniugati</strong> ($\frac{1}{p} + \frac{1}{q} = \frac{1}{f}$) insieme all'ingrandimento ($G = -q/p$).</li>
  <li>Costruire graficamente l'immagine usando i <strong>tre raggi principali</strong>.</li>
  <li>Ricordare a colpo d'occhio i casi notevoli (specchio convesso: <em>sempre virtuale, diritta e rimpicciolita</em>; specchio concavo: tutti i casi al variare di $p$ rispetto a $f$ e $2f$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 4.1: leggi della riflessione, differenza tra immagine reale e virtuale, geometria elementare.</p>
`,
    theory: String.raw`
<h3>1. Specchi concavi e convessi: geometria di base</h3>
<p>Uno <strong>specchio sferico</strong> è una calotta ricavata da una superficie sferica di raggio $R$ e centro $C$. Il punto centrale dello specchio si chiama <strong>vertice $V$</strong>, e la retta passante per $C$ e $V$ è l'<strong>asse ottico</strong>:</p>
<ul>
  <li><strong>Specchio concavo (convergente):</strong> la superficie riflettente è quella <em>interna</em>. I raggi paralleli all'asse ottico, dopo la riflessione, convergono nel <strong>fuoco reale $F$</strong> posto davanti allo specchio a distanza <strong>$f = R/2$</strong> (nell'approssimazione parassiale, cioè per raggi vicini all'asse ottico).</li>
  <li><strong>Specchio convesso (divergente):</strong> la superficie riflettente è quella <em>esterna</em>. I raggi paralleli all'asse ottico divergono come se provenissero da un <strong>fuoco virtuale $F$</strong> posto dietro lo specchio ($f = -R/2 < 0$).</li>
</ul>

<h3>2. I tre raggi principali per la costruzione grafica</h3>
<p>Per localizzare la punta dell'immagine di un oggetto verticale posto sull'asse ottico bastano due qualsiasi tra tre raggi notevoli:</p>
<ol>
  <li><strong>Raggio parallelo:</strong> parte parallelo all'asse ottico e si riflette passando per il fuoco $F$ (o sembrando provenire da $F$ nello specchio convesso).</li>
  <li><strong>Raggio focale:</strong> passa per (o punta verso) il fuoco $F$ e si riflette <em>parallelo</em> all'asse ottico.</li>
  <li><strong>Raggio centrale:</strong> passa per (o punta verso) il centro $C$, quindi incide perpendicolarmente allo specchio e torna indietro esattamente su sé stesso.</li>
</ol>

<h3>3. Convenzione dei segni e classificazione delle immagini</h3>
<p>L'equazione dei punti coniugati $\frac{1}{p} + \frac{1}{q} = \frac{1}{f}$ e l'ingrandimento $G = -\frac{q}{p} = \frac{h_i}{h_o}$ funzionano universalmente se si rispetta con rigore la convenzione dei segni (lato riflettente $=$ positivo):</p>
<ul>
  <li><strong>Distanza focale $f$:</strong> <strong>$+$</strong> per specchio <em>concavo</em> ($f = +R/2$); <strong>$-$</strong> per specchio <em>convesso</em> ($f = -R/2$).</li>
  <li><strong>Distanza oggetto $p$:</strong> <strong>$+$</strong> per oggetti reali (posti davanti allo specchio).</li>
  <li><strong>Distanza immagine $q$:</strong> <strong>$+$</strong> $\implies$ immagine <strong>reale</strong> (davanti allo specchio, proiettabile); <strong>$-$</strong> $\implies$ immagine <strong>virtuale</strong> (dietro lo specchio, non proiettabile).</li>
  <li><strong>Ingrandimento $G = -q/p$:</strong> se <strong>$G > 0$</strong> l'immagine è <strong>diritta</strong>; se <strong>$G < 0$</strong> è <strong>capovolta</strong>. Se $|G| > 1$ è ingrandita; se $|G| < 1$ è rimpicciolita.</li>
</ul>
<p>Nota un legame comodissimo: per un oggetto reale ($p > 0$), <em>tutte</em> le immagini reali ($q > 0$) sono <strong>capovolte</strong> ($G < 0$), e <em>tutte</em> le immagini virtuali ($q < 0$) sono <strong>diritte</strong> ($G > 0$)!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Fuoco ($F$) e distanza focale ($f$)</div>
  <p>Il <strong>fuoco</strong> di uno specchio sferico è il punto sull'asse ottico in cui convergono (specchio concavo, $F$ reale) o da cui sembrano divergere (specchio convesso, $F$ virtuale) i raggi parassiali incidenti parallelamente all'asse. La distanza focale è $f = \pm \dfrac{R}{2}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Equazione dei punti coniugati e ingrandimento</div>
  <p>Nell'approssimazione di piccoli angoli (raggi parassiali), la distanza oggetto $p$, la distanza immagine $q$ e la distanza focale $f$ sono legate da $\dfrac{1}{p} + \dfrac{1}{q} = \dfrac{1}{f}$. L'<strong>ingrandimento trasversale lineare</strong> è $G = \dfrac{h_i}{h_o} = -\dfrac{q}{p}$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule operative per specchi sferici</div>
  <ul>
    <li><strong>Distanza focale:</strong> $f = +\dfrac{R}{2}$ (concavo); $\quad f = -\dfrac{R}{2}$ (convesso); $\quad f = \infty$ (piano).</li>
    <li><strong>Equazione dei punti coniugati:</strong> $\dfrac{1}{p} + \dfrac{1}{q} = \dfrac{1}{f} \iff q = \dfrac{p\,f}{p - f}$.</li>
    <li><strong>Ingrandimento lineare:</strong> $G = \dfrac{h_i}{h_o} = -\dfrac{q}{p} = \dfrac{f}{f - p}$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Tipo specchio / Posizione oggetto</th>
        <th class="center">Posizione $q$</th>
        <th class="center">Natura</th>
        <th class="center">Orientamento</th>
        <th class="center">Dimensione ($|G|$)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Concavo:</strong> $p > 2f$ (oltre $C$)</td><td class="center">$f < q < 2f$</td><td class="center">Reale</td><td class="center">Capovolta</td><td class="center">Rimpicciolita</td></tr>
      <tr><td><strong>Concavo:</strong> $p = 2f$ (in $C$)</td><td class="center">$q = 2f$</td><td class="center">Reale</td><td class="center">Capovolta</td><td class="center">Uguale ($G = -1$)</td></tr>
      <tr><td><strong>Concavo:</strong> $f < p < 2f$</td><td class="center">$q > 2f$</td><td class="center">Reale</td><td class="center">Capovolta</td><td class="center">Ingrandita</td></tr>
      <tr><td><strong>Concavo:</strong> $p = f$ (in $F$)</td><td class="center">$q = \infty$</td><td class="center">—</td><td class="center">—</td><td class="center">Nessuna immagine (raggi $\parallel$)</td></tr>
      <tr><td><strong>Concavo:</strong> $p < f$ (tra $F$ e $V$)</td><td class="center">$q < 0$</td><td class="center">Virtuale</td><td class="center">Diritta</td><td class="center">Ingrandita ($G > +1$)</td></tr>
      <tr><td><strong>Convesso:</strong> <em>qualunque</em> $p > 0$</td><td class="center">$f < q < 0$</td><td class="center">Virtuale</td><td class="center">Diritta</td><td class="center"><strong>Sempre rimpicciolita</strong></td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché lo specchio convesso dà sempre un'immagine virtuale, diritta e rimpicciolita</div>
  <p>Per uno specchio convesso la focale è negativa: $f = -|f| < 0$, mentre per un oggetto reale $p > 0$. Dalla formula risolta per $q$:</p>
  $$q = \frac{p f}{p - f} = \frac{-p |f|}{p + |f|}.$$
  <p>Osserviamo tre conseguenze immediate:</p>
  <ol>
    <li>Il numeratore è negativo e il denominatore positivo $\implies$ <strong>$q < 0$ sempre</strong> (immagine sempre <strong>virtuale</strong>).</li>
    <li>L'ingrandimento vale $G = -\dfrac{q}{p} = +\dfrac{|f|}{p + |f|} > 0$ $\implies$ immagine sempre <strong>diritta</strong>.</li>
    <li>Poiché $p > 0$, si ha $|f| < p + |f| \implies$ <strong>$0 < G < 1$ sempre</strong> (immagine sempre <strong>rimpicciolita</strong>). $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula di ingrandimento $G = -q/p$</div>
  <p>Consideriamo il raggio che parte dalla punta dell'oggetto (altezza $h_o$ a distanza $p$) e colpisce il vertice $V$ dello specchio. In $V$ l'asse ottico coincide con la normale, quindi $\theta_i = \theta_r$. I due triangoli rettangoli (oggetto–asse–$V$ e immagine–asse–$V$) sono dunque simili:</p>
  $$\frac{|h_i|}{h_o} = \frac{|q|}{p}.$$
  <p>Per un'immagine reale ($q > 0$) essa risulta capovolta ($h_i < 0$), il che impone il segno meno nella formula algebrica: $G = \dfrac{h_i}{h_o} = -\dfrac{q}{p}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Specchio concavo con oggetto oltre il centro di curvatura</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un oggetto alto $h_o = 6{,}0\,\text{cm}$ è posto a $p = 30\,\text{cm}$ davanti a uno specchio concavo di raggio di curvatura $R = 20\,\text{cm}$. Determina posizione, natura, orientamento e altezza dell'immagine.</p>
    <ol class="step-list">
      <li>Distanza focale (concavo, quindi $+$): $f = +R/2 = +10\,\text{cm}$.</li>
      <li>Applichiamo l'equazione dei punti coniugati:
      $$\frac{1}{q} = \frac{1}{f} - \frac{1}{p} = \frac{1}{10} - \frac{1}{30} = \frac{3 - 1}{30} = \frac{2}{30} = \frac{1}{15} \implies q = +15\,\text{cm}.$$</li>
      <li>Ingrandimento e altezza:
      $$G = -\frac{q}{p} = -\frac{15}{30} = -0{,}50 \implies h_i = G\,h_o = -0{,}50 \cdot 6{,}0 = -3{,}0\,\text{cm}.$$</li>
      <li>Poiché $q > 0$ e $G = -0{,}5$, l'immagine è <strong>reale, capovolta e dimezzata</strong> ($3{,}0\,\text{cm}$), formata a $15\,\text{cm}$ davanti allo specchio (tra $F$ e $C$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Specchio da trucco (concavo con $p < f$)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Si pone un viso a $p = 12\,\text{cm}$ davanti a uno specchio concavo di distanza focale $f = +20\,\text{cm}$. Dove si forma l'immagine e qual è il suo ingrandimento?</p>
    <ol class="step-list">
      <li>Equazione dei punti coniugati:
      $$\frac{1}{q} = \frac{1}{20} - \frac{1}{12} = \frac{3 - 5}{60} = -\frac{2}{60} = -\frac{1}{30} \implies q = -30\,\text{cm}.$$</li>
      <li>Ingrandimento:
      $$G = -\frac{q}{p} = -\frac{-30}{12} = +2{,}5.$$</li>
      <li>Poiché $q < 0$ e $G > +1$, l'immagine è <strong>virtuale, diritta e ingrandita $2{,}5$ volte</strong>, situata a $30\,\text{cm}$ dietro lo specchio!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Specchietto retrovisore convesso</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Uno specchio convesso stradale ha raggio di curvatura $R = 2{,}0\,\text{m}$. Un'auto si trova a $p = 9{,}0\,\text{m}$ davanti allo specchio. Determina posizione e ingrandimento dell'immagine.</p>
    <ol class="step-list">
      <li>Specchio convesso $\implies$ focale <strong>negativa</strong>: $f = -R/2 = -1{,}0\,\text{m}$.</li>
      <li>Calcolo di $q$:
      $$q = \frac{p f}{p - f} = \frac{9{,}0 \cdot (-1{,}0)}{9{,}0 - (-1{,}0)} = \frac{-9{,}0}{10{,}0} = -0{,}90\,\text{m}.$$</li>
      <li>Ingrandimento:
      $$G = -\frac{-0{,}90}{9{,}0} = +0{,}10 = +\frac{1}{10}.$$</li>
      <li>L'immagine è <strong>virtuale, diritta e rimpicciolita a $1/10$</strong> della dimensione reale, situata $90\,\text{cm}$ dietro lo specchio.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Costruzione con i raggi principali di un'immagine reale capovolta in uno specchio concavo">
    <!-- Optical axis -->
    <line x1="30" y1="120" x2="660" y2="120" stroke="#9aa4b2" stroke-width="1.4" stroke-dasharray="6,4"></line>
    <!-- Concave mirror arc at x=560 -->
    <path d="M 540 28 Q 585 120, 540 212" fill="none" stroke="#39c5cf" stroke-width="4"></path>
    <circle cx="562" cy="120" r="3" fill="#39c5cf"></circle>
    <text x="572" y="135" font-family="ui-monospace, monospace" font-size="11" fill="#39c5cf">V</text>

    <!-- F at x=420 (f=142), C at x=278 (R=284) -->
    <circle cx="420" cy="120" r="4" fill="#e3b341"></circle>
    <text x="420" y="138" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">F</text>
    <circle cx="278" cy="120" r="4" fill="#58a6ff"></circle>
    <text x="278" y="138" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">C</text>

    <!-- Object beyond C at x=160, height 66 (tip at 160,54) -->
    <line x1="160" y1="120" x2="160" y2="58" stroke="#3fb950" stroke-width="3.5"></line>
    <polygon points="154,60 160,48 166,60" fill="#3fb950"></polygon>
    <text x="160" y="140" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">Oggetto O</text>

    <!-- Ray 1: parallel to axis -> hits mirror at (554,54) -> through F(420,120) -->
    <line x1="160" y1="54" x2="554" y2="54" stroke="#e3b341" stroke-width="2"></line>
    <line x1="554" y1="54" x2="310" y2="174" stroke="#e3b341" stroke-width="2"></line>

    <!-- Ray 2: through F(420,120) -> hits mirror at (554,154) -> parallel back -->
    <line x1="160" y1="54" x2="554" y2="154" stroke="#d2a8ff" stroke-width="2"></line>
    <line x1="554" y1="154" x2="300" y2="154" stroke="#d2a8ff" stroke-width="2"></line>

    <!-- Intersection approx at (352,154) -> Image inverted between F and C -->
    <line x1="352" y1="120" x2="352" y2="148" stroke="#f78166" stroke-width="3.2"></line>
    <polygon points="346,146 352,158 358,146" fill="#f78166"></polygon>
    <text x="352" y="110" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="middle">I (reale)</text>

    <text x="370" y="218" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Specchio concavo con p &gt; 2f → immagine reale, capovolta e rimpicciolita (tra F e C)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Costruzione grafica con due raggi principali in uno specchio concavo: raggio parallelo $\to$ fuoco (giallo) e raggio focale $\to$ parallelo (viola).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 205" width="720" height="205" role="img" aria-label="Costruzione con i raggi principali in uno specchio convesso: immagine sempre virtuale, diritta e rimpicciolita">
    <line x1="40" y1="118" x2="670" y2="118" stroke="#9aa4b2" stroke-width="1.4" stroke-dasharray="6,4"></line>
    <!-- Convex mirror bending left toward object -->
    <path d="M 380 26 Q 338 118, 380 200" fill="none" stroke="#39c5cf" stroke-width="4"></path>
    <text x="360" y="198" font-family="system-ui, sans-serif" font-size="10.5" fill="#39c5cf" text-anchor="end">Specchio convesso</text>

    <!-- Virtual F and C behind mirror -->
    <circle cx="485" cy="118" r="4" fill="#e3b341"></circle>
    <text x="485" y="136" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">F (f &lt; 0)</text>
    <circle cx="600" cy="118" r="4" fill="#58a6ff"></circle>
    <text x="600" y="136" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#58a6ff" text-anchor="middle">C</text>

    <!-- Object -->
    <line x1="150" y1="118" x2="150" y2="54" stroke="#3fb950" stroke-width="3.5"></line>
    <polygon points="144,56 150,44 156,56" fill="#3fb950"></polygon>
    <text x="150" y="138" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">Oggetto O</text>

    <!-- Ray 1 parallel to mirror -> diverges as if from F -->
    <line x1="150" y1="50" x2="365" y2="50" stroke="#e3b341" stroke-width="2"></line>
    <line x1="365" y1="50" x2="220" y2="10" stroke="#e3b341" stroke-width="2"></line>
    <line x1="365" y1="50" x2="485" y2="118" stroke="#e3b341" stroke-width="1.5" stroke-dasharray="4,3"></line>

    <!-- Ray 2 toward C -->
    <line x1="150" y1="50" x2="360" y2="82" stroke="#d2a8ff" stroke-width="2"></line>
    <line x1="360" y1="82" x2="600" y2="118" stroke="#d2a8ff" stroke-width="1.5" stroke-dasharray="4,3"></line>

    <!-- Virtual image intersection approx at (432, 88) -->
    <line x1="432" y1="118" x2="432" y2="94" stroke="#f78166" stroke-width="3" stroke-dasharray="4,2"></line>
    <polygon points="427,96 432,85 437,96" fill="#f78166"></polygon>
    <text x="432" y="136" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="middle">I (virt.)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Specchio convesso: i raggi divergenti si incrociano nei loro prolungamenti dietro lo specchio, generando <strong>sempre</strong> un'immagine virtuale, diritta e rimpicciolita.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare il segno meno per la focale dello specchio convesso</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> inserire $f = +R/2$ nell'equazione dei punti coniugati di uno specchio convesso.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> confonde uno specchio divergente (convesso) con uno convergente (concavo) e fornisce spesso immagini reali impossibili!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> concavo $\implies f = +R/2 > 0$; convesso $\implies f = -R/2 < 0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Calcolare $q$ come $1/f - 1/p$ e dimenticare di fare il reciproco</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> ottenere $\frac{1}{q} = \frac{1}{15}$ e scrivere $q = 0{,}067\,\text{cm}$ anziché $15\,\text{cm}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'equazione fornisce $1/q$, non $q$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ribalta sempre la frazione finale (oppure usa direttamente $q = \frac{pf}{p-f}$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere la relazione tra $R$ ed $f$ ($f = 2R$ vs $f = R/2$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> porre $f = 2R$ anziché $R/2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il fuoco sta <em>a metà strada</em> tra il vertice $V$ e il centro di curvatura $C$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $f = R/2 \iff R = 2f$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Pensare che uno specchio concavo produca solo immagini reali</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Gli specchi concavi danno sempre immagini capovolte».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quando l'oggetto si trova <em>tra il fuoco $F$ e lo specchio</em> ($p < f$, come nello specchio da trucco/barba), l'immagine è <strong>virtuale, diritta e ingrandita</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre il confronto tra $p$ e $f$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Fuoco:</strong> $f = +R/2$ (concavo, convergente); $f = -R/2$ (convesso, divergente).</li>
    <li><strong>Equazioni:</strong> $\frac{1}{p} + \frac{1}{q} = \frac{1}{f} \iff q = \frac{pf}{p-f}$; $\; G = \frac{h_i}{h_o} = -\frac{q}{p}$.</li>
    <li><strong>Segni:</strong> $q > 0$ reale e capovolta ($G < 0$); $q < 0$ virtuale e diritta ($G > 0$).</li>
    <li><strong>Specchio convesso:</strong> immagine <em>sempre</em> virtuale, diritta e rimpicciolita ($0 < G < 1$).</li>
    <li><strong>Specchio concavo:</strong> $p > f \implies$ reale e capovolta; $p = f \implies$ all'infinito; $p < f \implies$ virtuale, diritta e ingrandita.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Uno specchio concavo ha raggio di curvatura $R = 40\,\text{cm}$. Qual è la sua distanza focale? Dove si forma l'immagine di un oggetto posto a $p = 60\,\text{cm}$ e qual è il suo ingrandimento?</p>`,
      answer: String.raw`$f = +20\,\text{cm}$; $q = +30\,\text{cm}$ (reale); $G = -0{,}50$ (capovolta, dimezzata).`,
      solution: String.raw`
<ol>
  <li>$f = +R/2 = +20\,\text{cm}$.</li>
  <li>$q = \dfrac{pf}{p-f} = \dfrac{60 \cdot 20}{60 - 20} = \dfrac{1200}{40} = +30\,\text{cm}$ (reale).</li>
  <li>$G = -\dfrac{q}{p} = -\dfrac{30}{60} = -0{,}50$ (capovolta e dimezzata).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un oggetto alto $10\,\text{cm}$ è posto a $p = 30\,\text{cm}$ davanti a uno specchio convesso con distanza focale $|f| = 15\,\text{cm}$. Calcola posizione $q$ e altezza $h_i$ dell'immagine.</p>`,
      answer: String.raw`$q = -10\,\text{cm}$ (virtuale); $h_i = +3{,}33\,\text{cm}$ (diritta, rimpicciolita).`,
      solution: String.raw`
<ol>
  <li>Specchio convesso $\implies f = -15\,\text{cm}$.</li>
  <li>$q = \dfrac{pf}{p-f} = \dfrac{30 \cdot (-15)}{30 - (-15)} = \dfrac{-450}{45} = -10\,\text{cm}$.</li>
  <li>$G = -\dfrac{-10}{30} = +\dfrac{1}{3} \implies h_i = \dfrac{10}{3} \approx +3{,}33\,\text{cm}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Si vuole usare uno specchio concavo di focale $f = +16\,\text{cm}$ per proiettare su uno schermo un'immagine reale capovolta e <strong>ingrandita $3$ volte</strong> ($G = -3$). A che distanza $p$ va messo l'oggetto e a che distanza $q$ lo schermo?</p>`,
      answer: String.raw`$p \approx 21{,}3\,\text{cm}$ ($64/3\,\text{cm}$); $q = 64\,\text{cm}$.`,
      solution: String.raw`
<ol>
  <li>Da $G = -q/p = -3$ ricaviamo $q = 3p$.</li>
  <li>Sostituiamo in $\dfrac{1}{p} + \dfrac{1}{q} = \dfrac{1}{f}$:
  $$\frac{1}{p} + \frac{1}{3p} = \frac{1}{16} \implies \frac{4}{3p} = \frac{1}{16} \implies 3p = 64 \implies p = \frac{64}{3}\,\text{cm} \approx 21{,}3\,\text{cm}.$$</li>
  <li>Distanza dello schermo: $q = 3p = 64\,\text{cm}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un oggetto posto davanti a uno specchio concavo a $p = 10\,\text{cm}$ produce un'immagine <strong>virtuale</strong> situata $20\,\text{cm}$ dietro lo specchio ($q = -20\,\text{cm}$). Determina la distanza focale $f$ e il raggio di curvatura $R$ dello specchio.</p>`,
      answer: String.raw`$f = +20\,\text{cm}$; $R = 40\,\text{cm}$.`,
      solution: String.raw`
<p>Applichiamo l'equazione dei punti coniugati con $p = +10\,\text{cm}$ e $q = -20\,\text{cm}$:</p>
$$\frac{1}{f} = \frac{1}{10} + \frac{1}{-20} = \frac{2 - 1}{20} = \frac{1}{20} \implies f = +20\,\text{cm}.$$
<p>Il raggio di curvatura è $R = 2f = 40\,\text{cm}$. (Verifica: $p = 10 < f = 20$, quindi immagine virtuale diritta e ingrandita di $+2$ volte.)</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Che tipo di immagine forma <strong>sempre</strong> uno specchio sferico <strong>convesso</strong> di un oggetto reale posto davanti ad esso?</p>`,
      options: [
        { label: "A", text: String.raw`Reale, capovolta e rimpicciolita` },
        { label: "B", text: String.raw`Virtuale, diritta e ingrandita` },
        { label: "C", text: String.raw`Virtuale, diritta e rimpicciolita` },
        { label: "D", text: String.raw`Reale o virtuale a seconda della distanza dal fuoco` },
        { label: "E", text: String.raw`Virtuale, capovolta e della stessa dimensione` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Per uno specchio convesso ($f < 0$), qualsiasi oggetto reale ($p > 0$) genera $q = \frac{-p|f|}{p+|f|} < 0$ e $G = +\frac{|f|}{p+|f|} \in (0, 1)$: immagine <strong>sempre virtuale, diritta e rimpicciolita</strong> (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> corrisponde allo specchio concavo con $p > 2f$.</li>
    <li><strong>B:</strong> corrisponde allo specchio concavo con $p < f$ (specchio da trucco).</li>
    <li><strong>D:</strong> descrive lo specchio concavo, non quello convesso.</li>
    <li><strong>E:</strong> combinazione impossibile per oggetti reali (virtuale implica diritta).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Davanti a uno specchio concavo di distanza focale $f = 20\,\text{cm}$, a quale distanza $p$ occorre posizionare un oggetto affinché la sua immagine reale sia <strong>esattamente della stessa dimensione</strong> dell'oggetto?</p>`,
      options: [
        { label: "A", text: String.raw`$10\,\text{cm}$` },
        { label: "B", text: String.raw`$20\,\text{cm}$` },
        { label: "C", text: String.raw`$30\,\text{cm}$` },
        { label: "D", text: String.raw`$40\,\text{cm}$` },
        { label: "E", text: String.raw`$80\,\text{cm}$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>L'immagine reale ha stessa dimensione dell'oggetto ($G = -1 \implies q = p$) esattamente quando l'oggetto si trova nel <strong>centro di curvatura $C$</strong>, ossia a distanza $p = R = 2f = 2 \cdot 20 = 40\,\text{cm}$ (opzione <strong>D</strong>).</p>
<p>Verifica: $\frac{1}{40} + \frac{1}{40} = \frac{2}{40} = \frac{1}{20} = \frac{1}{f}$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($10\,\text{cm}$):</strong> $p < f$, dà immagine virtuale ingrandita $2\times$.</li>
    <li><strong>B ($20\,\text{cm}$):</strong> $p = f$, l'immagine va all'infinito.</li>
    <li><strong>C ($30\,\text{cm}$):</strong> $f < p < 2f$, dà immagine reale ingrandita ($q = 60, G = -2$).</li>
    <li><strong>E ($80\,\text{cm}$):</strong> $p > 2f$, dà immagine reale rimpicciolita.</li>
  </ul>
</div>
`
    }
  ]
};
