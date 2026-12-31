window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-06"] = {
  id: "m3-06",
  sections: {
    intro: String.raw`
<p>Il <strong>primo principio della termodinamica</strong> è l'estensione del principio di conservazione dell'energia ai fenomeni termici: afferma che l'energia interna $U$ di un sistema può variare solo scambiando <strong>calore $Q$</strong> con l'ambiente o compiendo/subendo <strong>lavoro meccanico $W$</strong>.</p>
<p>Nel TOLC-I le domande sul primo principio si appoggiano quasi sempre al <strong>diagramma $p$-$V$ (piano di Clapeyron)</strong> e alle quattro trasformazioni fondamentali di un gas perfetto: <strong>isocora</strong>, <strong>isobara</strong>, <strong>isoterma</strong> e <strong>adiabatica</strong>, oltre ai <strong>cicli termodinamici</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Enunciare e applicare il <strong>primo principio della termodinamica</strong> ($\Delta U = Q - W$) rispettando con rigore la convenzione dei segni.</li>
  <li>Calcolare il <strong>lavoro termodinamico</strong> come <em>area con segno</em> nel piano $p$-$V$ (positivo in espansione, negativo in compressione).</li>
  <li>Analizzare bilancio di $Q$, $W$ e $\Delta U$ nelle trasformazioni <strong>isocora</strong>, <strong>isobara</strong>, <strong>isoterma</strong> e <strong>adiabatica</strong>.</li>
  <li>Calcolare lavoro netto e calore scambiato in un <strong>ciclo termodinamico chiuso</strong> ($\Delta U_{\text{ciclo}} = 0$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 2.4, 2.6, 3.3, 3.4 e 3.5: lavoro meccanico, pressione, calore specifico, equazione di stato ed energia interna $U(T)$ del gas perfetto.</p>
`,
    theory: String.raw`
<h3>1. Funzioni di stato vs grandezze di scambio e primo principio</h3>
<p>L'<strong>energia interna $U$</strong> è una <strong>funzione di stato</strong>: il suo valore dipende unicamente dallo stato termodinamico attuale del sistema (e per un gas perfetto, solo dalla temperatura $T$), non da come il sistema ci è arrivato. Al contrario, il <strong>calore $Q$</strong> e il <strong>lavoro $W$</strong> <em>non</em> sono funzioni di stato: dipendono dal particolare percorso seguito nel piano $p$-$V$.</p>
<p>Nella convenzione standard della fisica (utilizzata nei test italiani e ingegneristici):</p>
<ul>
  <li>$Q > 0$ se il calore è <strong>assorbito</strong> dal sistema; $Q < 0$ se è <strong>ceduto</strong> dal sistema.</li>
  <li>$W > 0$ se il lavoro è <strong>compiuto dal sistema</strong> sull'ambiente (<strong>espansione</strong>, $\Delta V > 0$); $W < 0$ se è <strong>subito dal sistema</strong> (<strong>compressione</strong>, $\Delta V < 0$).</li>
</ul>
<p>Con questa convenzione il <strong>primo principio della termodinamica</strong> si scrive: <strong>$\Delta U = Q - W$</strong> (in modo equivalente: $Q = \Delta U + W$).</p>

<h3>2. Il lavoro nel piano $p$-$V$</h3>
<p>Quando un gas spinge un pistone di area $A$ per un piccolo spostamento $\Delta x$ a pressione $p$, la forza è $F = pA$ e il lavoro è $\Delta W = F\,\Delta x = p\,(A\,\Delta x) = p\,\Delta V$. Nel diagramma pressione-volume (<strong>piano di Clapeyron</strong>), il modulo del lavoro coincide sempre con l'<strong>area</strong> compresa tra la curva della trasformazione e l'asse dei volumi $V$: positiva se il volume cresce (freccia verso destra), negativa se diminuisce (freccia verso sinistra).</p>

<h3>3. Le quattro trasformazioni fondamentali di un gas perfetto</h3>
<ul>
  <li><strong>Isocora ($V = \text{cost}$):</strong> nessun cambiamento di volume $\implies W = 0$. Tutto il calore scambiato va in energia interna: $\Delta U = Q = nC_V\Delta T$. Nel piano $p$-$V$ è un segmento verticale.</li>
  <li><strong>Isobara ($p = \text{cost}$):</strong> il lavoro ha la formula immediata $W = p\,\Delta V = nR\Delta T$. Il calore è $Q = nC_p\Delta T$, con la <em>relazione di Mayer</em> $C_p = C_V + R$ (serve più calore a pressione costante perché parte dell'energia viene spesa in lavoro di espansione!).</li>
  <li><strong>Isoterma ($T = \text{cost}$):</strong> poiché $U$ dipende solo da $T$, $\Delta U = 0$! Dunque tutto il calore assorbito diventa lavoro: $Q = W = nRT\ln(V_f/V_i)$.</li>
  <li><strong>Adiabatica ($Q = 0$, nessun scambio di calore):</strong> trasformazione isolata termicamente o molto rapida. Si ha $\Delta U = -W$: in un'<em>espansione adiabatica</em> ($W > 0$) l'energia interna cala e il gas si <strong>raffredda</strong> ($\Delta T < 0$, come la bomboletta spray che diventa fredda!); in una <em>compressione adiabatica</em> ($W < 0$) il gas si <strong>riscalda</strong> (come nella pompa da bicicletta!). Nel piano $p$-$V$ segue $pV^\gamma = \text{cost}$ (con $\gamma = C_p/C_V > 1$), più ripida dell'isoterma.</li>
</ul>

<h3>4. Trasformazioni cicliche</h3>
<p>In un <strong>ciclo chiuso</strong> lo stato finale coincide con quello iniziale, per cui la variazione di ogni funzione di stato è nulla: $\Delta U_{\text{ciclo}} = 0$. Ne segue $Q_{\text{netto}} = W_{\text{netto}}$. Geometricamente, il modulo di $W_{\text{netto}}$ è l'<strong>area racchiusa dal ciclo</strong> nel piano $p$-$V$: è <strong>positivo</strong> se il ciclo è percorso in senso <em>orario</em> (macchina termica/motore) e <strong>negativo</strong> se percorso in senso <em>antiorario</em> (frigorifero/macchina operatrice).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Primo principio della termodinamica</div>
  <p>Per qualunque trasformazione termodinamica tra due stati di equilibrio vale $\Delta U = Q - W$, dove $\Delta U = U_f - U_i$ è la variazione di energia interna, $Q$ il calore assorbito dal sistema e $W$ il lavoro compiuto dal sistema verso l'esterno.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Trasformazione adiabatica</div>
  <p>Una trasformazione è <strong>adiabatica</strong> quando avviene senza scambio di calore con l'ambiente esterno ($Q = 0$), per esempio dentro pareti perfettamente isolanti o in modo così rapido da impedire il flusso termico.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Funzione di stato</div>
  <p>Una grandezza termodinamica è una <strong>funzione di stato</strong> se la sua variazione tra due stati dipende esclusivamente dagli stati iniziale e finale (e non dal percorso). L'energia interna $U$, $p$, $V$, $T$ e l'entropia $S$ sono funzioni di stato; $Q$ e $W$ <em>non</em> lo sono.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Tabella riassuntiva delle trasformazioni (gas perfetto, $n = \text{cost}$)</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Trasformazione</th>
          <th class="center">Legge</th>
          <th class="center">Lavoro $W$</th>
          <th class="center">Var. $\Delta U$</th>
          <th class="center">Calore $Q$</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Isocora</strong> ($V=\text{cost}$)</td>
          <td class="center">$p/T=\text{cost}$</td>
          <td class="center">$0$</td>
          <td class="center">$nC_V\Delta T$</td>
          <td class="center">$\Delta U = nC_V\Delta T$</td>
        </tr>
        <tr>
          <td><strong>Isobara</strong> ($p=\text{cost}$)</td>
          <td class="center">$V/T=\text{cost}$</td>
          <td class="center">$p\,\Delta V = nR\Delta T$</td>
          <td class="center">$nC_V\Delta T$</td>
          <td class="center">$nC_p\Delta T$</td>
        </tr>
        <tr>
          <td><strong>Isoterma</strong> ($T=\text{cost}$)</td>
          <td class="center">$pV=\text{cost}$</td>
          <td class="center">$nRT\ln(V_f/V_i)$</td>
          <td class="center">$0$</td>
          <td class="center">$W$</td>
        </tr>
        <tr>
          <td><strong>Adiabatica</strong> ($Q=0$)</td>
          <td class="center">$pV^\gamma=\text{cost}$</td>
          <td class="center">$-\Delta U = -nC_V\Delta T$</td>
          <td class="center">$nC_V\Delta T$</td>
          <td class="center">$0$</td>
        </tr>
        <tr>
          <td><strong>Ciclo chiuso</strong></td>
          <td class="center">$A \to A$</td>
          <td class="center">$\pm \text{Area ciclo}$</td>
          <td class="center">$0$</td>
          <td class="center">$W_{\text{ciclo}}$</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p><strong>Relazione di Mayer e indice adiabatico $\gamma = C_p/C_V$:</strong> $C_p - C_V = R$. Gas <em>monoatomico</em>: $C_V = \frac{3}{2}R, \; C_p = \frac{5}{2}R, \; \gamma = \frac{5}{3} \approx 1{,}67$. Gas <em>biatomico</em>: $C_V = \frac{5}{2}R, \; C_p = \frac{7}{2}R, \; \gamma = \frac{7}{5} = 1{,}40$.</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Relazione di Mayer ($C_p = C_V + R$)</div>
  <p>Consideriamo $n$ moli di gas perfetto che subiscono un riscaldamento $\Delta T$ in una trasformazione <em>isobara</em>. Per il primo principio vale $Q = \Delta U + W$.</p>
  <p>Sostituiamo: $Q = nC_p\Delta T$ (definizione di calore specifico molare a pressione costante), $\Delta U = nC_V\Delta T$ (valido in <em>ogni</em> trasformazione per un gas perfetto perché $U$ dipende solo da $T$!) e $W = p\Delta V = nR\Delta T$ (dall'equazione di stato a $p$ costante):</p>
  $$nC_p\Delta T = nC_V\Delta T + nR\Delta T.$$
  <p>Dividendo tutti i termini per $n\Delta T \neq 0$ otteniamo la relazione di Mayer: $C_p = C_V + R$, da cui $C_p > C_V$ sempre! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Segno del lavoro in un ciclo orario nel piano $p$-$V$</div>
  <p>Un ciclo chiuso percorso in senso <em>orario</em> è composto da un ramo superiore (espansione da $V_{\min}$ a $V_{\max}$ a pressione più alta, $W_{\text{sup}} > 0$) e da un ramo inferiore (compressione da $V_{\max}$ a $V_{\min}$ a pressione più bassa, $W_{\text{inf}} < 0$). Poiché l'area sottesa al ramo superiore è maggiore dell'area sottesa al ramo inferiore, $|W_{\text{sup}}| > |W_{\text{inf}}|$, quindi:</p>
  $$W_{\text{ciclo}} = W_{\text{sup}} + W_{\text{inf}} = +\text{Area racchiusa} > 0.$$
  <p>In senso antiorario i ruoli si scambiano e risulta $W_{\text{ciclo}} = -\text{Area racchiusa} < 0$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Bilancio del primo principio e convenzione dei segni</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un gas perfetto assorbe $Q = 500\,\text{J}$ di calore mentre subisce una compressione nella quale l'ambiente compie un lavoro di $200\,\text{J}$ sul gas. Calcola la variazione di energia interna $\Delta U$. La temperatura del gas aumenta o diminuisce?</p>
    <ol class="step-list">
      <li>Attenzione ai segni! Il gas <em>assorbe</em> calore $\implies Q = +500\,\text{J}$. Il gas <em>subisce</em> una compressione (lavoro negativo secondo la convenzione fisica) $\implies W = -200\,\text{J}$.</li>
      <li>Applichiamo il primo principio $\Delta U = Q - W$:
      $$\Delta U = 500 - (-200) = +700\,\text{J}.$$</li>
      <li>Poiché $\Delta U > 0$, la temperatura assoluta del gas <strong>aumenta</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Espansione isobara di un gas monoatomico</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un gas perfetto monoatomico si espande a pressione costante $p = 2{,}0 \times 10^5\,\text{Pa}$ da $V_1 = 0{,}010\,\text{m}^3$ ($10\,\text{L}$) a $V_2 = 0{,}030\,\text{m}^3$ ($30\,\text{L}$). Calcola $W$, $\Delta U$ e $Q$.</p>
    <ol class="step-list">
      <li><strong>Lavoro compiuto dal gas:</strong>
      $$W = p(V_2 - V_1) = (2{,}0 \times 10^5)(0{,}030 - 0{,}010) = (2{,}0 \times 10^5)(0{,}020) = +4000\,\text{J} = 4{,}0\,\text{kJ}.$$</li>
      <li><strong>Variazione di energia interna:</strong> per un gas monoatomico $U = \frac{3}{2}pV$, quindi:
      $$\Delta U = \frac{3}{2}p\,\Delta V = \frac{3}{2}W = \frac{3}{2}(4000) = +6000\,\text{J} = 6{,}0\,\text{kJ}.$$</li>
      <li><strong>Calore assorbito:</strong> dal primo principio $Q = \Delta U + W$:
      $$Q = 6000 + 4000 = +10\,000\,\text{J} = 10\,\text{kJ}.$$
      (Verifica: $Q = \frac{5}{2}p\Delta V = 2{,}5 \times 4000 = 10\,000\,\text{J}$: il $60\%$ va in $\Delta U$, il $40\%$ in lavoro!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Lavoro e calore in un ciclo rettangolare nel piano $p$-$V$</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un gas perfetto compie un ciclo rettangolare in senso <strong>orario</strong> nel piano $p$-$V$, con vertici di volume $V_1 = 2\,\text{L}$, $V_2 = 5\,\text{L}$ e pressioni $p_1 = 1{,}0 \times 10^5\,\text{Pa}$, $p_2 = 4{,}0 \times 10^5\,\text{Pa}$. Calcola il lavoro netto $W_{\text{ciclo}}$ e il calore netto $Q_{\text{ciclo}}$ scambiati in un ciclo completo.</p>
    <ol class="step-list">
      <li>Convertiamo la variazione di volume nel SI: $\Delta V = 5 - 2 = 3\,\text{L} = 3 \times 10^{-3}\,\text{m}^3$.</li>
      <li>Differenza di pressione: $\Delta p = (4{,}0 - 1{,}0) \times 10^5 = 3{,}0 \times 10^5\,\text{Pa}$.</li>
      <li>Poiché il ciclo è percorso in senso <strong>orario</strong>, il lavoro netto è positivo e pari all'area del rettangolo:
      $$W_{\text{ciclo}} = +\Delta p \cdot \Delta V = (3{,}0 \times 10^5)(3 \times 10^{-3}) = +900\,\text{J}.$$</li>
      <li>In un ciclo chiuso $\Delta U_{\text{ciclo}} = 0$, quindi dal primo principio:
      $$Q_{\text{ciclo}} = W_{\text{ciclo}} = +900\,\text{J}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Le quattro trasformazioni fondamentali di un gas perfetto nel piano pressione-volume p-V">
    <defs>
      <marker id="m306-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>

    <!-- Axes -->
    <line x1="80" y1="200" x2="460" y2="200" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m306-ax)"></line>
    <line x1="80" y1="212" x2="80" y2="26" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m306-ax)"></line>
    <text x="466" y="204" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3">V</text>
    <text x="64" y="34" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3">p</text>

    <!-- Start point (180, 90) -->
    <!-- Isobara right -->
    <line x1="180" y1="90" x2="390" y2="90" stroke="#58a6ff" stroke-width="3"></line>
    <polygon points="330,85 342,90 330,95" fill="#58a6ff"></polygon>
    <text x="295" y="78" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff">Isobara (p = cost)</text>

    <!-- Isoterma curve -->
    <path d="M 180 90 Q 250 138, 390 156" fill="none" stroke="#3fb950" stroke-width="3"></path>
    <text x="398" y="158" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">Isoterma (T = cost)</text>

    <!-- Adiabatica curve (steeper than isotherm!) -->
    <path d="M 180 90 Q 225 162, 330 184" fill="none" stroke="#f78166" stroke-width="3"></path>
    <text x="336" y="188" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166">Adiabatica (Q = 0)</text>

    <!-- Isocora vertical down -->
    <line x1="180" y1="90" x2="180" y2="184" stroke="#d2a8ff" stroke-width="3"></line>
    <polygon points="175,148 180,160 185,148" fill="#d2a8ff"></polygon>
    <text x="170" y="142" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="end">Isocora</text>
    <text x="170" y="156" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="end">(V = cost)</text>

    <!-- Start dot -->
    <circle cx="180" cy="90" r="5" fill="#e3b341"></circle>
    <text x="170" y="82" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341" text-anchor="end">Stato iniziale</text>

    <!-- Summary box on right -->
    <rect x="492" y="28" width="230" height="176" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
    <text x="607" y="54" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Chiave di lettura p-V</text>
    <line x1="508" y1="66" x2="706" y2="66" stroke="#30363d" stroke-width="1"></line>
    <text x="508" y="92" font-family="system-ui, sans-serif" font-size="11" fill="#58a6ff">• Espansione (→): W &gt; 0</text>
    <text x="508" y="114" font-family="system-ui, sans-serif" font-size="11" fill="#f78166">• Compressione (←): W &lt; 0</text>
    <text x="508" y="136" font-family="system-ui, sans-serif" font-size="11" fill="#d2a8ff">• Isocora (↓↑): W = 0</text>
    <text x="508" y="158" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950">• Adiabatica più ripida</text>
    <text x="508" y="174" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">  dell'isoterma (γ &gt; 1)</text>
    <text x="508" y="194" font-family="system-ui, sans-serif" font-size="10.5" fill="#e3b341">ΔU = Q − W  (sempre)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le quattro trasformazioni a confronto a partire dallo stesso stato iniziale nel piano di Clapeyron ($p$-$V$). L'adiabatica scende più rapidamente dell'isoterma perché durante l'espansione la temperatura diminuisce.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 175" width="720" height="175" role="img" aria-label="Ciclo orario (macchina termica, W positivo) vs ciclo antiorario (frigorifero, W negativo)">
    <!-- Clockwise -->
    <rect x="26" y="16" width="320" height="142" rx="8" fill="#1c2128" stroke="#3fb950" stroke-width="1.5"></rect>
    <text x="186" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">Ciclo ORARIO → Macchina termica</text>
    <rect x="108" y="56" width="156" height="66" fill="rgba(63, 185, 80, 0.16)" stroke="#3fb950" stroke-width="2.4"></rect>
    <polygon points="186,51 198,56 186,61" fill="#3fb950"></polygon>
    <polygon points="186,117 174,122 186,127" fill="#3fb950"></polygon>
    <text x="186" y="94" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">W_ciclo = +Area &gt; 0</text>
    <text x="186" y="144" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Produce lavoro utile · ΔU = 0 · Q_netto &gt; 0</text>

    <!-- Counter-clockwise -->
    <rect x="374" y="16" width="320" height="142" rx="8" fill="#1c2128" stroke="#f78166" stroke-width="1.5"></rect>
    <text x="534" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">Ciclo ANTIORARIO → Frigorifero</text>
    <rect x="456" y="56" width="156" height="66" fill="rgba(247, 129, 102, 0.16)" stroke="#f78166" stroke-width="2.4"></rect>
    <polygon points="534,51 522,56 534,61" fill="#f78166"></polygon>
    <polygon points="534,117 546,122 534,127" fill="#f78166"></polygon>
    <text x="534" y="94" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">W_ciclo = −Area &lt; 0</text>
    <text x="534" y="144" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Assorbe lavoro · ΔU = 0 · Q_netto &lt; 0</text>
  </svg>
  <div class="visual-caption">Figura 2 — Segno del lavoro netto in un ciclo termodinamico chiuso nel piano $p$-$V$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere «adiabatica» ($Q = 0$) con «isoterma» ($\Delta T = 0$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «In un'espansione adiabatica il gas non scambia calore, quindi la sua temperatura resta costante».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> anche senza scambiare calore ($Q = 0$), il gas compie lavoro espandendosi ($W > 0$) attingendo alla propria energia interna: $\Delta U = -W < 0$, quindi si <strong>raffredda</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> isoterma $\implies \Delta U = 0, Q = W$; adiabatica $\implies Q = 0, \Delta U = -W$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sbagliare il segno di $W$ in $\Delta U = Q - W$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> se l'ambiente compie $300\,\text{J}$ sul gas (compressione), sostituire $W = +300$ e ottenere $\Delta U = Q - 300$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> comprimendo un gas si <em>immette</em> energia nel sistema, quindi la sua energia interna deve <em>aumentare</em>, non diminuire!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> espansione ($V\uparrow$) $\implies W > 0$; compressione ($V\downarrow$) $\implies W < 0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere i litri e le atmosfere con i joule</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare $W = p\Delta V = 2\,\text{atm} \cdot 3\,\text{L} = 6\,\text{J}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $1\,\text{L}\cdot\text{atm} \approx 101{,}3\,\text{J}$, non $1\,\text{J}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> converti sempre $p$ in $\text{Pa}$ ($1\,\text{atm} \approx 1{,}013 \times 10^5\,\text{Pa}$) e $V$ in $\text{m}^3$ ($1\,\text{L} = 10^{-3}\,\text{m}^3$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Pensare che il lavoro sia zero solo in un'isoterma</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Siccome $T$ non cambia, in un'isoterma non si compie lavoro».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in un'isoterma il volume $V$ cambia e c'è un'area non nulla sotto l'iperbole! È nell'<strong>isocora</strong> ($V = \text{cost}$) che il lavoro è nullo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $W = 0$ in un'isocora; $\Delta U = 0$ in un'isoterma; $Q = 0$ in un'adiabatica.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Primo principio:</strong> $\Delta U = Q - W$ ($Q > 0$ assorbito; $W > 0$ espansione, $W < 0$ compressione).</li>
    <li><strong>Isocora ($V=\text{cost}$):</strong> $W = 0, \; \Delta U = Q$.</li>
    <li><strong>Isobara ($p=\text{cost}$):</strong> $W = p\Delta V, \; Q = nC_p\Delta T, \; C_p = C_V + R$ (Mayer).</li>
    <li><strong>Isoterma ($T=\text{cost}$):</strong> $\Delta U = 0, \; Q = W$.</li>
    <li><strong>Adiabatica ($Q=0$):</strong> $\Delta U = -W$ (espansione raffredda, compressione riscalda). Nel piano $p$-$V$ è più ripida dell'isoterma.</li>
    <li><strong>Ciclo chiuso:</strong> $\Delta U = 0 \implies Q_{\text{netto}} = W_{\text{netto}} = \pm \text{Area}$ ($+$ orario, $-$ antiorario).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un gas compie una trasformazione isobara alla pressione costante $p = 3{,}0 \times 10^5\,\text{Pa}$, passando da $V_1 = 2{,}0\,\text{L}$ a $V_2 = 6{,}0\,\text{L}$. Calcola il lavoro compiuto dal gas in joule.</p>`,
      answer: String.raw`$W = +1200\,\text{J}$.`,
      solution: String.raw`
<p>Convertiamo la variazione di volume: $\Delta V = (6{,}0 - 2{,}0)\,\text{L} = 4{,}0 \times 10^{-3}\,\text{m}^3$.</p>
$$W = p\,\Delta V = (3{,}0 \times 10^5\,\text{Pa})(4{,}0 \times 10^{-3}\,\text{m}^3) = +1200\,\text{J}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un gas perfetto racchiuso in un recipiente rigido assorbe $Q = 800\,\text{J}$ di calore. Quanto vale il lavoro compiuto dal gas e quanto vale la variazione della sua energia interna?</p>`,
      answer: String.raw`$W = 0\,\text{J}$; $\Delta U = +800\,\text{J}$.`,
      solution: String.raw`
<p>Il recipiente è rigido $\implies$ trasformazione isocora ($V = \text{cost}$) $\implies W = 0\,\text{J}$. Dal primo principio:</p>
$$\Delta U = Q - W = 800 - 0 = +800\,\text{J}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un'espansione isoterma, $2{,}0\,\text{mol}$ di gas perfetto alla temperatura $T = 300\,\text{K}$ compiono un lavoro $W = 2500\,\text{J}$. Quanto vale $\Delta U$ e quanto calore $Q$ scambia il gas? Indica se viene assorbito o ceduto.</p>`,
      answer: String.raw`$\Delta U = 0\,\text{J}$; $Q = +2500\,\text{J}$ (assorbito).`,
      solution: String.raw`
<p>Essendo un'isoterma di un gas perfetto ($\Delta T = 0$), la variazione di energia interna è rigorosamente nulla: $\Delta U = 0\,\text{J}$. Dal primo principio:</p>
$$0 = Q - W \implies Q = W = +2500\,\text{J}.$$
<p>Essendo $Q > 0$, il gas <strong>assorbe</strong> $2500\,\text{J}$ dall'ambiente.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un gas perfetto compie un ciclo triangolare nel piano $p$-$V$ in senso <strong>antiorario</strong> tra i vertici $A(1\,\text{L}, 2\,\text{atm})$, $B(5\,\text{L}, 2\,\text{atm})$ e $C(5\,\text{L}, 5\,\text{atm})$. Calcola il lavoro netto $W_{\text{ciclo}}$ in joule (usa $1\,\text{atm} = 1{,}0 \times 10^5\,\text{Pa}$).</p>`,
      answer: String.raw`$W_{\text{ciclo}} = -600\,\text{J}$.`,
      solution: String.raw`
<ol>
  <li>Base del triangolo: $\Delta V = 5 - 1 = 4\,\text{L} = 4 \times 10^{-3}\,\text{m}^3$.</li>
  <li>Altezza del triangolo: $\Delta p = 5 - 2 = 3\,\text{atm} = 3 \times 10^5\,\text{Pa}$.</li>
  <li>Area del triangolo: $\text{Area} = \frac{1}{2}\Delta V\,\Delta p = \frac{1}{2}(4 \times 10^{-3})(3 \times 10^5) = 600\,\text{J}$.</li>
  <li>Poiché il ciclo è percorso in senso <strong>antiorario</strong>, il lavoro netto è negativo: $W_{\text{ciclo}} = -600\,\text{J}$ (lavoro subito dal gas).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un gas perfetto si espande in modo <strong>adiabatico</strong> compiendo un lavoro $W = 400\,\text{J}$ sull'ambiente. Quali sono i valori di $Q$ e $\Delta U$ e come cambia la temperatura $T$?</p>`,
      options: [
        { label: "A", text: String.raw`$Q = 400\,\text{J}, \; \Delta U = 0, \; T$ costante` },
        { label: "B", text: String.raw`$Q = 0, \; \Delta U = +400\,\text{J}, \; T$ aumenta` },
        { label: "C", text: String.raw`$Q = 0, \; \Delta U = -400\,\text{J}, \; T$ diminuisce` },
        { label: "D", text: String.raw`$Q = -400\,\text{J}, \; \Delta U = 0, \; T$ costante` },
        { label: "E", text: String.raw`$Q = 0, \; \Delta U = 0, \; T$ diminuisce` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Una trasformazione adiabatica ha per definizione $Q = 0$. Trattandosi di un'espansione, il gas compie lavoro positivo ($W = +400\,\text{J}$). Dal primo principio:</p>
$$\Delta U = Q - W = 0 - 400 = -400\,\text{J}.$$
<p>Poiché $\Delta U < 0$ e per un gas perfetto $U$ è proporzionale a $T$, la temperatura <strong>diminuisce</strong> (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A e D:</strong> confondono adiabatica con isoterma ($\Delta U = 0$).</li>
    <li><strong>B:</strong> sbaglia il segno nel primo principio (confonde espansione con compressione adiabatica).</li>
    <li><strong>E:</strong> contraddittoria ($\Delta U = 0$ implica $T$ costante per un gas perfetto).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Perché il calore specifico molare a pressione costante ($C_p$) di un gas perfetto è sempre <strong>maggiore</strong> di quello a volume costante ($C_V$)?</p>`,
      options: [
        { label: "A", text: String.raw`Perché a pressione costante la temperatura non varia` },
        { label: "B", text: String.raw`Perché a pressione costante parte del calore fornito viene speso per compiere lavoro di espansione` },
        { label: "C", text: String.raw`Perché a volume costante il gas compie più lavoro` },
        { label: "D", text: String.raw`Perché l'energia interna aumenta di più a pressione costante per lo stesso $\Delta T$` },
        { label: "E", text: String.raw`Perché la massa molare cambia durante la riscaldatura isobara` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Per lo stesso aumento di temperatura $\Delta T$, la variazione di energia interna $\Delta U = nC_V\Delta T$ è identica in entrambe le trasformazioni. Tuttavia, a volume costante $W = 0$ e tutto il calore alza $T$; a pressione costante il gas si espande e compie lavoro $W = nR\Delta T > 0$, quindi occorre fornire calore aggiuntivo: $C_p = C_V + R > C_V$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> falsa (in un'isobara $V \propto T$, quindi $T$ varia).</li>
    <li><strong>C:</strong> opposto della realtà (a $V$ costante $W = 0$).</li>
    <li><strong>D:</strong> per un gas perfetto $\Delta U$ dipende solo da $\Delta T$, non dal tipo di trasformazione.</li>
    <li><strong>E:</strong> la massa molare è una costante chimica.</li>
  </ul>
</div>
`
    }
  ]
};
