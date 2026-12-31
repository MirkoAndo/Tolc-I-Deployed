window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m6-02"] = {
  id: "m6-02",
  sections: {
    intro: String.raw`
<p>Questa seconda <strong>integrazione strategica TOLC-I</strong> completa il legame tra elettricità e magnetismo: se Oersted scoprì che una corrente elettrica genera un campo magnetico, Michael Faraday (1831) dimostrò il fenomeno reciproco — un <strong>campo magnetico variabile nel tempo</strong> genera una <strong>corrente elettrica indotta</strong>.</p>
<p>Sull'<strong>induzione elettromagnetica</strong> si fondano gli alternatori delle centrali elettriche, i motori moderni, i piani cottura a induzione e i <strong>trasformatori</strong> che rendono possibile il trasporto dell'energia elettrica su scala continentale. Inoltre è il tassello indispensabile per comprendere l'origine delle <strong>onde elettromagnetiche</strong> (lezione 6.3).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Calcolare il <strong>flusso del campo magnetico</strong> ($\Phi_B = B\,S\cos\theta$, unità <strong>weber</strong>, $\text{Wb}$) e individuare i tre modi per farlo variare ($B$, $S$, $\theta$).</li>
  <li>Applicare la <strong>legge di Faraday-Neumann</strong> ($\mathcal{E}_{\text{ind}} = -N\,\Delta\Phi_B/\Delta t$) e la prima legge di Ohm per trovare la corrente indotta.</li>
  <li>Determinare il verso della corrente indotta tramite la <strong>legge di Lenz</strong> (conseguenza della conservazione dell'energia).</li>
  <li>Descrivere la corrente alternata e applicare le relazioni del <strong>trasformatore ideale</strong> ($V_2/V_1 = N_2/N_1 = I_1/I_2$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 5.6 e 6.1: legge di Ohm, potenza elettrica, campo magnetico e regola della mano destra.</p>
`,
    theory: String.raw`
<h3>1. Flusso del campo magnetico ($\Phi_B$)</h3>
<p>Per misurare «quante linee di campo magnetico» attraversano una superficie piana di area $S$ con versore normale $\hat{n}$ formante un angolo $\theta$ con $\vec{B}$, si definisce il <strong>flusso magnetico</strong>: $\Phi_B = \vec{B}\cdot\vec{S} = B\,S\cos\theta$. L'unità SI è il <strong>weber</strong> ($1\,\text{Wb} = 1\,\text{T}\cdot\text{m}^2$). È massimo quando $\vec{B} \perp$ superficie ($\theta = 0^\circ$!) ed è <strong>nullo</strong> quando $\vec{B}$ è <em>parallelo</em> alla superficie ($\theta = 90^\circ$).</p>

<h3>2. Legge di Faraday-Neumann e legge di Lenz</h3>
<p>Un campo magnetico statico e costante <strong>non genera mai corrente</strong> in una spira ferma! La <strong>legge di Faraday-Neumann</strong> afferma che nasce una forza elettromotrice indotta $\mathcal{E}_{\text{ind}}$ in un circuito chiuso <em>solo quando il flusso magnetico concatenato varia nel tempo</em>: <strong>$\mathcal{E}_{\text{ind}} = -N\,\dfrac{\Delta\Phi_B}{\Delta t}$</strong> (dove $N$ è il numero di spire della bobina). Esistono dunque <strong>tre modi</strong> per indurre corrente: variare il modulo $B$, variare l'area $S$, oppure variare l'angolo $\theta$ (facendo ruotare la spira: principio dell'<em>alternatore</em>!).</p>
<p>Il segno meno esprime la <strong>legge di Lenz</strong>: il verso della corrente indotta è sempre tale da generare un campo magnetico indotto $\vec{B}_{\text{ind}}$ che <strong>si oppone alla variazione di flusso</strong> che l'ha prodotta. Non è un capriccio della natura, bensì una necessità della <em>conservazione dell'energia</em>: se la corrente indotta favorisse l'aumento del flusso, il campo e la corrente crescerebbero indefinitamente dal nulla creando energia gratis!</p>

<h3>3. Corrente alternata e trasformatore ideale</h3>
<p>Facendo ruotare una bobina con velocità angolare costante $\omega$ in un campo $\vec{B}$ uniforme, il flusso varia come $\Phi_B(t) = BS\cos(\omega t)$ e nasce una <strong>tensione alternata sinusoidale</strong> $\mathcal{E}(t) = \mathcal{E}_0\sin(\omega t)$ (in Europa la frequenza di rete è $f = 50\,\text{Hz}$). I valori efficaci sono $V_{\text{eff}} = V_0/\sqrt{2}$ e $I_{\text{eff}} = I_0/\sqrt{2}$.</p>
<p>Un <strong>trasformatore ideale</strong> è formato da due bobine (<em>primario</em> con $N_1$ spire e <em>secondario</em> con $N_2$ spire) avvolte su uno stesso nucleo di ferro. Funziona <strong>solo in corrente alternata</strong> (perché serve $\Delta\Phi_B/\Delta t \neq 0$!). Essendo attraversate dallo stesso flusso variabile, vale $\dfrac{V_2}{V_1} = \dfrac{N_2}{N_1}$. Per conservazione della potenza ($P_1 = P_2 \implies V_1 I_1 = V_2 I_2$), la corrente si trasforma in modo <em>inverso</em>: $\dfrac{I_2}{I_1} = \dfrac{N_1}{N_2}$. Un trasformatore <em>elevatore</em> ($N_2 > N_1$) alza la tensione ma abbassa la corrente.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Flusso magnetico ($\Phi_B$)</div>
  <p>Il <strong>flusso del campo magnetico uniforme $\vec{B}$</strong> attraverso una superficie piana di area $S$ la cui normale forma un angolo $\theta$ con $\vec{B}$ è lo scalare $\Phi_B = B\,S\cos\theta$. Unità SI: <strong>weber</strong> ($1\,\text{Wb} = 1\,\text{T}\cdot\text{m}^2$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Legge di Faraday-Neumann-Lenz</div>
  <p>La forza elettromotrice indotta media in una bobina di $N$ spire attraversata da una variazione di flusso $\Delta\Phi_B$ in un tempo $\Delta t$ è $\mathcal{E}_{\text{ind}} = -N\,\dfrac{\Delta\Phi_B}{\Delta t}$ (unità SI: volt, $1\,\text{V} = 1\,\text{Wb/s}$). Il segno meno (<strong>legge di Lenz</strong>) indica che la corrente indotta si oppone alla <em>variazione</em> del flusso concatenato.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Trasformatore ideale</div>
  <p>Un <strong>trasformatore ideale</strong> è un dispositivo che modifica tensione e corrente alternata tramite mutua induzione senza perdite energetiche ($P_1 = P_2$), secondo $\dfrac{V_2}{V_1} = \dfrac{N_2}{N_1} = \dfrac{I_1}{I_2}$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule essenziali di induzione e corrente alternata</div>
  <ul>
    <li><strong>Flusso magnetico:</strong> $\Phi_B = B\,S\cos\theta$ ($\theta$ = angolo tra $\vec{B}$ e la <em>normale</em> alla superficie!).</li>
    <li><strong>Legge di Faraday-Neumann:</strong> $\mathcal{E}_{\text{ind}} = -N\,\dfrac{\Delta\Phi_B}{\Delta t}$; $\quad$ corrente indotta: $I_{\text{ind}} = \dfrac{|\mathcal{E}_{\text{ind}}|}{R}$.</li>
    <li><strong>Carica indotta totale</strong> (indipendente da $\Delta t$!): $\Delta Q_{\text{ind}} = \dfrac{N\,|\Delta\Phi_B|}{R}$.</li>
    <li><strong>Sbarretta conduttrice in moto</strong> (lunghezza $L$, velocità $v \perp B, L$): $|\mathcal{E}_{\text{ind}}| = B\,L\,v$.</li>
    <li><strong>Valori efficaci in CA sinusoidale:</strong> $V_{\text{eff}} = \dfrac{V_0}{\sqrt{2}}$, $\; I_{\text{eff}} = \dfrac{I_0}{\sqrt{2}}$, $\; P_m = V_{\text{eff}}\,I_{\text{eff}}$ (carico ohmico).</li>
    <li><strong>Trasformatore ideale (solo CA!):</strong> $\dfrac{V_2}{V_1} = \dfrac{N_2}{N_1}$ e $\dfrac{I_2}{I_1} = \dfrac{N_1}{N_2}$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — F.e.m. indotta su una sbarretta in moto ($|\mathcal{E}| = BLv$)</div>
  <p>Una sbarretta conduttrice lunga $L$ scorre a velocità $v$ perpendicolare a un campo uniforme $\vec{B}$ su due binari conduttori fissi. In un intervallo $\Delta t$, la sbarretta avanza di $\Delta x = v\,\Delta t$ e l'area del circuito chiuso varia di $\Delta S = L\,\Delta x = L\,v\,\Delta t$. Il flusso varia dunque di $|\Delta\Phi_B| = B\,\Delta S = B\,L\,v\,\Delta t$. Per la legge di Faraday-Neumann ($N = 1$):</p>
  $$|\mathcal{E}_{\text{ind}}| = \frac{|\Delta\Phi_B|}{\Delta t} = \frac{B\,L\,v\,\Delta t}{\Delta t} = B\,L\,v. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Equazioni del trasformatore ideale</div>
  <p>Supponendo che il nucleo ferromagnetico confini lo stesso flusso magnetico variabile $\Phi_B(t)$ attraverso tutte le spire di entrambi gli avvolgimenti, la legge di Faraday-Neumann fornisce:</p>
  $$V_1 = -N_1\,\frac{\Delta\Phi_B}{\Delta t}, \qquad V_2 = -N_2\,\frac{\Delta\Phi_B}{\Delta t}.$$
  <p>Dividendo membro a membro si ottiene subito $\dfrac{V_2}{V_1} = \dfrac{N_2}{N_1}$. Nel caso ideale senza perdite Joule ($P_1 = P_2$), si ha $V_1 I_1 = V_2 I_2 \implies \dfrac{I_2}{I_1} = \dfrac{V_1}{V_2} = \dfrac{N_1}{N_2}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Bobina immersa in un campo magnetico che varia</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una bobina di $N = 50$ spire quadrate di lato $l = 10\,\text{cm}$ è disposta perpendicolarmente a un campo magnetico uniforme che passa linearmente da $B_1 = 0{,}20\,\text{T}$ a $B_2 = 1{,}00\,\text{T}$ in $\Delta t = 0{,}40\,\text{s}$. Calcola la f.e.m. indotta e la corrente indotta se la resistenza totale è $R = 4{,}0\,\Omega$.</p>
    <ol class="step-list">
      <li>Area di una spira: $S = (0{,}10\,\text{m})^2 = 0{,}010\,\text{m}^2$. Essendo $\vec{B} \perp$ spira, $\theta = 0^\circ$ ($\cos 0^\circ = 1$).</li>
      <li>Variazione di flusso per spira:
      $$\Delta\Phi_B = (B_2 - B_1)\,S = (1{,}00 - 0{,}20)(0{,}010) = 8{,}0 \times 10^{-3}\,\text{Wb}.$$</li>
      <li>F.e.m. indotta (in modulo):
      $$|\mathcal{E}_{\text{ind}}| = N\,\frac{|\Delta\Phi_B|}{\Delta t} = 50\,\frac{8{,}0 \times 10^{-3}}{0{,}40} = 50 \cdot 0{,}020 = 1{,}0\,\text{V}.$$</li>
      <li>Corrente indotta: $I_{\text{ind}} = \dfrac{1{,}0}{4{,}0} = 0{,}25\,\text{A}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Trasformatore ideale per la distribuzione elettrica</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un trasformatore ideale riduce la tensione alternata da $V_1 = 2300\,\text{V}$ a $V_2 = 230\,\text{V}$. Se il primario ha $N_1 = 1000$ spire e sul secondario scorre una corrente $I_2 = 20\,\text{A}$, calcola il numero di spire $N_2$ del secondario, la corrente $I_1$ nel primario e la potenza trasmessa.</p>
    <ol class="step-list">
      <li>Rapporto spire: $\dfrac{N_2}{N_1} = \dfrac{V_2}{V_1} = \dfrac{230}{2300} = \dfrac{1}{10} \implies N_2 = \dfrac{1000}{10} = 100$ spire.</li>
      <li>Corrente nel primario (inversamente proporzionale a $N$!):
      $$I_1 = I_2\,\frac{N_2}{N_1} = 20 \cdot \frac{1}{10} = 2{,}0\,\text{A}.$$</li>
      <li>Potenza: $P_1 = 2300 \cdot 2{,}0 = 4600\,\text{W} = P_2 = 230 \cdot 20 = 4600\,\text{W}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Verso della corrente indotta (legge di Lenz)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una spira circolare giace nel piano del foglio ed è immersa in un campo magnetico $\vec{B}$ diretto <em>entrante nel foglio</em> ($\times$). Se l'intensità di $\vec{B}$ <strong>aumenta</strong> nel tempo, in quale verso (orario o antiorario) circola la corrente indotta nella spira?</p>
    <ol class="step-list">
      <li>Il flusso magnetico entrante sta <strong>aumentando</strong>.</li>
      <li>Per la <strong>legge di Lenz</strong>, la spira deve generare un proprio campo magnetico indotto $\vec{B}_{\text{ind}}$ che si <em>opponga</em> a tale aumento, cioè diretto <strong>uscente dal foglio</strong> ($\odot$).</li>
      <li>Applicando la regola della mano destra (pollice uscente verso di noi), le dita si chiudono in senso <strong>antiorario</strong>!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 205" width="740" height="205" role="img" aria-label="Schema della legge di Lenz: spira che si oppone all'aumento del campo entrante generando corrente antioraria">
    <!-- Left: B increasing into page -->
    <rect x="20" y="16" width="338" height="174" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="189" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">B entrante (×) AUMENTA</text>
    <circle cx="189" cy="108" r="48" fill="rgba(88, 166, 255, 0.08)" stroke="#e3b341" stroke-width="3"></circle>
    <text x="189" y="114" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="#58a6ff" text-anchor="middle">× ×</text>
    <text x="189" y="92" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#3fb950" text-anchor="middle">B_ind ⊙</text>
    <!-- CCW arrows -->
    <polygon points="189,54 201,60 189,66" fill="#e3b341"></polygon>
    <polygon points="189,162 177,156 189,150" fill="#e3b341"></polygon>
    <text x="189" y="178" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">I_ind ANTIORARIA (contrasta aumento)</text>

    <!-- Right: B decreasing into page -->
    <rect x="382" y="16" width="338" height="174" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="551" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">B entrante (×) DIMINUISCE</text>
    <circle cx="551" cy="108" r="48" fill="rgba(247, 129, 102, 0.08)" stroke="#e3b341" stroke-width="3"></circle>
    <text x="551" y="114" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="#f78166" text-anchor="middle">× ×</text>
    <text x="551" y="92" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#d2a8ff" text-anchor="middle">B_ind ×</text>
    <!-- CW arrows -->
    <polygon points="551,54 539,60 551,66" fill="#e3b341"></polygon>
    <polygon points="551,162 563,156 551,150" fill="#e3b341"></polygon>
    <text x="551" y="178" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">I_ind ORARIA (sostiene il flusso)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Regola operativa della legge di Lenz: se il flusso aumenta, $\vec{B}_{\text{ind}}$ è <em>opposto</em> a $\vec{B}$; se diminuisce, $\vec{B}_{\text{ind}}$ è <em>concorde</em> a $\vec{B}$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 175" width="720" height="175" role="img" aria-label="Schema di un trasformatore ideale con avvolgimento primario N1, nucleo di ferro e secondario N2">
    <!-- Iron core -->
    <rect x="255" y="34" width="210" height="106" rx="8" fill="#1c2128" stroke="#9aa4b2" stroke-width="3"></rect>
    <rect x="285" y="60" width="150" height="54" rx="4" fill="#0d1117" stroke="#9aa4b2" stroke-width="2"></rect>
    <text x="360" y="92" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Nucleo in ferro (Φ_B)</text>
    <!-- Primary coils left -->
    <line x1="230" y1="54" x2="295" y2="54" stroke="#58a6ff" stroke-width="3"></line>
    <line x1="230" y1="74" x2="295" y2="74" stroke="#58a6ff" stroke-width="3"></line>
    <line x1="230" y1="94" x2="295" y2="94" stroke="#58a6ff" stroke-width="3"></line>
    <line x1="230" y1="114" x2="295" y2="114" stroke="#58a6ff" stroke-width="3"></line>
    <text x="150" y="76" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">PRIMARIO (CA)</text>
    <text x="150" y="98" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">V₁, I₁, N₁ spire</text>
    <!-- Secondary coils right -->
    <line x1="425" y1="62" x2="490" y2="62" stroke="#3fb950" stroke-width="3"></line>
    <line x1="425" y1="86" x2="490" y2="86" stroke="#3fb950" stroke-width="3"></line>
    <line x1="425" y1="110" x2="490" y2="110" stroke="#3fb950" stroke-width="3"></line>
    <text x="572" y="76" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">SECONDARIO</text>
    <text x="572" y="98" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">V₂, I₂, N₂ spire</text>
    <text x="360" y="160" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">V₂ / V₁ = N₂ / N₁ = I₁ / I₂   ·   SOLO corrente alternata!</text>
  </svg>
  <div class="visual-caption">Figura 2 — Struttura e relazioni del trasformatore ideale (elevatore se $N_2 > N_1$, riduttore se $N_2 < N_1$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che un campo magnetico forte ma costante induca corrente</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se una bobina resta ferma dentro un campo magnetico molto intenso ($10\,\text{T}$), vi scorre una forte corrente indotta».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la legge di Faraday dipende dalla <strong>variazione</strong> $\Delta\Phi_B/\Delta t$, non dal valore di $\Phi_B$! Se $B, S$ e $\theta$ sono costanti, $\mathcal{E}_{\text{ind}} = 0$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> c'è corrente indotta solo se varia almeno uno tra $B$, $S$ e $\theta$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Collegare un trasformatore a una batteria in corrente continua</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> applicare $V_2 = V_1(N_2/N_1)$ anche quando il primario è alimentato da una batteria CC da $12\,\text{V}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> a regime una corrente continua genera un flusso magnetico <em>costante</em> ($\Delta\Phi_B/\Delta t = 0$), quindi la tensione indotta sul secondario è <strong>zero volt</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> un trasformatore trasforma solo tensioni variabili (<strong>corrente alternata</strong>).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Misurare $\theta$ rispetto al piano della spira invece che alla normale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il campo $\vec{B}$ è perpendicolare al piano della spira ($\theta = 90^\circ$), quindi $\Phi_B = BS\cos 90^\circ = 0$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quando $\vec{B}$ è perpendicolare al piano della spira, è <em>parallelo alla normale</em> ($\theta = 0^\circ$): il flusso è <strong>massimo</strong> ($\Phi_B = BS$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre: $\vec{B}$ attraversa la spira in pieno $\implies \Phi_B = BS$; $\vec{B}$ la sfiora parallelo $\implies \Phi_B = 0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Pensare che la legge di Lenz opponga sempre $\vec{B}_{\text{ind}}$ a $\vec{B}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> disegnare $\vec{B}_{\text{ind}}$ opposto a $\vec{B}$ anche quando $\vec{B}$ sta <em>diminuendo</em>.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la legge di Lenz si oppone alla <strong>variazione</strong> di flusso, non al flusso stesso! Quando $\vec{B}$ diminuisce, $\vec{B}_{\text{ind}}$ ha lo <em>stesso verso</em> di $\vec{B}$ per cercare di sostenerlo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> flusso in aumento $\implies \vec{B}_{\text{ind}}$ opposto; flusso in calo $\implies \vec{B}_{\text{ind}}$ concorde.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Flusso magnetico:</strong> $\Phi_B = BS\cos\theta$ ($\text{Wb} = \text{T}\cdot\text{m}^2$, $\theta$ con la <em>normale</em>).</li>
    <li><strong>Faraday-Neumann-Lenz:</strong> $\mathcal{E}_{\text{ind}} = -N\frac{\Delta\Phi_B}{\Delta t}$; la corrente nasce solo se varia $B$, $S$ o $\theta$, e contrasta la <em>variazione</em> di flusso.</li>
    <li><strong>Sbarretta mobile:</strong> $|\mathcal{E}| = BLv$. <strong>CA sinusoidale:</strong> $V_{\text{eff}} = V_0/\sqrt{2}$.</li>
    <li><strong>Trasformatore ideale (solo CA):</strong> $V_2/V_1 = N_2/N_1 = I_1/I_2$ ($P_1 = P_2$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Una spira piana di area $S = 0{,}040\,\text{m}^2$ è immersa in un campo magnetico uniforme $B = 0{,}50\,\text{T}$. Calcola il flusso magnetico $\Phi_B$ quando le linee di $\vec{B}$ sono: (a) perpendicolari alla spira; (b) parallele al piano della spira; (c) inclinate di $60^\circ$ rispetto alla normale.</p>`,
      answer: String.raw`(a) $0{,}020\,\text{Wb}$; (b) $0\,\text{Wb}$; (c) $0{,}010\,\text{Wb}$.`,
      solution: String.raw`
<ol>
  <li>$\theta = 0^\circ \implies \Phi_B = 0{,}50 \cdot 0{,}040 \cdot 1 = 0{,}020\,\text{Wb}$.</li>
  <li>$\theta = 90^\circ \implies \Phi_B = 0\,\text{Wb}$.</li>
  <li>$\theta = 60^\circ \implies \Phi_B = 0{,}020 \cdot \cos 60^\circ = 0{,}020 \cdot 0{,}5 = 0{,}010\,\text{Wb}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un trasformatore ideale ha $N_1 = 200$ spire al primario e $N_2 = 1000$ spire al secondario. Se al primario si applica una tensione alternata $V_1 = 120\,\text{V}$, quale tensione $V_2$ si ottiene al secondario?</p>`,
      answer: String.raw`$V_2 = 600\,\text{V}$.`,
      solution: String.raw`
$$V_2 = V_1\,\frac{N_2}{N_1} = 120 \cdot \frac{1000}{200} = 120 \cdot 5 = 600\,\text{V}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una sbarretta metallica lunga $L = 0{,}50\,\text{m}$ scivola a velocità costante $v = 4{,}0\,\text{m/s}$ perpendicolarmente a un campo magnetico uniforme $B = 0{,}30\,\text{T}$, chiudendo un circuito di resistenza $R = 1{,}2\,\Omega$. Calcola la f.e.m. indotta, la corrente indotta e la potenza dissipata per effetto Joule.</p>`,
      answer: String.raw`$|\mathcal{E}| = 0{,}60\,\text{V}$; $I = 0{,}50\,\text{A}$; $P = 0{,}30\,\text{W}$.`,
      solution: String.raw`
<ol>
  <li>$|\mathcal{E}| = BLv = 0{,}30 \cdot 0{,}50 \cdot 4{,}0 = 0{,}60\,\text{V}$.</li>
  <li>$I = \dfrac{0{,}60}{1{,}2} = 0{,}50\,\text{A}$.</li>
  <li>$P = \mathcal{E}\,I = 0{,}60 \cdot 0{,}50 = 0{,}30\,\text{W}$. (Equivale esattamente alla potenza meccanica $F_{\text{mag}}\cdot v = (BIL)v$ che la mano deve fornire per mantenere costante la velocità!)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In Italia la tensione domestica ha valore efficace $V_{\text{eff}} = 230\,\text{V}$ e frequenza $f = 50\,\text{Hz}$. Calcola il valore di picco (massimo) $V_0$ e la pulsazione $\omega$ della tensione sinusoidale.</p>`,
      answer: String.raw`$V_0 \approx 325\,\text{V}$; $\omega = 100\pi\,\text{rad/s} \approx 314\,\text{rad/s}$.`,
      solution: String.raw`
<ol>
  <li>$V_0 = V_{\text{eff}}\sqrt{2} \approx 230 \cdot 1{,}414 \approx 325\,\text{V}$.</li>
  <li>$\omega = 2\pi f = 2\pi \cdot 50 = 100\pi\,\text{rad/s} \approx 314\,\text{rad/s}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Il primario di un trasformatore ideale ($N_1 = 500$ spire, $N_2 = 2500$ spire) viene collegato a una batteria in <strong>corrente continua</strong> da $12\,\text{V}$. Quanto vale la tensione stazionaria $V_2$ misurata ai capi del secondario?</p>`,
      options: [
        { label: "A", text: String.raw`$0\,\text{V}$` },
        { label: "B", text: String.raw`$2{,}4\,\text{V}$` },
        { label: "C", text: String.raw`$12\,\text{V}$` },
        { label: "D", text: String.raw`$60\,\text{V}$` },
        { label: "E", text: String.raw`$300\,\text{V}$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>In corrente continua stazionaria il campo e il flusso magnetico nel nucleo non variano nel tempo ($\Delta\Phi_B/\Delta t = 0$). Per la legge di Faraday-Neumann la f.e.m. indotta sul secondario è quindi esattamente <strong>$0\,\text{V}$</strong> (opzione <strong>A</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>D ($60\,\text{V}$):</strong> trappola classica — applica $V_2 = V_1(N_2/N_1)$ ignorando che si tratta di <em>corrente continua</em>!</li>
    <li><strong>B ($2{,}4\,\text{V}$):</strong> inverte il rapporto spire e ignora che è CC.</li>
    <li><strong>C e E:</strong> incompatibili con l'induzione elettromagnetica stazionaria.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Si avvicina rapidamente il polo <strong>Nord</strong> di un magnete a barra lungo l'asse di una spira conduttrice chiusa ferma. Per la legge di Lenz, che comportamento assume la faccia della spira rivolta verso il magnete?</p>`,
      options: [
        { label: "A", text: String.raw`Si comporta come un polo Sud attirando il magnete` },
        { label: "B", text: String.raw`Si comporta come un polo Nord respingendo il magnete` },
        { label: "C", text: String.raw`Non nasce alcuna corrente finché il magnete non tocca la spira` },
        { label: "D", text: String.raw`La corrente indotta aumenta il flusso del magnete` },
        { label: "E", text: String.raw`La spira si carica elettrostaticamente senza far scorrere corrente` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Avvicinando il polo Nord, il flusso magnetico attraverso la spira aumenta. Per opporsi all'avvicinamento del Nord (e conservare l'energia), la spira genera una corrente indotta tale da trasformare la faccia rivolta al magnete in un <strong>polo Nord</strong> che <strong>respinge</strong> il magnete (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> creerebbe un polo Sud che accelera gratis il magnete violando la conservazione dell'energia (avverrebbe solo <em>allontanando</em> il Nord!).</li>
    <li><strong>C:</strong> basta il moto relativo, non serve contatto fisico.</li>
    <li><strong>D:</strong> esatto contrario della legge di Lenz.</li>
    <li><strong>E:</strong> in un circuito chiuso nasce una corrente elettrica continua per tutta la durata del moto.</li>
  </ul>
</div>
`
    }
  ]
};
