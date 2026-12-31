window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-01"] = {
  id: "m4-01",
  sections: {
    intro: String.raw`
<p>Il <strong>Modulo 4 — Soluzioni, sistemi acido-base e ossidoriduzione</strong> affronta i fenomeni chimici più diffusi in laboratorio, in biologia e nella vita quotidiana. Questa prima lezione esplora il <strong>concetto di soluzione</strong> e tutti gli strumenti quantitativi per misurarne la <strong>concentrazione</strong> e calcolare le <strong>diluizioni</strong>.</p>
<p>Nel TOLC-I le domande su molarità ($M = n/V$), percentuali massa/massa e massa/volume, equazione di diluizione ($C_1 V_1 = C_2 V_2$), effetto di temperatura e pressione sulla solubilità dei solidi e dei gas, e distinzione tra elettroliti e non elettroliti rappresentano un blocco di punti ricorrente e altamente prevedibile.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire con rigore <strong>soluto, solvente, solubilità</strong> e distinguere soluzioni <strong>insature, sature</strong> (con corpo di fondo) e <strong>sovrasature</strong>.</li>
  <li>Spiegare come <strong>temperatura</strong> e <strong>pressione</strong> (legge di Henry) influenzano la solubilità di solidi e gas in acqua.</li>
  <li>Calcolare e convertire le principali unità di concentrazione: <strong>molarità ($M$)</strong>, <strong>molalità ($m$)</strong>, <strong>frazione molare ($x$)</strong> e <strong>percentuali ($\%\,m/m$, $\%\,m/V$, $\%\,V/V$)</strong>.</li>
  <li>Risolvere problemi di <strong>diluizione</strong> ($C_1 V_1 = C_2 V_2$) e di <strong>mescolamento</strong> di soluzioni dello stesso soluto.</li>
  <li>Distinguere <strong>elettroliti forti</strong>, <strong>elettroliti deboli</strong> e <strong>non elettroliti</strong> in base alla dissociazione ionica in acqua.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m1-01">1.1 — Miscele omogenee</a> la definizione di soluzione; da <a href="#lesson/m2-01">2.1</a>, <a href="#lesson/m2-03">2.3</a> e <a href="#lesson/m2-04">2.4</a> le interazioni ione–dipolo e la regola «il simile scioglie il simile»; da <a href="#lesson/m3-03">3.3</a> e <a href="#lesson/m3-04">3.4</a> i calcoli su moli e stechiometria.</p>
`,
    theory: String.raw`
<h3>1. Soluto, solvente e processo di dissoluzione</h3>
<p>Una <strong>soluzione</strong> è una miscela omogenea (monofasica) di due o più componenti. Si chiama <strong>solvente</strong> il componente presente in quantità maggiore (o che mantiene il proprio stato fisico nella soluzione finale); si chiama <strong>soluto</strong> ciascun componente presente in quantità minore e disperso nel solvente a livello molecolare o ionico. Una soluzione acquosa ha l'acqua come solvente e si indica con il pedice $(aq)$.</p>
<p>La <strong>solubilità ($s$)</strong> di un soluto in un dato solvente a una data temperatura è la <em>massima quantità</em> di soluto che può sciogliersi in una quantità fissata di solvente (es. $\text{g}$ di soluto per $100\text{ g}$ di acqua, oppure $\text{mol/L}$):</p>
<ul>
  <li><strong>Soluzione insatura:</strong> contiene meno soluto rispetto alla solubilità massima; può scioglierne ancora.</li>
  <li><strong>Soluzione satura:</strong> contiene esattamente la massima quantità di soluto disciolta. Se si aggiunge ulteriore soluto, esso non si scioglie e precipita sul fondo (<em>corpo di fondo</em>), instaurando un <strong>equilibrio dinamico</strong> in cui la velocità di dissoluzione uguaglia la velocità di cristallizzazione.</li>
  <li><strong>Soluzione sovrasatura:</strong> stato metastabile che contiene temporaneamente più soluto del limite teorico (ottenuto ad esempio raffreddando lentamente una soluzione satura a caldo); basta un minimo urto o un germe cristallino per provocare la rapida precipitazione dell'eccesso.</li>
</ul>

<h3>2. Effetto di temperatura e pressione sulla solubilità</h3>
<ul>
  <li><strong>Solidi in liquidi:</strong> nella grande maggioranza dei casi (es. $\text{KNO}_3, \text{NaCl}$, zucchero) la solubilità <strong>aumenta</strong> al crescere della temperatura perché la dissoluzione è spesso endotermica (con rare eccezioni come il solfato di cerio o l'idrossido di calcio). La pressione esterna ha effetto praticamente <em>nullo</em>.</li>
  <li><strong>Gas in liquidi:</strong> la solubilità di un gas <strong>diminuisce sempre</strong> all'aumentare della temperatura (ecco perché una bibita gassata calda si sgasa rapidamente e i pesci soffrono in acque troppo calde povere di $\text{O}_2$!). La pressione ha invece un effetto enorme descritto dalla <strong>legge di Henry</strong>: a $T$ costante, la solubilità di un gas è <em>direttamente proporzionale</em> alla sua pressione parziale sopra il liquido ($s = k_H \cdot P_{\text{gas}}$). Stappando una bottiglia di acqua frizzante, $P_{\text{CO}_2}$ crolla e il gas si libera in bollicine.</li>
</ul>

<h3>3. Esprimere la concentrazione</h3>
<p>La <strong>concentrazione</strong> è una grandezza intensiva che misura il rapporto tra quantità di soluto e quantità di soluzione (o di solvente). Fai attenzione a non confondere il denominatore (<em>soluzione totale</em> vs <em>solo solvente</em>):</p>
<ul>
  <li><strong>Molarità ($M$ o $c$):</strong> moli di soluto per <strong>litro di soluzione</strong> ($\text{mol/L}$). È l'unità più usata nei calcoli chimici e nel pH. Poiché il volume varia con la temperatura, la molarità dipende leggermente da $T$.</li>
  <li><strong>Molalità ($m$):</strong> moli di soluto per <strong>chilogrammo di solo solvente</strong> ($\text{mol/kg}$). Non dipende dalla temperatura (usata nelle proprietà colligative).</li>
  <li><strong>Percentuale massa/massa ($\mathbf{\%\,m/m}$):</strong> grammi di soluto in $100\text{ g}$ di <em>soluzione totale</em> ($m_{\text{soluto}} + m_{\text{solvente}}$).</li>
  <li><strong>Percentuale massa/volume ($\mathbf{\%\,m/V}$):</strong> grammi di soluto in $100\text{ mL}$ di soluzione (molto usata in medicina: la soluzione fisiologica $0{,}9\%\,m/V$ contiene $0{,}9\text{ g}$ di $\text{NaCl}$ in $100\text{ mL}$, cioè $9\text{ g/L}$).</li>
  <li><strong>Percentuale volume/volume ($\mathbf{\%\,V/V}$):</strong> millilitri di soluto liquido in $100\text{ mL}$ di soluzione (es. gradazione alcolica del vino).</li>
  <li><strong>Frazione molare ($x_i$):</strong> moli del componente $i$ diviso moli totali della soluzione (adimensionale, compresa tra $0$ e $1$, somma $= 1$).</li>
</ul>

<h3>4. Diluizione e mescolamento di soluzioni</h3>
<p><strong>Diluire</strong> una soluzione significa aggiungere <strong>solvente puro</strong> (di solito acqua). Durante la diluizione il volume totale aumenta (da $V_1$ a $V_2 = V_1 + V_{\text{acqua}}$), la concentrazione diminuisce (da $C_1$ a $C_2$), ma il <strong>numero di moli (o grammi) di soluto resta rigorosamente costante</strong>: $n_1 = n_2 \implies \mathbf{C_1 V_1 = C_2 V_2}$.</p>
<p>Quando invece si <strong>mescolano due soluzioni</strong> dello stesso soluto con concentrazioni $C_1, C_2$ e volumi $V_1, V_2$ (supponendo volumi additivi), le moli si sommano: $n_{\text{tot}} = C_1 V_1 + C_2 V_2 \implies \mathbf{C_f = \dfrac{C_1 V_1 + C_2 V_2}{V_1 + V_2}}$.</p>

<h3>5. Elettroliti e non elettroliti</h3>
<p>Una soluzione acquosa conduce elettricità solo se contiene <strong>ioni mobili</strong>:</p>
<ul>
  <li><strong>Elettroliti forti:</strong> si dissociano o ionizzano al <strong>$100\%$</strong> in acqua (tutti i sali solubili come $\text{NaCl}, \text{CaCl}_2, \text{KNO}_3$; acidi forti come $\text{HCl}, \text{HNO}_3, \text{H}_2\text{SO}_4$; basi forti come $\text{NaOH}, \text{KOH}$). Attenzione alla <em>concentrazione ionica</em>: $1\text{ M}$ di $\text{CaCl}_2$ genera $1\text{ M}$ di $\text{Ca}^{2+}$ e <strong>$2\text{ M}$ di $\text{Cl}^-$</strong> (totale $3\text{ M}$ di ioni!).</li>
  <li><strong>Elettroliti deboli:</strong> si ionizzano solo parzialmente (in equilibrio con la forma indissociata), conducendo debolmente la corrente (es. acido acetico $\text{CH}_3\text{COOH}$, ammoniaca $\text{NH}_3$, $\text{HF}$).</li>
  <li><strong>Non elettroliti:</strong> si sciolgono liberando <strong>molecole neutre</strong> intatte; la soluzione non conduce elettricità (es. glucosio, saccarosio, etanolo, urea).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Solubilità e soluzione satura</div>
  <p>La <strong>solubilità</strong> è la concentrazione massima di soluto che può sciogliersi in un determinato solvente a una data temperatura (e pressione, per i gas). Una soluzione si dice <strong>satura</strong> quando ha raggiunto tale limite ed è in equilibrio dinamico con eventuale soluto indisciolto.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Molarità ($M$)</div>
  <p>Numero di moli di soluto disciolte in <strong>$1$ litro ($1\text{ dm}^3$) di soluzione totale</strong>: $M = \dfrac{n_{\text{soluto}}}{V_{\text{soluzione (L)}}}$. La notazione chimica standard per indicare la molarità di una specie $\text{X}$ è $[\text{X}]$ (es. $[\text{Na}^+] = 0{,}5\text{ M}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Legge di Henry</div>
  <p>A temperatura costante, la solubilità (concentrazione) di un gas poco solubile in un liquido è direttamente proporzionale alla pressione parziale esercitata dal gas sopra la superficie del liquido: $C_{\text{gas}} = k_H \cdot P_{\text{gas}}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Elettrolita</div>
  <p>Sostanza che, fusa o disciolta in un solvente polare come l'acqua, si dissocia (se ionica) o si ionizza (se molecolare acida/basica) liberando <strong>ioni</strong> e rendendo la soluzione conduttrice di elettricità.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formulario completo delle concentrazioni e diluizioni</div>
  <ul>
    <li><strong>Molarità:</strong> $M = \dfrac{n}{V_{\text{L}}} = \dfrac{m_{\text{soluto}}}{M_{\text{molare}} \cdot V_{\text{L}}}$ &nbsp; (se $V$ è in $\text{mL}$: $n = M \cdot \dfrac{V_{\text{mL}}}{1000}$).</li>
    <li><strong>Molalità:</strong> $m = \dfrac{n_{\text{soluto}}}{m_{\text{solvente (kg)}}}$.</li>
    <li><strong>Percentuali:</strong> $\%\,m/m = \dfrac{m_{\text{soluto}}}{m_{\text{soluzione}}} \cdot 100$; &nbsp; $\%\,m/V = \dfrac{m_{\text{soluto (g)}}}{V_{\text{soluzione (mL)}}} \cdot 100$; &nbsp; $\%\,V/V = \dfrac{V_{\text{soluto}}}{V_{\text{soluzione}}} \cdot 100$.</li>
    <li><strong>Frazione molare:</strong> $x_A = \dfrac{n_A}{n_A + n_B}$, con $x_A + x_B = 1$.</li>
    <li><strong>Diluizione:</strong> $C_1 V_1 = C_2 V_2$ (<em>$V_1$ e $V_2$ devono avere la stessa unità di misura!</em>).</li>
    <li><strong>Volume di solvente aggiunto:</strong> $V_{\text{agg}} = V_2 - V_1$ (non $V_2$!).</li>
    <li><strong>Mescolamento (stesso soluto):</strong> $C_f = \dfrac{C_1 V_1 + C_2 V_2}{V_1 + V_2}$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Grandezza</th>
        <th>Numeratore</th>
        <th>Denominatore</th>
        <th>Dipende da $T$?</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Molarità ($M$)</td>
        <td>Moli di soluto</td>
        <td>Litri di <strong>soluzione</strong></td>
        <td>Sì (il volume cambia con $T$)</td>
      </tr>
      <tr>
        <td>Molalità ($m$)</td>
        <td>Moli di soluto</td>
        <td>kg di <strong>solo solvente</strong></td>
        <td>No (solo masse)</td>
      </tr>
      <tr>
        <td>Percentuale $\%\,m/m$</td>
        <td>g di soluto ($\times 100$)</td>
        <td>g di <strong>soluzione</strong></td>
        <td>No (solo masse)</td>
      </tr>
      <tr>
        <td>Percentuale $\%\,m/V$</td>
        <td>g di soluto ($\times 100$)</td>
        <td>mL di <strong>soluzione</strong></td>
        <td>Sì</td>
      </tr>
      <tr>
        <td>Frazione molare ($x$)</td>
        <td>Moli del componente</td>
        <td>Moli <strong>totali</strong></td>
        <td>No (solo moli)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Derivazione dell'equazione di diluizione $C_1 V_1 = C_2 V_2$</div>
  <p>Consideriamo un volume $V_1$ di soluzione a molarità $C_1$. Il numero di moli di soluto contenute è $n_1 = C_1 \cdot V_1$. Aggiungendo solvente puro (che contiene $0$ moli di soluto!) fino a raggiungere il nuovo volume totale $V_2 > V_1$, le moli di soluto presenti restano invariate:</p>
  $$n_2 = n_1 \implies C_2 \cdot V_2 = C_1 \cdot V_1 \implies C_2 = C_1 \cdot \frac{V_1}{V_2}.$$
  <p>Il rapporto $f = V_2 / V_1$ si chiama <strong>fattore di diluizione</strong>: se raddoppi il volume finale ($V_2 = 2 V_1$), la concentrazione si <em>dimezza</em> ($C_2 = C_1 / 2$); se lo decuplichi ($V_2 = 10 V_1$), la concentrazione si divide per $10$.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Formula rapida di conversione tra $\%\,m/m$ e molarità ($M$)</div>
  <p>Se conosciamo la densità $\rho$ della soluzione (in $\text{g/mL}$, cioè $1000\rho\text{ g/L}$), consideriamo esattamente $V = 1\text{ L}$ di soluzione. La sua massa totale è $m_{\text{sol}} = 1000\rho\text{ g}$. La massa di soluto contenuta è $m_{\text{soluto}} = 1000\rho \cdot \dfrac{\%\,m/m}{100} = 10 \cdot \rho \cdot (\%\,m/m)\text{ g}$. Dividendo per la massa molare $M_{\text{soluto}}$ si ottiene:</p>
  $$M = \frac{10 \cdot \rho \cdot (\%\,m/m)}{M_{\text{soluto}}}.$$
  <p>Nota anche il legame immediato con la percentuale massa/volume: poiché $100\text{ mL}$ pesano $100\rho\text{ g}$, vale $\%\,m/V = \rho \cdot (\%\,m/m)$.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Preparare una soluzione a molarità data e calcolare la concentrazione ionica</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Si sciolgono $29{,}25\text{ g}$ di $\text{NaCl}$ ($M = 58{,}5\text{ g/mol}$) in acqua fino a portare il volume totale a $250\text{ mL}$. Calcola la molarità della soluzione e la concentrazione degli ioni $\text{Na}^+$ e $\text{Cl}^-$. Cosa cambierebbe sciogliendo $0{,}50\text{ mol}$ di $\text{CaCl}_2$ nello stesso volume?</p>
    <ol class="step-list">
      <li><strong>Moli di $\text{NaCl}$:</strong> $n = \dfrac{29{,}25}{58{,}5} = \mathbf{0{,}50\text{ mol}}$.</li>
      <li><strong>Volume in litri:</strong> $V = 250\text{ mL} = 0{,}250\text{ L}$.</li>
      <li><strong>Molarità:</strong> $M = \dfrac{0{,}50}{0{,}250} = \mathbf{2{,}0\text{ M}}$. Poiché $\text{NaCl} \to \text{Na}^+ + \text{Cl}^-$, si ha $[\text{Na}^+] = 2{,}0\text{ M}$ e $[\text{Cl}^-] = 2{,}0\text{ M}$.</li>
      <li><strong>Caso $\text{CaCl}_2$:</strong> la molarità del sale sarebbe ancora $2{,}0\text{ M}$, ma poiché $\text{CaCl}_2 \to \text{Ca}^{2+} + 2\,\text{Cl}^-$, avremmo $[\text{Ca}^{2+}] = 2{,}0\text{ M}$ e <strong>$[\text{Cl}^-] = 4{,}0\text{ M}$</strong> ($6{,}0\text{ M}$ di ioni totali!).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Diluizione: volume totale vs volume d'acqua da aggiungere</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Disponi di $200\text{ mL}$ di una soluzione $1{,}5\text{ M}$ di $\text{HCl}$. Quanta <strong>acqua distillata</strong> devi aggiungere per ottenere una soluzione $0{,}50\text{ M}$?</p>
    <ol class="step-list">
      <li>Applichiamo l'equazione di diluizione $C_1 V_1 = C_2 V_2$:
      $$1{,}5 \cdot 200 = 0{,}50 \cdot V_2 \implies V_2 = \frac{300}{0{,}50} = \mathbf{600\text{ mL}}.$$</li>
      <li><strong>Attenzione alla domanda!</strong> $600\text{ mL}$ è il <em>volume finale totale</em> della soluzione diluita, <strong>non</strong> l'acqua aggiunta!</li>
      <li><strong>Acqua da aggiungere:</strong> $V_{\text{acqua}} = V_2 - V_1 = 600 - 200 = \mathbf{400\text{ mL}}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Mescolamento di due soluzioni dello stesso soluto</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Si mescolano $300\text{ mL}$ di una soluzione di glucosio $0{,}40\text{ M}$ con $200\text{ mL}$ di una soluzione di glucosio $0{,}90\text{ M}$. Supponendo i volumi additivi, qual è la molarità finale della miscela?</p>
    <ol class="step-list">
      <li><strong>Moli totali (usando litri o anche direttamente $\text{mmol} = \text{M} \cdot \text{mL}$):</strong>
        <ul>
          <li>$n_1 = 0{,}40 \cdot 0{,}300 = 0{,}120\text{ mol}$ ($120\text{ mmol}$).</li>
          <li>$n_2 = 0{,}90 \cdot 0{,}200 = 0{,}180\text{ mol}$ ($180\text{ mmol}$).</li>
          <li>$n_{\text{tot}} = 0{,}120 + 0{,}180 = \mathbf{0{,}300\text{ mol}}$.</li>
        </ul>
      </li>
      <li><strong>Volume finale:</strong> $V_{\text{tot}} = 300 + 200 = 500\text{ mL} = \mathbf{0{,}500\text{ L}}$.</li>
      <li><strong>Molarità finale:</strong>
      $$M_f = \frac{0{,}300}{0{,}500} = \mathbf{0{,}60\text{ M}}.$$</li>
      <li><em>Controllo rapido:</em> essendo una media ponderata tra $0{,}40$ e $0{,}90$ (con peso $3$ sul primo e $2$ sul secondo), il risultato deve cadere leggermente più vicino a $0{,}40$ che a $0{,}90$: infatti $0{,}60$ dista $0{,}20$ da $0{,}40$ e $0{,}30$ da $0{,}90$!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 215" width="720" height="215" role="img" aria-label="Curve di solubilità tipiche in acqua in funzione della temperatura: solido KNO3 (crescente), NaCl (quasi piatta) e gas O2 (decrescente)">
    <!-- Grid -->
    <g stroke="#30363d" stroke-width="1" stroke-dasharray="4,4">
      <line x1="85" y1="50" x2="650" y2="50"></line>
      <line x1="85" y1="95" x2="650" y2="95"></line>
      <line x1="85" y1="140" x2="650" y2="140"></line>
      <line x1="225" y1="30" x2="225" y2="180"></line>
      <line x1="365" y1="30" x2="365" y2="180"></line>
      <line x1="505" y1="30" x2="505" y2="180"></line>
    </g>

    <!-- Axes -->
    <line x1="85" y1="180" x2="660" y2="180" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="85" y1="180" x2="85" y2="25" stroke="#c9d1d9" stroke-width="2"></line>

    <text x="372" y="207" font-family="system-ui, sans-serif" font-size="12.5" font-weight="600" fill="#e6edf3" text-anchor="middle">Temperatura (°C)</text>
    <text x="26" y="106" font-family="system-ui, sans-serif" font-size="12.5" font-weight="600" fill="#e6edf3" text-anchor="middle" transform="rotate(-90 26 106)">Solubilità relativa</text>

    <text x="85" y="196" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">0</text>
    <text x="225" y="196" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">25</text>
    <text x="365" y="196" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">50</text>
    <text x="505" y="196" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">75</text>
    <text x="645" y="196" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">100</text>

    <!-- Solid KNO3 (strongly increasing) -->
    <path d="M 85 162 Q 300 138 560 32" fill="none" stroke="#f78166" stroke-width="3"></path>
    <text x="520" y="34" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="end">Solido tipico (es. KNO₃) ↑</text>

    <!-- Solid NaCl (nearly flat) -->
    <line x1="85" y1="112" x2="645" y2="104" stroke="#58a6ff" stroke-width="2.6"></line>
    <text x="635" y="96" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="end">NaCl (quasi costante)</text>

    <!-- Gas O2/CO2 (decreasing) -->
    <path d="M 85 128 Q 240 162 645 174" fill="none" stroke="#3fb950" stroke-width="3"></path>
    <text x="415" y="159" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">Gas (es. O₂, CO₂) ↓ sempre con T</text>

    <!-- Saturation note -->
    <text x="200" y="64" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">Sopra la curva: sovrasatura / precipitato</text>
    <text x="200" y="79" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">Sulla curva: satura · Sotto: insatura</text>
  </svg>
  <div class="visual-caption">Figura 1 — Influenza opposta della temperatura sulla solubilità in acqua: per la maggior parte dei solidi cresce con $T$; per tutti i gas <em>diminuisce</em> all'aumentare di $T$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 185" width="720" height="185" role="img" aria-label="Schema visivo della diluizione C1 V1 = C2 V2: stesso numero di particelle di soluto in un volume triplicato produce concentrazione un terzo">
    <defs>
      <marker id="arr-dil" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
        <path d="M0,1 L8,4.5 L0,8 Z" fill="#39c5cf"></path>
      </marker>
    </defs>

    <!-- Beaker 1: concentrated -->
    <text x="155" y="28" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">Prima: C₁ = 1,5 M · V₁ = 200 mL</text>
    <path d="M 105 46 L 105 152 L 205 152 L 205 46" fill="none" stroke="#c9d1d9" stroke-width="2.2"></path>
    <rect x="107" y="102" width="96" height="48" fill="rgba(247,129,102,0.28)"></rect>
    <!-- 6 solute dots -->
    <g fill="#f78166">
      <circle cx="122" cy="116" r="4.5"></circle><circle cx="155" cy="114" r="4.5"></circle><circle cx="186" cy="119" r="4.5"></circle>
      <circle cx="132" cy="138" r="4.5"></circle><circle cx="164" cy="136" r="4.5"></circle><circle cx="188" cy="141" r="4.5"></circle>
    </g>
    <text x="155" y="173" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">n₁ = 0,30 mol (6 sfere)</text>

    <!-- Arrow +H2O -->
    <line x1="230" y1="108" x2="365" y2="108" stroke="#39c5cf" stroke-width="2.5" marker-end="url(#arr-dil)"></line>
    <text x="298" y="96" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">+ 400 mL H₂O</text>
    <text x="298" y="128" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">(stesse moli: n₁ = n₂)</text>

    <!-- Beaker 2: diluted -->
    <text x="530" y="28" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">Dopo: C₂ = 0,50 M · V₂ = 600 mL</text>
    <path d="M 455 46 L 455 152 L 605 152 L 605 46" fill="none" stroke="#c9d1d9" stroke-width="2.2"></path>
    <rect x="457" y="60" width="146" height="90" fill="rgba(88,166,255,0.22)"></rect>
    <!-- Same 6 solute dots more spread out -->
    <g fill="#f78166">
      <circle cx="482" cy="78" r="4.5"></circle><circle cx="574" cy="76" r="4.5"></circle>
      <circle cx="526" cy="103" r="4.5"></circle><circle cx="478" cy="128" r="4.5"></circle>
      <circle cx="545" cy="136" r="4.5"></circle><circle cx="585" cy="122" r="4.5"></circle>
    </g>
    <text x="530" y="173" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">n₂ = 0,30 mol (sempre 6 sfere!)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Principio fisico della diluizione ($C_1 V_1 = C_2 V_2$): triplicando il volume totale con acqua pura, le particelle di soluto restano invariate e la concentrazione si riduce a un terzo.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere il volume finale $V_2$ con il volume di acqua da aggiungere</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Per diluire $100\text{ mL}$ di soluzione $2\text{ M}$ a $0{,}5\text{ M}$, devo aggiungere $400\text{ mL}$ di acqua».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $V_2 = \frac{2 \cdot 100}{0{,}5} = 400\text{ mL}$ è il <em>volume finale totale</em>! Se aggiungessi $400\text{ mL}$ ai $100\text{ mL}$ iniziali otterresti $500\text{ mL}$ ($0{,}4\text{ M}$, sbagliato).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sottrai sempre il volume iniziale: $V_{\text{aggiunto}} = V_2 - V_1 = 400 - 100 = \mathbf{300\text{ mL}}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Usare $V$ in millilitri nella formula della molarità $M = n/V$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$0{,}5\text{ mol}$ in $500\text{ mL}$ danno $M = 0{,}5/500 = 0{,}001\text{ M}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la molarità è definita in moli per <strong>litro</strong>, non per millilitro!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> converti sempre prima $V$ in litri ($500\text{ mL} = 0{,}500\text{ L}$): $M = 0{,}5/0{,}5 = \mathbf{1{,}0\text{ M}}$. (In $C_1 V_1 = C_2 V_2$ invece puoi tenere $\text{mL}$ purché su entrambi i lati!)</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Calcolare la $\%\,m/m$ dividendo per la massa del solo solvente</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Sciolgo $20\text{ g}$ di sale in $80\text{ g}$ di acqua: la concentrazione è $20/80 = 25\%\,m/m$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nella percentuale massa/massa il denominatore è la massa dell'<strong>intera soluzione</strong> ($m_{\text{soluto}} + m_{\text{solvente}}$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $m_{\text{soluzione}} = 20 + 80 = 100\text{ g} \implies \%\text{ m/m} = \dfrac{20}{100} \cdot 100\% = \mathbf{20\%\,m/m}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Fare la media aritmetica semplice mescolando volumi diversi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Mescolo $100\text{ mL}$ di soluzione $1\text{ M}$ con $300\text{ mL}$ di soluzione $3\text{ M}$: la media è $2\text{ M}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la media aritmetica semplice vale <em>solo</em> se i due volumi sono uguali! Qui c'è il triplo della soluzione $3\text{ M}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre la media ponderata: $C_f = \dfrac{1\cdot 100 + 3\cdot 300}{100 + 300} = \dfrac{1000}{400} = \mathbf{2{,}5\text{ M}}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Solubilità:</strong> solidi in acqua $\uparrow$ con $T$ (di solito); gas in acqua $\downarrow$ con $T$ e $\uparrow$ con $P$ (<strong>legge di Henry</strong>).</li>
    <li><strong>Concentrazioni chiave:</strong> $M = n/V_{\text{L}}$ (soluzione); $m = n/m_{\text{kg}}$ (solvente); $\%\,m/m = \frac{m_{\text{soluto}}}{m_{\text{soluzione}}}\cdot 100$; $\%\,m/V = \frac{m_{\text{g}}}{V_{\text{mL}}}\cdot 100$.</li>
    <li><strong>Diluizione:</strong> $C_1 V_1 = C_2 V_2$; acqua aggiunta $= V_2 - V_1$.</li>
    <li><strong>Mescolamento:</strong> $C_f = \dfrac{C_1 V_1 + C_2 V_2}{V_1 + V_2}$.</li>
    <li><strong>Elettroliti:</strong> forti (dissociazione $100\%$: sali solubili, acidi/basi forti), deboli (parziale), non elettroliti (molecole neutre: zuccheri, alcoli).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Quanti grammi di idrossido di sodio ($\text{NaOH}, M = 40\text{ g/mol}$) occorre sciogliere in acqua per preparare $500\text{ mL}$ di una soluzione $0{,}40\text{ M}$?</p>`,
      answer: String.raw`$8{,}0\text{ g}$ di $\text{NaOH}$.`,
      solution: String.raw`
<ol>
  <li>Convertiamo il volume in litri: $V = 500\text{ mL} = 0{,}500\text{ L}$.</li>
  <li>Calcoliamo le moli necessarie: $n = M \cdot V = 0{,}40 \cdot 0{,}500 = 0{,}20\text{ mol}$.</li>
  <li>Convertiamo in grammi: $m = n \cdot M_{\text{molare}} = 0{,}20 \cdot 40 = \mathbf{8{,}0\text{ g}}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Una soluzione fisiologica contiene cloruro di sodio allo $0{,}90\%\,m/V$. Quanti grammi di $\text{NaCl}$ sono presenti in una flebo da $500\text{ mL}$?</p>`,
      answer: String.raw`$4{,}5\text{ g}$ di $\text{NaCl}$.`,
      solution: String.raw`
<p>$0{,}90\%\,m/V$ significa $0{,}90\text{ g}$ di $\text{NaCl}$ in ogni $100\text{ mL}$ di soluzione. In $500\text{ mL}$ (cioè $5$ volte $100\text{ mL}$):</p>
$$m = 0{,}90\text{ g} \cdot \frac{500}{100} = 0{,}90 \cdot 5 = \mathbf{4{,}5\text{ g}}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Si prepara una soluzione sciogliendo $30\text{ g}$ di soluto in $120\text{ g}$ di acqua. Calcola la percentuale $\%\,m/m$. Successivamente, sapendo che la densità della soluzione è $1{,}20\text{ g/mL}$, calcola anche la percentuale $\%\,m/V$.</p>`,
      answer: String.raw`$20\%\,m/m$ e $24\%\,m/V$.`,
      solution: String.raw`
<ol>
  <li><strong>Massa totale della soluzione:</strong> $m_{\text{sol}} = 30 + 120 = 150\text{ g}$.</li>
  <li><strong>Percentuale massa/massa:</strong> $\%\,m/m = \dfrac{30}{150} \cdot 100\% = \mathbf{20\%\,m/m}$.</li>
  <li><strong>Volume della soluzione:</strong> $V_{\text{sol}} = \dfrac{m_{\text{sol}}}{\rho} = \dfrac{150\text{ g}}{1{,}20\text{ g/mL}} = 125\text{ mL}$.</li>
  <li><strong>Percentuale massa/volume:</strong> $\%\,m/V = \dfrac{30\text{ g}}{125\text{ mL}} \cdot 100\% = \mathbf{24\%\,m/V}$. (Verifica rapida: $\rho \cdot (\%\,m/m) = 1{,}20 \cdot 20 = 24\%$!)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Qual è la molarità degli <strong>ioni nitrato ($\text{NO}_3^-$)</strong> in una soluzione ottenuta sciogliendo $0{,}20\text{ mol}$ di $\text{Al(NO}_3)_3$ in acqua fino al volume di $400\text{ mL}$ e aggiungendo poi $600\text{ mL}$ di acqua pura?</p>`,
      answer: String.raw`$[\text{NO}_3^-] = 0{,}60\text{ M}$.`,
      solution: String.raw`
<ol>
  <li><strong>Volume finale totale:</strong> $V_{\text{tot}} = 400 + 600 = 1000\text{ mL} = \mathbf{1{,}00\text{ L}}$.</li>
  <li><strong>Dissociazione completa dell'elettrolita forte:</strong>
  $$\text{Al(NO}_3)_3 \longrightarrow \text{Al}^{3+} + 3\,\text{NO}_3^-.$$</li>
  <li><strong>Moli di ioni $\text{NO}_3^-$:</strong> $n(\text{NO}_3^-) = 3 \cdot 0{,}20 = \mathbf{0{,}60\text{ mol}}$.</li>
  <li><strong>Molarità:</strong> $[\text{NO}_3^-] = \dfrac{0{,}60\text{ mol}}{1{,}00\text{ L}} = \mathbf{0{,}60\text{ M}}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quanta acqua distillata bisogna aggiungere a $150\text{ mL}$ di una soluzione acquosa $2{,}0\text{ M}$ di $\text{KCl}$ per ridurne la concentrazione a $0{,}60\text{ M}$?</p>`,
      options: [
        { label: "A", text: String.raw`$200\text{ mL}$` },
        { label: "B", text: String.raw`$300\text{ mL}$` },
        { label: "C", text: String.raw`$350\text{ mL}$` },
        { label: "D", text: String.raw`$500\text{ mL}$` },
        { label: "E", text: String.raw`$650\text{ mL}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<ol>
  <li>Applichiamo $C_1 V_1 = C_2 V_2$:
  $$2{,}0 \cdot 150 = 0{,}60 \cdot V_2 \implies V_2 = \frac{300}{0{,}60} = \mathbf{500\text{ mL}}.$$</li>
  <li>Il volume di acqua <em>da aggiungere</em> è la differenza rispetto al volume iniziale:
  $$V_{\text{acqua}} = V_2 - V_1 = 500 - 150 = \mathbf{350\text{ mL}}.$$</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>D ($500\text{ mL}$):</strong> trappola classicissima! È il <em>volume finale totale</em> $V_2$, non l'acqua aggiunta.</li>
    <li><strong>E ($650\text{ mL}$):</strong> somma erroneamente $500 + 150$.</li>
    <li><strong>A e B:</strong> errori di calcolo proporzionale.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti affermazioni sulla solubilità dei <strong>gas in acqua</strong> è <strong>CORRETTA</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Aumenta all'aumentare della temperatura e diminuisce all'aumentare della pressione` },
        { label: "B", text: String.raw`Diminuisce all'aumentare della temperatura e aumenta all'aumentare della pressione parziale del gas` },
        { label: "C", text: String.raw`Non dipende né dalla temperatura né dalla pressione` },
        { label: "D", text: String.raw`Aumenta sia con la temperatura sia con la pressione` },
        { label: "E", text: String.raw`Diminuisce sia con la temperatura sia con la pressione` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Aumentando la temperatura, le molecole di gas acquistano energia cinetica e riescono più facilmente a sfuggire dalla fase liquida (la solubilità <strong>diminuisce</strong>). Aumentando la pressione parziale sopra la superficie del liquido, per la <strong>legge di Henry</strong> ($C = k_H P$), un maggior numero di molecole entra in soluzione (la solubilità <strong>aumenta</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> inverte esattamente entrambe le dipendenze (confonde i gas con la maggioranza dei solidi).</li>
    <li><strong>C, D ed E:</strong> contraddicono l'osservazione quotidiana delle bevande gassate (fredde e sotto pressione mantengono disciolta la $\text{CO}_2$).</li>
  </ul>
</div>
`
    }
  ]
};
