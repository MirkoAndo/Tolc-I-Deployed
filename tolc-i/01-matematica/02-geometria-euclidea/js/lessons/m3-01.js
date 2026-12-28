window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-01"] = {
  id: "m3-01",
  sections: {
    intro: String.raw`
<p>La <strong>circonferenza</strong> e il <strong>cerchio</strong> rappresentano il culmine della geometria piana euclidea e sono una delle fonti più ricche di quesiti nel <strong>TOLC-I</strong>: angoli al centro e alla circonferenza, triangoli inscritti in una semicirconferenza, segmenti di tangenza, teoremi di corde e secanti, lunghezze d'arco e aree di settori o corone circolari compaiono con grande regolarità.</p>
<p>Questa lezione raccoglie in modo organico e rigoroso tutte le proprietà geometriche e metriche della circonferenza e del cerchio, creando il ponte diretto verso i poligoni inscritti/circoscritti (3.2) e i solidi di rotazione (cilindro, cono e sfera nel Modulo 5).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere con precisione circonferenza, cerchio, corda, diametro, arco, settore circolare, segmento circolare e corona circolare.</li>
  <li>Classificare le posizioni reciproche tra una retta e una circonferenza e tra due circonferenze mediante il confronto tra distanza e raggi.</li>
  <li>Applicare il <strong>teorema dell'angolo al centro e alla circonferenza</strong> e il corollario sulla semicirconferenza (teorema di Talete nel cerchio).</li>
  <li>Usare correttamente i teoremi delle <strong>tangenti</strong>, delle <strong>corde</strong>, delle <strong>secanti</strong> e della <strong>secante–tangente</strong>.</li>
  <li>Calcolare lunghezza della circonferenza, lunghezza di un arco, area del cerchio, area del settore circolare e area della corona circolare.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m1-04">1.4</a>, <a href="#lesson/m2-01">2.1</a>, <a href="#lesson/m2-02">2.2</a> e <a href="#lesson/m2-03">2.3</a> si richiamano luoghi geometrici, angolo esterno di un triangolo, teorema di Pitagora e similitudine (criterio AA).</p>
`,
    theory: String.raw`
<h3>1. Elementi della circonferenza e del cerchio</h3>
<p>Fissati nel piano un punto $O$ (centro) e una lunghezza $r \gt 0$ (raggio), la <strong>circonferenza</strong> è la linea curva chiusa formata dai punti a distanza <em>esattamente</em> $r$ da $O$; il <strong>cerchio</strong> è la regione piana racchiusa dalla circonferenza (bordo incluso). Qualsiasi segmento che unisce due punti della circonferenza è una <strong>corda</strong>; una corda passante per il centro $O$ è un <strong>diametro</strong> ($d = 2r$) ed è la corda di lunghezza <em>massima</em>.</p>
<p>Vale una proprietà geometrica utilissima: <strong>la perpendicolare condotta dal centro $O$ a una corda $AB$ la divide esattamente a metà</strong> (cioè coincide con l'asse della corda), e forma due triangoli rettangoli congruenti di cateti $d(O, AB)$ e $\frac{\overline{AB}}{2}$, e ipotenusa $r$.</p>

<h3>2. Posizioni reciproche: retta–circonferenza e due circonferenze</h3>
<p>Data una circonferenza di centro $O$ e raggio $r$ e una retta $t$ con distanza $d = d(O, t)$:</p>
<ul>
  <li>$d \gt r \implies$ <strong>esterna</strong> ($0$ punti comuni);</li>
  <li>$d = r \implies$ <strong>tangente</strong> ($1$ punto comune $T$, e il raggio $OT$ è sempre <strong>perpendicolare</strong> alla tangente $t$!);</li>
  <li>$d \lt r \implies$ <strong>secante</strong> ($2$ punti comuni).</li>
</ul>
<p>Per due circonferenze di raggi $R \ge r$ e distanza tra i centri $d = \overline{O_1O_2}$, occorre confrontare $d$ sia con la <em>somma</em> $R + r$ sia con la <em>differenza</em> $R - r$ (si veda la tabella riepilogativa nella Sezione 4).</p>

<h3>3. Angoli al centro e angoli alla circonferenza</h3>
<p>Un <strong>angolo al centro</strong> ha il vertice in $O$; un <strong>angolo alla circonferenza</strong> ha il vertice su un punto $P$ della circonferenza e i lati entrambi secanti (o uno secante e uno tangente). Se due angoli insistono sullo <em>stesso arco</em> (o su archi congruenti), vale il celebre teorema: <strong>ogni angolo al centro è il doppio del corrispondente angolo alla circonferenza</strong> ($\beta = 2\alpha$).</p>
<p>Ne discendono immediatamente due corollari ad altissima frequenza nel TOLC-I:</p>
<ul>
  <li>Tutti gli angoli alla circonferenza che insistono sullo stesso arco sono <strong>congruenti</strong> tra loro.</li>
  <li>Ogni angolo alla circonferenza che insiste su una <strong>semicirconferenza</strong> (cioè che sottende un diametro) è sempre un <strong>angolo retto ($90^\circ$)</strong>.</li>
</ul>

<h3>4. Teoremi delle tangenti, corde, secanti e secante–tangente</h3>
<p>Da un punto $P$ esterno a una circonferenza si possono tracciare esattamente due rette tangenti, con punti di contatto $A$ e $B$. Per congruenza di triangoli rettangoli, i due segmenti di tangenza sono congruenti ($\overline{PA} = \overline{PB}$) e la retta $PO$ è bisettrice sia dell'angolo $\widehat{APB}$ sia di $\widehat{AOB}$.</p>
<p>Inoltre, quando due rette passanti per un punto $P$ tagliano una circonferenza, il prodotto delle distanze da $P$ ai due punti di intersezione rimane <strong>costante</strong> (concetto di <em>potenza di un punto</em> rispetto alla circonferenza), generando i tre teoremi classici: corde, secanti e secante–tangente.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Parti della circonferenza e del cerchio</div>
  <ul>
    <li><strong>Arco:</strong> ciascuna delle due parti in cui una circonferenza è divisa da due suoi punti distinti.</li>
    <li><strong>Settore circolare:</strong> parte di cerchio delimitata da due raggi e dall'arco compreso (una «fetta di torta»).</li>
    <li><strong>Segmento circolare a una base:</strong> parte di cerchio delimitata da una corda e da uno dei due archi che essa sottende.</li>
    <li><strong>Corona circolare:</strong> parte di piano compresa tra due circonferenze <em>concentriche</em> (stesso centro $O$) di raggi $R \gt r$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Angolo al centro e angolo alla circonferenza</div>
  <ul>
    <li><strong>Angolo al centro:</strong> angolo avente il vertice nel centro $O$ della circonferenza.</li>
    <li><strong>Angolo alla circonferenza:</strong> angolo convesso avente il vertice sulla circonferenza e i lati entrambi secanti, oppure uno secante e l'altro tangente.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Numero $\pi$ (pi greco)</div>
  <p>Il numero irrazionale (e trascendente) $\pi$ è il rapporto costante tra la lunghezza $C$ di una qualsiasi circonferenza e il suo diametro $d = 2r$: $\pi = \dfrac{C}{2r} \approx 3{,}14159\dots$. Nel TOLC-I i risultati vanno lasciati in forma esatta con $\pi$, salvo richiesta esplicita di approssimazione.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Lunghezze e aree circolari (angolo $\alpha^\circ$ in gradi, $\theta$ in radianti)</div>
  $$\text{Circonferenza: } C = 2\pi r = \pi d \qquad\qquad \text{Area cerchio: } \mathcal{A} = \pi r^2$$
  $$\text{Arco: } l = 2\pi r \cdot \frac{\alpha^\circ}{360^\circ} = \theta r \qquad\qquad \text{Settore: } \mathcal{A}_{\text{sett}} = \pi r^2 \cdot \frac{\alpha^\circ}{360^\circ} = \frac{1}{2}\theta r^2 = \frac{l \cdot r}{2}$$
  $$\text{Corona circolare } (R \gt r): \quad \mathcal{A}_{\text{corona}} = \pi(R^2 - r^2)$$
  <p><em>Relazione rapida corda–raggio–distanza:</em> se una corda di lunghezza $c$ dista $d$ dal centro $O$:</p>
  $$r^2 = d^2 + \left(\frac{c}{2}\right)^2 \quad\Longleftrightarrow\quad c = 2\sqrt{r^2 - d^2}$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Teoremi delle tangenti, corde, secanti e secante–tangente</div>
  <ul>
    <li><strong>Tangenti da punto esterno $P$ ($A, B$ punti di tangenza):</strong> $\overline{PA} = \overline{PB}$, $OA \perp PA$, $OB \perp PB$, e $\widehat{APB} + \widehat{AOB} = 180^\circ$.</li>
    <li><strong>Teorema delle corde</strong> (corde $AB$ e $CD$ incidenti nel punto <em>interno</em> $P$):
    $$\overline{PA} \cdot \overline{PB} = \overline{PC} \cdot \overline{PD}$$</li>
    <li><strong>Teorema delle secanti</strong> (secanti $PAB$ e $PCD$ da punto <em>esterno</em> $P$, con $A$ più vicino di $B$ e $C$ più vicino di $D$):
    $$\overline{PA} \cdot \overline{PB} = \overline{PC} \cdot \overline{PD}$$</li>
    <li><strong>Teorema secante–tangente</strong> ($PT$ tangente e $PAB$ secante da punto esterno $P$):
    $$\overline{PT}^2 = \overline{PA} \cdot \overline{PB}$$</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Posizione tra due circonferenze ($R \ge r$, $d = \overline{O_1O_2}$)</th>
        <th>Condizione metrica</th>
        <th>N° punti comuni</th>
        <th>N° tangenti comuni</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Esterne</td>
        <td>$d \gt R + r$</td>
        <td>$0$</td>
        <td>$4$</td>
      </tr>
      <tr>
        <td>Tangenti esternamente</td>
        <td>$d = R + r$</td>
        <td>$1$</td>
        <td>$3$</td>
      </tr>
      <tr>
        <td>Secanti</td>
        <td>$R - r \lt d \lt R + r$</td>
        <td>$2$</td>
        <td>$2$</td>
      </tr>
      <tr>
        <td>Tangenti internamente ($R \gt r$)</td>
        <td>$d = R - r$</td>
        <td>$1$</td>
        <td>$1$</td>
      </tr>
      <tr>
        <td>Interne ($d \gt 0$) / Concentriche ($d = 0$)</td>
        <td>$0 \le d \lt R - r$</td>
        <td>$0$</td>
        <td>$0$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Angolo al centro doppio dell'angolo alla circonferenza (caso principale)</div>
  <p>Consideriamo un angolo alla circonferenza $\alpha = \widehat{APB}$ che insiste sull'arco $AB$, e l'angolo al centro $\beta = \widehat{AOB}$ sullo stesso arco. Esaminiamo il caso in cui il centro $O$ appartiene a uno dei lati, diciamo $PB$ (gli altri due casi seguono subito per somma o differenza di due configurazioni di questo tipo).</p>
  <ol>
    <li>Il triangolo $AOP$ è <strong>isoscele</strong> sul lato $AP$, poiché $\overline{OA} = \overline{OP} = r$ (raggi della stessa circonferenza).</li>
    <li>Pertanto gli angoli alla base sono congruenti: $\widehat{OAP} = \widehat{OPA} = \alpha$.</li>
    <li>L'angolo al centro $\beta = \widehat{AOB}$ è l'<strong>angolo esterno</strong> al triangolo $AOP$ nel vertice $O$.</li>
    <li>Per il teorema dell'angolo esterno: $\beta = \widehat{OAP} + \widehat{OPA} = \alpha + \alpha = 2\alpha$.</li>
    <li>Se $O$ è interno all'angolo $\widehat{APB}$, si traccia il diametro $PD$ ottenendo $\beta = \beta_1 + \beta_2 = 2\alpha_1 + 2\alpha_2 = 2(\alpha_1 + \alpha_2) = 2\alpha$ (e analogo per differenza se $O$ è esterno). $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Teorema delle corde ($\overline{PA}\cdot\overline{PB} = \overline{PC}\cdot\overline{PD}$)</div>
  <p>Siano $AB$ e $CD$ due corde che si intersecano in un punto $P$ interno al cerchio. Congiungiamo $A$ con $D$ e $C$ con $B$.</p>
  <ol>
    <li>Gli angoli $\widehat{APD}$ e $\widehat{CPB}$ sono opposti al vertice, dunque congruenti.</li>
    <li>Gli angoli alla circonferenza $\widehat{DAB}$ e $\widehat{DCB}$ insistono entrambi sullo stesso arco $DB$, quindi per il corollario precedente sono congruenti ($\widehat{PAD} \cong \widehat{PCB}$).</li>
    <li>Per il criterio <strong>AA</strong>, i triangoli $PAD$ e $PCB$ sono <strong>simili</strong>.</li>
    <li>Scrivendo il rapporto tra lati opposti ad angoli congruenti:
    $$\frac{\overline{PA}}{\overline{PC}} = \frac{\overline{PD}}{\overline{PB}} \implies \overline{PA} \cdot \overline{PB} = \overline{PC} \cdot \overline{PD}. \quad \square$$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Distanza di una corda dal centro e corda parallela</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In una circonferenza di raggio $r = 10\text{ cm}$, una corda $AB$ è lunga $16\text{ cm}$. Determina la distanza della corda dal centro $O$. Se una seconda corda $CD$ parallela ad $AB$ dista $8\text{ cm}$ dal centro, quanto è lunga $CD$ e quanto distano le due corde (distinguendo i due casi)?</p>
    <ol class="step-list">
      <li><strong>Metà corda $AB$:</strong> $\frac{\overline{AB}}{2} = 8\text{ cm}$. Nel triangolo rettangolo formato da raggio ($10$), semicorda ($8$) e distanza $d_1$:
      $$d_1 = \sqrt{10^2 - 8^2} = \sqrt{100 - 64} = \sqrt{36} = 6\text{ cm}.$$</li>
      <li><strong>Lunghezza di $CD$:</strong> $d_2 = 8\text{ cm}$, quindi la semicorda è $\sqrt{10^2 - 8^2} = 6\text{ cm}$ e $\overline{CD} = 2 \times 6 = 12\text{ cm}$.</li>
      <li><strong>Distanza tra le due corde parallele:</strong>
        <ul>
          <li>se $AB$ e $CD$ sono dalla <em>stessa parte</em> rispetto al centro $O$: $d = |8 - 6| = 2\text{ cm}$;</li>
          <li>se sono da <em>parti opposte</em> rispetto ad $O$: $d = 8 + 6 = 14\text{ cm}$.</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Teorema secante–tangente e segmento di tangenza</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Da un punto $P$ esterno a una circonferenza si tracciano una tangente $PT$ e una secante che incontra la circonferenza nei punti $A$ e $B$ (con $A$ tra $P$ e $B$). Sapendo che $\overline{PA} = 4\text{ cm}$ e la corda $\overline{AB} = 12\text{ cm}$, calcola la lunghezza del segmento di tangenza $PT$.</p>
    <ol class="step-list">
      <li><strong>Attenzione al segmento totale $PB$!</strong> Il teorema richiede la distanza <em>da $P$ a $B$</em>, cioè $\overline{PB} = \overline{PA} + \overline{AB} = 4 + 12 = 16\text{ cm}$ (non $12$!).</li>
      <li><strong>Applicazione del teorema secante–tangente:</strong>
      $$\overline{PT}^2 = \overline{PA} \cdot \overline{PB} = 4 \times 16 = 64 \implies \overline{PT} = \sqrt{64} = 8\text{ cm}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Area di un segmento circolare (settore meno triangolo)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un cerchio di raggio $r = 6\text{ cm}$, una corda $AB$ sottende un angolo al centro $\widehat{AOB} = 120^\circ$. Calcola l'area esatta del segmento circolare minore delimitato dalla corda $AB$ e dall'arco minore $AB$, e la lunghezza dell'arco.</p>
    <ol class="step-list">
      <li><strong>Frazione di cerchio:</strong> $\dfrac{120^\circ}{360^\circ} = \dfrac{1}{3}$.</li>
      <li><strong>Lunghezza dell'arco minore:</strong> $l = \dfrac{1}{3}(2\pi r) = \dfrac{1}{3}(12\pi) = 4\pi\text{ cm}$.</li>
      <li><strong>Area del settore circolare $AOB$:</strong> $\mathcal{A}_{\text{sett}} = \dfrac{1}{3}(\pi r^2) = \dfrac{1}{3}(36\pi) = 12\pi\text{ cm}^2$.</li>
      <li><strong>Area del triangolo isoscele $AOB$:</strong> tracciamo l'altezza $OH \perp AB$. Essa divide l'angolo al vertice di $120^\circ$ in due angoli di $60^\circ$, formando due triangoli rettangoli $30^\circ$–$60^\circ$–$90^\circ$ di ipotenusa $r = 6\text{ cm}$. Dunque:
      $$\overline{OH} = \frac{6}{2} = 3\text{ cm}, \qquad \overline{AH} = 3\sqrt{3}\text{ cm} \implies \overline{AB} = 6\sqrt{3}\text{ cm}.$$
      Quindi $\mathcal{A}(AOB) = \dfrac{6\sqrt{3} \cdot 3}{2} = 9\sqrt{3}\text{ cm}^2$.</li>
      <li><strong>Area del segmento circolare minore:</strong>
      $$\mathcal{A}_{\text{segm}} = \mathcal{A}_{\text{sett}} - \mathcal{A}(AOB) = 12\pi - 9\sqrt{3}\text{ cm}^2 = 3(4\pi - 3\sqrt{3})\text{ cm}^2.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 230" width="700" height="230" role="img" aria-label="Angolo al centro doppio di quello alla circonferenza e teorema secante-tangente">
    <!-- Left panel: Inscribed vs Central Angle -->
    <rect x="16" y="16" width="320" height="198" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Angolo al centro = 2 · alla circonferenza</text>
    <!-- Circle centered at O(176, 122), R=68 -->
    <circle cx="176" cy="122" r="68" fill="none" stroke="#c9d1d9" stroke-width="2"></circle>
    <!-- Points A, B on lower circle: A(128, 170) (~135 deg), B(224, 170) (~45 deg) -> central angle = 90 deg! -->
    <!-- Highlight minor arc AB -->
    <path d="M 128,170 A 68,68 0 0 0 224,170" fill="none" stroke="#e3b341" stroke-width="4"></path>
    <!-- Point P on upper circle: P(150, 59) (dx=-26, dy=-63 -> sqrt=68.1) -->
    <!-- Central angle sector fill -->
    <path d="M 176,122 L 128,170 A 68,68 0 0 0 224,170 Z" fill="#e3b341" fill-opacity="0.14"></path>
    <line x1="176" y1="122" x2="128" y2="170" stroke="#e3b341" stroke-width="2.2"></line>
    <line x1="176" y1="122" x2="224" y2="170" stroke="#e3b341" stroke-width="2.2"></line>
    <!-- Inscribed angle lines from P -->
    <line x1="150" y1="59" x2="128" y2="170" stroke="#58a6ff" stroke-width="2.2"></line>
    <line x1="150" y1="59" x2="224" y2="170" stroke="#58a6ff" stroke-width="2.2"></line>
    <circle cx="176" cy="122" r="4" fill="#e3b341"></circle>
    <circle cx="150" cy="59" r="4.5" fill="#58a6ff"></circle>
    <circle cx="128" cy="170" r="4" fill="#e6edf3"></circle>
    <circle cx="224" cy="170" r="4" fill="#e6edf3"></circle>
    <g font-family="system-ui, sans-serif" font-size="12" font-weight="700">
      <text x="184" y="119" fill="#e3b341">O</text>
      <text x="176" y="148" fill="#e3b341" text-anchor="middle">β = 2α</text>
      <text x="137" y="57" fill="#58a6ff">P</text>
      <text x="152" y="88" fill="#58a6ff" text-anchor="middle">α</text>
      <text x="114" y="177" fill="#e6edf3">A</text>
      <text x="230" y="177" fill="#e6edf3">B</text>
    </g>
    <text x="176" y="203" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Se AB è diametro: β = 180° ⇒ α = 90°</text>

    <!-- Right panel: Tangent & Secant from external point P -->
    <rect x="364" y="16" width="320" height="198" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Tangente e secante da P esterno</text>
    <!-- Circle centered at O(568, 122), R=56 -->
    <circle cx="568" cy="122" r="56" fill="none" stroke="#c9d1d9" stroke-width="2"></circle>
    <!-- External point P(392, 122): dist PO = 176. Tangent length PT = sqrt(176^2 - 56^2) = 166.9
         Exact T: cos = 56/176 = 0.3182, sin = 0.9480 -> T = (568 - 56*0.3182, 122 - 56*0.9480) = (550.2, 68.9) -->
    <line x1="392" y1="122" x2="550" y2="69" stroke="#3fb950" stroke-width="2.6"></line>
    <!-- Radius OT perpendicular to PT -->
    <line x1="568" y1="122" x2="550" y2="69" stroke="#9aa4b2" stroke-width="1.6" stroke-dasharray="4,3"></line>
    <!-- Right angle at T -->
    <polyline points="554,79 544,82 541,72" fill="none" stroke="#3fb950" stroke-width="1.6"></polyline>
    <!-- Secant from P(392, 122) with slope 0.14 intersecting circle (O=(568,122), R=56) at A(514.7, 139.2) and B(614.5, 153.2) -->
    <line x1="392" y1="122" x2="614.5" y2="153.2" stroke="#d2a8ff" stroke-width="2.4"></line>
    <circle cx="392" cy="122" r="4.8" fill="#e3b341"></circle>
    <circle cx="568" cy="122" r="3.6" fill="#9aa4b2"></circle>
    <circle cx="550.2" cy="68.9" r="4.2" fill="#3fb950"></circle>
    <circle cx="514.7" cy="139.2" r="4" fill="#d2a8ff"></circle>
    <circle cx="614.5" cy="153.2" r="4" fill="#d2a8ff"></circle>
    <g font-family="system-ui, sans-serif" font-size="12" font-weight="700">
      <text x="382" y="139" fill="#e3b341">P</text>
      <text x="550" y="59" fill="#3fb950" text-anchor="middle">T</text>
      <text x="572" y="118" fill="#9aa4b2">O</text>
      <text x="514" y="158" fill="#d2a8ff" text-anchor="middle">A</text>
      <text x="622" y="164" fill="#d2a8ff">B</text>
      <text x="466" y="88" fill="#3fb950" font-size="11.5">PT (⊥ OT)</text>
    </g>
    <text x="524" y="203" font-family="system-ui, sans-serif" font-size="11.8" fill="#9aa4b2" text-anchor="middle">PT² = PA · PB   (PB = PA + AB)</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: relazione tra angolo al centro $\beta$ e angolo alla circonferenza $\alpha$ sullo stesso arco $AB$. A destra: tangente $PT$ (perpendicolare al raggio $OT$) e secante $PAB$ condotte da un punto esterno $P$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare $\overline{PA}\cdot\overline{AB}$ al posto di $\overline{PA}\cdot\overline{PB}$ nei teoremi di secanti e tangente</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> con $\overline{PA} = 4$ e corda $\overline{AB} = 12$, scrivere $\overline{PT}^2 = 4 \times 12 = 48$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il teorema richiede entrambi i segmenti misurati a partire dal punto <em>esterno</em> $P$ ($PA$ e $PB$), non il tratto interno $AB$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola sempre prima $\overline{PB} = \overline{PA} + \overline{AB} = 4 + 12 = 16$, poi $\overline{PT}^2 = 4 \times 16 = 64 \implies \overline{PT} = 8$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare il fattore $2$ tra angolo al centro e angolo alla circonferenza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che se l'angolo al centro misura $80^\circ$, l'angolo alla circonferenza misura $160^\circ$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il vertice sulla circonferenza è più <em>lontano</em> dall'arco rispetto al centro, quindi l'angolo che vede l'arco è più <em>stretto</em> (la metà!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda la regola del diametro: centro $= 180^\circ$, circonferenza $= 90^\circ$ (sempre metà!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere $\mathcal{A}_{\text{corona}} = \pi(R - r)^2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «L'area della corona tra $R = 5$ e $r = 3$ è $\pi(5 - 3)^2 = 4\pi$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si confonde la differenza dei quadrati $R^2 - r^2$ con il quadrato della differenza $(R - r)^2$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sottrai sempre le <em>aree</em>: $\mathcal{A}_{\text{corona}} = \pi R^2 - \pi r^2 = \pi(R^2 - r^2) = \pi(25 - 9) = 16\pi$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare il raddoppio della semicorda o la possibilità dei due semipiani</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> con $r = 5$ e $d = 3$, trovare $\sqrt{5^2 - 3^2} = 4$ e rispondere che la corda è lunga $4$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> Pitagora fornisce soltanto la <em>metà</em> della corda!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> moltiplica sempre il cateto trovato per $2$: $c = 2\sqrt{r^2 - d^2} = 8$. Inoltre, per due corde parallele, controlla sempre se stanno dalla stessa parte ($|d_1 - d_2|$) o da parti opposte ($d_1 + d_2$) rispetto al centro.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>La perpendicolare dal centro $O$ a una corda $c$ la biseca: $r^2 = d^2 + \left(\frac{c}{2}\right)^2$.</li>
    <li>La tangente $t$ in $T$ è sempre <strong>perpendicolare</strong> al raggio $OT$. Da un punto esterno $P$: $\overline{PA} = \overline{PB}$.</li>
    <li><strong>Angoli:</strong> angolo al centro $= 2 \times$ angolo alla circonferenza sullo stesso arco. Ogni angolo su una semicirconferenza è <strong>retto ($90^\circ$)</strong>.</li>
    <li><strong>Potenza di $P$:</strong> corde $\overline{PA}\cdot\overline{PB} = \overline{PC}\cdot\overline{PD}$; secanti idem (sempre da $P$!); secante–tangente $\overline{PT}^2 = \overline{PA}\cdot\overline{PB}$.</li>
    <li><strong>Misure:</strong> $C = 2\pi r$, $\mathcal{A} = \pi r^2$, arco $l = \theta r$, settore $\mathcal{A}_{\text{sett}} = \frac{1}{2}\theta r^2 = \frac{lr}{2}$, corona $\pi(R^2 - r^2)$.</li>
    <li>Due circonferenze: tangenti est. se $d = R+r$; tangenti int. se $d = R-r$; secanti se $R-r \lt d \lt R+r$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola la lunghezza dell'arco e l'area del settore circolare corrispondente a un angolo al centro di $72^\circ$ in un cerchio di raggio $r = 10\text{ cm}$.</p>`,
      answer: String.raw`Arco $l = 4\pi\text{ cm}$; area settore $\mathcal{A}_{\text{sett}} = 20\pi\text{ cm}^2$.`,
      solution: String.raw`
<p>La frazione dell'angolo giro è $\dfrac{72^\circ}{360^\circ} = \dfrac{1}{5}$. Pertanto:</p>
<ul>
  <li>$l = \dfrac{1}{5} \cdot 2\pi(10) = \dfrac{20\pi}{5} = 4\pi\text{ cm}$.</li>
  <li>$\mathcal{A}_{\text{sett}} = \dfrac{1}{5} \cdot \pi(10^2) = \dfrac{100\pi}{5} = 20\pi\text{ cm}^2$.</li>
</ul>
<p>(Controllo: $\mathcal{A}_{\text{sett}} = \frac{l \cdot r}{2} = \frac{4\pi \cdot 10}{2} = 20\pi\text{ cm}^2$.)</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Due circonferenze hanno raggi $R = 11\text{ cm}$ e $r = 4\text{ cm}$. Stabilisci la loro posizione reciproca quando la distanza $d$ tra i centri vale: (a) $15\text{ cm}$; (b) $7\text{ cm}$; (c) $10\text{ cm}$; (d) $5\text{ cm}$.</p>`,
      answer: String.raw`(a) Tangenti esternamente; (b) tangenti internamente; (c) secanti; (d) interne.`,
      solution: String.raw`
<p>Calcoliamo somma e differenza dei raggi: $R + r = 15\text{ cm}$ e $R - r = 7\text{ cm}$.</p>
<ul>
  <li><strong>(a) $d = 15 = R + r$:</strong> tangenti esternamente ($1$ punto comune).</li>
  <li><strong>(b) $d = 7 = R - r$:</strong> tangenti internamente ($1$ punto comune).</li>
  <li><strong>(c) $7 \lt 10 \lt 15$:</strong> secanti ($2$ punti comuni).</li>
  <li><strong>(d) $0 \lt 5 \lt 7 = R - r$:</strong> interne non concentriche ($0$ punti comuni).</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due corde $AB$ e $CD$ di una circonferenza si intersecano nel punto interno $P$. Sapendo che $\overline{AP} = 6\text{ cm}$, $\overline{PB} = 10\text{ cm}$ e che la corda $CD$ è lunga $19\text{ cm}$, determina le lunghezze dei due tratti $CP$ e $PD$.</p>`,
      answer: String.raw`$4\text{ cm}$ e $15\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $\overline{CP} = x$; allora $\overline{PD} = 19 - x$.</li>
  <li>Per il <strong>teorema delle corde</strong>: $\overline{CP} \cdot \overline{PD} = \overline{AP} \cdot \overline{PB}$, cioè:
  $$x(19 - x) = 6 \cdot 10 = 60 \implies x^2 - 19x + 60 = 0.$$</li>
  <li>Fattorizziamo cercando due numeri con somma $19$ e prodotto $60$: sono $4$ e $15$!
  $$(x - 4)(x - 15) = 0 \implies x_1 = 4\text{ cm},\;\; x_2 = 15\text{ cm}.$$</li>
  <li>I due segmenti misurano quindi $4\text{ cm}$ e $15\text{ cm}$ (a seconda di quale si chiami $CP$ e quale $PD$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due circonferenze concentriche hanno raggi $R$ e $r$ (con $R \gt r$). Una corda $AB$ della circonferenza maggiore risulta <strong>tangente</strong> alla circonferenza minore e ha lunghezza $\overline{AB} = 12\text{ cm}$. Calcola l'area esatta della <strong>corona circolare</strong> (senza conoscere singolarmente $R$ ed $r$!).</p>`,
      answer: String.raw`$36\pi\text{ cm}^2$.`,
      solution: String.raw`
<ol>
  <li>Sia $T$ il punto di tangenza della corda $AB$ con la circonferenza minore: allora $OT \perp AB$ (quindi $\overline{OT} = r$) e $T$ divide a metà la corda $AB$ ($\overline{AT} = \frac{12}{2} = 6\text{ cm}$).</li>
  <li>Nel triangolo rettangolo $OAT$ (retto in $T$) di ipotenusa $\overline{OA} = R$ e cateti $r$ e $6$, il teorema di Pitagora dà direttamente:
  $$R^2 - r^2 = 6^2 = 36.$$</li>
  <li>L'area della corona circolare dipende proprio solo da $R^2 - r^2$:
  $$\mathcal{A}_{\text{corona}} = \pi(R^2 - r^2) = 36\pi\text{ cm}^2!$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Da un punto $P$ esterno a una circonferenza di centro $O$ e raggio $r = 5\text{ cm}$ si tracciano le due tangenti $PA$ e $PB$. Sapendo che $\overline{PO} = 10\text{ cm}$, quanto misura l'angolo $\widehat{APB}$?</p>`,
      options: [
        { label: "A", text: String.raw`$30^\circ$` },
        { label: "B", text: String.raw`$45^\circ$` },
        { label: "C", text: String.raw`$60^\circ$` },
        { label: "D", text: String.raw`$90^\circ$` },
        { label: "E", text: String.raw`$120^\circ$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Il raggio $OA$ è perpendicolare alla tangente $PA$, quindi il triangolo $OAP$ è rettangolo in $A$, con ipotenusa $\overline{PO} = 10\text{ cm}$ e cateto $\overline{OA} = 5\text{ cm}$.</p>
<p>Poiché il cateto $OA$ è esattamente la <em>metà</em> dell'ipotenusa $PO$, si tratta di un triangolo rettangolo notevole $30^\circ$–$60^\circ$–$90^\circ$: l'angolo opposto a $OA$ è $\widehat{APO} = 30^\circ$.</p>
<p>Poiché $PO$ è la bisettrice di $\widehat{APB}$ (simmetria delle due tangenti), si ottiene:</p>
$$\widehat{APB} = 2 \cdot 30^\circ = 60^\circ.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($30^\circ$):</strong> è solo la <em>metà</em> dell'angolo ($\widehat{APO}$), dimenticando di raddoppiarlo!</li>
    <li><strong>E ($120^\circ$):</strong> è l'angolo al centro $\widehat{AOB}$ (supplementare di $\widehat{APB}$!), non l'angolo in $P$.</li>
    <li><strong>B ($45^\circ$) e D ($90^\circ$):</strong> corrisponderebbero a un triangolo rettangolo isoscele ($\overline{PO} = 5\sqrt{2}$), non a $\overline{PO} = 10$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una ruota di bicicletta di raggio $r$ compie esattamente $200$ giri completi percorrendo $200\pi\text{ m}$. Quanto misura il <strong>diametro</strong> della ruota?</p>`,
      options: [
        { label: "A", text: String.raw`$0{,}5\text{ m}$` },
        { label: "B", text: String.raw`$1\text{ m}$` },
        { label: "C", text: String.raw`$1{,}5\text{ m}$` },
        { label: "D", text: String.raw`$2\text{ m}$` },
        { label: "E", text: String.raw`$\dfrac{1}{\pi}\text{ m}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Ad ogni giro completo la ruota avanza di una lunghezza pari alla propria circonferenza $C = \pi d$.</p>
<p>Per $200$ giri completi lo spazio percorso è $200 \cdot \pi d = 200\pi\text{ m}$. Dividendo entrambi i membri per $200\pi$:</p>
$$d = \frac{200\pi}{200\pi} = 1\text{ m}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($0{,}5\text{ m}$):</strong> è il <em>raggio</em> $r = d/2$, trappola tipica di chi non rilegge se viene chiesto raggio o diametro!</li>
    <li><strong>D ($2\text{ m}$):</strong> è il doppio del diametro (errore nel moltiplicare ancora per $2$ invece di dividere).</li>
    <li><strong>E ($\frac{1}{\pi}\text{ m}$):</strong> errore di chi dimentica $\pi$ nel testo ($200\pi$).</li>
    <li><strong>C ($1{,}5\text{ m}$):</strong> stima priva di corrispondenza algebrica.</li>
  </ul>
</div>
`
    }
  ]
};
