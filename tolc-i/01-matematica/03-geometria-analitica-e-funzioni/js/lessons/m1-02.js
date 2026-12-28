window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-02"] = {
  id: "m1-02",
  sections: {
    intro: String.raw`
<p>Una volta imparato a collocare i punti nel piano cartesiano tramite le coordinate, il passo successivo è misurare: quanto distano due punti $A$ e $B$? Qual è il punto che si trova esattamente a metà tra loro? Come si calcolano perimetro e area di un triangolo o di un quadrilatero conoscendo solo le coordinate dei vertici?</p>
<p>Nel TOLC-I le formule della <strong>distanza tra due punti</strong> e del <strong>punto medio</strong> sono tra gli strumenti più sfruttati in assoluto: compaiono sia in problemi di geometria analitica pura (classificare un triangolo, trovare il quarto vertice di un parallelogramma, determinare il baricentro) sia nella derivazione delle equazioni di circonferenza, ellisse e iperbole.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Calcolare la distanza euclidea tra due punti qualsiasi del piano e applicare correttamente i casi semplificati per punti con stessa ascissa o stessa ordinata.</li>
  <li>Determinare il punto medio di un segmento e risolvere il problema inverso (trovare un estremo noti l'altro estremo e il punto medio).</li>
  <li>Calcolare il baricentro di un triangolo e il quarto vertice di un parallelogramma usando le coordinate.</li>
  <li>Stabilire se un triangolo è isoscele, equilatero o rettangolo e calcolarne perimetro e area a partire dalle coordinate dei vertici.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezione 1.1 (piano cartesiano, coordinate, valore assoluto, simmetrie). Inoltre è utile ricordare il teorema di Pitagora e le proprietà elementari dei triangoli e dei parallelogrammi.</p>
`,
    theory: String.raw`
<h3>1. I due casi particolari: segmenti orizzontali e verticali</h3>
<p>Prima di affrontare il caso generale, esaminiamo due situazioni molto frequenti che non richiedono radici quadrate:</p>
<ul>
  <li><strong>Stessa ordinata ($y_A = y_B$):</strong> i punti $A(x_A, y_0)$ e $B(x_B, y_0)$ giacciono su una retta orizzontale. La loro distanza è semplicemente il valore assoluto della differenza delle ascisse: $AB = |x_B - x_A|$.</li>
  <li><strong>Stessa ascissa ($x_A = x_B$):</strong> i punti $A(x_0, y_A)$ e $B(x_0, y_B)$ giacciono su una retta verticale. La loro distanza è il valore assoluto della differenza delle ordinate: $AB = |y_B - y_A|$.</li>
</ul>
<p>Il valore assoluto garantisce che la lunghezza risulti sempre non negativa, indipendentemente dall'ordine in cui si sottraggono le coordinate.</p>

<h3>2. La distanza euclidea tra due punti qualsiasi</h3>
<p>Quando $A(x_A, y_A)$ e $B(x_B, y_B)$ non sono allineati né orizzontalmente né verticalmente, il segmento $AB$ è l'ipotenusa di un triangolo rettangolo avente cateti paralleli agli assi di lunghezze $\Delta x = |x_B - x_A|$ e $\Delta y = |y_B - y_A|$. Applicando il teorema di Pitagora si ottiene la <strong>formula generale della distanza</strong>:</p>
$$AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$
<p>Poiché ogni quadrato annulla il segno, $(x_B - x_A)^2 = (x_A - x_B)^2$ e $(y_B - y_A)^2 = (y_A - y_B)^2$: l'ordine dei punti è quindi del tutto indifferente. Inoltre, nei confronti o nelle equazioni di equidistanza ($PA = PB$), è spesso molto più comodo lavorare con i <strong>quadrati delle distanze</strong> ($PA^2 = PB^2$), eliminando fin da subito la radice quadrata (lecito perché le distanze sono quantità $\ge 0$).</p>

<h3>3. Punto medio e formule inverse</h3>
<p>Il <strong>punto medio</strong> $M$ del segmento $AB$ è il punto del segmento equidistante da $A$ e $B$. Le sue coordinate sono semplicemente la <strong>media aritmetica</strong> delle ascisse e delle ordinate degli estremi:</p>
$$M\!\left(\frac{x_A + x_B}{2},\; \frac{y_A + y_B}{2}\right)$$
<p>Questa formula permette anche di risolvere rapidamente due problemi inversi classici del TOLC-I:</p>
<ul>
  <li><strong>Trovare un estremo $B$</strong> noti $A$ e $M$: $x_B = 2x_M - x_A$ e $y_B = 2y_M - y_A$ (equivale a trovare il simmetrico di $A$ rispetto a $M$).</li>
  <li><strong>Trovare il quarto vertice $D$ di un parallelogramma $ABCD$</strong>: poiché le diagonali $AC$ e $BD$ si bisecano scambievolmente, hanno lo stesso punto medio ($M_{AC} = M_{BD}$), da cui $x_D = x_A + x_C - x_B$ e $y_D = y_A + y_C - y_B$.</li>
</ul>

<h3>4. Baricentro di un triangolo e area dalle coordinate</h3>
<p>Dato un triangolo di vertici $A(x_A, y_A)$, $B(x_B, y_B)$ e $C(x_C, y_C)$, il suo <strong>baricentro</strong> $G$ (punto d'incontro delle tre mediane) ha coordinate uguali alla media aritmetica delle coordinate dei tre vertici.</p>
<p>Per calcolare l'<strong>area</strong> di un triangolo nel piano cartesiano esistono due vie efficaci:</p>
<ul>
  <li>Se un lato è parallelo a un asse (es. base orizzontale $AB$), si usa $\mathcal{A} = \frac{1}{2} \cdot b \cdot h$ con $b = |x_B - x_A|$ e $h = |y_C - y_A|$.</li>
  <li>Nel caso generale (nessun lato parallelo agli assi), si può iscrivere il triangolo in un rettangolo con lati paralleli agli assi e sottrarre i triangoli rettangoli esterni, oppure usare la <strong>formula del determinante (o formula di Gauss / dei lacci)</strong>, rapidissima al TOLC-I.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Distanza euclidea nel piano</div>
  <p>La <strong>distanza euclidea</strong> $d(A, B)$ (spesso scritta $AB$) tra due punti $A(x_A, y_A)$ e $B(x_B, y_B)$ è la lunghezza del segmento congiungente $A$ e $B$. Soddisfa sempre: (1) $d(A,B) \ge 0$, con $d(A,B) = 0 \iff A = B$; (2) $d(A,B) = d(B,A)$ (simmetria); (3) $d(A,C) \le d(A,B) + d(B,C)$ (disuguaglianza triangolare).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Punto medio di un segmento</div>
  <p>Il <strong>punto medio</strong> $M$ del segmento di estremi $A$ e $B$ è l'unico punto appartenente al segmento $AB$ tale che $AM = MB = \dfrac{1}{2}AB$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Baricentro di un triangolo</div>
  <p>Il <strong>baricentro</strong> $G$ di un triangolo $ABC$ è il punto di intersezione delle tre mediane (i segmenti che uniscono ciascun vertice al punto medio del lato opposto). Divide ogni mediana in due parti tali che il segmento uscente dal vertice è il doppio di quello uscente dal punto medio.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Punti allineati (collineari)</div>
  <p>Tre punti distinti $A, B, C$ si dicono <strong>allineati</strong> (o collineari) se appartengono alla stessa retta. In termini di distanze, ciò accade se e solo se la maggiore delle tre distanze è uguale alla somma delle altre due (caso limite della disuguaglianza triangolare, area del triangolo nulla).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Distanza tra due punti $A(x_A, y_A)$ e $B(x_B, y_B)$</div>
  $$AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$
  <ul>
    <li><strong>Orizzontale ($y_A = y_B$):</strong> $AB = |x_B - x_A|$.</li>
    <li><strong>Verticale ($x_A = x_B$):</strong> $AB = |y_B - y_A|$.</li>
    <li><strong>Distanza dall'origine $O(0,0)$:</strong> $OA = \sqrt{x_A^2 + y_A^2}$.</li>
  </ul>
  <p><em>Ambito pratico:</em> per verificare un triangolo rettangolo usa $AB^2 + BC^2 = AC^2$ (evita le radici); per l'equidistanza di $P$ da $A$ e $B$ imponi $PA^2 = PB^2$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Punto medio, formula inversa e punto che divide in rapporto $k$</div>
  $$M = \left(\frac{x_A + x_B}{2},\; \frac{y_A + y_B}{2}\right), \qquad B = (2x_M - x_A,\; 2y_M - y_A)$$
  <p><strong>Generalizzazione utile (combinazione convessa):</strong> il punto $P$ del segmento $AB$ tale che $AP : AB = t$ (con $0 \le t \le 1$) ha coordinate:</p>
  $$x_P = x_A + t(x_B - x_A), \qquad y_P = y_A + t(y_B - y_A)$$
  <p>(Per $t = \frac{1}{2}$ si ritrova il punto medio $M$; per $t = \frac{1}{3}$ il punto a un terzo del percorso da $A$ verso $B$.)</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Baricentro e area del triangolo $ABC$</div>
  $$G\!\left(\frac{x_A + x_B + x_C}{3},\; \frac{y_A + y_B + y_C}{3}\right)$$
  $$\mathcal{A}_{ABC} = \frac{1}{2}\Big|x_A(y_B - y_C) + x_B(y_C - y_A) + x_C(y_A - y_B)\Big|$$
  <p><em>Nota di controllo:</em> l'ordine dei vertici dentro il valore assoluto non cambia il risultato; se $\mathcal{A}_{ABC} = 0$, i tre punti sono <strong>allineati</strong>.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Proprietà geometrica del triangolo $ABC$</th>
        <th>Test rapido con le distanze al quadrato</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Isoscele (almeno due lati uguali)</td>
        <td>$AB^2 = AC^2$ oppure $AB^2 = BC^2$ oppure $AC^2 = BC^2$</td>
      </tr>
      <tr>
        <td>Equilatero</td>
        <td>$AB^2 = BC^2 = AC^2$ (non esistono vertici interi simultanei in $\mathbb{Z}^2$!)</td>
      </tr>
      <tr>
        <td>Rettangolo (con lato più lungo $AC$)</td>
        <td>$AB^2 + BC^2 = AC^2$ (inverso del teorema di Pitagora)</td>
      </tr>
      <tr>
        <td>Acutangolo (con lato più lungo $AC$)</td>
        <td>$AB^2 + BC^2 \gt AC^2$</td>
      </tr>
      <tr>
        <td>Ottusangolo (con lato più lungo $AC$)</td>
        <td>$AB^2 + BC^2 \lt AC^2$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula della distanza euclidea</div>
  <p>Siano $A(x_A, y_A)$ e $B(x_B, y_B)$ due punti con $x_A \neq x_B$ e $y_A \neq y_B$. Consideriamo il punto ausiliario $H(x_B, y_A)$, che condivide l'ascissa di $B$ e l'ordinata di $A$. Poiché il segmento $AH$ è orizzontale e il segmento $HB$ è verticale, essi sono perpendicolari in $H$: il triangolo $AHB$ è dunque rettangolo in $H$.</p>
  <p>Le lunghezze dei cateti sono $AH = |x_B - x_A|$ e $HB = |y_B - y_A|$. Applicando il teorema di Pitagora all'ipotenusa $AB$:</p>
  $$AB^2 = AH^2 + HB^2 = |x_B - x_A|^2 + |y_B - y_A|^2 = (x_B - x_A)^2 + (y_B - y_A)^2$$
  <p>Estraendo la radice quadrata aritmetica (poiché $AB \ge 0$) si ottiene $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$. Si verifica inoltre che la formula resta valida anche quando $x_A = x_B$ (diventa $\sqrt{(y_B - y_A)^2} = |y_B - y_A|$) oppure $y_A = y_B$ (diventa $|x_B - x_A|$). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula del punto medio (Teorema di Talete)</div>
  <p>Sia $M(x_M, y_M)$ il punto medio del segmento $AB$. Proiettiamo ortogonalmente $A$, $M$ e $B$ sull'asse $x$, ottenendo $A_x(x_A, 0)$, $M_x(x_M, 0)$ e $B_x(x_B, 0)$. Le tre rette proiettanti sono parallele tra loro; per il teorema di Talete, poiché $AM = MB$, anche le proiezioni risultano congruenti: $A_x M_x = M_x B_x$.</p>
  <p>Poiché $M_x$ è compreso tra $A_x$ e $B_x$, le differenze $x_M - x_A$ e $x_B - x_M$ hanno lo stesso segno (o sono entrambe nulle), quindi:</p>
  $$x_M - x_A = x_B - x_M \implies 2x_M = x_A + x_B \implies x_M = \frac{x_A + x_B}{2}$$
  <p>Proiettando allo stesso modo sull'asse $y$ si ottiene $y_M = \dfrac{y_A + y_B}{2}$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Coordinate del baricentro $G$</div>
  <p>Sia $M$ il punto medio del lato $BC$, quindi $M\!\left(\frac{x_B + x_C}{2},\; \frac{y_B + y_C}{2}\right)$. Per la proprietà nota delle mediane, il baricentro $G$ appartiene al segmento $AM$ e si trova a $t = \frac{2}{3}$ del percorso da $A$ verso $M$. Applicando la formula della combinazione convessa:</p>
  $$x_G = x_A + \frac{2}{3}(x_M - x_A) = \frac{1}{3}x_A + \frac{2}{3}\cdot\frac{x_B + x_C}{2} = \frac{x_A + x_B + x_C}{3}$$
  <p>Il calcolo per l'ordinata $y_G$ è identico e restituisce $\dfrac{y_A + y_B + y_C}{3}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Distanza, punto medio e verifica di un triangolo rettangolo</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dati i punti $A(-2, 1)$, $B(4, 1)$ e $C(1, 5)$: (a) calcola il punto medio $M$ del lato $AC$; (b) stabilisci la natura del triangolo $ABC$ (isoscele, equilatero, rettangolo?); (c) calcolane perimetro e area.</p>
    <ol class="step-list">
      <li><strong>Punto medio di $AC$:</strong> $M\!\left(\frac{-2+1}{2},\; \frac{1+5}{2}\right) = \left(-\frac{1}{2},\; 3\right)$.</li>
      <li><strong>Lunghezze al quadrato dei tre lati:</strong>
        <ul>
          <li>$AB$ è orizzontale ($y_A = y_B = 1$): $AB = |4 - (-2)| = 6 \implies AB^2 = 36$.</li>
          <li>$AC^2 = (1 - (-2))^2 + (5 - 1)^2 = 3^2 + 4^2 = 9 + 16 = 25 \implies AC = 5$.</li>
          <li>$BC^2 = (1 - 4)^2 + (5 - 1)^2 = (-3)^2 + 4^2 = 9 + 16 = 25 \implies BC = 5$.</li>
        </ul>
      </li>
      <li><strong>Natura del triangolo:</strong> poiché $AC = BC = 5$ e $AB = 6$, il triangolo è <strong>isoscele</strong> di base $AB$. Controlliamo se è rettangolo: $AC^2 + BC^2 = 25 + 25 = 50 \neq 36 = AB^2$, quindi <em>non</em> è rettangolo (poiché $50 \gt 36$, è acutangolo).</li>
      <li><strong>Perimetro e area:</strong> $2p = 6 + 5 + 5 = 16$. L'altezza relativa alla base orizzontale $AB$ è $|y_C - y_A| = |5 - 1| = 4$, quindi $\mathcal{A} = \frac{1}{2}\cdot 6 \cdot 4 = 12$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Quarto vertice di un parallelogramma</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dati tre vertici consecutivi $A(-1, 2)$, $B(3, 1)$ e $C(5, 5)$ di un parallelogramma $ABCD$, trova le coordinate del quarto vertice $D$ e verifica che i lati opposti siano uguali.</p>
    <ol class="step-list">
      <li>Nel parallelogramma $ABCD$ (con i vertici nell'ordine indicato) le diagonali sono $AC$ e $BD$, e hanno lo stesso punto medio.</li>
      <li>Calcoliamo il punto medio $M$ della diagonale $AC$:
      $$M = \left(\frac{-1 + 5}{2},\; \frac{2 + 5}{2}\right) = \left(2,\; \frac{7}{2}\right)$$</li>
      <li>Imponiamo che $M$ sia anche il punto medio di $BD$, usando la formula inversa $D = 2M - B$:
      $$x_D = 2(2) - 3 = 1, \qquad y_D = 2\!\left(\frac{7}{2}\right) - 1 = 7 - 1 = 6$$
      Quindi $D(1, 6)$.</li>
      <li><strong>Verifica tramite le distanze:</strong> $AB^2 = (3+1)^2 + (1-2)^2 = 17$ e $DC^2 = (5-1)^2 + (5-6)^2 = 17$; $AD^2 = (1+1)^2 + (6-2)^2 = 20$ e $BC^2 = (5-3)^2 + (5-1)^2 = 20$. Entrambe le coppie di lati opposti coincidono!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Punto sull'asse $x$ equidistante da due punti dati</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina le coordinate del punto $P$ appartenente all'asse $x$ che risulta equidistante da $A(1, 4)$ e $B(5, -2)$.</p>
    <ol class="step-list">
      <li>Poiché $P$ appartiene all'asse $x$, la sua ordinata è nulla: possiamo scrivere $P(x, 0)$ con $x \in \mathbb{R}$ incognita.</li>
      <li>La condizione di equidistanza $PA = PB$ equivale (poiché entrambi i membri sono $\ge 0$) a $PA^2 = PB^2$:
      $$(x - 1)^2 + (0 - 4)^2 = (x - 5)^2 + (0 - (-2))^2$$</li>
      <li>Sviluppiamo i quadrati:
      $$x^2 - 2x + 1 + 16 = x^2 - 10x + 25 + 4$$</li>
      <li>I termini $x^2$ si elidono! Resta un'equazione lineare:
      $$-2x + 17 = -10x + 29 \implies 8x = 12 \implies x = \frac{12}{8} = \frac{3}{2}$$</li>
      <li>Il punto cercato è $P\!\left(\frac{3}{2}, 0\right)$. (<strong>Verifica rapida:</strong> $PA^2 = (\frac{1}{2})^2 + 16 = 16{,}25$ e $PB^2 = (-\frac{7}{2})^2 + 4 = 12{,}25 + 4 = 16{,}25$.)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 360" width="640" height="360" role="img" aria-label="Triangolo isoscele ABC con base AB orizzontale, altezza CH e punto medio M di AC">
    <!-- Griglia (O in 240, 280; scala 1u = 44px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="108" y1="30" x2="108" y2="324"></line>
      <line x1="152" y1="30" x2="152" y2="324"></line>
      <line x1="196" y1="30" x2="196" y2="324"></line>
      <line x1="284" y1="30" x2="284" y2="324"></line>
      <line x1="328" y1="30" x2="328" y2="324"></line>
      <line x1="372" y1="30" x2="372" y2="324"></line>
      <line x1="416" y1="30" x2="416" y2="324"></line>
      <line x1="460" y1="30" x2="460" y2="324"></line>
      <line x1="80" y1="60" x2="500" y2="60"></line>
      <line x1="80" y1="104" x2="500" y2="104"></line>
      <line x1="80" y1="148" x2="500" y2="148"></line>
      <line x1="80" y1="192" x2="500" y2="192"></line>
      <line x1="80" y1="236" x2="500" y2="236"></line>
    </g>

    <!-- Assi -->
    <line x1="70" y1="280" x2="520" y2="280" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="528,280 517,274 517,286" fill="#c9d1d9"></polygon>
    <text x="534" y="285" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">x</text>

    <line x1="240" y1="330" x2="240" y2="26" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="240,18 234,29 246,29" fill="#c9d1d9"></polygon>
    <text x="250" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">y</text>

    <!-- Coordinate chiave:
         A(-2, 1) -> (152, 236)
         B(4, 1)  -> (416, 236)
         C(1, 5)  -> (284, 60)
         H(1, 1)  -> (284, 236)
         M(-0.5, 3) -> (218, 148) -->
    <!-- Triangolo ABC -->
    <polygon points="152,236 416,236 284,60" fill="rgba(88, 166, 255, 0.11)" stroke="#58a6ff" stroke-width="2.4"></polygon>

    <!-- Altezza CH -->
    <line x1="284" y1="60" x2="284" y2="236" stroke="#3fb950" stroke-width="2" stroke-dasharray="5,4"></line>
    <!-- Quadratino angolo retto in H -->
    <polyline points="284,224 296,224 296,236" fill="none" stroke="#3fb950" stroke-width="1.5"></polyline>

    <!-- Etichette dimensioni -->
    <text x="292" y="152" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">h = |5 − 1| = 4</text>
    <text x="284" y="256" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">b = |4 − (−2)| = 6</text>
    <text x="196" y="128" font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3" text-anchor="end">AC = √(3²+4²) = 5</text>
    <text x="366" y="138" font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3">BC = 5</text>

    <!-- Punti -->
    <circle cx="152" cy="236" r="5.5" fill="#58a6ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="142" y="254" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="end">A(-2, 1)</text>

    <circle cx="416" cy="236" r="5.5" fill="#58a6ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="424" y="252" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff">B(4, 1)</text>

    <circle cx="284" cy="60" r="5.5" fill="#58a6ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="294" y="56" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff">C(1, 5)</text>

    <circle cx="284" cy="236" r="4.5" fill="#3fb950" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="272" y="230" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="end">H(1, 1)</text>

    <circle cx="218" cy="148" r="5.5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="210" y="164" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="end">M(-1/2, 3)</text>

    <!-- Legenda -->
    <text x="530" y="80" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2">Pitagora su AHC:</text>
    <text x="530" y="98" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">Δx = 3, Δy = 4</text>
    <text x="530" y="116" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">AC = √25 = 5</text>
  </svg>
  <div class="visual-caption">Figura 1 — Rappresentazione dell'Esempio 1: triangolo isoscele $ABC$ con base orizzontale $AB = 6$, altezza $CH = 4$ (terna pitagorica $3$-$4$-$5$) e punto medio $M\!\left(-\frac{1}{2}, 3\right)$ di $AC$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 240" width="640" height="240" role="img" aria-label="Schema del parallelogramma ABCD con diagonali AC e BD che si intersecano nel comune punto medio M">
    <!-- Vertici: A(130, 180), B(360, 195), C(490, 65), D(260, 50) -> M = (310, 122.5) -->
    <polygon points="130,180 360,195 490,65 260,50" fill="rgba(57, 197, 207, 0.08)" stroke="#39c5cf" stroke-width="2.2"></polygon>
    <!-- Diagonali -->
    <line x1="130" y1="180" x2="490" y2="65" stroke="#58a6ff" stroke-width="1.8" stroke-dasharray="6,4"></line>
    <line x1="360" y1="195" x2="260" y2="50" stroke="#e3b341" stroke-width="1.8" stroke-dasharray="6,4"></line>

    <!-- Punti -->
    <circle cx="130" cy="180" r="5" fill="#58a6ff"></circle>
    <text x="118" y="196" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="end">A(x_A, y_A)</text>

    <circle cx="360" cy="195" r="5" fill="#e3b341"></circle>
    <text x="368" y="212" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341">B(x_B, y_B)</text>

    <circle cx="490" cy="65" r="5" fill="#58a6ff"></circle>
    <text x="500" y="62" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff">C(x_C, y_C)</text>

    <circle cx="260" cy="50" r="5" fill="#e3b341"></circle>
    <text x="252" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="end">D = A + C − B</text>

    <circle cx="310" cy="122.5" r="6" fill="#3fb950" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="322" y="130" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950">M = (A+C)/2 = (B+D)/2</text>
  </svg>
  <div class="visual-caption">Figura 2 — Proprietà chiave del parallelogramma $ABCD$: le diagonali si incontrano nel comune punto medio $M$, da cui discende immediatamente $D = A + C - B$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Distribuire la radice sulla somma di quadrati</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} = |x_B - x_A| + |y_B - y_A|$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la radice quadrata <em>non è lineare</em> rispetto all'addizione: in generale $\sqrt{u^2 + v^2} \neq u + v$. Uguagliare i due lati significherebbe sostituire l'ipotenusa con la somma dei due cateti (violando la disuguaglianza triangolare!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola prima $(x_B - x_A)^2$ e $(y_B - y_A)^2$, sommali, e solo alla fine estrai la radice quadrata (es. $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$, non $7$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sottrarre invece di sommare nel punto medio</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare il punto medio come $M\!\left(\dfrac{x_B - x_A}{2},\; \dfrac{y_B - y_A}{2}\right)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la semidifferenza dà la metà della <em>lunghezza</em> (con segno) del segmento, non la posizione del punto centrale! Se $A(10, 0)$ e $B(12, 0)$, la formula errata darebbe $x_M = 1$ invece di $11$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il punto medio è una <strong>media</strong>, quindi si usa sempre il segno $+$ tra le coordinate: $\left(\dfrac{x_A + x_B}{2},\; \dfrac{y_A + y_B}{2}\right)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Perdere i segni con le coordinate negative</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $A(-3, 2)$ e $B(5, 2)$, scrivere $AB = |5 - 3| = 2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nella formula $(x_B - x_A)$ bisogna sostituire l'intera coordinata con il suo segno, quindi $5 - (-3) = 5 + 3 = 8$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> inserisci sempre parentesi attorno alle coordinate negative quando calcoli differenze: $5 - (-3) = 8$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere i segni nel problema inverso del parallelogramma</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dati $A, B, C$ consecutivi, calcolare $D$ come $A + B - C$ anziché $A + C - B$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in $ABCD$ i vertici opposti sono $A$ con $C$, e $B$ con $D$. Scambiare $B$ e $C$ produce un parallelogramma diverso (con diagonali $AB$ e $CD$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> identifica prima la diagonale nota ($A$ e $C$, vertici non adiacenti), poi somma gli estremi della diagonale nota e sottrai il vertice rimanente ($D = A + C - B$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Distanza generale: $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$; casi rapidi: $|x_B - x_A|$ (orizzontale) e $|y_B - y_A|$ (verticale).</li>
    <li>Nelle condizioni di equidistanza o nella verifica di Pitagora conviene elevare al quadrato ($PA^2 = PB^2$, $a^2 + b^2 = c^2$) per eliminare le radici.</li>
    <li>Punto medio: $M\!\left(\frac{x_A + x_B}{2},\; \frac{y_A + y_B}{2}\right)$; problema inverso per un estremo: $B = (2x_M - x_A,\; 2y_M - y_A)$.</li>
    <li>Quarto vertice di un parallelogramma $ABCD$: $D = (x_A + x_C - x_B,\; y_A + y_C - y_B)$.</li>
    <li>Baricentro del triangolo $ABC$: $G\!\left(\frac{x_A + x_B + x_C}{3},\; \frac{y_A + y_B + y_C}{3}\right)$.</li>
    <li>Area di un triangolo $ABC$: $\frac{1}{2}|x_A(y_B - y_C) + x_B(y_C - y_A) + x_C(y_A - y_B)|$; vale $0$ se e solo se i tre punti sono allineati.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola la distanza tra le seguenti coppie di punti e il punto medio di ciascun segmento: (a) $A(-4, 3)$ e $B(2, 3)$; (b) $C(1, -2)$ e $D(4, 2)$.</p>`,
      answer: String.raw`(a) $AB = 6$, $M_{AB}(-1, 3)$; (b) $CD = 5$, $M_{CD}\!\left(\frac{5}{2}, 0\right)$.`,
      solution: String.raw`
<ol>
  <li><strong>Coppia (a):</strong> stessa ordinata $y = 3$ (segmento orizzontale), quindi:
    $$AB = |2 - (-4)| = 6, \qquad M_{AB} = \left(\frac{-4 + 2}{2},\; \frac{3 + 3}{2}\right) = (-1, 3).$$</li>
  <li><strong>Coppia (b):</strong> caso generale:
    $$CD = \sqrt{(4 - 1)^2 + (2 - (-2))^2} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5,$$
    $$M_{CD} = \left(\frac{1 + 4}{2},\; \frac{-2 + 2}{2}\right) = \left(\frac{5}{2},\; 0\right).$$</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Il punto medio del segmento $AB$ è $M(3, -1)$ e l'estremo $A$ ha coordinate $(-2, 5)$. Determina le coordinate dell'altro estremo $B$ e la lunghezza dell'intero segmento $AB$.</p>`,
      answer: String.raw`$B(8, -7)$, $AB = 2\sqrt{61}$.`,
      solution: String.raw`
<ol>
  <li>Usiamo le formule inverse del punto medio:
    $$x_B = 2x_M - x_A = 2(3) - (-2) = 6 + 2 = 8$$
    $$y_B = 2y_M - y_A = 2(-1) - 5 = -2 - 5 = -7$$
    Quindi $B(8, -7)$.</li>
  <li>Calcoliamo la distanza $AB$ (oppure $2 \cdot AM$):
    $$AM = \sqrt{(3 + 2)^2 + (-1 - 5)^2} = \sqrt{25 + 36} = \sqrt{61} \implies AB = 2\sqrt{61}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Dato il triangolo di vertici $A(-1, -2)$, $B(3, 0)$ e $C(1, 4)$: (a) verifica se è rettangolo e/o isoscele; (b) calcolane il baricentro $G$ e l'area.</p>`,
      answer: String.raw`Isoscele e rettangolo in $B$; $G\!\left(1, \frac{2}{3}\right)$; $\mathcal{A} = 10$.`,
      solution: String.raw`
<ol>
  <li>Calcoliamo i quadrati delle lunghezze dei lati:
    <ul>
      <li>$AB^2 = (3 - (-1))^2 + (0 - (-2))^2 = 4^2 + 2^2 = 20$.</li>
      <li>$BC^2 = (1 - 3)^2 + (4 - 0)^2 = (-2)^2 + 4^2 = 20$.</li>
      <li>$AC^2 = (1 - (-1))^2 + (4 - (-2))^2 = 2^2 + 6^2 = 40$.</li>
    </ul>
  </li>
  <li>Poiché $AB^2 = BC^2 = 20$, il triangolo è <strong>isoscele</strong> con base $AC$. Inoltre $AB^2 + BC^2 = 20 + 20 = 40 = AC^2$, quindi per l'inverso del teorema di Pitagora è anche <strong>rettangolo in $B$</strong>!</li>
  <li><strong>Baricentro:</strong> $G\!\left(\frac{-1 + 3 + 1}{3},\; \frac{-2 + 0 + 4}{3}\right) = \left(1,\; \frac{2}{3}\right)$.</li>
  <li><strong>Area:</strong> essendo rettangolo in $B$, i cateti sono $AB = BC = \sqrt{20}$, dunque $\mathcal{A} = \frac{1}{2} \cdot \sqrt{20} \cdot \sqrt{20} = \frac{20}{2} = 10$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina per quali valori reali del parametro $k$ la distanza tra i punti $P(k, 2k)$ e $Q(1, -1)$ è uguale a $5$.</p>`,
      answer: String.raw`$k = \dfrac{-1 - 2\sqrt{29}}{5}$ oppure $k = \dfrac{-1 + 2\sqrt{29}}{5}$.`,
      solution: String.raw`
<p>Imponiamo $PQ^2 = 25$ (elevando al quadrato per eliminare la radice):</p>
$$(k - 1)^2 + (2k + 1)^2 = 25$$
<p>Sviluppiamo i quadrati e raccogliamo i termini simili:</p>
$$(k^2 - 2k + 1) + (4k^2 + 4k + 1) = 25 \implies 5k^2 + 2k - 23 = 0$$
<p>Applichiamo la formula ridotta ($\frac{b}{2} = 1$, $\frac{\Delta}{4} = 1^2 - 5(-23) = 1 + 115 = 116 = 4 \cdot 29$):</p>
$$k_{1,2} = \frac{-1 \pm \sqrt{116}}{5} = \frac{-1 \pm 2\sqrt{29}}{5}.$$
<p>Entrambe le soluzioni sono reali e accettabili poiché $k$ non ha restrizioni geometriche. (Verifica numerica approssimata: per $k_1 \approx 1{,}954$, $P(1{,}954;\, 3{,}908)$ dista $\sqrt{0{,}954^2 + 4{,}908^2} \approx \sqrt{0{,}91 + 24{,}09} = 5$ da $Q(1,-1)$.)</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nel piano cartesiano sono assegnati i punti $A(2, -1)$ e $B(6, 7)$. Qual è la distanza tra $A$ e il punto medio $M$ del segmento $AB$?</p>`,
      options: [
        { label: "A", text: String.raw`$2\sqrt{5}$` },
        { label: "B", text: String.raw`$4\sqrt{5}$` },
        { label: "C", text: String.raw`$\sqrt{10}$` },
        { label: "D", text: String.raw`$5$` },
        { label: "E", text: String.raw`$6$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Per definizione $AM = \dfrac{1}{2}AB$. Calcoliamo direttamente $AB$:</p>
$$AB = \sqrt{(6 - 2)^2 + (7 - (-1))^2} = \sqrt{4^2 + 8^2} = \sqrt{16 + 64} = \sqrt{80} = 4\sqrt{5}$$
<p>Dividendo per $2$ si ottiene $AM = 2\sqrt{5}$. (Verifica con $M(4, 3)$: $AM = \sqrt{(4-2)^2 + (3+1)^2} = \sqrt{4+16} = \sqrt{20} = 2\sqrt{5}$.) Risposta corretta: <strong>A</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($4\sqrt{5}$):</strong> è la lunghezza dell'intero segmento $AB$, trappola per chi dimentica di dimezzare.</li>
    <li><strong>C ($\sqrt{10}$):</strong> errore di chi divide per $2$ sotto radice ($20/2$) invece che fuori radice ($20/4 = 5$).</li>
    <li><strong>D ($5$):</strong> errore di chi calcola $7 - 1 = 6$ invece di $7 - (-1) = 8$, ottenendo $\frac{1}{2}\sqrt{16+36}$.</li>
    <li><strong>E ($6$):</strong> errore di chi somma le metà delle differenze ($2 + 4 = 6$) distribuendo erroneamente la radice.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nel piano cartesiano i punti $A(1, 1)$, $B(5, 2)$ e $C(3, 6)$ sono tre vertici consecutivi di un parallelogramma $ABCD$. Quali sono le coordinate del quarto vertice $D$?</p>`,
      options: [
        { label: "A", text: String.raw`$(7, 7)$` },
        { label: "B", text: String.raw`$(3, -3)$` },
        { label: "C", text: String.raw`$(-1, 5)$` },
        { label: "D", text: String.raw`$(1, 5)$` },
        { label: "E", text: String.raw`$(-1, 3)$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Poiché $A, B, C, D$ sono vertici <em>consecutivi</em> nell'ordine, le diagonali sono $AC$ e $BD$ e condividono il punto medio:</p>
$$D = A + C - B = (1 + 3 - 5,\; 1 + 6 - 2) = (-1, 5)$$
<p><strong>Verifica:</strong> punto medio di $AC$ è $(2, \frac{7}{2})$; punto medio di $BD$ è $(\frac{5-1}{2}, \frac{2+5}{2}) = (2, \frac{7}{2})$. Coincidono! Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($(7,7)$):</strong> corrisponde a $B + C - A$, cioè a un diverso parallelogramma (con diagonale $BC$ anziché $AC$).</li>
    <li><strong>B ($(3,-3)$):</strong> corrisponde a $A + B - C$, altro parallelogramma non conforme all'ordine $ABCD$.</li>
    <li><strong>D ($(1,5)$):</strong> errore aritmetico su $1 + 3 - 5$.</li>
    <li><strong>E ($(-1,3)$):</strong> errore aritmetico su $1 + 6 - 2$.</li>
  </ul>
</div>
`
    }
  ]
};
