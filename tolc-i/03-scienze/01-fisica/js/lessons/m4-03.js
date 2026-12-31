window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-03"] = {
  id: "m4-03",
  sections: {
    intro: String.raw`
<p>Nel 1666 Isaac Newton fece passare un sottile fascio di luce solare bianca attraverso un <strong>prisma triangolare di vetro</strong> e osservò su una parete il celebre ventaglio continuo dei colori dell'arcobaleno. Il prisma dimostrò che la luce bianca non è «pura», ma la sovrapposizione di molte frequenze diverse, ciascuna deviata con un angolo leggermente diverso.</p>
<p>Questa lezione completa lo studio della rifrazione analizzando la <strong>geometria del prisma ottico</strong>, l'<strong>angolo di deviazione $\delta$</strong>, la condizione di <strong>deviazione minima</strong>, il fenomeno della <strong>dispersione cromatica</strong> (che spiega sia lo spettro sia l'arcobaleno) e i <strong>prismi a riflessione totale</strong> usati nei binocoli e nei periscopi.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Descrivere la geometria di un prisma ottico (angolo di apertura $\alpha$, angoli $i, r, r', e$) e calcolare l'<strong>angolo di deviazione $\delta$</strong>.</li>
  <li>Determinare il comportamento nella <strong>deviazione minima</strong> e per prismi sottili ($\delta \approx (n - 1)\alpha$).</li>
  <li>Spiegare la <strong>dispersione cromatica</strong>: nei vetri comuni $n_{\text{violetto}} > n_{\text{rosso}}$, perciò il <strong>violetto devia più del rosso</strong>.</li>
  <li>Analizzare i <strong>prismi rettangoli isosceli a riflessione totale</strong> ($90^\circ$ e $180^\circ$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 4.2: indice di rifrazione, legge di Snell-Cartesio, angolo limite e riflessione totale interna.</p>
`,
    theory: String.raw`
<h3>1. Geometria del prisma e angolo di deviazione</h3>
<p>Un <strong>prisma ottico</strong> è un blocco trasparente (di solito vetro, con indice $n > 1$) delimitato da due facce piane non parallele formanti un angolo $\alpha$, detto <strong>angolo di apertura (o di rifrazione)</strong>. La linea d'incontro si chiama spigolo; la faccia opposta è la <em>base</em>.</p>
<p>Un raggio luminoso monocromatico che attraversa il prisma in aria subisce <strong>due rifrazioni</strong>: entrando nella prima faccia si avvicina alla normale ($\theta_1 \to r_1$), uscendo dalla seconda si allontana dalla normale ($r_2 \to \theta_2$). A differenza di una lastra a facce piane e parallele (che sposta lateralmente il raggio ma lo lascia <em>parallelo</em> alla direzione iniziale), il prisma devia permanentemente il raggio <strong>verso la base</strong> di un angolo totale $\delta = \theta_1 + \theta_2 - \alpha$, con la relazione geometrica interna $r_1 + r_2 = \alpha$.</p>

<h3>2. Deviazione minima e prismi sottili</h3>
<p>Variando l'angolo di incidenza $\theta_1$, la deviazione $\delta$ presenta un unico <strong>valore minimo $\delta_m$</strong> quando il cammino del raggio dentro il prisma è perfettamente <em>simmetrico</em> ($\theta_1 = \theta_2$ e $r_1 = r_2 = \alpha/2$, ossia il raggio interno è parallelo alla base del prisma isoscele). La misura sperimentale di $\delta_m$ permette di ricavare con altissima precisione l'indice di rifrazione $n$ del vetro.</p>
<p>Per un <strong>prisma sottile</strong> (angolo $\alpha$ piccolo, es. $< 10^\circ$) e piccoli angoli di incidenza, la deviazione diventa indipendente da $\theta_1$ e vale semplicemente $\delta \approx (n - 1)\alpha$.</p>

<h3>3. Dispersione cromatica e arcobaleno</h3>
<p>In realtà l'indice di rifrazione di ogni materiale trasparente non è esattamente costante: dipende leggermente dalla frequenza (o lunghezza d'onda) della luce — fenomeno detto <strong>dispersione cromatica</strong>. Nei mezzi trasparenti ordinari (dispersione normale), <strong>$n$ aumenta al crescere della frequenza</strong> (cioè al diminuire della lunghezza d'onda $\lambda$): quindi $n_{\text{violetto}} > n_{\text{blu}} > n_{\text{verde}} > n_{\text{giallo}} > n_{\text{rosso}}$.</p>
<p>Quando la luce bianca entra in un prisma, la componente <strong>violetta</strong> (indice $n$ più alto, velocità minore nel vetro) subisce la <strong>deviazione maggiore</strong>, mentre la componente <strong>rossa</strong> (indice $n$ più basso) subisce la <strong>deviazione minore</strong>. Lo stesso meccanismo fisico, unito a una riflessione interna dentro le gocce d'acqua sospese nell'aria, produce l'<strong>arcobaleno</strong>.</p>

<h3>4. Prismi a riflessione totale</h3>
<p>Un prisma di vetro ($n \approx 1{,}50$, angolo limite verso aria $\theta_L \approx 41{,}8^\circ$) a sezione di triangolo rettangolo isoscele ($45^\circ$-$45^\circ$-$90^\circ$) può deviare la luce di $90^\circ$ o di $180^\circ$ con efficienza quasi del $100\%$ (senza dispersione né perdite da argentatura!), perché la luce incide perpendicolarmente su una faccia e poi colpisce l'ipotenusa o i cateti a $\theta = 45^\circ > 41{,}8^\circ$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Prisma ottico e angolo di deviazione ($\delta$)</div>
  <p>Un <strong>prisma ottico</strong> è un mezzo trasparente delimitato da due facce piane inclinate di un angolo $\alpha$ (<em>angolo di apertura</em>). L'<strong>angolo di deviazione $\delta$</strong> è l'angolo compreso tra il prolungamento del raggio incidente iniziale e il raggio emergente finale.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Dispersione cromatica</div>
  <p>La <strong>dispersione cromatica</strong> è la dipendenza dell'indice di rifrazione $n(\lambda)$ dalla lunghezza d'onda (o frequenza) della luce. Essa causa la separazione della luce bianca policromatica nei colori dello spettro visibile (rosso $\to$ violetto).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Spettro visibile</div>
  <p>La porzione dello spettro elettromagnetico percepibile dall'occhio umano, compresa approssimativamente tra $\lambda \approx 700\,\text{nm}$ (<strong>rosso</strong>, frequenza minore) e $\lambda \approx 400\,\text{nm}$ (<strong>violetto</strong>, frequenza maggiore).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Equazioni del prisma ottico (in aria, $n_{\text{aria}} \approx 1$)</div>
  <ul>
    <li><strong>Legge di Snell sulle due facce:</strong> $\sin\theta_1 = n\sin r_1$ (ingresso); $\quad n\sin r_2 = \sin\theta_2$ (uscita).</li>
    <li><strong>Relazione geometrica interna:</strong> $r_1 + r_2 = \alpha$.</li>
    <li><strong>Angolo di deviazione totale:</strong> $\delta = \theta_1 + \theta_2 - \alpha$.</li>
    <li><strong>Condizione di deviazione minima ($\theta_1 = \theta_2, \; r_1 = r_2 = \alpha/2$):</strong>
    $$n = \frac{\sin\!\left(\dfrac{\alpha + \delta_m}{2}\right)}{\sin\!\left(\dfrac{\alpha}{2}\right)}.$$</li>
    <li><strong>Prisma sottile ($\alpha$ piccolo in radianti):</strong> $\delta \approx (n - 1)\,\alpha$.</li>
    <li><strong>Dispersione normale nel vetro:</strong> $n_{\text{violetto}} > n_{\text{blu}} > n_{\text{verde}} > n_{\text{giallo}} > n_{\text{arancione}} > n_{\text{rosso}} \implies \delta_{\text{violetto}} > \delta_{\text{rosso}}$.</li>
    <li><strong>Condizione di riflessione totale alla seconda faccia:</strong> se $r_2 > \theta_L$ (con $\sin\theta_L = 1/n$), il raggio non esce dalla seconda faccia ma si riflette totalmente dentro il prisma.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Relazioni geometriche $r_1 + r_2 = \alpha$ e $\delta = \theta_1 + \theta_2 - \alpha$</div>
  <p>Consideriamo il quadrilatero formato dal vertice superiore del prisma (angolo $\alpha$), dai due punti di incidenza sulle facce (due angoli retti, poiché le normali sono perpendicolari alle facce) e dal punto $Q$ d'incontro delle due normali. La somma degli angoli interni è $360^\circ$, quindi l'angolo in $Q$ vale $180^\circ - \alpha$.</p>
  <p>Nel triangolo formato dal raggio interno e dai due segmenti di normale, la somma degli angoli è $180^\circ$: $r_1 + r_2 + (180^\circ - \alpha) = 180^\circ$, da cui <strong>$r_1 + r_2 = \alpha$</strong>.</p>
  <p>Infine, consideriamo il triangolo superiore formato dal tratto interno del raggio e dai prolungamenti del raggio incidente e di quello emergente: i due angoli alla base valgono $(\theta_1 - r_1)$ e $(\theta_2 - r_2)$. Per il teorema dell'angolo esterno:</p>
  $$\delta = (\theta_1 - r_1) + (\theta_2 - r_2) = \theta_1 + \theta_2 - (r_1 + r_2) = \theta_1 + \theta_2 - \alpha. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula della deviazione minima</div>
  <p>In condizioni di simmetria ($\theta_1 = \theta_2 = \theta$ e $r_1 = r_2 = r$), dalle relazioni del prisma segue subito $2r = \alpha \implies r = \alpha/2$, e $\delta_m = 2\theta - \alpha \implies \theta = (\alpha + \delta_m)/2$. Inserendo questi valori nella legge di Snell $\sin\theta = n\sin r$ si ottiene:</p>
  $$n = \frac{\sin\!\left(\frac{\alpha + \delta_m}{2}\right)}{\sin\!\left(\frac{\alpha}{2}\right)}.$$
  <p>Se inoltre $\alpha$ è piccolo, usando $\sin x \approx x$ (in radianti): $n \approx \frac{\alpha + \delta_m}{\alpha} = 1 + \frac{\delta_m}{\alpha} \implies \delta_m \approx (n - 1)\alpha$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Deviazione in un prisma sottile</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un prisma sottile di vetro ha angolo di apertura $\alpha = 8{,}0^\circ$ e indici di rifrazione $n_{\text{rosso}} = 1{,}50$ e $n_{\text{violetto}} = 1{,}55$. Calcola gli angoli di deviazione per la luce rossa e violetta e la dispersione angolare $\Delta\delta$.</p>
    <ol class="step-list">
      <li>Usiamo la formula del prisma sottile $\delta \approx (n - 1)\alpha$ (in gradi o radianti coerentemente):
      $$\delta_{\text{rosso}} = (1{,}50 - 1)\cdot 8{,}0^\circ = 4{,}0^\circ, \qquad \delta_{\text{violetto}} = (1{,}55 - 1)\cdot 8{,}0^\circ = 4{,}4^\circ.$$</li>
      <li>La separazione angolare (dispersione) tra i due estremi dello spettro è:
      $$\Delta\delta = \delta_{\text{violetto}} - \delta_{\text{rosso}} = 4{,}4^\circ - 4{,}0^\circ = 0{,}4^\circ.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Prisma equilatero in deviazione minima</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un prisma equilatero ($\alpha = 60^\circ$) presenta una deviazione minima $\delta_m = 60^\circ$ per una certa luce monocromatica. Determina l'indice di rifrazione $n$ del prisma e gli angoli $\theta_1, r_1$.</p>
    <ol class="step-list">
      <li>In deviazione minima:
      $$r_1 = r_2 = \frac{\alpha}{2} = \frac{60^\circ}{2} = 30^\circ, \qquad \theta_1 = \theta_2 = \frac{\alpha + \delta_m}{2} = \frac{60^\circ + 60^\circ}{2} = 60^\circ.$$</li>
      <li>Applichiamo la formula (o direttamente Snell):
      $$n = \frac{\sin 60^\circ}{\sin 30^\circ} = \frac{\sqrt{3}/2}{1/2} = \sqrt{3} \approx 1{,}73.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Prisma rettangolo isoscele a riflessione totale</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un raggio luminoso entra perpendicolarmente in un cateto di un prisma rettangolo isoscele ($45^\circ$-$45^\circ$-$90^\circ$) di vetro con indice $n = 1{,}50$ immerso in aria. Verifica cosa accade quando raggiunge l'ipotenusa e di che angolo devia il raggio. E cosa cambierebbe se il prisma fosse immerso in acqua ($n_a = 1{,}33$)?</p>
    <ol class="step-list">
      <li>Entrando perpendicolarmente ($\theta_1 = 0^\circ$), il raggio prosegue diritto senza deviare e colpisce l'ipotenusa inclinata di $45^\circ$ con angolo di incidenza interno $\theta = 45^\circ$.</li>
      <li><strong>In aria:</strong> $\sin\theta_L = \frac{1}{1{,}50} \approx 0{,}667 \implies \theta_L \approx 41{,}8^\circ$. Poiché $45^\circ > 41{,}8^\circ$, il raggio subisce <strong>riflessione totale interna</strong> a $45^\circ$, uscendo perpendicolarmente dall'altro cateto con deviazione totale di <strong>$90^\circ$</strong>!</li>
      <li><strong>In acqua:</strong> $\sin\theta_L = \frac{1{,}33}{1{,}50} \approx 0{,}889 > \sin 45^\circ \approx 0{,}707$ ($\theta_L \approx 62{,}7^\circ > 45^\circ$). La riflessione totale <strong>non avviene più</strong> e gran parte della luce esce rifratta in acqua!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 235" width="740" height="235" role="img" aria-label="Dispersione cromatica della luce bianca attraverso un prisma triangolare">
    <!-- Prism triangle -->
    <polygon points="340,34 210,196 470,196" fill="rgba(88, 166, 255, 0.12)" stroke="#c9d1d9" stroke-width="2.2"></polygon>
    <text x="340" y="64" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">α</text>
    <text x="340" y="216" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Base del prisma (la luce devia sempre verso la base)</text>

    <!-- White incident beam -->
    <line x1="65" y1="145" x2="262" y2="128" stroke="#e6edf3" stroke-width="3.4"></line>
    <text x="148" y="124" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Luce bianca</text>
    <!-- Dashed extension of incident ray -->
    <line x1="262" y1="128" x2="540" y2="104" stroke="#9aa4b2" stroke-width="1.2" stroke-dasharray="5,4"></line>

    <!-- Inside dispersed beams (red upper, green mid, violet lower) -->
    <line x1="262" y1="128" x2="412" y2="124" stroke="#f78166" stroke-width="2.2"></line>
    <line x1="262" y1="128" x2="419" y2="134" stroke="#3fb950" stroke-width="2.2"></line>
    <line x1="262" y1="128" x2="428" y2="146" stroke="#d2a8ff" stroke-width="2.2"></line>

    <!-- Emerging dispersed beams -->
    <line x1="412" y1="124" x2="620" y2="138" stroke="#f78166" stroke-width="2.8"></line>
    <line x1="419" y1="134" x2="620" y2="164" stroke="#3fb950" stroke-width="2.8"></line>
    <line x1="428" y1="146" x2="620" y2="196" stroke="#d2a8ff" stroke-width="2.8"></line>

    <!-- Labels -->
    <text x="630" y="142" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166">Rosso (δ min, n min)</text>
    <text x="630" y="168" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">Verde</text>
    <text x="630" y="200" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff">Violetto (δ max, n max)</text>
    <text x="530" y="96" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">direzione iniziale</text>
  </svg>
  <div class="visual-caption">Figura 1 — Dispersione cromatica in un prisma di vetro: il violetto ($n$ più alto, $\lambda$ minore) subisce la deviazione più grande verso la base; il rosso subisce la deviazione minore.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 185" width="720" height="185" role="img" aria-label="Due configurazioni di prisma rettangolo isoscele a riflessione totale: deviazione di 90 gradi e di 180 gradi">
    <defs>
      <marker id="m403-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#e3b341"></path>
      </marker>
    </defs>

    <!-- Left: 90 deg prism -->
    <rect x="24" y="14" width="320" height="156" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="184" y="36" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">Deviazione di 90° (periscopio)</text>
    <polygon points="124,54 124,144 214,144" fill="rgba(57, 197, 207, 0.14)" stroke="#c9d1d9" stroke-width="2"></polygon>
    <line x1="64" y1="100" x2="170" y2="100" stroke="#e3b341" stroke-width="2.6"></line>
    <line x1="170" y1="100" x2="170" y2="160" stroke="#e3b341" stroke-width="2.6" marker-end="url(#m403-ar)"></line>
    <text x="195" y="92" font-family="ui-monospace, monospace" font-size="10.5" fill="#e3b341">θ = 45° &gt; θ_L</text>

    <!-- Right: 180 deg Porro prism -->
    <rect x="376" y="14" width="320" height="156" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="536" y="36" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Deviazione di 180° (binocolo / Porro)</text>
    <polygon points="536,52 466,136 606,136" fill="rgba(88, 166, 255, 0.14)" stroke="#c9d1d9" stroke-width="2"></polygon>
    <line x1="504" y1="160" x2="504" y2="90" stroke="#e3b341" stroke-width="2.6"></line>
    <line x1="504" y1="90" x2="568" y2="90" stroke="#e3b341" stroke-width="2.6"></line>
    <line x1="568" y1="90" x2="568" y2="160" stroke="#e3b341" stroke-width="2.6" marker-end="url(#m403-ar)"></line>
    <text x="536" y="154" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">doppia riflessione totale</text>
  </svg>
  <div class="visual-caption">Figura 2 — Prismi di vetro $45^\circ$-$45^\circ$-$90^\circ$ usati per deviare la luce senza dispersione né perdite metalliche ($n = 1{,}50 \implies \theta_L \approx 41{,}8^\circ < 45^\circ$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che il rosso venga deviato più del violetto dal prisma</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La luce rossa ha lunghezza d'onda maggiore, quindi ha indice di rifrazione maggiore e devia di più».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è esattamente l'opposto! Nei vetri ottici comuni $n$ cresce con la <em>frequenza</em> (quindi cala con $\lambda$): il violetto ($\lambda \approx 400\,\text{nm}$) ha $n$ massimo e devia <strong>di più</strong>; il rosso ($\lambda \approx 700\,\text{nm}$) ha $n$ minimo e devia <strong>di meno</strong>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> memorizza: <em>$\lambda$ corta (violetto) $\implies$ devia di più; $\lambda$ lunga (rosso) $\implies$ devia di meno</em>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere un prisma con una lastra a facce piane e parallele</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Siccome il raggio entra ed esce dallo stesso mezzo (aria), il raggio emergente da un prisma è parallelo a quello incidente».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> questo vale solo se le due facce sono <em>parallele</em> ($\alpha = 0^\circ$). In un prisma ($\alpha \neq 0$) le due normali non sono parallele e si accumula una deviazione netta $\delta$ verso la base!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> lastra parallela $\implies$ traslazione laterale, $\delta = 0$; prisma $\implies$ deviazione permanente $\delta > 0$ verso la base.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Pensare che un prisma «colori» la luce bianca</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> credere che il prisma crei artificialmente i colori a partire da luce bianca omogenea.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un secondo prisma invertito ricompone esattamente la luce bianca! Il prisma si limita a <em>separare spazialmente</em> le componenti cromatiche già presenti.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la dispersione è una separazione per indice di rifrazione diverso, non una trasformazione di frequenza.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare che la deviazione di un raggio monocromatico non crea arcobaleni</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se invio un laser rosso in un prisma, dall'altro lato esce lo spettro dei colori».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un laser monocromatico contiene una sola frequenza: viene deviato, ma non si scompone in altri colori!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la dispersione avviene solo per luce <em>policromatica</em> (es. luce bianca).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Geometria del prisma:</strong> $r_1 + r_2 = \alpha$ e $\delta = \theta_1 + \theta_2 - \alpha$. La luce devia sempre verso la <em>base</em>.</li>
    <li><strong>Deviazione minima (simmetria):</strong> $\theta_1 = \theta_2, \; r_1 = r_2 = \alpha/2$; $n = \frac{\sin((\alpha+\delta_m)/2)}{\sin(\alpha/2)}$.</li>
    <li><strong>Prisma sottile:</strong> $\delta \approx (n - 1)\alpha$.</li>
    <li><strong>Dispersione cromatica:</strong> $n_{\text{violetto}} > n_{\text{rosso}} \implies \delta_{\text{violetto}} > \delta_{\text{rosso}}$ (la luce monocromatica non si disperde).</li>
    <li><strong>Prismi a riflessione totale:</strong> sezione $45^\circ$-$45^\circ$-$90^\circ$ in vetro ($n = 1{,}50$) in aria deviano di $90^\circ$ o $180^\circ$ senza perdite.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un prisma sottile ha angolo di apertura $\alpha = 6{,}0^\circ$ e indice di rifrazione $n = 1{,}60$. Quanto vale l'angolo di deviazione $\delta$ prodotto dal prisma in aria?</p>`,
      answer: String.raw`$\delta = 3{,}6^\circ$.`,
      solution: String.raw`
<p>Applichiamo la formula del prisma sottile: $\delta \approx (n - 1)\alpha = (1{,}60 - 1)\cdot 6{,}0^\circ = 0{,}60 \cdot 6{,}0^\circ = 3{,}6^\circ$.</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>In un prisma di vetro con angolo di apertura $\alpha = 60^\circ$, un raggio penetra formando un angolo di rifrazione $r_1 = 22^\circ$ sulla prima faccia. Qual è l'angolo di incidenza interno $r_2$ sulla seconda faccia?</p>`,
      answer: String.raw`$r_2 = 38^\circ$.`,
      solution: String.raw`
<p>Dalla relazione geometrica interna $r_1 + r_2 = \alpha$:</p>
$$r_2 = \alpha - r_1 = 60^\circ - 22^\circ = 38^\circ.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un prisma equilatero ($\alpha = 60^\circ$) è attraversato da un raggio in condizione di deviazione minima con $\delta_m = 30^\circ$. Determina l'angolo di incidenza $\theta_1$, l'angolo di rifrazione $r_1$ e l'indice di rifrazione $n$ del prisma (suggerimento: $\sin 45^\circ = \sqrt{2}/2$, $\sin 30^\circ = 1/2$).</p>`,
      answer: String.raw`$\theta_1 = 45^\circ$; $r_1 = 30^\circ$; $n = \sqrt{2} \approx 1{,}41$.`,
      solution: String.raw`
<ol>
  <li>$r_1 = \alpha/2 = 30^\circ$.</li>
  <li>$\theta_1 = (\alpha + \delta_m)/2 = (60^\circ + 30^\circ)/2 = 45^\circ$.</li>
  <li>$n = \dfrac{\sin 45^\circ}{\sin 30^\circ} = \dfrac{\sqrt{2}/2}{1/2} = \sqrt{2} \approx 1{,}41$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un raggio entra perpendicolarmente in una faccia di un prisma di vetro ($n = 1{,}50$) avente angolo di apertura $\alpha = 45^\circ$. Se il raggio non esce dalla seconda faccia, spiega perché; qual è il massimo angolo di apertura $\alpha_{\max}$ che consente ancora al raggio di emergere in aria?</p>`,
      answer: String.raw`Subisce riflessione totale perché $r_2 = 45^\circ > \theta_L \approx 41{,}8^\circ$; $\alpha_{\max} = \theta_L \approx 41{,}8^\circ$.`,
      solution: String.raw`
<p>Entrando perpendicolarmente, $\theta_1 = 0^\circ \implies r_1 = 0^\circ$, quindi $r_2 = \alpha - r_1 = \alpha$. Affinché il raggio emerga in aria occorre $r_2 < \theta_L$, dove $\sin\theta_L = 1/1{,}50 = 2/3 \implies \theta_L \approx 41{,}8^\circ$. Poiché $\alpha = 45^\circ > 41{,}8^\circ$, si verifica riflessione totale interna. Pertanto $\alpha_{\max} = \theta_L \approx 41{,}8^\circ$.</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quando un fascio stretto di luce bianca attraversa un prisma triangolare di vetro in aria, quale colore dello spettro visibile subisce la <strong>deviazione angolare maggiore</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Il rosso, perché ha la lunghezza d'onda maggiore` },
        { label: "B", text: String.raw`Il verde, perché si trova al centro dello spettro` },
        { label: "C", text: String.raw`Il giallo, perché è più luminoso per l'occhio umano` },
        { label: "D", text: String.raw`Il violetto, perché ha l'indice di rifrazione maggiore nel vetro` },
        { label: "E", text: String.raw`Tutti i colori subiscono la stessa identica deviazione` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Nei mezzi trasparenti ordinari l'indice di rifrazione aumenta al crescere della frequenza (cioè al diminuire della lunghezza d'onda): $n_{\text{violetto}} > n_{\text{rosso}}$. Poiché la deviazione cresce con $n$ (es. $\delta \approx (n-1)\alpha$), il <strong>violetto</strong> subisce la deviazione maggiore (opzione <strong>D</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> il rosso ha lunghezza d'onda maggiore ma $n$ <em>minore</em>, quindi devia <em>meno</em> di tutti.</li>
    <li><strong>B e C:</strong> valori intermedi dello spettro.</li>
    <li><strong>E:</strong> nega il fenomeno stesso della dispersione cromatica.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale affermazione è <strong>corretta</strong> confrontando un prisma ottico triangolare con una lastra di vetro a facce piane e parallele (entrambi in aria)?</p>`,
      options: [
        { label: "A", text: String.raw`Entrambi lasciano il raggio emergente parallelo a quello incidente` },
        { label: "B", text: String.raw`Il prisma devia stabilmente il raggio verso il vertice opposto alla base` },
        { label: "C", text: String.raw`La lastra parallela sposta lateralmente il raggio senza cambiarne la direzione, mentre il prisma lo devia verso la base` },
        { label: "D", text: String.raw`Il prisma separa i colori di un raggio laser monocromatico rosso` },
        { label: "E", text: String.raw`La riflessione totale è possibile solo nelle lastre parallele e mai nei prismi` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>In una lastra a facce parallele le due rifrazioni si compensano angolarmente: il raggio esce <em>parallelo</em> a sé stesso (solo traslato lateralmente). In un prisma ($\alpha \neq 0$) il raggio devia stabilmente <strong>verso la base</strong> (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> falso per il prisma.</li>
    <li><strong>B:</strong> inverte il verso (devia verso la <em>base</em>, non verso il vertice!).</li>
    <li><strong>D:</strong> una luce monocromatica non può essere separata in più colori.</li>
    <li><strong>E:</strong> i prismi $45^\circ$-$45^\circ$-$90^\circ$ sono il classico esempio di riflessione totale interna!</li>
  </ul>
</div>
`
    }
  ]
};
