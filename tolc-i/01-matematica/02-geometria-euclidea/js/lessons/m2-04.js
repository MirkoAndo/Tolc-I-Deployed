window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-04"] = {
  id: "m2-04",
  sections: {
    intro: String.raw`
<p><em>Integrazione TOLC-I essenziale:</em> i <strong>quadrilateri notevoli</strong> (trapezi, parallelogrammi, rettangoli, rombi, quadrati) sono tra i protagonisti preferiti delle domande di <em>logica geometrica</em> e di <em>condizioni necessarie e sufficienti</em> del TOLC-I («quale tra le seguenti proprietà basta a garantire che un quadrilatero sia un rombo?», oppure «è vero che ogni rettangolo è un parallelogramma?»).</p>
<p>Comprendere la <strong>gerarchia di inclusione</strong> dei quadrilateri e le proprietà esatte delle loro <strong>diagonali</strong> elimina alla radice ogni ambiguità e prepara il terreno al calcolo delle aree e allo studio di prismi e parallelepipedi.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Padroneggiare l'albero di inclusione dei quadrilateri notevoli (quadrato $=$ rettangolo $\cap$ rombo).</li>
  <li>Conoscere le proprietà di lati, angoli, diagonali e simmetrie di trapezi, parallelogrammi, rettangoli, rombi e quadrati.</li>
  <li>Distinguere correttamente le proprietà <em>necessarie</em> da quelle <em>sufficienti</em> per riconoscere un quadrilatero speciale.</li>
  <li>Applicare le relazioni metriche fondamentali (proiezioni nel trapezio isoscele e rettangolo, lato del rombo dalle semidiagonali, base media del trapezio).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m2-01">2.1</a> e <a href="#lesson/m2-02">2.2</a> si usano i criteri di congruenza dei triangoli, gli angoli formati da parallele tagliate da trasversali e il teorema di Pitagora.</p>
`,
    theory: String.raw`
<h3>1. Somma degli angoli e gerarchia di inclusione</h3>
<p>Ogni quadrilatero convesso può essere diviso da una diagonale in $2$ triangoli, quindi la somma dei suoi angoli interni vale sempre $2 \times 180^\circ = 360^\circ$. Il modo più sicuro per studiare i quadrilateri speciali è visualizzarli come <strong>sottoinsiemi annidati</strong> (albero di inclusione):</p>
<ul>
  <li><strong>Trapezio:</strong> quadrilatero con <em>almeno una coppia</em> di lati opposti paralleli (le <em>basi</em>). (In alcuni testi scolastici si dice «una sola coppia», ma la definizione moderna «almeno una» include i parallelogrammi come caso particolare; nei quesiti TOLC-I è sempre bene controllare la formulazione.)</li>
  <li><strong>Parallelogramma:</strong> quadrilatero con <em>entrambe</em> le coppie di lati opposti paralleli.</li>
  <li><strong>Rettangolo:</strong> parallelogramma con tutti e quattro gli angoli retti (equiangolo).</li>
  <li><strong>Rombo:</strong> parallelogramma con tutti e quattro i lati congruenti (equilatero).</li>
  <li><strong>Quadrato:</strong> quadrilatero che è <em>contemporaneamente</em> rettangolo e rombo (cioè sia equiangolo sia equilatero: l'unico quadrilatero <strong>regolare</strong>).</li>
</ul>

<h3>2. Trapezi notevoli</h3>
<p>In ogni trapezio gli angoli adiacenti a uno stesso lato obliquo sono <em>coniugati interni</em> tra le basi parallele, quindi <strong>supplementari</strong> ($\alpha + \delta = 180^\circ$ e $\beta + \gamma = 180^\circ$). La <strong>base media</strong> (segmento che unisce i punti medi dei due lati obliqui) è parallela alle basi e ha lunghezza uguale alla loro semisomma $\frac{B + b}{2}$. Distinguiamo:</p>
<ul>
  <li><strong>Trapezio isoscele:</strong> ha i lati obliqui congruenti (e di conseguenza angoli alle basi congruenti, diagonali congruenti e proiezioni dei lati obliqui sulla base maggiore entrambe pari a $\frac{B - b}{2}$).</li>
  <li><strong>Trapezio rettangolo:</strong> ha un lato obliquo perpendicolare alle basi (quindi due angoli retti consecutivi; quel lato coincide con l'altezza $h$ e l'unica proiezione del lato obliquo vale $B - b$).</li>
</ul>

<h3>3. Parallelogramma e criteri di riconoscimento</h3>
<p>In un parallelogramma: i lati opposti sono congruenti, gli angoli opposti sono congruenti, gli angoli consecutivi sono supplementari e <strong>le diagonali si tagliano scambievolmente a metà</strong> (si bisecano). Ognuna di queste proprietà è anche <em>sufficiente</em>: basta verificare anche una sola delle seguenti condizioni affinché un quadrilatero sia certamente un parallelogramma (attenzione alla variante: una sola coppia di lati opposti <em>sia paralleli sia congruenti</em>!).</p>

<h3>4. Rettangolo, rombo e quadrato: il ruolo decisivo delle diagonali</h3>
<p>Nei quesiti TOLC-I le <strong>diagonali</strong> forniscono quasi sempre la chiave risolutiva:</p>
<ul>
  <li><strong>Rettangolo:</strong> è il parallelogramma le cui diagonali sono <strong>congruenti</strong> ($d_1 = d_2$). Non sono in generale perpendicolari!</li>
  <li><strong>Rombo:</strong> è il parallelogramma le cui diagonali sono <strong>perpendicolari</strong> ($d_1 \perp d_2$, e coincidono con le bisettrici degli angoli interni). Non sono in generale congruenti! Le due diagonali dividono il rombo in $4$ triangoli rettangoli congruenti di cateti $\frac{d_1}{2}, \frac{d_2}{2}$ e ipotenusa $l$.</li>
  <li><strong>Quadrato:</strong> eredita <em>entrambe</em> le proprietà: diagonali che si bisecano, sono <strong>congruenti</strong> e sono <strong>perpendicolari</strong> (inclinazione $45^\circ$ sui lati).</li>
</ul>
<p><em>Nota sul deltoide (aquilone):</em> un quadrilatero convesso con due coppie di lati <em>consecutivi</em> congruenti ha anch'esso diagonali perpendicolari (e una biseca l'altra), pur <strong>non</strong> essendo un rombo! Per questo «avere diagonali perpendicolari» da sola <em>non basta</em> a definire un rombo.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Trapezio e base media</div>
  <p>Un <strong>trapezio</strong> è un quadrilatero avente almeno una coppia di lati opposti paralleli, detti <em>base maggiore</em> ($B$) e <em>base minore</em> ($b$). La distanza tra le rette delle basi è l'<strong>altezza</strong> ($h$). Il segmento congiungente i punti medi dei due lati obliqui si chiama <strong>base media</strong> (o mediana del trapezio).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Parallelogramma, rettangolo, rombo, quadrato</div>
  <ul>
    <li><strong>Parallelogramma:</strong> quadrilatero con entrambe le coppie di lati opposti paralleli.</li>
    <li><strong>Rettangolo:</strong> quadrilatero con quattro angoli retti (equivalente: parallelogramma con un angolo retto).</li>
    <li><strong>Rombo:</strong> quadrilatero con quattro lati congruenti (equivalente: parallelogramma con due lati consecutivi congruenti).</li>
    <li><strong>Quadrato:</strong> quadrilatero con quattro lati congruenti e quattro angoli retti ($\text{Quadrato} = \text{Rettangolo} \cap \text{Rombo}$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Criteri sufficienti per un parallelogramma</div>
  <p>Un quadrilatero convesso $ABCD$ è un parallelogramma se e solo se soddisfa <em>una qualsiasi</em> delle seguenti condizioni:</p>
  <ol>
    <li>Entrambe le coppie di lati opposti sono parallele.</li>
    <li>Entrambe le coppie di lati opposti sono congruenti.</li>
    <li><strong>Una coppia</strong> di lati opposti è contemporaneamente <strong>parallela e congruente</strong>.</li>
    <li>Entrambe le coppie di angoli opposti sono congruenti.</li>
    <li>Le diagonali si tagliano scambievolmente a metà (hanno lo stesso punto medio).</li>
  </ol>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Relazioni metriche nei trapezi notevoli</div>
  <p><strong>Base media di qualsiasi trapezio:</strong> $m = \dfrac{B + b}{2}$.</p>
  <p><strong>Trapezio isoscele</strong> (lato obliquo $l$, altezza $h$, proiezione $p = \dfrac{B - b}{2}$):</p>
  $$l = \sqrt{h^2 + \left(\frac{B - b}{2}\right)^2}, \qquad d = \sqrt{h^2 + \left(\frac{B + b}{2}\right)^2}$$
  <p><strong>Trapezio rettangolo</strong> (lato obliquo $l$, altezza $h$, proiezione $p = B - b$):</p>
  $$l = \sqrt{h^2 + (B - b)^2}, \qquad d_{\min} = \sqrt{h^2 + b^2}, \qquad d_{\max} = \sqrt{h^2 + B^2}$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Relazioni metriche in rettangolo, rombo e quadrato</div>
  <ul>
    <li><strong>Rettangolo</strong> (lati $a, b$): $2p = 2(a + b)$, $d = \sqrt{a^2 + b^2}$.</li>
    <li><strong>Rombo</strong> (lato $l$, diagonali $d_1, d_2$): $2p = 4l$, e dal triangolo rettangolo delle semidiagonali:
    $$l = \sqrt{\left(\frac{d_1}{2}\right)^2 + \left(\frac{d_2}{2}\right)^2} = \frac{\sqrt{d_1^2 + d_2^2}}{2}$$</li>
    <li><strong>Quadrato</strong> (lato $l$): $2p = 4l$, $d = l\sqrt{2}$, $l = \dfrac{d\sqrt{2}}{2}$.</li>
    <li><strong>Relazione del parallelogramma (utile al TOLC-I):</strong> la somma dei quadrati delle diagonali uguaglia la somma dei quadrati dei quattro lati: $d_1^2 + d_2^2 = 2(a^2 + b^2)$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Proprietà</th>
        <th>Parallelogramma</th>
        <th>Rettangolo</th>
        <th>Rombo</th>
        <th>Quadrato</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Lati opposti paralleli e congruenti</td>
        <td>Sì</td>
        <td>Sì</td>
        <td>Sì</td>
        <td>Sì</td>
      </tr>
      <tr>
        <td>Tutti e 4 i lati congruenti</td>
        <td>No (in gen.)</td>
        <td>No (in gen.)</td>
        <td><strong>Sì</strong></td>
        <td><strong>Sì</strong></td>
      </tr>
      <tr>
        <td>Tutti e 4 gli angoli retti ($90^\circ$)</td>
        <td>No (in gen.)</td>
        <td><strong>Sì</strong></td>
        <td>No (in gen.)</td>
        <td><strong>Sì</strong></td>
      </tr>
      <tr>
        <td>Diagonali si tagliano a metà</td>
        <td><strong>Sì</strong></td>
        <td>Sì</td>
        <td>Sì</td>
        <td>Sì</td>
      </tr>
      <tr>
        <td>Diagonali congruenti</td>
        <td>No (in gen.)</td>
        <td><strong>Sì</strong></td>
        <td>No (in gen.)</td>
        <td><strong>Sì</strong></td>
      </tr>
      <tr>
        <td>Diagonali perpendicolari</td>
        <td>No (in gen.)</td>
        <td>No (in gen.)</td>
        <td><strong>Sì</strong></td>
        <td><strong>Sì</strong></td>
      </tr>
      <tr>
        <td>Diagonali = bisettrici degli angoli</td>
        <td>No (in gen.)</td>
        <td>No (in gen.)</td>
        <td><strong>Sì</strong></td>
        <td><strong>Sì</strong></td>
      </tr>
      <tr>
        <td>Assi di simmetria</td>
        <td>$0$ (solo centro)</td>
        <td>$2$</td>
        <td>$2$</td>
        <td>$4$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Le diagonali di un rombo sono perpendicolari e bisettrici degli angoli</div>
  <p>Sia $ABCD$ un rombo ($\overline{AB} = \overline{BC} = \overline{CD} = \overline{DA}$) e sia $O$ il punto di intersezione delle sue diagonali $AC$ e $BD$.</p>
  <ol>
    <li>Poiché il rombo è un parallelogramma, le diagonali si bisecano: in particolare $O$ è il punto medio di $BD$ ($\overline{BO} = \overline{OD}$).</li>
    <li>Il triangolo $ABD$ è <strong>isoscele</strong> su base $BD$ (poiché $\overline{AB} = \overline{AD}$).</li>
    <li>Il segmento $AO$ è dunque la <em>mediana</em> relativa alla base $BD$ del triangolo isoscele $ABD$.</li>
    <li>Per le proprietà del triangolo isoscele (dimostrate nella lezione 2.1), $AO$ coincide con l'<strong>altezza</strong> ($AO \perp BD$, quindi $AC \perp BD$) e con la <strong>bisettrice</strong> dell'angolo $\widehat{BAD}$. Ripetendo sui vertici $B, C, D$, entrambe le diagonali sono bisettrici di tutti gli angoli interni. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula della base media di un trapezio ($m = \frac{B + b}{2}$)</div>
  <p>Sia $ABCD$ un trapezio di basi $AB = B$ e $CD = b$ ($AB \parallel CD$), e siano $M$ e $N$ i punti medi dei lati obliqui $AD$ e $BC$.</p>
  <ol>
    <li>Tracciamo la retta $DN$ fino a incontrare il prolungamento della base maggiore $AB$ nel punto $E$.</li>
    <li>Confrontiamo i triangoli $DCN$ e $EBN$: hanno $\overline{CN} = \overline{NB}$ ($N$ punto medio), $\widehat{DNC} = \widehat{ENB}$ (opposti al vertice) e $\widehat{NCD} = \widehat{NBE}$ (alterni interni tra $CD \parallel AE$). Per il criterio <strong>ALA</strong> sono congruenti!</li>
    <li>Ne seguono due fatti: $\overline{DN} = \overline{NE}$ (cioè $N$ è punto medio di $DE$) e $\overline{BE} = \overline{CD} = b$ (così $\overline{AE} = B + b$).</li>
    <li>Nel triangolo grande $ADE$, i punti $M$ e $N$ sono i <em>punti medi</em> dei lati $AD$ e $DE$. Per il teorema della base media di un triangolo (lezione 2.3): $MN \parallel AE$ (quindi parallelo alle basi) e $\overline{MN} = \dfrac{\overline{AE}}{2} = \dfrac{B + b}{2}$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Calcolo del perimetro e dell'altezza di un rombo note le diagonali</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Le diagonali di un rombo misurano $d_1 = 24\text{ cm}$ e $d_2 = 10\text{ cm}$. Determina il lato, il perimetro, l'area e l'altezza del rombo (distanza tra due lati opposti paralleli).</p>
    <ol class="step-list">
      <li><strong>Semidiagonali:</strong> $\frac{d_1}{2} = 12\text{ cm}$ e $\frac{d_2}{2} = 5\text{ cm}$.</li>
      <li><strong>Lato (Pitagora nel triangolo rettangolo):</strong> riconosciamo subito la terna $(5, 12, 13)$, quindi $l = \sqrt{12^2 + 5^2} = 13\text{ cm}$.</li>
      <li><strong>Perimetro e area:</strong> $2p = 4 \cdot 13 = 52\text{ cm}$; $\mathcal{A} = \dfrac{d_1 \cdot d_2}{2} = \dfrac{24 \times 10}{2} = 120\text{ cm}^2$.</li>
      <li><strong>Altezza $h$ del rombo:</strong> poiché il rombo è anche un parallelogramma ($\mathcal{A} = l \cdot h$), ricaviamo:
      $$h = \frac{\mathcal{A}}{l} = \frac{120}{13}\text{ cm} \approx 9{,}23\text{ cm}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Trapezio isoscele con lati obliqui e diagonale</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un trapezio isoscele la base maggiore misura $B = 26\text{ cm}$, la base minore $b = 10\text{ cm}$ e ciascun lato obliquo $l = 17\text{ cm}$. Determina l'altezza $h$ e la lunghezza della diagonale $d$.</p>
    <ol class="step-list">
      <li><strong>Proiezione del lato obliquo sulla base maggiore:</strong> per simmetria le due proiezioni laterali sono uguali e valgono:
      $$p = \frac{B - b}{2} = \frac{26 - 10}{2} = 8\text{ cm}.$$</li>
      <li><strong>Altezza (terna pitagorica $(8, 15, 17)$):</strong> $h = \sqrt{17^2 - 8^2} = \sqrt{289 - 64} = \sqrt{225} = 15\text{ cm}$.</li>
      <li><strong>Lunghezza della proiezione della diagonale:</strong> la base del triangolo rettangolo avente la diagonale come ipotenusa è $B - p = 26 - 8 = 18\text{ cm}$ (che coincide con $\frac{B + b}{2} = 18\text{ cm}$!).</li>
      <li><strong>Diagonale:</strong> $d = \sqrt{18^2 + 15^2} = \sqrt{324 + 225} = \sqrt{549} = 3\sqrt{61}\text{ cm} \approx 23{,}43\text{ cm}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Quadrilatero di Varignon (punti medi di un quadrilatero qualsiasi)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un quadrilatero convesso <em>qualsiasi</em> $ABCD$ le diagonali misurano $\overline{AC} = 14\text{ cm}$ e $\overline{BD} = 20\text{ cm}$ e sono <strong>perpendicolari</strong> tra loro. Che tipo di quadrilatero si ottiene congiungendo nell'ordine i punti medi $M, N, P, Q$ dei quattro lati, e qual è il suo perimetro?</p>
    <ol class="step-list">
      <li><strong>Applicazione della base media nei triangoli formati dalle diagonali:</strong>
        <ul>
          <li>In $\triangle ABC$, $MN$ è base media $\implies MN \parallel AC$ e $\overline{MN} = \frac{1}{2}\overline{AC} = 7\text{ cm}$.</li>
          <li>In $\triangle ADC$, $QP$ è base media $\implies QP \parallel AC$ e $\overline{QP} = \frac{1}{2}\overline{AC} = 7\text{ cm}$.</li>
          <li>Analogamente $NP \parallel MQ \parallel BD$ e $\overline{NP} = \overline{MQ} = \frac{1}{2}\overline{BD} = 10\text{ cm}$.</li>
        </ul>
      </li>
      <li><strong>Tipo di quadrilatero:</strong> per la transitività del parallelismo, $MNPQ$ è sempre un <strong>parallelogramma</strong> (teorema di Varignon). Poiché in questo caso $AC \perp BD$, anche i lati consecutivi $MN$ e $NP$ sono perpendicolari, dunque $MNPQ$ è un <strong>rettangolo</strong>!</li>
      <li><strong>Perimetro:</strong> $2p(MNPQ) = 2(7 + 10) = 34\text{ cm}$ (esattamente uguale alla somma $\overline{AC} + \overline{BD} = 14 + 20$!).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Diagramma di inclusione dei quadrilateri notevoli">
    <!-- Outer box: Quadrilateri -->
    <rect x="16" y="14" width="668" height="196" rx="12" fill="#161b22" stroke="#444c56" stroke-width="1.8"></rect>
    <text x="34" y="37" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">Quadrilateri convessi (somma angoli = 360°)</text>
    <!-- Deltoide (on right, outside trapezoids/parallelograms) -->
    <rect x="524" y="54" width="142" height="138" rx="10" fill="#f78166" fill-opacity="0.09" stroke="#f78166" stroke-width="1.8" stroke-dasharray="5,4"></rect>
    <text x="595" y="76" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">Deltoide</text>
    <text x="595" y="96" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">2 coppie lati</text>
    <text x="595" y="111" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">consecutivi =</text>
    <text x="595" y="131" font-family="system-ui, sans-serif" font-size="11" fill="#f78166" text-anchor="middle">(diagonali ⊥,</text>
    <text x="595" y="146" font-family="system-ui, sans-serif" font-size="11" fill="#f78166" text-anchor="middle">ma NON è un rombo!)</text>
    <!-- Small kite icon -->
    <polygon points="595,154 612,167 595,186 578,167" fill="#f78166" fill-opacity="0.2" stroke="#f78166" stroke-width="1.4"></polygon>

    <!-- Trapezi -->
    <rect x="34" y="50" width="472" height="146" rx="10" fill="#39c5cf" fill-opacity="0.06" stroke="#39c5cf" stroke-width="1.8"></rect>
    <text x="50" y="72" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf">Trapezi (almeno 1 coppia di lati paralleli)</text>
    <text x="50" y="94" font-family="system-ui, sans-serif" font-size="10.8" fill="#9aa4b2">· Isoscele</text>
    <text x="50" y="110" font-family="system-ui, sans-serif" font-size="10.8" fill="#9aa4b2">· Rettangolo</text>

    <!-- Parallelogrammi -->
    <rect x="130" y="80" width="360" height="106" rx="10" fill="#58a6ff" fill-opacity="0.08" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="310" y="100" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Parallelogrammi (diagonali si bisecano)</text>

    <!-- Rettangoli (overlapping ellipse/rect left) -->
    <rect x="148" y="110" width="194" height="64" rx="10" fill="#3fb950" fill-opacity="0.11" stroke="#3fb950" stroke-width="1.9"></rect>
    <text x="160" y="131" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">Rettangoli</text>
    <text x="160" y="148" font-family="system-ui, sans-serif" font-size="10.4" fill="#9aa4b2">4 angoli = 90°</text>
    <text x="160" y="162" font-family="system-ui, sans-serif" font-size="10.4" fill="#9aa4b2">diagonali =</text>

    <!-- Rombi (overlapping right) -->
    <rect x="274" y="110" width="198" height="64" rx="10" fill="#d2a8ff" fill-opacity="0.11" stroke="#d2a8ff" stroke-width="1.9"></rect>
    <text x="460" y="131" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="end">Rombi</text>
    <text x="460" y="148" font-family="system-ui, sans-serif" font-size="10.4" fill="#9aa4b2" text-anchor="end">4 lati =</text>
    <text x="460" y="162" font-family="system-ui, sans-serif" font-size="10.4" fill="#9aa4b2" text-anchor="end">diagonali ⊥</text>

    <!-- Intersection = Quadrati -->
    <rect x="274" y="110" width="68" height="64" rx="8" fill="#e3b341" fill-opacity="0.22" stroke="#e3b341" stroke-width="2"></rect>
    <text x="308" y="138" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">Quadrati</text>
    <text x="308" y="154" font-family="system-ui, sans-serif" font-size="9.5" fill="#e6edf3" text-anchor="middle">d₁ = d₂, d₁ ⊥ d₂</text>
  </svg>
  <div class="visual-caption">Figura 1 — Diagramma insiemistico di inclusione dei quadrilateri: l'intersezione tra rettangoli e rombi è esattamente l'insieme dei <strong>quadrati</strong>.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dire «un quadrilatero con una coppia di lati paralleli e un'altra coppia congruenti è un parallelogramma»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$AB \parallel CD$ e $AD \cong BC$, dunque $ABCD$ è un parallelogramma».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un <strong>trapezio isoscele</strong> non parallelogramma ha esattamente questa proprietà ($AB \parallel CD$ e $AD \cong BC$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la coppia parallela e la coppia congruente devono essere la <strong>stessa coppia</strong> di lati opposti ($AB \parallel CD$ <em>e</em> $AB \cong CD$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dire «un quadrilatero con diagonali perpendicolari è un rombo»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> basti che $d_1 \perp d_2$ per concludere che la figura è un rombo.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> esistono infiniti quadrilateri (come il <em>deltoide</em> o quadrilateri scaleni con diagonali incrociate a $90^\circ$) che non hanno lati tutti congruenti.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per ottenere un rombo servono <strong>due</strong> condizioni sulle diagonali: $d_1 \perp d_2$ <em>e</em> che si taglino scambievolmente a metà!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare le proprietà delle diagonali di rettangolo e rombo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Nel rettangolo le diagonali sono perpendicolari» oppure «nel rombo le diagonali sono uguali».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ciascuna di queste affermazioni diventa vera <em>solo</em> nel caso particolare del quadrato.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda la regola mnemonica: <strong>Rettangolo</strong> = diagonali <em>uguali</em> (come i suoi angoli); <strong>Rombo</strong> = diagonali <em>perpendicolari</em> e bisettrici.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Calcolare il lato del rombo con $d_1$ e $d_2$ intere invece delle semidiagonali</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $l = \sqrt{d_1^2 + d_2^2}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ciascuno dei 4 triangoli rettangoli interni ha per cateti le <em>metà</em> delle diagonali ($\frac{d_1}{2}$ e $\frac{d_2}{2}$), non le diagonali intere.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dimezza prima entrambe le diagonali e poi applica Pitagora: $l = \sqrt{\left(\frac{d_1}{2}\right)^2 + \left(\frac{d_2}{2}\right)^2}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>La somma degli angoli interni di ogni quadrilatero convesso è $360^\circ$.</li>
    <li><strong>Gerarchia:</strong> $\text{Quadrati} = \text{Rettangoli} \cap \text{Rombi} \subset \text{Parallelogrammi} \subset \text{Trapezi}$ (con definizione «almeno una coppia parallela»).</li>
    <li><strong>Trapezio:</strong> angoli adiacenti ai lati obliqui supplementari; base media $m = \frac{B+b}{2}$. Nel trapezio isoscele $p = \frac{B-b}{2}$ e diagonali congruenti.</li>
    <li><strong>Parallelogramma:</strong> si riconosce se una coppia di lati opposti è <em>sia parallela sia congruente</em>, oppure se le diagonali si bisecano.</li>
    <li><strong>Rettangolo:</strong> parallelogramma con diagonali <em>congruenti</em>. <strong>Rombo:</strong> parallelogramma con diagonali <em>perpendicolari</em> (e bisettrici). <strong>Quadrato:</strong> entrambe le proprietà.</li>
    <li>Attenzione ai controesempi classici del TOLC-I: il <strong>deltoide</strong> ha diagonali $\perp$ ma non è un rombo; il <strong>trapezio isoscele</strong> ha $AB \parallel CD$ e $AD = BC$ ma non è un parallelogramma.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>In un parallelogramma un angolo acuto misura $58^\circ$. Determina le ampiezze degli altri tre angoli interni. Quali angoli avrebbe invece un trapezio isoscele con angolo acuto alla base di $58^\circ$?</p>`,
      answer: String.raw`Parallelogramma: $58^\circ, 122^\circ, 58^\circ, 122^\circ$; trapezio isoscele: $58^\circ, 58^\circ, 122^\circ, 122^\circ$ (cambia solo l'ordine lungo il perimetro!).`,
      solution: String.raw`
<ol>
  <li><strong>Parallelogramma:</strong> gli angoli opposti sono congruenti ($58^\circ$ e $58^\circ$) e gli angoli consecutivi sono supplementari ($180^\circ - 58^\circ = 122^\circ$). Quindi in ordine ciclico: $58^\circ, 122^\circ, 58^\circ, 122^\circ$.</li>
  <li><strong>Trapezio isoscele:</strong> gli angoli adiacenti alla base maggiore sono entrambi $58^\circ$ e quelli adiacenti alla base minore sono entrambi supplementari a $58^\circ$ ($122^\circ$). In ordine ciclico: $58^\circ, 58^\circ, 122^\circ, 122^\circ$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Il perimetro di un rombo è $68\text{ cm}$ e una sua diagonale misura $16\text{ cm}$. Calcola l'altra diagonale e l'area del rombo.</p>`,
      answer: String.raw`Altra diagonale $= 30\text{ cm}$; area $= 240\text{ cm}^2$.`,
      solution: String.raw`
<ol>
  <li>Lato del rombo: $l = \dfrac{68}{4} = 17\text{ cm}$.</li>
  <li>Semidiagonale nota: $\dfrac{d_1}{2} = \dfrac{16}{2} = 8\text{ cm}$.</li>
  <li>Altra semidiagonale (terna pitagorica $(8, 15, 17)$): $\dfrac{d_2}{2} = \sqrt{17^2 - 8^2} = 15\text{ cm} \implies d_2 = 30\text{ cm}$.</li>
  <li>Area: $\mathcal{A} = \dfrac{d_1 \cdot d_2}{2} = \dfrac{16 \times 30}{2} = 240\text{ cm}^2$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un trapezio isoscele la base minore è $12\text{ cm}$, l'altezza è $8\text{ cm}$ e la diagonale misura $17\text{ cm}$. Calcola la base maggiore, la base media e il lato obliquo.</p>`,
      answer: String.raw`$B = 18\text{ cm}$, base media $m = 15\text{ cm}$, lato obliquo $l = \sqrt{73}\text{ cm} \approx 8{,}54\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Nel trapezio isoscele, la proiezione della diagonale sulla base maggiore vale $\dfrac{B + b}{2}$ (che coincide con la base media $m$!).</li>
  <li>Applichiamo Pitagora al triangolo rettangolo formato da altezza ($8$), proiezione della diagonale ($m$) e diagonale ($17$):
  $$m = \sqrt{17^2 - 8^2} = \sqrt{289 - 64} = \sqrt{225} = 15\text{ cm}.$$</li>
  <li>Poiché $m = \dfrac{B + b}{2}$: $15 = \dfrac{B + 12}{2} \implies B = 30 - 12 = 18\text{ cm}$.</li>
  <li>Proiezione del lato obliquo: $p = \dfrac{B - b}{2} = \dfrac{18 - 12}{2} = 3\text{ cm}$.</li>
  <li>Lato obliquo: $l = \sqrt{h^2 + p^2} = \sqrt{8^2 + 3^2} = \sqrt{64 + 9} = \sqrt{73}\text{ cm}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un rombo $ABCD$ di lato $10\text{ cm}$, l'angolo ottuso in $B$ misura $120^\circ$. Calcola la lunghezza di entrambe le diagonali $AC$ e $BD$.</p>`,
      answer: String.raw`Diagonale minore $\overline{BD} = 10\text{ cm}$; diagonale maggiore $\overline{AC} = 10\sqrt{3}\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Gli angoli adiacenti sono supplementari, quindi $\hat{A} = \hat{C} = 60^\circ$ e $\hat{B} = \hat{D} = 120^\circ$.</li>
  <li>Il triangolo $ABD$ è isoscele ($\overline{AB} = \overline{AD} = 10$) con angolo al vertice $\hat{A} = 60^\circ$, dunque è un <strong>triangolo equilatero</strong>! Ne segue immediatamente $\overline{BD} = 10\text{ cm}$.</li>
  <li>La semidiagonale maggiore $\overline{AO}$ è l'altezza del triangolo equilatero $ABD$ (oppure usa il triangolo $30^\circ$–$60^\circ$–$90^\circ$ $AOB$ con ipotenusa $10$ e cateto corto $\overline{BO} = 5$):
  $$\overline{AO} = 5\sqrt{3}\text{ cm} \implies \overline{AC} = 2\overline{AO} = 10\sqrt{3}\text{ cm}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti affermazioni su un quadrilatero convesso $Q$ è <strong>sufficiente</strong> a garantire che $Q$ sia un <strong>rombo</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Le diagonali di $Q$ sono perpendicolari tra loro.` },
        { label: "B", text: String.raw`Le diagonali di $Q$ sono congruenti e si tagliano scambievolmente a metà.` },
        { label: "C", text: String.raw`Le diagonali di $Q$ si tagliano scambievolmente a metà e sono perpendicolari.` },
        { label: "D", text: String.raw`Una coppia di lati opposti è parallela e l'altra coppia è congruente.` },
        { label: "E", text: String.raw`Almeno due lati consecutivi sono congruenti e due angoli opposti sono retti.` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Se le diagonali si tagliano scambievolmente a metà, $Q$ è certamente un <strong>parallelogramma</strong>. Se inoltre sono perpendicolari, i quattro triangoli rettangoli formati dalle semidiagonali sono tutti congruenti per il criterio LAL (cateti uguali e angolo retto compreso), quindi tutti e quattro i lati di $Q$ sono congruenti: $Q$ è dunque un <strong>rombo</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A falsa:</strong> controesempio il <em>deltoide</em> (o qualsiasi quadrilatero con diagonali $\perp$ non bisecate).</li>
    <li><strong>B falsa:</strong> caratterizza il <em>rettangolo</em>, non il rombo!</li>
    <li><strong>D falsa:</strong> controesempio il <em>trapezio isoscele</em>.</li>
    <li><strong>E falsa:</strong> può essere un <em>deltoide</em> con due angoli retti opposti e lati diversi a due a due.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti proposizioni è <strong>FALSA</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Ogni quadrato è sia un rettangolo sia un rombo.` },
        { label: "B", text: String.raw`Le diagonali di un parallelogramma non sono necessariamente congruenti.` },
        { label: "C", text: String.raw`Esistono rombi con tutti gli angoli retti.` },
        { label: "D", text: String.raw`Un trapezio rettangolo può avere due lati congruenti.` },
        { label: "E", text: String.raw`In ogni rettangolo le diagonali sono bisettrici degli angoli interni.` }
      ],
      correctOption: "E",
      solution: String.raw`
<p>In un rettangolo di lati $a \neq b$, la diagonale forma con il lato lungo un angolo minore di $45^\circ$ e con il lato corto un angolo maggiore di $45^\circ$ (es. in un rettangolo $1 \times \sqrt{3}$ forma angoli di $30^\circ$ e $60^\circ$!). Pertanto le diagonali di un rettangolo <strong>non</strong> sono bisettrici degli angoli interni, tranne nel caso particolare del quadrato.</p>
<div class="distractor-note">
  <strong>Analisi delle altre opzioni (tutte vere):</strong>
  <ul>
    <li><strong>A vera:</strong> il quadrato è per definizione l'intersezione di rettangoli e rombi.</li>
    <li><strong>B vera:</strong> un parallelogramma generico ha una diagonale maggiore e una minore.</li>
    <li><strong>C vera:</strong> i quadrati sono esattamente i rombi con tutti gli angoli retti.</li>
    <li><strong>D vera:</strong> basta che la base minore sia uguale all'altezza (es. $b = h = 4$, $B = 7$, $l = 5$).</li>
  </ul>
</div>
`
    }
  ]
};
