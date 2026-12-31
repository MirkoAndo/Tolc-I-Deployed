window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-02"] = {
  id: "m3-02",
  sections: {
    intro: String.raw`
<p>Quasi tutti i materiali — solidi e liquidi — aumentano le proprie dimensioni quando vengono riscaldati e si contraggono quando si raffreddano. Questo fenomeno, la <strong>dilatazione termica</strong>, spiega perché sui ponti e sui binari ferroviari si lasciano dei <em>giunti di dilatazione</em>, perché i termometri a liquido funzionano e come si comportano le lamine bimetalliche nei termostati.</p>
<p>Nel TOLC-I l'attenzione si concentra su due aspetti: le relazioni semplici tra coefficiente lineare $\lambda$, superficiale $\sigma \approx 2\lambda$ e volumico $\alpha \approx 3\lambda$, e la celebre <strong>anomalia dell'acqua</strong> tra $0\,^\circ\text{C}$ e $4\,^\circ\text{C}$ (cruciale per la vita nei laghi d'inverno).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Calcolare variazioni di lunghezza, superficie e volume con le leggi della <strong>dilatazione lineare, superficiale e volumica</strong>.</li>
  <li>Ricordare e giustificare le relazioni <strong>$\sigma \approx 2\lambda$</strong> e <strong>$\alpha \approx 3\lambda$</strong> per solidi isotropi.</li>
  <li>Spiegare come si dilata un <strong>foro</strong> in una lamina metallica riscaldata (si <em>allarga</em>!).</li>
  <li>Descrivere l'<strong>anomalia dell'acqua</strong> (densità massima a $4\,^\circ\text{C}$) e il funzionamento di lamine bimetalliche e giunti termici.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamato da 3.1: intervalli di temperatura $\Delta T$ ($\Delta T_{\text{K}} = \Delta t_{^\circ\text{C}}$). Utili le proprietà delle potenze e dei binomiali per piccoli incrementi.</p>
`,
    theory: String.raw`
<h3>1. Origine microscopica e dilatazione lineare</h3>
<p>In un solido, gli atomi oscillano attorno a posizioni di equilibrio. Aumentando la temperatura, l'ampiezza delle oscillazioni cresce e, a causa dell'asimmetria del potenziale interatomico, la distanza media tra gli atomi aumenta leggermente: il corpo si dilata.</p>
<p>Per una barra sottile di lunghezza iniziale $L_0$ sottoposta a una variazione di temperatura $\Delta T$, la variazione di lunghezza è direttamente proporzionale a $L_0$ e a $\Delta T$: $\Delta L = \lambda L_0 \Delta T$, dove $\lambda$ è il <strong>coefficiente di dilatazione lineare</strong>, misurato in $\text{K}^{-1}$ (o $^\circ\text{C}^{-1}$, identici perché compare $\Delta T$). Valori tipici per i metalli sono dell'ordine di $10^{-5}\,\text{K}^{-1}$ (acciaio $\approx 1{,}2\times 10^{-5}$, alluminio $\approx 2{,}3\times 10^{-5}$, rame $\approx 1{,}7\times 10^{-5}$).</p>

<h3>2. Dilatazione superficiale e volumica</h3>
<p>Un solido <em>isotropo</em> si dilata in modo uguale in tutte le direzioni. Per una lamina di area $S_0$ vale $\Delta S = \sigma S_0 \Delta T$ con $\sigma \approx 2\lambda$. Per un corpo solido di volume $V_0$ vale $\Delta V = \alpha V_0 \Delta T$ con $\alpha \approx 3\lambda$.</p>
<p>Una conseguenza controintuitiva amatissima nei test riguarda le <strong>cavità e i fori</strong>: riscaldando una piastra metallica con un foro circolare (o un anello), il foro <em>si allarga</em> esattamente come se fosse riempito dallo stesso metallo! Basta pensarla come uno zoom fotografico uniforme: tutte le lunghezze, inclusi i diametri interni, crescono del fattore $(1 + \lambda\Delta T)$.</p>

<h3>3. Dilatazione dei liquidi e anomalia dell'acqua</h3>
<p>Nei liquidi ha senso solo la <strong>dilatazione volumica</strong> ($\Delta V = \alpha V_0 \Delta T$), e i loro coefficienti $\alpha$ sono in genere $10$–$100$ volte più grandi di quelli dei solidi (perciò il liquido sale nel capillare di un termometro pur dilatandosi leggermente anche il vetro). Quando un recipiente è completamente pieno, il liquido che trabocca corrisponde alla dilatazione <em>apparente</em>: $\Delta V_{\text{app}} = (\alpha_{\text{liq}} - \alpha_{\text{rec}})V_0 \Delta T$.</p>
<p>L'<strong>acqua</strong> fa eccezione tra $0\,^\circ\text{C}$ e $4\,^\circ\text{C}$: riscaldandola da $0\,^\circ\text{C}$ a $4\,^\circ\text{C}$, anziché dilatarsi, si <em>contrae</em> perché si rompono parzialmente le strutture aperte a legame idrogeno. Di conseguenza, l'acqua raggiunge il <strong>volume minimo</strong> e la <strong>densità massima</strong> ($\approx 1000\,\text{kg/m}^3$) esattamente a <strong>$4\,^\circ\text{C}$</strong>. Inoltre, congelando a $0\,^\circ\text{C}$, aumenta di volume di circa il $9\%$ ($\rho_{\text{ghiaccio}} \approx 917\,\text{kg/m}^3$), motivo per cui il ghiaccio galleggia e isola l'acqua sul fondo dei laghi proteggendo la vita acquatica.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Coefficiente di dilatazione lineare ($\lambda$)</div>
  <p>Il <strong>coefficiente di dilatazione lineare</strong> $\lambda$ di un materiale solido è l'allungamento relativo per ogni kelvin (o grado Celsius) di aumento della temperatura: $\lambda = \dfrac{\Delta L}{L_0\,\Delta T}$. Unità SI: $\text{K}^{-1}$ (equivale a $^\circ\text{C}^{-1}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Coefficiente di dilatazione volumica ($\alpha$)</div>
  <p>Il <strong>coefficiente di dilatazione volumica</strong> $\alpha$ è la variazione relativa di volume per ogni kelvin di aumento termico: $\alpha = \dfrac{\Delta V}{V_0\,\Delta T}$ ($\text{K}^{-1}$). Per i solidi isotropi vale $\alpha \approx 3\lambda$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Lamina bimetallica</div>
  <p>Una <strong>lamina bimetallica</strong> è costituita da due strisce di metalli diversi (con $\lambda_1 \neq \lambda_2$) saldate insieme. Quando viene riscaldata, si incurva dalla parte del metallo con $\lambda$ <em>minore</em> (quello che si allunga di meno); raffreddandola si incurva in senso opposto.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Leggi della dilatazione termica (per $\lambda\Delta T \ll 1$)</div>
  <ul>
    <li><strong>Lineare (1D):</strong> $\Delta L = \lambda\,L_0\,\Delta T \implies L = L_0\,(1 + \lambda\,\Delta T)$.</li>
    <li><strong>Superficiale (2D):</strong> $\Delta S = \sigma\,S_0\,\Delta T \implies S = S_0\,(1 + \sigma\,\Delta T)$, con $\sigma \approx 2\lambda$.</li>
    <li><strong>Volumica (3D):</strong> $\Delta V = \alpha\,V_0\,\Delta T \implies V = V_0\,(1 + \alpha\,\Delta T)$, con $\alpha \approx 3\lambda$ (solidi isotropi).</li>
    <li><strong>Variazione della densità</strong> (a massa $m$ costante): $\rho = \dfrac{m}{V} = \dfrac{\rho_0}{1 + \alpha\Delta T} \approx \rho_0(1 - \alpha\Delta T)$.</li>
    <li><strong>Dilatazione apparente di un liquido in recipiente:</strong> $\Delta V_{\text{app}} = (\alpha_{\text{liq}} - \alpha_{\text{rec}})\,V_0\,\Delta T$.</li>
  </ul>
  <p><strong>Ambito di validità:</strong> le formule lineari valgono per piccoli valori di $\lambda\Delta T$ (cioè $\lambda\Delta T \ll 1$, ampiamente soddisfatto per solidi e liquidi comuni) e lontano dai passaggi di stato.</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché $\sigma \approx 2\lambda$ e $\alpha \approx 3\lambda$</div>
  <p>Consideriamo un quadrato isotropo di lato iniziale $L_0$ e area $S_0 = L_0^2$. Dopo una variazione termica $\Delta T$, il lato diventa $L = L_0(1 + \lambda\Delta T)$, quindi la nuova area è:</p>
  $$S = L^2 = L_0^2\,(1 + \lambda\Delta T)^2 = S_0\big(1 + 2\lambda\Delta T + (\lambda\Delta T)^2\big).$$
  <p>Poiché per i solidi $\lambda \sim 10^{-5}\,\text{K}^{-1}$ e tipicamente $\Delta T \sim 10^2\,\text{K}$, si ha $\lambda\Delta T \sim 10^{-3}$, e dunque $(\lambda\Delta T)^2 \sim 10^{-6}$ è trascurabile rispetto a $2\lambda\Delta T$. Pertanto $S \approx S_0(1 + 2\lambda\Delta T) \implies \sigma \approx 2\lambda$.</p>
  <p>Analogamente per un cubo di volume $V_0 = L_0^3$:</p>
  $$V = L^3 = V_0(1 + \lambda\Delta T)^3 = V_0\big(1 + 3\lambda\Delta T + 3(\lambda\Delta T)^2 + (\lambda\Delta T)^3\big) \approx V_0(1 + 3\lambda\Delta T),$$
  <p>da cui segue $\alpha \approx 3\lambda$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché un foro in una piastra riscaldata si allarga</div>
  <p>Immaginiamo di disegnare un cerchio di raggio $r_0$ su una piastra metallica piena. Riscaldando la piastra, il disco interno e il bordo esterno si comportano come un unico pezzo continuo e omogeneo: il raggio del cerchio cresce esattamente secondo $r = r_0(1 + \lambda\Delta T)$, senza creare tensioni tra disco interno e parte esterna. Se rimuoviamo il disco interno (praticando il foro) e ripetiamo il riscaldamento, la parte esterna si trova nelle stesse condizioni geometriche e di equilibrio termico, quindi il raggio interno del foro deve ancora diventare $r = r_0(1 + \lambda\Delta T) > r_0$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Dilatazione di una rotaia d'acciaio</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una rotaia d'acciaio ($\lambda = 1{,}2 \times 10^{-5}\,\text{K}^{-1}$) è lunga $L_0 = 25\,\text{m}$ a $0\,^\circ\text{C}$. Di quanto si allunga in una giornata estiva a $40\,^\circ\text{C}$?</p>
    <ol class="step-list">
      <li>$\Delta T = 40 - 0 = 40\,\text{K}$.</li>
      <li>Applichiamo la legge della dilatazione lineare:
      $$\Delta L = \lambda\,L_0\,\Delta T = (1{,}2 \times 10^{-5}\,\text{K}^{-1})(25\,\text{m})(40\,\text{K}).$$</li>
      <li>Calcolo mentale rapido: $25 \times 40 = 1000 = 10^3$, quindi:
      $$\Delta L = 1{,}2 \times 10^{-5} \times 10^3 = 1{,}2 \times 10^{-2}\,\text{m} = 1{,}2\,\text{cm} = 12\,\text{mm}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Dilatazione di un cubo metallico (da $\lambda$ a $\alpha$)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un cubo di ottone ($\lambda = 2{,}0 \times 10^{-5}\,\text{K}^{-1}$) ha volume iniziale $V_0 = 1{,}0\,\text{dm}^3$ ($1000\,\text{cm}^3$) a $20\,^\circ\text{C}$. Calcola l'aumento di volume quando viene scaldato a $120\,^\circ\text{C}$.</p>
    <ol class="step-list">
      <li>$\Delta T = 120 - 20 = 100\,\text{K}$.</li>
      <li>Il coefficiente di dilatazione volumica è $\alpha \approx 3\lambda = 6{,}0 \times 10^{-5}\,\text{K}^{-1}$.</li>
      <li>Applichiamo $\Delta V = \alpha V_0 \Delta T$:
      $$\Delta V = (6{,}0 \times 10^{-5})(1000\,\text{cm}^3)(100) = 6{,}0\,\text{cm}^3.$$
      Il volume finale è quindi $V = 1006\,\text{cm}^3$ ($+0{,}6\%$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Lamina bimetallica in un termostato</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una lamina bimetallica dritta è formata da una striscia di ottone ($\lambda_{\text{ott}} = 1{,}9 \times 10^{-5}\,\text{K}^{-1}$) saldata sopra a una striscia di acciaio ($\lambda_{\text{acc}} = 1{,}2 \times 10^{-5}\,\text{K}^{-1}$). Se riscaldiamo uniformemente la lamina, verso quale parte si incurva?</p>
    <ol class="step-list">
      <li>Confrontiamo i coefficienti: $\lambda_{\text{ott}} > \lambda_{\text{acc}}$.</li>
      <li>Riscaldando ($\Delta T > 0$), l'ottone (striscia superiore) si allunga <em>più</em> dell'acciaio (striscia inferiore).</li>
      <li>Affinché due archi concentrici abbiano la stessa ampiezza angolare con l'arco dell'ottone più lungo, l'ottone deve trovarsi all'<em>esterno</em> della curva e l'acciaio all'<em>interno</em>.</li>
      <li>Quindi la lamina si incurva <strong>verso il basso</strong> (dalla parte dell'acciaio, il metallo con $\lambda$ minore). Raffreddandola si piega verso l'alto.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Grafico del volume e della densità dell'acqua vicino a 4 gradi Celsius (anomalia dell'acqua)">
    <defs>
      <marker id="m302-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>

    <!-- Left: Volume(T) -->
    <rect x="20" y="16" width="338" height="198" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="189" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Volume dell'acqua V(T)</text>
    <line x1="62" y1="176" x2="328" y2="176" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m302-ax)"></line>
    <line x1="62" y1="186" x2="62" y2="52" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m302-ax)"></line>
    <text x="332" y="180" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">T (°C)</text>
    <text x="48" y="58" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">V</text>
    <!-- 4 C guide line -->
    <line x1="162" y1="62" x2="162" y2="176" stroke="#e3b341" stroke-width="1.2" stroke-dasharray="4,3"></line>
    <text x="162" y="192" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#e3b341" text-anchor="middle">4 °C</text>
    <text x="62" y="192" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">0</text>
    <text x="292" y="192" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">10</text>
    <!-- Curve dips at 4 C -->
    <path d="M 62 110 Q 112 146, 162 148 Q 222 146, 305 68" fill="none" stroke="#58a6ff" stroke-width="3"></path>
    <circle cx="162" cy="148" r="4.5" fill="#e3b341"></circle>
    <text x="162" y="166" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#e3b341" text-anchor="middle">V minimo</text>
    <text x="108" y="96" font-family="system-ui, sans-serif" font-size="10" fill="#39c5cf" text-anchor="middle">si contrae</text>
    <text x="248" y="96" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">si dilata</text>

    <!-- Right: Density(T) -->
    <rect x="382" y="16" width="338" height="198" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="551" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">Densità dell'acqua ρ(T)</text>
    <line x1="424" y1="176" x2="690" y2="176" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m302-ax)"></line>
    <line x1="424" y1="186" x2="424" y2="52" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m302-ax)"></line>
    <text x="694" y="180" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">T (°C)</text>
    <text x="410" y="58" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">ρ</text>
    <line x1="524" y1="62" x2="524" y2="176" stroke="#e3b341" stroke-width="1.2" stroke-dasharray="4,3"></line>
    <text x="524" y="192" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#e3b341" text-anchor="middle">4 °C</text>
    <text x="424" y="192" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">0</text>
    <text x="654" y="192" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">10</text>
    <!-- Curve peaks at 4 C -->
    <path d="M 424 114 Q 474 82, 524 80 Q 584 82, 667 160" fill="none" stroke="#3fb950" stroke-width="3"></path>
    <circle cx="524" cy="80" r="4.5" fill="#e3b341"></circle>
    <text x="524" y="68" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#e3b341" text-anchor="middle">ρ max ≈ 1000 kg/m³</text>
    <text x="551" y="207" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Sul fondo di un lago ghiacciato l'acqua resta a ~4 °C</text>
  </svg>
  <div class="visual-caption">Figura 1 — Comportamento anomalo dell'acqua liquida tra $0\,^\circ\text{C}$ e $10\,^\circ\text{C}$: a $4\,^\circ\text{C}$ il volume è minimo e la densità è massima.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 170" width="720" height="170" role="img" aria-label="Effetto del riscaldamento su una piastra forata e su una lamina bimetallica">
    <!-- Left: Plate with hole -->
    <rect x="24" y="14" width="320" height="142" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="184" y="36" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Piastra con foro riscaldata</text>
    <!-- cold -->
    <rect x="64" y="60" width="76" height="66" rx="4" fill="rgba(88, 166, 255, 0.2)" stroke="#58a6ff" stroke-width="2"></rect>
    <circle cx="102" cy="93" r="15" fill="#0d1117" stroke="#58a6ff" stroke-width="1.8"></circle>
    <text x="102" y="144" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Fredda (r₀)</text>
    <!-- arrow -->
    <text x="166" y="96" font-family="ui-monospace, monospace" font-size="18" fill="#e3b341" text-anchor="middle">→</text>
    <text x="166" y="80" font-family="system-ui, sans-serif" font-size="9.5" fill="#e3b341" text-anchor="middle">ΔT &gt; 0</text>
    <!-- hot -->
    <rect x="196" y="50" width="100" height="86" rx="4" fill="rgba(247, 129, 102, 0.2)" stroke="#f78166" stroke-width="2"></rect>
    <circle cx="246" cy="93" r="22" fill="#0d1117" stroke="#f78166" stroke-width="1.8"></circle>
    <text x="246" y="149" font-family="system-ui, sans-serif" font-size="10.5" fill="#f78166" text-anchor="middle">Calda: il foro SI ALLARGA</text>

    <!-- Right: Bimetallic strip -->
    <rect x="376" y="14" width="320" height="142" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="536" y="36" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Lamina bimetallica (λ₁ &gt; λ₂)</text>
    <!-- straight cold -->
    <rect x="404" y="64" width="100" height="10" fill="#e3b341"></rect>
    <rect x="404" y="74" width="100" height="10" fill="#58a6ff"></rect>
    <text x="454" y="102" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">λ₁ (ottone)</text>
    <text x="454" y="114" font-family="system-ui, sans-serif" font-size="10" fill="#58a6ff" text-anchor="middle">λ₂ (acciaio)</text>
    <!-- curved hot -->
    <path d="M 552 68 Q 612 68, 662 118" fill="none" stroke="#e3b341" stroke-width="9"></path>
    <path d="M 548 76 Q 604 76, 654 124" fill="none" stroke="#58a6ff" stroke-width="9"></path>
    <text x="610" y="144" font-family="system-ui, sans-serif" font-size="10.5" fill="#f78166" text-anchor="middle">ΔT &gt; 0: piega verso λ minore</text>
  </svg>
  <div class="visual-caption">Figura 2 — Due conseguenze iconiche della dilatazione termica nei solidi: l'espansione di una cavità (a sinistra) e la curvatura di una lamina bimetallica (a destra).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che il foro di una piastra riscaldata si restringa</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il metallo attorno al buco si espande e quindi invade il foro restringendolo».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la dilatazione è uno scaling geometrico uniforme in tutte le direzioni; anche la circonferenza del foro si allunga di $(1 + \lambda\Delta T)$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riscaldando una piastra forata (o un anello), il diametro interno del foro <strong>aumenta</strong> esattamente come quello esterno.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Usare $\lambda$ al posto di $3\lambda$ nella dilatazione volumica</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare $\Delta V = \lambda V_0 \Delta T$ quando il testo fornisce il coefficiente <em>lineare</em> $\lambda$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il volume si espande in tre dimensioni ortogonali, non in una sola.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla se il dato è $\lambda$ (lineare) o $\alpha$ (volumico); se è $\lambda$, moltiplicalo per $2$ per le aree e per $3$ per i volumi.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che l'acqua si dilati sempre all'aumentare della temperatura</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che portando l'acqua da $0\,^\circ\text{C}$ a $4\,^\circ\text{C}$ il suo volume aumenti e la densità scenda.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nell'intervallo $[0\,^\circ\text{C}, 4\,^\circ\text{C}]$ l'acqua ha comportamento anomalo: si <strong>contrae</strong> e raggiunge il massimo di densità a $4\,^\circ\text{C}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> da $0$ a $4\,^\circ\text{C}$: $V\downarrow, \rho\uparrow$; sopra $4\,^\circ\text{C}$: $V\uparrow, \rho\downarrow$ (comportamento normale).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il verso di curvatura della lamina bimetallica</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> riscaldando la lamina, piegarla dalla parte del metallo con $\lambda$ <em>maggiore</em>.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la striscia più lunga sta sulla parte <em>esterna</em> (convessa) della curva, non su quella interna (concava)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> se $\Delta T > 0$ la lamina si curva verso il metallo con $\lambda$ <strong>minore</strong>; se $\Delta T < 0$ verso quello con $\lambda$ <strong>maggiore</strong>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Dilatazione:</strong> lineare $\Delta L = \lambda L_0 \Delta T$; superficiale $\sigma \approx 2\lambda$; volumica $\alpha \approx 3\lambda$.</li>
    <li><strong>Fori e cavità:</strong> riscaldando un solido forato, il foro si <strong>dilata</strong> dello stesso fattore del materiale.</li>
    <li><strong>Anomalia dell'acqua:</strong> tra $0\,^\circ\text{C}$ e $4\,^\circ\text{C}$ si contrae; a $4\,^\circ\text{C}$ ha volume minimo e densità massima ($\approx 1000\,\text{kg/m}^3$).</li>
    <li><strong>Lamina bimetallica:</strong> riscaldata, si incurva dalla parte del metallo con $\lambda$ minore.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Una sbarra di alluminio ($\lambda = 2{,}4 \times 10^{-5}\,\text{K}^{-1}$) è lunga $L_0 = 5{,}0\,\text{m}$ a $10\,^\circ\text{C}$. Qual è la sua variazione di lunghezza $\Delta L$ se viene riscaldata a $60\,^\circ\text{C}$?</p>`,
      answer: String.raw`$\Delta L = 6{,}0 \times 10^{-3}\,\text{m} = 6{,}0\,\text{mm}$.`,
      solution: String.raw`
<p>$\Delta T = 60 - 10 = 50\,\text{K}$. Applichiamo la formula lineare:</p>
$$\Delta L = \lambda L_0 \Delta T = (2{,}4 \times 10^{-5})(5{,}0)(50) = 2{,}4 \times 10^{-5} \times 250 = 6{,}0 \times 10^{-3}\,\text{m} = 6{,}0\,\text{mm}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un serbatoio contiene $V_0 = 100\,\text{L}$ di benzina ($\alpha = 9{,}5 \times 10^{-4}\,\text{K}^{-1}$) a $15\,^\circ\text{C}$. Di quanto aumenta il volume della benzina se la temperatura sale a $35\,^\circ\text{C}$ (trascurando la dilatazione del serbatoio)?</p>`,
      answer: String.raw`$\Delta V = 1{,}9\,\text{L}$.`,
      solution: String.raw`
<p>$\Delta T = 35 - 15 = 20\,\text{K}$. Applichiamo la dilatazione volumica:</p>
$$\Delta V = \alpha V_0 \Delta T = (9{,}5 \times 10^{-4})(100)(20) = 9{,}5 \times 10^{-4} \times 2000 = 1{,}9\,\text{L}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una lastra quadrata di rame ($\lambda = 1{,}7 \times 10^{-5}\,\text{K}^{-1}$) ha lato $L_0 = 1{,}0\,\text{m}$ a $0\,^\circ\text{C}$. Calcola l'aumento di area $\Delta S$ portandola a $100\,^\circ\text{C}$.</p>`,
      answer: String.raw`$\Delta S = 3{,}4 \times 10^{-3}\,\text{m}^2 = 34\,\text{cm}^2$.`,
      solution: String.raw`
<p>$S_0 = 1{,}0\,\text{m}^2$, $\Delta T = 100\,\text{K}$, $\sigma \approx 2\lambda = 3{,}4 \times 10^{-5}\,\text{K}^{-1}$:</p>
$$\Delta S = \sigma S_0 \Delta T = (3{,}4 \times 10^{-5})(1{,}0)(100) = 3{,}4 \times 10^{-3}\,\text{m}^2 = 34\,\text{cm}^2.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un pallone di vetro ($\alpha_{\text{vetro}} = 2{,}7 \times 10^{-5}\,\text{K}^{-1}$) è riempito fino all'orlo con $500\,\text{cm}^3$ di mercurio ($\alpha_{\text{Hg}} = 1{,}8 \times 10^{-4}\,\text{K}^{-1}$) a $20\,^\circ\text{C}$. Quanto mercurio trabocca riscaldando il sistema a $120\,^\circ\text{C}$?</p>`,
      answer: String.raw`$\Delta V_{\text{app}} = 7{,}65\,\text{cm}^3$.`,
      solution: String.raw`
<p>Il mercurio che trabocca è la dilatazione <em>apparente</em> (differenza tra espansione del liquido e del contenitore):</p>
$$\alpha_{\text{app}} = \alpha_{\text{Hg}} - \alpha_{\text{vetro}} = (18 - 2{,}7) \times 10^{-5} = 1{,}53 \times 10^{-4}\,\text{K}^{-1}.$$
<p>Con $V_0 = 500\,\text{cm}^3$ e $\Delta T = 100\,\text{K}$:</p>
$$\Delta V_{\text{app}} = (1{,}53 \times 10^{-4})(500)(100) = 7{,}65\,\text{cm}^3.$$
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una rondella (anello piatto) di ferro possiede un foro circolare centrale di raggio interno $r$ e raggio esterno $R$. Se la rondella viene riscaldata uniformemente di $100\,^\circ\text{C}$, che cosa succede ai raggi $r$ e $R$?</p>`,
      options: [
        { label: "A", text: String.raw`$R$ aumenta e $r$ diminuisce` },
        { label: "B", text: String.raw`$R$ aumenta e $r$ rimane invariato` },
        { label: "C", text: String.raw`Sia $R$ sia $r$ aumentano della stessa frazione percentuale` },
        { label: "D", text: String.raw`Sia $R$ sia $r$ aumentano dello stesso numero di millimetri` },
        { label: "E", text: String.raw`Sia $R$ sia $r$ diminuiscono` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Riscaldando un corpo solido isotropo, tutte le sue dimensioni lineari — incluse quelle di fori o cavità interne — crescono secondo $L = L_0(1 + \lambda\Delta T)$.</p>
<p>Pertanto sia il raggio interno $r$ sia il raggio esterno $R$ aumentano della stessa <em>frazione percentuale</em> $\lambda\Delta T$ (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A e B:</strong> errori intuitivi classici sul comportamento delle cavità riscaldate.</li>
    <li><strong>D:</strong> l'allungamento assoluto $\Delta r = \lambda r\Delta T$ è diverso da $\Delta R = \lambda R\Delta T$ perché $r < R$; è la variazione <em>relativa</em> ad essere uguale!</li>
    <li><strong>E:</strong> i metalli si dilatano riscaldandosi, non si contraggono.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una bottiglia aperta contiene acqua liquida a $1\,^\circ\text{C}$. Se si scalda lentamente l'acqua fino a portarla a $4\,^\circ\text{C}$, che cosa accade al suo volume $V$ e alla sua densità $\rho$?</p>`,
      options: [
        { label: "A", text: String.raw`$V$ aumenta e $\rho$ diminuisce` },
        { label: "B", text: String.raw`$V$ diminuisce e $\rho$ aumenta` },
        { label: "C", text: String.raw`$V$ e $\rho$ rimangono costanti` },
        { label: "D", text: String.raw`$V$ aumenta e $\rho$ aumenta` },
        { label: "E", text: String.raw`$V$ diminuisce e $\rho$ diminuisce` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Per l'<strong>anomalia dell'acqua</strong>, tra $0\,^\circ\text{C}$ e $4\,^\circ\text{C}$ l'acqua si contrae al crescere della temperatura: dunque il volume $V$ <strong>diminuisce</strong>. Poiché la massa $m$ resta costante e $\rho = m/V$, la densità $\rho$ <strong>aumenta</strong> raggiungendo il massimo a $4\,^\circ\text{C}$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> descrive il comportamento normale delle sostanze (valido per l'acqua solo sopra $4\,^\circ\text{C}$).</li>
    <li><strong>C:</strong> ignora la dilatazione termica anomala.</li>
    <li><strong>D e E:</strong> fisicamente impossibili a massa costante ($\rho$ e $V$ sono inversamente proporzionali).</li>
  </ul>
</div>
`
    }
  ]
};
