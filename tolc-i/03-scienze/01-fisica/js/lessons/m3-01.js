window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-01"] = {
  id: "m3-01",
  sections: {
    intro: String.raw`
<p>La <strong>termodinamica</strong> studia le trasformazioni energetiche legate a temperatura, calore e lavoro. Il suo punto di partenza è la grandezza fisica fondamentale più familiare nella vita quotidiana, eppure spesso confusa con il calore: la <strong>temperatura</strong>.</p>
<p>In questa lezione definiamo l'<strong>equilibrio termico</strong> e il <strong>principio zero</strong>, presentiamo il funzionamento dei termometri e fissiamo le conversioni esatte tra le scale <strong>Celsius ($^\circ\text{C}$)</strong>, <strong>Kelvin ($\text{K}$)</strong> e <strong>Fahrenheit ($^\circ\text{F}$)</strong>, soffermandoci sulla distinzione cruciale tra <em>temperatura puntuale</em> e <em>variazione di temperatura</em> ($\Delta T$).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Comprendere il concetto di <strong>equilibrio termico</strong> e il <strong>principio zero della termodinamica</strong>.</li>
  <li>Convertire senza errori valori di temperatura tra scale <strong>Celsius</strong>, <strong>Kelvin</strong> e <strong>Fahrenheit</strong>.</li>
  <li>Convertire correttamente <strong>intervalli o variazioni di temperatura</strong> ($\Delta T_{\text{K}} = \Delta T_{^\circ\text{C}}$ e $\Delta T_{^\circ\text{F}} = \frac{9}{5}\Delta T_{^\circ\text{C}}$).</li>
  <li>Comprendere il significato fisico dello <strong>zero assoluto</strong> ($0\,\text{K} = -273{,}15\,^\circ\text{C}$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamato da 1.1: il kelvin ($\text{K}$) come unità fondamentale del SI per la temperatura termodinamica.</p>
`,
    theory: String.raw`
<h3>1. Equilibrio termico e principio zero</h3>
<p>Quando due corpi a contatto termico smettono di modificare le proprie proprietà macroscopiche (volume, pressione, resistenza elettrica), diciamo che hanno raggiunto l'<strong>equilibrio termico</strong>. Il <strong>principio zero della termodinamica</strong> afferma che se un corpo $A$ è in equilibrio termico con un corpo $C$, e un corpo $B$ è in equilibrio termico con $C$, allora anche $A$ e $B$ sono in equilibrio termico tra loro.</p>
<p>Questa proprietà transitiva rende possibile l'esistenza dei <strong>termometri</strong>: il corpo $C$ è il termometro, che si porta all'equilibrio col corpo da misurare e consente di confrontare temperature di sistemi lontani. La <strong>temperatura</strong> è la grandezza intensiva (non dipende dalla quantità di materia!) che ha lo stesso valore in tutti i corpi in equilibrio termico.</p>

<h3>2. Le tre scale termometriche principali</h3>
<ul>
  <li><strong>Scala Celsius ($^\circ\text{C}$):</strong> scala centigrada tarata a pressione di $1\,\text{atm}$ fissando $0\,^\circ\text{C}$ alla fusione del ghiaccio e $100\,^\circ\text{C}$ all'ebollizione dell'acqua. L'intervallo è diviso in $100$ gradi uguali.</li>
  <li><strong>Scala Kelvin ($\text{K}$, assoluta):</strong> è la scala ufficiale del SI (non si scrive «$^\circ\text{K}$» ma semplicemente «$\text{K}$»). Ha lo stesso passo della scala Celsius ($1\,\text{K} = 1\,^\circ\text{C}$ di <em>ampiezza</em>), ma sposta lo zero nel punto più basso teoricamente raggiungibile: lo <strong>zero assoluto</strong> ($0\,\text{K} = -273{,}15\,^\circ\text{C}$, spesso arrotondato a $-273\,^\circ\text{C}$ nei test). Non esistono temperature kelvin negative!</li>
  <li><strong>Scala Fahrenheit ($^\circ\text{F}$):</strong> usata nei Paesi anglosassoni. Fissa il punto di congelamento dell'acqua a $32\,^\circ\text{F}$ e l'ebollizione a $212\,^\circ\text{F}$: l'intervallo è diviso in $180$ gradi (rapporto $180/100 = 9/5 = 1{,}8$).</li>
</ul>

<h3>3. Temperatura puntuale vs variazione di temperatura ($\Delta T$)</h3>
<p>Distinguere $T$ da $\Delta T$ è decisivo in tutte le formule di calorimetria, dilatazione e gas perfetti:</p>
<ul>
  <li>Nelle <strong>differenze $\Delta T$</strong>: il termine additivo $273{,}15$ (e il $+32$ per Fahrenheit) si <em>elide</em>! Per esempio, scaldare un oggetto da $20\,^\circ\text{C}$ a $50\,^\circ\text{C}$ significa una variazione $\Delta T = 30\,^\circ\text{C} = 30\,\text{K}$ (e <em>non</em> $303{,}15\,\text{K}$!), oppure $\Delta T = \frac{9}{5}\cdot 30 = 54\,^\circ\text{F}$.</li>
  <li>Nelle leggi dei <strong>gas perfetti</strong> ($pV = nRT$), di <strong>Carnot</strong> ($\eta = 1 - T_C/T_H$) e di <strong>Stefan-Boltzmann</strong> ($P \propto T^4$) compare la temperatura <em>assoluta</em> $T$: va inserita <strong>sempre in kelvin</strong>!</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Principio zero della termodinamica</div>
  <p>Se il sistema $A$ è in equilibrio termico con il sistema $C$ e il sistema $B$ è in equilibrio termico con $C$, allora $A$ e $B$ sono in equilibrio termico tra loro. La grandezza scalare intensiva comune a tutti i sistemi in equilibrio termico è la <strong>temperatura</strong>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Zero assoluto ($0\,\text{K}$)</div>
  <p>Lo <strong>zero assoluto</strong> ($0\,\text{K} = -273{,}15\,^\circ\text{C}$) è il limite inferiore invalicabile della temperatura termodinamica, corrispondente allo stato di minima energia possibile delle particelle di un sistema (nel modello classico dei gas perfetti, energia cinetica media di traslazione nulla e pressione nulla).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Grandezza intensiva</div>
  <p>La temperatura è una <strong>grandezza intensiva</strong>: unendo due bicchieri d'acqua identici a $30\,^\circ\text{C}$ si ottiene una quantità doppia di acqua ancora a $30\,^\circ\text{C}$ (non a $60\,^\circ\text{C}$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule di conversione tra scale termometriche</div>
  <ul>
    <li><strong>Celsius $\leftrightarrow$ Kelvin:</strong>
    $$T\,[\text{K}] = t\,[{^\circ\text{C}}] + 273{,}15, \qquad t\,[{^\circ\text{C}}] = T\,[\text{K}] - 273{,}15.$$</li>
    <li><strong>Celsius $\leftrightarrow$ Fahrenheit:</strong>
    $$t_F = \frac{9}{5}\,t_C + 32 = 1{,}8\,t_C + 32, \qquad t_C = \frac{5}{9}\,(t_F - 32).$$</li>
    <li><strong>Variazioni (intervalli) di temperatura:</strong>
    $$\Delta T\,[\text{K}] = \Delta t\,[{^\circ\text{C}}], \qquad \Delta t_F = \frac{9}{5}\,\Delta t_C = 1{,}8\,\Delta t_C.$$</li>
    <li><strong>Punti notevoli:</strong> zero assoluto ($0\,\text{K} = -273{,}15\,^\circ\text{C} = -459{,}67\,^\circ\text{F}$); coincidenza Celsius-Fahrenheit ($-40\,^\circ\text{C} = -40\,^\circ\text{F}$); fusione ghiaccio ($0\,^\circ\text{C} = 273{,}15\,\text{K} = 32\,^\circ\text{F}$); ebollizione acqua ($100\,^\circ\text{C} = 373{,}15\,\text{K} = 212\,^\circ\text{F}$).</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Formula di conversione Celsius–Fahrenheit</div>
  <p>Poiché entrambe le scale sono lineari, possiamo imporre una proporzione tra le distanze dal punto di congelamento dell'acqua divise per l'ampiezza dell'intervallo ghiaccio–ebollizione:</p>
  $$\frac{t_C - 0}{100 - 0} = \frac{t_F - 32}{212 - 32} \implies \frac{t_C}{100} = \frac{t_F - 32}{180}.$$
  <p>Moltiplicando entrambi i membri per $180$ si ottiene $\frac{180}{100} t_C = t_F - 32$, ossia:</p>
  $$t_F = \frac{9}{5}\,t_C + 32. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Temperatura identica nelle scale Celsius e Fahrenheit</div>
  <p>Cerchiamo il valore $x$ tale che $t_C = t_F = x$. Sostituiamo $t_C = x$ e $t_F = x$ nella relazione di conversione:</p>
  $$x = \frac{9}{5}\,x + 32 \implies x - \frac{9}{5}\,x = 32 \implies -\frac{4}{5}\,x = 32 \implies x = -32 \cdot \frac{5}{4} = -40.$$
  <p>Quindi esattamente a $-40$ le due scale segnano lo stesso numero: $-40\,^\circ\text{C} = -40\,^\circ\text{F}$ (un grande classico dei test!). $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Conversione della temperatura corporea</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una persona ha la febbre a $t_C = 40{,}0\,^\circ\text{C}$. Esprimi questa temperatura in kelvin e in gradi Fahrenheit.</p>
    <ol class="step-list">
      <li><strong>In kelvin:</strong> $T = 40{,}0 + 273{,}15 = 313{,}15\,\text{K}$ (senza il simbolo di grado!).</li>
      <li><strong>In Fahrenheit:</strong> $t_F = \frac{9}{5}(40{,}0) + 32 = 9 \cdot 8 + 32 = 72 + 32 = 104\,^\circ\text{F}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Variazione di temperatura tra due istanti</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> La temperatura di un motore sale da $25\,^\circ\text{C}$ a $85\,^\circ\text{C}$. Di quanto è aumentata la temperatura in Celsius, in kelvin e in gradi Fahrenheit?</p>
    <ol class="step-list">
      <li>$\Delta t_C = 85 - 25 = 60\,^\circ\text{C}$.</li>
      <li>Poiché il passo kelvin coincide con il passo Celsius: $\Delta T = 60\,\text{K}$ (verifica: $358{,}15 - 298{,}15 = 60\,\text{K}$).</li>
      <li>In Fahrenheit: $\Delta t_F = \frac{9}{5}\cdot 60 = 108\,^\circ\text{F}$ (senza aggiungere $32$!).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Raddoppiare la temperatura assoluta</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un gas si trova inizialmente a $t_1 = 27\,^\circ\text{C}$. A quale temperatura in gradi Celsius occorre portarlo affinché la sua <strong>temperatura assoluta</strong> raddoppi?</p>
    <ol class="step-list">
      <li>Errore da evitare: raddoppiare $27\,^\circ\text{C}$ ottenendo $54\,^\circ\text{C}$! Occorre prima convertire in kelvin (usando $273$):
      $$T_1 = 27 + 273 = 300\,\text{K}.$$</li>
      <li>Raddoppiamo la temperatura assoluta:
      $$T_2 = 2\,T_1 = 600\,\text{K}.$$</li>
      <li>Riconvertiamo in gradi Celsius:
      $$t_2 = 600 - 273 = 327\,^\circ\text{C}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 265" width="740" height="265" role="img" aria-label="Confronto parallelo delle tre scale termometriche Kelvin, Celsius e Fahrenheit">
    <!-- Title -->
    <text x="370" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Confronto tra le scale Kelvin (K), Celsius (°C) e Fahrenheit (°F)</text>

    <!-- 3 thermometer bars -->
    <!-- Kelvin at x=160 -->
    <rect x="148" y="54" width="24" height="182" rx="12" fill="#1c2128" stroke="#39c5cf" stroke-width="2"></rect>
    <text x="160" y="45" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">Kelvin (K)</text>
    <!-- Celsius at x=370 -->
    <rect x="358" y="54" width="24" height="182" rx="12" fill="#1c2128" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="370" y="45" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">Celsius (°C)</text>
    <!-- Fahrenheit at x=580 -->
    <rect x="568" y="54" width="24" height="182" rx="12" fill="#1c2128" stroke="#e3b341" stroke-width="2"></rect>
    <text x="580" y="45" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">Fahrenheit (°F)</text>

    <!-- Horizontal guide lines -->
    <!-- Boiling y=74 -->
    <line x1="172" y1="74" x2="568" y2="74" stroke="#f78166" stroke-width="1.2" stroke-dasharray="5,4"></line>
    <text x="138" y="78" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="end">373,15 K</text>
    <text x="350" y="78" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="end">100 °C</text>
    <text x="602" y="78" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166">212 °F</text>
    <text x="265" y="68" font-family="system-ui, sans-serif" font-size="10" fill="#f78166" text-anchor="middle">Ebollizione acqua</text>

    <!-- Freezing y=134 -->
    <line x1="172" y1="134" x2="568" y2="134" stroke="#58a6ff" stroke-width="1.2" stroke-dasharray="5,4"></line>
    <text x="138" y="138" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="end">273,15 K</text>
    <text x="350" y="138" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="end">0 °C</text>
    <text x="602" y="138" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff">32 °F</text>
    <text x="265" y="128" font-family="system-ui, sans-serif" font-size="10" fill="#58a6ff" text-anchor="middle">Fusione ghiaccio</text>

    <!-- -40 equality y=168 -->
    <line x1="172" y1="168" x2="568" y2="168" stroke="#d2a8ff" stroke-width="1.2" stroke-dasharray="3,3"></line>
    <text x="138" y="172" font-family="ui-monospace, monospace" font-size="11" fill="#d2a8ff" text-anchor="end">233,15 K</text>
    <text x="350" y="172" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#d2a8ff" text-anchor="end">−40 °C</text>
    <text x="602" y="172" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#d2a8ff">−40 °F</text>

    <!-- Absolute zero y=222 -->
    <line x1="172" y1="222" x2="568" y2="222" stroke="#3fb950" stroke-width="1.4" stroke-dasharray="5,4"></line>
    <text x="138" y="226" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="end">0 K</text>
    <text x="350" y="226" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="end">−273,15 °C</text>
    <text x="602" y="226" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#3fb950">−459,7 °F</text>
    <text x="265" y="216" font-family="system-ui, sans-serif" font-size="10" fill="#3fb950" text-anchor="middle">Zero assoluto</text>

    <!-- Step indicators -->
    <text x="370" y="254" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">Intervallo ghiaccio–ebollizione: ΔT = 100 K = 100 °C = 180 °F  ⇒  1 °C = 1 K = 1,8 °F</text>
  </svg>
  <div class="visual-caption">Figura 1 — Corrispondenza tra le tre scale termometriche ai principali punti fissi. La scala Kelvin ha lo stesso passo di quella Celsius ma zero traslato di $-273{,}15\,^\circ\text{C}$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 150" width="720" height="150" role="img" aria-label="Schema concettuale del principio zero della termodinamica">
    <rect x="42" y="42" width="140" height="64" rx="8" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="112" y="72" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">Corpo A</text>
    <text x="112" y="92" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">T_A</text>

    <rect x="290" y="42" width="140" height="64" rx="8" fill="rgba(227, 179, 65, 0.14)" stroke="#e3b341" stroke-width="2"></rect>
    <text x="360" y="72" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">Termometro C</text>
    <text x="360" y="92" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">T_C</text>

    <rect x="538" y="42" width="140" height="64" rx="8" fill="rgba(63, 185, 80, 0.14)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="608" y="72" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">Corpo B</text>
    <text x="608" y="92" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">T_B</text>

    <line x1="182" y1="74" x2="290" y2="74" stroke="#e6edf3" stroke-width="2" stroke-dasharray="5,3"></line>
    <text x="236" y="64" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">eq. termico</text>
    <line x1="430" y1="74" x2="538" y2="74" stroke="#e6edf3" stroke-width="2" stroke-dasharray="5,3"></line>
    <text x="484" y="64" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">eq. termico</text>

    <path d="M 112 106 Q 360 148, 608 106" fill="none" stroke="#39c5cf" stroke-width="2"></path>
    <text x="360" y="139" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#39c5cf" text-anchor="middle">⇒  A e B sono in equilibrio termico  (T_A = T_B)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Principio zero della termodinamica: proprietà transitiva dell'equilibrio termico che fonda la misura termometrica.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Sommare $273$ a una <em>variazione</em> di temperatura $\Delta T$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La temperatura aumenta di $\Delta T = 10\,^\circ\text{C}$, quindi in kelvin aumenta di $283\,\text{K}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la variazione è la differenza $(t_2 + 273) - (t_1 + 273) = t_2 - t_1$; il $273$ si semplifica sempre!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\Delta T\,[\text{K}] = \Delta t\,[{^\circ\text{C}}]$ (qui $10\,\text{K}$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dire che $20\,^\circ\text{C}$ è «il doppio più caldo» di $10\,^\circ\text{C}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> usare rapporti tra temperature in gradi Celsius ($t_2/t_1$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> lo zero della scala Celsius è convenzionale, non fisico. In kelvin il rapporto è $293{,}15 / 283{,}15 \approx 1{,}035$, ben lontano da $2$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ogni volta che si parla di rapporti o proporzionalità con la temperatura, converti prima in <strong>kelvin</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere una temperatura kelvin negativa</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> ottenere $T = -15\,\text{K}$ e accettarlo come risultato valido.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $0\,\text{K}$ è lo zero assoluto: nessun sistema macroscopico classico può avere $T < 0\,\text{K}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> se ottieni un valore kelvin negativo, ricontrolla il segno della conversione ($T = t_C + 273{,}15$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere temperatura e calore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Due corpi alla stessa temperatura contengono la stessa quantità di calore».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> una piscina a $25\,^\circ\text{C}$ ha un'energia interna enormemente maggiore di una tazza d'acqua a $25\,^\circ\text{C}$. Inoltre il <em>calore</em> non è «contenuto» in un corpo: è energia in transito dovuta a $\Delta T$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la temperatura è intensiva (determina il verso del flusso termico); l'energia interna è estensiva.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Principio zero:</strong> proprietà transitiva dell'equilibrio termico; definisce la temperatura (grandezza intensiva).</li>
    <li><strong>Conversioni:</strong> $T\,[\text{K}] = t_C + 273{,}15$; $\; t_F = \frac{9}{5}t_C + 32$; $\; t_C = \frac{5}{9}(t_F - 32)$.</li>
    <li><strong>Variazioni:</strong> $\Delta T\,[\text{K}] = \Delta t_C$; $\; \Delta t_F = \frac{9}{5}\Delta t_C$.</li>
    <li><strong>Zero assoluto:</strong> $0\,\text{K} = -273{,}15\,^\circ\text{C}$ (non esistono $T < 0\,\text{K}$). Coincidenza Celsius–Fahrenheit: $-40^\circ$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Converti in kelvin le seguenti temperature: (a) $25\,^\circ\text{C}$; (b) $-73\,^\circ\text{C}$; (c) $127\,^\circ\text{C}$ (usa $273$ come offset).</p>`,
      answer: String.raw`(a) $298\,\text{K}$; (b) $200\,\text{K}$; (c) $400\,\text{K}$.`,
      solution: String.raw`
<ol>
  <li>$25 + 273 = 298\,\text{K}$.</li>
  <li>$-73 + 273 = 200\,\text{K}$.</li>
  <li>$127 + 273 = 400\,\text{K}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un bollettino meteo statunitense riporta una temperatura di $68\,^\circ\text{F}$. A quanti gradi Celsius e a quanti kelvin corrisponde?</p>`,
      answer: String.raw`$20\,^\circ\text{C}$; $293{,}15\,\text{K}$.`,
      solution: String.raw`
<ol>
  <li>$t_C = \dfrac{5}{9}(68 - 32) = \dfrac{5}{9}\cdot 36 = 20\,^\circ\text{C}$.</li>
  <li>$T = 20 + 273{,}15 = 293{,}15\,\text{K}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>La temperatura di una stanza passa da $50\,^\circ\text{F}$ a $86\,^\circ\text{F}$. Determina la variazione di temperatura $\Delta T$ in gradi Fahrenheit, in gradi Celsius e in kelvin.</p>`,
      answer: String.raw`$\Delta t_F = 36\,^\circ\text{F}$; $\Delta t_C = 20\,^\circ\text{C}$; $\Delta T = 20\,\text{K}$.`,
      solution: String.raw`
<ol>
  <li>$\Delta t_F = 86 - 50 = 36\,^\circ\text{F}$.</li>
  <li>$\Delta t_C = \dfrac{5}{9}\Delta t_F = \dfrac{5}{9}\cdot 36 = 20\,^\circ\text{C}$.</li>
  <li>$\Delta T = \Delta t_C = 20\,\text{K}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una scala termometrica ipotetica $X$ fissa il punto di congelamento dell'acqua a $10\,^\circ\text{X}$ e il punto di ebollizione a $160\,^\circ\text{X}$. A quale temperatura Celsius corrisponde la lettura $70\,^\circ\text{X}$?</p>`,
      answer: String.raw`$t_C = 40\,^\circ\text{C}$.`,
      solution: String.raw`
<p>Impostiamo la proporzione lineare tra la scala $X$ e la scala Celsius:</p>
$$\frac{t_C - 0}{100 - 0} = \frac{t_X - 10}{160 - 10} \implies \frac{t_C}{100} = \frac{70 - 10}{150} = \frac{60}{150} = 0{,}40.$$
<p>Quindi $t_C = 0{,}40 \cdot 100 = 40\,^\circ\text{C}$.</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un esperimento prevede di aumentare la temperatura di un campione da $20\,^\circ\text{C}$ a $70\,^\circ\text{C}$. Quanto vale l'aumento di temperatura $\Delta T$ espresso in kelvin?</p>`,
      options: [
        { label: "A", text: String.raw`$50\,\text{K}$` },
        { label: "B", text: String.raw`$323\,\text{K}$` },
        { label: "C", text: String.raw`$223\,\text{K}$` },
        { label: "D", text: String.raw`$90\,\text{K}$` },
        { label: "E", text: String.raw`$293\,\text{K}$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Per una <em>variazione</em> di temperatura, il passo delle scale Kelvin e Celsius è identico: $\Delta T\,[\text{K}] = \Delta t\,[{^\circ\text{C}}]$.</p>
$$\Delta T = 70 - 20 = 50\,\text{K}.$$
<p>Risposta corretta: <strong>A</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($323\,\text{K}$):</strong> errore classico di sommare $273$ a $\Delta t = 50$.</li>
    <li><strong>C ($223\,\text{K}$):</strong> sottrae erroneamente $50$ da $273$.</li>
    <li><strong>D ($90\,\text{K}$):</strong> calcola $\Delta t_F = \frac{9}{5}\cdot 50 = 90\,^\circ\text{F}$ anziché kelvin.</li>
    <li><strong>E ($293\,\text{K}$):</strong> è la sola temperatura iniziale convertita in kelvin.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>A quale temperatura le scale termometriche Celsius e Fahrenheit segnano lo <strong>stesso valore numerico</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$0^\circ$` },
        { label: "B", text: String.raw`$-32^\circ$` },
        { label: "C", text: String.raw`$-40^\circ$` },
        { label: "D", text: String.raw`$+40^\circ$` },
        { label: "E", text: String.raw`Non esiste alcuna temperatura di coincidenza` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Imponendo $t_C = t_F = x$ nella formula $t_F = \frac{9}{5}t_C + 32$:</p>
$$x = \frac{9}{5}x + 32 \implies -\frac{4}{5}x = 32 \implies x = -40.$$
<p>Verifica: $\frac{9}{5}(-40) + 32 = -72 + 32 = -40$. Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($0^\circ$):</strong> $0\,^\circ\text{C} = 32\,^\circ\text{F}$.</li>
    <li><strong>B ($-32^\circ$):</strong> confonde l'intercetta $+32$ con il punto di incrocio.</li>
    <li><strong>D ($+40^\circ$):</strong> errore di segno ($+40\,^\circ\text{C} = 104\,^\circ\text{F}$).</li>
    <li><strong>E:</strong> due rette con pendenze diverse ($1$ e $9/5$) si intersecano sempre in un punto unico.</li>
  </ul>
</div>
`
    }
  ]
};
