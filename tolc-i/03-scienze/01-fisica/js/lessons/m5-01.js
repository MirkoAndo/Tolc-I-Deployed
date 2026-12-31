window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-01"] = {
  id: "m5-01",
  sections: {
    intro: String.raw`
<p>Una bacchetta di plastica strofinata con un panno di lana attira pezzetti di carta; una scossa elettrica quando si tocca la maniglia di un'auto in una giornata secca; un fulmine durante un temporale: sono tutte manifestazioni dell'<strong>elettrostatica</strong>, lo studio delle cariche elettriche in quiete.</p>
<p>Questa lezione introduce il concetto di <strong>carica elettrica</strong> (con le proprietà fondamentali di quantizzazione e conservazione), distingue <strong>conduttori</strong> e <strong>isolanti</strong>, descrive i tre metodi di <strong>elettrizzazione</strong> e presenta la legge quantitativa portante dell'elettrostatica: la <strong>legge di Coulomb</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Descrivere la <strong>carica elettrica</strong>, la sua <strong>quantizzazione</strong> ($q = ne$) e il principio di <strong>conservazione</strong>.</li>
  <li>Distinguere <strong>conduttori</strong>, <strong>isolanti (dielettrici)</strong> e i meccanismi di elettrizzazione per <strong>strofinio</strong>, <strong>contatto</strong> e <strong>induzione</strong> (più la polarizzazione).</li>
  <li>Applicare la <strong>legge di Coulomb</strong> nel vuoto e in un mezzo dielettrico ($F = \frac{k_0}{\varepsilon_r}\frac{|q_1 q_2|}{r^2}$).</li>
  <li>Sommare vettorialmente le forze elettriche agenti su una carica usando il <strong>principio di sovrapposizione</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.1, 1.2 e 2.1: notazione scientifica e prefissi ($\mu\text{C}, \text{nC}$), somma vettoriale, terzo principio della dinamica.</p>
`,
    theory: String.raw`
<h3>1. Carica elettrica, quantizzazione e conservazione</h3>
<p>Esistono due tipi di carica elettrica, convenzionalmente chiamati <strong>positiva</strong> ($+$) e <strong>negativa</strong> ($-$). Cariche dello <em>stesso segno si respingono</em>; cariche di <em>segno opposto si attirano</em>. Nella materia ordinaria i portatori mobili sono gli <strong>elettroni</strong> (carica $-e$), mentre i <strong>protoni</strong> ($+e$) sono vincolati nei nuclei atomici: un corpo è carico negativamente se ha un <em>eccesso</em> di elettroni, positivamente se ha un <em>difetto</em> di elettroni (nessun protone si trasferisce nei solidi!).</p>
<p>La carica elettrica obbedisce a due principi universali:</p>
<ul>
  <li><strong>Quantizzazione:</strong> ogni carica libera esistente è un multiplo intero della carica elementare $e \approx 1{,}60 \times 10^{-19}\,\text{C}$, ossia $q = n\,e$ ($n \in \mathbb{Z}$). Nel SI la carica si misura in <strong>coulomb ($\text{C}$)</strong>; poiché $1\,\text{C}$ è enorme ($\approx 6{,}24 \times 10^{18}$ elettroni!), in elettrostatica si usano spesso $\mu\text{C}$ ($10^{-6}\,\text{C}$) e $\text{nC}$ ($10^{-9}\,\text{C}$).</li>
  <li><strong>Conservazione:</strong> in un sistema elettricamente isolato la somma algebrica delle cariche elettriche resta rigorosamente costante.</li>
</ul>

<h3>2. Conduttori, isolanti e metodi di elettrizzazione</h3>
<p>Nei <strong>conduttori</strong> (metalli, soluzioni ioniche) esistono cariche libere di muoversi attraverso tutto il materiale; negli <strong>isolanti o dielettrici</strong> (vetro, plastica, gomma, aria secca) gli elettroni sono saldamente legati agli atomi. I tre metodi di elettrizzazione sono:</p>
<ul>
  <li><strong>Strofinio:</strong> trasferimento meccanico di elettroni da un materiale all'altro (i due corpi assumono cariche uguali in modulo ma opposte in segno).</li>
  <li><strong>Contatto:</strong> un corpo carico tocca un conduttore scarico cedendogli parte della propria carica; i due corpi restano carichi dello <em>stesso segno</em>. Se i due conduttori sono <em>identici</em>, la carica totale si ripartisce esattamente a metà: $q' = (q_1 + q_2)/2$!</li>
  <li><strong>Induzione (senza contatto!):</strong> avvicinando un corpo carico a un conduttore neutro, le cariche libere si ridistribuiscono localmente (quelle di segno opposto si avvicinano, quelle uguali si allontanano). Se si collega il conduttore a terra, la carica respinta defluisce e il conduttore resta carico di <em>segno opposto</em>. Negli isolanti non scorrono cariche libere, ma si verifica la <strong>polarizzazione</strong> (dipoli atomici/molecolari orientati), che spiega perché una bacchetta elettrizzata attiri comunque pezzetti di carta neutri!</li>
</ul>

<h3>3. La legge di Coulomb e il principio di sovrapposizione</h3>
<p>Due cariche puntiformi $q_1$ e $q_2$ poste a distanza $r$ nel vuoto esercitano l'una sull'altra una forza di modulo $F = k_0 \dfrac{|q_1 q_2|}{r^2}$, diretta lungo la retta congiungente, attrattiva se hanno segno opposto e repulsiva se hanno lo stesso segno. La costante di Coulomb vale $k_0 = \dfrac{1}{4\pi\varepsilon_0} \approx 8{,}99 \times 10^9 \approx 9 \times 10^9\,\text{N}\cdot\text{m}^2/\text{C}^2$, dove $\varepsilon_0 \approx 8{,}85 \times 10^{-12}\,\text{C}^2/(\text{N}\cdot\text{m}^2)$ è la costante dielettrica del vuoto.</p>
<p>Se le cariche sono immerse in un mezzo isolante di <strong>costante dielettrica relativa $\varepsilon_r > 1$</strong> (es. acqua distillata $\varepsilon_r \approx 80$, vetro $\varepsilon_r \approx 5$), la forza si riduce di un fattore $\varepsilon_r$: $F = F_0 / \varepsilon_r$. Quando sono presenti più cariche, la forza totale su una carica è la <strong>somma vettoriale</strong> delle singole forze di Coulomb (<strong>principio di sovrapposizione</strong>).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Carica elementare ($e$) e quantizzazione</div>
  <p>La <strong>carica elementare</strong> è la più piccola quantità di carica elettrica osservabile allo stato libero: $e \approx 1{,}60 \times 10^{-19}\,\text{C}$. Qualsiasi carica $q$ vale $q = n\,e$ con $n \in \mathbb{Z}$. L'elettrone ha carica $-e$, il protone $+e$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Legge di Coulomb</div>
  <p>Due cariche puntiformi $q_1$ e $q_2$ a distanza $r$ interagiscono con una coppia di forze (azione e reazione, $\vec{F}_{12} = -\vec{F}_{21}$) lungo la loro congiungente, di modulo $F = \dfrac{1}{4\pi\varepsilon_0\varepsilon_r}\dfrac{|q_1 q_2|}{r^2}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Costante dielettrica relativa ($\varepsilon_r$)</div>
  <p>La <strong>costante dielettrica relativa</strong> $\varepsilon_r$ di un mezzo isolante è il numero adimensionale ($\varepsilon_r \ge 1$) definito dal rapporto $\varepsilon_r = \dfrac{F_0}{F}$, dove $F_0$ è la forza di Coulomb nel vuoto e $F$ nel mezzo a parità di cariche e distanza.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule chiave di elettrostatica e legge di Coulomb</div>
  <ul>
    <li><strong>Quantizzazione:</strong> $q = n\,e$, con $e = 1{,}60 \times 10^{-19}\,\text{C}$.</li>
    <li><strong>Carica dopo contatto tra due sfere conduttrici identiche:</strong> $q_1' = q_2' = \dfrac{q_1 + q_2}{2}$ (somma <em>algebrica</em> con i segni!).</li>
    <li><strong>Legge di Coulomb nel vuoto:</strong>
    $$F_0 = k_0\,\frac{|q_1 q_2|}{r^2} = \frac{1}{4\pi\varepsilon_0}\,\frac{|q_1 q_2|}{r^2}, \qquad k_0 \approx 9{,}0 \times 10^9\,\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}.$$</li>
    <li><strong>In un mezzo dielettrico ($\varepsilon = \varepsilon_0 \varepsilon_r$):</strong> $F = \dfrac{F_0}{\varepsilon_r}$.</li>
    <li><strong>Analogia con la gravitazione universale:</strong> $F_G = G\dfrac{m_1 m_2}{r^2}$ (stessa legge $1/r^2$, ma la gravità è <em>solo attrattiva</em> ed enormemente più debole della forza elettrica tra particelle elementari!).</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Confronto tra forza elettrica e forza gravitazionale tra protone ed elettrone</div>
  <p>Nell'atomo di idrogeno ($r$ qualsiasi, tanto si semplifica!), calcoliamo il rapporto $F_e / F_G$ usando $m_p \approx 1{,}67 \times 10^{-27}\,\text{kg}$, $m_e \approx 9{,}11 \times 10^{-31}\,\text{kg}$, $G \approx 6{,}67 \times 10^{-11}\,\text{N}\cdot\text{m}^2/\text{kg}^2$:</p>
  $$\frac{F_e}{F_G} = \frac{k_0 e^2 / r^2}{G m_p m_e / r^2} = \frac{(9 \times 10^9)(1{,}6 \times 10^{-19})^2}{(6{,}67 \times 10^{-11})(1{,}67 \times 10^{-27})(9{,}11 \times 10^{-31})} \approx 2{,}3 \times 10^{39}!$$
  <p>L'interazione elettrica è circa $10^{39}$ volte più intensa di quella gravitazionale! Ecco perché la gravità domina su scala planetaria (i corpi macroscopici sono quasi neutri), mentre le forze elettriche dominano completamente la chimica e la fisica atomica. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Posizione di equilibrio per una terza carica tra due cariche concordi</div>
  <p>Siano due cariche positive $Q_1$ e $Q_2$ fisse a distanza $d$. Una terza carica $q$ (di qualsiasi segno!) è in equilibrio nel punto a distanza $x$ da $Q_1$ (e $d - x$ da $Q_2$) lungo la congiungente quando i moduli delle due forze opposte si eguagliano:</p>
  $$k_0\frac{|Q_1 q|}{x^2} = k_0\frac{|Q_2 q|}{(d - x)^2} \implies \left(\frac{d - x}{x}\right)^2 = \frac{Q_2}{Q_1} \implies \frac{d - x}{x} = \sqrt{\frac{Q_2}{Q_1}}.$$
  <p>Il punto di equilibrio è quindi indipendente dal valore e dal segno di $q$, e si trova sempre <strong>più vicino alla carica di modulo minore</strong>. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Forza di Coulomb tra due cariche in aria</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due cariche puntiformi $q_1 = +4{,}0\,\mu\text{C}$ e $q_2 = -2{,}0\,\mu\text{C}$ sono poste a distanza $r = 30\,\text{cm}$ nel vuoto. Calcola il modulo e indica il tipo (attrattiva o repulsiva) della forza elettrica tra esse ($k_0 = 9{,}0 \times 10^9\,\text{N}\cdot\text{m}^2/\text{C}^2$).</p>
    <ol class="step-list">
      <li>Convertiamo nel SI: $q_1 = 4 \times 10^{-6}\,\text{C}$, $|q_2| = 2 \times 10^{-6}\,\text{C}$, $r = 0{,}30\,\text{m}$ ($r^2 = 0{,}09 = 9 \times 10^{-2}\,\text{m}^2$).</li>
      <li>Applichiamo la legge di Coulomb:
      $$F = (9 \times 10^9)\,\frac{(4 \times 10^{-6})(2 \times 10^{-6})}{9 \times 10^{-2}} = \frac{8 \times 10^{-12}}{10^{-2}}\cdot 10^9 = 8 \times 10^{-1} = 0{,}80\,\text{N}.$$</li>
      <li>Poiché le cariche hanno segni opposti, la forza è <strong>attrattiva</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Contatto tra sfere conduttrici identiche e variazione di forza</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due sferette conduttrici identiche hanno cariche iniziali $q_1 = +6\,\mu\text{C}$ e $q_2 = -2\,\mu\text{C}$ e si attirano con forza $F_1 = 12\,\text{N}$. Vengono messe brevemente a contatto e poi riportate alla stessa distanza iniziale. Qual è la nuova forza $F_2$ (modulo e tipo)?</p>
    <ol class="step-list">
      <li>La forza iniziale è proporzionale al prodotto $|q_1 q_2| = |6 \cdot (-2)| = 12$.</li>
      <li>Dopo il contatto tra sfere <strong>identiche</strong>, la carica totale si divide equamente:
      $$q_1' = q_2' = \frac{+6 + (-2)}{2} = \frac{+4}{2} = +2\,\mu\text{C}.$$</li>
      <li>Il nuovo prodotto delle cariche è $|q_1' q_2'| = 2 \cdot 2 = 4$, esattamente $1/3$ di quello iniziale!</li>
      <li>Dunque $F_2 = \frac{4}{12} F_1 = \frac{1}{3}(12\,\text{N}) = 4{,}0\,\text{N}$, ed essendo entrambe positive diventa <strong>repulsiva</strong>!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Principio di sovrapposizione su una carica allineata</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due cariche fisse $Q_1 = +Q$ (in $x = 0$) e $Q_2 = +4Q$ (in $x = 3\,\text{m}$) giacciono sull'asse $x$. In quale punto tra $0$ e $3\,\text{m}$ la forza elettrica risultante su una terza carica positiva $q$ si annulla?</p>
    <ol class="step-list">
      <li>Nel segmento tra $0$ e $3\,\text{m}$, $Q_1$ spinge $q$ verso $+x$ e $Q_2$ la spinge verso $-x$: le forze sono opposte.</li>
      <li>Imponiamo l'uguaglianza dei moduli a distanza $x$ da $Q_1$ (quindi $3 - x$ da $Q_2$):
      $$\frac{Q}{x^2} = \frac{4Q}{(3 - x)^2} \implies \left(\frac{3 - x}{x}\right)^2 = 4 \implies \frac{3 - x}{x} = 2.$$</li>
      <li>Risolviamo: $3 - x = 2x \implies 3x = 3 \implies x = 1{,}0\,\text{m}$ (più vicino alla carica minore $Q_1$!).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 205" width="740" height="205" role="img" aria-label="Coppie di forze di Coulomb attrattive e repulsive e andamento 1/r²">
    <defs>
      <marker id="m501-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
      <marker id="m501-ab" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
    </defs>

    <!-- Left: Repulsive vs Attractive -->
    <rect x="20" y="16" width="380" height="174" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="210" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Interazione tra cariche (F₁₂ = −F₂₁)</text>

    <!-- Same sign (repulsive) -->
    <line x1="128" y1="80" x2="72" y2="80" stroke="#f78166" stroke-width="2.8" marker-end="url(#m501-ar)"></line>
    <circle cx="145" cy="80" r="16" fill="rgba(247, 129, 102, 0.25)" stroke="#f78166" stroke-width="2"></circle>
    <text x="145" y="85" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">+</text>

    <circle cx="275" cy="80" r="16" fill="rgba(247, 129, 102, 0.25)" stroke="#f78166" stroke-width="2"></circle>
    <text x="275" y="85" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">+</text>
    <line x1="292" y1="80" x2="348" y2="80" stroke="#f78166" stroke-width="2.8" marker-end="url(#m501-ar)"></line>
    <text x="210" y="84" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">repulsione</text>

    <!-- Opposite sign (attractive) -->
    <circle cx="145" cy="142" r="16" fill="rgba(247, 129, 102, 0.25)" stroke="#f78166" stroke-width="2"></circle>
    <text x="145" y="147" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">+</text>
    <line x1="162" y1="142" x2="200" y2="142" stroke="#58a6ff" stroke-width="2.8" marker-end="url(#m501-ab)"></line>

    <line x1="258" y1="142" x2="220" y2="142" stroke="#58a6ff" stroke-width="2.8" marker-end="url(#m501-ab)"></line>
    <circle cx="275" cy="142" r="16" fill="rgba(88, 166, 255, 0.25)" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="275" y="147" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="#58a6ff" text-anchor="middle">−</text>
    <text x="210" y="174" font-family="system-ui, sans-serif" font-size="10.5" fill="#58a6ff" text-anchor="middle">attrazione (sempre stessa intensità sulle due cariche!)</text>

    <!-- Right: 1/r^2 curve -->
    <rect x="420" y="16" width="300" height="174" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="570" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">Legge dell'inverso del quadrato</text>
    <line x1="462" y1="158" x2="690" y2="158" stroke="#9aa4b2" stroke-width="1.5"></line>
    <line x1="462" y1="164" x2="462" y2="52" stroke="#9aa4b2" stroke-width="1.5"></line>
    <path d="M 482 58 Q 505 128, 680 152" fill="none" stroke="#39c5cf" stroke-width="2.8"></path>
    <!-- Points (r, F) and (2r, F/4) -->
    <circle cx="506" cy="96" r="4" fill="#e3b341"></circle>
    <text x="520" y="94" font-family="ui-monospace, monospace" font-size="10" fill="#e3b341">(r, F)</text>
    <circle cx="586" cy="138" r="4" fill="#3fb950"></circle>
    <text x="596" y="132" font-family="ui-monospace, monospace" font-size="10" fill="#3fb950">(2r, F/4)</text>
    <text x="570" y="178" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">raddoppiando r ⇒ F diventa 1/4</text>
  </svg>
  <div class="visual-caption">Figura 1 — Forze di Coulomb attrattive/repulsive (a sinistra) e decadimento proporzionale a $1/r^2$ (a destra).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Confronto schematico tra i tre metodi di elettrizzazione: strofinio, contatto e induzione">
    <rect x="20" y="18" width="212" height="118" rx="8" fill="#1c2128" stroke="#e3b341" stroke-width="1.5"></rect>
    <text x="126" y="42" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e3b341" text-anchor="middle">STROFINIO</text>
    <text x="126" y="70" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Passaggio di elettroni</text>
    <text x="126" y="90" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Soprattutto isolanti</text>
    <text x="126" y="116" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#39c5cf" text-anchor="middle">Segni OPPOSTI (+ e −)</text>

    <rect x="254" y="18" width="212" height="118" rx="8" fill="#1c2128" stroke="#58a6ff" stroke-width="1.5"></rect>
    <text x="360" y="42" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">CONTATTO</text>
    <text x="360" y="70" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Ripartizione di carica</text>
    <text x="360" y="90" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Conduttori (identici: q/2)</text>
    <text x="360" y="116" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">STESSO segno</text>

    <rect x="488" y="18" width="212" height="118" rx="8" fill="#1c2128" stroke="#d2a8ff" stroke-width="1.5"></rect>
    <text x="594" y="42" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">INDUZIONE</text>
    <text x="594" y="70" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Senza contatto (+ terra)</text>
    <text x="594" y="90" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Conduttori (separazione ±)</text>
    <text x="594" y="116" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">Segno OPPOSTO all'induttore</text>
  </svg>
  <div class="visual-caption">Figura 2 — Quadro comparativo dei tre metodi di elettrizzazione e dei segni delle cariche finali ottenute.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare il quadrato della distanza in Coulomb</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Triplicando la distanza tra due cariche, la forza si riduce a $1/3$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la distanza compare al denominatore <em>al quadrato</em> ($1/r^2$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> triplicando $r$, la forza diventa $1/3^2 = 1/9$; dimezzando $r$, diventa $4F$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che una carica più grande eserciti una forza maggiore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$Q = 10\,\mu\text{C}$ attira $q = 1\,\mu\text{C}$ con una forza $10$ volte maggiore di quella che $q$ esercita su $Q$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> viola il terzo principio della dinamica e la simmetria di $F = k_0|Qq|/r^2$. Le due forze hanno <strong>esattamente lo stesso modulo</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $|F_{Q\to q}| = |F_{q\to Q}|$ sempre.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere i segni dell'induzione con quelli del contatto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Avvicinando una sbarra negativa a un conduttore neutro collegato a terra, questo resta carico negativamente».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la sbarra negativa <em>respinge</em> gli elettroni liberi verso terra, lasciando sul conduttore un eccesso di cariche <strong>positive</strong>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> contatto $\implies$ stesso segno; induzione (con scarica a terra) $\implies$ segno opposto.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Moltiplicare per $\varepsilon_r$ anziché dividere</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che immergendo due cariche in acqua ($\varepsilon_r \approx 80$) la forza diventa $80$ volte più intensa.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il mezzo dielettrico si polarizza creando un campo interno che <em>schermando</em> indebolisce la forza elettrica!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $F = F_0 / \varepsilon_r$ (in acqua la forza è $80$ volte più <strong>debole</strong>!).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Carica:</strong> $q = ne$ ($e = 1{,}60 \times 10^{-19}\,\text{C}$). In un sistema isolato la carica totale si conserva.</li>
    <li><strong>Elettrizzazione:</strong> strofinio (segni opposti), contatto (stesso segno; sfere identiche $(q_1+q_2)/2$), induzione + terra (segno opposto).</li>
    <li><strong>Legge di Coulomb:</strong> $F = \frac{k_0}{\varepsilon_r}\frac{|q_1 q_2|}{r^2}$, con $k_0 \approx 9 \times 10^9\,\text{N}\cdot\text{m}^2/\text{C}^2$.</li>
    <li><strong>Dielettrico:</strong> immergendo le cariche in un mezzo $\varepsilon_r > 1$, la forza si riduce a $F_0/\varepsilon_r$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un corpo inizialmente neutro acquisisce una carica netta $q = -8{,}0\,\text{nC}$. Ha guadagnato o perso elettroni? Calcola quanti elettroni sono stati trasferiti ($e = 1{,}60 \times 10^{-19}\,\text{C}$).</p>`,
      answer: String.raw`Ha guadagnato $5{,}0 \times 10^{10}$ elettroni.`,
      solution: String.raw`
<p>La carica è negativa, quindi il corpo ha <strong>guadagnato</strong> elettroni:</p>
$$n = \frac{|q|}{e} = \frac{8{,}0 \times 10^{-9}\,\text{C}}{1{,}60 \times 10^{-19}\,\text{C}} = 5{,}0 \times 10^{10}\;\text{elettroni}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Due cariche uguali $q = +2{,}0\,\mu\text{C}$ si trovano nel vuoto a distanza $r = 0{,}20\,\text{m}$. Calcola il modulo della forza repulsiva tra esse ($k_0 = 9{,}0 \times 10^9\,\text{N}\cdot\text{m}^2/\text{C}^2$).</p>`,
      answer: String.raw`$F = 0{,}90\,\text{N}$.`,
      solution: String.raw`
$$F = (9{,}0 \times 10^9)\,\frac{(2{,}0 \times 10^{-6})^2}{(0{,}20)^2} = (9{,}0 \times 10^9)\,\frac{4{,}0 \times 10^{-12}}{4{,}0 \times 10^{-2}} = 9{,}0 \times 10^{-1} = 0{,}90\,\text{N}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due sfere conduttrici identiche possiedono cariche $q_1 = +10\,\mu\text{C}$ e $q_2 = -4\,\mu\text{C}$ e sono poste a una certa distanza nel vuoto, dove si attirano con forza $F$. Dopo averle messe in contatto e riportate a una distanza <strong>dimezzata</strong>, quale sarà il modulo e la natura della nuova forza in funzione di $F$?</p>`,
      answer: String.raw`$F' = 0{,}9\,F$ (repulsiva).`,
      solution: String.raw`
<ol>
  <li>Prodotto iniziale: $|q_1 q_2| = 10 \cdot 4 = 40$ (unità $(\mu\text{C})^2$).</li>
  <li>Dopo il contatto: $q' = \dfrac{+10 - 4}{2} = +3\,\mu\text{C}$ su ciascuna sfera (stesso segno $\implies$ <strong>repulsiva</strong>!). Nuovo prodotto: $3 \cdot 3 = 9$.</li>
  <li>Dimezzare la distanza moltiplica la forza per $2^2 = 4$:
  $$\frac{F'}{F} = \frac{9}{40} \cdot 4 = \frac{36}{40} = 0{,}90 \implies F' = 0{,}9\,F.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Tre cariche uguali $+q$ si trovano ai vertici di un triangolo equilatero di lato $L$. Determina il modulo della forza elettrica risultante agente su una delle tre cariche (in funzione di $F_0 = k_0 q^2/L^2$).</p>`,
      answer: String.raw`$F_{\text{ris}} = \sqrt{3}\,F_0$.`,
      solution: String.raw`
<p>Ciascuna carica subisce due forze repulsive di ugual modulo $F_0$ lungo i due lati del triangolo, formanti tra loro un angolo $\theta = 60^\circ$ ($\cos 60^\circ = \frac{1}{2}$). Dalla regola del parallelogramma:</p>
$$F_{\text{ris}} = \sqrt{F_0^2 + F_0^2 + 2F_0^2\cos 60^\circ} = \sqrt{F_0^2 + F_0^2 + F_0^2} = \sqrt{3}\,F_0.$$
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Due cariche elettriche puntiformi poste nel vuoto si respingono con una forza di modulo $F = 16\,\text{N}$. Se si <strong>raddoppia</strong> ciascuna carica e si <strong>raddoppia</strong> la distanza tra esse, quanto vale la nuova forza $F'$?</p>`,
      options: [
        { label: "A", text: String.raw`$4\,\text{N}$` },
        { label: "B", text: String.raw`$8\,\text{N}$` },
        { label: "C", text: String.raw`$16\,\text{N}$` },
        { label: "D", text: String.raw`$32\,\text{N}$` },
        { label: "E", text: String.raw`$64\,\text{N}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Sostituiamo $q_1' = 2q_1$, $q_2' = 2q_2$ e $r' = 2r$ nella legge di Coulomb:</p>
$$F' = k_0\,\frac{|(2q_1)(2q_2)|}{(2r)^2} = \frac{4}{4}\,k_0\,\frac{|q_1 q_2|}{r^2} = F = 16\,\text{N}.$$
<p>Il fattore $4$ al numeratore e il fattore $4$ al denominatore si elidono perfettamente! Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($4\,\text{N}$):</strong> divide per $4$ dimenticando di moltiplicare le cariche.</li>
    <li><strong>B ($8\,\text{N}$):</strong> raddoppia una sola carica anziché entrambe.</li>
    <li><strong>D ($32\,\text{N}$):</strong> dimentica di elevare al quadrato la distanza raddoppiata ($4/2 = 2$).</li>
    <li><strong>E ($64\,\text{N}$):</strong> dimentica completamente la variazione di distanza.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Perché una bacchetta di plastica strofinata con la lana (quindi carica negativamente) riesce ad attirare piccoli pezzetti di carta <strong>elettricamente neutri</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Perché la forza di gravità tra bacchetta e carta diventa enorme` },
        { label: "B", text: String.raw`Perché per polarizzazione le cariche positive della carta si orientano leggermente più vicine alla bacchetta rispetto a quelle negative` },
        { label: "C", text: String.raw`Perché la carta cede spontaneamente elettroni attraverso l'aria prima del contatto` },
        { label: "D", text: String.raw`Perché la legge di Coulomb prevede attrazione tra corpi carichi e corpi neutri` },
        { label: "E", text: String.raw`Perché la carta è un ottimo conduttore metallico` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>La carta è un <em>isolante</em>: sotto l'influenza della bacchetta negativa subisce <strong>polarizzazione</strong> (le cariche positive si orientano sul lato vicino alla bacchetta e quelle negative leggermente più lontane). Essendo la forza attrattiva a distanza minore più intensa di quella repulsiva a distanza maggiore ($1/r^2$), la forza netta risulta attrattiva (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> la gravità tra bacchetta e carta è infinitesima.</li>
    <li><strong>C:</strong> non avviene passaggio di carica prima del contatto.</li>
    <li><strong>D:</strong> la legge di Coulomb vale tra due cariche non nulle.</li>
    <li><strong>E:</strong> la carta secca è un isolante, non un metallo.</li>
  </ul>
</div>
`
    }
  ]
};
