window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m6-03"] = {
  id: "m6-03",
  sections: {
    intro: String.raw`
<p>Questa lezione conclusiva riunisce tutti i fili del corso di Fisica in una delle più grandi sintesi della storia della scienza: le <strong>equazioni di Maxwell</strong>. Esse dimostrano che la luce visibile, le onde radio, i raggi X e l'irraggiamento infrarosso sono tutti manifestazioni dello stesso fenomeno: le <strong>onde elettromagnetiche</strong>.</p>
<p>Nel TOLC-I sono ricorrenti i quesiti su: la relazione fondamentale <strong>$c = \lambda f$</strong>, la struttura <strong>trasversale</strong> ($\vec{E} \perp \vec{B} \perp \vec{v}$), l'ordine completo dello <strong>spettro elettromagnetico</strong> (dalle onde radio ai raggi gamma), la propagazione nei mezzi ($v = c/n$), la <strong>legge dell'inverso del quadrato</strong> per l'intensità, la <strong>polarizzazione</strong> e la formula di Planck per l'<strong>energia del fotone</strong> ($E = hf = hc/\lambda$).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Utilizzare con padronanza i parametri d'onda (<strong>$\lambda, f, T, v$</strong>) e la relazione <strong>$c = \lambda f$</strong> (nel vuoto) e <strong>$v = c/n = \lambda f$</strong> (nei mezzi).</li>
  <li>Descrivere la natura <strong>trasversale</strong> delle onde EM ($\vec{E} \perp \vec{B} \perp \vec{v}$, in fase, $E/B = c$) e la sintesi concettuale di Maxwell ($c = 1/\sqrt{\varepsilon_0\mu_0}$).</li>
  <li>Ordinare senza errori tutte le regioni dello <strong>spettro elettromagnetico</strong> per frequenza, lunghezza d'onda ed energia del fotone.</li>
  <li>Calcolare l'<strong>energia del fotone</strong> ($E = hf = hc/\lambda$), applicare la legge $I \propto 1/r^2$ e comprendere la <strong>polarizzazione</strong> (legge di Malus).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.5, 3.4, 4.2, 4.3, 5.2, 6.1 e 6.2: periodo e frequenza, irraggiamento, indice di rifrazione, spettro visibile, campo elettrico e magnetico, induzione elettromagnetica.</p>
`,
    theory: String.raw`
<h3>1. Sintesi di Maxwell e struttura delle onde elettromagnetiche</h3>
<p>James Clerk Maxwell (1865) unificò elettricità e magnetismo mostrando che non solo un campo magnetico variabile genera un campo elettrico (Faraday), ma anche un <strong>campo elettrico variabile genera un campo magnetico</strong> (<em>corrente di spostamento</em>). Le due perturbazioni si autosostengono propagandosi anche nel <strong>vuoto</strong> (a differenza delle onde sonore o sismiche, che sono onde meccaniche e richiedono un mezzo materiale!).</p>
<p>Le onde elettromagnetiche sono <strong>onde trasversali</strong>: in ogni punto e istante, il vettore $\vec{E}$, il vettore $\vec{B}$ e la direzione di propagazione $\vec{v}$ sono reciprocamente <strong>perpendicolari</strong> ($\vec{E} \perp \vec{B} \perp \vec{v}$). Nel vuoto $\vec{E}$ e $\vec{B}$ oscillano <em>in fase</em>, soddisfano $E = c\,B$ e viaggiano alla velocità della luce <strong>$c = \dfrac{1}{\sqrt{\varepsilon_0 \mu_0}} \approx 3{,}00 \times 10^8\,\text{m/s}$</strong>.</p>

<h3>2. Propagazione delle onde EM nei mezzi materiali</h3>
<p>In ogni mezzo omogeneo vale l'equazione fondamentale $v = \lambda\,f = \dfrac{\lambda}{T}$. Nel vuoto $c = \lambda_0 f$ (quindi lunghezza d'onda e frequenza sono <em>inversamente proporzionali</em>!). Quando l'onda EM entra in un mezzo trasparente di indice $n = \sqrt{\varepsilon_r \mu_r}$ (per mezzi non magnetici $n \approx \sqrt{\varepsilon_r}$), la velocità scende a $v = c/n$, la lunghezza d'onda si contrae a $\lambda = \lambda_0/n$ e la <strong>frequenza $f$ resta invariata</strong>.</p>
<p>Da una sorgente puntiforme isotropa che emette potenza media $P$ nello spazio tridimensionale, l'energia si distribuisce su sfere di area $4\pi r^2$, per cui l'<strong>intensità</strong> (potenza per unità di superficie, in $\text{W/m}^2$) decresce secondo la <strong>legge dell'inverso del quadrato</strong>: $I = \dfrac{P}{4\pi r^2} \propto \dfrac{1}{r^2}$. Inoltre, essendo trasversali, le onde EM possono essere <strong>polarizzate</strong> (la direzione di oscillazione di $\vec{E}$ definisce il piano di polarizzazione); le onde longitudinali come il suono <em>non</em> si polarizzano!</p>

<h3>3. Spettro elettromagnetico ed energia del fotone</h3>
<p>Tutte le radiazioni EM viaggiano nel vuoto alla stessa identica velocità $c$: differiscono unicamente per frequenza $f$ e lunghezza d'onda $\lambda$ (che coprono oltre $15$ ordini di grandezza!). In ordine di <strong>frequenza crescente</strong> (quindi <strong>lunghezza d'onda decrescente</strong>):</p>
<p style="text-align:center;"><strong>Onde radio $\to$ Microonde $\to$ Infrarosso (IR) $\to$ Visibile (Rosso $\to$ Violetto) $\to$ Ultravioletto (UV) $\to$ Raggi X $\to$ Raggi $\gamma$</strong></p>
<p>A livello quantistico (Planck–Einstein), un'onda EM di frequenza $f$ è composta da quanti di energia chiamati <strong>fotoni</strong>, ciascuno privo di massa a riposo ma dotato di energia <strong>$E = h\,f = \dfrac{h\,c}{\lambda}$</strong> (con $h \approx 6{,}63 \times 10^{-34}\,\text{J}\cdot\text{s}$ costante di Planck). Le radiazioni ad alta frequenza (UV, X, $\gamma$) sono molto energetiche e <em>ionizzanti</em> (capaci di danneggiare il DNA); quelle a bassa frequenza (radio, microonde, IR) sono non ionizzanti.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Onda elettromagnetica</div>
  <p>Un'<strong>onda elettromagnetica</strong> è la propagazione nello spazio (anche nel vuoto) di oscillazioni accoppiate di campo elettrico $\vec{E}$ e campo magnetico $\vec{B}$, ortogonali tra loro e alla direzione di propagazione $\vec{v}$ (onda trasversale).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Lunghezza d'onda ($\lambda$), frequenza ($f$) e intensità ($I$)</div>
  <p>La <strong>lunghezza d'onda</strong> $\lambda$ ($\text{m}$) è la distanza minima tra due punti in fase (es. due creste consecutive). La <strong>frequenza</strong> $f = 1/T$ ($\text{Hz}$) è il numero di oscillazioni al secondo. L'<strong>intensità</strong> $I = \dfrac{P}{A}$ ($\text{W/m}^2$) è la potenza media trasportata per unità di superficie perpendicolare alla propagazione.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Fotone ed energia di un quanto</div>
  <p>Un <strong>fotone</strong> è il quanto elementare di energia della radiazione elettromagnetica. Ha massa a riposo nulla, viaggia nel vuoto a velocità $c$ e trasporta energia $E = h\,f = \dfrac{hc}{\lambda}$ ($h \approx 6{,}63 \times 10^{-34}\,\text{J}\cdot\text{s}$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule fondamentali delle onde elettromagnetiche</div>
  <ul>
    <li><strong>Velocità della luce nel vuoto (Maxwell):</strong> $c = \dfrac{1}{\sqrt{\varepsilon_0 \mu_0}} \approx 3{,}00 \times 10^8\,\text{m/s}$.</li>
    <li><strong>Equazione delle onde:</strong> $c = \lambda_0\,f$ (vuoto); $\quad v = \dfrac{c}{n} = \lambda\,f$ (mezzo con $n \approx \sqrt{\varepsilon_r}$).</li>
    <li><strong>Rapporto tra i campi nel vuoto:</strong> $\dfrac{E}{B} = c \iff E = c\,B$ (anche $E_0 = c\,B_0$).</li>
    <li><strong>Legge dell'inverso del quadrato (sorgente isotropa):</strong> $I = \dfrac{P}{4\pi r^2} \propto \dfrac{1}{r^2}$.</li>
    <li><strong>Energia del fotone:</strong> $E = h\,f = \dfrac{h\,c}{\lambda}$, con $h \approx 6{,}63 \times 10^{-34}\,\text{J}\cdot\text{s}$.</li>
    <li><strong>Polarizzazione (legge di Malus):</strong> luce già polarizzata attraversa un filtro inclinato di $\theta \implies I = I_0\cos^2\theta$. (Luce <em>naturale non polarizzata</em> attraverso il primo polarizzatore ideale: $I_1 = I_0 / 2$.)</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Regione dello spettro</th>
        <th class="center">$\lambda$ tipica (nel vuoto)</th>
        <th class="center">Frequenza $f$</th>
        <th>Applicazione / Origine tipica</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Onde radio</strong></td><td class="center">$> 0{,}1\,\text{m}$</td><td class="center">$< 3\,\text{GHz}$</td><td>Radio, TV, antenne, risonanza magnetica</td></tr>
      <tr><td><strong>Microonde</strong></td><td class="center">$1\,\text{mm}$ – $10\,\text{cm}$</td><td class="center">$3$ – $300\,\text{GHz}$</td><td>Radar, Wi-Fi, forni a microonde</td></tr>
      <tr><td><strong>Infrarosso (IR)</strong></td><td class="center">$700\,\text{nm}$ – $1\,\text{mm}$</td><td class="center">$300\,\text{GHz}$ – $4{,}3\times 10^{14}\,\text{Hz}$</td><td>Calore radiante, termocamere, telecomandi</td></tr>
      <tr><td><strong>Luce visibile</strong></td><td class="center">$400$ – $700\,\text{nm}$</td><td class="center">$4{,}3$ – $7{,}5 \times 10^{14}\,\text{Hz}$</td><td>Visione umana (Rosso $\to$ Violetto)</td></tr>
      <tr><td><strong>Ultravioletto (UV)</strong></td><td class="center">$10$ – $400\,\text{nm}$</td><td class="center">$7{,}5\times 10^{14}$ – $3\times 10^{16}\,\text{Hz}$</td><td>Sole, lampade germicide, abbronzatura</td></tr>
      <tr><td><strong>Raggi X</strong></td><td class="center">$10\,\text{pm}$ – $10\,\text{nm}$</td><td class="center">$3\times 10^{16}$ – $3\times 10^{19}\,\text{Hz}$</td><td>Radiografie mediche, cristallografia</td></tr>
      <tr><td><strong>Raggi $\gamma$ (gamma)</strong></td><td class="center">$< 10\,\text{pm}$</td><td class="center">$> 3\times 10^{19}\,\text{Hz}$</td><td>Decadimenti nucleari, astrofisica, radioterapia</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Velocità della luce dalle costanti dell'elettromagnetismo</div>
  <p>Inseriamo nella previsione teorica di Maxwell i valori sperimentali $\varepsilon_0 \approx 8{,}854 \times 10^{-12}\,\text{C}^2/(\text{N}\cdot\text{m}^2)$ e $\mu_0 = 4\pi \times 10^{-7} \approx 1{,}257 \times 10^{-6}\,\text{T}\cdot\text{m/A}$:</p>
  $$c = \frac{1}{\sqrt{\varepsilon_0\,\mu_0}} = \frac{1}{\sqrt{(8{,}854 \times 10^{-12})(1{,}257 \times 10^{-6})}} = \frac{1}{\sqrt{1{,}113 \times 10^{-17}}} \approx 2{,}998 \times 10^8\,\text{m/s}.$$
  <p>Questa coincidenza numerica tra una costante puramente elettromagnetica e la velocità misurata della luce dimostrò definitivamente che la luce <em>è</em> un'onda elettromagnetica! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Legge dell'inverso del quadrato per l'intensità</div>
  <p>Una sorgente puntiforme isotropa emette una potenza costante $P$ in modo uniforme in tutte le direzioni. A distanza $r$, tutta questa potenza attraversa la superficie sferica di area $A = 4\pi r^2$. Quindi:</p>
  $$I(r) = \frac{P}{4\pi r^2} \implies \frac{I_2}{I_1} = \left(\frac{r_1}{r_2}\right)^2.$$
  <p>Raddoppiando la distanza dalla sorgente l'intensità diventa $1/4$; triplicandola diventa $1/9$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Lunghezza d'onda di una stazione radio FM</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una stazione radio trasmette su $f = 100\,\text{MHz}$. Qual è la lunghezza d'onda $\lambda$ del segnale nell'aria ($v \approx c = 3{,}00 \times 10^8\,\text{m/s}$)?</p>
    <ol class="step-list">
      <li>Convertiamo la frequenza in hertz: $f = 100\,\text{MHz} = 100 \times 10^6\,\text{Hz} = 1{,}00 \times 10^8\,\text{Hz}$.</li>
      <li>Applichiamo $\lambda = c / f$:
      $$\lambda = \frac{3{,}00 \times 10^8\,\text{m/s}}{1{,}00 \times 10^8\,\text{Hz}} = 3{,}00\,\text{m}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Energia di un fotone visibile e legge di Malus</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> (a) Calcola l'energia di un fotone di luce blu con $\lambda = 400\,\text{nm}$ in joule e in $\text{eV}$ ($h = 6{,}63 \times 10^{-34}\,\text{J}\cdot\text{s}$, $c = 3{,}00 \times 10^8\,\text{m/s}$). (b) Un fascio di luce <em>non polarizzata</em> di intensità $I_0 = 80\,\text{W/m}^2$ attraversa due polarizzatori ideali con assi inclinati di $60^\circ$ tra loro: qual è l'intensità finale $I_2$?</p>
    <ol class="step-list">
      <li><strong>(a) Energia del fotone:</strong>
      $$E = \frac{hc}{\lambda} = \frac{(6{,}63 \times 10^{-34})(3{,}00 \times 10^8)}{400 \times 10^{-9}} = \frac{1{,}989 \times 10^{-25}}{4{,}00 \times 10^{-7}} \approx 4{,}97 \times 10^{-19}\,\text{J}.$$
      In elettronvolt: $E = \dfrac{4{,}97 \times 10^{-19}}{1{,}60 \times 10^{-19}} \approx 3{,}11\,\text{eV}$.</li>
      <li><strong>(b) Doppio polarizzatore:</strong> il primo dimezza la luce naturale: $I_1 = I_0/2 = 40\,\text{W/m}^2$. Il secondo segue la legge di Malus ($\cos 60^\circ = 1/2$):
      $$I_2 = I_1 \cos^2 60^\circ = 40 \cdot \left(\frac{1}{2}\right)^2 = 40 \cdot \frac{1}{4} = 10\,\text{W/m}^2.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Relazione tra $E$ e $B$ e tempo di propagazione Terra-Sole</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un'onda EM nel vuoto l'ampiezza del campo elettrico è $E_0 = 600\,\text{V/m}$. Quanto vale l'ampiezza del campo magnetico $B_0$? Inoltre, se la distanza Terra-Sole è $1{,}5 \times 10^{11}\,\text{m}$, quanto tempo impiega la luce solare a raggiungerci?</p>
    <ol class="step-list">
      <li>Ampiezza del campo magnetico ($E_0 = c\,B_0$):
      $$B_0 = \frac{E_0}{c} = \frac{600}{3{,}00 \times 10^8} = 2{,}0 \times 10^{-6}\,\text{T} = 2{,}0\,\mu\text{T}.$$</li>
      <li>Tempo di viaggio della luce dal Sole alla Terra:
      $$t = \frac{d}{c} = \frac{1{,}5 \times 10^{11}}{3{,}0 \times 10^8} = 0{,}50 \times 10^3 = 500\,\text{s} \approx 8\,\text{min}\,20\,\text{s}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 215" width="740" height="215" role="img" aria-label="Spettro elettromagnetico ordinato dalle onde radio ai raggi gamma con lunghezza d'onda, frequenza ed energia">
    <defs>
      <marker id="m603-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
      <marker id="m603-l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
    </defs>

    <text x="370" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Spettro Elettromagnetico (nel vuoto: tutte viaggiano a c = 3 × 10⁸ m/s)</text>

    <!-- 7 spectrum bands -->
    <rect x="26" y="64" width="96" height="58" rx="4" fill="rgba(139, 148, 158, 0.22)" stroke="#9aa4b2"></rect>
    <text x="74" y="92" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">RADIO</text>
    <text x="74" y="109" font-family="ui-monospace, monospace" font-size="9.5" fill="#9aa4b2" text-anchor="middle">&gt; 10 cm</text>

    <rect x="124" y="64" width="96" height="58" rx="4" fill="rgba(227, 179, 65, 0.16)" stroke="#e3b341"></rect>
    <text x="172" y="92" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">MICROONDE</text>
    <text x="172" y="109" font-family="ui-monospace, monospace" font-size="9.5" fill="#9aa4b2" text-anchor="middle">1mm – 10cm</text>

    <rect x="222" y="64" width="96" height="58" rx="4" fill="rgba(247, 129, 102, 0.22)" stroke="#f78166"></rect>
    <text x="270" y="92" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">IR</text>
    <text x="270" y="109" font-family="ui-monospace, monospace" font-size="9.5" fill="#9aa4b2" text-anchor="middle">700nm – 1mm</text>

    <rect x="320" y="56" width="100" height="74" rx="4" fill="rgba(63, 185, 80, 0.24)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="370" y="88" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">VISIBILE</text>
    <text x="370" y="105" font-family="ui-monospace, monospace" font-size="9.5" fill="#e6edf3" text-anchor="middle">700 → 400 nm</text>
    <text x="370" y="121" font-family="system-ui, sans-serif" font-size="9" fill="#e3b341" text-anchor="middle">R · A · G · V · B · V</text>

    <rect x="422" y="64" width="96" height="58" rx="4" fill="rgba(210, 168, 255, 0.22)" stroke="#d2a8ff"></rect>
    <text x="470" y="92" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">UV</text>
    <text x="470" y="109" font-family="ui-monospace, monospace" font-size="9.5" fill="#9aa4b2" text-anchor="middle">10 – 400 nm</text>

    <rect x="520" y="64" width="96" height="58" rx="4" fill="rgba(57, 197, 207, 0.20)" stroke="#39c5cf"></rect>
    <text x="568" y="92" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#39c5cf" text-anchor="middle">RAGGI X</text>
    <text x="568" y="109" font-family="ui-monospace, monospace" font-size="9.5" fill="#9aa4b2" text-anchor="middle">10pm – 10nm</text>

    <rect x="618" y="64" width="96" height="58" rx="4" fill="rgba(88, 166, 255, 0.24)" stroke="#58a6ff"></rect>
    <text x="666" y="92" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">RAGGI γ</text>
    <text x="666" y="109" font-family="ui-monospace, monospace" font-size="9.5" fill="#9aa4b2" text-anchor="middle">&lt; 10 pm</text>

    <!-- Arrows below -->
    <line x1="36" y1="154" x2="700" y2="154" stroke="#f78166" stroke-width="2.2" marker-end="url(#m603-r)"></line>
    <text x="370" y="148" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">Frequenza f ed energia del fotone E = hf CRESCONO →  (ionizzanti da UV/X/γ)</text>

    <line x1="704" y1="184" x2="40" y2="184" stroke="#58a6ff" stroke-width="2.2" marker-end="url(#m603-l)"></line>
    <text x="370" y="202" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#58a6ff" text-anchor="middle">← Lunghezza d'onda λ = c / f CRESCE</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le sette bande dello spettro elettromagnetico. Frequenza ed energia dei fotoni crescono verso destra; la lunghezza d'onda cresce verso sinistra.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 185" width="720" height="185" role="img" aria-label="Rappresentazione prospettica di un'onda elettromagnetica trasversale con campi E e B perpendicolari tra loro e alla propagazione">
    <defs>
      <marker id="m603-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#c9d1d9"></path>
      </marker>
    </defs>
    <!-- Propagation axis x -->
    <line x1="70" y1="98" x2="650" y2="98" stroke="#c9d1d9" stroke-width="1.8" marker-end="url(#m603-ax)"></line>
    <text x="658" y="102" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3">v (c)</text>
    <!-- E vertical wave (red) -->
    <path d="M 90 98 C 125 18, 175 18, 210 98 C 245 178, 295 178, 330 98 C 365 18, 415 18, 450 98 C 485 178, 535 178, 570 98" fill="none" stroke="#f78166" stroke-width="2.8"></path>
    <!-- Vertical E arrows -->
    <line x1="150" y1="98" x2="150" y2="38" stroke="#f78166" stroke-width="1.6"></line>
    <line x1="270" y1="98" x2="270" y2="158" stroke="#f78166" stroke-width="1.6"></line>
    <line x1="390" y1="98" x2="390" y2="38" stroke="#f78166" stroke-width="1.6"></line>
    <line x1="510" y1="98" x2="510" y2="158" stroke="#f78166" stroke-width="1.6"></line>

    <!-- B oblique wave (cyan, in phase!) -->
    <path d="M 90 98 C 125 66, 175 66, 210 98 C 245 130, 295 130, 330 98 C 365 66, 415 66, 450 98 C 485 130, 535 130, 570 98" fill="none" stroke="#39c5cf" stroke-width="2.6" stroke-dasharray="5,3"></path>

    <!-- Wavelength lambda bracket -->
    <line x1="150" y1="22" x2="390" y2="22" stroke="#e3b341" stroke-width="1.6"></line>
    <line x1="150" y1="16" x2="150" y2="28" stroke="#e3b341" stroke-width="1.6"></line>
    <line x1="390" y1="16" x2="390" y2="28" stroke="#e3b341" stroke-width="1.6"></line>
    <text x="270" y="15" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">λ</text>

    <!-- Legend -->
    <text x="150" y="176" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">E (piano verticale)</text>
    <text x="360" y="176" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#39c5cf" text-anchor="middle">B (piano orizzontale, in fase)</text>
    <text x="565" y="176" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">E ⊥ B ⊥ v  ·  E = c·B</text>
  </svg>
  <div class="visual-caption">Figura 2 — Struttura di un'onda elettromagnetica piana linearmente polarizzata: $\vec{E}$ e $\vec{B}$ oscillano in fase su piani ortogonali tra loro e perpendicolari alla propagazione.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che i raggi gamma o i raggi X viaggino più veloci della luce visibile nel vuoto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Siccome i raggi $\gamma$ hanno energia e frequenza molto maggiori delle onde radio, nel vuoto viaggiano più velocemente».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nel vuoto <strong>tutte</strong> le onde EM (radio, microonde, IR, visibile, UV, X, $\gamma$) hanno esattamente la <em>stessa velocità</em> $c \approx 3{,}00 \times 10^8\,\text{m/s}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la differenza sta in frequenza $f$, lunghezza d'onda $\lambda$ ed energia del fotone $E = hf$, <strong>non</strong> nella velocità nel vuoto.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere le onde elettromagnetiche con le onde sonore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il suono è un'onda elettromagnetica a bassa frequenza».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il suono è un'onda <em>meccanica longitudinale</em> di pressione: ha bisogno di un mezzo materiale (non si propaga nel vuoto!), viaggia a circa $340\,\text{m/s}$ in aria e non può essere polarizzato.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> onde EM = <em>trasversali</em>, si propagano nel vuoto, polarizzabili, $c \approx 3\times 10^8\,\text{m/s}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare la relazione inversa tra $\lambda$ ed energia $E$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «I raggi infrarossi hanno fotoni più energetici della luce ultravioletta perché hanno $\lambda$ più grande».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> da $E = hc/\lambda$, maggiore è $\lambda$, <em>minore</em> è l'energia!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\lambda$ corta (UV, X, $\gamma$) $\implies f$ alta, $E$ alta (ionizzanti); $\lambda$ lunga (radio, IR) $\implies f$ bassa, $E$ bassa.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare il fattore $1/2$ del primo polarizzatore su luce naturale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> applicare subito $I = I_0\cos^2\theta$ a un fascio di luce solare <em>non polarizzata</em> che incontra un filtro.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la legge di Malus vale solo quando la luce in ingresso è già <em>linearmente polarizzata</em>! Per la luce naturale (media $\langle \cos^2\theta\rangle = 1/2$), il primo filtro trasmette sempre esattamente $I_0 / 2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> 1° filtro su luce naturale $\to I_1 = I_0/2$; filtri successivi $\to I_{k+1} = I_k \cos^2\theta$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Natura delle onde EM:</strong> trasversali ($\vec{E} \perp \vec{B} \perp \vec{v}$), in fase, $E = cB$, si propagano anche nel <em>vuoto</em>, polarizzabili.</li>
    <li><strong>Velocità e onda:</strong> $c = 1/\sqrt{\varepsilon_0\mu_0} \approx 3\times 10^8\,\text{m/s}$ nel vuoto per <em>tutte</em> le bande; $c = \lambda_0 f$; nei mezzi $v = c/n, \lambda = \lambda_0/n, f = \text{cost}$.</li>
    <li><strong>Spettro ($f$ ed $E$ crescenti, $\lambda$ decrescente):</strong> Radio $\to$ Microonde $\to$ IR $\to$ Visibile (R$\to$V) $\to$ UV $\to$ Raggi X $\to$ Raggi $\gamma$.</li>
    <li><strong>Fotone e intensità:</strong> $E = hf = hc/\lambda$; $I = P/(4\pi r^2) \propto 1/r^2$. Polarizzatori: $I_1 = I_0/2$ (luce naturale), poi Malus $I = I_1\cos^2\theta$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un forno a microonde emette radiazione elettromagnetica alla frequenza $f = 2{,}5\,\text{GHz}$. Calcola la lunghezza d'onda $\lambda$ nell'aria ($c = 3{,}00 \times 10^8\,\text{m/s}$).</p>`,
      answer: String.raw`$\lambda = 0{,}12\,\text{m} = 12\,\text{cm}$.`,
      solution: String.raw`
<p>$f = 2{,}5\,\text{GHz} = 2{,}5 \times 10^9\,\text{Hz}$. Quindi:</p>
$$\lambda = \frac{c}{f} = \frac{3{,}00 \times 10^8}{2{,}5 \times 10^9} = 0{,}12\,\text{m} = 12\,\text{cm}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>A distanza $r_1 = 2{,}0\,\text{m}$ da una lampadina puntiforme l'intensità luminosa misurata è $I_1 = 18\,\text{W/m}^2$. Quanto vale l'intensità $I_2$ a distanza $r_2 = 6{,}0\,\text{m}$?</p>`,
      answer: String.raw`$I_2 = 2{,}0\,\text{W/m}^2$.`,
      solution: String.raw`
<p>Per la legge dell'inverso del quadrato ($I \propto 1/r^2$):</p>
$$I_2 = I_1\left(\frac{r_1}{r_2}\right)^2 = 18 \cdot \left(\frac{2}{6}\right)^2 = 18 \cdot \frac{1}{9} = 2{,}0\,\text{W/m}^2.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un'onda elettromagnetica piana nel vuoto, il valore di picco del campo magnetico è $B_0 = 4{,}0 \times 10^{-8}\,\text{T}$. Calcola l'ampiezza del campo elettrico $E_0$. Quanto tempo impiega questo segnale per coprire la distanza di $900\,\text{km}$?</p>`,
      answer: String.raw`$E_0 = 12\,\text{V/m}$; $t = 3{,}0\,\text{ms}$ ($3{,}0 \times 10^{-3}\,\text{s}$).`,
      solution: String.raw`
<ol>
  <li>$E_0 = c\,B_0 = (3{,}00 \times 10^8)(4{,}0 \times 10^{-8}) = 12\,\text{V/m}$.</li>
  <li>$d = 900\,\text{km} = 9{,}0 \times 10^5\,\text{m} \implies t = \dfrac{d}{c} = \dfrac{9{,}0 \times 10^5}{3{,}0 \times 10^8} = 3{,}0 \times 10^{-3}\,\text{s} = 3{,}0\,\text{ms}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Confronta l'energia di un fotone di luce rossa ($\lambda_R = 700\,\text{nm}$) con quella di un fotone di luce violetta ($\lambda_V = 350\,\text{nm}$, vicino all'UV) e con quella di un raggio X ($\lambda_X = 0{,}35\,\text{nm}$).</p>`,
      answer: String.raw`$E_V = 2\,E_R$ e $E_X = 2000\,E_R$ ($1000\,E_V$).`,
      solution: String.raw`
<p>Poiché $E = hc/\lambda \propto 1/\lambda$:</p>
<ol>
  <li>$\dfrac{E_V}{E_R} = \dfrac{\lambda_R}{\lambda_V} = \dfrac{700}{350} = 2$.</li>
  <li>$\dfrac{E_X}{E_V} = \dfrac{\lambda_V}{\lambda_X} = \dfrac{350}{0{,}35} = 1000 \implies \dfrac{E_X}{E_R} = 2000$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti sequenze elenca le onde elettromagnetiche in ordine di <strong>lunghezza d'onda decrescente</strong> (cioè frequenza crescente)?</p>`,
      options: [
        { label: "A", text: String.raw`Raggi $\gamma$, raggi X, UV, visibile, IR, microonde, onde radio` },
        { label: "B", text: String.raw`Onde radio, microonde, IR, visibile, UV, raggi X, raggi $\gamma$` },
        { label: "C", text: String.raw`Onde radio, IR, microonde, visibile, raggi X, UV, raggi $\gamma$` },
        { label: "D", text: String.raw`Microonde, onde radio, IR, visibile, UV, raggi $\gamma$, raggi X` },
        { label: "E", text: String.raw`Onde radio, microonde, UV, visibile, IR, raggi X, raggi $\gamma$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>L'ordine esatto di frequenza crescente (e lunghezza d'onda decrescente) dello spettro elettromagnetico è: <strong>onde radio $\to$ microonde $\to$ infrarosso (IR) $\to$ visibile $\to$ ultravioletto (UV) $\to$ raggi X $\to$ raggi $\gamma$</strong> (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> è l'ordine inverso (frequenza decrescente / $\lambda$ crescente).</li>
    <li><strong>C:</strong> scambia IR con microonde e X con UV.</li>
    <li><strong>D:</strong> scambia microonde con radio e $\gamma$ con X.</li>
    <li><strong>E:</strong> scambia UV con IR.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti proprietà <strong>distingue nettamente</strong> le onde elettromagnetiche dalle onde sonore?</p>`,
      options: [
        { label: "A", text: String.raw`Solo le onde sonore obbediscono alla relazione $v = \lambda f$` },
        { label: "B", text: String.raw`Solo le onde elettromagnetiche trasportano energia` },
        { label: "C", text: String.raw`Le onde elettromagnetiche sono trasversali e si propagano anche nel vuoto; le onde sonore sono longitudinali e richiedono un mezzo materiale` },
        { label: "D", text: String.raw`Le onde sonore si propagano nel vuoto alla velocità $c$` },
        { label: "E", text: String.raw`Solo le onde sonore possono subire riflessione e rifrazione` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Le onde EM sono <strong>trasversali</strong> ($\vec{E}\perp\vec{B}\perp\vec{v}$, quindi polarizzabili) e possono viaggiare nel <strong>vuoto</strong>; le onde sonore sono onde meccaniche <strong>longitudinali</strong> che necessitano obbligatoriamente di un mezzo materiale elastico (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> la relazione $v = \lambda f$ vale per <em>tutte</em> le onde periodiche.</li>
    <li><strong>B:</strong> anche le onde sonore trasportano energia meccanica.</li>
    <li><strong>D:</strong> falso — nello spazio vuoto c'è silenzio assoluto!</li>
    <li><strong>E:</strong> anche le onde EM (es. luce) subiscono riflessione, rifrazione e diffrazione.</li>
  </ul>
</div>
`
    }
  ]
};
