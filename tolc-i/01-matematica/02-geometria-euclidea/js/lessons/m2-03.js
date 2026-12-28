window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-03"] = {
  id: "m2-03",
  sections: {
    intro: String.raw`
<p><em>Integrazione TOLC-I essenziale:</em> mentre la congruenza studia figure identiche per forma e dimensioni, la <strong>similitudine</strong> studia figure che hanno la <em>stessa forma</em> ma dimensioni scalate di un fattore costante $k$. È uno dei concetti con il più alto rapporto resa/tempo nell'intero TOLC-I: capire subito che se tutte le lunghezze moltiplicano per $k$, allora le <strong>aree moltiplicano per $k^2$</strong> (e i volumi per $k^3$) risolve in pochi secondi problemi che altrimenti richiederebbero pagine di conti!</p>
<p>Il fondamento teorico della similitudine è il <strong>teorema di Talete</strong> sui fasci di rette parallele, da cui discendono il teorema della parallela a un lato di un triangolo e la proprietà del segmento che unisce i punti medi di due lati.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Enunciare e applicare il <strong>teorema di Talete</strong> e il suo corollario per i triangoli (retta parallela a un lato).</li>
  <li>Riconoscere rapidamente triangoli simili mediante i tre criteri: <strong>AA</strong>, <strong>LAL</strong> e <strong>LLL</strong>.</li>
  <li>Distinguere correttamente i rapporti di scala per lunghezze lineari ($k$), perimetri ($k$) e <strong>aree ($k^2$)</strong>.</li>
  <li>Risolvere configurazioni classiche da TOLC-I: triangoli simili annidati, figure a «clessidra» tra parallele, ombre e proporzioni geometriche.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m1-03">1.3</a>, <a href="#lesson/m2-01">2.1</a> e <a href="#lesson/m2-02">2.2</a> si utilizzano rette parallele tagliate da trasversali, angoli alterni interni/corrispondenti, proporzioni e teorema di Pitagora.</p>
`,
    theory: String.raw`
<h3>1. Fascio improprio di parallele e teorema di Talete</h3>
<p>Consideriamo un fascio di rette parallele tagliate da due trasversali $t_1$ e $t_2$. Il <strong>teorema di Talete</strong> afferma che <em>a segmenti congruenti sulla prima trasversale corrispondono segmenti congruenti sulla seconda</em>, e più in generale che i segmenti intercettati sulle due trasversali sono <strong>direttamente proporzionali</strong>:</p>
$$\frac{\overline{AB}}{\overline{BC}} = \frac{\overline{A'B'}}{\overline{B'C'}}, \qquad \text{ed equivalentemente} \qquad \frac{\overline{AB}}{\overline{A'B'}} = \frac{\overline{BC}}{\overline{B'C'}} = \frac{\overline{AC}}{\overline{A'C'}}.$$
<p>Un caso particolarissimo e utilissimo è il <strong>corollario nel triangolo</strong>: una retta parallela al lato $BC$ che taglia gli altri due lati $AB$ e $AC$ in $D$ e $E$ li divide in segmenti proporzionali ($\frac{AD}{DB} = \frac{AE}{EC}$) e stacca un triangolo $ADE$ simile al triangolo $ABC$. Quando $D$ ed $E$ sono i <em>punti medi</em>, si ottiene la <strong>base media</strong>: $DE \parallel BC$ e $\overline{DE} = \frac{1}{2}\overline{BC}$.</p>

<h3>2. Similitudine tra figure piane e criteri per i triangoli</h3>
<p>Due poligoni sono <strong>simili</strong> ($\mathcal{F} \sim \mathcal{F}'$) se hanno gli angoli corrispondenti tutti <em>congruenti</em> e i lati corrispondenti tutti <em>in proporzione</em> secondo lo stesso rapporto costante $k \gt 0$ (il <strong>rapporto di similitudine</strong>). Per i <strong>triangoli</strong> bastano condizioni molto più leggere (i tre criteri di similitudine):</p>
<ul>
  <li><strong>I criterio (AA):</strong> due angoli ordinatamente congruenti (il terzo è automaticamente uguale per somma $180^\circ$). È il criterio più usato nel TOLC-I!</li>
  <li><strong>II criterio (LAL):</strong> due coppie di lati proporzionali e l'angolo <em>compreso</em> congruente.</li>
  <li><strong>III criterio (LLL):</strong> tutte e tre le coppie di lati nello stesso rapporto costante $k$.</li>
</ul>
<p><em>Nota importante:</em> la corrispondenza tra vertici conta! Scrivere $\triangle ABC \sim \triangle A'B'C'$ significa $\hat{A} \cong \hat{A}'$, $\hat{B} \cong \hat{B}'$, $\hat{C} \cong \hat{C}'$ e $\frac{AB}{A'B'} = \frac{BC}{B'C'} = \frac{AC}{A'C'} = k$. Per evitare errori, abbina sempre i lati <strong>opposti agli stessi angoli</strong>.</p>

<h3>3. Effetto del fattore di scala $k$ su lunghezze, perimetri e aree</h3>
<p>Se due figure piane $\mathcal{F}_1$ e $\mathcal{F}_2$ sono simili con rapporto lineare $k = \dfrac{l_1}{l_2}$:</p>
<ul>
  <li><strong>Ogni grandezza lineare</strong> (lati, altezze, mediane, bisettrici, raggi, diagonali, perimetri) scala con fattore <strong>$k$</strong>: $\dfrac{2p_1}{2p_2} = k$.</li>
  <li><strong>Ogni grandezza superficiale</strong> (area totale, area di parti corrispondenti) scala con fattore <strong>$k^2$</strong>: $\dfrac{\mathcal{A}_1}{\mathcal{A}_2} = k^2$.</li>
</ul>
<p>Una <strong>omotetia</strong> di centro $O$ e rapporto $k \neq 0$ è una trasformazione geometrica che manda ogni punto $P$ nel punto $P'$ della retta $OP$ tale che $\vec{OP'} = k\vec{OP}$: essa trasforma ogni figura in una figura simile con fattore $|k|$ e mantiene parallele tutte le rette corrispondenti.</p>

<h3>4. Il teorema della bisettrice (cenni ad alta resa)</h3>
<p>Conseguenza diretta di Talete è un teorema prezioso: in ogni triangolo $ABC$, la <strong>bisettrice</strong> $AD$ di un angolo interno divide il lato opposto $BC$ in due segmenti proporzionali agli altri due lati adiacenti: $\dfrac{\overline{BD}}{\overline{DC}} = \dfrac{\overline{AB}}{\overline{AC}}$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Rapporto di similitudine</div>
  <p>Due figure piane $\mathcal{F}_1$ e $\mathcal{F}_2$ sono <strong>simili</strong> ($\mathcal{F}_1 \sim \mathcal{F}_2$) se esiste una costante positiva $k$ (il <strong>rapporto di similitudine</strong>) tale che la distanza tra ogni coppia di punti corrispondenti in $\mathcal{F}_1$ sia $k$ volte quella dei punti corrispondenti in $\mathcal{F}_2$. Il caso particolare $k = 1$ coincide con la <strong>congruenza</strong>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Triangoli simili</div>
  <p>Due triangoli $ABC$ e $A'B'C'$ sono simili se hanno angoli corrispondenti congruenti ($\hat{A} \cong \hat{A}'$, $\hat{B} \cong \hat{B}'$, $\hat{C} \cong \hat{C}'$) e lati corrispondenti proporzionali:</p>
  $$\frac{\overline{AB}}{\overline{A'B'}} = \frac{\overline{BC}}{\overline{B'C'}} = \frac{\overline{CA}}{\overline{C'A'}} = k.$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Omotetia nel piano</div>
  <p>Dati un punto $O$ (<em>centro</em>) e un numero reale $k \neq 0$ (<em>rapporto</em>), l'<strong>omotetia</strong> $\mathcal{O}(O, k)$ associa a $O$ sé stesso e a ogni punto $P \neq O$ l'unico punto $P'$ sulla retta $OP$ tale che $\overline{OP'} = |k|\,\overline{OP}$ (dalla stessa parte di $P$ se $k \gt 0$, da parte opposta se $k \lt 0$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Teorema di Talete e corollario nel triangolo</div>
  <p>In un triangolo $ABC$, se $D \in AB$, $E \in AC$ e $DE \parallel BC$, allora $\triangle ADE \sim \triangle ABC$ e valgono tutte le proporzioni:</p>
  $$\frac{\overline{AD}}{\overline{AB}} = \frac{\overline{AE}}{\overline{AC}} = \frac{\overline{DE}}{\overline{BC}} = k, \qquad \frac{\overline{AD}}{\overline{DB}} = \frac{\overline{AE}}{\overline{EC}}$$
  <p><em>Trappola frequente:</em> <strong>NON</strong> si ha $\dfrac{\overline{DE}}{\overline{BC}} = \dfrac{\overline{AD}}{\overline{DB}}$! La base parallela $DE$ va confrontata sempre con il lato <em>intero</em> $AB$, non con il solo segmento parziale $DB$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Leggi di scala tra figure simili ($\mathcal{F}_1 \sim \mathcal{F}_2$ con rapporto $k$)</div>
  $$\frac{l_1}{l_2} = \frac{h_1}{h_2} = \frac{2p_1}{2p_2} = \frac{r_1}{r_2} = k, \qquad\qquad \frac{\mathcal{A}_1}{\mathcal{A}_2} = k^2 \quad\Longleftrightarrow\quad k = \sqrt{\frac{\mathcal{A}_1}{\mathcal{A}_2}}$$
  <p><em>Area del trapezio staccato da una parallela $DE \parallel BC$ con $\frac{AD}{AB} = k$:</em></p>
  $$\mathcal{A}(ADE) = k^2\,\mathcal{A}(ABC), \qquad \mathcal{A}(DBCE) = (1 - k^2)\,\mathcal{A}(ABC)$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Teorema della bisettrice interna</div>
  <p>Se $AD$ è la bisettrice di $\hat{A}$ nel triangolo $ABC$ ($D \in BC$):</p>
  $$\frac{\overline{BD}}{\overline{DC}} = \frac{\overline{AB}}{\overline{AC}}$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Variazione lineare ($k$)</th>
        <th>Rapporto perimetri ($k$)</th>
        <th>Rapporto aree ($k^2$)</th>
        <th>Variazione percentuale area</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Raddoppiato ($k = 2$)</td>
        <td>$\times 2$ ($+100\%$)</td>
        <td>$\times 4$</td>
        <td><strong>$+300\%$</strong> (quadruplicata)</td>
      </tr>
      <tr>
        <td>Triplicato ($k = 3$)</td>
        <td>$\times 3$ ($+200\%$)</td>
        <td>$\times 9$</td>
        <td><strong>$+800\%$</strong></td>
      </tr>
      <tr>
        <td>Dimezzato ($k = \frac{1}{2}$)</td>
        <td>$\div 2$ ($-50\%$)</td>
        <td>$\times \frac{1}{4}$</td>
        <td><strong>$-75\%$</strong></td>
      </tr>
      <tr>
        <td>Aumentato del $20\%$ ($k = 1{,}2$)</td>
        <td>$+20\%$</td>
        <td>$\times 1{,}44$</td>
        <td><strong>$+44\%$</strong></td>
      </tr>
      <tr>
        <td>Ridotto del $10\%$ ($k = 0{,}9$)</td>
        <td>$-10\%$</td>
        <td>$\times 0{,}81$</td>
        <td><strong>$-19\%$</strong></td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché il rapporto delle aree è $k^2$</div>
  <p>Siano $ABC$ e $A'B'C'$ due triangoli simili con rapporto di similitudine $k = \dfrac{\overline{AB}}{\overline{A'B'}}$. Siano $CH$ e $C'H'$ le altezze relative ai lati corrispondenti $AB$ e $A'B'$.</p>
  <ol>
    <li>I triangoli rettangoli $AHC$ e $A'H'C'$ hanno $\hat{H} = \hat{H}' = 90^\circ$ e $\hat{A} = \hat{A}'$ (per similitudine di $ABC$ e $A'B'C'$). Per il criterio AA sono simili, con lo stesso rapporto $\dfrac{\overline{AC}}{\overline{A'C'}} = k$.</li>
    <li>Di conseguenza anche le altezze corrispondenti stanno nello stesso rapporto: $\dfrac{\overline{CH}}{\overline{C'H'}} = k$.</li>
    <li>Calcoliamo ora il rapporto tra le due aree:
    $$\frac{\mathcal{A}(ABC)}{\mathcal{A}(A'B'C')} = \frac{\frac{1}{2}\,\overline{AB}\cdot\overline{CH}}{\frac{1}{2}\,\overline{A'B'}\cdot\overline{C'H'}} = \frac{\overline{AB}}{\overline{A'B'}} \cdot \frac{\overline{CH}}{\overline{C'H'}} = k \cdot k = k^2.$$</li>
    <li>Poiché ogni poligono simile si scompone nello stesso numero di triangoli a due a due simili con rapporto $k$, il risultato si estende a <em>tutte</em> le figure piane simili. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Teorema dei punti medi (base media di un triangolo)</div>
  <p>Siano $M$ e $N$ i punti medi dei lati $AB$ e $AC$ di un triangolo $ABC$. Vogliamo mostrare che $MN \parallel BC$ e $\overline{MN} = \frac{1}{2}\overline{BC}$.</p>
  <ol>
    <li>Confrontiamo i triangoli $AMN$ e $ABC$: hanno l'angolo $\hat{A}$ in comune e i due lati adiacenti nello stesso rapporto $\dfrac{\overline{AM}}{\overline{AB}} = \dfrac{\overline{AN}}{\overline{AC}} = \dfrac{1}{2}$.</li>
    <li>Per il <strong>secondo criterio di similitudine (LAL)</strong> si ha $\triangle AMN \sim \triangle ABC$ con rapporto $k = \frac{1}{2}$.</li>
    <li>Ne seguono subito due conclusioni: (i) gli angoli corrispondenti $\widehat{AMN}$ e $\widehat{ABC}$ sono congruenti, quindi per il criterio inverso del parallelismo $MN \parallel BC$; (ii) $\dfrac{\overline{MN}}{\overline{BC}} = \dfrac{1}{2}$, ossia $\overline{MN} = \dfrac{1}{2}\overline{BC}$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Teorema di Talete su un fascio di rette parallele</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Tre rette parallele $a, b, c$ tagliano due trasversali $t_1$ e $t_2$ rispettivamente in $A, B, C$ e $A', B', C'$. Sapendo che $\overline{AB} = 6\text{ cm}$, $\overline{BC} = 9\text{ cm}$ e $\overline{A'C'} = 20\text{ cm}$, determina $\overline{A'B'}$ e $\overline{B'C'}$.</p>
    <ol class="step-list">
      <li><strong>Lunghezza totale sulla prima trasversale:</strong> $\overline{AC} = \overline{AB} + \overline{BC} = 6 + 9 = 15\text{ cm}$.</li>
      <li><strong>Proporzione di Talete (parte : totale):</strong>
      $$\frac{\overline{AB}}{\overline{AC}} = \frac{\overline{A'B'}}{\overline{A'C'}} \implies \frac{6}{15} = \frac{\overline{A'B'}}{20}.$$</li>
      <li><strong>Calcolo di $\overline{A'B'}$:</strong> $\overline{A'B'} = \dfrac{6 \times 20}{15} = \dfrac{120}{15} = 8\text{ cm}$.</li>
      <li><strong>Calcolo di $\overline{B'C'}$:</strong> $\overline{B'C'} = \overline{A'C'} - \overline{A'B'} = 20 - 8 = 12\text{ cm}$. (Verifica: $\frac{6}{9} = \frac{2}{3} = \frac{8}{12}$.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Configurazione a «clessidra» tra due basi parallele</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un trapezio $ABCD$ con basi parallele $AB = 18\text{ cm}$ e $CD = 12\text{ cm}$, le diagonali $AC$ e $BD$ si incontrano nel punto $O$. Sapendo che l'area del triangolo $DOC$ è $24\text{ cm}^2$, determina l'area del triangolo $AOB$ e il rapporto $\frac{\overline{AO}}{\overline{OC}}$.</p>
    <ol class="step-list">
      <li><strong>Riconoscimento della similitudine:</strong> poiché $AB \parallel CD$, gli angoli $\widehat{OAB} = \widehat{OCD}$ (alterni interni) e $\widehat{OBA} = \widehat{ODC}$ (alterni interni). Per il criterio <strong>AA</strong>, i triangoli $AOB$ e $COD$ sono simili.</li>
      <li><strong>Rapporto di similitudine $k$:</strong> confrontiamo le due basi corrispondenti:
      $$k = \frac{\overline{AB}}{\overline{CD}} = \frac{18}{12} = \frac{3}{2}.$$</li>
      <li><strong>Rapporto tra $\overline{AO}$ e $\overline{OC}$:</strong> essendo lati corrispondenti (opposti ad $\widehat{OBA} = \widehat{ODC}$), si ha $\dfrac{\overline{AO}}{\overline{OC}} = k = \dfrac{3}{2}$.</li>
      <li><strong>Area di $AOB$:</strong> il rapporto tra le aree è $k^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4}$, dunque:
      $$\mathcal{A}(AOB) = \frac{9}{4}\,\mathcal{A}(DOC) = \frac{9}{4} \times 24 = 54\text{ cm}^2.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Dividere l'area di un triangolo a metà con una parallela alla base</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un triangolo $ABC$ di altezza $h = 10\text{ cm}$ relativa al lato $BC$, si traccia una retta parallela a $BC$ che taglia $AB$ in $D$ e $AC$ in $E$ in modo che il triangolo $ADE$ e il trapezio $DBCE$ abbiano la <strong>stessa area</strong>. A quale distanza dal vertice $A$ passa la retta $DE$?</p>
    <ol class="step-list">
      <li><strong>Relazione tra le aree:</strong> se $\mathcal{A}(ADE) = \mathcal{A}(DBCE)$, allora il triangolo superiore $ADE$ ha area pari esattamente alla <em>metà</em> di quella del triangolo intero $ABC$:
      $$\frac{\mathcal{A}(ADE)}{\mathcal{A}(ABC)} = \frac{1}{2}.$$</li>
      <li><strong>Attenzione alla scala quadratica!</strong> Poiché $DE \parallel BC$, si ha $\triangle ADE \sim \triangle ABC$, dunque il rapporto tra le aree è $k^2$:
      $$k^2 = \frac{1}{2} \implies k = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}.$$</li>
      <li><strong>Distanza dal vertice $A$ (altezza di $ADE$):</strong> le altezze scalano linearmente con $k$:
      $$h_{ADE} = k \cdot h = \frac{\sqrt{2}}{2} \cdot 10 = 5\sqrt{2}\text{ cm} \approx 7{,}07\text{ cm}.$$</li>
      <li><strong>Intuizione:</strong> la retta deve trovarsi ben <em>più in basso</em> della metà altezza ($5\text{ cm}$), perché la punta superiore del triangolo è più stretta della base!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Triangolo tagliato da una parallela alla base e configurazione a clessidra in un trapezio">
    <!-- Left panel: Triangle with parallel DE -->
    <rect x="16" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Parallela a un lato (ΔADE ~ ΔABC)</text>
    <!-- A(164, 56), B(66, 178), C(290, 178); DE at y = 56 + 0.707*122 = 142 (half area!)
         D = A + 0.707*(B-A) = (95, 142); E = A + 0.707*(C-A) = (253, 142) -->
    <polygon points="66,178 290,178 253,142 95,142" fill="#e3b341" fill-opacity="0.14" stroke="none"></polygon>
    <polygon points="164,56 95,142 253,142" fill="#58a6ff" fill-opacity="0.16" stroke="none"></polygon>
    <polygon points="164,56 66,178 290,178" fill="none" stroke="#c9d1d9" stroke-width="2.2"></polygon>
    <line x1="95" y1="142" x2="253" y2="142" stroke="#39c5cf" stroke-width="2.5"></line>
    <!-- Altitude -->
    <line x1="164" y1="56" x2="164" y2="178" stroke="#9aa4b2" stroke-width="1.3" stroke-dasharray="4,3"></line>
    <g font-family="system-ui, sans-serif" font-size="12" font-weight="700">
      <text x="164" y="49" fill="#e6edf3" text-anchor="middle">A</text>
      <text x="53" y="183" fill="#e6edf3">B</text>
      <text x="296" y="183" fill="#e6edf3">C</text>
      <text x="80" y="143" fill="#39c5cf">D</text>
      <text x="260" y="143" fill="#39c5cf">E</text>
      <text x="176" y="120" fill="#58a6ff" font-size="11.5" text-anchor="middle">Area = A/2</text>
      <text x="176" y="164" fill="#e3b341" font-size="11.5" text-anchor="middle">Area = A/2</text>
    </g>
    <text x="176" y="199" font-family="system-ui, sans-serif" font-size="11.3" fill="#9aa4b2" text-anchor="middle">k = AD/AB = DE/BC = 1/√2 ≈ 0,707  (k² = 1/2)</text>

    <!-- Right panel: Hourglass inside trapezoid -->
    <rect x="364" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">«Clessidra» nel trapezio (ΔAOB ~ ΔCOD)</text>
    <!-- Trapezoid: A(404, 174), B(644, 174) (len 240); D(454, 72), C(614, 72) (len 160 -> k=3/2)
         Diagonals intersection O: y = 72 + (160/400)*102 = 72+40.8=112.8;
         O = (404 + 0.6*(614-404), 174 - 0.6*102) = (530, 112.8) -->
    <polygon points="454,72 614,72 530,113" fill="#d2a8ff" fill-opacity="0.18" stroke="none"></polygon>
    <polygon points="404,174 644,174 530,113" fill="#3fb950" fill-opacity="0.15" stroke="none"></polygon>
    <!-- Sides -->
    <line x1="404" y1="174" x2="644" y2="174" stroke="#3fb950" stroke-width="2.6"></line>
    <line x1="454" y1="72" x2="614" y2="72" stroke="#d2a8ff" stroke-width="2.6"></line>
    <line x1="404" y1="174" x2="454" y2="72" stroke="#6e7681" stroke-width="1.6"></line>
    <line x1="644" y1="174" x2="614" y2="72" stroke="#6e7681" stroke-width="1.6"></line>
    <!-- Diagonals -->
    <line x1="404" y1="174" x2="614" y2="72" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="644" y1="174" x2="454" y2="72" stroke="#c9d1d9" stroke-width="2"></line>
    <circle cx="530" cy="113" r="4.5" fill="#e3b341"></circle>
    <g font-family="system-ui, sans-serif" font-size="12" font-weight="700">
      <text x="392" y="179" fill="#e6edf3">A</text>
      <text x="649" y="179" fill="#e6edf3">B</text>
      <text x="441" y="69" fill="#e6edf3">D</text>
      <text x="619" y="69" fill="#e6edf3">C</text>
      <text x="530" y="99" fill="#e3b341" text-anchor="middle">O</text>
      <text x="534" y="64" fill="#d2a8ff" font-size="11.5" text-anchor="middle">CD = 12 (24 cm²)</text>
      <text x="524" y="164" fill="#3fb950" font-size="11.5" text-anchor="middle">AB = 18 (54 cm²)</text>
    </g>
    <text x="524" y="199" font-family="system-ui, sans-serif" font-size="11.3" fill="#9aa4b2" text-anchor="middle">k = 18/12 = 3/2  ⇒  A(AOB)/A(COD) = k² = 9/4</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le due configurazioni di similitudine più frequenti nel TOLC-I: triangoli annidati con retta parallela alla base (sinistra) e «clessidra» tra due basi parallele (destra).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare il rapporto lineare $k$ anche per le aree</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se raddoppio tutti i lati di un triangolo, la sua area raddoppia».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nell'area si moltiplicano <em>due</em> lunghezze (base e altezza), ciascuna scalata di $k$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre $k$ per lunghezze/perimetri e <strong>$k^2$</strong> per le aree (raddoppiando i lati, l'area diventa $2^2 = 4$ volte più grande, cioè aumenta del $300\%$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scrivere $\frac{DE}{BC} = \frac{AD}{DB}$ nella configurazione parallela</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $\triangle ABC$ con $DE \parallel BC$, $\overline{AD} = 2$ e $\overline{DB} = 4$, scrivere $\frac{DE}{BC} = \frac{2}{4} = \frac{1}{2}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $DB$ non è il lato di un triangolo simile a $ADE$ (è un lato del trapezio $DBCE$!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> confronta sempre lato di $\triangle ADE$ con lato di $\triangle ABC$: $\overline{AB} = 2 + 4 = 6$, quindi $\frac{DE}{BC} = \frac{AD}{AB} = \frac{2}{6} = \frac{1}{3}$!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Abbinare lati sbagliati nella proporzione di similitudine</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> nella clessidra $AOB \sim COD$, scrivere $\frac{AO}{OD} = \frac{AB}{CD}$ per abitudine visiva.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $AO$ e $OD$ non stanno sullo stesso lato della trasversale! Gli angoli uguali sono quelli alterni interni ($\hat{A} = \hat{C}$ e $\hat{B} = \hat{D}$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> segna gli angoli uguali e scrivi i lati <strong>opposti allo stesso angolo</strong>: $AO$ è opposto a $\hat{B}$ e $OC$ è opposto a $\hat{D}$, quindi $\frac{AO}{OC} = \frac{BO}{OD} = \frac{AB}{CD}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il rapporto delle aree con il rapporto tra triangolo superiore e trapezio inferiore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se $DE \parallel BC$ e $\frac{AD}{AB} = \frac{1}{3}$, allora l'area del trapezio $DBCE$ è $8$ volte... no, $9$ volte l'area di $ADE$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $9$ è il rapporto tra $ABC$ (l'intero triangolo!) e $ADE$, non tra il trapezio residuo e $ADE$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\mathcal{A}(ABC) = 9\,\mathcal{A}(ADE)$, quindi togliendo $ADE$ resta $\mathcal{A}(DBCE) = (9 - 1)\,\mathcal{A}(ADE) = 8\,\mathcal{A}(ADE)$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Talete:</strong> parallele tagliano trasversali in segmenti proporzionali. Con $DE \parallel BC$ in $\triangle ABC$: $\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}$.</li>
    <li><strong>Criteri di similitudine:</strong> AA (il più frequente), LAL (angolo compreso), LLL.</li>
    <li><strong>Attenzione all'ordine:</strong> abbina sempre i lati <em>opposti ad angoli congruenti</em>.</li>
    <li><strong>Leggi di scala:</strong> rapporto lineare $= k$ (lati, altezze, perimetri, raggi); rapporto superficiale $= k^2$ (aree).</li>
    <li><strong>Base media:</strong> il segmento tra i punti medi di due lati è parallelo al terzo e lungo la sua metà (area $\frac{1}{4}$).</li>
    <li><strong>Teorema della bisettrice:</strong> $\frac{BD}{DC} = \frac{AB}{AC}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Due triangoli simili hanno perimetri $24\text{ cm}$ e $36\text{ cm}$. Se l'area del triangolo più piccolo è $28\text{ cm}^2$, qual è l'area del triangolo più grande?</p>`,
      answer: String.raw`$63\text{ cm}^2$.`,
      solution: String.raw`
<ol>
  <li>Il rapporto di similitudine (dal grande al piccolo) è pari al rapporto dei perimetri:
  $$k = \frac{36}{24} = \frac{3}{2}.$$</li>
  <li>Il rapporto delle aree è $k^2 = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$.</li>
  <li>Moltiplichiamo l'area del triangolo minore per $k^2$:
  $$\mathcal{A}_{\text{grande}} = \frac{9}{4} \times 28 = 9 \times 7 = 63\text{ cm}^2.$$</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un albero proietta sul terreno orizzontale un'ombra lunga $15\text{ m}$. Nello stesso istante un palo verticale alto $2{,}4\text{ m}$ proietta un'ombra di $1{,}8\text{ m}$. Quanto è alto l'albero?</p>`,
      answer: String.raw`$20\text{ m}$.`,
      solution: String.raw`
<p>I raggi solari possono essere considerati paralleli, quindi albero e ombra formano un triangolo rettangolo simile (per AA) a quello formato dal palo e dalla sua ombra:</p>
$$\frac{h_{\text{albero}}}{15} = \frac{2{,}4}{1{,}8} = \frac{4}{3} \implies h_{\text{albero}} = 15 \cdot \frac{4}{3} = 20\text{ m}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un triangolo $ABC$ con $\overline{AB} = 15\text{ cm}$, $\overline{AC} = 10\text{ cm}$ e $\overline{BC} = 12\text{ cm}$, si traccia la parallela a $BC$ passante per un punto $D \in AB$ tale che $\overline{AD} = 6\text{ cm}$, incontrando $AC$ in $E$. Calcola il perimetro del triangolo $ADE$ e il rapporto tra l'area del trapezio $DBCE$ e quella di $ADE$.</p>`,
      answer: String.raw`$2p(ADE) = 14{,}8\text{ cm}$; $\dfrac{\mathcal{A}(DBCE)}{\mathcal{A}(ADE)} = \dfrac{21}{4} = 5{,}25$.`,
      solution: String.raw`
<ol>
  <li>Poiché $DE \parallel BC$, $\triangle ADE \sim \triangle ABC$ con rapporto $k = \dfrac{\overline{AD}}{\overline{AB}} = \dfrac{6}{15} = \dfrac{2}{5}$.</li>
  <li>Il perimetro scala con $k$: $2p(ABC) = 15 + 10 + 12 = 37\text{ cm}$, quindi:
  $$2p(ADE) = \frac{2}{5} \cdot 37 = \frac{74}{5} = 14{,}8\text{ cm}.$$</li>
  <li>Il rapporto tra le aree di $ADE$ e $ABC$ è $k^2 = \left(\dfrac{2}{5}\right)^2 = \dfrac{4}{25}$.</li>
  <li>Ponendo $\mathcal{A}(ABC) = 25u$, abbiamo $\mathcal{A}(ADE) = 4u$ e $\mathcal{A}(DBCE) = 25u - 4u = 21u$. Pertanto:
  $$\frac{\mathcal{A}(DBCE)}{\mathcal{A}(ADE)} = \frac{21}{4} = 5{,}25.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un triangolo $ABC$ i lati misurano $\overline{AB} = 9\text{ cm}$, $\overline{AC} = 15\text{ cm}$ e $\overline{BC} = 16\text{ cm}$. La bisettrice dell'angolo in $A$ incontra il lato opposto $BC$ nel punto $D$. Determina le lunghezze di $BD$ e $DC$.</p>`,
      answer: String.raw`$\overline{BD} = 6\text{ cm}$, $\overline{DC} = 10\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Per il <strong>teorema della bisettrice</strong>:
  $$\frac{\overline{BD}}{\overline{DC}} = \frac{\overline{AB}}{\overline{AC}} = \frac{9}{15} = \frac{3}{5}.$$</li>
  <li>Poniamo $\overline{BD} = 3u$ e $\overline{DC} = 5u$. Poiché $\overline{BD} + \overline{DC} = \overline{BC} = 16\text{ cm}$:
  $$3u + 5u = 8u = 16 \implies u = 2\text{ cm}.$$</li>
  <li>Quindi $\overline{BD} = 3 \times 2 = 6\text{ cm}$ e $\overline{DC} = 5 \times 2 = 10\text{ cm}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In un triangolo $ABC$ di area $108\text{ cm}^2$, si prendono il punto $D$ sul lato $AB$ e il punto $E$ sul lato $AC$ tali che $DE \parallel BC$ e $\overline{AD} = 2\,\overline{DB}$. Qual è l'area del <strong>trapezio $DBCE$</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$36\text{ cm}^2$` },
        { label: "B", text: String.raw`$48\text{ cm}^2$` },
        { label: "C", text: String.raw`$60\text{ cm}^2$` },
        { label: "D", text: String.raw`$72\text{ cm}^2$` },
        { label: "E", text: String.raw`$81\text{ cm}^2$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Attenzione a tradurre bene $\overline{AD} = 2\,\overline{DB}$: se $DB = u$, allora $AD = 2u$ e il lato intero è $AB = 2u + u = 3u$. Quindi il rapporto di similitudine tra $\triangle ADE$ e $\triangle ABC$ è:</p>
$$k = \frac{\overline{AD}}{\overline{AB}} = \frac{2}{3}.$$
<p>Il rapporto tra le aree è $k^2 = \dfrac{4}{9}$, perciò:</p>
$$\mathcal{A}(ADE) = \frac{4}{9} \times 108 = 4 \times 12 = 48\text{ cm}^2.$$
<p>Infine l'area del trapezio $DBCE$ si ricava per differenza:</p>
$$\mathcal{A}(DBCE) = 108 - 48 = 60\text{ cm}^2.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($48\text{ cm}^2$):</strong> è l'area del <em>triangolo</em> $ADE$, non del trapezio richiesto!</li>
    <li><strong>A ($36\text{ cm}^2$):</strong> è ciò che si ottiene usando il rapporto lineare $k = \frac{2}{3}$ al posto di $k^2$: $108 - 72 = 36$.</li>
    <li><strong>D ($72\text{ cm}^2$):</strong> è $\frac{2}{3} \cdot 108$ (dimentica di elevare $k$ al quadrato).</li>
    <li><strong>E ($81\text{ cm}^2$):</strong> corrisponde a $\frac{3}{4} \cdot 108$ (confusione con il caso dei punti medi, dove $1 - \frac{1}{4} = \frac{3}{4}$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Due rettangoli sono simili. La lunghezza della diagonale del primo è $25\%$ maggiore di quella del secondo. Di quale percentuale l'area del primo rettangolo supera l'area del secondo?</p>`,
      options: [
        { label: "A", text: String.raw`$25\%$` },
        { label: "B", text: String.raw`$50\%$` },
        { label: "C", text: String.raw`$56{,}25\%$` },
        { label: "D", text: String.raw`$62{,}5\%$` },
        { label: "E", text: String.raw`$156{,}25\%$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Poiché la diagonale è una grandezza lineare, un aumento del $25\%$ significa che il rapporto di similitudine è:</p>
$$k = 1 + 0{,}25 = 1{,}25 = \frac{5}{4}.$$
<p>Il rapporto tra le aree è il quadrato di $k$:</p>
$$k^2 = \left(\frac{5}{4}\right)^2 = \frac{25}{16} = 1{,}5625.$$
<p>Quindi l'area del primo è il $156{,}25\%$ di quella del secondo, il che equivale a un <strong>aumento percentuale</strong> pari a:</p>
$$156{,}25\% - 100\% = 56{,}25\%.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($25\%$):</strong> errore di chi confonde rapporto lineare $k$ e rapporto superficiale $k^2$.</li>
    <li><strong>B ($50\%$):</strong> errore di chi raddoppia la percentuale ($2 \times 25\%$) trascurando il termine quadratico $(0{,}25)^2 = 0{,}0625$.</li>
    <li><strong>E ($156{,}25\%$):</strong> è il <em>valore percentuale finale</em> rispetto al secondo rettangolo, non la percentuale di cui lo <em>supera</em> (aumento)!</li>
    <li><strong>D ($62{,}5\%$):</strong> valore errato da cattiva moltiplicazione di $1{,}25^2$.</li>
  </ul>
</div>
`
    }
  ]
};
