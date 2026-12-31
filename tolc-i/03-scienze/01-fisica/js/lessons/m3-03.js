window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-03"] = {
  id: "m3-03",
  sections: {
    intro: String.raw`
<p>Che differenza c'è tra <strong>calore</strong> e <strong>temperatura</strong>? Perché al mare la sabbia brucia mentre l'acqua resta fresca, pur ricevendo la stessa radiazione solare? E perché mentre l'acqua bolle sul fornello la sua temperatura si ferma esattamente a $100\,^\circ\text{C}$ anche continuando a fornire calore?</p>
<p>Questa lezione affronta la <strong>calorimetria</strong>: il legame tra calore e lavoro meccanico ($1\,\text{cal} = 4{,}186\,\text{J}$), la legge fondamentale della termologia ($Q = mc\Delta T$), il calcolo della <strong>temperatura di equilibrio</strong> di due corpi a contatto e i <strong>passaggi di stato</strong> regolati dal calore latente ($Q = mL$).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire il <strong>calore</strong> come energia in transito e convertire tra <strong>caloria</strong>, kilocaloria e <strong>joule</strong>.</li>
  <li>Distinguere tra <strong>capacità termica</strong> ($C = Q/\Delta T$) e <strong>calore specifico</strong> ($c = Q/(m\Delta T)$).</li>
  <li>Calcolare la <strong>temperatura di equilibrio</strong> $T_{\text{eq}}$ di una miscela in un calorimetro ideale (con o senza passaggi di stato).</li>
  <li>Interpretare la <strong>curva di riscaldamento</strong> dell'acqua e applicare la formula del <strong>calore latente</strong> ($Q = mL_f$, $Q = mL_v$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 2.4 e 3.1: principio di conservazione dell'energia, joule, temperatura ed equilibrio termico, variazioni di temperatura $\Delta T$.</p>
`,
    theory: String.raw`
<h3>1. Calore ed equivalente meccanico della caloria</h3>
<p>Il <strong>calore ($Q$)</strong> è <em>energia in transito</em> che si trasferisce spontaneamente da un corpo a temperatura più alta verso uno a temperatura più bassa. Per convenzione in calorimetria si considera $Q > 0$ il calore <strong>assorbito</strong> da un corpo e $Q < 0$ quello <strong>ceduto</strong>.</p>
<p>Grazie al celebre esperimento del mulinello di Joule (1843), si dimostrò che calore e lavoro meccanico sono forme equivalenti della stessa grandezza fisica (energia): la <strong>caloria ($\text{cal}$)</strong> — storicamente definita come il calore necessario per scaldare $1\,\text{g}$ d'acqua da $14{,}5\,^\circ\text{C}$ a $15{,}5\,^\circ\text{C}$ — vale esattamente $1\,\text{cal} = 4{,}186\,\text{J}$ (spesso approssimato a $4{,}2\,\text{J}$ nel TOLC-I). In ambito alimentare la «Caloria» con la C maiuscola è in realtà $1\,\text{kcal} = 1000\,\text{cal} \approx 4186\,\text{J}$.</p>

<h3>2. Calore specifico e capacità termica</h3>
<p>Quando un corpo di massa $m$ assorbe o cede una quantità di calore $Q$ senza cambiare stato di aggregazione, la sua temperatura varia secondo la <strong>legge fondamentale della calorimetria</strong>: $Q = mc\Delta T$. Il parametro $c$ è il <strong>calore specifico</strong>, proprietà caratteristica della <em>sostanza</em> (misurato in $\text{J}/(\text{kg}\cdot\text{K})$ o $\text{cal}/(\text{g}\cdot{^\circ\text{C}})$).</p>
<p>L'acqua liquida ha un calore specifico eccezionalmente elevato ($c_{\text{acqua}} = 4186\,\text{J}/(\text{kg}\cdot\text{K}) = 1\,\text{cal}/(\text{g}\cdot{^\circ\text{C}})$), circa $5$ volte quello della sabbia e $10$ volte quello del ferro: ecco perché a parità di energia ricevuta l'acqua si riscalda molto più lentamente e funge da grande mitigatore climatico.</p>
<p>La <strong>capacità termica</strong> $C = m\cdot c = Q/\Delta T$ ($\text{J/K}$) è invece una grandezza <em>estensiva</em> riferita a un intero oggetto specifico (es. un calorimetro).</p>

<h3>3. Equilibrio termico in un sistema isolato</h3>
<p>Se due corpi $1$ e $2$ (con $T_1 < T_2$) vengono messi a contatto in un recipiente adiabatico (calorimetro ideale che non scambia calore con l'esterno), tutto il calore ceduto dal corpo caldo è assorbito dal corpo freddo: $Q_{\text{ass}} + Q_{\text{ced}} = 0$, ovvero $|Q_{\text{ass}}| = |Q_{\text{ced}}|$. Se non avvengono passaggi di stato, la temperatura finale $T_{\text{eq}}$ è la <strong>media pesata delle temperature</strong> con pesi dati dalle capacità termiche $C_i = m_i c_i$.</p>

<h3>4. Passaggi di stato e calore latente</h3>
<p>Durante un <strong>passaggio di stato</strong> (fusione/solidificazione, vaporizzazione/condensazione, sublimazione/brinamento) di una sostanza pura a pressione costante, la <strong>temperatura rimane rigorosamente costante</strong> (i tratti orizzontali o <em>soste termiche</em> nella curva di riscaldamento). Il calore fornito non aumenta l'energia cinetica media delle molecole (che determina $T$), bensì rompe i legami intermolecolari aumentandone l'energia potenziale.</p>
<p>La quantità di calore scambiata è proporzionale alla sola massa che cambia fase: $Q = \pm m\,L$, dove $L$ è il <strong>calore latente</strong> ($\text{J/kg}$). Per l'acqua a $1\,\text{atm}$ vale $L_f \approx 3{,}34 \times 10^5\,\text{J/kg}$ ($80\,\text{kcal/kg}$) per la fusione a $0\,^\circ\text{C}$, e $L_v \approx 2{,}26 \times 10^6\,\text{J/kg}$ ($540\,\text{kcal/kg}$) per l'ebollizione a $100\,^\circ\text{C}$ — vaporizzare richiede quasi $7$ volte più energia che fondere!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Calore specifico ($c$) e capacità termica ($C$)</div>
  <p>Il <strong>calore specifico</strong> $c$ è il calore necessario per innalzare di $1\,\text{K}$ la temperatura di $1\,\text{kg}$ di una sostanza: $c = \dfrac{Q}{m\,\Delta T}$ ($\text{J}/(\text{kg}\cdot\text{K})$). La <strong>capacità termica</strong> di un corpo è $C = m\,c = \dfrac{Q}{\Delta T}$ ($\text{J/K}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Calore latente ($L$)</div>
  <p>Il <strong>calore latente</strong> $L$ di fusione ($L_f$) o di vaporizzazione ($L_v$) di una sostanza pura è l'energia termica necessaria per far cambiare di stato $1\,\text{kg}$ di quella sostanza a temperatura e pressione costanti: $L = \dfrac{|Q|}{m}$ ($\text{J/kg}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Equivalente meccanico della caloria</div>
  <p>Fattore di conversione tra unità storica del calore e unità SI dell'energia: $1\,\text{cal} = 4{,}186\,\text{J}$, $\; 1\,\text{kcal} = 1\,\text{Cal} = 4186\,\text{J}$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Equazioni fondamentali della calorimetria</div>
  <ul>
    <li><strong>Scambio termico senza passaggio di stato:</strong> $Q = m\,c\,\Delta T = C\,\Delta T$ (con $\Delta T = T_f - T_i$).</li>
    <li><strong>Bilancio in sistema adiabatico:</strong> $\sum_i Q_i = 0 \implies Q_{\text{ass}} = |Q_{\text{ced}}|$.</li>
    <li><strong>Temperatura di equilibrio (2 corpi senza cambi di fase):</strong>
    $$T_{\text{eq}} = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}.$$
    Se hanno lo stesso materiale ($c_1 = c_2$): $T_{\text{eq}} = \dfrac{m_1 T_1 + m_2 T_2}{m_1 + m_2}$.</li>
    <li><strong>Passaggio di stato (a $T$ costante):</strong> $Q = \pm m\,L$ ($+$ per fusione/ebollizione/sublimazione; $-$ per solidificazione/condensazione/brinamento).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Sostanza / Costante (acqua a $1\,\text{atm}$)</th>
        <th class="center">Valore in SI</th>
        <th class="center">Valore in cal / kcal</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Acqua liquida ($c_{\text{acqua}}$)</td><td class="center">$4186\,\text{J/(kg}\cdot\text{K)}$</td><td class="center">$1{,}00\,\text{cal/(g}\cdot{^\circ\text{C})}$</td></tr>
      <tr><td>Ghiaccio ($c_{\text{ghiaccio}}$)</td><td class="center">$2090\,\text{J/(kg}\cdot\text{K)}$</td><td class="center">$0{,}50\,\text{cal/(g}\cdot{^\circ\text{C})}$</td></tr>
      <tr><td>Vapore acqueo ($c_{\text{vapore}}$)</td><td class="center">$\approx 2000\,\text{J/(kg}\cdot\text{K)}$</td><td class="center">$\approx 0{,}48\,\text{cal/(g}\cdot{^\circ\text{C})}$</td></tr>
      <tr><td>Fusione ghiaccio ($L_f$ a $0\,^\circ\text{C}$)</td><td class="center">$3{,}34 \times 10^5\,\text{J/kg}$</td><td class="center">$80\,\text{cal/g}$</td></tr>
      <tr><td>Vaporizzazione acqua ($L_v$ a $100\,^\circ\text{C}$)</td><td class="center">$2{,}26 \times 10^6\,\text{J/kg}$</td><td class="center">$540\,\text{cal/g}$</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Formula della temperatura di equilibrio</div>
  <p>Due corpi isolati con masse $m_1, m_2$, calori specifici $c_1, c_2$ e temperature iniziali $T_1, T_2$ raggiungono la stessa temperatura finale $T_{\text{eq}}$ senza cambiare stato. Per conservazione dell'energia (nessuna dispersione verso l'esterno):</p>
  $$Q_1 + Q_2 = 0 \implies m_1 c_1 (T_{\text{eq}} - T_1) + m_2 c_2 (T_{\text{eq}} - T_2) = 0.$$
  <p>Sviluppiamo i prodotti e raccogliamo $T_{\text{eq}}$:</p>
  $$(m_1 c_1 + m_2 c_2)\,T_{\text{eq}} = m_1 c_1 T_1 + m_2 c_2 T_2 \implies T_{\text{eq}} = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}.$$
  <p>Poiché $m_i c_i > 0$, $T_{\text{eq}}$ è sempre strettamente compresa tra $T_1$ e $T_2$, ed è più vicina alla temperatura del corpo con la <em>capacità termica</em> $m_i c_i$ maggiore. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Altezza di caduta per riscaldare un corpo di $1\,^\circ\text{C}$</div>
  <p>Se tutta l'energia potenziale gravitazionale $U = mgh$ di un corpo che cade da altezza $h$ si trasformasse in calore interno $Q = mc\Delta T$, si avrebbe $mgh = mc\Delta T$, da cui $\Delta T = gh/c$. La massa si semplifica! Per riscaldare l'acqua ($c = 4186\,\text{J/(kg}\cdot\text{K)}$) di solo $1\,\text{K}$ occorrerebbe farla cadere da $h = \frac{4186}{9{,}81} \approx 427\,\text{m}$: ciò mostra quanto è grande l'energia termica rispetto a quella meccanica ordinaria. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Equilibrio termico tra due quantità diverse di acqua</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Si mescolano $200\,\text{g}$ di acqua a $20\,^\circ\text{C}$ con $600\,\text{g}$ di acqua a $60\,^\circ\text{C}$ in un contenitore adiabatico. Calcola la temperatura di equilibrio finale.</p>
    <ol class="step-list">
      <li>Trattandosi della stessa sostanza ($c_1 = c_2$), il calore specifico si semplifica nella formula:
      $$T_{\text{eq}} = \frac{m_1 T_1 + m_2 T_2}{m_1 + m_2} = \frac{200 \cdot 20 + 600 \cdot 60}{200 + 600}.$$</li>
      <li>Calcoliamo:
      $$T_{\text{eq}} = \frac{4000 + 36\,000}{800} = \frac{40\,000}{800} = 50\,^\circ\text{C}.$$
      (Controllo: la massa calda è $3$ volte quella fredda, quindi $T_{\text{eq}}$ dista $10^\circ$ da $60^\circ$ e $30^\circ$ da $20^\circ$.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Portare ghiaccio da $-10\,^\circ\text{C}$ ad acqua a $+20\,^\circ\text{C}$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quanto calore (in $\text{kcal}$ e in $\text{kJ}$) occorre fornire a $m = 500\,\text{g}$ di ghiaccio a $-10\,^\circ\text{C}$ per trasformarlo completamente in acqua liquida a $20\,^\circ\text{C}$? (Usa $c_g = 0{,}5\,\text{cal/(g}\cdot{^\circ\text{C})}$, $L_f = 80\,\text{cal/g}$, $c_a = 1\,\text{cal/(g}\cdot{^\circ\text{C})}$, $1\,\text{cal} \approx 4{,}2\,\text{J}$.) </p>
    <ol class="step-list">
      <li><strong>Fase 1 (scaldare il ghiaccio da $-10\,^\circ\text{C}$ a $0\,^\circ\text{C}$):</strong>
      $$Q_1 = m c_g \Delta T_1 = 500 \cdot 0{,}5 \cdot 10 = 2500\,\text{cal} = 2{,}5\,\text{kcal}.$$</li>
      <li><strong>Fase 2 (fusione a $0\,^\circ\text{C}$ costante):</strong>
      $$Q_2 = m L_f = 500 \cdot 80 = 40\,000\,\text{cal} = 40\,\text{kcal}.$$</li>
      <li><strong>Fase 3 (scaldare l'acqua da $0\,^\circ\text{C}$ a $20\,^\circ\text{C}$):</strong>
      $$Q_3 = m c_a \Delta T_3 = 500 \cdot 1 \cdot 20 = 10\,000\,\text{cal} = 10\,\text{kcal}.$$</li>
      <li><strong>Totale:</strong> $Q_{\text{tot}} = 2{,}5 + 40 + 10 = 52{,}5\,\text{kcal}$. In joule: $52{,}5 \times 4{,}2 \approx 220{,}5\,\text{kJ}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Verifica preliminare di fusione parziale o totale</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Si inseriscono $100\,\text{g}$ di ghiaccio a $0\,^\circ\text{C}$ in $200\,\text{g}$ di acqua a $20\,^\circ\text{C}$ in un thermos ideale. Qual è la temperatura finale di equilibrio? Quanta parte del ghiaccio si scioglie?</p>
    <ol class="step-list">
      <li><strong>Controllo fondamentale:</strong> quanta energia può cedere l'acqua raffreddandosi fino a $0\,^\circ\text{C}$?
      $$Q_{\text{disp}} = m_a c_a (20 - 0) = 200 \cdot 1 \cdot 20 = 4000\,\text{cal}.$$</li>
      <li>Quanta energia serve per fondere <em>tutto</em> il ghiaccio?
      $$Q_{\text{fus}} = m_g L_f = 100 \cdot 80 = 8000\,\text{cal}.$$</li>
      <li>Poiché $Q_{\text{disp}} < Q_{\text{fus}}$ ($4000 < 8000$), il ghiaccio <strong>non si scioglie tutto</strong>! Resta una miscela acqua + ghiaccio in equilibrio esattamente a <strong>$T_{\text{eq}} = 0\,^\circ\text{C}$</strong>.</li>
      <li>La massa di ghiaccio che riesce a fondere è:
      $$m_{\text{fusa}} = \frac{Q_{\text{disp}}}{L_f} = \frac{4000}{80} = 50\,\text{g} \quad (\text{metà del ghiaccio}).$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Curva di riscaldamento dell'acqua con soste isoterme durante fusione ed ebollizione">
    <defs>
      <marker id="m303-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>
    <!-- axes -->
    <line x1="78" y1="196" x2="700" y2="196" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m303-ax)"></line>
    <line x1="78" y1="212" x2="78" y2="26" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m303-ax)"></line>
    <text x="698" y="216" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="end">Calore fornito Q (o tempo)</text>
    <text x="58" y="34" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">T (°C)</text>

    <!-- guide lines -->
    <line x1="78" y1="164" x2="680" y2="164" stroke="#30363d" stroke-width="1" stroke-dasharray="4,4"></line>
    <line x1="78" y1="84" x2="680" y2="84" stroke="#30363d" stroke-width="1" stroke-dasharray="4,4"></line>
    <text x="70" y="168" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff" text-anchor="end">0 °C</text>
    <text x="70" y="88" font-family="ui-monospace, monospace" font-size="10.5" fill="#f78166" text-anchor="end">100 °C</text>
    <text x="70" y="196" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="end">−20</text>

    <!-- Heating curve segments -->
    <!-- Ice -->
    <line x1="78" y1="190" x2="122" y2="164" stroke="#39c5cf" stroke-width="3.2"></line>
    <!-- Melting plateau (80 cal/g) -->
    <line x1="122" y1="164" x2="210" y2="164" stroke="#58a6ff" stroke-width="3.6"></line>
    <!-- Liquid water (100 cal/g) -->
    <line x1="210" y1="164" x2="318" y2="84" stroke="#3fb950" stroke-width="3.2"></line>
    <!-- Boiling plateau (540 cal/g — noticeably much wider!) -->
    <line x1="318" y1="84" x2="610" y2="84" stroke="#f78166" stroke-width="3.6"></line>
    <!-- Steam -->
    <line x1="610" y1="84" x2="670" y2="42" stroke="#d2a8ff" stroke-width="3.2"></line>

    <!-- Labels -->
    <text x="108" y="148" font-family="system-ui, sans-serif" font-size="10" fill="#39c5cf" text-anchor="middle">Ghiaccio</text>
    <text x="166" y="152" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Fusione (T = 0°)</text>
    <text x="166" y="180" font-family="ui-monospace, monospace" font-size="9.5" fill="#9aa4b2" text-anchor="middle">Q = mL_f</text>
    <text x="235" y="114" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#3fb950" text-anchor="middle">Liquido</text>
    <text x="235" y="128" font-family="ui-monospace, monospace" font-size="9.5" fill="#9aa4b2" text-anchor="middle">Q = mc_aΔT</text>
    <text x="464" y="70" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">Ebollizione / Vaporizzazione (T = 100 °C cost)</text>
    <text x="464" y="102" font-family="ui-monospace, monospace" font-size="10" fill="#e3b341" text-anchor="middle">Q = mL_v  (L_v ≈ 6,75 · L_f !)</text>
    <text x="642" y="42" font-family="system-ui, sans-serif" font-size="10" fill="#d2a8ff">Vapore</text>
  </svg>
  <div class="visual-caption">Figura 1 — Curva di riscaldamento dell'acqua a $1\,\text{atm}$. Nei tratti inclinati aumenta l'energia cinetica molecolare ($T$ sale); nei tratti orizzontali aumenta l'energia potenziale rompendo i legami ($T$ costante).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Schema della temperatura di equilibrio come media pesata delle capacità termiche">
    <line x1="80" y1="78" x2="640" y2="78" stroke="#9aa4b2" stroke-width="2.5"></line>
    <!-- T1 cold -->
    <circle cx="130" cy="78" r="8" fill="#58a6ff"></circle>
    <text x="130" y="54" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">T₁ (freddo)</text>
    <text x="130" y="108" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">C₁ = m₁c₁ piccola</text>

    <!-- T2 hot -->
    <circle cx="590" cy="78" r="14" fill="#f78166"></circle>
    <text x="590" y="50" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">T₂ (caldo)</text>
    <text x="590" y="112" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">C₂ = m₂c₂ grande</text>

    <!-- Teq closer to T2 -->
    <circle cx="465" cy="78" r="7" fill="#3fb950"></circle>
    <line x1="465" y1="42" x2="465" y2="112" stroke="#3fb950" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <text x="465" y="34" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">T_eq</text>
    <text x="465" y="138" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341" text-anchor="middle">T_eq è sempre più vicina al corpo con capacità termica C = m·c maggiore</text>
  </svg>
  <div class="visual-caption">Figura 2 — Interpretazione «baricentrica» della temperatura di equilibrio: senza passaggi di stato, $T_{\text{eq}}$ è il baricentro delle temperature pesato per le capacità termiche $C_i = m_i c_i$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che durante la fusione o l'ebollizione la temperatura continui a salire</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Fornendo calore a un blocco di ghiaccio a $0\,^\circ\text{C}$, l'acqua appena sciolta sale subito di temperatura mentre il resto del ghiaccio è ancora presente».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in una sostanza pura a pressione costante, finché coesistono due fasi (es. ghiaccio e acqua), tutto il calore viene speso per rompere i legami intermolecolari ($Q = mL$), mantenendo $T$ fissa.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> temperatura costante finché la trasformazione di fase non è terminata (sosta termica).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Usare $T_{\text{eq}} = \frac{T_1 + T_2}{2}$ con materiali o masse diverse</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> mescolare $1\,\text{kg}$ di ferro a $100\,^\circ\text{C}$ con $1\,\text{kg}$ d'acqua a $20\,^\circ\text{C}$ e rispondere $T_{\text{eq}} = 60\,^\circ\text{C}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il ferro ha calore specifico quasi $10$ volte inferiore all'acqua! Cede molto meno calore per ogni grado di raffreddamento, quindi l'acqua sale solo di pochi gradi ($T_{\text{eq}} \approx 27\,^\circ\text{C}$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre la media pesata $T_{\text{eq}} = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Applicare subito la formula di $T_{\text{eq}}$ quando c'è ghiaccio a $0\,^\circ\text{C}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $m_g c_a T_{\text{eq}} = m_a c_a (T_2 - T_{\text{eq}})$ dimenticando il termine del calore latente $m_g L_f$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il ghiaccio deve prima assorbire $m_g L_f$ per diventare acqua a $0\,^\circ\text{C}$; se il calore disponibile non basta, $T_{\text{eq}}$ resta inchiodata a $0\,^\circ\text{C}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> confronta sempre prima $Q_{\text{disp}}$ (calore fino a $0\,^\circ\text{C}$) con $m_g L_f$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Mescolare $\text{cal}$ e $\text{J}$ o $\text{g}$ e $\text{kg}$ nella stessa equazione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> inserire $m = 500\,\text{g}$ con $c = 4186\,\text{J/(kg}\cdot\text{K)}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> introduce un errore esatto di un fattore $1000$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> lavora coerentemente o tutto nel SI ($\text{kg, J, K}$) oppure tutto in ($\text{g, cal, }^\circ\text{C}$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Equivalente meccanico:</strong> $1\,\text{cal} = 4{,}186\,\text{J}$; $\; 1\,\text{kcal} = 4186\,\text{J}$.</li>
    <li><strong>Legge della calorimetria:</strong> $Q = mc\Delta T = C\Delta T$. L'acqua ha $c = 4186\,\text{J/(kg}\cdot\text{K)} = 1\,\text{cal/(g}\cdot{^\circ\text{C})}$.</li>
    <li><strong>Equilibrio termico (senza cambi di fase):</strong> $T_{\text{eq}} = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}$.</li>
    <li><strong>Passaggi di stato:</strong> a $T$ costante, $Q = \pm mL$ ($L_f \approx 80\,\text{cal/g}$, $L_v \approx 540\,\text{cal/g}$ per l'acqua).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Quanta energia in joule occorre per riscaldare $2{,}0\,\text{kg}$ di acqua da $25\,^\circ\text{C}$ a $75\,^\circ\text{C}$? ($c_{\text{acqua}} = 4186\,\text{J/(kg}\cdot\text{K)}$.)</p>`,
      answer: String.raw`$Q = 418\,600\,\text{J} \approx 419\,\text{kJ}$.`,
      solution: String.raw`
<p>$\Delta T = 75 - 25 = 50\,\text{K}$. Applichiamo $Q = mc\Delta T$:</p>
$$Q = 2{,}0 \cdot 4186 \cdot 50 = 100 \cdot 4186 = 418\,600\,\text{J} \approx 419\,\text{kJ}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un pezzo di alluminio di massa $m = 500\,\text{g}$ riceve $Q = 9000\,\text{J}$ e la sua temperatura aumenta di $20\,^\circ\text{C}$. Qual è il calore specifico dell'alluminio in $\text{J/(kg}\cdot\text{K)}$?</p>`,
      answer: String.raw`$c = 900\,\text{J/(kg}\cdot\text{K)}$.`,
      solution: String.raw`
<p>Convertiamo la massa in $\text{kg}$: $m = 0{,}50\,\text{kg}$. Ricaviamo $c$:</p>
$$c = \frac{Q}{m\,\Delta T} = \frac{9000}{0{,}50 \cdot 20} = \frac{9000}{10} = 900\,\text{J/(kg}\cdot\text{K)}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un blocco di rame ($c_{\text{Cu}} = 385\,\text{J/(kg}\cdot\text{K)}$) di massa $1{,}0\,\text{kg}$ a $120\,^\circ\text{C}$ viene immerso in $1{,}0\,\text{kg}$ d'acqua ($c_a \approx 4186\,\text{J/(kg}\cdot\text{K)}$) a $20\,^\circ\text{C}$ in un calorimetro ideale. Stima la temperatura di equilibrio finale (puoi approssimare $c_{\text{Cu}} \approx 400$ e $c_a \approx 4000$ per un confronto veloce, e poi calcolare il valore preciso).</p>`,
      answer: String.raw`Valore esatto $T_{\text{eq}} \approx 28{,}4\,^\circ\text{C}$ (con stima rapida: $\approx 29{,}1\,^\circ\text{C}$).`,
      solution: String.raw`
<p>Usiamo la formula della temperatura di equilibrio (essendo $m_1 = m_2 = 1\,\text{kg}$):</p>
$$T_{\text{eq}} = \frac{c_{\text{Cu}} T_1 + c_a T_2}{c_{\text{Cu}} + c_a} = \frac{385 \cdot 120 + 4186 \cdot 20}{385 + 4186} = \frac{46\,200 + 83\,720}{4571} = \frac{129\,920}{4571} \approx 28{,}4\,^\circ\text{C}.$$
<p>Con stima rapida TOLC-I ($c_a \approx 10\,c_{\text{Cu}}$): $T_{\text{eq}} \approx \frac{1\cdot 120 + 10\cdot 20}{11} = \frac{320}{11} \approx 29{,}1\,^\circ\text{C}$!</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un bollitore elettrico da $2{,}0\,\text{kW}$ con rendimento del $90\%$ viene usato per far evaporare completamente $0{,}50\,\text{kg}$ di acqua già portata a $100\,^\circ\text{C}$ ($L_v = 2{,}26 \times 10^6\,\text{J/kg}$). Quanto tempo impiega?</p>`,
      answer: String.raw`$\Delta t \approx 628\,\text{s} \approx 10{,}5\,\text{min}$.`,
      solution: String.raw`
<ol>
  <li>Calore necessario per la vaporizzazione:
  $$Q = m L_v = 0{,}50 \cdot 2{,}26 \times 10^6 = 1{,}13 \times 10^6\,\text{J}.$$</li>
  <li>Potenza utile trasferita all'acqua:
  $$P_u = \eta\,P_a = 0{,}90 \cdot 2000\,\text{W} = 1800\,\text{W}.$$</li>
  <li>Tempo impiegato:
  $$\Delta t = \frac{Q}{P_u} = \frac{1\,130\,000}{1800} \approx 628\,\text{s} \approx 10{,}5\,\text{min}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un corpo $A$ e un corpo $B$ hanno la stessa massa e ricevono la stessa quantità di calore $Q$ senza cambiare stato. Si osserva che la temperatura di $A$ aumenta di $\Delta T_A = 10\,^\circ\text{C}$, mentre quella di $B$ aumenta di $\Delta T_B = 30\,^\circ\text{C}$. Qual è il rapporto tra i calori specifici $c_A / c_B$?</p>`,
      options: [
        { label: "A", text: String.raw`$1/3$` },
        { label: "B", text: String.raw`$1/9$` },
        { label: "C", text: String.raw`$1$` },
        { label: "D", text: String.raw`$3$` },
        { label: "E", text: String.raw`$9$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Da $Q = mc\Delta T$, con $Q$ e $m$ uguali, il calore specifico è <strong>inversamente proporzionale</strong> a $\Delta T$: chi si scalda di meno ha calore specifico maggiore!</p>
$$\frac{c_A}{c_B} = \frac{\Delta T_B}{\Delta T_A} = \frac{30}{10} = 3.$$
<p>Risposta corretta: <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($1/3$):</strong> inverte il rapporto pensando a proporzionalità diretta.</li>
    <li><strong>B e E:</strong> elevano erroneamente al quadrato il rapporto.</li>
    <li><strong>C ($1$):</strong> ignora che $\Delta T_A \neq \Delta T_B$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Perché una scottatura causata da $10\,\text{g}$ di vapore acqueo a $100\,^\circ\text{C}$ è molto più grave di una causata da $10\,\text{g}$ di acqua liquida a $100\,^\circ\text{C}$?</p>`,
      options: [
        { label: "A", text: String.raw`Perché il vapore ha temperatura più alta di $100\,^\circ\text{C}$` },
        { label: "B", text: String.raw`Perché il vapore ha un calore specifico molto maggiore dell'acqua liquida` },
        { label: "C", text: String.raw`Perché condensando sulla pelle il vapore cede anche l'elevato calore latente di vaporizzazione $L_v$` },
        { label: "D", text: String.raw`Perché il vapore è meno denso dell'acqua liquida` },
        { label: "E", text: String.raw`Perché l'acqua liquida evapora immediatamente raffreddando la pelle` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Sia il vapore sia l'acqua sono a $100\,^\circ\text{C}$, quindi la differenza non sta nella temperatura iniziale. Quando il vapore tocca la pelle più fredda, prima <strong>condensa</strong> in acqua a $100\,^\circ\text{C}$, liberando l'enorme calore latente di condensazione ($540\,\text{cal/g}$, pari al calore necessario per scaldare l'acqua da $0^\circ$ a $100^\circ$ per più di $5$ volte!), e poi si raffredda come acqua liquida (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> il testo fissa entrambi a $100\,^\circ\text{C}$.</li>
    <li><strong>B:</strong> falso ($c_{\text{vapore}} \approx 0{,}48 < c_{\text{acqua}} = 1\,\text{cal/(g}\cdot{^\circ\text{C})}$).</li>
    <li><strong>D:</strong> la minore densità non causa maggiore trasferimento di calore.</li>
    <li><strong>E:</strong> descrive l'effetto opposto (evaporazione raffredda, condensazione riscalda).</li>
  </ul>
</div>
`
    }
  ]
};
