window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-05"] = {
  id: "m2-05",
  sections: {
    intro: String.raw`
<p>Due motori possono compiere lo <em>stesso identico lavoro</em> — per esempio sollevare un carico di $1000\,\text{kg}$ fino al terzo piano — ma uno ci mette $10\,\text{s}$ e l'altro $100\,\text{s}$. Ciò che li distingue fisicamente è la <strong>potenza</strong>, cioè la rapidità con cui il lavoro viene compiuto o l'energia viene trasferita.</p>
<p>Nel TOLC-I i quesiti sulla potenza testano spesso due trappole precise: la relazione <strong>$P = F\cdot v$</strong> (utilissima per auto, gru, pompe e ciclisti a velocità costante) e la distinzione tra <strong>watt</strong> (unità di potenza) e <strong>kilowattora</strong> ($\text{kWh}$, unità di <em>energia</em>), oltre al concetto di <strong>rendimento</strong> $\eta$.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire la <strong>potenza media</strong> ($P_m = W/\Delta t$) e la <strong>potenza istantanea</strong> ($P = \vec{F}\cdot\vec{v}$).</li>
  <li>Padroneggiare le unità di misura: <strong>watt</strong> ($\text{W}$), $\text{kW}$, $\text{MW}$, cavallo vapore ($\text{CV} \approx 735{,}5\,\text{W}$) e convertire senza errori il <strong>$\text{kWh}$ in joule</strong>.</li>
  <li>Calcolare il <strong>rendimento</strong> ($\eta = P_u / P_a = E_u / E_a$) di motori, pompe e macchine reali.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 2.4: lavoro meccanico ($W = \vec{F}\cdot\vec{s}$), energia cinetica e potenziale gravitazionale.</p>
`,
    theory: String.raw`
<h3>1. Potenza media e potenza istantanea</h3>
<p>La <strong>potenza media</strong> $P_m$ è definita come il rapporto tra il lavoro compiuto $W$ (o l'energia trasformata $\Delta E$) e l'intervallo di tempo $\Delta t$ impiegato: $P_m = W/\Delta t$. È una grandezza scalare la cui unità nel SI è il <strong>watt</strong>: $1\,\text{W} = 1\,\text{J/s}$.</p>
<p>Quando un corpo si muove con velocità $\vec{v}$ sotto l'azione di una forza $\vec{F}$, in un intervallo brevissimo $\Delta t$ subisce lo spostamento $\Delta\vec{s} = \vec{v}\,\Delta t$. Sostituendo nel lavoro $\Delta W = \vec{F}\cdot\Delta\vec{s}$ si ottiene la <strong>potenza istantanea</strong>: $P = \vec{F}\cdot\vec{v} = Fv\cos\theta$. Se un'auto viaggia a velocità costante $v$ contro una forza d'attrito aerodinamica $F_a$, il motore deve sviluppare una potenza esattamente pari a $P = F_a v$.</p>

<h3>2. Watt vs kilowattora (kWh)</h3>
<p>Una delle trappole più frequenti nel TOLC-I riguarda la bolletta elettrica: il <strong>kilowattora ($\text{kWh}$)</strong> <em>non è un'unità di potenza</em>, bensì un'unità di <strong>energia</strong>! Esso rappresenta l'energia consumata da un dispositivo di potenza $1\,\text{kW} = 1000\,\text{W}$ mantenuto acceso per $1\,\text{h} = 3600\,\text{s}$, ovvero $1\,\text{kWh} = 3{,}6 \times 10^6\,\text{J} = 3{,}6\,\text{MJ}$.</p>

<h3>3. Rendimento di una macchina</h3>
<p>Nessuna macchina reale trasforma il $100\%$ dell'energia assorbita in lavoro utile: una quota inevitabile viene dissipata in calore (attriti, resistenze elettriche). Si definisce <strong>rendimento</strong> (o efficienza) $\eta$ il rapporto adimensionale tra potenza utile e potenza assorbita (o tra energie corrispondenti nello stesso tempo): $\eta = \dfrac{P_u}{P_a} = \dfrac{W_u}{E_a}$. Vale sempre $0 \le \eta \le 1$ (spesso espresso in percentuale, $0\% \le \eta \le 100\%$).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Potenza media e istantanea</div>
  <p>La <strong>potenza media</strong> è il rapporto $P_m = \dfrac{W}{\Delta t} = \dfrac{\Delta E}{\Delta t}$. La <strong>potenza istantanea</strong> sviluppata da una forza $\vec{F}$ su un corpo di velocità $\vec{v}$ è il prodotto scalare $P = \vec{F}\cdot\vec{v} = Fv\cos\theta$. Nel SI si misura in <strong>watt</strong> ($1\,\text{W} = 1\,\text{J/s}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Kilowattora ($\text{kWh}$)</div>
  <p>Il <strong>kilowattora</strong> è l'unità pratica di <strong>energia</strong> (non di potenza!) pari al lavoro compiuto in un'ora da una potenza costante di $1\,\text{kW}$: $1\,\text{kWh} = 1000\,\text{W} \times 3600\,\text{s} = 3{,}6 \times 10^6\,\text{J}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Rendimento ($\eta$)</div>
  <p>Il <strong>rendimento</strong> di una macchina o processo energetico è il rapporto adimensionale tra l'energia (o potenza) utile ottenuta e quella totale assorbita: $\eta = \dfrac{E_u}{E_a} = \dfrac{P_u}{P_a}$ (con $0 \le \eta \le 1$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule fondamentali di potenza, energia e rendimento</div>
  <ul>
    <li><strong>Potenza media:</strong> $P_m = \dfrac{W}{\Delta t} = \dfrac{\Delta E}{\Delta t}$.</li>
    <li><strong>Potenza istantanea:</strong> $P = \vec{F}\cdot\vec{v} = F\,v\cos\theta$ (se $\vec{F}\parallel\vec{v}$: $P = Fv$).</li>
    <li><strong>Sollevamento a velocità costante $v$:</strong> $P = m\,g\,v = \dfrac{m\,g\,h}{\Delta t}$.</li>
    <li><strong>Energia da potenza costante:</strong> $E = P\cdot\Delta t$.</li>
    <li><strong>Rendimento:</strong> $\eta = \dfrac{P_u}{P_a} = \dfrac{W_u}{E_a}$, da cui $P_a = \dfrac{P_u}{\eta}$ e $P_{\text{persa}} = P_a - P_u = P_a(1 - \eta)$.</li>
    <li><strong>Conversioni chiave:</strong> $1\,\text{kW} = 10^3\,\text{W}$; $\; 1\,\text{MW} = 10^6\,\text{W}$; $\; 1\,\text{CV} \approx 735{,}5\,\text{W}$; $\; 1\,\text{kWh} = 3{,}6 \times 10^6\,\text{J}$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Formula della potenza istantanea $P = \vec{F}\cdot\vec{v}$</div>
  <p>Consideriamo una forza $\vec{F}$ che in un intervallo infinitesimo $\Delta t$ produce uno spostamento $\Delta\vec{s}$. Il lavoro elementare compiuto è $\Delta W = \vec{F}\cdot\Delta\vec{s}$. Dividendo per $\Delta t$ e passando al limite $\Delta t \to 0$:</p>
  $$P = \lim_{\Delta t \to 0} \frac{\Delta W}{\Delta t} = \vec{F}\cdot \lim_{\Delta t \to 0} \frac{\Delta\vec{s}}{\Delta t} = \vec{F}\cdot\vec{v} = Fv\cos\theta.$$
  <p>Conseguenza notevole per i veicoli: poiché la resistenza aerodinamica cresce approssimativamente come $F_{\text{aria}} \propto v^2$, la potenza necessaria per mantenere velocità costante cresce come $P = F_{\text{aria}}\cdot v \propto v^3$! Per raddoppiare la velocità massima serve una potenza $8$ volte maggiore. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Equivalenza $1\,\text{kWh} = 3{,}6 \times 10^6\,\text{J}$</div>
  <p>Sostituendo le definizioni nel Sistema Internazionale ($1\,\text{kW} = 10^3\,\text{J/s}$ e $1\,\text{h} = 60 \times 60\,\text{s} = 3600\,\text{s}$):</p>
  $$1\,\text{kWh} = (10^3\,\text{J/s}) \times (3600\,\text{s}) = 3\,600\,000\,\text{J} = 3{,}6 \times 10^6\,\text{J} = 3{,}6\,\text{MJ}. \quad \square$$
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Potenza media di una gru e potenza assorbita con rendimento</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una gru solleva un blocco di $m = 500\,\text{kg}$ per $h = 12\,\text{m}$ in $\Delta t = 15\,\text{s}$ a velocità costante ($g = 10\,\text{m/s}^2$). Calcola la potenza utile e, sapendo che il rendimento del motore è $\eta = 0{,}80$ ($80\%$), la potenza elettrica assorbita.</p>
    <ol class="step-list">
      <li>Lavoro utile per sollevare il blocco:
      $$W_u = mgh = 500 \cdot 10 \cdot 12 = 60\,000\,\text{J} = 60\,\text{kJ}.$$</li>
      <li>Potenza utile:
      $$P_u = \frac{W_u}{\Delta t} = \frac{60\,000}{15} = 4000\,\text{W} = 4{,}0\,\text{kW}.$$</li>
      <li>Potenza assorbita (sempre <em>maggiore</em> di quella utile!):
      $$P_a = \frac{P_u}{\eta} = \frac{4{,}0}{0{,}80} = 5{,}0\,\text{kW}.$$
      La potenza dissipata in calore è $P_{\text{persa}} = 5{,}0 - 4{,}0 = 1{,}0\,\text{kW}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Consumo in kWh e joule di un elettrodomestico</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una stufetta elettrica ha potenza nominale di $2000\,\text{W}$ e rimane accesa per $2\,\text{h}\,30\,\text{min}$. Calcola l'energia consumata in $\text{kWh}$ e in $\text{MJ}$, e il costo sapendo che l'energia costa $0{,}25\,\text{€}/\text{kWh}$.</p>
    <ol class="step-list">
      <li>Convertiamo potenza in $\text{kW}$ e tempo in ore: $P = 2{,}0\,\text{kW}$ e $t = 2{,}5\,\text{h}$.</li>
      <li>Energia in $\text{kWh}$:
      $$E = P \cdot t = 2{,}0\,\text{kW} \times 2{,}5\,\text{h} = 5{,}0\,\text{kWh}.$$</li>
      <li>Conversione in $\text{MJ}$:
      $$E = 5{,}0 \times 3{,}6\,\text{MJ} = 18\,\text{MJ}.$$</li>
      <li>Costo: $5{,}0 \times 0{,}25 = 1{,}25\,\text{€}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Potenza di un ciclista in salita a velocità costante</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un ciclista (massa totale uomo + bici $m = 80\,\text{kg}$) sale a velocità costante $v = 18\,\text{km/h}$ lungo una strada di pendenza $10\%$ ($\sin\theta \approx 0{,}10$, $g = 10\,\text{m/s}^2$). Trascurando gli attriti, quale potenza sta erogando?</p>
    <ol class="step-list">
      <li>Convertiamo la velocità nel SI: $v = 18 / 3{,}6 = 5{,}0\,\text{m/s}$.</li>
      <li>A velocità costante la forza motrice equilibra la componente parallela del peso:
      $$F = P_\parallel = mg\sin\theta = 80 \cdot 10 \cdot 0{,}10 = 80\,\text{N}.$$</li>
      <li>Applichiamo $P = Fv$:
      $$P = 80\,\text{N} \times 5{,}0\,\text{m/s} = 400\,\text{W}.$$
      (Verifica alternativa: ogni secondo il ciclista avanza di $5\,\text{m}$ e sale di $5 \cdot 0{,}10 = 0{,}5\,\text{m}$, aumentando la sua energia potenziale di $80 \cdot 10 \cdot 0{,}5 = 400\,\text{J}$ al secondo $= 400\,\text{W}$.)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 190" width="740" height="190" role="img" aria-label="Diagramma di flusso energetico di una macchina reale con potenza assorbita, utile e dissipata">
    <defs>
      <marker id="m205-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
      <marker id="m205-ag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950"></path>
      </marker>
      <marker id="m205-af" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
    </defs>

    <!-- Input block -->
    <rect x="26" y="64" width="160" height="62" rx="8" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="106" y="90" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">Potenza assorbita</text>
    <text x="106" y="110" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">P_a = E_a / Δt</text>

    <!-- Arrow to Machine -->
    <line x1="186" y1="95" x2="276" y2="95" stroke="#58a6ff" stroke-width="3.5" marker-end="url(#m205-ar)"></line>

    <!-- Machine box -->
    <rect x="282" y="54" width="170" height="82" rx="10" fill="#1c2128" stroke="#e3b341" stroke-width="2.2"></rect>
    <text x="367" y="88" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">MACCHINA REALE</text>
    <text x="367" y="112" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">η = P_u / P_a &lt; 1</text>

    <!-- Useful output -->
    <line x1="452" y1="80" x2="540" y2="54" stroke="#3fb950" stroke-width="3" marker-end="url(#m205-ag)"></line>
    <rect x="546" y="24" width="168" height="58" rx="8" fill="rgba(63, 185, 80, 0.14)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="630" y="48" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Potenza utile (P_u)</text>
    <text x="630" y="68" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">P_u = η · P_a</text>

    <!-- Loss output -->
    <line x1="452" y1="110" x2="540" y2="136" stroke="#f78166" stroke-width="2.5" marker-end="url(#m205-af)"></line>
    <rect x="546" y="108" width="168" height="58" rx="8" fill="rgba(247, 129, 102, 0.14)" stroke="#f78166" stroke-width="2"></rect>
    <text x="630" y="132" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">Potenza dissipata</text>
    <text x="630" y="152" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">P_persa = (1−η)·P_a</text>

    <!-- Conservation note -->
    <text x="367" y="170" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">Conservazione: P_a = P_u + P_persa</text>
  </svg>
  <div class="visual-caption">Figura 1 — Schema di bilancio della potenza e del rendimento in una macchina reale. Vale sempre $P_u \le P_a$ e $\eta = P_u/P_a \le 1$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Tabella visiva di confronto tra grandezze di energia e grandezze di potenza">
    <!-- Energy side -->
    <rect x="24" y="18" width="320" height="118" rx="8" fill="rgba(88, 166, 255, 0.10)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="184" y="44" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">ENERGIA / LAVORO (W, E)</text>
    <line x1="42" y1="54" x2="326" y2="54" stroke="#30363d" stroke-width="1"></line>
    <text x="184" y="78" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">Unità SI: J = N·m = W·s</text>
    <text x="184" y="100" font-family="ui-monospace, monospace" font-size="12" fill="#e3b341" text-anchor="middle">Pratica: kWh (= 3,6 MJ), cal</text>
    <text x="184" y="122" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">«Quanto» lavoro è stato svolto</text>

    <!-- Power side -->
    <rect x="376" y="18" width="320" height="118" rx="8" fill="rgba(63, 185, 80, 0.10)" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="536" y="44" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">POTENZA (P = E / Δt)</text>
    <line x1="394" y1="54" x2="678" y2="54" stroke="#30363d" stroke-width="1"></line>
    <text x="536" y="78" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">Unità SI: W = J/s = N·m/s</text>
    <text x="536" y="100" font-family="ui-monospace, monospace" font-size="12" fill="#e3b341" text-anchor="middle">Altre: kW, MW, CV (≈ 735,5 W)</text>
    <text x="536" y="122" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">«Quanto velocemente» si svolge il lavoro</text>
  </svg>
  <div class="visual-caption">Figura 2 — Distinzione rapida tra unità di energia e unità di potenza. Attenzione al $\text{kWh}$: è una potenza moltiplicata per un tempo, quindi è un'<strong>energia</strong>!</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Classificare il $\text{kWh}$ come unità di potenza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il kilowattora misura la potenza di un impianto domestico».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è il prodotto di una potenza ($\text{kW}$) per un tempo ($\text{h}$), quindi dimensionalmente è $[\text{Potenza}][\text{Tempo}] = [\text{Energia}]$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda $1\,\text{kWh} = 3{,}6 \times 10^6\,\text{J}$ (energia); la potenza si misura in $\text{W}$ o $\text{kW}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Moltiplicare per il rendimento per trovare la potenza assorbita</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> se servono $1000\,\text{W}$ utili e $\eta = 0{,}5$, scrivere $P_a = 1000 \cdot 0{,}5 = 500\,\text{W}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> violerebbe la conservazione dell'energia: nessuna macchina può erogare più potenza utile di quanta ne assorba!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $P_a = P_u / \eta = 1000 / 0{,}5 = 2000\,\text{W}$ (sempre $P_a \ge P_u$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere $1\,\text{kWh} = 1000\,\text{J}$ o $60\,000\,\text{J}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dimenticare di convertire l'ora in $3600\,\text{s}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $1\,\text{W} = 1\,\text{J/s}$, quindi occorre moltiplicare $1000$ per il numero di secondi in un'ora ($3600$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $1\,\text{kWh} = 10^3 \cdot 3600 = 3{,}6 \times 10^6\,\text{J}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere potenza con forza in $P = Fv$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> pensare che un'auto con potenza doppia possa viaggiare a velocità doppia se la resistenza è proporzionale a $v^2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se $F_{\text{aria}} = k v^2$, allora $P = F_{\text{aria}}\cdot v = k v^3$: la potenza cresce con il <em>cubo</em> della velocità.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per raddoppiare $v$ serve $2^3 = 8$ volte la potenza; con potenza doppia la velocità aumenta solo di $2^{1/3} \approx 1{,}26$ volte.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Potenza:</strong> $P_m = W/\Delta t$ e $P = \vec{F}\cdot\vec{v} = Fv\cos\theta$. Unità SI: watt ($1\,\text{W} = 1\,\text{J/s}$).</li>
    <li><strong>Conversioni chiave:</strong> $1\,\text{kWh} = 3{,}6 \times 10^6\,\text{J}$ (<strong>energia!</strong>); $1\,\text{CV} \approx 735{,}5\,\text{W}$.</li>
    <li><strong>Rendimento:</strong> $\eta = P_u / P_a = E_u / E_a \in [0, 1]$; quindi $P_a = P_u/\eta \ge P_u$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un atleta di massa $70\,\text{kg}$ sale di corsa una scala alta $10\,\text{m}$ in $14\,\text{s}$ ($g = 10\,\text{m/s}^2$). Qual è la potenza media sviluppata contro la gravità?</p>`,
      answer: String.raw`$P_m = 500\,\text{W}$.`,
      solution: String.raw`
<p>Il lavoro compiuto contro la gravità è $W = mgh = 70 \cdot 10 \cdot 10 = 7000\,\text{J}$. Dividendo per il tempo:</p>
$$P_m = \frac{W}{\Delta t} = \frac{7000\,\text{J}}{14\,\text{s}} = 500\,\text{W}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Quanta energia in joule e in $\text{kWh}$ consuma una lampada LED da $12\,\text{W}$ lasciata accesa per $10$ ore?</p>`,
      answer: String.raw`$E = 0{,}12\,\text{kWh} = 4{,}32 \times 10^5\,\text{J}$ ($432\,\text{kJ}$).`,
      solution: String.raw`
<ol>
  <li>In $\text{kWh}$: $P = 0{,}012\,\text{kW}$, $t = 10\,\text{h} \implies E = 0{,}012 \cdot 10 = 0{,}12\,\text{kWh}$.</li>
  <li>In joule: $E = 0{,}12 \times 3{,}6 \times 10^6\,\text{J} = 4{,}32 \times 10^5\,\text{J} = 432\,\text{kJ}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un motore eroga una potenza costante di $36\,\text{kW}$ per spingere un'auto alla velocità costante di $108\,\text{km/h}$ su una strada piana. Quanto vale il modulo della forza totale di resistenza (attriti + aria) che agisce sull'auto?</p>`,
      answer: String.raw`$F_{\text{res}} = 1200\,\text{N}$.`,
      solution: String.raw`
<p>Convertiamo nel SI: $P = 36\,000\,\text{W}$ e $v = 108/3{,}6 = 30\,\text{m/s}$. A velocità costante $F_{\text{mot}} = F_{\text{res}}$, quindi:</p>
$$F_{\text{res}} = \frac{P}{v} = \frac{36\,000\,\text{W}}{30\,\text{m/s}} = 1200\,\text{N}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una pompa idraulica con rendimento $\eta = 60\%$ solleva $300\,\text{L}$ di acqua al minuto fino a un serbatoio posto a $h = 20\,\text{m}$ di altezza ($\rho_{\text{acqua}} = 1000\,\text{kg/m}^3$, $g = 10\,\text{m/s}^2$). Calcola la potenza elettrica assorbita dalla pompa.</p>`,
      answer: String.raw`$P_a = \frac{5000}{3}\,\text{W} \approx 1{,}67\,\text{kW}$.`,
      solution: String.raw`
<ol>
  <li>La massa di $300\,\text{L}$ di acqua è $m = 300\,\text{kg}$, sollevata in $\Delta t = 60\,\text{s}$ (quindi portata massica $5\,\text{kg/s}$).</li>
  <li>Potenza utile:
  $$P_u = \frac{mgh}{\Delta t} = \frac{300 \cdot 10 \cdot 20}{60} = \frac{60\,000}{60} = 1000\,\text{W}.$$</li>
  <li>Potenza assorbita ($\eta = 0{,}60$):
  $$P_a = \frac{P_u}{\eta} = \frac{1000}{0{,}60} = \frac{5000}{3}\,\text{W} \approx 1667\,\text{W} \approx 1{,}67\,\text{kW}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti è un'unità di misura della <strong>potenza</strong> nel Sistema Internazionale o in ambito tecnico?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{kWh}$` },
        { label: "B", text: String.raw`$\text{J}\cdot\text{s}$` },
        { label: "C", text: String.raw`$\text{N}\cdot\text{m}$` },
        { label: "D", text: String.raw`$\text{kg}\cdot\text{m}^2/\text{s}^3$` },
        { label: "E", text: String.raw`$\text{kg}\cdot\text{m}^2/\text{s}^2$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Esprimiamo il watt in unità fondamentali del SI:</p>
$$1\,\text{W} = \frac{1\,\text{J}}{1\,\text{s}} = \frac{1\,\text{N}\cdot\text{m}}{\text{s}} = \frac{\text{kg}\cdot(\text{m/s}^2)\cdot\text{m}}{\text{s}} = \text{kg}\cdot\text{m}^2/\text{s}^3.$$
<p>Corrisponde esattamente all'opzione <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\text{kWh}$):</strong> unità di <em>energia</em> ($3{,}6\,\text{MJ}$).</li>
    <li><strong>B ($\text{J}\cdot\text{s}$):</strong> unità di <em>azione / momento angolare</em> (costante di Planck!).</li>
    <li><strong>C ($\text{N}\cdot\text{m}$) e E ($\text{kg}\cdot\text{m}^2/\text{s}^2$):</strong> entrambe equivalgono al <em>joule</em> (energia/lavoro).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un'automobile viaggia alla velocità costante di $10\,\text{m/s}$ subendo una resistenza aerodinamica proporzionale al quadrato della velocità ($F = kv^2$). Se il motore sviluppa una potenza $P$ a $10\,\text{m/s}$, quale potenza deve sviluppare per viaggiare a velocità costante di $20\,\text{m/s}$?</p>`,
      options: [
        { label: "A", text: String.raw`$2P$` },
        { label: "B", text: String.raw`$4P$` },
        { label: "C", text: String.raw`$6P$` },
        { label: "D", text: String.raw`$8P$` },
        { label: "E", text: String.raw`$16P$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>La potenza necessaria a velocità costante è $P = F\cdot v$. Sostituendo $F = kv^2$:</p>
$$P(v) = (kv^2)\cdot v = k v^3.$$
<p>Raddoppiando la velocità da $10$ a $20\,\text{m/s}$ ($v' = 2v$), la potenza diventa:</p>
$$P' = k(2v)^3 = 8\,kv^3 = 8P.$$
<p>Risposta corretta: <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($2P$):</strong> suppone erroneamente forza costante ($P \propto v$).</li>
    <li><strong>B ($4P$):</strong> calcola solo l'aumento della forza ($F \propto v^2$) dimenticando di moltiplicare ancora per $v$.</li>
    <li><strong>C ($6P$) e E ($16P$):</strong> esponenti sbagliati ($2^4 = 16$).</li>
  </ul>
</div>
`
    }
  ]
};
