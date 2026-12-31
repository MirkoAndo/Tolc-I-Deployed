window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-05"] = {
  id: "m4-05",
  sections: {
    intro: String.raw`
<p>Le <strong>reazioni di combustione</strong> concludono il <strong>Modulo 4</strong> unendo quattro argomenti chiave del programma TOLC-I: le ossidoriduzioni (4.4), la composizione dell'aria (2.4), il bilanciamento e la stechiometria (3.2–3.4) e una rapida introduzione all'energetica delle reazioni (<strong>esotermiche vs endotermiche, $\Delta H$</strong>).</p>
<p>I quesiti d'esame amano chiedere il bilanciamento della combustione di idrocarburi o alcoli, la differenza tra combustione <strong>completa e incompleta</strong> (pericolo del monossido di carbonio $\text{CO}$), il calcolo del volume d'<strong>aria</strong> (ricordando che l'ossigeno è solo circa il $21\%$ dell'aria!) e la lettura del grafico energetico di una reazione.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Descrivere la combustione come <strong>reazione redox fortemente esotermica</strong> tra un <em>combustibile</em> (riducente) e un <em>comburente</em> (ossidante, di solito $\text{O}_2$).</li>
  <li>Distinguere tra <strong>combustione completa</strong> ($\text{CO}_2 + \text{H}_2\text{O}$) e <strong>incompleta</strong> ($\text{CO}$ e/o $\text{C}$ / fuliggine).</li>
  <li>Bilanciare rapidamente la combustione completa di qualsiasi idrocarburo $\text{C}_x\text{H}_y$ e composto ossigenato $\text{C}_x\text{H}_y\text{O}_z$.</li>
  <li>Calcolare il volume (o le moli) di <strong>aria necessaria</strong> sfruttando la percentuale volumetrica di $\text{O}_2$ ($\approx 21\%$).</li>
  <li>Interpretare i diagrammi energetici distinguendo reazioni <strong>esotermiche ($\Delta H < 0$)</strong>, <strong>endotermiche ($\Delta H > 0$)</strong> ed <strong>energia di attivazione ($E_a$)</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m2-04">2.4 — Atmosfera</a> occorre ricordare che l'aria secca contiene $\sim 21\%$ di $\text{O}_2$; da <a href="#lesson/m3-02">3.2</a>–<a href="#lesson/m3-04">3.4</a> il bilanciamento con frazioni e la stechiometria dei gas; da <a href="#lesson/m4-04">4.4 — Redox</a> i concetti di ossidante e riducente.</p>
`,
    theory: String.raw`
<h3>1. Che cos'è la combustione: il triangolo del fuoco</h3>
<p>La <strong>combustione</strong> è una <strong>reazione di ossidoriduzione rapida e fortemente esotermica</strong> accompagnata da emissione di calore e spesso di luce (fiamma). Per innescare e mantenere una combustione occorrono tre elementi simultanei (<strong>triangolo del fuoco</strong>):</p>
<ul>
  <li><strong>Combustibile (agente riducente, si ossida):</strong> sostanza capace di ossidarsi facilmente, come idrocarburi (metano $\text{CH}_4$, propano $\text{C}_3\text{H}_8$, ottano $\text{C}_8\text{H}_{18}$), alcoli (etanolo $\text{C}_2\text{H}_5\text{OH}$), carbone ($\text{C}$), legno, idrogeno ($\text{H}_2$).</li>
  <li><strong>Comburente (agente ossidante, si riduce):</strong> normalmente l'<strong>ossigeno molecolare ($\text{O}_2$)</strong> presente nell'aria.</li>
  <li><strong>Energia di innesco (calore / scintilla):</strong> necessaria per superare la barriera iniziale chiamata <strong>energia di attivazione ($E_a$)</strong>; una volta avviata, la reazione libera sufficiente calore da autoalimentarsi!</li>
</ul>
<p>Dal punto di vista dei numeri di ossidazione, nel metano $\text{CH}_4 + 2\,\text{O}_2 \to \text{CO}_2 + 2\,\text{H}_2\text{O}$ il carbonio si ossida dal suo stato più ridotto ($-4$) allo stato più ossidato ($+4$), perdendo $8$ elettroni formali, mentre l'ossigeno si riduce da $0$ a $-2$.</p>

<h3>2. Combustione completa vs incompleta</h3>
<p>La quantità di ossigeno disponibile determina drasticamente i prodotti e il calore sviluppato:</p>
<ul>
  <li><strong>Combustione completa (eccesso di $\text{O}_2$):</strong> tutto il carbonio raggiunge lo stato di ossidazione massimo ($+4$) formando <strong>anidride carbonica ($\text{CO}_2$)</strong> e tutto l'idrogeno forma <strong>acqua ($\text{H}_2\text{O}$)</strong>. È caratterizzata da <em>fiamma azzurra</em> pulita e dalla <strong>massima resa termica</strong>:
  $$\text{CH}_4 + 2\,\text{O}_2 \longrightarrow \text{CO}_2 + 2\,\text{H}_2\text{O} \quad (\Delta H = -890\text{ kJ/mol}).$$</li>
  <li><strong>Combustione incompleta (carenza di $\text{O}_2$):</strong> il carbonio si ossida solo parzialmente formando <strong>monossido di carbonio ($\text{CO}$, $\text{n.o.} = +2$)</strong> e/o <strong>carbonio elementare/fuliggine ($\text{C}$, $\text{n.o.} = 0$)</strong>. Produce una <em>fiamma gialla-arancione fuligginosa</em>, libera molto meno calore ed è estremamente pericolosa perché il <strong>$\text{CO}$ è un gas inodore, incolore e mortale</strong> (si lega all'emoglobina circa $200\text{–}250$ volte più saldamente di $\text{O}_2$, impedendo il trasporto di ossigeno ai tessuti):
  $$2\,\text{CH}_4 + 3\,\text{O}_2 \longrightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O}.$$</li>
</ul>

<h3>3. Calcolo stechiometrico dell'aria necessaria</h3>
<p>Nella realtà i combustibili bruciano nell'<strong>aria</strong>, non in ossigeno puro. Poiché l'aria secca contiene solo circa il <strong>$21\%$ in volume di $\text{O}_2$</strong> (quasi $1/5$ dell'aria totale!), il volume d'aria necessario per fornire un dato volume di ossigeno $V_{\text{O}_2}$ è molto più grande:</p>
$$V_{\text{aria}} = \frac{V_{\text{O}_2}}{0{,}21} \approx \mathbf{4{,}76 \cdot V_{\text{O}_2}} \quad (\text{stima rapida TOLC-I: } \approx 5 \cdot V_{\text{O}_2}).$$
<p>Questa è una scorciatoia preziosa: ad esempio, se $1\text{ L}$ di metano richiede $2\text{ L}$ di $\text{O}_2$, richiede quasi <strong>$10\text{ L}$ di aria</strong> ($2/0{,}21 \approx 9{,}5\text{ L}$).</p>

<h3>4. Energetica delle reazioni: $\Delta H$ ed energia di attivazione</h3>
<p>Ogni reazione chimica coinvolge una variazione di <strong>entalpia ($\Delta H = H_{\text{prodotti}} - H_{\text{reagenti}}$)</strong> a pressione costante:</p>
<ul>
  <li><strong>Reazione esotermica ($\mathbf{\Delta H < 0}$):</strong> i prodotti hanno energia inferiore ai reagenti; il sistema <strong>cede calore all'ambiente</strong> (che si scalda!). Tutte le combustioni sono fortemente esotermiche.</li>
  <li><strong>Reazione endotermica ($\mathbf{\Delta H > 0}$):</strong> i prodotti hanno energia superiore ai reagenti; il sistema <strong>assorbe calore dall'ambiente</strong> (che si raffredda!), come la fotosintesi clorofilliana o la decomposizione termica del calcare ($\text{CaCO}_3 \to \text{CaO} + \text{CO}_2$).</li>
</ul>
<p>L'<strong>energia di attivazione ($E_a$)</strong> è la «salita» energetica tra i reagenti e lo <em>stato di transizione</em> (complesso attivato): determina la <strong>velocità</strong> della reazione (e spiega perché una miscela di metano e aria non esploda da sola a temperatura ambiente senza una scintilla!), mentre $\Delta H$ dipende solo da reagenti e prodotti e determina il <strong>calore scambiato</strong>. Un <strong>catalizzatore</strong> abbassa $E_a$ velocizzando la reazione, ma <em>non modifica mai $\Delta H$</em>!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Combustione</div>
  <p>Reazione redox esotermica rapida tra un <strong>combustibile</strong> (riducente) e un <strong>comburente</strong> (ossidante, di solito $\text{O}_2$), innescata superando l'energia di attivazione $E_a$. Anche l'idrogeno brucia dando un combustibile «pulito»: $2\,\text{H}_2 + \text{O}_2 \to 2\,\text{H}_2\text{O}$ (zero $\text{CO}_2$!).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Variazione di entalpia ($\Delta H$)</div>
  <p>Calore scambiato da una reazione a pressione costante: $\Delta H = H_{\text{prodotti}} - H_{\text{reagenti}}$. Convenzione termodinamica: <strong>$\Delta H < 0$</strong> = esotermica (calore liberato); <strong>$\Delta H > 0$</strong> = endotermica (calore assorbito).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Energia di attivazione ($E_a$)</div>
  <p>Energia minima che le molecole reagenti devono possedere durante un urto affinché la reazione possa avvenire, rompendo i legami iniziali per formare lo stato di transizione. È sempre positiva ($E_a > 0$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule generali di bilanciamento per la combustione completa</div>
  <p><strong>1. Idrocarburo generico $\text{C}_x\text{H}_y$:</strong></p>
  $$\text{C}_x\text{H}_y + \left(x + \frac{y}{4}\right)\text{O}_2 \longrightarrow x\,\text{CO}_2 + \frac{y}{2}\,\text{H}_2\text{O}$$
  <p><strong>2. Composto organico ossigenato $\text{C}_x\text{H}_y\text{O}_z$ (es. alcoli, zuccheri):</strong></p>
  $$\text{C}_x\text{H}_y\text{O}_z + \left(x + \frac{y}{4} - \frac{z}{2}\right)\text{O}_2 \longrightarrow x\,\text{CO}_2 + \frac{y}{2}\,\text{H}_2\text{O}$$
  <p><em>Nota:</em> se il coefficiente davanti a $\text{O}_2$ risulta frazionario, moltiplica l'intera equazione per $2$ (o $4$) per ottenere interi minimi.</p>
  <p><strong>3. Aria stechiometrica richiesta (al $21\%$ in volume di $\text{O}_2$):</strong></p>
  $$V_{\text{aria}} = \frac{V_{\text{O}_2}}{0{,}21} \approx 4{,}76 \cdot V_{\text{O}_2}.$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Caratteristica</th>
        <th>Combustione completa</th>
        <th>Combustione incompleta</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Disponibilità di $\text{O}_2$</td>
        <td>Sufficiente o in eccesso</td>
        <td>Insufficiente (difetto di aria/$\text{O}_2$)</td>
      </tr>
      <tr>
        <td>Prodotto del carbonio</td>
        <td><strong>$\text{CO}_2$</strong> (n.o. $\text{C} = +4$)</td>
        <td><strong>$\text{CO}$</strong> ($+2$) e/o <strong>$\text{C}$</strong> fuliggine ($0$)</td>
      </tr>
      <tr>
        <td>Colore della fiamma</td>
        <td>Azzurra / blu trasparente</td>
        <td>Gialla / arancione con fumo nero</td>
      </tr>
      <tr>
        <td>Calore liberato</td>
        <td><strong>Massimo</strong></td>
        <td>Minore (energia «sprecata» in $\text{CO}$ o $\text{C}$)</td>
      </tr>
      <tr>
        <td>Impatto principale</td>
        <td>Effetto serra ($\text{CO}_2$)</td>
        <td>Tossicità acuta ($\text{CO}$) e polveri sottili ($\text{PM}$)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Derivazione della formula generale di bilanciamento per $\text{C}_x\text{H}_y\text{O}_z$</div>
  <p>Partiamo da $\text{C}_x\text{H}_y\text{O}_z + b\,\text{O}_2 \longrightarrow c\,\text{CO}_2 + d\,\text{H}_2\text{O}$:</p>
  <ol>
    <li>Bilancio del carbonio: $c = x$.</li>
    <li>Bilancio dell'idrogeno: $2d = y \implies d = \dfrac{y}{2}$.</li>
    <li>Bilancio dell'ossigeno: $z + 2b = 2c + d = 2x + \dfrac{y}{2}$. Isolando $b$:
    $$b = \frac{2x + \frac{y}{2} - z}{2} = \mathbf{x + \frac{y}{4} - \frac{z}{2}}. \quad \square$$</li>
  </ol>
  <p>Per gli idrocarburi puri si pone $z = 0$. Esempio istantaneo per l'etanolo ($\text{C}_2\text{H}_6\text{O}$): $b = 2 + \frac{6}{4} - \frac{1}{2} = 2 + 1{,}5 - 0{,}5 = \mathbf{3} \implies \text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 \to 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}$.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché un fiammifero acceso non parte finché non lo strofini?</div>
  <p>La combustione è termodinamicamente favoritissima ($\Delta H \ll 0$): l'energia dei prodotti è molto inferiore a quella dei reagenti. Tuttavia, la <em>termodinamica</em> dice solo se una reazione è spontanea, non quanto è <em>veloce</em>! A temperatura ambiente quasi nessuna molecola possiede l'energia cinetica minima $E_a$ necessaria a rompere il forte doppio legame $\text{O=O}$ ($\sim 498\text{ kJ/mol}$) e i legami del combustibile. Lo strofinio fornisce l'energia di innesco locale per superare $E_a$; poi il calore esotermico liberato dai primi prodotti porta istantaneamente le molecole vicine oltre $E_a$, sostenendo la fiamma.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Combustione completa dell'etanolo e massa di $\text{CO}_2$ prodotta</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quanti grammi di $\text{CO}_2$ ($M=44$) e quanti grammi di $\text{H}_2\text{O}$ ($M=18$) si ottengono bruciando completamente $92\text{ g}$ di etanolo ($\text{C}_2\text{H}_5\text{OH}, M=46$)? Quante moli di $\text{O}_2$ servono?</p>
    <ol class="step-list">
      <li><strong>Equazione bilanciata:</strong> $\text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 \longrightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}$.</li>
      <li><strong>Moli di etanolo:</strong> $n = \dfrac{92}{46} = \mathbf{2{,}0\text{ mol}}$.</li>
      <li><strong>Moli e masse richieste:</strong>
        <ul>
          <li>$\text{O}_2$ necessario: $3 \cdot 2{,}0 = \mathbf{6{,}0\text{ mol}}$ ($192\text{ g}$).</li>
          <li>$\text{CO}_2$ prodotto: $2 \cdot 2{,}0 = 4{,}0\text{ mol} \implies 4{,}0 \cdot 44 = \mathbf{176\text{ g}}$.</li>
          <li>$\text{H}_2\text{O}$ prodotto: $3 \cdot 2{,}0 = 6{,}0\text{ mol} \implies 6{,}0 \cdot 18 = \mathbf{108\text{ g}}$.</li>
        </ul>
      </li>
      <li><em>Controllo Lavoisier:</em> $92 + 192 = 284\text{ g}$; $176 + 108 = 284\text{ g}$. Esatto!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Calcolo del volume d'aria necessario per bruciare metano</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quanti litri di <strong>aria secca</strong> ($21\%$ in volume di $\text{O}_2$) occorrono per bruciare completamente $10{,}5\text{ L}$ di metano ($\text{CH}_4$) alle stesse condizioni di $T$ e $P$?</p>
    <ol class="step-list">
      <li><strong>Equazione bilanciata:</strong> $\text{CH}_4{}_{(g)} + 2\,\text{O}_2{}_{(g)} \longrightarrow \text{CO}_2{}_{(g)} + 2\,\text{H}_2\text{O}_{(g)}$.</li>
      <li><strong>Volume di $\text{O}_2$ puro richiesto:</strong> rapporto $1:2 \implies V(\text{O}_2) = 2 \cdot 10{,}5 = \mathbf{21{,}0\text{ L}}$.</li>
      <li><strong>Volume di aria corrispondente:</strong> poiché l'ossigeno è il $21\%$ dell'aria:
      $$V_{\text{aria}} = \frac{21{,}0\text{ L}}{0{,}21} = \mathbf{100\text{ L}}\text{ di aria!}$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto termochimico: esotermica vs endotermica e catalizzatore</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Considera la combustione dell'idrogeno $2\,\text{H}_2{}_{(g)} + \text{O}_2{}_{(g)} \longrightarrow 2\,\text{H}_2\text{O}_{(g)}$ con $\Delta H = -484\text{ kJ}$ (per la reazione scritta). (a) Quanto calore si libera bruciando $1{,}0\text{ g}$ di $\text{H}_2$ ($M=2$)? (b) Qual è il $\Delta H$ della reazione inversa (elettrolisi del vapore)? (c) Aggiungendo platino come catalizzatore, come cambiano $E_a$ e $\Delta H$?</p>
    <ol class="step-list">
      <li><strong>(a) Calore liberato da $1{,}0\text{ g}$ di $\text{H}_2$:</strong> $1{,}0\text{ g}$ è $0{,}50\text{ mol}$ di $\text{H}_2$. L'equazione scritta brucia <strong>$2\text{ mol}$</strong> di $\text{H}_2$ liberando $484\text{ kJ}$, cioè $242\text{ kJ/mol di }\text{H}_2$. Quindi per $0{,}50\text{ mol}$ si liberano <strong>$121\text{ kJ}$</strong> ($\Delta H = -121\text{ kJ}$).</li>
      <li><strong>(b) Reazione inversa ($2\,\text{H}_2\text{O} \to 2\,\text{H}_2 + \text{O}_2$):</strong> invertendo la reazione si inverte il segno di $\Delta H$: $\mathbf{\Delta H = +484\text{ kJ}}$ (fortemente <em>endotermica</em>: bisogna fornire energia elettrica!).</li>
      <li><strong>(c) Effetto del catalizzatore ($\text{Pt}$):</strong> <strong>abbassa $E_a$</strong> (accelerando enormemente la reazione), mentre lascia <strong>invariato $\Delta H$</strong> ($-484\text{ kJ}$).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 220" width="720" height="220" role="img" aria-label="Profili energetici di reazione esotermica (combustione, Delta H negativo) con confronto curva non catalizzata e catalizzata">
    <defs>
      <marker id="arr-en" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,1 L6,3.5 L0,6 Z" fill="#c9d1d9"></path>
      </marker>
    </defs>

    <!-- Left panel: Exothermic -->
    <rect x="20" y="16" width="380" height="188" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="210" y="37" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">Esotermica (Combustione): ΔH &lt; 0</text>

    <!-- Axes -->
    <line x1="60" y1="180" x2="375" y2="180" stroke="#c9d1d9" stroke-width="1.8" marker-end="url(#arr-en)"></line>
    <line x1="60" y1="180" x2="60" y2="48" stroke="#c9d1d9" stroke-width="1.8" marker-end="url(#arr-en)"></line>
    <text x="48" y="114" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle" transform="rotate(-90 48 114)">Energia (H)</text>
    <text x="218" y="196" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Coordinata di reazione →</text>

    <!-- Baseline reactants -->
    <line x1="65" y1="112" x2="355" y2="112" stroke="#444c56" stroke-width="1" stroke-dasharray="4,3"></line>

    <!-- Uncatalyzed curve -->
    <path d="M 70 112 L 118 112 C 155 112 162 56 205 56 C 248 56 262 158 308 158 L 358 158" fill="none" stroke="#f78166" stroke-width="2.8"></path>

    <!-- Catalyzed curve -->
    <path d="M 118 112 C 155 112 168 82 205 82 C 242 82 258 158 308 158" fill="none" stroke="#3fb950" stroke-width="2.2" stroke-dasharray="5,3"></path>

    <!-- Ea indicator -->
    <line x1="205" y1="112" x2="205" y2="58" stroke="#e3b341" stroke-width="1.6"></line>
    <text x="212" y="70" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#e3b341">Eₐ</text>
    <text x="242" y="96" font-family="system-ui, sans-serif" font-size="9.5" fill="#3fb950">catalizz.</text>

    <!-- Delta H indicator -->
    <line x1="330" y1="112" x2="330" y2="156" stroke="#58a6ff" stroke-width="2"></line>
    <text x="336" y="138" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#58a6ff">ΔH &lt; 0</text>

    <text x="92" y="105" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">Reagenti</text>
    <text x="330" y="172" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">Prodotti</text>

    <!-- Right panel: Endothermic -->
    <rect x="418" y="16" width="282" height="188" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="559" y="37" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">Endotermica: ΔH &gt; 0</text>

    <line x1="452" y1="180" x2="678" y2="180" stroke="#c9d1d9" stroke-width="1.8" marker-end="url(#arr-en)"></line>
    <line x1="452" y1="180" x2="452" y2="48" stroke="#c9d1d9" stroke-width="1.8" marker-end="url(#arr-en)"></line>
    <text x="565" y="196" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Coordinata di reazione →</text>

    <line x1="456" y1="154" x2="668" y2="154" stroke="#444c56" stroke-width="1" stroke-dasharray="4,3"></line>
    <path d="M 460 154 L 496 154 C 525 154 532 58 568 58 C 600 58 608 104 636 104 L 672 104" fill="none" stroke="#58a6ff" stroke-width="2.8"></path>

    <line x1="652" y1="154" x2="652" y2="106" stroke="#39c5cf" stroke-width="2"></line>
    <text x="646" y="133" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#39c5cf" text-anchor="end">ΔH &gt; 0</text>

    <text x="480" y="146" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">Reagenti</text>
    <text x="642" y="96" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">Prodotti</text>
  </svg>
  <div class="visual-caption">Figura 1 — Profili entalpici a confronto. Nella combustione (sinistra, $\Delta H < 0$) il sistema libera calore; un catalizzatore (curva verde tratteggiata) abbassa $E_a$ lasciando identico $\Delta H$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Confronto visivo tra prodotti e resa termica della combustione completa (CO2) e incompleta (CO e fuliggine C) del carbonio">
    <rect x="20" y="16" width="680" height="123" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="360" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Scala di ossidazione del carbonio nelle combustioni</text>

    <!-- 3 stages -->
    <rect x="52" y="56" width="180" height="62" rx="7" fill="rgba(154,164,178,0.22)" stroke="#9aa4b2" stroke-width="1.6"></rect>
    <text x="142" y="79" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">C (n.o. 0)</text>
    <text x="142" y="97" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Fuliggine / particolato</text>
    <text x="142" y="111" font-family="system-ui, sans-serif" font-size="10" fill="#f78166" text-anchor="middle">Forte carenza di O₂</text>

    <text x="251" y="92" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#e3b341" text-anchor="middle">→</text>

    <rect x="270" y="56" width="180" height="62" rx="7" fill="rgba(227,179,65,0.22)" stroke="#e3b341" stroke-width="1.6"></rect>
    <text x="360" y="79" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e3b341" text-anchor="middle">CO (n.o. +2)</text>
    <text x="360" y="97" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Monossido di carbonio</text>
    <text x="360" y="111" font-family="system-ui, sans-serif" font-size="10" fill="#f78166" text-anchor="middle">Comb. incompleta · TOSSICO</text>

    <text x="469" y="92" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#3fb950" text-anchor="middle">→</text>

    <rect x="488" y="56" width="180" height="62" rx="7" fill="rgba(63,185,80,0.22)" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="578" y="79" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#3fb950" text-anchor="middle">CO₂ (n.o. +4)</text>
    <text x="578" y="97" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Anidride carbonica</text>
    <text x="578" y="111" font-family="system-ui, sans-serif" font-size="10" fill="#3fb950" text-anchor="middle">Comb. completa · Max calore</text>
  </svg>
  <div class="visual-caption">Figura 2 — Al crescere della disponibilità di ossigeno, il carbonio raggiunge gradi di ossidazione più elevati ($0 \to +2 \to +4$) liberando sempre più energia.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere il volume di ossigeno con il volume di aria</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Per bruciare $1\text{ L}$ di $\text{CH}_4$ servono $2\text{ L}$ di aria».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $2\text{ L}$ è il volume di <strong>ossigeno puro ($\text{O}_2$)</strong>! L'aria contiene solo circa il $21\%$ di ossigeno (il resto è quasi tutto azoto inerte $\text{N}_2$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dividi sempre il volume di $\text{O}_2$ per $0{,}21$: $V_{\text{aria}} = 2 / 0{,}21 \approx \mathbf{9{,}5\text{ L}}$ di aria!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sbagliare il segno di $\Delta H$ per le reazioni esotermiche</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La combustione scalda l'ambiente, quindi ha $\Delta H$ positivo».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il segno di $\Delta H$ si riferisce sempre al <strong>sistema chimico</strong>, non all'ambiente! Se il sistema <em>cede</em> calore all'esterno, la sua energia diminuisce ($\Delta H < 0$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> <strong>esotermica = $\Delta H < 0$</strong> (sistema perde energia, ambiente si scalda); <strong>endotermica = $\Delta H > 0$</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che un catalizzatore aumenti il calore liberato ($\Delta H$) da una combustione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il catalizzatore abbassa l'energia di attivazione e rende la reazione più esotermica».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'entalpia iniziale dei reagenti e quella finale dei prodotti non dipendono dal percorso scelto!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> un catalizzatore modifica solo la <em>cinetica</em> (abbassa $E_a$, aumenta la velocità), ma lascia <strong>$\Delta H$ rigorosamente invariato</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare l'atomo di ossigeno già presente nel combustibile ossigenato</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> bilanciare l'etanolo ($\text{C}_2\text{H}_5\text{OH}$) come se fosse $\text{C}_2\text{H}_6$, scrivendo $\frac{7}{2}\,\text{O}_2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'etanolo contiene già $1$ atomo di ossigeno nella propria molecola!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa la formula per $\text{C}_x\text{H}_y\text{O}_z$: $b = x + \frac{y}{4} - \frac{z}{2} = 2 + 1{,}5 - 0{,}5 = \mathbf{3\,\text{O}_2}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Natura della combustione:</strong> reazione <strong>redox fortemente esotermica</strong> ($\Delta H < 0$) tra combustibile (riducente) e comburente ($\text{O}_2$, ossidante), innescata da $E_a$.</li>
    <li><strong>Completa vs incompleta:</strong> eccesso di $\text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}$ (max calore); carenza di $\text{O}_2 \to \text{CO}$ (tossico!) e/o $\text{C}$ (fuliggine).</li>
    <li><strong>Formula generale:</strong> $\text{C}_x\text{H}_y\text{O}_z + \left(x + \frac{y}{4} - \frac{z}{2}\right)\text{O}_2 \to x\,\text{CO}_2 + \frac{y}{2}\,\text{H}_2\text{O}$.</li>
    <li><strong>Volume d'aria:</strong> $V_{\text{aria}} = V_{\text{O}_2} / 0{,}21 \approx 4{,}76 \cdot V_{\text{O}_2}$.</li>
    <li><strong>Energetica:</strong> $\Delta H < 0$ esotermica, $\Delta H > 0$ endotermica; il catalizzatore abbassa $E_a$ ma <strong>non cambia $\Delta H$</strong>.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Bilancia la combustione completa del propano ($\text{C}_3\text{H}_8$) e del metanolo ($\text{CH}_3\text{OH}$).</p>`,
      answer: String.raw`$\text{C}_3\text{H}_8 + 5\,\text{O}_2 \to 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$; &nbsp; $2\,\text{CH}_3\text{OH} + 3\,\text{O}_2 \to 2\,\text{CO}_2 + 4\,\text{H}_2\text{O}$.`,
      solution: String.raw`
<ol>
  <li><strong>Propano ($\text{C}_3\text{H}_8$):</strong> $b = 3 + \frac{8}{4} = 5 \implies \mathbf{\text{C}_3\text{H}_8 + 5\,\text{O}_2 \longrightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}}$.</li>
  <li><strong>Metanolo ($\text{CH}_4\text{O}$):</strong> $b = 1 + \frac{4}{4} - \frac{1}{2} = \frac{3}{2}$. Moltiplicando per $2$: $\mathbf{2\,\text{CH}_3\text{OH} + 3\,\text{O}_2 \longrightarrow 2\,\text{CO}_2 + 4\,\text{H}_2\text{O}}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Classifica come <strong>esotermico ($\Delta H < 0$)</strong> o <strong>endotermico ($\Delta H > 0$)</strong> ciascun processo: (a) combustione della legna; (b) fusione del ghiaccio; (c) fotosintesi clorofilliana; (d) respirazione cellulare.</p>`,
      answer: String.raw`(a) esotermico; (b) endotermico; (c) endotermico; (d) esotermico.`,
      solution: String.raw`
<ul>
  <li><strong>(a) Combustione della legna:</strong> libera calore $\to$ <strong>esotermico ($\Delta H < 0$)</strong>.</li>
  <li><strong>(b) Fusione del ghiaccio:</strong> assorbe calore $\to$ <strong>endotermico ($\Delta H > 0$)</strong>.</li>
  <li><strong>(c) Fotosintesi:</strong> assorbe energia luminosa solare $\to$ <strong>endotermico ($\Delta H > 0$)</strong>.</li>
  <li><strong>(d) Respirazione cellulare:</strong> ossidazione controllata del glucosio che libera energia $\to$ <strong>esotermico ($\Delta H < 0$)</strong>.</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In una stufa difettosa il metano ($\text{CH}_4$) brucia in difetto di ossigeno producendo solo monossido di carbonio ($\text{CO}$) e acqua. Scrivi l'equazione bilanciata e calcola quanti litri di $\text{CO}$ (a $T, P$ costanti) si formano bruciando $8\text{ L}$ di $\text{CH}_4$ con $12\text{ L}$ di $\text{O}_2$. Confronta il volume di $\text{O}_2$ consumato con quello richiesto dalla combustione completa.</p>`,
      answer: String.raw`$2\,\text{CH}_4 + 3\,\text{O}_2 \to 2\,\text{CO} + 4\,\text{H}_2\text{O}$; si formano $8\text{ L}$ di $\text{CO}$ (la completa richiederebbe $16\text{ L}$ di $\text{O}_2$).`,
      solution: String.raw`
<ol>
  <li><strong>Equazione bilanciata:</strong> $\mathbf{2\,\text{CH}_4 + 3\,\text{O}_2 \longrightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O}}$ (verifica: $2\text{ C},\ 8\text{ H},\ 6\text{ O}$ per lato).</li>
  <li><strong>Stechiometria volumetrica:</strong> $Q_{\text{CH}_4} = 8/2 = 4$; $Q_{\text{O}_2} = 12/3 = 4$. Rapporto esattamente stechiometrico!</li>
  <li><strong>Volume di $\text{CO}$ formato:</strong> $2 \cdot 4 = \mathbf{8\text{ L}}$ di $\text{CO}$.</li>
  <li><strong>Confronto:</strong> la combustione completa ($\text{CH}_4 + 2\,\text{O}_2 \to \text{CO}_2 + 2\,\text{H}_2\text{O}$) avrebbe richiesto $2 \cdot 8 = \mathbf{16\text{ L}}$ di $\text{O}_2$, cioè il $33\%$ in più.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Quanti litri di <strong>aria secca</strong> (misurati in condizioni STP, con $21\%$ in volume di $\text{O}_2$) occorrono per bruciare completamente $11{,}6\text{ g}$ di butano ($\text{C}_4\text{H}_{10}, M = 58\text{ g/mol}$)?</p>`,
      answer: String.raw`Circa $138{,}7\text{ L}$ di aria.`,
      solution: String.raw`
<ol>
  <li><strong>Equazione bilanciata:</strong> $2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \longrightarrow 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}$.</li>
  <li><strong>Moli di butano:</strong> $n = \dfrac{11{,}6}{58} = \mathbf{0{,}20\text{ mol}}$.</li>
  <li><strong>Moli di $\text{O}_2$:</strong> $n(\text{O}_2) = 0{,}20 \cdot \dfrac{13}{2} = \mathbf{1{,}30\text{ mol}}$.</li>
  <li><strong>Volume di $\text{O}_2$ in STP:</strong> $V(\text{O}_2) = 1{,}30 \cdot 22{,}4 = \mathbf{29{,}12\text{ L}}$.</li>
  <li><strong>Volume di aria richiesto:</strong> $V_{\text{aria}} = \dfrac{29{,}12}{0{,}21} \approx \mathbf{138{,}7\text{ L}}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una combustione completa di un idrocarburo $\text{C}_x\text{H}_y$ produce, nelle stesse condizioni di temperatura e pressione, $3\text{ L}$ di $\text{CO}_2$ e $4\text{ L}$ di vapore acqueo ($\text{H}_2\text{O}_{(g)}$) a partire da $1\text{ L}$ di idrocarburo. Qual è la formula molecolare dell'idrocarburo e quanti litri di $\text{O}_2$ sono stati consumati?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{C}_3\text{H}_4$, con $4\text{ L}$ di $\text{O}_2$` },
        { label: "B", text: String.raw`$\text{C}_3\text{H}_6$, con $4{,}5\text{ L}$ di $\text{O}_2$` },
        { label: "C", text: String.raw`$\text{C}_3\text{H}_8$, con $5\text{ L}$ di $\text{O}_2$` },
        { label: "D", text: String.raw`$\text{C}_3\text{H}_8$, con $10\text{ L}$ di $\text{O}_2$` },
        { label: "E", text: String.raw`$\text{C}_4\text{H}_6$, con $5{,}5\text{ L}$ di $\text{O}_2$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Per la legge di Avogadro, $1\text{ mol}$ di $\text{C}_x\text{H}_y$ produce $3\text{ mol}$ di $\text{CO}_2$ e $4\text{ mol}$ di $\text{H}_2\text{O}$:</p>
<ul>
  <li>Carbonio: $x = 3$.</li>
  <li>Idrogeno: $y = 2 \cdot 4 = 8$. Quindi l'idrocarburo è il <strong>propano ($\text{C}_3\text{H}_8$)</strong>!</li>
  <li>Ossigeno necessario: $3 \cdot 2 + 4 \cdot 1 = 10$ atomi di $\text{O}$, pari a <strong>$5\text{ L}$ di $\text{O}_2$</strong>.</li>
</ul>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\text{C}_3\text{H}_4$):</strong> dimentica di moltiplicare per $2$ il numero di moli di $\text{H}_2\text{O}$ per ottenere gli atomi di $\text{H}$.</li>
    <li><strong>D ($10\text{ L}$ di $\text{O}_2$):</strong> confonde gli atomi di ossigeno ($10$) con le molecole biatomiche $\text{O}_2$ ($5$).</li>
    <li><strong>B ed E:</strong> rapporti $\text{C}:\text{H}$ incoerenti con $3\ \text{CO}_2$ e $4\ \text{H}_2\text{O}$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Perché la <strong>combustione incompleta</strong> in una caldaia o in un braciere al chiuso è estremamente pericolosa per l'essere umano?</p>`,
      options: [
        { label: "A", text: String.raw`Perché assorbe calore congelando l'aria della stanza` },
        { label: "B", text: String.raw`Perché produce monossido di carbonio ($\text{CO}$), gas inodore e tossico che blocca il trasporto di ossigeno da parte dell'emoglobina` },
        { label: "C", text: String.raw`Perché genera ozono stratosferico ad alta quota` },
        { label: "D", text: String.raw`Perché libera esclusivamente azoto puro ($\text{N}_2$)` },
        { label: "E", text: String.raw`Perché produce vapore acqueo esplosivo` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>In carenza di ossigeno il carbonio non riesce ad ossidarsi fino a $\text{CO}_2$ e forma <strong>monossido di carbonio ($\text{CO}$)</strong>, un gas incolore, inodore e insapore che si lega all'emoglobina del sangue formando carbossiemoglobina con affinità $\sim 200\text{–}250$ volte superiore rispetto a $\text{O}_2$, provocando ipossia grave fino alla morte.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> anche la combustione incompleta è <em>esotermica</em> (libera meno calore della completa, ma non assorbe calore!).</li>
    <li><strong>C:</strong> falso; riguarda la chimica atmosferica ad alta quota.</li>
    <li><strong>D ed E:</strong> affermazioni prive di fondamento chimico.</li>
  </ul>
</div>
`
    }
  ]
};
