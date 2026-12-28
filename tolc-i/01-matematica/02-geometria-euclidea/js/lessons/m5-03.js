window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-03"] = {
  id: "m5-03",
  sections: {
    intro: String.raw`
<p>Questa lezione conclusiva unifica l'intera geometria solida e raccoglie le competenze trasversali ad altissimo rendimento nel <strong>TOLC-I</strong>: il <strong>principio di Cavalieri</strong>, il <strong>formulario comparativo unificato</strong> di tutti i solidi, le <strong>leggi di scala tridimensionali ($k, k^2, k^3$)</strong>, le <strong>conversioni di volume e capacità</strong> ($\text{m}^3, \text{dm}^3 = \text{L}, \text{cm}^3 = \text{mL}$) e l'analisi dei <strong>solidi composti e cavi</strong>.</p>
<p>La maggior parte degli errori nei problemi finali del TOLC-I non deriva dal non ricordare una formula isolata, bensì dal sommare erroneamente una faccia interna nella superficie totale di un solido composto, dall'usare un fattore $10$ o $100$ nelle conversioni di $\text{m}^3$, oppure dal confondere $k^2$ e $k^3$ nella similitudine solida.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Enunciare e applicare il <strong>principio di Cavalieri</strong> per confrontare i volumi di solidi retti e obliqui con uguale base e uguale altezza.</li>
  <li>Padroneggiare in un unico colpo d'occhio tutte le formule di $S_l$, $S_t$ e $V$ di prismi, parallelepipedi, cubi, piramidi, cilindri, coni e sfere.</li>
  <li>Applicare le <strong>leggi di scala</strong> tra solidi simili: lunghezze $\times k$, superfici $\times k^2$, volumi (e masse a densità costante) $\times k^3$.</li>
  <li>Convertire senza errori le unità di volume e capacità ($1\text{ m}^3 = 1000\text{ dm}^3 = 1000\text{ L}$; $1\text{ cm}^3 = 1\text{ mL}$).</li>
  <li>Calcolare correttamente la <strong>superficie totale esterna</strong> e il <strong>volume netto</strong> di solidi composti e cavi (ricordando che le aree di giunzione <em>non</em> si contano!).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa lezione integra tutto il percorso di geometria euclidea: in particolare le lezioni <a href="#lesson/m2-03">2.3</a>, <a href="#lesson/m3-04">3.4</a>, <a href="#lesson/m4-01">4.1</a>, <a href="#lesson/m4-02">4.2</a>, <a href="#lesson/m5-01">5.1</a> e <a href="#lesson/m5-02">5.2</a>.</p>
`,
    theory: String.raw`
<h3>1. Il principio di Cavalieri ed equivalenza solida</h3>
<p>Due solidi si dicono <strong>equivalenti</strong> (o equiestesi) se hanno lo <em>stesso volume</em>. Il <strong>principio di Cavalieri</strong> (XVII secolo) fornisce un criterio straordinariamente potente per dimostrarlo senza integrali: <em>se due solidi possono essere disposti in modo che ogni piano parallelo a un piano di riferimento $\alpha$ li tagli secondo sezioni piane aventi la stessa area, allora i due solidi hanno lo stesso volume</em>.</p>
<p>Ecco perché un prisma obliquo ha lo stesso volume di un prisma retto con la stessa area di base e la stessa altezza $h$ (immagina una pila di monete o un mazzo di carte spostato lateralmente: il volume non cambia!), perché qualsiasi piramide (anche obliqua) ha volume $\frac{1}{3}A_b h$, e come abbiamo visto nella lezione 5.2 per la sfera!</p>

<h3>2. Struttura unificata delle formule di superficie e volume</h3>
<p>Anziché memorizzare decine di formule isolate, raggruppa tutti i solidi principali in <strong>tre grandi famiglie</strong>:</p>
<ul>
  <li><strong>Solidi «a sezione costante» (prismi, parallelepipedi, cubi, cilindri):</strong> $V = A_b \cdot h$, $S_l = 2p_b \cdot h$, $S_t = S_l + 2A_b$.</li>
  <li><strong>Solidi «a punta» (piramidi, coni):</strong> $V = \dfrac{1}{3}A_b \cdot h$, $S_l = p_b \cdot a$, $S_t = S_l + A_b$.</li>
  <li><strong>Sfera (simmetria totale):</strong> $S = 4\pi R^2$, $V = \dfrac{4}{3}\pi R^3$.</li>
</ul>
<p>Nota come sostituendo $2p_b = 2\pi r$ ($p_b = \pi r$) e $A_b = \pi r^2$ nelle formule di prisma e piramide si ottengano <em>automaticamente</em> quelle di cilindro e cono!</p>

<h3>3. Similitudine solida e leggi di scala ($k, k^2, k^3$)</h3>
<p>Se due solidi sono <strong>simili</strong> (stessa forma, dimensioni in rapporto costante $k = \dfrac{l_1}{l_2}$):</p>
<ul>
  <li>ogni <strong>lunghezza</strong> (spigolo, altezza, raggio, diagonale, apotema, perimetro) scala come <strong>$k$</strong>;</li>
  <li>ogni <strong>superficie</strong> (area di base, $S_l$, $S_t$) scala come <strong>$k^2$</strong>;</li>
  <li>ogni <strong>volume</strong> (e ogni <strong>massa</strong> a parità di materiale/densità!) scala come <strong>$k^3$</strong>.</li>
</ul>
<p><em>Esempio celebre (legge quadrato–cubo):</em> un modellino in scala $1:10$ ha lunghezza $10$ volte più piccola, vernice necessaria (superficie) $100$ volte più piccola e peso (volume) <strong>$1000$ volte più piccolo</strong>! Questa idea risolve anche numerosi quesiti di fisica del TOLC-I.</p>

<h3>4. Solidi composti e solidi cavi (la regola della «verniciatura»)</h3>
<p>Quando due solidi vengono <em>incollati</em> insieme oppure un solido viene <em>scavato</em> dentro un altro:</p>
<ul>
  <li><strong>Volume:</strong> si comporta in modo additivo/sottrattivo diretto! Composti $\to V_{\text{tot}} = V_1 + V_2$; cavi/scavati $\to V_{\text{netto}} = V_{\text{est}} - V_{\text{cavità}}$.</li>
  <li><strong>Superficie totale esposta:</strong> usa il criterio intuitivo della <strong>verniciatura</strong> — domanda: <em>«quali superfici posso toccare o dipingere con un pennello dall'esterno?»</em>.
    <ul>
      <li>Per due solidi <strong>incollati</strong> lungo una faccia comune di area $A_c$: la faccia sparisce da <em>entrambi</em> i solidi, quindi $S_t = S_{t,1} + S_{t,2} - 2A_c$!</li>
      <li>Per una <strong>cavità</strong> (es. un foro conico o cilindrico praticato dentro un cubo a partire da una faccia superiore aperta di area $A_c$): <em>tutta</em> la parete interna della cavità diventa esposta e si <strong>aggiunge</strong>! Quindi $S_t = S_{t,\text{est}} - A_c + S_{l,\text{cavità}}$!</li>
    </ul>
  </li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Equivalenza tra solidi e principio di Cavalieri</div>
  <p>Due solidi si dicono <strong>equivalenti</strong> quando occupano lo stesso volume ($V_1 = V_2$). Per il <strong>principio di Cavalieri</strong>, se due solidi compresi tra due piani paralleli vengono tagliati da ogni piano parallelo intermedio secondo sezioni piane equivalenti (stessa area), allora i due solidi sono equivalenti.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Solidi simili e fattore di scala</div>
  <p>Due solidi sono <strong>simili</strong> se uno è la copia scalata (ingrandita o ridotta) dell'altro secondo un unico fattore positivo $k$: tutte le lunghezze corrispondenti stanno in rapporto $k$, tutte le superfici in rapporto $k^2$ e tutti i volumi in rapporto $k^3$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Volume e capacità (relazione SI–litri)</div>
  <p>Nel sistema metrico decimale, le unità di <strong>volume</strong> ($\text{m}^3$) variano di un fattore $10^3 = 1000$ per ogni gradino lineare. Il collegamento esatto con la <strong>capacità</strong> in litri ($\text{L}$) è:</p>
  $$1\text{ dm}^3 = 1\text{ L}, \qquad 1\text{ m}^3 = 1000\text{ L}, \qquad 1\text{ cm}^3 = 1\text{ mL} = 10^{-3}\text{ L}.$$
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Conversioni di volume e densità (scala $10^3 = 1000$ per ogni gradino!)</div>
  $$1\text{ m}^3 = 10^3\text{ dm}^3 = 10^6\text{ cm}^3 = 10^9\text{ mm}^3$$
  $$1\text{ m}^3 = 1000\text{ L}, \qquad 1\text{ dm}^3 = 1\text{ L}, \qquad 1\text{ cm}^3 = 1\text{ mL}$$
  <p><em>Relazione massa–densità–volume (frequente nei problemi TOLC-I):</em> $m = \rho \cdot V$ (ricorda: acqua pura $\rho \approx 1\text{ kg/dm}^3 = 1\text{ g/cm}^3 = 1000\text{ kg/m}^3$).</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Leggi di scala tra solidi simili ($k = l_1 / l_2$) e solidi composti</div>
  $$\frac{l_1}{l_2} = k, \qquad \frac{S_1}{S_2} = k^2, \qquad \frac{V_1}{V_2} = k^3, \qquad \frac{m_1}{m_2} = k^3 \text{ (stessa densità)}$$
  $$\text{Solidi uniti (area comune } A_c\text{):}\quad V = V_1 + V_2, \qquad S_t = S_{t,1} + S_{t,2} - 2A_c$$
  $$\text{Solido scavato (apertura } A_c\text{):}\quad V = V_{\text{est}} - V_{\text{cav}}, \qquad S_t = S_{t,\text{est}} - A_c + S_{l,\text{cav}}$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Solido</th>
        <th>Superficie laterale $S_l$</th>
        <th>Superficie totale $S_t$</th>
        <th>Volume $V$</th>
        <th>Formula chiave / nota</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Prisma retto</strong></td>
        <td>$2p_b \cdot h$</td>
        <td>$S_l + 2A_b$</td>
        <td>$A_b \cdot h$</td>
        <td>Eulero: $V-S+F=2$</td>
      </tr>
      <tr>
        <td><strong>Parallelepipedo rett.</strong></td>
        <td>$2(a+b)c$</td>
        <td>$2(ab+ac+bc)$</td>
        <td>$abc$</td>
        <td>$D = \sqrt{a^2+b^2+c^2}$</td>
      </tr>
      <tr>
        <td><strong>Cubo</strong></td>
        <td>$4l^2$</td>
        <td>$6l^2$</td>
        <td>$l^3$</td>
        <td>$d_f = l\sqrt{2}$, $D = l\sqrt{3}$</td>
      </tr>
      <tr>
        <td><strong>Piramide retta</strong></td>
        <td>$p_b \cdot a$</td>
        <td>$S_l + A_b$</td>
        <td>$\frac{1}{3}A_b \cdot h$</td>
        <td>$a^2 = h^2 + r_b^2$</td>
      </tr>
      <tr>
        <td><strong>Tetraedro regolare</strong></td>
        <td>$\frac{3\sqrt{3}}{4}l^2$</td>
        <td>$l^2\sqrt{3}$</td>
        <td>$\frac{\sqrt{2}}{12}l^3$</td>
        <td>$h = \frac{l\sqrt{6}}{3}$</td>
      </tr>
      <tr>
        <td><strong>Cilindro retto</strong></td>
        <td>$2\pi r h$</td>
        <td>$2\pi r(h+r)$</td>
        <td>$\pi r^2 h$</td>
        <td>Equilatero: $h = 2r$</td>
      </tr>
      <tr>
        <td><strong>Cono retto</strong></td>
        <td>$\pi r a$</td>
        <td>$\pi r(a+r)$</td>
        <td>$\frac{1}{3}\pi r^2 h$</td>
        <td>Equilatero: $a = 2r$</td>
      </tr>
      <tr>
        <td><strong>Sfera</strong></td>
        <td>—</td>
        <td>$4\pi R^2$</td>
        <td>$\frac{4}{3}\pi R^3$</td>
        <td>Semisfera chiusa: $S_t = 3\pi R^2$</td>
      </tr>
      <tr>
        <td><strong>Tronco (pir./cono)</strong></td>
        <td>$(p_B+p_b)a_t$ / $\pi(R+r)a_t$</td>
        <td>$S_l + A_B + A_b$</td>
        <td>$\frac{H}{3}(A_B+A_b+\sqrt{A_B A_b})$</td>
        <td>$a_t = \sqrt{H^2 + (r_B - r_b)^2}$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Variazione del rapporto $S/V$ al crescere della scala $k$</div>
  <p>Consideriamo un solido qualsiasi di superficie $S_0$ e volume $V_0$, e ingrandiamolo uniformemente di un fattore lineare $k \gt 0$.</p>
  <ol>
    <li>La nuova superficie è $S(k) = k^2 S_0$ e il nuovo volume è $V(k) = k^3 V_0$.</li>
    <li>Il rapporto superficie/volume scala quindi in modo <strong>inversamente proporzionale a $k$</strong>:
    $$\frac{S(k)}{V(k)} = \frac{k^2 S_0}{k^3 V_0} = \frac{1}{k} \cdot \frac{S_0}{V_0}.$$</li>
    <li><em>Significato fisico/biologico:</em> oggetti più grandi (es. $k = 2$) hanno volume $8$ volte maggiore ma superficie solo $4$ volte maggiore, quindi disperdono meno calore per unità di massa; al contrario, particelle molto piccole o goccioline finissime hanno un rapporto $S/V$ enorme! $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché scavando un foro cilindrico passante in un cubo la superficie totale può addirittura AUMENTARE</div>
  <p>Consideriamo un cubo di lato $l$ ($S_{t,\text{cubo}} = 6l^2$) nel quale pratichiamo un foro cilindrico passante verticale di raggio $r$ (con $2r \lt l$) e altezza $h = l$.</p>
  <ol>
    <li>Togliendo i due tappi circolari sulle facce superiore e inferiore, si perde un'area pari a $2\pi r^2$.</li>
    <li>Si crea però l'intera parete interna cilindrica di area $S_{l,\text{cil}} = 2\pi r l$.</li>
    <li>La superficie totale esposta è dunque:
    $$S_{\text{tot}} = 6l^2 - 2\pi r^2 + 2\pi r l = 6l^2 + 2\pi r(l - r).$$</li>
    <li>Poiché $2r \lt l$, abbiamo $l - r \gt 0$ sempre! Quindi $2\pi r(l - r) \gt 0$: la superficie totale del cubo forato è <strong>sempre strettamente maggiore</strong> di quella del cubo pieno, anche se il suo volume è diminuito di $\pi r^2 l$! $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Vasca a parallelepipedo: capacità in litri e conversioni</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un acquario a forma di parallelepipedo rettangolo ha dimensioni interne $80\text{ cm} \times 40\text{ cm} \times 50\text{ cm}$ (aperto superiormente). Quanti <strong>litri</strong> d'acqua contiene quando è riempito fino a $5\text{ cm}$ dal bordo superiore? Quanti $\text{m}^2$ di vetro servono per costruirlo?</p>
    <ol class="step-list">
      <li><strong>Conversione preventiva in decimetri ($\text{dm}$):</strong> poiché $1\text{ dm}^3 = 1\text{ L}$, è comodissimo lavorare in $\text{dm}$! Dimensioni: $8\text{ dm} \times 4\text{ dm} \times 5\text{ dm}$. Livello acqua: $h_{\text{acqua}} = 50 - 5 = 45\text{ cm} = 4{,}5\text{ dm}$.</li>
      <li><strong>Capacità in litri:</strong> $V = 8 \times 4 \times 4{,}5 = 144\text{ dm}^3 = 144\text{ L}$.</li>
      <li><strong>Superficie del vetro (senza coperchio!):</strong> $1$ base inferiore più $4$ pareti laterali:
      $$S = (8 \cdot 4) + 2(8 + 4)\cdot 5 = 32 + 120 = 152\text{ dm}^2 = 1{,}52\text{ m}^2.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Solido composto: capsula (cilindro + due semisfere)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un serbatoio a forma di capsula è composto da un cilindro circolare retto di raggio $r = 3\text{ m}$ e altezza $h = 8\text{ m}$, chiuso alle due estremità da due semisfere dello stesso raggio $r = 3\text{ m}$. Calcola il volume totale (in $\text{m}^3$ e in $\text{L}$ in funzione di $\pi$) e la superficie totale esterna da verniciare.</p>
    <ol class="step-list">
      <li><strong>Trucco di composizione:</strong> le due semisfere agli estremi formano insieme <strong>una sfera intera</strong> di raggio $r = 3\text{ m}$, e i due cerchi di giunzione tra cilindro e semisfere sono <em>interni</em> (non si contano nella superficie esterna!).</li>
      <li><strong>Volume totale:</strong>
      $$V = V_{\text{cil}} + V_{\text{sfera}} = \pi r^2 h + \frac{4}{3}\pi r^3 = \pi(9)(8) + \frac{4}{3}\pi(27) = 72\pi + 36\pi = 108\pi\text{ m}^3 = 108\,000\pi\text{ L}.$$</li>
      <li><strong>Superficie esterna totale:</strong> solo superficie laterale del cilindro $+$ superficie della sfera intera!
      $$S_t = 2\pi r h + 4\pi r^2 = 2\pi(3)(8) + 4\pi(9) = 48\pi + 36\pi = 84\pi\text{ m}^2.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Silo composto: cubo sormontato da piramide quadrangolare regolare</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un monumento è costituito da un cubo di spigolo $l = 6\text{ m}$ sormontato esattamente da una piramide quadrangolare regolare avente la stessa base del cubo e altezza $h_p = 4\text{ m}$. Calcola il volume complessivo e la superficie esposta (escludendo la faccia inferiore appoggiata al suolo).</p>
    <ol class="step-list">
      <li><strong>Volume totale:</strong> $V_{\text{cubo}} = 6^3 = 216\text{ m}^3$; $V_{\text{pir}} = \frac{1}{3}\cdot 6^2 \cdot 4 = 48\text{ m}^3$. Totale: $V = 216 + 48 = 264\text{ m}^3$.</li>
      <li><strong>Apotema della piramide:</strong> apotema di base $r_b = \frac{6}{2} = 3\text{ m}$, altezza $h_p = 4\text{ m}$ (terna $(3, 4, 5)$!): $a = 5\text{ m}$.</li>
      <li><strong>Superficie esposta (regola della verniciatura!):</strong>
        <ul>
          <li>Del cubo restano esposte soltanto le <strong>$4$ facce laterali</strong> (la base inferiore è a terra, quella superiore è coperta dalla piramide!): $S_{l,\text{cubo}} = 4 \times 6^2 = 144\text{ m}^2$.</li>
          <li>Della piramide è esposta la sola superficie laterale: $S_{l,\text{pir}} = p_b \cdot a = 12 \times 5 = 60\text{ m}^2$.</li>
        </ul>
      </li>
      <li><strong>Totale superficie esposta:</strong> $144 + 60 = 204\text{ m}^2$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 230" width="700" height="230" role="img" aria-label="Solido composto capsula e confronto visivo delle leggi di scala k, k^2, k^3">
    <!-- Left panel: Capsule (cylinder + 2 hemispheres) -->
    <rect x="16" y="16" width="320" height="198" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Solido composto: capsula (r, h)</text>
    <!-- Horizontal capsule: cylinder x=112..240 (h=128), y=80..156 (r=38), center y=118 -->
    <!-- Outer silhouette fill -->
    <path d="M 112,80 L 240,80 A 38,38 0 0 1 240,156 L 112,156 A 38,38 0 0 1 112,80 Z" fill="#58a6ff" fill-opacity="0.12" stroke="#58a6ff" stroke-width="2.3"></path>
    <!-- Internal hidden junction ellipses (NOT counted in surface area!) -->
    <ellipse cx="112" cy="118" rx="11" ry="38" fill="none" stroke="#f78166" stroke-width="1.6" stroke-dasharray="4,3"></ellipse>
    <ellipse cx="240" cy="118" rx="11" ry="38" fill="none" stroke="#f78166" stroke-width="1.6" stroke-dasharray="4,3"></ellipse>
    <!-- Radius & height indicators -->
    <line x1="112" y1="118" x2="74" y2="118" stroke="#3fb950" stroke-width="2"></line>
    <line x1="112" y1="173" x2="240" y2="173" stroke="#e3b341" stroke-width="1.8"></line>
    <line x1="112" y1="168" x2="112" y2="178" stroke="#e3b341" stroke-width="1.8"></line>
    <line x1="240" y1="168" x2="240" y2="178" stroke="#e3b341" stroke-width="1.8"></line>
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">
      <text x="93" y="112" fill="#3fb950" text-anchor="middle">r</text>
      <text x="176" y="169" fill="#e3b341" text-anchor="middle">h</text>
      <text x="176" y="69" fill="#f78166" font-size="10.8" text-anchor="middle">Giunzioni interne escluse da S_t!</text>
    </g>
    <text x="176" y="198" font-family="system-ui, sans-serif" font-size="11.2" fill="#9aa4b2" text-anchor="middle">S_t = 2πrh + 4πr²  ·  V = πr²h + (4/3)πr³</text>

    <!-- Right panel: Scaling laws k, k^2, k^3 visual bar chart -->
    <rect x="364" y="16" width="320" height="198" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Leggi di scala per k = 2 (raddoppio)</text>
    <!-- Baseline y = 172 -->
    <line x1="394" y1="172" x2="656" y2="172" stroke="#444c56" stroke-width="1.8"></line>
    <!-- Bars: max height = 104 for 8x -> 1x=13px, 2x=26px, 4x=52px, 8x=104px -->
    <rect x="406" y="159" width="42" height="13" rx="3" fill="#9aa4b2"></rect>
    <rect x="470" y="146" width="42" height="26" rx="3" fill="#39c5cf"></rect>
    <rect x="534" y="120" width="42" height="52" rx="3" fill="#58a6ff"></rect>
    <rect x="598" y="68" width="42" height="104" rx="3" fill="#e3b341"></rect>
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" text-anchor="middle">
      <text x="427" y="153" fill="#9aa4b2">1×</text>
      <text x="491" y="140" fill="#39c5cf">2× (k)</text>
      <text x="555" y="114" fill="#58a6ff">4× (k²)</text>
      <text x="619" y="62" fill="#e3b341">8× (k³)</text>
      <text x="427" y="189" fill="#9aa4b2" font-size="10.8">Originale</text>
      <text x="491" y="189" fill="#39c5cf" font-size="10.8">Lunghezza</text>
      <text x="555" y="189" fill="#58a6ff" font-size="10.8">Superficie</text>
      <text x="619" y="189" fill="#e3b341" font-size="10.8">Volume</text>
    </g>
    <text x="524" y="206" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Aumenti: lunghezza +100% · area +300% · volume +700%</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: nella capsula le due basi circolari interne si elidono nella superficie esterna esposta. A destra: effetto del raddoppio delle dimensioni ($k = 2$) su lunghezze ($2\times$), aree ($4\times$) e volumi ($8\times$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Convertire $\text{m}^3$ in $\text{cm}^3$ moltiplicando per $100$ o $10\,000$ invece di $1\,000\,000$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $1\text{ m}^3 = 100\text{ dm}^3$ oppure $1\text{ m}^3 = 100\text{ cm}^3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un cubo di lato $1\text{ m} = 10\text{ dm} = 100\text{ cm}$ ha volume $10^3 = 1000\text{ dm}^3$ e $100^3 = 1\,000\,000\text{ cm}^3$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre il fattore <strong>$10^3 = 1000$</strong> per ogni gradino di volume: $1\text{ m}^3 = 1000\text{ dm}^3 = 1000\text{ L}$; $1\text{ dm}^3 = 1000\text{ cm}^3 = 1000\text{ mL}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sommare direttamente $S_{t,1} + S_{t,2}$ per due solidi uniti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> incollare un cono sopra un cilindro di uguale raggio e calcolare $S_t = S_{t,\text{cil}} + S_{t,\text{cono}}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> così facendo si contano <em>due facce circolari nascoste</em> all'interno del solido!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> applica sempre la regola della verniciatura: $S_t = A_{b,\text{cil}} + S_{l,\text{cil}} + S_{l,\text{cono}} = S_{t,1} + S_{t,2} - 2A_c$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Sottrarre la superficie della cavità in un solido scavato</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Scavo una cavità conica in un cilindro, quindi sia il volume sia la superficie totale diminuiscono».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> solo il <em>volume</em> diminuisce! Nella superficie si perde il cerchio superiore ($\pi r^2$) ma si espone l'intera parete conica interna ($\pi r a$), con $a \gt r$, quindi la superficie totale <strong>aumenta</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per un solido scavato, usa $V = V_{\text{est}} - V_{\text{cav}}$ ma $S_t = S_{t,\text{est}} - A_{\text{apertura}} + S_{l,\text{cavità}}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere $k^3$ con $k^2$ (o $3k$) nei problemi di scala di peso/capacità</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Una statua di bronzo alta il triplo pesa $3$ volte (o $9$ volte) di più della copia piccola».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> a parità di materiale (densità $\rho$), la massa è proporzionale al <strong>volume</strong>, che scala come il <em>cubo</em> del rapporto lineare!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> se la statua è alta $k = 3$ volte tanto, pesa $3^3 = \mathbf{27}$ volte tanto!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Principio di Cavalieri:</strong> sezioni equivalenti alla stessa quota $\Rightarrow$ solidi equivalenti ($V_1 = V_2$, anche per solidi obliqui!).</li>
    <li><strong>Famiglie di volumi:</strong> prismi/cilindri $= A_b h$; piramidi/coni $= \frac{1}{3}A_b h$; sfera $= \frac{4}{3}\pi R^3$.</li>
    <li><strong>Similitudine solida:</strong> lunghezze $\times k$, superfici $\times k^2$, volumi e masse (stessa densità) $\times k^3$.</li>
    <li><strong>Conversioni volume–capacità:</strong> fattore <strong>$1000$</strong> per gradino; $1\text{ m}^3 = 1000\text{ L}$, $1\text{ dm}^3 = 1\text{ L}$, $1\text{ cm}^3 = 1\text{ mL}$.</li>
    <li><strong>Solidi composti:</strong> $V = V_1 + V_2$, $S_t = S_{t,1} + S_{t,2} - 2A_c$ (togli entrambe le facce interne).</li>
    <li><strong>Solidi scavati:</strong> $V = V_{\text{est}} - V_{\text{cav}}$, $S_t = S_{t,\text{est}} - A_{\text{apertura}} + S_{l,\text{cavità}}$ (la parete interna si <em>somma</em>!).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Esegui le seguenti conversioni di volume e capacità ed esprimi la somma totale in <strong>litri</strong> ($\text{L}$):</p><p>$$0{,}25\text{ m}^3 + 45\text{ dm}^3 + 5000\text{ cm}^3 + 2000\text{ mL}$$</p>`,
      answer: String.raw`$302\text{ L}$.`,
      solution: String.raw`
<ul>
  <li>$0{,}25\text{ m}^3 = 0{,}25 \times 1000 = 250\text{ L}$.</li>
  <li>$45\text{ dm}^3 = 45\text{ L}$.</li>
  <li>$5000\text{ cm}^3 = 5\text{ dm}^3 = 5\text{ L}$.</li>
  <li>$2000\text{ mL} = 2\text{ L}$.</li>
</ul>
<p>Somma totale: $250 + 45 + 5 + 2 = 302\text{ L}$.</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Due solidi simili hanno volumi $V_1 = 27\text{ cm}^3$ e $V_2 = 125\text{ cm}^3$. Calcola il rapporto di similitudine lineare $k = l_1 / l_2$ e l'area della superficie totale del secondo solido sapendo che la superficie totale del primo è $S_1 = 54\text{ cm}^2$.</p>`,
      answer: String.raw`$k = \dfrac{3}{5}$; $S_2 = 150\text{ cm}^2$.`,
      solution: String.raw`
<ol>
  <li>Dal rapporto dei volumi ricaviamo $k = \sqrt[3]{\dfrac{V_1}{V_2}} = \sqrt[3]{\dfrac{27}{125}} = \dfrac{3}{5}$.</li>
  <li>Il rapporto delle superfici è $k^2 = \left(\dfrac{3}{5}\right)^2 = \dfrac{9}{25}$.</li>
  <li>Quindi $\dfrac{S_1}{S_2} = \dfrac{9}{25} \implies S_2 = S_1 \cdot \dfrac{25}{9} = 54 \cdot \dfrac{25}{9} = 6 \times 25 = 150\text{ cm}^2$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una matita cilindrica è composta da un cilindro circolare retto di raggio $r = 3\text{ cm}$ e altezza $h_1 = 10\text{ cm}$ sormontato su una base da un cono retto dello stesso raggio $r = 3\text{ cm}$ e altezza $h_2 = 4\text{ cm}$. Calcola il <strong>volume</strong> e la <strong>superficie totale esterna</strong> del solido composto.</p>`,
      answer: String.raw`$V = 102\pi\text{ cm}^3$; $S_t = 84\pi\text{ cm}^2$.`,
      solution: String.raw`
<ol>
  <li><strong>Volume totale:</strong>
  $$V = \pi r^2 h_1 + \frac{1}{3}\pi r^2 h_2 = \pi(9)(10) + \frac{1}{3}\pi(9)(4) = 90\pi + 12\pi = 102\pi\text{ cm}^3.$$</li>
  <li><strong>Apotema del cono (terna $(3, 4, 5)$):</strong> $a = \sqrt{3^2 + 4^2} = 5\text{ cm}$.</li>
  <li><strong>Superficie totale esterna:</strong> restano esposti la base inferiore del cilindro, la superficie laterale del cilindro e la superficie laterale del cono:
  $$S_t = \pi r^2 + 2\pi r h_1 + \pi r a = 9\pi + 60\pi + 15\pi = 84\pi\text{ cm}^2.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Da un cilindro circolare retto di raggio $r = 6\text{ cm}$ e altezza $h = 8\text{ cm}$ si scava una cavità conica avente per base la base superiore del cilindro e per altezza l'intera altezza del cilindro. Calcola il <strong>volume residuo</strong> e la <strong>superficie totale</strong> del solido cavo ottenuto.</p>`,
      answer: String.raw`$V = 192\pi\text{ cm}^3$; $S_t = 192\pi\text{ cm}^2$.`,
      solution: String.raw`
<ol>
  <li><strong>Volume residuo:</strong> cilindro meno cono (che è $\frac{1}{3}$ del cilindro, quindi restano i $\frac{2}{3}$!):
  $$V = \frac{2}{3}\pi r^2 h = \frac{2}{3}\pi(36)(8) = 192\pi\text{ cm}^3.$$</li>
  <li><strong>Apotema del cono scavato (terna $(6, 8, 10)$):</strong> $a = \sqrt{6^2 + 8^2} = 10\text{ cm}$.</li>
  <li><strong>Superficie totale esposta:</strong> base inferiore del cilindro $+$ superficie laterale esterna del cilindro $+$ superficie laterale <em>interna</em> del cono:
  $$S_t = \pi r^2 + 2\pi r h + \pi r a = 36\pi + 96\pi + 60\pi = 192\pi\text{ cm}^2.$$</li>
  <li>(Nota: rispetto al cilindro pieno, la cui superficie totale era $168\pi\text{ cm}^2$, lo scavo ha <em>aumentato</em> la superficie esposta di $60\pi - 36\pi = 24\pi\text{ cm}^2$!)</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un modellino in scala $1 : 20$ di una statua è realizzato con lo stesso identico bronzo della statua reale. Sapendo che il modellino pesa $2\text{ kg}$, quanto pesa la statua reale (in <strong>tonnellate</strong>, dove $1\text{ t} = 1000\text{ kg}$)?</p>`,
      options: [
        { label: "A", text: String.raw`$0{,}04\text{ t}$` },
        { label: "B", text: String.raw`$0{,}8\text{ t}$` },
        { label: "C", text: String.raw`$4\text{ t}$` },
        { label: "D", text: String.raw`$16\text{ t}$` },
        { label: "E", text: String.raw`$160\text{ t}$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Il rapporto lineare tra la statua reale e il modellino è $k = 20$. Poiché il materiale (densità) è lo stesso, la massa è proporzionale al <strong>volume</strong>, che scala con $k^3$:</p>
$$k^3 = 20^3 = 8000.$$
<p>Quindi la massa della statua reale è:</p>
$$m = 2\text{ kg} \times 8000 = 16\,000\text{ kg} = 16\text{ t}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($0{,}04\text{ t} = 40\text{ kg}$):</strong> usa il rapporto lineare $k = 20$ ($2 \times 20$).</li>
    <li><strong>B ($0{,}8\text{ t} = 800\text{ kg}$):</strong> usa il rapporto superficiale $k^2 = 400$ ($2 \times 400$)!</li>
    <li><strong>C ($4\text{ t}$):</strong> errore di potenza su $20^3$.</li>
    <li><strong>E ($160\text{ t}$):</strong> errore di uno zero nella conversione da $\text{kg}$ a tonnellate.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Da un cubo di spigolo $5\text{ cm}$ viene praticato un <strong>foro cilindrico passante</strong> verticale di raggio $1\text{ cm}$ che attraversa il cubo dalla faccia superiore a quella inferiore. Come cambia la <strong>superficie totale</strong> del cubo forato rispetto a quella del cubo pieno?</p>`,
      options: [
        { label: "A", text: String.raw`Diminuisce di $2\pi\text{ cm}^2$.` },
        { label: "B", text: String.raw`Rimane invariata.` },
        { label: "C", text: String.raw`Aumenta di $8\pi\text{ cm}^2$.` },
        { label: "D", text: String.raw`Aumenta di $10\pi\text{ cm}^2$.` },
        { label: "E", text: String.raw`Aumenta di $12\pi\text{ cm}^2$.` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Calcoliamo la variazione netta della superficie esposta ($\Delta S = S_{\text{aggiunta}} - S_{\text{rimossa}}$):</p>
<ul>
  <li><strong>Superficie rimossa:</strong> i due cerchi di raggio $r = 1\text{ cm}$ sulle facce superiore e inferiore:
  $$S_{\text{rimossa}} = 2 \cdot \pi r^2 = 2\pi(1^2) = 2\pi\text{ cm}^2.$$</li>
  <li><strong>Superficie aggiunta:</strong> la parete laterale interna del cilindro (raggio $r = 1\text{ cm}$, altezza $h = 5\text{ cm}$):
  $$S_{\text{aggiunta}} = 2\pi r h = 2\pi(1)(5) = 10\pi\text{ cm}^2.$$</li>
</ul>
<p>La variazione netta è quindi:</p>
$$\Delta S = 10\pi - 2\pi = +8\pi\text{ cm}^2 \quad (\text{la superficie \textbf{aumenta} di } 8\pi\text{ cm}^2).$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (diminuisce di $2\pi$):</strong> conta soltanto i due cerchi rimossi, dimenticando la parete interna del foro!</li>
    <li><strong>D (aumenta di $10\pi$):</strong> conta la parete interna del foro, dimenticando di sottrarre i due cerchi aperti!</li>
    <li><strong>E (aumenta di $12\pi$):</strong> <em>somma</em> erroneamente $10\pi + 2\pi$ invece di sottrarre $2\pi$.</li>
    <li><strong>B (rimane invariata):</strong> errata, perché $2\pi r(h - r) = 8\pi \neq 0$.</li>
  </ul>
</div>
`
    }
  ]
};
