window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-01"] = {
  id: "m2-01",
  sections: {
    intro: String.raw`
<p>Dopo aver imparato a descrivere il moto in cinematica, entriamo nel cuore della <strong>dinamica</strong>: lo studio delle <strong>forze</strong> che causano le variazioni di moto o le deformazioni dei corpi. Prima di formulare le leggi di Newton (lezione 2.2), occorre conoscere in modo preciso i protagonisti fisici che compaiono negli esercizi: la <strong>forza peso</strong> (e la distinzione netta rispetto alla <em>massa</em>), la <strong>forza elastica</strong> di Hooke, la <strong>reazione vincolare</strong>, la <strong>tensione</strong> e le <strong>forze di attrito</strong> statico e dinamico.</p>
<p>Un classico assoluto del TOLC-I è inoltre la scomposizione delle forze su un <strong>piano inclinato</strong>: comprenderla a fondo permette di risolvere in pochi secondi decine di quesiti su equilibrio, accelerazione ed energia.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire la <strong>forza</strong> come grandezza vettoriale misurata in <strong>newton</strong> ($\text{N}$) e distinguere con rigore <strong>massa</strong> ($\text{kg}$) e <strong>peso</strong> ($\text{N}$).</li>
  <li>Applicare la <strong>legge di Hooke</strong> ($\vec{F}_e = -k\Delta\vec{x}$) per molle singole e cenni a molle in serie/parallelo.</li>
  <li>Distinguere tra <strong>attrito statico</strong> ($f_s \le \mu_s N$) e <strong>attrito dinamico</strong> ($f_d = \mu_d N$), individuando la condizione di equilibrio e distacco.</li>
  <li>Scomporre correttamente la forza peso lungo le direzioni parallela e perpendicolare di un <strong>piano inclinato</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.1 e 1.2: analisi dimensionale del newton ($1\,\text{N} = 1\,\text{kg}\cdot\text{m/s}^2$), scomposizione vettoriale mediante seno e coseno, somma vettoriale per componenti.</p>
`,
    theory: String.raw`
<h3>1. Che cos'è una forza e unità di misura</h3>
<p>Una <strong>forza</strong> è un'interazione fisica tra due corpi capace di produrre una <em>deformazione</em> (effetto statico, misurabile con un dinamometro) oppure una <em>variazione dello stato di moto</em> (effetto dinamico, cioè un'accelerazione). Poiché l'effetto dipende dall'intensità, dalla direzione e dal verso (e nei corpi estesi anche dal punto di applicazione), la forza è una <strong>grandezza vettoriale</strong>. Nel SI si misura in <strong>newton</strong> ($\text{N}$): $1\,\text{N} = 1\,\text{kg}\cdot\text{m/s}^2$.</p>
<p>Si distinguono <strong>forze di contatto</strong> (reazione vincolare, attrito, tensione di una fune, forza elastica) e <strong>forze a distanza</strong> (forza peso/gravitazionale, forza elettrica, forza magnetica). Un corpo si trova in <strong>equilibrio statico</strong> (o di traslazione) quando la somma vettoriale di tutte le forze esterne agenti su di esso è nulla: $\vec{F}_{\text{ris}} = \sum \vec{F}_i = \vec{0}$.</p>

<h3>2. Massa e forza peso</h3>
<p>Nel linguaggio quotidiano si dice «peso $70\,\text{kg}$», ma in fisica si tratta di un errore concettuale grave:</p>
<ul>
  <li>La <strong>massa $m$</strong> è una grandezza <em>scalare</em>, proprietà intrinseca del corpo (esprime la sua inerzia, cioè la resistenza ad accelerare). Si misura in $\text{kg}$ con la bilancia a bracci uguali ed è <strong>identica ovunque nell'universo</strong> (sulla Terra, sulla Luna o nello spazio).</li>
  <li>La <strong>forza peso $\vec{P} = m\vec{g}$</strong> è la forza <em>vettoriale</em> di attrazione gravitazionale esercitata dal pianeta sul corpo. Si misura in $\text{N}$ con il dinamometro, è diretta verticalmente verso il centro del pianeta e <strong>dipende dal luogo</strong> perché varia $g$ (sulla Luna $g_L \approx g_T/6 \approx 1{,}62\,\text{m/s}^2$).</li>
</ul>

<h3>3. Forza elastica (legge di Hooke) e tensione</h3>
<p>Una molla ideale di lunghezza a riposo $l_0$, allungata o compressa di una quantità $\Delta x = l - l_0$, esercita una <strong>forza di richiamo elastica</strong> proporzionale alla deformazione e di verso sempre opposto ad essa: $\vec{F}_e = -k\,\Delta\vec{x}$. La costante elastica $k$ (in $\text{N/m}$) misura la rigidità della molla. Per una fune ideale (inestensibile e di massa trascurabile), la forza trasmessa lungo il filo si chiama <strong>tensione $\vec{T}$</strong>: tira sempre lungo la fune verso il suo interno (una fune non può spingere) e ha modulo costante se passa su una carrucola priva di attrito e massa.</p>

<h3>4. Reazione vincolare e forze di attrito</h3>
<p>Un corpo appoggiato su una superficie subisce da essa una forza di contatto scomponibile in due componenti:</p>
<ul>
  <li>La <strong>reazione normale $\vec{N}$</strong>, perpendicolare alla superficie d'appoggio (impedisce la compenetrazione). Attenzione: $\vec{N}$ <em>non</em> è sempre uguale a $mg$! Su un piano inclinato di angolo $\theta$ vale $N = mg\cos\theta$; se si preme il corpo verso il basso o lo si solleva parzialmente, $N$ varia di conseguenza.</li>
  <li>La <strong>forza di attrito</strong>, parallela alla superficie, che si oppone al moto relativo (o al tentativo di moto) tra le superfici:
    <ul>
      <li><strong>Attrito statico ($\vec{f}_s$):</strong> agisce quando il corpo è <em>fermo</em> e si adatta automaticamente alla forza applicata per mantenere l'equilibrio, fino a un valore massimo $f_{s,\max} = \mu_s N$. Se la forza spingente supera $f_{s,\max}$, il corpo inizia a muoversi.</li>
      <li><strong>Attrito dinamico ($\vec{f}_d$):</strong> agisce quando il corpo <em>striscia</em>, ha verso opposto alla velocità relativa e modulo pressoché costante $f_d = \mu_d N$. Tipicamente $\mu_d < \mu_s$: serve più forza per mettere in moto un mobile pesante che per mantenerlo in moto.</li>
    </ul>
  </li>
</ul>
<p>I coefficienti di attrito $\mu_s$ e $\mu_d$ sono <strong>adimensionali</strong> e dipendono dalla natura e rugosità delle superfici a contatto, ma (in prima approssimazione) <em>non</em> dipendono dall'area geometrica di appoggio.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Forza peso ($\vec{P}$)</div>
  <p>La <strong>forza peso</strong> agenti su un corpo di massa $m$ in prossimità di un pianeta con accelerazione di gravità $\vec{g}$ è il vettore $\vec{P} = m\vec{g}$, diretto verso il basso (centro del pianeta) e misurato in newton ($\text{N}$). Sulla Terra $g \approx 9{,}81\,\text{m/s}^2$ (spesso $10\,\text{m/s}^2$ nei test).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Forza elastica (Legge di Hooke)</div>
  <p>Una molla ideale deformata di $\Delta\vec{x}$ rispetto alla posizione di equilibrio esercita una forza di richiamo $\vec{F}_e = -k\,\Delta\vec{x}$, dove $k > 0$ ($\text{N/m}$) è la <strong>costante elastica</strong> della molla e il segno meno indica che la forza si oppone alla deformazione.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Attrito statico e dinamico</div>
  <p>L'<strong>attrito statico</strong> è una forza reattiva tra superfici ferme l'una rispetto all'altra di modulo variabile nell'intervallo $0 \le f_s \le \mu_s N$. L'<strong>attrito dinamico</strong> è una forza resistente tra superfici in scorrimento reciproco di modulo costante $f_d = \mu_d N$. I coefficienti $\mu_s, \mu_d$ sono numeri puri (adimensionali) con, di regola, $0 \le \mu_d < \mu_s$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Equilibrio statico di un punto materiale</div>
  <p>Un punto materiale si trova in <strong>equilibrio traslazionale</strong> quando la risultante vettoriale di tutte le forze agenti su di esso è nulla: $\vec{F}_{\text{ris}} = \sum_{i} \vec{F}_i = \vec{0}$ (ossia $F_{\text{ris},x} = 0$, $F_{\text{ris},y} = 0$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Principali forze della meccanica</div>
  <ul>
    <li><strong>Forza peso:</strong> $P = m\,g$ (diretta verticalmente verso il basso).</li>
    <li><strong>Legge di Hooke:</strong> $F_e = k\,|\Delta x|$ (verso opposto a $\Delta\vec{x}$). Molle in parallelo: $k_{\text{eq}} = k_1 + k_2$; molle in serie: $\dfrac{1}{k_{\text{eq}}} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$.</li>
    <li><strong>Attrito statico massimo:</strong> $f_{s,\max} = \mu_s N$ (all'equilibrio $f_s = F_{\parallel,\text{applicata}} \le \mu_s N$).</li>
    <li><strong>Attrito dinamico:</strong> $f_d = \mu_d N$ (verso opposto al moto).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Piano inclinato liscio e scabro (angolo $\theta$ rispetto all'orizzontale)</div>
  <p>Scegliendo l'asse $x$ parallelo al piano verso il basso e l'asse $y$ perpendicolare al piano verso l'alto:</p>
  <ul>
    <li><strong>Componente parallela del peso (fa scendere):</strong> $P_\parallel = m\,g\sin\theta = P\,\dfrac{h}{L}$.</li>
    <li><strong>Componente perpendicolare del peso (schiaccia sul piano):</strong> $P_\perp = m\,g\cos\theta$.</li>
    <li><strong>Reazione normale (senza altre forze normali):</strong> $N = P_\perp = m\,g\cos\theta$.</li>
    <li><strong>Equilibrio senza attrito (forza equilibrante parallela al piano):</strong> $F_{\text{eq}} = m\,g\sin\theta = P\,\dfrac{h}{L}$.</li>
    <li><strong>Angolo critico di distacco (attrito statico):</strong> $\tan\theta_c = \mu_s$ (<em>indipendente dalla massa!</em>).</li>
  </ul>
  <p><strong>Ambito di validità:</strong> la legge di Hooke vale entro il limite elastico della molla; le leggi di Coulomb-Amontons dell'attrito sono modelli empirici validi per superfici asciutte, piane e velocità moderate.</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Angolo limite di equilibrio su un piano inclinato scabro</div>
  <p>Un blocco di massa $m$ poggia su un piano inclinato di angolo $\theta$ con coefficiente di attrito statico $\mu_s$. Lungo la normale (asse $y$) non c'è moto, quindi:</p>
  $$N - mg\cos\theta = 0 \implies N = mg\cos\theta.$$
  <p>Lungo il piano (asse $x$), il blocco resta fermo finché la forza di attrito statico equilibra la componente parallela del peso: $f_s = mg\sin\theta$. Imponendo la condizione limite $f_s \le \mu_s N$:</p>
  $$mg\sin\theta \le \mu_s (mg\cos\theta).$$
  <p>Poiché $mg > 0$ e $\cos\theta > 0$ (per $0^\circ \le \theta < 90^\circ$), possiamo dividere entrambi i membri per $mg\cos\theta$:</p>
  $$\frac{\sin\theta}{\cos\theta} \le \mu_s \implies \tan\theta \le \mu_s.$$
  <p>L'angolo critico al quale il blocco comincia a scivolare è quindi $\tan\theta_c = \mu_s$, <strong>totalmente indipendente dalla massa</strong> del corpo e dall'accelerazione di gravità $g$! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Costante elastica equivalente di due molle in serie</div>
  <p>Due molle di costanti $k_1$ e $k_2$ collegate in serie sostengono insieme una forza di modulo $F$. Per l'equilibrio, entrambe le molle trasmettono la <em>stessa</em> forza $F$, subendo allungamenti $\Delta x_1 = F/k_1$ e $\Delta x_2 = F/k_2$. L'allungamento totale è la somma dei singoli allungamenti:</p>
  $$\Delta x_{\text{tot}} = \Delta x_1 + \Delta x_2 = \frac{F}{k_1} + \frac{F}{k_2} = F\left(\frac{1}{k_1} + \frac{1}{k_2}\right).$$
  <p>Definendo la costante equivalente tramite $\Delta x_{\text{tot}} = F/k_{\text{eq}}$ si ottiene $\frac{1}{k_{\text{eq}}} = \frac{1}{k_1} + \frac{1}{k_2}$ (analogo ai condensatori in serie e resistori in parallelo!). In parallelo invece le molle subiscono lo stesso allungamento $\Delta x$ e si sommano le forze, per cui $k_{\text{eq}} = k_1 + k_2$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Massa, peso sulla Terra/Luna e legge di Hooke</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un oggetto ha massa $m = 6{,}0\,\text{kg}$. (a) Calcola il suo peso sulla Terra ($g_T = 10\,\text{m/s}^2$) e sulla Luna ($g_L = g_T/6$). (b) Appeso verticalmente a una molla sulla Terra, la molla si allunga di $15\,\text{cm}$ all'equilibrio: qual è la costante elastica $k$ della molla?</p>
    <ol class="step-list">
      <li><strong>(a) Peso:</strong> la massa resta $6{,}0\,\text{kg}$ ovunque.
      $$P_T = m\,g_T = 6{,}0 \cdot 10 = 60\,\text{N}, \qquad P_L = m\,g_L = 6{,}0 \cdot \frac{10}{6} = 10\,\text{N}.$$</li>
      <li><strong>(b) Costante elastica:</strong> convertiamo l'allungamento in metri: $\Delta x = 15\,\text{cm} = 0{,}15\,\text{m}$. All'equilibrio $F_e = P_T$, quindi:
      $$k = \frac{P_T}{\Delta x} = \frac{60\,\text{N}}{0{,}15\,\text{m}} = 400\,\text{N/m}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Equilibrio con attrito statico</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una cassa di massa $m = 20\,\text{kg}$ è ferma su un pavimento orizzontale con coefficienti di attrito $\mu_s = 0{,}50$ e $\mu_d = 0{,}30$ ($g = 10\,\text{m/s}^2$). Qual è il modulo della forza di attrito esercitata dal pavimento se spingi la cassa orizzontalmente con: (a) $F_1 = 60\,\text{N}$; (b) $F_2 = 120\,\text{N}$?</p>
    <ol class="step-list">
      <li>La reazione normale eguaglia il peso (nessuna altra forza verticale): $N = mg = 20 \cdot 10 = 200\,\text{N}$.</li>
      <li>L'attrito statico massimo è:
      $$f_{s,\max} = \mu_s N = 0{,}50 \cdot 200 = 100\,\text{N}.$$</li>
      <li><strong>(a) Con $F_1 = 60\,\text{N}$:</strong> poiché $60\,\text{N} \le 100\,\text{N}$, la cassa resta <strong>ferma</strong>. Per l'equilibrio, l'attrito statico vale esattamente quanto la forza spingente: $f_s = 60\,\text{N}$ (e <em>non</em> $100\,\text{N}$!).</li>
      <li><strong>(b) Con $F_2 = 120\,\text{N}$:</strong> poiché $120\,\text{N} > 100\,\text{N}$, si vince l'attrito statico e la cassa inizia a scorrere. L'attrito diventa <strong>dinamico</strong>:
      $$f_d = \mu_d N = 0{,}30 \cdot 200 = 60\,\text{N}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Piano inclinato in equilibrio con forza equilibrante</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un carrello di massa $m = 10\,\text{kg}$ è fermo su un piano inclinato liscio (senza attrito) lungo $L = 5{,}0\,\text{m}$ e alto $h = 3{,}0\,\text{m}$ ($g = 10\,\text{m/s}^2$), trattenuto da una fune parallela al piano. Calcola la tensione $T$ della fune e la reazione normale $N$ del piano.</p>
    <ol class="step-list">
      <li>Dal triangolo rettangolo del piano inclinato (terna $3$-$4$-$5$), la base vale $b = \sqrt{5^2 - 3^2} = 4{,}0\,\text{m}$. Quindi senza usare calcolatrici né angoli:
      $$\sin\theta = \frac{h}{L} = \frac{3}{5} = 0{,}60, \qquad \cos\theta = \frac{b}{L} = \frac{4}{5} = 0{,}80.$$</li>
      <li>Il peso vale $P = mg = 10 \cdot 10 = 100\,\text{N}$.</li>
      <li>Scomponiamo il peso lungo e perpendicolarmente al piano:
      $$P_\parallel = P\sin\theta = 100 \cdot 0{,}60 = 60\,\text{N}, \qquad P_\perp = P\cos\theta = 100 \cdot 0{,}80 = 80\,\text{N}.$$</li>
      <li>All'equilibrio: la tensione equilibra $P_\parallel$, quindi $T = 60\,\text{N}$; la reazione normale equilibra $P_\perp$, quindi $N = 80\,\text{N}$. (Verifica: $\sqrt{60^2 + 80^2} = 100\,\text{N} = P$.)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 265" width="720" height="265" role="img" aria-label="Scomposizione della forza peso e delle altre forze su un piano inclinato di angolo theta">
    <defs>
      <marker id="m201-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
      <marker id="m201-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
      <marker id="m201-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#39c5cf"></path>
      </marker>
      <marker id="m201-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950"></path>
      </marker>
      <marker id="m201-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#e3b341"></path>
      </marker>
    </defs>

    <!-- Inclined plane triangle (angle approx 30 deg) -->
    <polygon points="90,220 430,220 430,45" fill="rgba(201, 209, 217, 0.06)" stroke="#9aa4b2" stroke-width="2"></polygon>
    <!-- angle theta -->
    <path d="M 145 220 A 55 55 0 0 0 138 195" fill="none" stroke="#e3b341" stroke-width="1.8"></path>
    <text x="155" y="211" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341">θ</text>
    <text x="442" y="138" font-family="ui-monospace, monospace" font-size="12" fill="#9aa4b2">h</text>
    <text x="242" y="114" font-family="ui-monospace, monospace" font-size="12" fill="#9aa4b2">L</text>

    <!-- Block on plane centered near (285, 120) rotated by -27.2 deg -->
    <g transform="translate(285,120) rotate(-27.2)">
      <rect x="-26" y="-36" width="52" height="36" rx="3" fill="#1c2128" stroke="#e6edf3" stroke-width="2"></rect>
      <circle cx="0" cy="-18" r="3.5" fill="#e6edf3"></circle>
      <!-- Normal force N (perpendicular up) -->
      <line x1="0" y1="-18" x2="0" y2="-92" stroke="#3fb950" stroke-width="2.6" marker-end="url(#m201-green)"></line>
      <text x="10" y="-82" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#3fb950">N</text>
      <!-- Friction / Tension f_s (up the plane) -->
      <line x1="0" y1="-18" x2="72" y2="-18" stroke="#e3b341" stroke-width="2.6" marker-end="url(#m201-amber)"></line>
      <text x="58" y="-28" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e3b341">f_s / T</text>
      <!-- P parallel (down the plane) -->
      <line x1="0" y1="-18" x2="-60" y2="-18" stroke="#58a6ff" stroke-width="2.4" marker-end="url(#m201-blue)"></line>
      <text x="-74" y="-26" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff">P∥</text>
      <!-- P perp (perpendicular into plane) -->
      <line x1="0" y1="-18" x2="0" y2="56" stroke="#39c5cf" stroke-width="2.4" marker-end="url(#m201-cyan)"></line>
      <text x="10" y="56" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#39c5cf">P⊥</text>
    </g>

    <!-- Actual Weight vector P vertical down from COM approx (277, 104) -->
    <line x1="277" y1="104" x2="277" y2="210" stroke="#f78166" stroke-width="3" marker-end="url(#m201-red)"></line>
    <text x="266" y="196" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="end">P = mg</text>
    <!-- theta inside decomposition -->
    <path d="M 277 142 A 38 38 0 0 0 294 138" fill="none" stroke="#e3b341" stroke-width="1.5"></path>
    <text x="289" y="156" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341">θ</text>

    <!-- Legend box -->
    <rect x="480" y="42" width="222" height="178" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="591" y="68" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Scomposizione di P</text>
    <line x1="496" y1="80" x2="686" y2="80" stroke="#30363d" stroke-width="1"></line>
    <text x="496" y="106" font-family="ui-monospace, monospace" font-size="11.5" fill="#58a6ff">P∥ = mg·sin θ = P·h/L</text>
    <text x="496" y="130" font-family="ui-monospace, monospace" font-size="11.5" fill="#39c5cf">P⊥ = mg·cos θ</text>
    <text x="496" y="154" font-family="ui-monospace, monospace" font-size="11.5" fill="#3fb950">N  = P⊥ = mg·cos θ</text>
    <line x1="496" y1="168" x2="686" y2="168" stroke="#30363d" stroke-width="1"></line>
    <text x="496" y="192" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341">Distacco: tan θ_c = μ_s</text>
    <text x="496" y="208" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">(P∥, P⊥ sostituiscono P)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Scomposizione del peso $\vec{P}$ su un piano inclinato. L'angolo tra $\vec{P}$ e la normale $\vec{P}_\perp$ è esattamente uguale all'angolo $\theta$ del piano inclinato.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 215" width="720" height="215" role="img" aria-label="Grafico della forza di attrito in funzione della forza applicata, con regime statico e dinamico">
    <defs>
      <marker id="m201-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>
    <!-- shaded regimes -->
    <rect x="85" y="34" width="235" height="142" fill="rgba(88, 166, 255, 0.08)"></rect>
    <rect x="320" y="34" width="300" height="142" fill="rgba(247, 129, 102, 0.08)"></rect>
    <!-- axes -->
    <line x1="85" y1="176" x2="640" y2="176" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m201-ax)"></line>
    <line x1="85" y1="186" x2="85" y2="28" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m201-ax)"></line>
    <text x="646" y="180" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">F_app</text>
    <text x="64" y="34" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">f</text>
    <!-- vertical split -->
    <line x1="320" y1="34" x2="320" y2="176" stroke="#e3b341" stroke-width="1.4" stroke-dasharray="5,4"></line>
    <!-- static ramp (45 deg) -->
    <line x1="85" y1="176" x2="320" y2="56" stroke="#58a6ff" stroke-width="3"></line>
    <!-- drop to dynamic -->
    <line x1="320" y1="56" x2="320" y2="104" stroke="#f78166" stroke-width="2" stroke-dasharray="4,3"></line>
    <!-- dynamic flat -->
    <line x1="320" y1="104" x2="610" y2="104" stroke="#f78166" stroke-width="3"></line>
    <!-- labels -->
    <text x="77" y="60" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff" text-anchor="end">μ_s·N</text>
    <text x="77" y="108" font-family="ui-monospace, monospace" font-size="10.5" fill="#f78166" text-anchor="end">μ_d·N</text>
    <text x="320" y="194" font-family="ui-monospace, monospace" font-size="10.5" fill="#e3b341" text-anchor="middle">F = μ_s·N</text>
    <text x="200" y="52" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">QUIETE (attrito statico)</text>
    <text x="200" y="136" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">f_s = F_app</text>
    <text x="470" y="52" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">MOTO (attrito dinamico)</text>
    <text x="470" y="94" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">f_d = μ_d·N = cost</text>
    <text x="370" y="208" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Tipicamente μ_d &lt; μ_s: una volta superata la soglia di distacco, la forza d'attrito cala bruscamente</text>
  </svg>
  <div class="visual-caption">Figura 2 — Andamento del modulo della forza di attrito in funzione della forza orizzontale applicata $F_{\text{app}}$. Finchè il corpo è fermo, $f_s$ si adegua a $F_{\text{app}}$; superato $\mu_s N$ il corpo parte e l'attrito diventa costante a $\mu_d N$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dire che «l'attrito statico vale sempre $\mu_s N$»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> se un armadio ha attrito statico massimo di $200\,\text{N}$ e lo si spinge con $50\,\text{N}$, concludere che l'attrito statico è $200\,\text{N}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se l'attrito fosse $200\,\text{N}$ contro una spinta di $50\,\text{N}$, l'armadio accelererebbe all'indietro da solo! $\mu_s N$ è solo il valore <em>massimo</em> sostenibile prima del distacco.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> finché il corpo è fermo ($F_{\text{app}} \le \mu_s N$), l'attrito statico vale esattamente $f_s = F_{\text{app}}$ (qui $50\,\text{N}$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere massa e forza peso</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un astronauta di $80\,\text{kg}$ sulla Luna ha massa $13{,}3\,\text{kg}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> sulla Luna cambia solo l'accelerazione di gravità ($g_L \approx g_T/6$), e quindi il <em>peso</em> ($P = mg$), non la quantità di materia/inerzia del corpo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la massa rimane $80\,\text{kg}$ ovunque; cambia il peso (da $\approx 785\,\text{N}$ sulla Terra a $\approx 130\,\text{N}$ sulla Luna).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Porre sempre $N = mg$ anche su piani inclinati o con spinte oblique</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare l'attrito su un piano inclinato come $\mu mg$ invece di $\mu mg\cos\theta$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il piano inclinato deve bilanciare solo la componente <em>perpendicolare</em> del peso, che è minore di $mg$ ($N = mg\cos\theta < mg$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> determina sempre $N$ scrivendo l'equilibrio lungo l'asse perpendicolare alla superficie d'appoggio.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Contare sia $\vec{P}$ sia le sue componenti $\vec{P}_\parallel, \vec{P}_\perp$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> nel bilancio delle forze su un piano inclinato sommare $P$ insieme a $P_\parallel$ e $P_\perp$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $P_\parallel$ e $P_\perp$ sono la <em>sostituzione equivalente</em> del vettore $\vec{P}$. Contarli tutti insieme raddoppia l'effetto della gravità.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> una volta scomposto $\vec{P}$, cancellalo mentalmente dal diagramma e lavora solo con $P_\parallel$ e $P_\perp$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Forza:</strong> vettore misurato in newton ($1\,\text{N} = 1\,\text{kg}\cdot\text{m/s}^2$). Equilibrio statico: $\sum \vec{F} = \vec{0}$.</li>
    <li><strong>Massa vs peso:</strong> massa $m$ ($\text{kg}$, invariante); peso $P = mg$ ($\text{N}$, varia con $g$).</li>
    <li><strong>Hooke:</strong> $\vec{F}_e = -k\Delta\vec{x}$ ($k$ in $\text{N/m}$). Molle in parallelo: $k_1 + k_2$; in serie: $(k_1^{-1} + k_2^{-1})^{-1}$.</li>
    <li><strong>Attrito:</strong> statico $0 \le f_s \le \mu_s N$ (adattivo); dinamico $f_d = \mu_d N$ (costante, di norma $\mu_d < \mu_s$).</li>
    <li><strong>Piano inclinato:</strong> $P_\parallel = mg\sin\theta = P\frac{h}{L}$, $P_\perp = N = mg\cos\theta$; angolo critico $\tan\theta_c = \mu_s$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Una molla di costante elastica $k = 250\,\text{N/m}$ ha lunghezza a riposo $l_0 = 20\,\text{cm}$. Che forza occorre applicare per portarla alla lunghezza di $32\,\text{cm}$?</p>`,
      answer: String.raw`$F = 30\,\text{N}$.`,
      solution: String.raw`
<p>Calcoliamo l'allungamento nel Sistema Internazionale:</p>
$$\Delta x = l - l_0 = 32\,\text{cm} - 20\,\text{cm} = 12\,\text{cm} = 0{,}12\,\text{m}.$$
<p>Applichiamo la legge di Hooke in modulo:</p>
$$F = k\,\Delta x = 250\,\frac{\text{N}}{\text{m}} \times 0{,}12\,\text{m} = 30\,\text{N}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un blocco di massa $m = 5{,}0\,\text{kg}$ appoggiato su un pavimento orizzontale inizia a muoversi quando viene tirato orizzontalmente con una forza di $18\,\text{N}$ ($g = 10\,\text{m/s}^2$). Determina il coefficiente di attrito statico $\mu_s$.</p>`,
      answer: String.raw`$\mu_s = 0{,}36$.`,
      solution: String.raw`
<p>La reazione normale è $N = mg = 5{,}0 \cdot 10 = 50\,\text{N}$. Il distacco avviene esattamente quando $F = f_{s,\max} = \mu_s N$:</p>
$$\mu_s = \frac{F}{N} = \frac{18\,\text{N}}{50\,\text{N}} = 0{,}36.$$
<p>(Si osservi che $\mu_s$ è adimensionale.)</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due molle identiche di costante elastica $k = 100\,\text{N/m}$ sostengono un peso di $20\,\text{N}$. Calcola l'allungamento totale del sistema quando le molle sono collegate: (a) in parallelo; (b) in serie.</p>`,
      answer: String.raw`(a) $0{,}10\,\text{m}$ ($10\,\text{cm}$); (b) $0{,}40\,\text{m}$ ($40\,\text{cm}$).`,
      solution: String.raw`
<ol>
  <li><strong>(a) In parallelo:</strong> $k_{\text{eq}} = k + k = 200\,\text{N/m}$. L'allungamento è:
  $$\Delta x_p = \frac{F}{k_{\text{eq}}} = \frac{20}{200} = 0{,}10\,\text{m} = 10\,\text{cm}.$$</li>
  <li><strong>(b) In serie:</strong> $\frac{1}{k_{\text{eq}}} = \frac{1}{100} + \frac{1}{100} = \frac{2}{100} \implies k_{\text{eq}} = 50\,\text{N/m}$. L'allungamento totale è:
  $$\Delta x_s = \frac{F}{k_{\text{eq}}} = \frac{20}{50} = 0{,}40\,\text{m} = 40\,\text{cm}.$$
  (In serie ciascuna molla sostiene $20\,\text{N}$ e si allunga di $20\,\text{cm}$, quindi il totale è $40\,\text{cm}$.)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una scatola di massa $m = 4{,}0\,\text{kg}$ poggia su un piano inclinato di $\theta = 30^\circ$ ($g = 10\,\text{m/s}^2$) con $\mu_s = 0{,}60$. Verifica se la scatola rimane ferma o scivola, e indica il modulo esatto della forza di attrito agente su di essa.</p>`,
      answer: String.raw`Rimane ferma; $f_s = 20\,\text{N}$.`,
      solution: String.raw`
<ol>
  <li>Calcoliamo le componenti del peso ($P = mg = 40\,\text{N}$):
  $$P_\parallel = 40\sin 30^\circ = 20\,\text{N}, \qquad P_\perp = N = 40\cos 30^\circ = 20\sqrt{3}\,\text{N} \approx 34{,}6\,\text{N}.$$</li>
  <li>Calcoliamo l'attrito statico massimo:
  $$f_{s,\max} = \mu_s N = 0{,}60 \times 20\sqrt{3} = 12\sqrt{3}\,\text{N} \approx 20{,}8\,\text{N}.$$</li>
  <li>Poiché $P_\parallel = 20\,\text{N} \le f_{s,\max} \approx 20{,}8\,\text{N}$ (oppure $\tan 30^\circ \approx 0{,}577 < 0{,}60 = \mu_s$), la scatola <strong>rimane ferma</strong>.</li>
  <li>Per l'equilibrio, l'attrito statico vale esattamente $f_s = P_\parallel = 20\,\text{N}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Su un piano inclinato scabro (coefficiente di attrito statico $\mu_s$), un blocco di legno di massa $m$ inizia a scivolare quando l'inclinazione raggiunge l'angolo critico $\theta_c = 30^\circ$. Se sostituiamo il blocco con un altro dello stesso legno ma di massa <strong>doppia</strong> ($2m$), a quale angolo inizierà a scivolare?</p>`,
      options: [
        { label: "A", text: String.raw`$15^\circ$` },
        { label: "B", text: String.raw`$30^\circ$` },
        { label: "C", text: String.raw`$45^\circ$` },
        { label: "D", text: String.raw`$60^\circ$` },
        { label: "E", text: String.raw`Dipende dal valore di $g$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Come dimostrato nella Sezione 5, la condizione limite di scivolamento su un piano inclinato è:</p>
$$mg\sin\theta_c = \mu_s mg\cos\theta_c \implies \tan\theta_c = \mu_s.$$
<p>Sia la massa $m$ sia l'accelerazione di gravità $g$ si semplificano esattamente tra i due membri! Poiché il materiale è lo stesso legno, $\mu_s$ non cambia e l'angolo critico resta $\theta_c = 30^\circ$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($15^\circ$):</strong> suppone erroneamente che un corpo più pesante scivoli più facilmente perché ha $P_\parallel$ maggiore (dimenticando che raddoppia anche $N$ e quindi l'attrito!).</li>
    <li><strong>C ($45^\circ$) e D ($60^\circ$):</strong> suppongono che massa doppia richieda un angolo maggiore o doppio.</li>
    <li><strong>E:</strong> anche $g$ si semplifica nell'equazione di equilibrio.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una cassa di $10\,\text{kg}$ è appoggiata su un pavimento orizzontale con $\mu_s = 0{,}4$ e $\mu_d = 0{,}25$ ($g = 10\,\text{m/s}^2$). Inizialmente è ferma e le viene applicata una forza orizzontale di $30\,\text{N}$. Quanto vale la forza di attrito esercitata dal pavimento?</p>`,
      options: [
        { label: "A", text: String.raw`$0\,\text{N}$` },
        { label: "B", text: String.raw`$25\,\text{N}$` },
        { label: "C", text: String.raw`$30\,\text{N}$` },
        { label: "D", text: String.raw`$40\,\text{N}$` },
        { label: "E", text: String.raw`$10\,\text{N}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Calcoliamo la normale $N = mg = 10 \cdot 10 = 100\,\text{N}$ e la soglia massima di attrito statico:</p>
$$f_{s,\max} = \mu_s N = 0{,}4 \cdot 100 = 40\,\text{N}.$$
<p>Poiché la forza applicata ($30\,\text{N}$) è inferiore a $f_{s,\max}$ ($40\,\text{N}$), la cassa resta <strong>ferma</strong>. L'attrito statico bilancia esattamente la forza esterna: $f_s = 30\,\text{N}$ (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> dimentica la presenza dell'attrito.</li>
    <li><strong>B ($25\,\text{N}$):</strong> applica la formula dell'attrito <em>dinamico</em> $\mu_d N$ anche se il corpo non è in moto!</li>
    <li><strong>D ($40\,\text{N}$):</strong> errore classico di prendere il valore <em>massimo</em> $\mu_s N$ anziché la forza necessaria all'equilibrio.</li>
    <li><strong>E ($10\,\text{N}$):</strong> calcola erroneamente $f_{s,\max} - F_{\text{app}} = 40 - 30$.</li>
  </ul>
</div>
`
    }
  ]
};
