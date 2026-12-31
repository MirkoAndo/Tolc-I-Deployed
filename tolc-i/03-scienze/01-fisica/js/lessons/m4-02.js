window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-02"] = {
  id: "m4-02",
  sections: {
    intro: String.raw`
<p>Una cannuccia immersa in un bicchiere d'acqua appare «spezzata»; il fondo di una piscina sembra più vicino di quanto sia realmente; la luce viaggia intrappolata per chilometri dentro sottili fili di vetro (le <strong>fibre ottiche</strong>). Tutti questi fenomeni nascono dal fatto che la luce cambia velocità — e quindi direzione — quando passa da un mezzo trasparente a un altro: è la <strong>rifrazione</strong>.</p>
<p>In questa lezione definiamo l'<strong>indice di rifrazione $n = c/v$</strong>, enunciamo la <strong>legge di Snell-Cartesio</strong>, chiariamo quali grandezze dell'onda luminosa cambiano nel passaggio tra due mezzi (<em>velocità e lunghezza d'onda sì, frequenza mai!</em>) e studiamo la <strong>riflessione totale interna</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire l'<strong>indice di rifrazione assoluto</strong> ($n = c/v \ge 1$) e collegarlo alla variazione di velocità e lunghezza d'onda ($\lambda' = \lambda_0/n$).</li>
  <li>Applicare la <strong>legge di Snell</strong> ($n_1\sin\theta_1 = n_2\sin\theta_2$) per stabilire se il raggio si <em>avvicina</em> o si <em>allontana</em> dalla normale.</li>
  <li>Calcolare l'<strong>angolo limite</strong> ($\sin\theta_L = n_2/n_1$) e indicare le due condizioni indispensabili per la <strong>riflessione totale</strong>.</li>
  <li>Spiegare la <strong>profondità apparente</strong> e applicazioni come fibre ottiche, miraggi e brillantezza del diamante.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamato da 4.1: concetto di raggio luminoso, normale alla superficie, leggi della riflessione. Utili i valori di $\sin$ degli angoli notevoli.</p>
`,
    theory: String.raw`
<h3>1. Indice di rifrazione e passaggio tra mezzi</h3>
<p>Nel vuoto la luce viaggia alla massima velocità possibile in natura: $c \approx 3{,}00 \times 10^8\,\text{m/s}$. In qualunque mezzo trasparente (aria, acqua, vetro, diamante) la luce viaggia a una velocità minore $v < c$. Si definisce <strong>indice di rifrazione assoluto</strong> del mezzo il numero adimensionale $n = \dfrac{c}{v} \ge 1$. Un mezzo con indice $n$ maggiore si dice <em>otticamente più denso</em> (più rifrangente).</p>
<p>Quando la luce passa da un mezzo $1$ a un mezzo $2$, la <strong>frequenza $f$ rimane rigorosamente invariata</strong> (è fissata dalla sorgente e determina il colore intrinseco della radiazione!). Poiché $v = \lambda f$, se la velocità diminuisce ($n$ aumenta), diminuisce nella stessa proporzione anche la <strong>lunghezza d'onda</strong>: $\lambda = \lambda_0 / n$.</p>

<h3>2. La legge di Snell-Cartesio</h3>
<p>Quando un raggio incide obliquamente sull'interfaccia tra due mezzi con indici $n_1$ e $n_2$, oltre a una parte riflessa, una parte entra nel secondo mezzo venendo deviata secondo la <strong>legge di Snell</strong>: <strong>$n_1\sin\theta_1 = n_2\sin\theta_2$</strong> (angoli misurati sempre rispetto alla <em>normale</em>!). Da questa relazione discendono tre regole immediate:</p>
<ul>
  <li>Da un mezzo meno rifrangente a uno <strong>più rifrangente</strong> ($n_2 > n_1$, es. aria $\to$ vetro): $\sin\theta_2 < \sin\theta_1 \implies$ il raggio si <strong>avvicina alla normale</strong> ($\theta_2 < \theta_1$).</li>
  <li>Da un mezzo più rifrangente a uno <strong>meno rifrangente</strong> ($n_2 < n_1$, es. acqua $\to$ aria): il raggio si <strong>allontana dalla normale</strong> ($\theta_2 > \theta_1$).</li>
  <li>Incidenza <strong>perpendicolare</strong> ($\theta_1 = 0^\circ$): non c'è deviazione ($\theta_2 = 0^\circ$), ma cambiano comunque velocità e lunghezza d'onda!</li>
</ul>

<h3>3. Angolo limite e riflessione totale interna</h3>
<p>Nel passaggio da un mezzo <em>più rifrangente</em> a uno <em>meno rifrangente</em> ($n_1 > n_2$), aumentando $\theta_1$ l'angolo rifratto $\theta_2$ cresce più rapidamente fino a raggiungere $90^\circ$ (il raggio striscia lungo la superficie). Il valore corrispondente di $\theta_1$ è l'<strong>angolo limite</strong> $\theta_L$, dato da $\sin\theta_L = \dfrac{n_2}{n_1}$.</p>
<p>Se $\theta_1 > \theta_L$, il raggio <strong>non può più uscire</strong> nel secondo mezzo e viene riflesso al $100\%$ all'interno del primo: è la <strong>riflessione totale interna</strong>. Essa richiede <em>obbligatoriamente due condizioni</em>: (1) luce proveniente dal mezzo con indice <strong>maggiore</strong> ($n_1 > n_2$); (2) angolo di incidenza superiore all'angolo limite ($\theta_1 > \theta_L$). È il principio delle <strong>fibre ottiche</strong> (core a $n$ alto, cladding a $n$ basso), dei prismi nei binocoli e della brillantezza del diamante ($n \approx 2{,}42 \implies \theta_L \approx 24{,}4^\circ$).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Indice di rifrazione assoluto ($n$)</div>
  <p>L'<strong>indice di rifrazione assoluto</strong> di un mezzo trasparente è il rapporto adimensionale $n = \dfrac{c}{v}$, dove $c \approx 3{,}00 \times 10^8\,\text{m/s}$ è la velocità della luce nel vuoto e $v$ la sua velocità nel mezzo. Vale sempre $n \ge 1$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Legge di Snell-Cartesio</div>
  <p>Il raggio incidente, la normale e il raggio rifratto giacciono nello stesso piano e soddisfano $n_1\sin\theta_1 = n_2\sin\theta_2$, dove $\theta_1$ e $\theta_2$ sono gli angoli formati con la normale nei due mezzi di indici $n_1$ e $n_2$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Angolo limite ($\theta_L$) e riflessione totale</div>
  <p>Nel passaggio da un mezzo di indice $n_1$ a uno di indice $n_2 < n_1$, l'<strong>angolo limite</strong> $\theta_L$ è l'angolo di incidenza per cui il raggio rifratto emerge a $\theta_2 = 90^\circ$: $\sin\theta_L = \dfrac{n_2}{n_1}$. Per $\theta_1 > \theta_L$ si ha <strong>riflessione totale interna</strong>.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule della rifrazione e indici tipici</div>
  <ul>
    <li><strong>Indice di rifrazione:</strong> $n = \dfrac{c}{v} = \dfrac{\lambda_0}{\lambda}$ (con $f = \text{cost}$).</li>
    <li><strong>Legge di Snell:</strong> $n_1\sin\theta_1 = n_2\sin\theta_2 \iff \dfrac{\sin\theta_1}{\sin\theta_2} = \dfrac{n_2}{n_1} = \dfrac{v_1}{v_2} = \dfrac{\lambda_1}{\lambda_2}$.</li>
    <li><strong>Angolo limite (solo se $n_1 > n_2$):</strong> $\sin\theta_L = \dfrac{n_2}{n_1}$.</li>
    <li><strong>Profondità apparente</strong> (osservazione quasi perpendicolare dall'aria in acqua): $h_{\text{app}} \approx \dfrac{h_{\text{reale}}}{n}$ (es. una piscina profonda $2\,\text{m}$ appare profonda $2/1{,}33 \approx 1{,}5\,\text{m}$).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Mezzo</th>
        <th class="center">Indice $n$ (tipico)</th>
        <th class="center">Velocità $v$</th>
        <th class="center">$\theta_L$ verso aria ($n_2 \approx 1$)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Vuoto</td><td class="center">$1{,}000$</td><td class="center">$c = 3{,}00 \times 10^8\,\text{m/s}$</td><td class="center">—</td></tr>
      <tr><td>Aria (STP)</td><td class="center">$\approx 1{,}0003 \approx 1$</td><td class="center">$\approx c$</td><td class="center">—</td></tr>
      <tr><td>Acqua</td><td class="center">$1{,}33$ ($4/3$)</td><td class="center">$2{,}25 \times 10^8\,\text{m/s}$</td><td class="center">$\approx 48{,}6^\circ$</td></tr>
      <tr><td>Vetro crown</td><td class="center">$1{,}50$ ($3/2$)</td><td class="center">$2{,}00 \times 10^8\,\text{m/s}$</td><td class="center">$\approx 41{,}8^\circ$</td></tr>
      <tr><td>Diamante</td><td class="center">$2{,}42$</td><td class="center">$1{,}24 \times 10^8\,\text{m/s}$</td><td class="center">$\approx 24{,}4^\circ$</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Invarianza della frequenza e legge $\lambda = \lambda_0 / n$</div>
  <p>I fronti d'onda luminosi arrivano sulla superficie di separazione tra aria e vetro alla frequenza $f$ (numero di creste al secondo). Affinché l'onda sia continua lungo l'interfaccia senza accumulo né sparizione di creste, il numero di creste che attraversano la superficie al secondo nel vetro deve essere esattamente uguale a quello nell'aria: quindi $f_2 = f_1 = f$.</p>
  <p>Dalla relazione generale delle onde $v = \lambda f$, nel vuoto vale $c = \lambda_0 f$ e nel mezzo $v = \lambda f$. Dividendo membro a membro:</p>
  $$\frac{c}{v} = \frac{\lambda_0 f}{\lambda f} = \frac{\lambda_0}{\lambda} \implies n = \frac{\lambda_0}{\lambda} \implies \lambda = \frac{\lambda_0}{n}. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Condizione dell'angolo limite</div>
  <p>Applichiamo la legge di Snell $n_1\sin\theta_1 = n_2\sin\theta_2$ imponendo il caso estremo di emergenza radente $\theta_2 = 90^\circ$ ($\sin 90^\circ = 1$):</p>
  $$n_1\sin\theta_L = n_2 \cdot 1 \implies \sin\theta_L = \frac{n_2}{n_1}.$$
  <p>Poiché $|\sin\theta_L| \le 1$, tale angolo esiste <strong>solo se $n_2 < n_1$</strong>. Se invece $n_2 > n_1$, la frazione $n_2/n_1$ supera $1$ e non può verificarsi alcuna riflessione totale. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Velocità e lunghezza d'onda della luce nel vetro</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un laser emette luce rossa con lunghezza d'onda nel vuoto $\lambda_0 = 600\,\text{nm}$ che entra in un blocco di vetro con indice di rifrazione $n = 1{,}50$. Calcola velocità, lunghezza d'onda e frequenza della luce nel vetro.</p>
    <ol class="step-list">
      <li><strong>Velocità nel vetro:</strong>
      $$v = \frac{c}{n} = \frac{3{,}00 \times 10^8\,\text{m/s}}{1{,}50} = 2{,}00 \times 10^8\,\text{m/s}.$$</li>
      <li><strong>Lunghezza d'onda nel vetro:</strong>
      $$\lambda = \frac{\lambda_0}{n} = \frac{600\,\text{nm}}{1{,}50} = 400\,\text{nm}.$$</li>
      <li><strong>Frequenza:</strong> rimane invariata rispetto al vuoto:
      $$f = \frac{c}{\lambda_0} = \frac{3{,}00 \times 10^8}{600 \times 10^{-9}} = 5{,}00 \times 10^{14}\,\text{Hz}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Angolo rifratto tramite legge di Snell</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un raggio luminoso passa dall'aria ($n_1 \approx 1$) a una lastra trasparente con indice $n_2 = \sqrt{2}$ formando un angolo di incidenza $\theta_1 = 45^\circ$. Determina l'angolo di rifrazione $\theta_2$.</p>
    <ol class="step-list">
      <li>Applichiamo la legge di Snell:
      $$1 \cdot \sin 45^\circ = \sqrt{2} \cdot \sin\theta_2.$$</li>
      <li>Sostituiamo $\sin 45^\circ = \frac{\sqrt{2}}{2}$:
      $$\frac{\sqrt{2}}{2} = \sqrt{2}\sin\theta_2 \implies \sin\theta_2 = \frac{1}{2} \implies \theta_2 = 30^\circ.$$</li>
      <li>Controllo qualitativo: entrando in un mezzo più rifrangente ($n_2 > n_1$), il raggio si avvicina alla normale ($30^\circ < 45^\circ$). Perfetto!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Angolo limite tra vetro e acqua</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un prisma di vetro ($n_1 = 1{,}50$) è immerso in acqua ($n_2 = 1{,}33 \approx 4/3$). In quale verso può verificarsi la riflessione totale interna e quanto vale $\sin\theta_L$?</p>
    <ol class="step-list">
      <li>La riflessione totale è possibile solo passando dal mezzo con indice <em>maggiore</em> a quello con indice <em>minore</em>: dunque dal <strong>vetro verso l'acqua</strong> ($1{,}50 > 1{,}33$).</li>
      <li>Calcoliamo $\sin\theta_L$:
      $$\sin\theta_L = \frac{n_2}{n_1} = \frac{4/3}{3/2} = \frac{8}{9} \approx 0{,}889 \implies \theta_L \approx 62{,}7^\circ.$$</li>
      <li>Si noti che in acqua l'angolo limite è molto più grande rispetto all'aria ($\approx 42^\circ$): la luce esce dal vetro più facilmente quando è circondato da acqua!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Confronto tra rifrazione da aria a vetro e angolo limite con riflessione totale da vetro ad aria">
    <defs>
      <marker id="m402-in" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#e3b341"></path>
      </marker>
      <marker id="m402-rf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#39c5cf"></path>
      </marker>
      <marker id="m402-tr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
    </defs>

    <!-- Left: Refraction n1 < n2 -->
    <rect x="18" y="16" width="340" height="198" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="188" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Rifrazione (n₁ &lt; n₂: si avvicina)</text>
    <!-- lower medium -->
    <rect x="28" y="118" width="320" height="86" fill="rgba(88, 166, 255, 0.14)"></rect>
    <line x1="28" y1="118" x2="348" y2="118" stroke="#9aa4b2" stroke-width="1.8"></line>
    <line x1="188" y1="50" x2="188" y2="196" stroke="#9aa4b2" stroke-width="1.4" stroke-dasharray="5,4"></line>
    <text x="42" y="108" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2">Aria (n₁ = 1)</text>
    <text x="42" y="136" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff">Vetro (n₂ = 1,5)</text>
    <!-- incident ray -->
    <line x1="92" y1="54" x2="186" y2="116" stroke="#e3b341" stroke-width="2.8" marker-end="url(#m402-in)"></line>
    <text x="150" y="76" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e3b341">θ₁</text>
    <!-- refracted ray closer to normal -->
    <line x1="188" y1="118" x2="232" y2="194" stroke="#39c5cf" stroke-width="2.8" marker-end="url(#m402-rf)"></line>
    <text x="200" y="166" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#39c5cf">θ₂ &lt; θ₁</text>

    <!-- Right: Total internal reflection n1 > n2 -->
    <rect x="382" y="16" width="340" height="198" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="552" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">Riflessione totale (n₁ &gt; n₂)</text>
    <!-- lower denser medium -->
    <rect x="392" y="118" width="320" height="86" fill="rgba(88, 166, 255, 0.14)"></rect>
    <line x1="392" y1="118" x2="712" y2="118" stroke="#9aa4b2" stroke-width="1.8"></line>
    <line x1="552" y1="50" x2="552" y2="196" stroke="#9aa4b2" stroke-width="1.4" stroke-dasharray="5,4"></line>
    <text x="406" y="108" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2">Aria (n₂ = 1)</text>
    <text x="406" y="136" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff">Vetro (n₁ = 1,5)</text>
    <!-- critical angle ray (green) -->
    <line x1="482" y1="194" x2="550" y2="120" stroke="#3fb950" stroke-width="2" stroke-dasharray="4,3"></line>
    <line x1="552" y1="118" x2="690" y2="118" stroke="#3fb950" stroke-width="2.2" marker-end="url(#m402-rf)"></line>
    <text x="642" y="108" font-family="ui-monospace, monospace" font-size="10" fill="#3fb950" text-anchor="middle">θ₂ = 90° (θ_L)</text>
    <!-- TIR ray (theta > theta_L) -->
    <line x1="428" y1="192" x2="550" y2="119" stroke="#f78166" stroke-width="2.8" marker-end="url(#m402-tr)"></line>
    <line x1="552" y1="118" x2="672" y2="190" stroke="#f78166" stroke-width="2.8" marker-end="url(#m402-tr)"></line>
    <text x="552" y="176" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">θ₁ &gt; θ_L: 100% riflesso</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: rifrazione aria $\to$ vetro ($n_1 < n_2$). A destra: angolo limite ($\theta_1 = \theta_L$, verde) e riflessione totale interna ($\theta_1 > \theta_L$, rosso) nel passaggio vetro $\to$ aria ($n_1 > n_2$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Schema di propagazione della luce per riflessioni totali multiple in una fibra ottica">
    <!-- Cladding -->
    <rect x="60" y="34" width="600" height="86" rx="6" fill="rgba(154, 164, 178, 0.14)" stroke="#9aa4b2" stroke-width="1.5"></rect>
    <!-- Core -->
    <rect x="60" y="52" width="600" height="50" fill="rgba(57, 197, 207, 0.14)" stroke="#39c5cf" stroke-width="1.8"></rect>
    <!-- Zigzag light ray -->
    <polyline points="42,84 110,52 240,102 370,52 500,102 630,52 678,72" fill="none" stroke="#e3b341" stroke-width="2.8"></polyline>
    <text x="360" y="26" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">Fibra ottica: riflessione totale interna continua</text>
    <text x="360" y="47" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Cladding (mantello): n₂ più basso</text>
    <text x="360" y="138" font-family="ui-monospace, monospace" font-size="10.5" fill="#39c5cf" text-anchor="middle">Core (nucleo): n₁ &gt; n₂  ·  Ogni urto sulla parete avviene con θ &gt; θ_L</text>
  </svg>
  <div class="visual-caption">Figura 2 — Struttura di una fibra ottica: il raggio luminoso rimane confinato nel nucleo interno (indice $n_1$ maggiore) rimbalzando per riflessione totale al confine col mantello esterno ($n_2 < n_1$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che la frequenza della luce cambi passando dall'aria all'acqua</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Quando la luce entra nel vetro, rallenta e quindi la sua frequenza diminuisce di un fattore $n$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la frequenza $f$ è imposta dalla sorgente e non cambia al passaggio d'interfaccia! A diminuire di un fattore $n$ sono la <em>velocità</em> ($v = c/n$) e la <em>lunghezza d'onda</em> ($\lambda = \lambda_0/n$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $f = \text{cost}$ sempre; $v \propto 1/n$ e $\lambda \propto 1/n$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Cercare la riflessione totale nel passaggio aria $\to$ vetro</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Esiste un angolo limite oltre il quale la luce proveniente dall'aria rimbalza completamente fuori dall'acqua».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la riflessione totale richiede necessariamente $n_1 > n_2$ (partire dal mezzo <em>più denso otticamente</em>). Dall'aria ($n_1 \approx 1$) all'acqua ($n_2 = 1{,}33$) il raggio si avvicina alla normale e penetra sempre.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> prima controlla $n_1 > n_2$; nella formula $\sin\theta_L = n_{\min}/n_{\max}$ il numero più piccolo sta sempre al numeratore!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere la legge di Snell come $\sin\theta_1 / \sin\theta_2 = n_1 / n_2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> invertire i pedici mettendo $n_1$ sotto $\sin\theta_1$ anziché accanto.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> indice e seno dell'angolo sono <em>inversamente</em> proporzionali (a $n$ più grande corrisponde angolo più piccolo).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> memorizza la forma a prodotto <strong>$n_1\sin\theta_1 = n_2\sin\theta_2$</strong>: ogni $n$ sta col proprio angolo!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere $n < 1$ come valore valido per un mezzo trasparente</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> ottenere $n = 0{,}67$ dividendo $v/c$ anziché $c/v$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la luce non può viaggiare più veloce di $c$ in un mezzo materiale ordinario, quindi $n = c/v$ è sempre $\ge 1$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> se ottieni $n < 1$, hai invertito la frazione: usa sempre $n = c/v$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Indice di rifrazione:</strong> $n = c/v = \lambda_0/\lambda \ge 1$. Nel cambio di mezzo la <strong>frequenza $f$ resta invariata</strong>.</li>
    <li><strong>Legge di Snell:</strong> $n_1\sin\theta_1 = n_2\sin\theta_2$. Se $n_2 > n_1$ si avvicina alla normale ($\theta_2 < \theta_1$); se $n_2 < n_1$ si allontana.</li>
    <li><strong>Angolo limite e riflessione totale:</strong> solo se <strong>$n_1 > n_2$</strong> e $\theta_1 > \theta_L$, con $\sin\theta_L = n_2/n_1$ (fibre ottiche, prismi, diamante).</li>
    <li><strong>Profondità apparente:</strong> osservando dall'aria un oggetto in acqua, appare meno profondo ($h_{\text{app}} \approx h/n$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>La luce si propaga in un diamante con velocità $v = 1{,}25 \times 10^8\,\text{m/s}$. Calcola l'indice di rifrazione del diamante e la lunghezza d'onda nel diamante di un raggio verde che nel vuoto ha $\lambda_0 = 540\,\text{nm}$ ($c = 3{,}00 \times 10^8\,\text{m/s}$).</p>`,
      answer: String.raw`$n = 2{,}40$; $\lambda = 225\,\text{nm}$.`,
      solution: String.raw`
<ol>
  <li>$n = \dfrac{c}{v} = \dfrac{3{,}00 \times 10^8}{1{,}25 \times 10^8} = 2{,}40$.</li>
  <li>$\lambda = \dfrac{\lambda_0}{n} = \dfrac{540\,\text{nm}}{2{,}40} = 225\,\text{nm}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un raggio passa dal vetro ($n_1 = 2{,}0$) all'aria ($n_2 = 1{,}0$). Quanto vale l'angolo limite $\theta_L$ per la riflessione totale interna?</p>`,
      answer: String.raw`$\theta_L = 30^\circ$.`,
      solution: String.raw`
<p>Poiché $n_1 > n_2$, applichiamo $\sin\theta_L = \dfrac{n_2}{n_1} = \dfrac{1{,}0}{2{,}0} = \dfrac{1}{2} \implies \theta_L = 30^\circ$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un raggio luminoso passa dall'aria ($n_1 = 1{,}0$) in un liquido con angolo di incidenza $\theta_1 = 60^\circ$ e viene rifratto con angolo $\theta_2 = 30^\circ$. Calcola l'indice di rifrazione del liquido e la velocità della luce in esso.</p>`,
      answer: String.raw`$n_2 = \sqrt{3} \approx 1{,}73$; $v_2 = \sqrt{3} \times 10^8\,\text{m/s} \approx 1{,}73 \times 10^8\,\text{m/s}$.`,
      solution: String.raw`
<ol>
  <li>Per la legge di Snell:
  $$1 \cdot \sin 60^\circ = n_2 \sin 30^\circ \implies \frac{\sqrt{3}}{2} = n_2 \cdot \frac{1}{2} \implies n_2 = \sqrt{3} \approx 1{,}73.$$</li>
  <li>Velocità nel liquido:
  $$v_2 = \frac{c}{n_2} = \frac{3{,}00 \times 10^8}{\sqrt{3}} = \sqrt{3} \times 10^8\,\text{m/s} \approx 1{,}73 \times 10^8\,\text{m/s}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una fibra ottica ha il nucleo (core) con indice $n_1 = 1{,}60$ e il mantello (cladding) con indice $n_2 = 1{,}44$. Calcola il seno dell'angolo limite al confine core–cladding e indica se un raggio che incide con $\sin\theta_1 = 0{,}95$ resta intrappolato nella fibra.</p>`,
      answer: String.raw`$\sin\theta_L = 0{,}90$; sì, resta intrappolato (riflessione totale).`,
      solution: String.raw`
<ol>
  <li>$\sin\theta_L = \dfrac{n_2}{n_1} = \dfrac{1{,}44}{1{,}60} = 0{,}90$.</li>
  <li>Poiché $\sin\theta_1 = 0{,}95 > 0{,}90 = \sin\theta_L$ (e il raggio va da $n_1$ maggiore a $n_2$ minore), $\theta_1 > \theta_L$: il raggio subisce <strong>riflessione totale interna</strong> e rimane confinato nel nucleo!</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un raggio di luce monocromatica gialla passa dall'aria ($n \approx 1$) all'acqua ($n \approx 1{,}33$). Quali grandezze dell'onda luminosa <strong>variano</strong> durante questo passaggio?</p>`,
      options: [
        { label: "A", text: String.raw`Solo la frequenza` },
        { label: "B", text: String.raw`La velocità e la frequenza, ma non la lunghezza d'onda` },
        { label: "C", text: String.raw`La velocità e la lunghezza d'onda, ma non la frequenza` },
        { label: "D", text: String.raw`La lunghezza d'onda e la frequenza, ma non la velocità` },
        { label: "E", text: String.raw`Nessuna delle tre grandezze varia` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Nel passaggio aria $\to$ acqua la <strong>velocità</strong> diminuisce ($v = c/n$) e di conseguenza la <strong>lunghezza d'onda</strong> diminuisce ($\lambda = \lambda_0/n$), mentre la <strong>frequenza $f$ rimane invariata</strong> (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A, B e D:</strong> sostengono erroneamente che la frequenza cambi rifrangendosi.</li>
    <li><strong>E:</strong> ignora la definizione stessa di indice di rifrazione $n = c/v > 1$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un subacqueo fermo sul fondo di una piscina guarda verso l'alto e osserva una riflessione totale della luce sulla superficie acqua–aria. Perché questo fenomeno è possibile?</p>`,
      options: [
        { label: "A", text: String.raw`Perché la luce passa dall'aria all'acqua con angolo maggiore dell'angolo limite` },
        { label: "B", text: String.raw`Perché la luce passa dall'acqua ($n_1$ maggiore) all'aria ($n_2$ minore) con angolo maggiore dell'angolo limite` },
        { label: "C", text: String.raw`Perché la luce incide perpendicolarmente alla superficie` },
        { label: "D", text: String.raw`Perché l'acqua assorbe interamente la luce oltre un certo angolo` },
        { label: "E", text: String.raw`Perché nell'aria la luce è più lenta che nell'acqua` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Le due condizioni necessarie e sufficienti per la riflessione totale interna sono: passaggio da un mezzo con indice maggiore ($n_1 = 1{,}33$, acqua) a uno con indice minore ($n_2 \approx 1$, aria), e angolo di incidenza superiore all'angolo limite ($\theta_1 > \theta_L \approx 48{,}6^\circ$) (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> inverte il verso di propagazione (aria $\to$ acqua non dà mai riflessione totale).</li>
    <li><strong>C:</strong> a incidenza perpendicolare ($\theta_1 = 0^\circ$) la luce attraversa la superficie senza deviare.</li>
    <li><strong>D:</strong> non si tratta di assorbimento ma di riflessione geometrica al $100\%$.</li>
    <li><strong>E:</strong> falso ($v_{\text{aria}} \approx c > v_{\text{acqua}}$).</li>
  </ul>
</div>
`
    }
  ]
};
