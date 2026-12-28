window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-01"] = {
  id: "m4-01",
  sections: {
    intro: String.raw`
<p>Entriamo nella geometria solida metrica partendo dai <strong>poliedri</strong> più diffusi nella realtà e nei test: <strong>prismi</strong>, <strong>parallelepipedi</strong> e <strong>cubi</strong>. Dalle scatole alle travi, dalle stanze ai contenitori, ogni problema tridimensionale richiede di visualizzare simultaneamente le <em>basi</em>, le <em>facce laterali</em>, le <em>diagonali spaziali</em> e lo <em>sviluppo piano</em>.</p>
<p>Nel <strong>TOLC-I</strong> compaiono frequentemente quesiti sulla <strong>relazione di Eulero</strong> ($V - S + F = 2$), sulla diagonale spaziale del parallelepipedo ($\sqrt{a^2+b^2+c^2}$) e del cubo ($l\sqrt{3}$), sulle sezioni diagonali interne e sulle relazioni inverse tra superficie totale, superficie laterale e volume.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Applicare la <strong>formula di Eulero</strong> ($V - S + F = 2$) ai poliedri convessi e calcolare vertici, spigoli e facce di prismi di base $n$-gonale.</li>
  <li>Distinguere prismi retti, obliqui e regolari, parallelepipedi rettangoli e cubi.</li>
  <li>Calcolare la <strong>diagonale spaziale</strong> di un parallelepipedo rettangolo e di un cubo applicando due volte il teorema di Pitagora.</li>
  <li>Padroneggiare le formule di superficie laterale, superficie totale e volume, comprendendone l'origine dallo <strong>sviluppo piano</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m1-05">1.5</a>, <a href="#lesson/m2-02">2.2</a>, <a href="#lesson/m2-04">2.4</a>, <a href="#lesson/m3-02">3.2</a>, <a href="#lesson/m3-03">3.3</a> e <a href="#lesson/m3-04">3.4</a> si utilizzano perpendicolarità retta–piano, Pitagora, proprietà dei quadrilateri, poligoni regolari e formule delle aree piane.</p>
`,
    theory: String.raw`
<h3>1. Poliedri e formula di Eulero</h3>
<p>Un <strong>poliedro</strong> è un solido delimitato da un numero finito di poligoni (le <em>facce</em>), disposti in modo che ogni lato di una faccia sia condiviso esattamente con un'altra faccia (gli <em>spigoli</em>); i punti d'incontro degli spigoli sono i <em>vertici</em>. Per ogni poliedro <strong>convesso</strong> (privo di cavità e «buchi» passanti) vale la celebre <strong>formula di Eulero</strong>: $V - S + F = 2$, dove $V$ è il numero di vertici, $S$ quello degli spigoli e $F$ quello delle facce.</p>

<h3>2. Prismi retti, obliqui e regolari</h3>
<p>Un <strong>prisma</strong> è un poliedro compreso tra due facce poligonali congruenti e parallele (le <strong>basi</strong>), collegate da parallelogrammi (le <strong>facce laterali</strong>) aventi gli spigoli laterali tutti paralleli e congruenti. La distanza tra i due piani delle basi è l'<strong>altezza</strong> ($h$) del prisma.</p>
<ul>
  <li><strong>Prisma retto:</strong> gli spigoli laterali sono <em>perpendicolari</em> ai piani delle basi. Tutte le facce laterali sono <strong>rettangoli</strong> e ciascuno spigolo laterale coincide con l'altezza $h$. Aprendo la superficie laterale sul piano si ottiene un unico grande rettangolo di base $2p_b$ (perimetro della base) e altezza $h$!</li>
  <li><strong>Prisma obliquo:</strong> gli spigoli laterali non sono perpendicolari alle basi (sono più lunghi dell'altezza $h$).</li>
  <li><strong>Prisma regolare:</strong> è un prisma <strong>retto</strong> la cui base è un <strong>poligono regolare</strong> (triangolo equilatero, quadrato, esagono regolare...). Attenzione: la dicitura «prisma regolare» non garantisce che tutte le facce siano uguali tra loro (un prisma retto a base triangolare equilatera ha basi triangolari e facce laterali rettangolari!).</li>
</ul>

<h3>3. Parallelepipedo rettangolo e cubo</h3>
<p>Un <strong>parallelepipedo</strong> è un prisma le cui basi sono parallelogrammi (quindi tutte le $6$ facce sono parallelogrammi, congruenti e paralleli a due a due). Un <strong>parallelepipedo rettangolo</strong> (o ortoedro) è un prisma retto a base rettangolare: tutte le sue $6$ facce sono rettangoli e le tre lunghezze degli spigoli uscenti da un vertice ($a, b, c$) si chiamano <strong>dimensioni</strong> del parallelepipedo.</p>
<p>Quando tutte e tre le dimensioni coincidono ($a = b = c = l$), si ottiene il <strong>cubo</strong> (esaedro regolare), formato da $6$ facce quadrate congruenti, $8$ vertici e $12$ spigoli uguali.</p>

<h3>4. Diagonali di faccia vs diagonale spaziale</h3>
<p>In un parallelepipedo rettangolo di dimensioni $a, b, c$ esistono tre lunghezze di diagonali di faccia ($\sqrt{a^2+b^2}$, $\sqrt{a^2+c^2}$, $\sqrt{b^2+c^2}$) e <strong>quattro diagonali interne (spaziali)</strong>, tutte congruenti, che collegano due vertici opposti passando attraverso l'interno del solido: $D = \sqrt{a^2 + b^2 + c^2}$. Nel cubo di spigolo $l$, la diagonale di una faccia misura $l\sqrt{2}$ mentre la <strong>diagonale del cubo</strong> misura $l\sqrt{3}$!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Poliedro convesso e relazione di Eulero</div>
  <p>Un poliedro si dice <strong>convesso</strong> se giace interamente in uno stesso semispazio rispetto al piano di ciascuna faccia. Se possiede $V$ vertici, $S$ spigoli e $F$ facce, vale sempre $V - S + F = 2$ (cioè $V + F = S + 2$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Prisma retto e prisma regolare</div>
  <ul>
    <li>Un <strong>prisma</strong> con base poligonale di $n$ lati possiede esattamente $V = 2n$ vertici, $S = 3n$ spigoli e $F = n + 2$ facce ($n$ laterali e $2$ basi).</li>
    <li>Un prisma è <strong>retto</strong> se gli spigoli laterali sono perpendicolari ai piani delle basi (facce laterali rettangolari).</li>
    <li>Un prisma è <strong>regolare</strong> se è retto e ha per base un poligono regolare.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Parallelepipedo rettangolo e cubo</div>
  <ul>
    <li>Il <strong>parallelepipedo rettangolo</strong> è un prisma retto la cui base è un rettangolo; è individuato dalle tre dimensioni $a, b, c$ (lunghezza, larghezza, altezza).</li>
    <li>Il <strong>cubo</strong> (esaedro regolare) è il parallelepipedo rettangolo con $a = b = c = l$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Prisma retto (perimetro di base $2p_b$, area di base $A_b$, altezza $h$)</div>
  $$S_l = 2p_b \cdot h, \qquad S_t = S_l + 2A_b = 2p_b \cdot h + 2A_b, \qquad V = A_b \cdot h$$
  <p><em>Nota sul prisma obliquo:</em> la formula del volume $V = A_b \cdot h$ continua a valere esattamente (per il principio di Cavalieri!), purché $h$ sia la <em>distanza perpendicolare</em> tra le due basi e <strong>non</strong> la lunghezza dello spigolo obliquo!</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Parallelepipedo rettangolo (dimensioni $a, b, c$)</div>
  $$S_l = 2(a + b)c, \qquad S_t = 2(ab + ac + bc), \qquad V = a \cdot b \cdot c$$
  $$D = \sqrt{a^2 + b^2 + c^2} \qquad\text{(diagonale spaziale)}$$
  <p><em>Identità algebrica utile nel TOLC-I:</em> $(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + ac + bc)$, ossia:</p>
  $$(\text{somma } 3 \text{ spigoli})^2 = D^2 + S_t$$
  <p>Questa relazione risolve in un solo passaggio molti quesiti a risposta multipla!</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Cubo (spigolo $l$, diagonale di faccia $d_f$, diagonale spaziale $D$)</div>
  $$S_l = 4l^2, \qquad S_t = 6l^2, \qquad V = l^3, \qquad d_f = l\sqrt{2}, \qquad D = l\sqrt{3}$$
  <p><em>Formule inverse frequenti:</em> $l = \sqrt{\dfrac{S_t}{6}}$, $l = \sqrt[3]{V}$, $l = \dfrac{D}{\sqrt{3}} = \dfrac{D\sqrt{3}}{3}$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Solido</th>
        <th>Vertici $V$</th>
        <th>Spigoli $S$</th>
        <th>Facce $F$</th>
        <th>Verifica Eulero ($V - S + F$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Prisma triangolare</td>
        <td>$6$</td>
        <td>$9$</td>
        <td>$5$</td>
        <td>$6 - 9 + 5 = 2$</td>
      </tr>
      <tr>
        <td>Parallelepipedo / Cubo</td>
        <td>$8$</td>
        <td>$12$</td>
        <td>$6$</td>
        <td>$8 - 12 + 6 = 2$</td>
      </tr>
      <tr>
        <td>Prisma pentagonale</td>
        <td>$10$</td>
        <td>$15$</td>
        <td>$7$</td>
        <td>$10 - 15 + 7 = 2$</td>
      </tr>
      <tr>
        <td>Prisma esagonale</td>
        <td>$12$</td>
        <td>$18$</td>
        <td>$8$</td>
        <td>$12 - 18 + 8 = 2$</td>
      </tr>
      <tr>
        <td>Prisma $n$-gonale</td>
        <td>$2n$</td>
        <td>$3n$</td>
        <td>$n + 2$</td>
        <td>$2n - 3n + (n+2) = 2$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Diagonale spaziale del parallelepipedo rettangolo e del cubo</div>
  <p>Consideriamo un parallelepipedo rettangolo $ABCDEFGH$ con spigoli uscenti da $A$ di lunghezze $\overline{AB} = a$, $\overline{AD} = b$ e $\overline{AE} = c$. Vogliamo calcolare la lunghezza della diagonale spaziale $D = \overline{AG}$.</p>
  <ol>
    <li>Nella faccia rettangolare inferiore $ABCD$, tracciamo la diagonale di base $AC$. Per il teorema di Pitagora nel triangolo rettangolo $ABC$ (retto in $B$):
    $$\overline{AC}^2 = a^2 + b^2.$$</li>
    <li>Poiché il parallelepipedo è rettangolo, lo spigolo verticale $CG = c$ è perpendicolare all'<em>intero piano</em> $ABCD$, e in particolare è perpendicolare alla diagonale di base $AC$ ($\widehat{ACG} = 90^\circ$)!</li>
    <li>Applichiamo una seconda volta il teorema di Pitagora al triangolo rettangolo $ACG$:
    $$D^2 = \overline{AG}^2 = \overline{AC}^2 + \overline{CG}^2 = (a^2 + b^2) + c^2 \implies D = \sqrt{a^2 + b^2 + c^2}.$$</li>
    <li>Nel caso particolare del cubo ($a = b = c = l$): $D = \sqrt{l^2 + l^2 + l^2} = \sqrt{3l^2} = l\sqrt{3}$. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula di Eulero per tutti i prismi e superficie laterale dallo sviluppo</div>
  <ol>
    <li><strong>Eulero per un prisma di base $n$-gonale:</strong> le due basi parallele forniscono ciascuna $n$ vertici ($V = 2n$) e $n$ spigoli ($2n$ spigoli di base). A questi si aggiungono $n$ spigoli laterali che collegano vertici corrispondenti ($S = 2n + n = 3n$). Le facce sono le $n$ laterali più le $2$ basi ($F = n + 2$). Dunque:
    $$V - S + F = 2n - 3n + (n + 2) = 2 \qquad \forall n \ge 3.$$</li>
    <li><strong>Superficie laterale del prisma retto:</strong> srotolando le $n$ facce laterali rettangolari (aventi basi $l_1, l_2, \dots, l_n$ e tutte la stessa altezza $h$), si ottiene un unico rettangolo di altezza $h$ e base $l_1 + l_2 + \dots + l_n = 2p_b$. La sua area è pertanto $S_l = 2p_b \cdot h$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Parallelepipedo rettangolo: diagonale, superfici e volume</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un parallelepipedo rettangolo ha dimensioni $a = 3\text{ cm}$, $b = 4\text{ cm}$ e $c = 12\text{ cm}$. Determina la lunghezza della diagonale spaziale, la superficie laterale, la superficie totale e il volume.</p>
    <ol class="step-list">
      <li><strong>Diagonale spaziale:</strong> riconosciamo la doppia terna pitagorica $(3, 4, 5)$ e poi $(5, 12, 13)$!
      $$D = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13\text{ cm}.$$</li>
      <li><strong>Superficie laterale (con base $3 \times 4$ e altezza $12$):</strong> $2p_b = 2(3 + 4) = 14\text{ cm}$, dunque $S_l = 14 \times 12 = 168\text{ cm}^2$.</li>
      <li><strong>Superficie totale:</strong> $A_b = 3 \times 4 = 12\text{ cm}^2$, dunque $S_t = 168 + 2 \times 12 = 192\text{ cm}^2$ (controllo: $2(12 + 36 + 48) = 2 \times 96 = 192\text{ cm}^2$).</li>
      <li><strong>Volume:</strong> $V = 3 \times 4 \times 12 = 144\text{ cm}^3$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Prisma esagonale regolare</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un prisma esagonale regolare ha lo spigolo di base $l = 4\text{ cm}$ e l'altezza $h = 10\text{ cm}$. Calcola superficie laterale, superficie totale e volume.</p>
    <ol class="step-list">
      <li><strong>Perimetro e area della base esagonale:</strong>
      $$2p_b = 6 \times 4 = 24\text{ cm}, \qquad A_b = \frac{3\sqrt{3}}{2}l^2 = \frac{3\sqrt{3}}{2}\cdot 16 = 24\sqrt{3}\text{ cm}^2.$$</li>
      <li><strong>Superficie laterale:</strong> $S_l = 2p_b \cdot h = 24 \times 10 = 240\text{ cm}^2$.</li>
      <li><strong>Superficie totale:</strong> $S_t = S_l + 2A_b = 240 + 48\sqrt{3} = 48(5 + \sqrt{3})\text{ cm}^2$.</li>
      <li><strong>Volume:</strong> $V = A_b \cdot h = 24\sqrt{3} \times 10 = 240\sqrt{3}\text{ cm}^3$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Diagonale spaziale usando l'identità $(a+b+c)^2 = D^2 + S_t$</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un parallelepipedo rettangolo la somma di tutti i $12$ spigoli misura $60\text{ cm}$ e la superficie totale è $136\text{ cm}^2$. Senza determinare le singole dimensioni $a, b, c$, calcola la lunghezza della diagonale spaziale $D$!</p>
    <ol class="step-list">
      <li><strong>Somma delle tre dimensioni distinte:</strong> i $12$ spigoli sono $4$ volte $a$, $4$ volte $b$ e $4$ volte $c$, cioè $4(a + b + c) = 60\text{ cm} \implies a + b + c = \dfrac{60}{4} = 15\text{ cm}$.</li>
      <li><strong>Applicazione dell'identità del quadrato del trinomio:</strong>
      $$(a + b + c)^2 = (a^2 + b^2 + c^2) + 2(ab + ac + bc) = D^2 + S_t.$$</li>
      <li><strong>Sostituzione diretta:</strong>
      $$15^2 = D^2 + 136 \implies 225 = D^2 + 136 \implies D^2 = 89 \implies D = \sqrt{89}\text{ cm}.$$</li>
      <li>Questo esempio mostra perfettamente la sinergia tra prodotti notevoli (algebra) e geometria solida tipica del TOLC-I!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 235" width="700" height="235" role="img" aria-label="Parallelepipedo rettangolo con diagonale spaziale D e suo sviluppo piano">
    <!-- Left panel: Rectangular parallelepiped with space diagonal AG -->
    <rect x="16" y="16" width="320" height="203" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Diagonale spaziale D = √(a² + b² + c²)</text>
    <!-- Vertices: A(68,180), B(216,180), C(274,142), D(126,142)
                   E(68,94),  F(216,94),  G(274,56),  H(126,56) -->
    <!-- Hidden edges -->
    <line x1="126" y1="142" x2="126" y2="56" stroke="#6e7681" stroke-width="1.4" stroke-dasharray="4,4"></line>
    <line x1="126" y1="142" x2="274" y2="142" stroke="#6e7681" stroke-width="1.4" stroke-dasharray="4,4"></line>
    <line x1="68" y1="180" x2="126" y2="142" stroke="#6e7681" stroke-width="1.4" stroke-dasharray="4,4"></line>
    <!-- Diagonal triangle ACG shaded -->
    <polygon points="68,180 274,142 274,56" fill="#e3b341" fill-opacity="0.14" stroke="none"></polygon>
    <!-- Base diagonal AC -->
    <line x1="68" y1="180" x2="274" y2="142" stroke="#39c5cf" stroke-width="2.2" stroke-dasharray="5,3"></line>
    <!-- Space diagonal AG -->
    <line x1="68" y1="180" x2="274" y2="56" stroke="#e3b341" stroke-width="3"></line>
    <!-- Right angle at C -->
    <polyline points="262,144 262,132 274,130" fill="none" stroke="#39c5cf" stroke-width="1.6"></polyline>
    <!-- Visible edges -->
    <line x1="68" y1="180" x2="216" y2="180" stroke="#58a6ff" stroke-width="2.4"></line>
    <line x1="216" y1="180" x2="274" y2="142" stroke="#3fb950" stroke-width="2.4"></line>
    <line x1="274" y1="142" x2="274" y2="56" stroke="#d2a8ff" stroke-width="2.6"></line>
    <line x1="68" y1="180" x2="68" y2="94" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="216" y1="180" x2="216" y2="94" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="68" y1="94" x2="216" y2="94" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="216" y1="94" x2="274" y2="56" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="274" y1="56" x2="126" y2="56" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="126" y1="56" x2="68" y2="94" stroke="#c9d1d9" stroke-width="1.8"></line>
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">
      <text x="55" y="186" fill="#e6edf3">A</text>
      <text x="221" y="188" fill="#e6edf3">B</text>
      <text x="280" y="146" fill="#e6edf3">C</text>
      <text x="142" y="195" fill="#58a6ff" text-anchor="middle">a</text>
      <text x="254" y="170" fill="#3fb950">b</text>
      <text x="281" y="102" fill="#d2a8ff">c</text>
      <text x="280" y="56" fill="#e6edf3">G</text>
      <text x="155" y="114" fill="#e3b341">D</text>
      <text x="180" y="155" fill="#39c5cf" font-size="10.5">√(a²+b²)</text>
    </g>
    <text x="176" y="210" font-family="system-ui, sans-serif" font-size="11.3" fill="#9aa4b2" text-anchor="middle">Nel cubo (a=b=c=l): d_f = l√2  ·  D = l√3</text>

    <!-- Right panel: Unfolded net of right prism -->
    <rect x="364" y="16" width="320" height="203" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Sviluppo piano di un prisma retto</text>
    <!-- Lateral strip rectangle: x=402..646 (width=244), y=88..154 (height=66) -->
    <!-- 4 panels: a=74, b=48, a=74, b=48 -->
    <rect x="402" y="88" width="74" height="66" fill="#58a6ff" fill-opacity="0.14" stroke="#58a6ff" stroke-width="1.8"></rect>
    <rect x="476" y="88" width="48" height="66" fill="#3fb950" fill-opacity="0.14" stroke="#3fb950" stroke-width="1.8"></rect>
    <rect x="524" y="88" width="74" height="66" fill="#58a6ff" fill-opacity="0.14" stroke="#58a6ff" stroke-width="1.8"></rect>
    <rect x="598" y="88" width="48" height="66" fill="#3fb950" fill-opacity="0.14" stroke="#3fb950" stroke-width="1.8"></rect>
    <!-- Top and bottom bases attached to first face (width 74, height 36) -->
    <rect x="402" y="52" width="74" height="36" fill="#e3b341" fill-opacity="0.16" stroke="#e3b341" stroke-width="1.8"></rect>
    <rect x="402" y="154" width="74" height="36" fill="#e3b341" fill-opacity="0.16" stroke="#e3b341" stroke-width="1.8"></rect>
    <!-- Dimension arrow for 2p_b -->
    <line x1="402" y1="199" x2="646" y2="199" stroke="#39c5cf" stroke-width="1.6"></line>
    <line x1="402" y1="194" x2="402" y2="204" stroke="#39c5cf" stroke-width="1.6"></line>
    <line x1="646" y1="194" x2="646" y2="204" stroke="#39c5cf" stroke-width="1.6"></line>
    <g font-family="system-ui, sans-serif" font-size="11" font-weight="700" text-anchor="middle">
      <text x="439" y="74" fill="#e3b341">A_b</text>
      <text x="439" y="176" fill="#e3b341">A_b</text>
      <text x="439" y="125" fill="#58a6ff">a·h</text>
      <text x="500" y="125" fill="#3fb950">b·h</text>
      <text x="561" y="125" fill="#58a6ff">a·h</text>
      <text x="622" y="125" fill="#3fb950">b·h</text>
      <text x="659" y="125" fill="#d2a8ff" text-anchor="start">h</text>
      <text x="524" y="213" fill="#39c5cf">Base sviluppo = 2p_b  ⇒  S_l = 2p_b · h</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: doppia applicazione di Pitagora per la diagonale spaziale $D$. A destra: sviluppo piano di un parallelepipedo rettangolo che rende evidente $S_l = 2p_b \cdot h$ e $S_t = S_l + 2A_b$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere la diagonale di una faccia del cubo ($l\sqrt{2}$) con la diagonale del cubo ($l\sqrt{3}$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un cubo di spigolo $5$ ha diagonale interna $5\sqrt{2}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $5\sqrt{2}$ collega due vertici opposti della <em>stessa faccia</em>, non due vertici opposti attraverso l'interno del cubo!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> in 2D (quadrato) usa $\sqrt{2}$; in 3D (cubo) usa sempre <strong>$\sqrt{3}$</strong>: $D = 5\sqrt{3}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scrivere $S_t = S_l + A_b$ dimenticando una delle due basi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> sommare una sola area di base alla superficie laterale (formula valida per la <em>piramide</em>, non per il prisma!).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ogni prisma possiede <strong>due</strong> basi congruenti (inferiore e superiore).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa $S_t = S_l + 2A_b$ per prismi chiusi (e $S_t = S_l + A_b$ solo se il testo specifica espressamente «scatola aperta superiormente / priva di coperchio»!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere $D = a + b + c$ oppure dimenticare il fattore $2$ nella superficie totale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $S_t = ab + ac + bc$ (manca il $2$!) oppure $D = \sqrt{a^2 + b^2} + c$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le facce opposte sono congruenti a coppie ($2$ di area $ab$, $2$ di area $ac$, $2$ di area $bc$); nella diagonale va estratta la radice della somma di tutti e tre i quadrati insieme.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre $S_t = 2(ab + ac + bc)$ e $D = \sqrt{a^2 + b^2 + c^2}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il numero degli spigoli del cubo ($12$) con la somma delle $3$ dimensioni</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La somma di tutti gli spigoli di un parallelepipedo è $a + b + c$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ci sono $4$ spigoli lunghi $a$, $4$ lunghi $b$ e $4$ lunghi $c$, per un totale di $12$ spigoli.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> somma totale degli spigoli $= 4(a + b + c)$; nel cubo $= 12l$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Formula di Eulero (poliedri convessi):</strong> $V - S + F = 2$. Un prisma a base $n$-gonale ha $V = 2n$, $S = 3n$, $F = n + 2$.</li>
    <li><strong>Prisma retto:</strong> $S_l = 2p_b \cdot h$, $S_t = S_l + 2A_b$, $V = A_b \cdot h$.</li>
    <li><strong>Parallelepipedo rettangolo ($a, b, c$):</strong> $S_t = 2(ab + ac + bc)$, $V = abc$, $D = \sqrt{a^2 + b^2 + c^2}$.</li>
    <li><strong>Identità ad alta resa:</strong> $(a + b + c)^2 = D^2 + S_t$.</li>
    <li><strong>Cubo (spigolo $l$):</strong> $S_l = 4l^2$, $S_t = 6l^2$, $V = l^3$, $d_{\text{faccia}} = l\sqrt{2}$, $D_{\text{cubo}} = l\sqrt{3}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un cubo ha la diagonale spaziale lunga $D = 6\sqrt{3}\text{ cm}$. Calcola lo spigolo, la diagonale di una faccia, la superficie totale e il volume del cubo.</p>`,
      answer: String.raw`$l = 6\text{ cm}$, $d_f = 6\sqrt{2}\text{ cm}$, $S_t = 216\text{ cm}^2$, $V = 216\text{ cm}^3$.`,
      solution: String.raw`
<ul>
  <li>Dalla formula $D = l\sqrt{3}$ si ricava subito $l = \dfrac{6\sqrt{3}}{\sqrt{3}} = 6\text{ cm}$.</li>
  <li>Diagonale di faccia: $d_f = l\sqrt{2} = 6\sqrt{2}\text{ cm}$.</li>
  <li>Superficie totale: $S_t = 6l^2 = 6 \times 36 = 216\text{ cm}^2$.</li>
  <li>Volume: $V = l^3 = 6^3 = 216\text{ cm}^3$. (Curiosità: solo per $l = 6$ i valori numerici di $S_t$ e $V$ coincidono, pur avendo unità di misura diverse!)</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un poliedro convesso possiede $12$ facce e $30$ spigoli. Quanti vertici ha? (Si tratta del dodecaedro regolare o di un icosaedro?)</p>`,
      answer: String.raw`$V = 20$ vertici (è il caso del dodecaedro regolare!).`,
      solution: String.raw`
<p>Applichiamo la formula di Eulero $V - S + F = 2$:</p>
$$V = S - F + 2 = 30 - 12 + 2 = 20\text{ vertici}.$$
<p>Il dodecaedro regolare ha appunto $12$ facce pentagonali, $30$ spigoli e $20$ vertici (l'icosaedro regolare è il suo duale: $20$ facce triangolari, $30$ spigoli e $12$ vertici).</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un prisma retto ha per base un rombo di diagonali $d_1 = 12\text{ cm}$ e $d_2 = 16\text{ cm}$. Sapendo che l'altezza del prisma è $h = 15\text{ cm}$, determina la superficie laterale, la superficie totale e il volume del prisma.</p>`,
      answer: String.raw`$S_l = 600\text{ cm}^2$, $S_t = 792\text{ cm}^2$, $V = 1440\text{ cm}^3$.`,
      solution: String.raw`
<ol>
  <li><strong>Base (rombo):</strong> semidiagonali $6\text{ cm}$ e $8\text{ cm} \implies$ lato $l = \sqrt{6^2 + 8^2} = 10\text{ cm}$.</li>
  <li>Perimetro di base: $2p_b = 4 \times 10 = 40\text{ cm}$. Area di base: $A_b = \dfrac{12 \times 16}{2} = 96\text{ cm}^2$.</li>
  <li>Superficie laterale: $S_l = 2p_b \cdot h = 40 \times 15 = 600\text{ cm}^2$.</li>
  <li>Superficie totale: $S_t = S_l + 2A_b = 600 + 2 \times 96 = 792\text{ cm}^2$.</li>
  <li>Volume: $V = A_b \cdot h = 96 \times 15 = 1440\text{ cm}^3$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Le tre dimensioni di un parallelepipedo rettangolo stanno nel rapporto $2 : 3 : 6$ e la diagonale spaziale misura $28\text{ cm}$. Calcola le tre dimensioni, la superficie totale e il volume del solido.</p>`,
      answer: String.raw`Dimensioni: $8, 12, 24\text{ cm}$; $S_t = 1152\text{ cm}^2$; $V = 2304\text{ cm}^3$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $a = 2k$, $b = 3k$, $c = 6k$ (con $k \gt 0$).</li>
  <li>La diagonale spaziale è:
  $$D = \sqrt{(2k)^2 + (3k)^2 + (6k)^2} = \sqrt{(4 + 9 + 36)k^2} = \sqrt{49k^2} = 7k.$$</li>
  <li>Uguagliando a $28\text{ cm}$: $7k = 28 \implies k = 4\text{ cm}$.</li>
  <li>Le dimensioni sono $a = 8\text{ cm}$, $b = 12\text{ cm}$ e $c = 24\text{ cm}$.</li>
  <li>Superficie totale: $S_t = 2(8\cdot 12 + 8\cdot 24 + 12\cdot 24) = 2(96 + 192 + 288) = 2 \times 576 = 1152\text{ cm}^2$.</li>
  <li>Volume: $V = 8 \times 12 \times 24 = 2304\text{ cm}^3$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Tre facce adiacenti di un parallelepipedo rettangolo hanno aree rispettivamente pari a $12\text{ cm}^2$, $15\text{ cm}^2$ e $20\text{ cm}^2$. Qual è il <strong>volume</strong> del parallelepipedo?</p>`,
      options: [
        { label: "A", text: String.raw`$47\text{ cm}^3$` },
        { label: "B", text: String.raw`$60\text{ cm}^3$` },
        { label: "C", text: String.raw`$94\text{ cm}^3$` },
        { label: "D", text: String.raw`$120\text{ cm}^3$` },
        { label: "E", text: String.raw`$3600\text{ cm}^3$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Siano $a, b, c$ le tre dimensioni del parallelepipedo. Dai dati si ha:</p>
$$ab = 12, \qquad bc = 15, \qquad ac = 20.$$
<p>Moltiplicando tutte e tre le uguaglianze membro a membro:</p>
$$(ab)(bc)(ac) = a^2 b^2 c^2 = (abc)^2 = V^2 = 12 \times 15 \times 20 = 3600.$$
<p>Estraendo la radice quadrata (poiché $V \gt 0$):</p>
$$V = \sqrt{3600} = 60\text{ cm}^3.$$
<p>(Controllo individuale: $a = \frac{60}{15} = 4\text{ cm}$, $b = \frac{60}{20} = 3\text{ cm}$, $c = \frac{60}{12} = 5\text{ cm}$!)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>E ($3600\text{ cm}^3$):</strong> è il <em>quadrato</em> del volume $V^2$, dimenticando di estrarre la radice!</li>
    <li><strong>A ($47\text{ cm}^3$):</strong> somma delle tre aree ($12 + 15 + 20$), priva di senso dimensionale.</li>
    <li><strong>C ($94\text{ cm}^3$):</strong> è numericamente la <em>superficie totale</em> $2(12+15+20) = 94\text{ cm}^2$.</li>
    <li><strong>D ($120\text{ cm}^3$):</strong> è il doppio del volume ($2V$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>La somma delle lunghezze di tutti gli spigoli di un cubo è $48\text{ cm}$. Qual è la lunghezza della diagonale spaziale del cubo?</p>`,
      options: [
        { label: "A", text: String.raw`$4\sqrt{2}\text{ cm}$` },
        { label: "B", text: String.raw`$4\sqrt{3}\text{ cm}$` },
        { label: "C", text: String.raw`$6\sqrt{3}\text{ cm}$` },
        { label: "D", text: String.raw`$8\sqrt{2}\text{ cm}$` },
        { label: "E", text: String.raw`$12\text{ cm}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Un cubo possiede esattamente <strong>$12$ spigoli</strong> congruenti. Quindi:</p>
$$12l = 48\text{ cm} \implies l = \frac{48}{12} = 4\text{ cm}.$$
<p>La diagonale spaziale del cubo misura:</p>
$$D = l\sqrt{3} = 4\sqrt{3}\text{ cm}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($4\sqrt{2}\text{ cm}$):</strong> è la diagonale di una <em>faccia</em> del cubo, non la diagonale spaziale!</li>
    <li><strong>C ($6\sqrt{3}\text{ cm}$):</strong> errore di chi divide $48$ per $8$ (numero di <em>vertici</em>) invece che per $12$ (numero di <em>spigoli</em>)!</li>
    <li><strong>D ($8\sqrt{2}\text{ cm}$):</strong> errore di chi divide $48$ per $6$ (numero di <em>facce</em>) e usa $\sqrt{2}$.</li>
    <li><strong>E ($12\text{ cm}$):</strong> valore di $3l$, dimenticando che occorre la radice $\sqrt{3}$.</li>
  </ul>
</div>
`
    }
  ]
};
