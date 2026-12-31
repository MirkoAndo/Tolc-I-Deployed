window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-03"] = {
  id: "m3-03",
  sections: {
    intro: String.raw`
<p>Questa è la lezione ponte che trasforma la chimica qualitativa in una scienza di precisione: il <strong>concetto di mole</strong>, il <strong>numero di Avogadro ($N_A$)</strong> e la <strong>massa molare ($M$)</strong>.</p>
<p>Non possiamo contare uno a uno i miliardi di miliardi di atomi contenuti in un granello di sale, né possiamo leggere le masse in unità atomiche ($\text{u}$) sulla bilancia del laboratorio. La <strong>mole</strong> è il «traduttore universale» tra il mondo microscopico (atomi, molecole, ioni) e il mondo macroscopico (grammi, litri). Nel TOLC-I è praticamente garantito incontrare uno o più quesiti su conversioni grammi–moli–particelle, formula minima o volume molare dei gas in condizioni STP.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Comprendere il significato operativo della <strong>mole ($\text{mol}$)</strong> e della <strong>costante di Avogadro</strong> ($N_A = 6{,}022 \times 10^{23}\text{ mol}^{-1}$).</li>
  <li>Calcolare correttamente la <strong>massa molecolare relativa</strong> ($\text{u}$) e la <strong>massa molare</strong> ($M$, in $\text{g/mol}$) di qualsiasi composto ionico o molecolare.</li>
  <li>Eseguire senza errori conversioni tra <strong>massa ($m$), moli ($n$), numero di molecole/unità formula ($N$)</strong> e <strong>numero di atomi</strong> contenuti in un campione.</li>
  <li>Determinare la <strong>composizione percentuale in massa</strong>, la <strong>formula minima</strong> e la <strong>formula molecolare</strong> dai dati analitici.</li>
  <li>Applicare il <strong>volume molare dei gas ideali in condizioni STP</strong> ($V_m = 22{,}4\text{ L/mol}$ a $0\,^\circ\text{C}$ e $1\text{ atm}$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m1-02">1.2 — Struttura dell'atomo</a> occorre l'unità di massa atomica ($\text{u}$) e la massa atomica relativa media $A_r$; da <a href="#lesson/m3-01">3.1 — Formule chimiche</a> il conteggio esatto degli atomi con pedici e parentesi, e la distinzione formula minima/molecolare.</p>
`,
    theory: String.raw`
<h3>1. La mole: la «dozzina» dei chimici</h3>
<p>Nella vita quotidiana raggruppiamo oggetti in quantità comode: $1$ paio $= 2$, $1$ dozzina $= 12$, $1$ risma di carta $= 500$. In chimica gli atomi sono così piccoli che serve un raggruppamento gigantesco: la <strong>mole ($\text{mol}$)</strong>, una delle $7$ unità fondamentali del Sistema Internazionale.</p>
<p>Una mole di qualsiasi specie chimica (atomi, molecole, ioni, elettroni) contiene esattamente lo stesso numero di entità elementari: il <strong>numero di Avogadro</strong> ($N_A \approx \mathbf{6{,}022 \times 10^{23}\text{ mol}^{-1}}$; dal 2019 la costante è fissata esattamente a $6{,}02214076 \times 10^{23}\text{ mol}^{-1}$). Così come una dozzina di uova e una dozzina di mele contengono entrambe $12$ oggetti ma hanno <em>masse molto diverse</em>, $1\text{ mol}$ di $\text{H}_2$ e $1\text{ mol}$ di $\text{O}_2$ contengono entrambe $6{,}022 \times 10^{23}$ molecole, ma pesano rispettivamente $2{,}0\text{ g}$ e $32{,}0\text{ g}$.</p>

<h3>2. Massa atomica, massa molecolare e massa molare ($M$)</h3>
<p>La <strong>massa molecolare relativa</strong> ($MM$, o massa formula $MF$ per i composti ionici) si calcola sommando le masse atomiche relative di tutti gli atomi presenti nella formula, espressa in unità di massa atomica ($\text{u}$). Per esempio, per l'acqua $\text{H}_2\text{O}$: $MM = 2 \cdot 1{,}008 + 15{,}999 \approx \mathbf{18{,}0\text{ u}}$.</p>
<p>La <strong>massa molare ($M$)</strong> è la massa in <strong>grammi di esattamente $1$ mole</strong> della sostanza, e si misura in <strong>$\text{g/mol}$</strong>. La genialità della scelta di $N_A$ consiste nel fatto che il valore numerico di $M$ (in $\text{g/mol}$) <em>coincide esattamente</em> con il valore numerico della massa atomica/molecolare relativa (in $\text{u}$):</p>
<ul>
  <li>$1$ atomo di $\text{C}$ pesa $12{,}0\text{ u}$ $\Longleftrightarrow$ $1\text{ mol}$ di $\text{C}$ pesa <strong>$12{,}0\text{ g}$</strong> ($M = 12{,}0\text{ g/mol}$).</li>
  <li>$1$ molecola di $\text{H}_2\text{O}$ pesa $18{,}0\text{ u}$ $\Longleftrightarrow$ $1\text{ mol}$ di $\text{H}_2\text{O}$ pesa <strong>$18{,}0\text{ g}$</strong> ($M = 18{,}0\text{ g/mol}$).</li>
  <li>$1$ molecola di $\text{O}_2$ pesa $32{,}0\text{ u}$ $\Longleftrightarrow$ $1\text{ mol}$ di $\text{O}_2$ pesa <strong>$32{,}0\text{ g}$</strong> ($M = 32{,}0\text{ g/mol}$).</li>
</ul>

<h3>3. Moli come ponte tra massa, particelle e volume dei gas</h3>
<p>Il numero di moli ($n$) è sempre il nodo centrale di ogni calcolo chimico:</p>
<ul>
  <li><strong>Da massa a moli (e viceversa):</strong> $n = \dfrac{m}{M} \iff m = n \cdot M$.</li>
  <li><strong>Da moli a numero di entità (molecole, atomi o ioni):</strong> $N = n \cdot N_A \iff n = \dfrac{N}{N_A}$. <em>Attenzione cruciale:</em> se ti chiedono il numero di <strong>atomi totali</strong> in $1\text{ mol}$ di $\text{CO}_2$, la risposta <em>non</em> è $N_A$, bensì $3 \cdot N_A$ (poiché ogni molecola $\text{CO}_2$ contiene $1\ \text{C} + 2\ \text{O} = 3$ atomi!).</li>
  <li><strong>Per i gas ideali in condizioni standard STP ($T = 0\,^\circ\text{C} = 273{,}15\text{ K}$, $P = 1\text{ atm}$):</strong> per la <em>legge di Avogadro</em>, volumi uguali di gas diversi nelle stesse condizioni di $T$ e $P$ contengono lo stesso numero di molecole (quindi le stesse moli!). Una mole di <em>qualsiasi</em> gas ideale in condizioni STP occupa il <strong>volume molare $V_m = 22{,}4\text{ L/mol}$</strong> (quindi $n = \dfrac{V}{22{,}4}$). In condizioni diverse si usa l'equazione di stato dei gas perfetti $PV = nRT$ ($R = 0{,}0821\text{ L}\cdot\text{atm/(mol}\cdot\text{K)}$).</li>
</ul>

<h3>4. Composizione percentuale, formula minima e formula molecolare</h3>
<p>Conoscendo la massa molare, possiamo determinare la <strong>percentuale in massa</strong> di ogni elemento in un composto, oppure fare il percorso inverso (tipico problema analitico TOLC-I): trovare la <strong>formula minima</strong> partendo dalle percentuali in massa seguendo 4 passi standard:</p>
<ol>
  <li>Immagina un campione da <strong>$100\text{ g}$</strong>: così ogni percentuale diventa direttamente una massa in grammi.</li>
  <li>Converti ogni massa in <strong>moli</strong> dividendo per la massa atomica dell'elemento ($n_i = m_i / M_i$).</li>
  <li>Dividi tutte le moli così ottenute per la <strong>mole più piccola</strong> per ricavare i rapporti relativi.</li>
  <li>Se compaiono decimali come $\cdot{,}5$, $\cdot{,}33$ o $\cdot{,}25$, moltiplica <em>tutti</em> i numeri rispettivamente per $2$, $3$ o $4$ per ottenere interi.</li>
</ol>
<p>Per passare infine dalla formula minima alla <strong>formula molecolare</strong>, se si conosce la massa molare reale $M_{\text{reale}}$ del composto, si calcola il fattore intero $k = \dfrac{M_{\text{reale}}}{M_{\text{minima}}}$ e si moltiplicano tutti i pedici della formula minima per $k$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Mole ($\text{mol}$) e costante di Avogadro ($N_A$)</div>
  <p>La <strong>mole</strong> è l'unità SI di quantità di sostanza: rappresenta la quantità che contiene esattamente $N_A = 6{,}02214076 \times 10^{23}$ entità elementari (atomi, molecole, ioni, unità formula o elettroni). Si approssima di norma a <strong>$6{,}02 \times 10^{23}\text{ mol}^{-1}$</strong>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Massa molare ($M$)</div>
  <p>Rapporto tra la massa di un campione puro e il numero di moli contenute: $M = \dfrac{m}{n}$, espressa in <strong>$\text{g/mol}$</strong> (o $\text{kg/mol}$ nel SI). Numericamente coincide con la massa atomica o molecolare relativa espressa in $\text{u}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Volume molare ($V_m$) e principio di Avogadro</div>
  <p>Volume occupato da $1$ mole di un gas ideale a temperatura e pressione fissate. In condizioni standard <strong>STP</strong> ($0\,^\circ\text{C} = 273\text{ K}$, $P = 1\text{ atm}$), vale <strong>$V_m = 22{,}4\text{ L/mol}$</strong> (indipendentemente dalla massa molare o dalla natura chimica del gas!).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Le quattro equazioni fondamentali della mole</div>
  $$n = \frac{m}{M} \qquad\quad n = \frac{N}{N_A} \qquad\quad n = \frac{V_{\text{gas, STP}}}{22{,}4\text{ L/mol}} \qquad\quad PV = nRT$$
  <ul>
    <li><strong>$m$</strong> in $\text{g}$, <strong>$M$</strong> in $\text{g/mol}$, <strong>$N_A \approx 6{,}02 \times 10^{23}\text{ mol}^{-1}$</strong>.</li>
    <li><strong>$R = 0{,}0821\text{ L}\cdot\text{atm/(mol}\cdot\text{K)}$</strong> (con $P$ in $\text{atm}$, $V$ in $\text{L}$, $T$ in $\text{K}$!).</li>
    <li><strong>Densità di un gas ideale in STP:</strong> $\rho_{\text{gas, STP}} = \dfrac{M}{22{,}4\text{ L/mol}}$ (in $\text{g/L}$).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Composizione percentuale in massa e fattore moltiplicativo</div>
  $$\%\text{E} = \frac{k_{\text{E}} \cdot M_{\text{E}}}{M_{\text{composto}}} \times 100\% \qquad\qquad k = \frac{M_{\text{molecolare}}}{M_{\text{minima}}} \in \mathbb{N}^+$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Sostanza ($1{,}0\text{ mol}$)</th>
        <th>Massa molare $M$</th>
        <th>Numero di molecole / u.f.</th>
        <th>Numero di atomi totali</th>
        <th>Volume (STP, se gas)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Elio ($\text{He}$)</td>
        <td>$4{,}0\text{ g/mol}$</td>
        <td>$N_A$</td>
        <td>$1 \cdot N_A$</td>
        <td>$22{,}4\text{ L}$</td>
      </tr>
      <tr>
        <td>Idrogeno ($\text{H}_2$)</td>
        <td>$2{,}0\text{ g/mol}$</td>
        <td>$N_A$</td>
        <td>$2 \cdot N_A$</td>
        <td>$22{,}4\text{ L}$</td>
      </tr>
      <tr>
        <td>Anidride carbonica ($\text{CO}_2$)</td>
        <td>$44{,}0\text{ g/mol}$</td>
        <td>$N_A$</td>
        <td>$3 \cdot N_A$</td>
        <td>$22{,}4\text{ L}$</td>
      </tr>
      <tr>
        <td>Acqua ($\text{H}_2\text{O}_{(l)}$)</td>
        <td>$18{,}0\text{ g/mol}$</td>
        <td>$N_A$</td>
        <td>$3 \cdot N_A$</td>
        <td><em>Non è un gas!</em> ($0{,}018\text{ L}$)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché la massa molare in $\text{g/mol}$ coincide numericamente con la massa atomica in $\text{u}$?</div>
  <p>Ricordando dalla lezione 1.2 che $1\text{ u} \approx 1{,}66054 \times 10^{-24}\text{ g}$, calcoliamo la massa di $1\text{ mol}$ di atomi di $\text{}^{12}\text{C}$ (ciascuno di massa esattamente $12\text{ u}$):</p>
  $$m(1\text{ mol di }{}^{12}\text{C}) = 12\text{ u} \cdot N_A = 12 \cdot (1{,}66054 \times 10^{-24}\text{ g}) \cdot (6{,}02214 \times 10^{23}) = 12 \cdot 1{,}0000\text{ g} = 12{,}00\text{ g}.$$
  <p>Infatti il numero di Avogadro è precisamente il <strong>fattore di conversione reciproco del grammo in unità di massa atomica</strong>: $N_A \cdot (1\text{ u}) = 1\text{ g}$.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Da dove nasce il valore $V_m = 22{,}4\text{ L/mol}$?</div>
  <p>Applicando l'equazione di stato dei gas perfetti $PV = nRT$ con $n = 1{,}00\text{ mol}$, $P = 1{,}00\text{ atm}$, $T = 0\,^\circ\text{C} = 273{,}15\text{ K}$ e $R = 0{,}08206\text{ L}\cdot\text{atm/(mol}\cdot\text{K)}$:</p>
  $$V_m = \frac{nRT}{P} = \frac{1{,}00 \cdot 0{,}08206 \cdot 273{,}15}{1{,}00} \approx \mathbf{22{,}41\text{ L/mol}}.$$
  <p><em>Nota importante:</em> alcuni standard IUPAC moderni definiscono STP a $1\text{ bar}$ ($V_m = 22{,}7\text{ L/mol}$), mentre nei testi italiani e nel TOLC-I si utilizza quasi universalmente $1\text{ atm} \implies \mathbf{22{,}4\text{ L/mol}}$.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Conversioni grammi $\to$ moli $\to$ molecole $\to$ atomi</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quante moli, quante molecole e quanti atomi di ossigeno sono contenuti in $88{,}0\text{ g}$ di $\text{CO}_2$? ($M_{\text{C}} = 12\text{ g/mol}$, $M_{\text{O}} = 16\text{ g/mol}$.) </p>
    <ol class="step-list">
      <li><strong>Massa molare di $\text{CO}_2$:</strong> $M = 12 + 2 \cdot 16 = \mathbf{44{,}0\text{ g/mol}}$.</li>
      <li><strong>Numero di moli:</strong> $n = \dfrac{m}{M} = \dfrac{88{,}0}{44{,}0} = \mathbf{2{,}00\text{ mol}}$.</li>
      <li><strong>Numero di molecole di $\text{CO}_2$:</strong> $N_{\text{mol}} = n \cdot N_A = 2{,}00 \cdot 6{,}02 \times 10^{23} = \mathbf{1{,}204 \times 10^{24}}$ molecole.</li>
      <li><strong>Numero di atomi di ossigeno:</strong> ogni molecola contiene <strong>$2$ atomi di $\text{O}$</strong>, quindi:
      $$N_{\text{O}} = 2 \cdot N_{\text{mol}} = 4{,}00 \cdot N_A = \mathbf{2{,}408 \times 10^{24}}\text{ atomi di O}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Determinazione di formula minima e formula molecolare</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un composto organico contiene il $40{,}0\%$ di carbonio, il $6{,}7\%$ di idrogeno e il $53{,}3\%$ di ossigeno in massa. Sapendo che la sua massa molare sperimentale è $180\text{ g/mol}$, determina la formula minima e la formula molecolare. ($M_{\text{C}}=12,\ M_{\text{H}}=1,\ M_{\text{O}}=16$.)</p>
    <ol class="step-list">
      <li><strong>Base $100\text{ g}$ e calcolo moli:</strong>
        <ul>
          <li>$n_{\text{C}} = 40{,}0 / 12 = 3{,}33\text{ mol}$</li>
          <li>$n_{\text{H}} = 6{,}7 / 1 = 6{,}70\text{ mol}$</li>
          <li>$n_{\text{O}} = 53{,}3 / 16 = 3{,}33\text{ mol}$</li>
        </ul>
      </li>
      <li><strong>Dividiamo per il valore minimo ($3{,}33$):</strong> $\text{C}: 1{,}00$, $\text{H}: 2{,}01 \approx 2$, $\text{O}: 1{,}00$. La <strong>formula minima è $\text{CH}_2\text{O}$</strong>.</li>
      <li><strong>Massa molare della formula minima:</strong> $M_{\text{min}} = 12 + 2(1) + 16 = 30\text{ g/mol}$.</li>
      <li><strong>Fattore moltiplicativo:</strong> $k = \dfrac{M_{\text{reale}}}{M_{\text{min}}} = \dfrac{180}{30} = 6$.</li>
      <li>Moltiplicando tutti i pedici per $6$ otteniamo la <strong>formula molecolare $\text{C}_6\text{H}_{12}\text{O}_6$</strong> (glucosio!).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto di massa, volume e numero di molecole in STP</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due palloni identici da $11{,}2\text{ L}$ ciascuno, entrambi in condizioni STP ($0\,^\circ\text{C}$, $1\text{ atm}$), contengono rispettivamente $\text{O}_2$ ($M=32$) e $\text{CH}_4$ ($M=16$). Determina per ciascuno: (a) le moli; (b) il numero di molecole; (c) il numero totale di atomi; (d) la massa in grammi.</p>
    <ol class="step-list">
      <li><strong>(a) Moli:</strong> entrambi occupano $11{,}2\text{ L}$ in STP $\implies n = \dfrac{11{,}2}{22{,}4} = \mathbf{0{,}50\text{ mol}}$ per ciascun gas!</li>
      <li><strong>(b) Numero di molecole:</strong> avendo le stesse moli, contengono lo <strong>stesso numero di molecole</strong>: $0{,}50 \cdot N_A = 3{,}01 \times 10^{23}$.</li>
      <li><strong>(c) Numero totale di atomi:</strong> qui differiscono! $\text{O}_2$ ha $2$ atomi/molecola $\implies 1{,}0\,N_A$ atomi; $\text{CH}_4$ ha $5$ atomi/molecola ($1\text{ C}+4\text{ H}$) $\implies \mathbf{2{,}5\,N_A}$ atomi!</li>
      <li><strong>(d) Massa:</strong> $m(\text{O}_2) = 0{,}50 \cdot 32 = \mathbf{16\text{ g}}$; $m(\text{CH}_4) = 0{,}50 \cdot 16 = \mathbf{8\text{ g}}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 205" width="720" height="205" role="img" aria-label="Schema centrale della mole come ponte di conversione tra massa in grammi, numero di particelle e volume di gas in STP">
    <defs>
      <marker id="arr-mol" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#c9d1d9"></path>
      </marker>
    </defs>

    <!-- Central Mole hub -->
    <rect x="275" y="72" width="170" height="62" rx="10" fill="rgba(63,185,80,0.2)" stroke="#3fb950" stroke-width="2.4"></rect>
    <text x="360" y="99" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#3fb950" text-anchor="middle">MOLI (n)</text>
    <text x="360" y="119" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">unità centrale del calcolo</text>

    <!-- Left node: Mass -->
    <rect x="22" y="72" width="150" height="62" rx="8" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="97" y="99" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="middle">MASSA (m)</text>
    <text x="97" y="118" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">grammi (g)</text>

    <!-- Arrows Mass <-> Mole -->
    <line x1="176" y1="90" x2="269" y2="90" stroke="#c9d1d9" stroke-width="1.8" marker-end="url(#arr-mol)"></line>
    <text x="224" y="82" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">÷ M</text>
    <line x1="271" y1="116" x2="178" y2="116" stroke="#c9d1d9" stroke-width="1.8" marker-end="url(#arr-mol)"></line>
    <text x="224" y="133" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">× M</text>

    <!-- Right node: Particles -->
    <rect x="548" y="72" width="150" height="62" rx="8" fill="rgba(227,179,65,0.16)" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="623" y="99" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e3b341" text-anchor="middle">PARTICELLE (N)</text>
    <text x="623" y="118" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">molecole / ioni / u.f.</text>

    <!-- Arrows Mole <-> Particles -->
    <line x1="450" y1="90" x2="542" y2="90" stroke="#c9d1d9" stroke-width="1.8" marker-end="url(#arr-mol)"></line>
    <text x="496" y="82" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">× Nₐ</text>
    <line x1="544" y1="116" x2="452" y2="116" stroke="#c9d1d9" stroke-width="1.8" marker-end="url(#arr-mol)"></line>
    <text x="496" y="133" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">÷ Nₐ</text>

    <!-- Bottom node: Gas Volume STP -->
    <rect x="255" y="160" width="210" height="36" rx="8" fill="rgba(210,168,255,0.16)" stroke="#d2a8ff" stroke-width="1.8"></rect>
    <text x="360" y="182" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">VOLUME GAS STP (L) · solo gas!</text>

    <!-- Arrows Mole <-> Volume -->
    <line x1="335" y1="136" x2="335" y2="156" stroke="#c9d1d9" stroke-width="1.6" marker-end="url(#arr-mol)"></line>
    <text x="323" y="151" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#d2a8ff" text-anchor="end">× 22,4</text>
    <line x1="385" y1="158" x2="385" y2="138" stroke="#c9d1d9" stroke-width="1.6" marker-end="url(#arr-mol)"></line>
    <text x="397" y="151" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#d2a8ff" text-anchor="start">÷ 22,4</text>

    <!-- Top note -->
    <text x="360" y="34" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">La «Mappa della Mole» per tutte le conversioni</text>
    <text x="360" y="53" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">Nₐ = 6,022 × 10²³ mol⁻¹  ·  Per gli ATOMI totali moltiplica infine per il n° atomi/molecola</text>
  </svg>
  <div class="visual-caption">Figura 1 — Schema mnemonico centrale: per convertire qualsiasi grandezza in un'altra, passa sempre attraverso il numero di moli $n$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 175" width="720" height="175" role="img" aria-label="Confronto visivo della legge di Avogadro: tre recipienti da 22,4 L in STP contenenti 1 mol di He, O2 e CO2 hanno stesso numero di molecole ma masse e atomi diversi">
    <!-- Box 1: He -->
    <rect x="30" y="20" width="200" height="135" rx="8" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="130" y="44" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="middle">1 mol He — 22,4 L</text>
    <g fill="#58a6ff">
      <circle cx="80" cy="82" r="5"></circle><circle cx="135" cy="70" r="5"></circle>
      <circle cx="178" cy="92" r="5"></circle><circle cx="105" cy="106" r="5"></circle>
    </g>
    <text x="130" y="131" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">Nₐ particelle · 1·Nₐ atomi</text>
    <text x="130" y="146" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">Massa: 4,0 g</text>

    <!-- Box 2: O2 -->
    <rect x="260" y="20" width="200" height="135" rx="8" fill="#1c2128" stroke="#39c5cf" stroke-width="1.8"></rect>
    <text x="360" y="44" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#39c5cf" text-anchor="middle">1 mol O₂ — 22,4 L</text>
    <g fill="#39c5cf">
      <circle cx="305" cy="80" r="4.5"></circle><circle cx="315" cy="80" r="4.5"></circle>
      <circle cx="362" cy="69" r="4.5"></circle><circle cx="372" cy="69" r="4.5"></circle>
      <circle cx="403" cy="92" r="4.5"></circle><circle cx="413" cy="92" r="4.5"></circle>
      <circle cx="332" cy="106" r="4.5"></circle><circle cx="342" cy="106" r="4.5"></circle>
    </g>
    <text x="360" y="131" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">Nₐ molecole · 2·Nₐ atomi</text>
    <text x="360" y="146" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">Massa: 32,0 g</text>

    <!-- Box 3: CO2 -->
    <rect x="490" y="20" width="200" height="135" rx="8" fill="#1c2128" stroke="#f78166" stroke-width="1.8"></rect>
    <text x="590" y="44" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">1 mol CO₂ — 22,4 L</text>
    <g>
      <circle cx="534" cy="80" r="3.8" fill="#f78166"></circle><circle cx="542" cy="80" r="4.2" fill="#9aa4b2"></circle><circle cx="550" cy="80" r="3.8" fill="#f78166"></circle>
      <circle cx="590" cy="69" r="3.8" fill="#f78166"></circle><circle cx="598" cy="69" r="4.2" fill="#9aa4b2"></circle><circle cx="606" cy="69" r="3.8" fill="#f78166"></circle>
      <circle cx="632" cy="92" r="3.8" fill="#f78166"></circle><circle cx="640" cy="92" r="4.2" fill="#9aa4b2"></circle><circle cx="648" cy="92" r="3.8" fill="#f78166"></circle>
      <circle cx="560" cy="106" r="3.8" fill="#f78166"></circle><circle cx="568" cy="106" r="4.2" fill="#9aa4b2"></circle><circle cx="576" cy="106" r="3.8" fill="#f78166"></circle>
    </g>
    <text x="590" y="131" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">Nₐ molecole · 3·Nₐ atomi</text>
    <text x="590" y="146" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">Massa: 44,0 g</text>
  </svg>
  <div class="visual-caption">Figura 2 — Principio di Avogadro in STP ($0\,^\circ\text{C}$, $1\text{ atm}$): tre gas diversi in $22{,}4\text{ L}$ contengono lo stesso numero di molecole ($N_A$), ma possiedono massa e numero totale di atomi diversi.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare $M = 16\text{ g/mol}$ per l'ossigeno gassoso ($\text{O}_2$) invece di $32\text{ g/mol}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$32\text{ g}$ di ossigeno molecolare corrispondono a $32 / 16 = 2$ moli di $\text{O}_2$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'ossigeno gassoso (come $\text{H}_2, \text{N}_2, \text{F}_2, \text{Cl}_2, \text{Br}_2, \text{I}_2$) è <strong>biatomico</strong>! La massa molare di $\text{O}_2$ è $2 \cdot 16 = 32\text{ g/mol}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> memorizza le $7$ molecole biatomiche elementari («<strong>HOFBrINCl</strong>»): $\text{H}_2, \text{O}_2, \text{F}_2, \text{Br}_2, \text{I}_2, \text{N}_2, \text{Cl}_2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Applicare il volume molare $22{,}4\text{ L/mol}$ ai liquidi o ai solidi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$1\text{ mol}$ di acqua liquida a $0\,^\circ\text{C}$ occupa $22{,}4\text{ L}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $22{,}4\text{ L/mol}$ vale <strong>esclusivamente per i gas</strong> in condizioni STP! Un liquido ha densità circa mille volte maggiore: $1\text{ mol}$ ($18\text{ g}$) di acqua liquida occupa appena $18\text{ mL}$ ($0{,}018\text{ L}$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per solidi e liquidi converti il volume in massa usando la <strong>densità</strong> ($m = \rho \cdot V$), poi dividi per $M$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere numero di molecole con numero di atomi totali</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «In $1\text{ mol}$ di $\text{H}_2\text{O}$ ci sono $6{,}02 \times 10^{23}$ atomi».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ci sono $6{,}02 \times 10^{23}$ <em>molecole</em> di $\text{H}_2\text{O}$, ma ogni molecola è composta da $3$ atomi ($2\ \text{H} + 1\ \text{O}$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> leggi sempre attentamente la domanda: «molecole» $\to n \cdot N_A$; «atomi totali» $\to n \cdot N_A \cdot (\text{atomi per molecola})$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il peso molecolare ($\text{u}$) con il peso in grammi di una singola molecola</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Una singola molecola di glucosio pesa $180\text{ g}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $180\text{ g}$ è la massa di una <em>mole</em> ($6{,}02 \times 10^{23}$ molecole). Una singola molecola pesa $180\text{ u} \approx \dfrac{180}{6{,}02 \times 10^{23}}\text{ g} \approx 3 \times 10^{-22}\text{ g}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre le unità di misura: $\text{u}$ per la singola particella, $\text{g/mol}$ per una mole.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Mole e Avogadro:</strong> $1\text{ mol} = N_A \approx 6{,}022 \times 10^{23}$ entità elementari.</li>
    <li><strong>Massa molare ($M$):</strong> numericamente uguale alla massa atomica/molecolare in $\text{u}$, ma espressa in $\text{g/mol}$. Ricorda i $7$ elementi biatomici ($\text{H}_2, \text{N}_2, \text{O}_2, \text{F}_2, \text{Cl}_2, \text{Br}_2, \text{I}_2$).</li>
    <li><strong>Relazioni chiave:</strong> $n = \dfrac{m}{M} = \dfrac{N}{N_A} = \dfrac{V_{\text{STP}}}{22{,}4}$ (con $V_m = 22{,}4\text{ L/mol}$ valido <strong>solo per i gas</strong> in STP).</li>
    <li><strong>Molecole vs atomi:</strong> $N_{\text{atomi}} = (\text{atomi/molecola}) \cdot n \cdot N_A$.</li>
    <li><strong>Formula minima e molecolare:</strong> base $100\text{ g} \to$ moli $\to$ dividi per il minimo $\to$ interi; poi $k = M_{\text{reale}} / M_{\text{min}}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola la massa molare ($M$, in $\text{g/mol}$) dei seguenti composti (masse atomiche: $\text{H}=1,\ \text{C}=12,\ \text{N}=14,\ \text{O}=16,\ \text{Na}=23,\ \text{S}=32,\ \text{Ca}=40$): (a) $\text{NaOH}$; (b) $\text{H}_2\text{SO}_4$; (c) $\text{Ca(NO}_3)_2$; (d) $\text{CH}_3\text{COOH}$.</p>`,
      answer: String.raw`(a) $40\text{ g/mol}$; (b) $98\text{ g/mol}$; (c) $164\text{ g/mol}$; (d) $60\text{ g/mol}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $\text{NaOH}$:</strong> $23 + 16 + 1 = \mathbf{40\text{ g/mol}}$.</li>
  <li><strong>(b) $\text{H}_2\text{SO}_4$:</strong> $2(1) + 32 + 4(16) = 2 + 32 + 64 = \mathbf{98\text{ g/mol}}$.</li>
  <li><strong>(c) $\text{Ca(NO}_3)_2$:</strong> $40 + 2\cdot[14 + 3(16)] = 40 + 2(62) = \mathbf{164\text{ g/mol}}$.</li>
  <li><strong>(d) $\text{CH}_3\text{COOH}$ ($\text{C}_2\text{H}_4\text{O}_2$):</strong> $2(12) + 4(1) + 2(16) = 24 + 4 + 32 = \mathbf{60\text{ g/mol}}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Quante moli sono presenti in: (a) $49\text{ g}$ di $\text{H}_2\text{SO}_4$ ($M=98$); (b) $5{,}6\text{ L}$ di $\text{N}_2$ gassoso in condizioni STP; (c) $3{,}01 \times 10^{22}$ molecole di $\text{H}_2\text{O}$?</p>`,
      answer: String.raw`(a) $0{,}50\text{ mol}$; (b) $0{,}25\text{ mol}$; (c) $0{,}050\text{ mol}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a):</strong> $n = \dfrac{49}{98} = \mathbf{0{,}50\text{ mol}}$.</li>
  <li><strong>(b):</strong> $n = \dfrac{5{,}6}{22{,}4} = \mathbf{0{,}25\text{ mol}}$.</li>
  <li><strong>(c):</strong> $n = \dfrac{3{,}01 \times 10^{22}}{6{,}02 \times 10^{23}} = 0{,}5 \times 10^{-1} = \mathbf{0{,}050\text{ mol}}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un idrocarburo gassoso contiene l'$85{,}7\%$ in massa di carbonio e il $14{,}3\%$ di idrogeno. In condizioni STP la sua densità è $\rho = 1{,}875\text{ g/L}$. Determina la massa molare, la formula minima e la formula molecolare del composto. ($\text{C}=12,\ \text{H}=1$.)</p>`,
      answer: String.raw`$M = 42\text{ g/mol}$; formula minima $\text{CH}_2$; formula molecolare $\text{C}_3\text{H}_6$ (propene).`,
      solution: String.raw`
<ol>
  <li><strong>Massa molare dalla densità STP:</strong> $M = \rho \cdot V_m = 1{,}875\text{ g/L} \cdot 22{,}4\text{ L/mol} = \mathbf{42{,}0\text{ g/mol}}$.</li>
  <li><strong>Formula minima (su $100\text{ g}$):</strong>
  $$n_{\text{C}} = \frac{85{,}7}{12} \approx 7{,}14\text{ mol}, \qquad n_{\text{H}} = \frac{14{,}3}{1} = 14{,}3\text{ mol}.$$
  Dividendo per $7{,}14$: rapporto $\text{C}:\text{H} = 1 : 2 \implies$ <strong>formula minima $\text{CH}_2$</strong> ($M_{\text{min}} = 14\text{ g/mol}$).</li>
  <li><strong>Formula molecolare:</strong> $k = \dfrac{42}{14} = 3 \implies \mathbf{\text{C}_3\text{H}_6}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Calcola la massa in grammi di una singola molecola di $\text{NH}_3$ e la massa percentuale di azoto ($\text{N}$) presente nell'ammoniaca. ($M_{\text{N}}=14,\ M_{\text{H}}=1$.)</p>`,
      answer: String.raw`Massa singola molecola $\approx 2{,}82 \times 10^{-23}\text{ g}$; $\%\text{N} \approx 82{,}4\%$.`,
      solution: String.raw`
<ol>
  <li><strong>Massa molare:</strong> $M(\text{NH}_3) = 14 + 3(1) = 17\text{ g/mol}$.</li>
  <li><strong>Massa di $1$ molecola:</strong>
  $$m_1 = \frac{M}{N_A} = \frac{17\text{ g/mol}}{6{,}022 \times 10^{23}\text{ mol}^{-1}} \approx \mathbf{2{,}82 \times 10^{-23}\text{ g}}.$$</li>
  <li><strong>Percentuale in massa di azoto:</strong>
  $$\%\text{N} = \frac{14}{17} \times 100\% \approx \mathbf{82{,}4\%}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra i seguenti campioni contiene il <strong>maggior numero totale di atomi</strong>? ($A_r$: $\text{H}=1,\ \text{He}=4,\ \text{C}=12,\ \text{N}=14,\ \text{O}=16$.)</p>`,
      options: [
        { label: "A", text: String.raw`$4{,}0\text{ g}$ di elio ($\text{He}$)` },
        { label: "B", text: String.raw`$16{,}0\text{ g}$ di ossigeno gassoso ($\text{O}_2$)` },
        { label: "C", text: String.raw`$14{,}0\text{ g}$ di azoto gassoso ($\text{N}_2$)` },
        { label: "D", text: String.raw`$8{,}0\text{ g}$ di metano ($\text{CH}_4$)` },
        { label: "E", text: String.raw`$22{,}0\text{ g}$ di anidride carbonica ($\text{CO}_2$)` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Calcoliamo per ogni campione le <strong>moli di atomi totali</strong> = $n_{\text{molecole}} \times (\text{atomi per molecola})$:</p>
<ul>
  <li><strong>A ($4\text{ g He}$, $M=4$):</strong> $n = 1{,}0\text{ mol} \times 1 = \mathbf{1{,}0\text{ mol atomi}}$.</li>
  <li><strong>B ($16\text{ g O}_2$, $M=32$):</strong> $n = 0{,}5\text{ mol} \times 2 = \mathbf{1{,}0\text{ mol atomi}}$.</li>
  <li><strong>C ($14\text{ g N}_2$, $M=28$):</strong> $n = 0{,}5\text{ mol} \times 2 = \mathbf{1{,}0\text{ mol atomi}}$.</li>
  <li><strong>D ($8\text{ g CH}_4$, $M=16$):</strong> $n = 0{,}5\text{ mol} \times 5 = \mathbf{2{,}5\text{ mol atomi}}$.</li>
  <li><strong>E ($22\text{ g CO}_2$, $M=44$):</strong> $n = 0{,}5\text{ mol} \times 3 = \mathbf{1{,}5\text{ mol atomi}}$.</li>
</ul>
<p>Il campione con il maggior numero totale di atomi è <strong>D ($8{,}0\text{ g}$ di $\text{CH}_4$)</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> ha più <em>molecole/moli</em> ($1{,}0$ contro $0{,}5$), ma l'elio è monoatomico!</li>
    <li><strong>E:</strong> ha la <em>massa</em> più grande ($22\text{ g}$), ma $\text{CO}_2$ è molto pesante per atomo.</li>
    <li><strong>B e C:</strong> ingannano chi divide per $16$ e $14$ dimenticando che $\text{O}_2$ e $\text{N}_2$ sono biatomici.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante moli di <strong>ioni cloruro ($\text{Cl}^-$)</strong> sono presenti in $222\text{ g}$ di cloruro di calcio ($\text{CaCl}_2$)? ($A_r$: $\text{Ca}=40,\ \text{Cl}=35{,}5$.)</p>`,
      options: [
        { label: "A", text: String.raw`$1{,}0\text{ mol}$` },
        { label: "B", text: String.raw`$2{,}0\text{ mol}$` },
        { label: "C", text: String.raw`$3{,}0\text{ mol}$` },
        { label: "D", text: String.raw`$4{,}0\text{ mol}$` },
        { label: "E", text: String.raw`$6{,}0\text{ mol}$` }
      ],
      correctOption: "D",
      solution: String.raw`
<ol>
  <li><strong>Massa molare di $\text{CaCl}_2$:</strong> $M = 40 + 2(35{,}5) = 40 + 71 = \mathbf{111\text{ g/mol}}$.</li>
  <li><strong>Moli di unità formula $\text{CaCl}_2$:</strong> $n = \dfrac{222}{111} = \mathbf{2{,}0\text{ mol}}$.</li>
  <li><strong>Moli di ioni $\text{Cl}^-$:</strong> poiché ogni unità formula $\text{CaCl}_2$ contiene <strong>$2$</strong> ioni $\text{Cl}^-$, le moli di $\text{Cl}^-$ sono $2 \cdot 2{,}0 = \mathbf{4{,}0\text{ mol}}$.</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($2{,}0\text{ mol}$):</strong> corrisponde alle moli di $\text{CaCl}_2$ (o di $\text{Ca}^{2+}$), dimenticando il pedice $2$ del cloro!</li>
    <li><strong>E ($6{,}0\text{ mol}$):</strong> corrisponde alle moli di <em>tutti</em> gli ioni totali ($2\ \text{Ca}^{2+} + 4\ \text{Cl}^- = 6$).</li>
    <li><strong>C ($3{,}0\text{ mol}$):</strong> errore di chi usa $M = 40 + 35{,}5 = 75{,}5$.</li>
  </ul>
</div>
`
    }
  ]
};
