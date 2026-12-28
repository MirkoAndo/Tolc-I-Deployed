window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-02"] = {
  id: "m4-02",
  sections: {
    intro: String.raw`
<p>Le <strong>piramidi</strong> rappresentano la seconda grande famiglia di poliedri dopo i prismi. A differenza del prisma (che ha due basi parallele congruenti), la piramide possiede <strong>una sola base</strong> poligonale e un unico <strong>vertice</strong> esterno ad essa, dando luogo al celebre fattore $\frac{1}{3}$ nel volume ($V = \frac{1}{3}A_b \cdot h$) e a una ricca rete di triangoli rettangoli interni.</p>
<p>Nel <strong>TOLC-I</strong> il cuore di quasi ogni problema sulla piramide è saper distinguere senza esitazione l'<strong>altezza</strong> $h$, l'<strong>apotema di base</strong> $r_b$ (o $a_b$), l'<strong>apotema laterale</strong> $a$ e lo <strong>spigolo laterale</strong> $s$, oltre a padroneggiare il <strong>tetraedro regolare</strong> e le sezioni parallele alla base (che generano una piramide simile più piccola e un <strong>tronco di piramide</strong>).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Classificare piramidi rette, oblique e regolari e calcolare $V, S, F$ verificando la formula di Eulero.</li>
  <li>Visualizzare e applicare correttamente i due triangoli rettangoli fondamentali ($h, r_b, a$ e $h, R_b, s$, più $a, \frac{l}{2}, s$ sulla faccia laterale).</li>
  <li>Padroneggiare le formule di superficie laterale, superficie totale e volume della piramide e del <strong>tetraedro regolare</strong>.</li>
  <li>Risolvere problemi di <strong>sezioni parallele alla base</strong> (scale $k, k^2, k^3$) e calcolare area e volume di un <strong>tronco di piramide</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m1-05">1.5</a>, <a href="#lesson/m2-02">2.2</a>, <a href="#lesson/m2-03">2.3</a>, <a href="#lesson/m3-02">3.2</a>–<a href="#lesson/m3-04">3.4</a> e <a href="#lesson/m4-01">4.1</a> si utilizzano il teorema delle tre perpendicolari, Pitagora, similitudine, poligoni regolari/circoscritti e formula di Eulero.</p>
`,
    theory: String.raw`
<h3>1. Elementi e classificazione delle piramidi</h3>
<p>Data una base poligonale di $n$ lati in un piano $\alpha$ e un punto $V \notin \alpha$ (il <strong>vertice</strong>), la <strong>piramide</strong> è il poliedro formato dalla base e dagli $n$ triangoli che uniscono $V$ con ciascun lato della base (le <em>facce laterali</em>). Una piramide di base $n$-gonale possiede $V_p = n + 1$ vertici, $S_p = 2n$ spigoli e $F_p = n + 1$ facce (Eulero: $(n+1) - 2n + (n+1) = 2$!). La distanza perpendicolare $VH$ di $V$ dal piano $\alpha$ è l'<strong>altezza</strong> $h$.</p>
<ul>
  <li><strong>Piramide retta:</strong> la sua base è un poligono <em>circoscrivibile</em> a una circonferenza e il piede $H$ dell'altezza coincide esattamente con il <strong>centro $O$ della circonferenza inscritta</strong> nella base! Per il teorema delle tre perpendicolari (lezione 1.5), tutte le $n$ altezze delle facce laterali uscenti da $V$ sono congruenti e prendono il nome di <strong>apotema della piramide</strong> ($a$).</li>
  <li><strong>Piramide regolare:</strong> è una piramide <strong>retta</strong> la cui base è un <strong>poligono regolare</strong>. Tutte le facce laterali sono <em>triangoli isosceli congruenti</em>, e anche tutti gli spigoli laterali $s$ sono congruenti.</li>
</ul>

<h3>2. I tre triangoli rettangoli fondamentali</h3>
<p>In ogni piramide regolare (base regolare di lato $l$, raggio inscritto/apotema di base $r_b$, raggio circoscritto $R_b$) lavorano in perfetta armonia <strong>tre triangoli rettangoli</strong>:</p>
<ol>
  <li><strong>Triangolo interno $(h,\; r_b,\; a)$:</strong> formato dall'altezza $h$, dall'apotema di base $r_b$ e dall'apotema laterale $a$ (ipotenusa): $a^2 = h^2 + r_b^2$.</li>
  <li><strong>Triangolo allo spigolo $(h,\; R_b,\; s)$:</strong> formato dall'altezza $h$, dal circoraggio di base $R_b$ e dallo spigolo laterale $s$ (ipotenusa): $s^2 = h^2 + R_b^2$.</li>
  <li><strong>Triangolo sulla faccia laterale $(a,\; \frac{l}{2},\; s)$:</strong> metà della faccia triangolare isoscele: $s^2 = a^2 + \left(\frac{l}{2}\right)^2$.</li>
</ol>
<p><em>Conseguenza fondamentale:</em> poiché $a$ e $s$ sono ipotenuse dei triangoli rettangoli che hanno $h$ come cateto, in qualsiasi piramide regolare vale sempre la catena di disuguaglianze <strong>$h \lt a \lt s$</strong>!</p>

<h3>3. Il tetraedro regolare</h3>
<p>Tra tutte le piramidi triangolari regolari, quella in cui anche le facce laterali sono <strong>triangoli equilateri</strong> congruenti alla base (quindi tutti e $6$ gli spigoli sono uguali a $l$) si chiama <strong>tetraedro regolare</strong>: uno dei $5$ solidi platonici, con $4$ vertici, $6$ spigoli e $4$ facce triangolari equilatere.</p>

<h3>4. Sezioni parallele alla base e tronco di piramide</h3>
<p>Se si taglia una piramide di altezza $h$ con un piano parallelo alla base posto a distanza $h'$ dal vertice $V$ (con rapporto lineare $k = \dfrac{h'}{h} \in (0, 1)$), la parte superiore è una <strong>piramide simile</strong> a quella intera! Di conseguenza:</p>
<ul>
  <li>il perimetro della sezione è $k \cdot 2p_b$;</li>
  <li>l'area della sezione (base minore del tronco) è $A_{b'} = k^2 \cdot A_b$;</li>
  <li>il volume della piramide staccata è $V' = k^3 \cdot V$.</li>
</ul>
<p>La parte inferiore rimasta si chiama <strong>tronco di piramide</strong>, di altezza $H = h - h'$, basi parallele simili $A_B$ e $A_b$, facce laterali a forma di trapezio e volume dato dalla celebre formula di Erone per il tronco (o semplicemente $V_{\text{tronco}} = V_{\text{grande}} - V_{\text{piccola}}$!).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Piramide retta, regolare e apotema</div>
  <ul>
    <li>Una piramide si dice <strong>retta</strong> se nella sua base è inscrivibile una circonferenza il cui centro coincide con il piede dell'altezza.</li>
    <li>L'<strong>apotema</strong> ($a$) di una piramide retta è l'altezza di ciascuna faccia laterale relativa al rispettivo spigolo di base (uguale per tutte le facce!).</li>
    <li>Una piramide si dice <strong>regolare</strong> se è retta e ha per base un poligono regolare.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Tetraedro regolare</div>
  <p>Il <strong>tetraedro regolare</strong> è una piramide triangolare le cui quattro facce (base inclusa) sono tutte triangoli equilateri congruenti di lato $l$. Possiede $4$ vertici, $6$ spigoli congruenti e $4$ facce.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Tronco di piramide</div>
  <p>Il <strong>tronco di piramide</strong> è la parte di piramide compresa tra la base e un piano parallelo alla base che taglia tutti gli spigoli laterali. La distanza tra i due piani paralleli è l'<strong>altezza</strong> ($H$) del tronco; se la piramide di partenza era retta/regolare, tutte le facce laterali sono trapezi (isosceli nel caso regolare) con la stessa altezza detta <em>apotema del tronco</em> ($a_t$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Piramide retta / regolare (semiperimetro di base $p_b$, area base $A_b$, apotema $a$, altezza $h$)</div>
  $$S_l = p_b \cdot a = \frac{2p_b \cdot a}{2}, \qquad S_t = S_l + A_b, \qquad V = \frac{1}{3}\,A_b \cdot h$$
  <p><em>Nota fondamentale sul volume:</em> $V = \frac{1}{3}A_b \cdot h$ vale per <strong>qualsiasi</strong> piramide (anche obliqua o a base irregolare!), esattamente un terzo del prisma avente la stessa base e la stessa altezza.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Relazioni pitagoriche fondamentali nella piramide regolare</div>
  $$a^2 = h^2 + r_b^2, \qquad s^2 = h^2 + R_b^2, \qquad s^2 = a^2 + \left(\frac{l}{2}\right)^2$$
  <p><em>Caso molto frequente — piramide quadrangolare regolare (base quadrato di lato $l$):</em></p>
  $$r_b = \frac{l}{2}, \qquad R_b = \frac{l\sqrt{2}}{2}, \qquad A_b = l^2, \qquad S_l = 2l \cdot a, \qquad V = \frac{1}{3}l^2 h$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Tetraedro regolare (spigolo $l$) e tronco di piramide (basi $A_B, A_b$, altezza $H$)</div>
  $$\text{Tetraedro regolare:}\quad S_t = l^2\sqrt{3}, \qquad h = l\sqrt{\frac{2}{3}} = \frac{l\sqrt{6}}{3}, \qquad V = \frac{l^3\sqrt{2}}{12}$$
  $$\text{Tronco di piramide:}\quad S_l = (p_B + p_b)\cdot a_t, \qquad V = \frac{H}{3}\left(A_B + A_b + \sqrt{A_B \cdot A_b}\right)$$
  <p><em>Apotema del tronco regolare:</em> $a_t = \sqrt{H^2 + (r_B - r_b)^2}$ (dove $r_B, r_b$ sono gli apotemi delle due basi!).</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Sezione parallela a distanza $h'$ dal vertice ($k = h'/h$)</th>
        <th>Perimetro sezione</th>
        <th>Area sezione ($A_{b'}$)</th>
        <th>Volume piramide sopra ($V'$)</th>
        <th>Volume tronco sotto</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$k = \frac{1}{2}$ (a metà altezza!)</td>
        <td>$\frac{1}{2}\,2p_b$</td>
        <td>$\frac{1}{4}\,A_b$</td>
        <td><strong>$\frac{1}{8}\,V$</strong></td>
        <td><strong>$\frac{7}{8}\,V$</strong></td>
      </tr>
      <tr>
        <td>$k = \frac{1}{3}$ (vicino al vertice)</td>
        <td>$\frac{1}{3}\,2p_b$</td>
        <td>$\frac{1}{9}\,A_b$</td>
        <td>$\frac{1}{27}\,V$</td>
        <td>$\frac{26}{27}\,V$</td>
      </tr>
      <tr>
        <td>$k = \frac{2}{3}$ (vicino alla base)</td>
        <td>$\frac{2}{3}\,2p_b$</td>
        <td>$\frac{4}{9}\,A_b$</td>
        <td>$\frac{8}{27}\,V$</td>
        <td>$\frac{19}{27}\,V$</td>
      </tr>
      <tr>
        <td>Generale $k \in (0,1)$</td>
        <td>$k \cdot 2p_b$</td>
        <td>$k^2 \cdot A_b$</td>
        <td>$k^3 \cdot V$</td>
        <td>$(1 - k^3)\,V$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Scomposizione del cubo in tre piramidi congruenti (origine del fattore $\frac{1}{3}$)</div>
  <p>Consideriamo un cubo $ABCDEFGH$ di spigolo $l$ e volume $V_{\text{cubo}} = l^3$. Fissiamo il vertice superiore $E$.</p>
  <ol>
    <li>Dal vertice $E$ si possono formare esattamente <strong>tre piramidi a base quadrata</strong> che partizionano senza sovrapposizioni l'intero cubo:
      <ul>
        <li>$P_1$: vertice $E$ e base inferiore $ABCD$ (altezza $= AE = l$);</li>
        <li>$P_2$: vertice $E$ e faccia destra $BCGF$ (altezza $= EF = l$);</li>
        <li>$P_3$: vertice $E$ e faccia posteriore $CDHG$ (altezza $= EH = l$).</li>
      </ul>
    </li>
    <li>Le tre piramidi sono perfettamente congruenti tra loro (per simmetria di rotazione attorno alla diagonale spaziale $EC$!) e insieme riempiono esattamente il cubo senza lasciare vuoti.</li>
    <li>Dunque $3 V_{\text{piramide}} = V_{\text{cubo}} = l^3 = A_b \cdot h \implies V_{\text{piramide}} = \dfrac{1}{3}\,A_b \cdot h$. Per il principio di Cavalieri (lezione 5.3) la stessa formula si estende a <em>ogni</em> piramide. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Altezza e volume del tetraedro regolare di spigolo $l$</div>
  <ol>
    <li>La base è un triangolo equilatero di lato $l$, la cui area è $A_b = \dfrac{l^2\sqrt{3}}{4}$ e il cui circoraggio (distanza dal centro $O$ a un vertice della base) è $R_b = \dfrac{l\sqrt{3}}{3}$.</li>
    <li>La superficie totale è data da $4$ triangoli equilateri congruenti: $S_t = 4 \cdot \dfrac{l^2\sqrt{3}}{4} = l^2\sqrt{3}$.</li>
    <li>Nel triangolo rettangolo formato da altezza $h$, circoraggio $R_b$ e spigolo laterale $s = l$:
    $$h^2 = l^2 - R_b^2 = l^2 - \frac{l^2}{3} = \frac{2}{3}l^2 \implies h = l\sqrt{\frac{2}{3}} = \frac{l\sqrt{6}}{3}.$$</li>
    <li>Infine il volume è:
    $$V = \frac{1}{3}\,A_b \cdot h = \frac{1}{3} \cdot \frac{l^2\sqrt{3}}{4} \cdot \frac{l\sqrt{6}}{3} = \frac{l^3 \cdot 3\sqrt{2}}{36} = \frac{l^3\sqrt{2}}{12}. \quad \square$$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Piramide quadrangolare regolare completa</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una piramide quadrangolare regolare ha lo spigolo di base $l = 10\text{ cm}$ e l'altezza $h = 12\text{ cm}$. Calcola l'apotema $a$, lo spigolo laterale $s$, la superficie laterale, la superficie totale e il volume.</p>
    <ol class="step-list">
      <li><strong>Base quadrata:</strong> $A_b = 10^2 = 100\text{ cm}^2$, $2p_b = 40\text{ cm}$ (semiperimetro $p_b = 20\text{ cm}$), apotema di base $r_b = \frac{10}{2} = 5\text{ cm}$.</li>
      <li><strong>Apotema laterale $a$:</strong> dal triangolo rettangolo $(h, r_b, a) = (12, 5, a)$ riconosciamo la terna $(5, 12, 13)$, quindi $a = 13\text{ cm}$.</li>
      <li><strong>Spigolo laterale $s$:</strong> dal triangolo rettangolo sulla faccia laterale $(a, \frac{l}{2}, s) = (13, 5, s)$:
      $$s = \sqrt{13^2 + 5^2} = \sqrt{169 + 25} = \sqrt{194}\text{ cm} \approx 13{,}93\text{ cm}.$$
      (Verifica con $R_b = 5\sqrt{2}$: $\sqrt{12^2 + (5\sqrt{2})^2} = \sqrt{144 + 50} = \sqrt{194}$!)</li>
      <li><strong>Superfici e volume:</strong> $S_l = p_b \cdot a = 20 \times 13 = 260\text{ cm}^2$; $S_t = 260 + 100 = 360\text{ cm}^2$; $V = \frac{1}{3} \cdot 100 \cdot 12 = 400\text{ cm}^3$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Sezione parallela e volume di un tronco di piramide</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un tronco di piramide quadrangolare regolare ha le basi di lati $L = 12\text{ cm}$ e $l = 6\text{ cm}$ e un'altezza $H = 4\text{ cm}$. Calcola l'apotema del tronco, la superficie laterale e il volume del tronco.</p>
    <ol class="step-list">
      <li><strong>Apotemi delle basi:</strong> $r_B = \frac{12}{2} = 6\text{ cm}$ e $r_b = \frac{6}{2} = 3\text{ cm}$, differenza $r_B - r_b = 3\text{ cm}$.</li>
      <li><strong>Apotema del tronco $a_t$:</strong> dal triangolo rettangolo $(H, r_B - r_b, a_t) = (4, 3, a_t)$ (terna $(3, 4, 5)$!): $a_t = 5\text{ cm}$.</li>
      <li><strong>Superficie laterale:</strong> semiperimetri $p_B = 24\text{ cm}$ e $p_b = 12\text{ cm}$, quindi:
      $$S_l = (p_B + p_b)\cdot a_t = (24 + 12)\cdot 5 = 36 \times 5 = 180\text{ cm}^2.$$</li>
      <li><strong>Volume del tronco:</strong> aree $A_B = 144\text{ cm}^2$, $A_b = 36\text{ cm}^2$, media geometrica $\sqrt{144 \cdot 36} = 12 \cdot 6 = 72\text{ cm}^2$:
      $$V = \frac{4}{3}(144 + 36 + 72) = \frac{4}{3}\cdot 252 = 4 \times 84 = 336\text{ cm}^3.$$
      (Verifica tramite piramidi simili: la piramide intera aveva altezza $8\text{ cm}$ e volume $\frac{1}{3}\cdot 144 \cdot 8 = 384$, quella tagliata $\frac{1}{8}\cdot 384 = 48$, dunque $V_{\text{tronco}} = 384 - 48 = 336\text{ cm}^3$!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Piramide «d'angolo» tagliata da un cubo</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Da un cubo di spigolo $a = 6\text{ cm}$ si taglia via una piramide avente per vertici uno spigolo d'angolo $A$ e i tre vertici adiacenti $B, D, E$. Quanto misura il volume della piramide e qual è l'area della faccia di taglio triangolare $BDE$?</p>
    <ol class="step-list">
      <li><strong>Scelta intelligente della base!</strong> Invece di usare il triangolo equilatero $BDE$ come base, scegliamo come base il triangolo rettangolo isoscele $ABD$ (cateti $6$ e $6$) e come altezza lo spigolo verticale $AE = 6$ (perpendicolare al piano $ABD$!):
      $$A_b = \frac{6 \times 6}{2} = 18\text{ cm}^2, \qquad V = \frac{1}{3}\cdot 18 \cdot 6 = 36\text{ cm}^3.$$
      (Esattamente $\frac{1}{6}$ del volume del cubo $6^3 = 216\text{ cm}^3$!)</li>
      <li><strong>Faccia di taglio $BDE$:</strong> i suoi tre lati sono diagonali di tre facce del cubo, quindi sono tutti uguali a $6\sqrt{2}\text{ cm}$! È dunque un <strong>triangolo equilatero</strong> di lato $l = 6\sqrt{2}\text{ cm}$:
      $$\mathcal{A}(BDE) = \frac{(6\sqrt{2})^2\sqrt{3}}{4} = \frac{72\sqrt{3}}{4} = 18\sqrt{3}\text{ cm}^2.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 235" width="700" height="235" role="img" aria-label="Piramide quadrangolare regolare con i triangoli rettangoli fondamentali e sezione parallela alla base">
    <!-- Left panel: Regular square pyramid with fundamental right triangle (h, r_b, a) -->
    <rect x="16" y="16" width="320" height="203" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Piramide regolare e triangolo (h, r_b, a)</text>
    <!-- Base: A(70,182), B(216,182), C(278,144), D(132,144)
         Center O = ((70+278)/2, (182+144)/2) = (174, 163)
         Apex V(174, 54)
         Midpoint M of BC = (247, 163) -->
    <!-- Back hidden edges -->
    <line x1="132" y1="144" x2="278" y2="144" stroke="#6e7681" stroke-width="1.4" stroke-dasharray="4,4"></line>
    <line x1="70" y1="182" x2="132" y2="144" stroke="#6e7681" stroke-width="1.4" stroke-dasharray="4,4"></line>
    <line x1="174" y1="54" x2="132" y2="144" stroke="#6e7681" stroke-width="1.4" stroke-dasharray="4,4"></line>
    <!-- Fundamental right triangle VOM shaded -->
    <polygon points="174,54 174,163 247,163" fill="#e3b341" fill-opacity="0.18" stroke="none"></polygon>
    <!-- Height VO -->
    <line x1="174" y1="54" x2="174" y2="163" stroke="#58a6ff" stroke-width="2.5"></line>
    <!-- Base apothem OM -->
    <line x1="174" y1="163" x2="247" y2="163" stroke="#3fb950" stroke-width="2.5"></line>
    <!-- Lateral apothem VM -->
    <line x1="174" y1="54" x2="247" y2="163" stroke="#e3b341" stroke-width="2.6"></line>
    <!-- Right angle at O -->
    <polyline points="174,152 185,152 185,163" fill="none" stroke="#58a6ff" stroke-width="1.6"></polyline>
    <!-- Visible edges -->
    <line x1="70" y1="182" x2="216" y2="182" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="216" y1="182" x2="278" y2="144" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="174" y1="54" x2="70" y2="182" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="174" y1="54" x2="216" y2="182" stroke="#d2a8ff" stroke-width="2.4"></line>
    <line x1="174" y1="54" x2="278" y2="144" stroke="#c9d1d9" stroke-width="2"></line>
    <circle cx="174" cy="54" r="4" fill="#e6edf3"></circle>
    <circle cx="174" cy="163" r="3.5" fill="#58a6ff"></circle>
    <circle cx="247" cy="163" r="3.5" fill="#e3b341"></circle>
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">
      <text x="174" y="47" fill="#e6edf3" text-anchor="middle">V</text>
      <text x="160" y="170" fill="#58a6ff">O</text>
      <text x="255" y="167" fill="#e3b341">M</text>
      <text x="161" y="114" fill="#58a6ff">h</text>
      <text x="208" y="177" fill="#3fb950">r_b</text>
      <text x="219" y="106" fill="#e3b341">a</text>
      <text x="195" y="132" fill="#d2a8ff">s</text>
    </g>
    <text x="176" y="207" font-family="system-ui, sans-serif" font-size="11.3" fill="#9aa4b2" text-anchor="middle">a² = h² + r_b²  ·  s² = h² + R_b²  (h &lt; a &lt; s)</text>

    <!-- Right panel: Parallel section at k = 1/2 -> Frustum (7/8 V) -->
    <rect x="364" y="16" width="320" height="203" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Sezione parallela a metà altezza (k = 1/2)</text>
    <!-- Pyramid: V(496, 56), A(404, 182), B(546, 182), C(600, 146)
         Midpoints at k = 1/2: A'(450, 119), B'(521, 119), C'(548, 101), D'(477, 101) -->
    <polygon points="404,182 546,182 600,146 548,101 521,119 450,119" fill="#39c5cf" fill-opacity="0.14" stroke="none"></polygon>
    <polygon points="496,56 450,119 521,119 548,101" fill="#58a6ff" fill-opacity="0.18" stroke="none"></polygon>
    <!-- Hidden edges -->
    <line x1="458" y1="146" x2="600" y2="146" stroke="#6e7681" stroke-width="1.3" stroke-dasharray="4,4"></line>
    <line x1="404" y1="182" x2="458" y2="146" stroke="#6e7681" stroke-width="1.3" stroke-dasharray="4,4"></line>
    <line x1="496" y1="56" x2="458" y2="146" stroke="#6e7681" stroke-width="1.3" stroke-dasharray="4,4"></line>
    <!-- Section plane highlight -->
    <polygon points="450,119 521,119 548,101 477,101" fill="#3fb950" fill-opacity="0.22" stroke="#3fb950" stroke-width="2"></polygon>
    <!-- Visible edges -->
    <line x1="404" y1="182" x2="546" y2="182" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="546" y1="182" x2="600" y2="146" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="496" y1="56" x2="404" y2="182" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="496" y1="56" x2="546" y2="182" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="496" y1="56" x2="600" y2="146" stroke="#c9d1d9" stroke-width="2"></line>
    <!-- Labels on right -->
    <g font-family="system-ui, sans-serif" font-size="11.2" font-weight="700">
      <text x="568" y="88" fill="#58a6ff">Sopra: V/8</text>
      <text x="568" y="109" fill="#3fb950">Sez.: A_b/4</text>
      <text x="568" y="138" fill="#39c5cf">Tronco: 7/8 V</text>
      <text x="415" y="96" fill="#9aa4b2">h/2</text>
      <text x="387" y="152" fill="#9aa4b2">h/2</text>
    </g>
    <text x="524" y="207" font-family="system-ui, sans-serif" font-size="11.3" fill="#9aa4b2" text-anchor="middle">A' / A_b = k² = 1/4  ·  V' / V = k³ = 1/8</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: il triangolo rettangolo fondamentale $(h, r_b, a)$ e lo spigolo laterale $s$. A destra: una sezione a metà altezza stacca un'area pari a $\frac{1}{4}$ e un volume pari a $\frac{1}{8}$ (lasciando un tronco di volume $\frac{7}{8}V$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere apotema laterale $a$ con altezza $h$ (o con lo spigolo laterale $s$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> usare l'apotema $a$ nella formula del volume $V = \frac{1}{3}A_b \cdot a$, oppure l'altezza $h$ nella superficie laterale $S_l = p_b \cdot h$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $a$ è inclinata lungo le facce (quindi $a \gt h$): serve per la superficie laterale; $h$ è perpendicolare alla base: serve per il volume!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre $a$ per $S_l = p_b \cdot a$ e $h$ per $V = \frac{1}{3}A_b \cdot h$, collegandoli via Pitagora ($a^2 = h^2 + r_b^2$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dimenticare il fattore $\frac{1}{3}$ nel volume della piramide</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $V = A_b \cdot h$ (formula del prisma!).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la piramide si restringe linearmente fino al vertice e occupa esattamente un terzo del prisma circoscritto.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ogni solido «con una punta» (piramide e cono) porta sempre il fattore <strong>$\frac{1}{3}$</strong> nel volume.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che una sezione a metà altezza divida il volume in due metà uguali</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Tagliando una piramide a $h/2$, la punta superiore e il tronco inferiore hanno lo stesso volume $V/2$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il volume è una grandezza <em>tridimensionale</em> e scala con <strong>$k^3$</strong>, non con $k$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per $k = \frac{1}{2}$, la piramide superiore ha volume $\left(\frac{1}{2}\right)^3 V = \frac{1}{8}V$, mentre il tronco inferiore ha volume $\frac{7}{8}V$ ($7$ volte più grande!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Usare $2p_b \cdot a$ per $S_l$ o $S_l + 2A_b$ per $S_t$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dimenticare che le facce laterali sono <em>triangoli</em> (serve dividere per $2$) e che la piramide ha <em>una sola</em> base.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi sempre $S_l = p_b \cdot a = \dfrac{2p_b \cdot a}{2}$ e $S_t = S_l + A_b$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Piramide di base $n$-gonale: $V_p = n+1$, $S_p = 2n$, $F_p = n+1$.</li>
    <li><strong>Formule base:</strong> $S_l = p_b \cdot a$, $S_t = S_l + A_b$, $V = \dfrac{1}{3}\,A_b \cdot h$.</li>
    <li><strong>Triangoli rettangoli nella piramide regolare:</strong> $a^2 = h^2 + r_b^2$, $s^2 = h^2 + R_b^2$, $s^2 = a^2 + (l/2)^2$ (sempre $h \lt a \lt s$).</li>
    <li><strong>Tetraedro regolare (spigolo $l$):</strong> $S_t = l^2\sqrt{3}$, $h = \dfrac{l\sqrt{6}}{3}$, $V = \dfrac{l^3\sqrt{2}}{12}$.</li>
    <li><strong>Sezioni parallele ($k = h'/h$):</strong> perimetro $\times k$, area $\times k^2$, volume $\times k^3$. (A metà altezza: punta $= \frac{1}{8}V$, tronco $= \frac{7}{8}V$.)</li>
    <li><strong>Tronco di piramide:</strong> $V = \dfrac{H}{3}\left(A_B + A_b + \sqrt{A_B A_b}\right)$; apotema regolare $a_t = \sqrt{H^2 + (r_B - r_b)^2}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Una piramide quadrangolare regolare ha l'area di base di $144\text{ cm}^2$ e l'apotema laterale di $10\text{ cm}$. Calcola l'altezza, la superficie totale e il volume della piramide.</p>`,
      answer: String.raw`$h = 8\text{ cm}$, $S_t = 384\text{ cm}^2$, $V = 384\text{ cm}^3$.`,
      solution: String.raw`
<ol>
  <li>Lato di base: $l = \sqrt{144} = 12\text{ cm}$. Apotema di base: $r_b = \frac{12}{2} = 6\text{ cm}$. Semiperimetro: $p_b = 2 \cdot 12 = 24\text{ cm}$.</li>
  <li>Altezza (terna $(6, 8, 10)$): $h = \sqrt{a^2 - r_b^2} = \sqrt{10^2 - 6^2} = 8\text{ cm}$.</li>
  <li>Superficie laterale: $S_l = p_b \cdot a = 24 \times 10 = 240\text{ cm}^2$.</li>
  <li>Superficie totale: $S_t = 240 + 144 = 384\text{ cm}^2$.</li>
  <li>Volume: $V = \dfrac{1}{3}\cdot 144 \cdot 8 = 48 \times 8 = 384\text{ cm}^3$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Calcola la superficie totale, l'altezza e il volume di un <strong>tetraedro regolare</strong> di spigolo $l = 6\text{ cm}$.</p>`,
      answer: String.raw`$S_t = 36\sqrt{3}\text{ cm}^2$, $h = 2\sqrt{6}\text{ cm}$, $V = 18\sqrt{2}\text{ cm}^3$.`,
      solution: String.raw`
<ul>
  <li>Superficie totale: $S_t = l^2\sqrt{3} = 36\sqrt{3}\text{ cm}^2$.</li>
  <li>Altezza: $h = \dfrac{l\sqrt{6}}{3} = \dfrac{6\sqrt{6}}{3} = 2\sqrt{6}\text{ cm}$.</li>
  <li>Volume: $V = \dfrac{l^3\sqrt{2}}{12} = \dfrac{216\sqrt{2}}{12} = 18\sqrt{2}\text{ cm}^3$.</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una piramide esagonale regolare ha spigolo di base $l = 4\text{ cm}$ e altezza $h = 6\text{ cm}$. Determina l'apotema laterale $a$, lo spigolo laterale $s$ e il volume della piramide.</p>`,
      answer: String.raw`$a = 4\sqrt{3}\text{ cm}$, $s = 2\sqrt{13}\text{ cm}$, $V = 48\sqrt{3}\text{ cm}^3$.`,
      solution: String.raw`
<ol>
  <li><strong>Base esagonale regolare ($l = 4$):</strong> $r_b = \dfrac{l\sqrt{3}}{2} = 2\sqrt{3}\text{ cm}$, $R_b = l = 4\text{ cm}$, $A_b = \dfrac{3\sqrt{3}}{2}\cdot 16 = 24\sqrt{3}\text{ cm}^2$.</li>
  <li><strong>Apotema laterale $a$:</strong>
  $$a = \sqrt{h^2 + r_b^2} = \sqrt{36 + (2\sqrt{3})^2} = \sqrt{36 + 12} = \sqrt{48} = 4\sqrt{3}\text{ cm}.$$</li>
  <li><strong>Spigolo laterale $s$:</strong>
  $$s = \sqrt{h^2 + R_b^2} = \sqrt{36 + 16} = \sqrt{52} = 2\sqrt{13}\text{ cm}.$$
  (Verifica sulla faccia: $\sqrt{a^2 + (l/2)^2} = \sqrt{48 + 4} = \sqrt{52} = 2\sqrt{13}$.)</li>
  <li><strong>Volume:</strong> $V = \dfrac{1}{3}\cdot 24\sqrt{3} \cdot 6 = 48\sqrt{3}\text{ cm}^3$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una piramide di volume $V = 270\text{ cm}^3$ e altezza $h = 15\text{ cm}$ viene tagliata da un piano parallelo alla base posto a distanza $10\text{ cm}$ dalla <strong>base</strong>. Calcola il volume del tronco di piramide così ottenuto.</p>`,
      answer: String.raw`$V_{\text{tronco}} = 260\text{ cm}^3$.`,
      solution: String.raw`
<ol>
  <li><strong>Attenzione alla posizione del piano!</strong> Esso dista $10\text{ cm}$ dalla <em>base</em>, quindi dista $h' = 15 - 10 = 5\text{ cm}$ dal <em>vertice</em>!</li>
  <li>Il rapporto di similitudine tra la piramide superiore e quella intera è:
  $$k = \frac{h'}{h} = \frac{5}{15} = \frac{1}{3}.$$</li>
  <li>Volume della piramide superiore staccata: $V' = k^3 \cdot V = \dfrac{1}{27} \cdot 270 = 10\text{ cm}^3$.</li>
  <li>Volume del tronco inferiore: $V_{\text{tronco}} = 270 - 10 = 260\text{ cm}^3$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una piramide viene tagliata da un piano parallelo alla base in modo tale che l'area della sezione sia uguale a $\dfrac{1}{4}$ dell'area della base. Qual è il rapporto tra il volume del <strong>tronco di piramide</strong> inferiore e il volume della <strong>piramide piccola</strong> superiore?</p>`,
      options: [
        { label: "A", text: String.raw`$3$` },
        { label: "B", text: String.raw`$4$` },
        { label: "C", text: String.raw`$7$` },
        { label: "D", text: String.raw`$8$` },
        { label: "E", text: String.raw`$\dfrac{7}{8}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Dal rapporto tra le aree ricaviamo il rapporto lineare $k$:</p>
$$k^2 = \frac{1}{4} \implies k = \frac{1}{2}.$$
<p>Pertanto il volume della piramide piccola superiore è:</p>
$$V_{\text{piccola}} = k^3 \cdot V = \left(\frac{1}{2}\right)^3 V = \frac{1}{8}V.$$
<p>Il volume del tronco inferiore è il complemento a $V$:</p>
$$V_{\text{tronco}} = V - \frac{1}{8}V = \frac{7}{8}V.$$
<p>Il rapporto richiesto è dunque:</p>
$$\frac{V_{\text{tronco}}}{V_{\text{piccola}}} = \frac{7/8}{1/8} = 7.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($3$):</strong> usa erroneamente il rapporto delle <em>aree</em> ($1 - \frac{1}{4} = \frac{3}{4}$, rapporto $3:1$).</li>
    <li><strong>D ($8$):</strong> è il rapporto tra la piramide <em>intera</em> e quella piccola, non tra tronco e piccola!</li>
    <li><strong>E ($\frac{7}{8}$):</strong> è il rapporto tra il tronco e la piramide <em>intera</em>.</li>
    <li><strong>B ($4$):</strong> è il rapporto tra area intera e area sezione.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un cubo di volume $V_C$ e una piramide quadrangolare regolare che ha la <strong>stessa base</strong> del cubo e il vertice esattamente al centro della faccia superiore del cubo hanno volumi in rapporto $\dfrac{V_C}{V_P}$ uguale a:</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{3}{2}$` },
        { label: "B", text: String.raw`$2$` },
        { label: "C", text: String.raw`$3$` },
        { label: "D", text: String.raw`$4$` },
        { label: "E", text: String.raw`$6$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Indichiamo con $l$ lo spigolo del cubo. La piramide ha base quadrata di area $A_b = l^2$ e altezza pari alla distanza tra le due facce parallele opposte del cubo, cioè $h = l$.</p>
<ul>
  <li>Volume del cubo: $V_C = l^3$.</li>
  <li>Volume della piramide: $V_P = \dfrac{1}{3}\,A_b \cdot h = \dfrac{1}{3}\,l^2 \cdot l = \dfrac{1}{3}l^3$.</li>
</ul>
<p>Pertanto $\dfrac{V_C}{V_P} = \dfrac{l^3}{l^3/3} = 3$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>E ($6$):</strong> è il rapporto tra il cubo e la piramide con vertice al <em>centro del cubo</em> (dove $h = \frac{l}{2}$!), trappola classica!</li>
    <li><strong>B ($2$) e D ($4$):</strong> confondono il fattore $\frac{1}{3}$ del volume con $\frac{1}{2}$ o $\frac{1}{4}$.</li>
    <li><strong>A ($\frac{3}{2}$):</strong> confonde il rapporto con il caso di altezza doppia o metà mal combinato.</li>
  </ul>
</div>
`
    }
  ]
};
