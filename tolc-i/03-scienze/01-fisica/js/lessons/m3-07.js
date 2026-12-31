window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-07"] = {
  id: "m3-07",
  sections: {
    intro: String.raw`
<p>Il primo principio della termodinamica conserva l'energia, ma non dice nulla sulla <em>direzione naturale</em> dei fenomeni: secondo il solo primo principio, una tazza di caffè freddo potrebbe riscaldarsi spontaneamente congelando l'aria della stanza, oppure un'auto potrebbe convertire il $100\%$ del calore della benzina in moto meccanico. Eppure in natura questo non accade mai.</p>
<p>Il <strong>secondo principio della termodinamica</strong> stabilisce proprio questo limite fondamentale: regola il rendimento massimo di qualsiasi motore (il <strong>ciclo di Carnot</strong>), spiega perché serve sempre una sorgente fredda e introduce una delle grandezze più profonde dell'intera fisica: l'<strong>entropia $S$</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Enunciare e collegare gli enunciati equivalenti di <strong>Kelvin-Planck</strong> e di <strong>Clausius</strong>.</li>
  <li>Calcolare il <strong>rendimento</strong> di una macchina termica ($\eta = W/Q_H = 1 - |Q_C|/Q_H$) e il coefficiente di prestazione (<strong>COP</strong>) di frigoriferi e pompe di calore.</li>
  <li>Applicare il <strong>teorema e il rendimento di Carnot</strong> ($\eta_C = 1 - T_C/T_H$, con $T$ obbligatoriamente in <strong>kelvin</strong>) per stabilire se una macchina è possibile, ideale o impossibile.</li>
  <li>Definire l'<strong>entropia</strong> ($\Delta S = Q_{\text{rev}}/T$) e comprendere il principio di aumento dell'entropia per i sistemi isolati ($\Delta S_{\text{univ}} \ge 0$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 2.5, 3.5 e 3.6: rendimento meccanico, scala kelvin, primo principio della termodinamica e cicli chiusi nel piano $p$-$V$.</p>
`,
    theory: String.raw`
<h3>1. Gli enunciati di Kelvin-Planck e Clausius</h3>
<p>Il secondo principio della termodinamica può essere formulato in due modi storicamente distinti ma logicamente equivalenti:</p>
<ul>
  <li><strong>Enunciato di Kelvin-Planck:</strong> è impossibile realizzare una macchina termica operante ciclicamente il cui <em>unico</em> risultato sia la trasformazione integrale in lavoro del calore estratto da una sola sorgente termica (non esiste il <em>moto perpetuo di seconda specie</em>). Ogni motore termico deve cedere una parte di calore $|Q_C| > 0$ a una sorgente più fredda: pertanto il rendimento è sempre strettamente minore del $100\%$ ($\eta < 1$).</li>
  <li><strong>Enunciato di Clausius:</strong> è impossibile realizzare una trasformazione il cui <em>unico</em> risultato sia il trasferimento spontaneo di calore da un corpo più freddo a uno più caldo. Per far funzionare un frigorifero o un condizionatore occorre fornire lavoro esterno ($W > 0$).</li>
</ul>

<h3>2. Macchine termiche, frigoriferi e ciclo di Carnot</h3>
<p>Una <strong>macchina termica</strong> opera ciclicamente tra una sorgente calda a temperatura $T_H$ e una sorgente fredda a temperatura $T_C < T_H$: assorbe calore $Q_H > 0$, compie lavoro netto $W = Q_H - |Q_C|$ e cede il calore residuo $|Q_C|$ alla sorgente fredda. Il suo rendimento è $\eta = \frac{W}{Q_H} = 1 - \frac{|Q_C|}{Q_H}$.</p>
<p>Il massimo rendimento teoricamente raggiungibile da qualunque macchina che lavori tra $T_H$ e $T_C$ è fissato dal <strong>teorema di Carnot</strong>: nessuna macchina reale (irreversibile) può superare il rendimento di una macchina <strong>reversibile di Carnot</strong> (formata da <em>due isoterme</em> e <em>due adiabatiche</em> alternate), il quale dipende <em>esclusivamente dalle temperature assolute</em>: $\eta_C = 1 - \frac{T_C}{T_H}$. Per alzare $\eta_C$ occorre aumentare $T_H$ oppure abbassare $T_C$ (in kelvin!). Se una macchina dichiara $\eta > \eta_C$, viola il secondo principio ed è <strong>impossibile</strong>.</p>
<p>Una macchina frigorifera (o pompa di calore) percorre il ciclo in senso inverso (antiorario): spende lavoro $W$ per prelevare $|Q_C|$ dalla sorgente fredda e cedere $|Q_H| = |Q_C| + W$ a quella calda. La sua efficienza si misura con il <strong>COP</strong> (può essere anche maggiore di $1$!).</p>

<h3>3. Entropia e freccia del tempo</h3>
<p>Clausius introdusse la funzione di stato <strong>entropia $S$</strong> ($\text{J/K}$) la cui variazione in una trasformazione reversibile isoterma è $\Delta S = Q_{\text{rev}}/T$. Microscopicamente (Boltzmann), l'entropia misura il grado di <strong>disordine</strong> (numero di microstati accessibili) di un sistema.</p>
<p>Il secondo principio si riassume allora nell'<strong>enunciato entropico</strong>: in ogni trasformazione spontanea (irreversibile) di un sistema isolato (o dell'universo), l'entropia totale <strong>aumenta</strong>; in una trasformazione reversibile ideale resta costante: $\Delta S_{\text{univ}} = \Delta S_{\text{sist}} + \Delta S_{\text{amb}} \ge 0$. L'entropia di una parte locale (es. l'acqua che congela in un freezer) può diminuire, purché quella dell'ambiente esterno aumenti di una quantità maggiore!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Rendimento di una macchina termica ($\eta$)</div>
  <p>Il <strong>rendimento</strong> di una macchina termica operante ciclicamente tra due sorgenti è il rapporto tra il lavoro netto prodotto e il calore assorbito dalla sola sorgente calda: $\eta = \dfrac{W}{Q_H} = \dfrac{Q_H - |Q_C|}{Q_H} = 1 - \dfrac{|Q_C|}{Q_H}$ (con $0 \le \eta < 1$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Ciclo di Carnot</div>
  <p>Il <strong>ciclo di Carnot</strong> è un ciclo termodinamico ideale completamente reversibile costituito da quattro trasformazioni alternate: un'espansione isoterma (a $T_H$), un'espansione adiabatica, una compressione isoterma (a $T_C$) e una compressione adiabatica.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Entropia ($S$)</div>
  <p>L'<strong>entropia</strong> è una funzione di stato estensiva (unità SI: $\text{J/K}$) la cui variazione tra due stati $A$ e $B$ è definita lungo una trasformazione reversibile come $\Delta S = \int_A^B \dfrac{\delta Q_{\text{rev}}}{T}$. Per un passaggio isoterma reversibile si riduce a $\Delta S = \dfrac{Q_{\text{rev}}}{T}$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule essenziali del secondo principio</div>
  <ul>
    <li><strong>Bilancio energetico ciclo (motore):</strong> $W = Q_H - |Q_C|$.</li>
    <li><strong>Rendimento reale:</strong> $\eta = \dfrac{W}{Q_H} = 1 - \dfrac{|Q_C|}{Q_H}$.</li>
    <li><strong>Rendimento massimo di Carnot ($T$ in kelvin!):</strong>
    $$\eta_C = 1 - \frac{T_C}{T_H} = \frac{T_H - T_C}{T_H}.$$
    (Per ogni macchina reale vale $\eta < \eta_C$; per Carnot vale $\dfrac{|Q_C|}{Q_H} = \dfrac{T_C}{T_H}$.)</li>
    <li><strong>Macchina frigorifera:</strong> $\text{COP}_{\text{frig}} = \dfrac{|Q_C|}{W} = \dfrac{|Q_C|}{|Q_H| - |Q_C|}$; $\quad$ Carnot: $\text{COP}_{\text{frig},\max} = \dfrac{T_C}{T_H - T_C}$.</li>
    <li><strong>Pompa di calore:</strong> $\text{COP}_{\text{pdC}} = \dfrac{|Q_H|}{W} = \text{COP}_{\text{frig}} + 1$; $\quad$ Carnot: $\text{COP}_{\text{pdC},\max} = \dfrac{T_H}{T_H - T_C}$.</li>
    <li><strong>Variazione di entropia:</strong>
      <ul>
        <li>Isoterma / passaggio di stato reversibile: $\Delta S = \dfrac{Q}{T}$ (es. fusione: $+mL_f/T_f$).</li>
        <li>Riscaldamento/raffreddamento (cost. $c$): $\Delta S = mc\ln\!\left(\dfrac{T_f}{T_i}\right)$.</li>
        <li>Universo / sistema isolato: $\Delta S_{\text{univ}} \ge 0$ ($=$ reversibile, $>$ irreversibile).</li>
      </ul>
    </li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Entropia dell'universo nel passaggio spontaneo di calore</div>
  <p>Due grandi serbatoi termici a temperature $T_H > T_C$ scambiano una piccola quantità di calore $Q > 0$ (dal caldo al freddo) senza variare sensibilmente temperatura. Le variazioni di entropia dei due serbatoi sono:</p>
  $$\Delta S_H = -\frac{Q}{T_H}, \qquad \Delta S_C = +\frac{Q}{T_C}.$$
  <p>La variazione totale di entropia dell'universo (sistema isolato) è:</p>
  $$\Delta S_{\text{univ}} = \Delta S_H + \Delta S_C = Q\left(\frac{1}{T_C} - \frac{1}{T_H}\right) = Q\,\frac{T_H - T_C}{T_H T_C} > 0.$$
  <p>Il flusso inverso (dal freddo al caldo spontaneamente) darebbe $\Delta S_{\text{univ}} < 0$, violando il secondo principio! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Legame $\frac{|Q_C|}{Q_H} = \frac{T_C}{T_H}$ per il ciclo di Carnot</div>
  <p>Poiché il ciclo di Carnot è chiuso e reversibile, e l'entropia è una funzione di stato, $\Delta S_{\text{ciclo}} = 0$. Lungo le due adiabatiche $Q = 0 \implies \Delta S = 0$. Restano le due sole isoterme a $T_H$ (assorbe $Q_H$) e a $T_C$ (cede $|Q_C|$):</p>
  $$\Delta S_{\text{ciclo}} = \frac{Q_H}{T_H} - \frac{|Q_C|}{T_C} = 0 \implies \frac{|Q_C|}{Q_H} = \frac{T_C}{T_H}.$$
  <p>Sostituendo questo rapporto nella definizione generale di rendimento $\eta = 1 - |Q_C|/Q_H$ si ottiene immediatamente $\eta_C = 1 - T_C/T_H$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Rendimento di una macchina di Carnot tra temperature Celsius</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una macchina ideale di Carnot lavora tra una caldaia a $t_H = 327\,^\circ\text{C}$ e un refrigerante a $t_C = 27\,^\circ\text{C}$. Calcola il rendimento massimo $\eta_C$ e il lavoro prodotto se assorbe $Q_H = 1200\,\text{J}$ per ciclo.</p>
    <ol class="step-list">
      <li>Convertiamo entrambe le temperature in <strong>kelvin</strong>:
      $$T_H = 327 + 273 = 600\,\text{K}, \qquad T_C = 27 + 273 = 300\,\text{K}.$$</li>
      <li>Calcoliamo il rendimento di Carnot:
      $$\eta_C = 1 - \frac{T_C}{T_H} = 1 - \frac{300}{600} = 1 - 0{,}50 = 0{,}50 = 50\%.$$</li>
      <li>Lavoro prodotto per ciclo:
      $$W = \eta_C \cdot Q_H = 0{,}50 \cdot 1200 = 600\,\text{J}.$$
      (Il calore ceduto alla sorgente fredda è $|Q_C| = 1200 - 600 = 600\,\text{J}$.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Variazione di entropia nella fusione del ghiaccio</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un blocco di ghiaccio di massa $m = 1{,}0\,\text{kg}$ a $0\,^\circ\text{C}$ fonde completamente in acqua a $0\,^\circ\text{C}$ ($L_f = 3{,}34 \times 10^5\,\text{J/kg}$). Calcola la variazione di entropia $\Delta S$ del ghiaccio.</p>
    <ol class="step-list">
      <li>La temperatura resta costante a $T = 0 + 273{,}15 = 273{,}15\,\text{K}$ (mai dividere per $0\,^\circ\text{C}$!).</li>
      <li>Il calore assorbito è $Q = m L_f = 3{,}34 \times 10^5\,\text{J}$.</li>
      <li>Variazione di entropia:
      $$\Delta S = \frac{Q}{T} = \frac{3{,}34 \times 10^5\,\text{J}}{273{,}15\,\text{K}} \approx +1223\,\text{J/K}.$$
      (Segno positivo: passando dal cristallo ordinato al liquido disordinato, l'entropia aumenta!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Verifica di fattibilità di un motore (teorema di Carnot)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un inventore afferma di aver costruito un motore termico che opera tra $T_H = 500\,\text{K}$ e $T_C = 300\,\text{K}$, assorbendo $Q_H = 1000\,\text{J}$ e cedendo $|Q_C| = 550\,\text{J}$ per ciclo. La macchina è realizzabile?</p>
    <ol class="step-list">
      <li>Calcoliamo il rendimento dichiarato dall'inventore:
      $$\eta_{\text{dich}} = 1 - \frac{|Q_C|}{Q_H} = 1 - \frac{550}{1000} = 0{,}45 = 45\%.$$</li>
      <li>Calcoliamo il rendimento massimo di Carnot tra le stesse temperature:
      $$\eta_C = 1 - \frac{T_C}{T_H} = 1 - \frac{300}{500} = 1 - 0{,}60 = 0{,}40 = 40\%.$$</li>
      <li>Poiché $\eta_{\text{dich}} = 45\% > \eta_C = 40\%$, il motore <strong>è fisicamente impossibile</strong>: rispetta il primo principio ($W = 450\,\text{J}$), ma viola il <strong>secondo principio</strong> della termodinamica!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Ciclo di Carnot nel piano p-V composto da due isoterme e due adiabatiche">
    <defs>
      <marker id="m307-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>

    <!-- Axes -->
    <line x1="72" y1="205" x2="430" y2="205" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m307-ax)"></line>
    <line x1="72" y1="215" x2="72" y2="28" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m307-ax)"></line>
    <text x="436" y="209" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3">V</text>
    <text x="56" y="34" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3">p</text>

    <!-- Filled cycle region (A->B->C->D) -->
    <path d="M 125 65 Q 190 95, 290 105 L 365 170 Q 250 164, 175 142 Z" fill="rgba(63, 185, 80, 0.14)" stroke="none"></path>
    <!-- AB: isothermal expansion TH (red) -->
    <path d="M 125 65 Q 190 95, 290 105" fill="none" stroke="#f78166" stroke-width="3"></path>
    <!-- BC: adiabatic expansion -->
    <path d="M 290 105 Q 320 144, 365 170" fill="none" stroke="#e3b341" stroke-width="3"></path>
    <!-- CD: isothermal compression TC (blue) -->
    <path d="M 365 170 Q 250 164, 175 142" fill="none" stroke="#58a6ff" stroke-width="3"></path>
    <!-- DA: adiabatic compression -->
    <path d="M 175 142 Q 146 108, 125 65" fill="none" stroke="#e3b341" stroke-width="3"></path>

    <!-- Vertices -->
    <circle cx="125" cy="65" r="4.5" fill="#e6edf3"></circle>
    <text x="114" y="62" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="end">A</text>
    <circle cx="290" cy="105" r="4.5" fill="#e6edf3"></circle>
    <text x="298" y="98" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3">B</text>
    <circle cx="365" cy="170" r="4.5" fill="#e6edf3"></circle>
    <text x="374" y="174" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3">C</text>
    <circle cx="175" cy="142" r="4.5" fill="#e6edf3"></circle>
    <text x="164" y="152" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="end">D</text>

    <!-- Labels on curves -->
    <text x="215" y="74" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="middle">Isoterma T_H (Q_H assorbito)</text>
    <text x="265" y="182" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Isoterma T_C (Q_C ceduto)</text>
    <text x="242" y="132" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">W = Area</text>
    <text x="342" y="132" font-family="system-ui, sans-serif" font-size="9.5" fill="#e3b341">adiab.</text>
    <text x="138" y="114" font-family="system-ui, sans-serif" font-size="9.5" fill="#e3b341" text-anchor="end">adiab.</text>

    <!-- Right legend card -->
    <rect x="462" y="34" width="256" height="172" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
    <text x="590" y="60" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Ciclo di Carnot (reversibile)</text>
    <line x1="478" y1="72" x2="702" y2="72" stroke="#30363d" stroke-width="1"></line>
    <text x="478" y="96" font-family="system-ui, sans-serif" font-size="11" fill="#f78166">AB: esp. isoterma a T_H</text>
    <text x="478" y="118" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341">BC: esp. adiabatica (Q = 0)</text>
    <text x="478" y="140" font-family="system-ui, sans-serif" font-size="11" fill="#58a6ff">CD: compr. isoterma a T_C</text>
    <text x="478" y="162" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341">DA: compr. adiabatica (Q = 0)</text>
    <text x="590" y="190" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">η_C = 1 − T_C / T_H</text>
  </svg>
  <div class="visual-caption">Figura 1 — Il ciclo di Carnot percorso in senso orario: massimo rendimento teorico possibile tra le temperature assolute $T_H$ e $T_C$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 185" width="720" height="185" role="img" aria-label="Schema a blocchi di confronto tra macchina termica e macchina frigorifera">
    <defs>
      <marker id="m307-dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
      <marker id="m307-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
      <marker id="m307-rt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950"></path>
      </marker>
    </defs>

    <!-- Engine left -->
    <rect x="24" y="12" width="320" height="162" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="184" y="34" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">MACCHINA TERMICA (motore)</text>
    <rect x="94" y="44" width="120" height="24" rx="4" fill="rgba(247, 129, 102, 0.25)" stroke="#f78166"></rect>
    <text x="154" y="60" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">Sorg. calda T_H</text>
    <line x1="154" y1="68" x2="154" y2="88" stroke="#f78166" stroke-width="2.5" marker-end="url(#m307-dn)"></line>
    <text x="130" y="83" font-family="ui-monospace, monospace" font-size="10.5" fill="#f78166" text-anchor="end">Q_H</text>
    <circle cx="154" cy="108" r="18" fill="#0d1117" stroke="#3fb950" stroke-width="2"></circle>
    <text x="154" y="112" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#3fb950" text-anchor="middle">M</text>
    <line x1="172" y1="108" x2="244" y2="108" stroke="#3fb950" stroke-width="2.5" marker-end="url(#m307-rt)"></line>
    <text x="252" y="112" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950">W prodotto</text>
    <line x1="154" y1="126" x2="154" y2="144" stroke="#58a6ff" stroke-width="2" marker-end="url(#m307-up)"></line>
    <text x="130" y="140" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff" text-anchor="end">|Q_C|</text>
    <rect x="94" y="146" width="120" height="22" rx="4" fill="rgba(88, 166, 255, 0.25)" stroke="#58a6ff"></rect>
    <text x="154" y="161" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">Sorg. fredda T_C</text>

    <!-- Fridge right -->
    <rect x="376" y="12" width="320" height="162" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="536" y="34" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">FRIGORIFERO (ciclo inverso)</text>
    <rect x="446" y="44" width="120" height="24" rx="4" fill="rgba(247, 129, 102, 0.25)" stroke="#f78166"></rect>
    <text x="506" y="60" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">Ambiente T_H</text>
    <line x1="506" y1="90" x2="506" y2="70" stroke="#f78166" stroke-width="2.5" marker-end="url(#m307-dn)"></line>
    <text x="482" y="84" font-family="ui-monospace, monospace" font-size="10.5" fill="#f78166" text-anchor="end">|Q_H|</text>
    <circle cx="506" cy="108" r="18" fill="#0d1117" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="506" y="112" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#58a6ff" text-anchor="middle">F</text>
    <line x1="596" y1="108" x2="528" y2="108" stroke="#e3b341" stroke-width="2.5" marker-end="url(#m307-rt)"></line>
    <text x="604" y="112" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341">W fornito</text>
    <line x1="506" y1="146" x2="506" y2="128" stroke="#58a6ff" stroke-width="2" marker-end="url(#m307-up)"></line>
    <text x="482" y="141" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff" text-anchor="end">Q_C</text>
    <rect x="446" y="146" width="120" height="22" rx="4" fill="rgba(88, 166, 255, 0.25)" stroke="#58a6ff"></rect>
    <text x="506" y="161" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">Cella fredda T_C</text>
  </svg>
  <div class="visual-caption">Figura 2 — Schemi di flusso energetico: la macchina termica produce lavoro $W = Q_H - |Q_C|$ ($\eta < 1$); il frigorifero assorbe lavoro per pompare calore dal freddo al caldo (COP può superare $1$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare i gradi Celsius nella formula di Carnot $\eta_C = 1 - T_C/T_H$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $t_H = 100\,^\circ\text{C}$ e $t_C = 0\,^\circ\text{C}$, scrivere $\eta_C = 1 - 0/100 = 100\%$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il rendimento del $100\%$ richiederebbe $T_C = 0\,\text{K}$ (irraggiungibile)! In kelvin il valore reale è $\eta_C = 1 - 273/373 \approx 26{,}8\%$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> converti sempre $T_C$ e $T_H$ in <strong>kelvin</strong> prima di calcolare il rapporto $T_C/T_H$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che il rendimento aumenti di più alzando $T_H$ rispetto ad abbassare $T_C$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Aumentare $T_H$ di $50\,\text{K}$ oppure diminuire $T_C$ di $50\,\text{K}$ produce lo stesso aumento di rendimento».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> da $\eta_C = \frac{T_H - T_C}{T_H}$, il numeratore cambia in entrambi i casi di $+50\,\text{K}$, ma alzando $T_H$ cresce anche il denominatore, smorzando il guadagno!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> a parità di $\Delta T$, è più efficace <strong>abbassare la temperatura fredda $T_C$</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che l'entropia non possa diminuire localmente</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il congelamento dell'acqua in ghiaccio viola il secondo principio perché il ghiaccio è più ordinato dell'acqua liquida».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la legge $\Delta S \ge 0$ riguarda solo i <strong>sistemi isolati</strong> (o l'intero universo). Il frigorifero non è isolato: cede alla cucina una quantità di entropia maggiore di quella sottratta all'acqua.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\Delta S_{\text{locale}}$ può essere negativa purché $\Delta S_{\text{sist}} + \Delta S_{\text{amb}} \ge 0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere una violazione del 1° principio con una del 2° principio</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Una macchina che assorbe $100\,\text{J}$ e produce $100\,\text{J}$ di lavoro senza cedere calore è vietata dal primo principio».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quella macchina conserva perfettamente l'energia ($100 = 100$), ma ha $\eta = 100\%$ e viola il <strong>secondo principio</strong> (Kelvin-Planck).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $W > Q_H$ viola il 1° principio; $\eta > \eta_C$ (o $\eta = 100\%$) viola il 2° principio.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Kelvin-Planck:</strong> impossibile convertire in lavoro il $100\%$ del calore da una sola sorgente ($\eta < 1$).</li>
    <li><strong>Clausius:</strong> impossibile trasferire spontaneamente calore dal freddo al caldo senza fornire lavoro.</li>
    <li><strong>Rendimento:</strong> $\eta = W/Q_H = 1 - |Q_C|/Q_H$. <strong>Carnot (massimo teorico):</strong> $\eta_C = 1 - T_C/T_H$ (<strong>$T$ in kelvin!</strong>).</li>
    <li><strong>Frigorifero / pompa di calore:</strong> $\text{COP}_{\text{frig}} = |Q_C|/W$; $\;\text{COP}_{\text{pdC}} = |Q_H|/W = \text{COP}_{\text{frig}} + 1$.</li>
    <li><strong>Entropia:</strong> $\Delta S = Q_{\text{rev}}/T$ ($\text{J/K}$). Per l'universo (sistema isolato): $\Delta S_{\text{univ}} \ge 0$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Una macchina termica assorbe $Q_H = 2500\,\text{J}$ per ciclo dalla sorgente calda e compie un lavoro utile $W = 750\,\text{J}$. Calcola il rendimento $\eta$ e il calore ceduto $|Q_C|$ alla sorgente fredda.</p>`,
      answer: String.raw`$\eta = 30\%$ ($0{,}30$); $|Q_C| = 1750\,\text{J}$.`,
      solution: String.raw`
<ol>
  <li>Rendimento: $\eta = \dfrac{W}{Q_H} = \dfrac{750}{2500} = 0{,}30 = 30\%$.</li>
  <li>Calore ceduto: $|Q_C| = Q_H - W = 2500 - 750 = 1750\,\text{J}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Calcola il rendimento massimo teorico di una macchina termica che opera tra una sorgente calda a $t_H = 227\,^\circ\text{C}$ e una fredda a $t_C = 27\,^\circ\text{C}$.</p>`,
      answer: String.raw`$\eta_C = 40\%$ ($0{,}40$).`,
      solution: String.raw`
<p>Convertiamo in kelvin: $T_H = 227 + 273 = 500\,\text{K}$ e $T_C = 27 + 273 = 300\,\text{K}$.</p>
$$\eta_C = 1 - \frac{T_C}{T_H} = 1 - \frac{300}{500} = 1 - 0{,}60 = 0{,}40 = 40\%.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un frigorifero ideale (di Carnot) mantiene l'interno a $t_C = -3\,^\circ\text{C}$ in una stanza a $t_H = 27\,^\circ\text{C}$. Determina il massimo coefficiente di prestazione $\text{COP}_{\text{frig}}$ e il lavoro minimo necessario per estrarre $|Q_C| = 900\,\text{J}$ dalla cella frigo.</p>`,
      answer: String.raw`$\text{COP}_{\text{frig},\max} = 9$; $W_{\min} = 100\,\text{J}$.`,
      solution: String.raw`
<ol>
  <li>Temperature assolute: $T_C = -3 + 273 = 270\,\text{K}$, $T_H = 27 + 273 = 300\,\text{K}$.</li>
  <li>Massimo COP:
  $$\text{COP}_{\text{frig},\max} = \frac{T_C}{T_H - T_C} = \frac{270}{300 - 270} = \frac{270}{30} = 9.$$</li>
  <li>Lavoro minimo:
  $$W_{\min} = \frac{|Q_C|}{\text{COP}} = \frac{900}{9} = 100\,\text{J}.$$
  (Nella stanza viene ceduto un calore $|Q_H| = 900 + 100 = 1000\,\text{J}$.)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una sorgente calda a $600\,\text{K}$ cede spontaneamente $Q = 1200\,\text{J}$ di calore a una sorgente fredda a $300\,\text{K}$ (senza macchina termica interposta). Calcola la variazione di entropia di ciascuna sorgente e dell'universo.</p>`,
      answer: String.raw`$\Delta S_H = -2\,\text{J/K}$; $\Delta S_C = +4\,\text{J/K}$; $\Delta S_{\text{univ}} = +2\,\text{J/K}$.`,
      solution: String.raw`
<ol>
  <li>Sorgente calda (cede calore): $\Delta S_H = -\dfrac{1200}{600} = -2{,}0\,\text{J/K}$.</li>
  <li>Sorgente fredda (assorbe calore): $\Delta S_C = +\dfrac{1200}{300} = +4{,}0\,\text{J/K}$.</li>
  <li>Universo: $\Delta S_{\text{univ}} = -2{,}0 + 4{,}0 = +2{,}0\,\text{J/K} > 0$ (processo irreversibile spontaneo).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una macchina di Carnot opera tra $T_C = 300\,\text{K}$ e $T_H = 600\,\text{K}$, avendo rendimento $\eta_0 = 50\%$. Con quale dei seguenti interventi si ottiene il <strong>rendimento più elevato</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Aumentare $T_H$ di $100\,\text{K}$ lasciando $T_C$ invariata` },
        { label: "B", text: String.raw`Diminuire $T_C$ di $100\,\text{K}$ lasciando $T_H$ invariata` },
        { label: "C", text: String.raw`Aumentare entrambe di $100\,\text{K}$` },
        { label: "D", text: String.raw`Gli interventi A e B danno esattamente lo stesso rendimento` },
        { label: "E", text: String.raw`Raddoppiare sia $T_H$ sia $T_C$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Calcoliamo esplicitamente i nuovi rendimenti $\eta_C = 1 - T_C/T_H$:</p>
<ul>
  <li><strong>A ($T_H = 700, T_C = 300$):</strong> $\eta = 1 - \frac{300}{700} = \frac{4}{7} \approx 57{,}1\%$.</li>
  <li><strong>B ($T_H = 600, T_C = 200$):</strong> $\eta = 1 - \frac{200}{600} = \frac{4}{6} \approx 66{,}7\%$ (<strong>massimo!</strong>).</li>
  <li><strong>C ($T_H = 700, T_C = 400$):</strong> $\eta = 1 - \frac{400}{700} = \frac{3}{7} \approx 42{,}9\%$ (peggiora!).</li>
  <li><strong>E ($T_H = 1200, T_C = 600$):</strong> $\eta = 1 - \frac{600}{1200} = 50\%$ (invariato).</li>
</ul>
<p>Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A e D:</strong> ignorano che alzare $T_H$ aumenta anche il denominatore, rendendo meno efficace la stessa variazione $\Delta T$.</li>
    <li><strong>C:</strong> mantiene invariata la differenza $T_H - T_C = 300\,\text{K}$ ma aumenta il denominatore $T_H$, abbassando il rendimento.</li>
    <li><strong>E:</strong> lascia il rapporto $T_C/T_H$ invariato.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti affermazioni sull'<strong>entropia</strong> è <strong>sempre vera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`L'entropia di un qualsiasi corpo non può mai diminuire` },
        { label: "B", text: String.raw`L'entropia si conserva sempre in ogni trasformazione naturale` },
        { label: "C", text: String.raw`In una trasformazione reversibile di un sistema isolato, la variazione di entropia è nulla` },
        { label: "D", text: String.raw`L'entropia si misura in joule ($\text{J}$)` },
        { label: "E", text: String.raw`Un passaggio di stato dal liquido al solido fa aumentare l'entropia del corpo` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Per il secondo principio della termodinamica, in un sistema isolato vale $\Delta S \ge 0$: l'uguaglianza ($\Delta S = 0$) vale esattamente per le trasformazioni <strong>reversibili</strong>, mentre la disuguaglianza stretta ($\Delta S > 0$) caratterizza quelle irreversibili (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> falsa se il corpo non è isolato (es. acqua che si raffredda o congela).</li>
    <li><strong>B:</strong> falsa: nei processi naturali reali (irreversibili) l'entropia totale aumenta.</li>
    <li><strong>D:</strong> l'unità SI dell'entropia è $\text{J/K}$, non $\text{J}$.</li>
    <li><strong>E:</strong> solidificando, le molecole diventano più ordinate e l'entropia del corpo <em>diminuisce</em> ($\Delta S = -mL_f/T < 0$).</li>
  </ul>
</div>
`
    }
  ]
};
