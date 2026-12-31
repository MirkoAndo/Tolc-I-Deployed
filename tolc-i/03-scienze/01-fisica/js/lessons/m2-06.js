window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-06"] = {
  id: "m2-06",
  sections: {
    intro: String.raw`
<p>I liquidi e i gas — collettivamente chiamati <strong>fluidi</strong> — non possiedono una forma propria, ma si adattano al recipiente che li contiene. Per descriverli si sostituiscono forza e massa puntuale con due grandezze locali: la <strong>pressione</strong> ($p = F_\perp / S$) e la <strong>densità</strong> ($\rho = m/V$).</p>
<p>Questa lezione chiude il modulo di meccanica riunendo in modo organico i due capitoli ad altissima frequenza nel TOLC-I: l'<strong>idrostatica</strong> (principio di Pascal, legge di Stevino, esperimento di Torricelli, principio di Archimede e galleggiamento) e la <strong>fluidodinamica ideale</strong> (portata, equazione di continuità ed equazione di Bernoulli con effetto Venturi).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Padroneggiare le unità di <strong>pressione</strong> ($\text{Pa}$, $\text{bar}$, $\text{atm}$, $\text{mmHg}$) e di <strong>densità</strong> ($\text{kg/m}^3$, $\text{g/cm}^3$).</li>
  <li>Applicare il <strong>principio di Pascal</strong> al torchio idraulico e la <strong>legge di Stevino</strong> ($p = p_0 + \rho gh$) a liquidi in equilibrio e vasi comunicanti.</li>
  <li>Calcolare la <strong>spinta di Archimede</strong> ($F_A = \rho_f V_{\text{imm}} g$) e la frazione immersa di un corpo galleggiante ($\rho_c / \rho_f$).</li>
  <li>Applicare l'<strong>equazione di continuità</strong> ($A_1 v_1 = A_2 v_2$) e l'<strong>equazione di Bernoulli</strong> per legare sezione, velocità e pressione in un condotto.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.1, 2.1, 2.2 e 2.4: equivalenze di densità e volume, forza peso, equilibrio statico e conservazione dell'energia meccanica.</p>
`,
    theory: String.raw`
<h3>1. Densità, pressione e principio di Pascal</h3>
<p>La <strong>densità</strong> (o massa volumica) di una sostanza omogenea è $\rho = m/V$, misurata in $\text{kg/m}^3$ (ricordare che l'acqua liquida ha $\rho_a = 1000\,\text{kg/m}^3 = 1\,\text{g/cm}^3$). La <strong>pressione</strong> è lo scalare $p = F_\perp / S$, misurato in <strong>pascal</strong> ($1\,\text{Pa} = 1\,\text{N/m}^2$). In pratica si incontrano anche l'atmosfera ($1\,\text{atm} = 1{,}013 \times 10^5\,\text{Pa} = 760\,\text{mmHg} \approx 1\,\text{bar}$).</p>
<p>Il <strong>principio di Pascal</strong> afferma che una variazione di pressione applicata in un punto di un fluido incomprimibile in equilibrio si trasmette inalterata in ogni altro punto del fluido e sulle pareti del recipiente. Nel <strong>torchio idraulico</strong> (due pistoni di aree $S_1 < S_2$), $F_1/S_1 = F_2/S_2$: una piccola forza applicata al pistone stretto genera una grande forza su quello largo ($F_2 = F_1 \cdot S_2/S_1$). Non si crea energia dal nulla: per la conservazione del volume $S_1 h_1 = S_2 h_2$, il lavoro $F_1 h_1 = F_2 h_2$ resta identico!</p>

<h3>2. Legge di Stevino e pressione atmosferica</h3>
<p>A causa del peso degli strati sovrastanti, in un liquido incomprimibile di densità $\rho$ la pressione cresce linearmente con la profondità $h$: <strong>legge di Stevino</strong>, $p = p_0 + \rho g h$, dove $p_0$ è la pressione sulla superficie libera (di norma $p_{\text{atm}}$). È straordinario che $p$ dipenda <em>solo dalla profondità $h$</em>, e <strong>non dalla forma né dal volume</strong> del recipiente (paradosso idrostatico): in acqua ogni $10\,\text{m}$ di profondità la pressione aumenta di circa $1\,\text{atm}$ ($1000 \cdot 9{,}81 \cdot 10 \approx 10^5\,\text{Pa}$).</p>
<p>Evangelista Torricelli misurò la pressione atmosferica con un tubo pieno di mercurio ($\rho_{\text{Hg}} = 13\,600\,\text{kg/m}^3$): l'aria sostiene una colonna alta $h = 760\,\text{mm} = 0{,}76\,\text{m}$. Con l'acqua (circa $13{,}6$ volte meno densa del mercurio) servirebbe una colonna alta circa $10{,}3\,\text{m}$.</p>

<h3>3. Principio di Archimede e galleggiamento</h3>
<p>Un corpo immerso (parzialmente o totalmente) in un fluido riceve una spinta verticale verso l'alto — la <strong>spinta di Archimede</strong> $\vec{F}_A$ — di modulo pari al peso del <em>volume di fluido spostato</em>: $F_A = \rho_{\text{fluido}}\, V_{\text{imm}}\, g$. Attenzione: nella formula compare sempre la densità del <strong>fluido</strong> e il volume <strong>immerso</strong>!</p>
<ul>
  <li>Se $\rho_c > \rho_f$: il peso supera la spinta anche da tutto immerso ($P > F_A$) $\implies$ il corpo <strong>affonda</strong>.</li>
  <li>Se $\rho_c = \rho_f$: il corpo è in equilibrio indifferente ovunque dentro il fluido.</li>
  <li>Se $\rho_c < \rho_f$: il corpo <strong>galleggia</strong> affiorando finché $F_A = P$, ossia $\dfrac{V_{\text{imm}}}{V_{\text{tot}}} = \dfrac{\rho_c}{\rho_f}$. Per un iceberg ($\rho_{\text{ghiaccio}} \approx 917\,\text{kg/m}^3$) in acqua di mare ($\rho_m \approx 1025\,\text{kg/m}^3$), circa il $90\%$ del volume resta sommerso!</li>
</ul>

<h3>4. Fluidodinamica ideale: continuità e Bernoulli</h3>
<p>Per un <strong>fluido ideale</strong> (incomprimibile, non viscoso, in moto stazionario e irrotazionale) che scorre in un condotto di sezione $A$ con velocità $v$, la <strong>portata volumetrica</strong> $Q = V/\Delta t = A\cdot v$ ($\text{m}^3/\text{s}$) rimane costante lungo tutto il tubo: <strong>equazione di continuità</strong> $A_1 v_1 = A_2 v_2$. Dove il tubo si restringe, il fluido <em>accelera</em>.</p>
<p>L'<strong>equazione di Bernoulli</strong> esprime la conservazione dell'energia meccanica per unità di volume lungo un tubo di flusso: $p + \frac{1}{2}\rho v^2 + \rho g y = \text{cost}$. In un tubo orizzontale ($y_1 = y_2$), dove la sezione si restringe e la velocità aumenta, la <strong>pressione statica diminuisce</strong> (<strong>effetto Venturi</strong>). Questo principio spiega il sollevamento aerodinamico delle ali, i nebulizzatori e la misura della portata nei condotti.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Densità ($\rho$) e pressione ($p$)</div>
  <p>La <strong>densità</strong> di un corpo omogeneo di massa $m$ e volume $V$ è $\rho = \dfrac{m}{V}$ ($\text{kg/m}^3$). La <strong>pressione</strong> è lo scalare $p = \dfrac{F_\perp}{S}$, rapporto tra la componente perpendicolare della forza e l'area della superficie su cui agisce ($1\,\text{Pa} = 1\,\text{N/m}^2$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Legge di Stevino</div>
  <p>In un fluido incomprimibile di densità costante $\rho$ in equilibrio idrostatico, la pressione alla profondità $h$ sotto la superficie libera (posta a pressione $p_0$) è $p(h) = p_0 + \rho g h$. Il termine $\rho g h$ si chiama <strong>pressione idrostatica</strong> (o relativa).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Spinta di Archimede ($F_A$)</div>
  <p>Un corpo immerso parzialmente o totalmente in un fluido subisce una forza diretta verticalmente verso l'alto pari al peso del fluido spostato: $F_A = \rho_f\, V_{\text{imm}}\, g$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Portata volumetrica ($Q$)</div>
  <p>La <strong>portata volumetrica</strong> in una conduttura è il volume di fluido che attraversa una sezione trasversale $A$ nell'unità di tempo: $Q = \dfrac{\Delta V}{\Delta t} = A\cdot v$ ($\text{m}^3/\text{s}$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Idrostatica e fluidodinamica ideale</div>
  <ul>
    <li><strong>Torchio idraulico (Pascal):</strong> $\dfrac{F_1}{S_1} = \dfrac{F_2}{S_2}$, $\quad S_1 h_1 = S_2 h_2$ (lavoro conservato).</li>
    <li><strong>Legge di Stevino:</strong> $p = p_0 + \rho g h$. Vasi comunicanti con due liquidi immiscibili: $\rho_1 h_1 = \rho_2 h_2$.</li>
    <li><strong>Conversioni pressione:</strong> $1\,\text{atm} = 1{,}013 \times 10^5\,\text{Pa} = 760\,\text{mmHg} = 1{,}013\,\text{bar}$.</li>
    <li><strong>Spinta di Archimede:</strong> $F_A = \rho_f\,V_{\text{imm}}\,g$. Peso apparente immerso: $P_{\text{app}} = P - F_A = (\rho_c - \rho_f)V g$.</li>
    <li><strong>Condizione di galleggiamento ($\rho_c < \rho_f$):</strong> $\dfrac{V_{\text{imm}}}{V_{\text{tot}}} = \dfrac{\rho_c}{\rho_f}$; $\quad \dfrac{V_{\text{emerso}}}{V_{\text{tot}}} = 1 - \dfrac{\rho_c}{\rho_f}$.</li>
    <li><strong>Equazione di continuità:</strong> $Q = A_1 v_1 = A_2 v_2$ (per tubo circolare: $r_1^2 v_1 = r_2^2 v_2$).</li>
    <li><strong>Equazione di Bernoulli:</strong> $p_1 + \dfrac{1}{2}\rho v_1^2 + \rho g y_1 = p_2 + \dfrac{1}{2}\rho v_2^2 + \rho g y_2$.</li>
    <li><strong>Teorema di Torricelli (efflusso da foro piccolo a profondità $h$):</strong> $v = \sqrt{2gh}$.</li>
  </ul>
  <p><strong>Ambito di validità:</strong> continuità e Bernoulli valgono per fluidi <em>incomprimibili, privi di viscosità, in moto stazionario</em>. Attenzione: nei fluidi reali con viscosità (come il sangue in vasi stretti) subentrano perdite di pressione (legge di Poiseuille).</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Legge di Stevino dall'equilibrio di una colonna di fluido</div>
  <p>Consideriamo un cilindro verticale immaginario di fluido di sezione $A$ e altezza $h$ esteso dalla superficie libera (pressione $p_0$) alla profondità $h$ (pressione $p$). Sulla faccia superiore agisce la forza verso il basso $F_0 = p_0 A$; sul cilindro agisce il peso $P = mg = \rho V g = \rho (Ah) g$ verso il basso; sulla faccia inferiore agisce la forza verso l'alto $F = p A$.</p>
  <p>All'equilibrio statico: $pA = p_0 A + \rho A h g$. Dividendo tutti i termini per l'area $A > 0$:</p>
  $$p = p_0 + \rho g h.$$
  <p>L'area $A$ si semplifica, dimostrando che la pressione non dipende dall'ampiezza né dalla forma del recipiente. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Frazione sommersa di un corpo galleggiante</div>
  <p>Un corpo omogeneo di densità $\rho_c < \rho_f$ e volume totale $V_{\text{tot}}$ galleggia in equilibrio quando la spinta di Archimede eguaglia esattamente il peso:</p>
  $$F_A = P \implies \rho_f\,V_{\text{imm}}\,g = \rho_c\,V_{\text{tot}}\,g.$$
  <p>Semplificando $g$ e riordinando i rapporti:</p>
  $$\frac{V_{\text{imm}}}{V_{\text{tot}}} = \frac{\rho_c}{\rho_f}.$$
  <p>Più il fluido è denso (es. acqua salata del Mar Morto rispetto ad acqua dolce), minore è la frazione di volume sommersa! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Velocità di efflusso (Teorema di Torricelli)</div>
  <p>Applichiamo Bernoulli tra il pelo libero di un serbatoio molto largo (punto 1: quota $y_1 = h$, $p_1 = p_{\text{atm}}$, velocità $v_1 \approx 0$ perché $A_1 \gg A_2$) e un piccolo foro alla base (punto 2: quota $y_2 = 0$, $p_2 = p_{\text{atm}}$):</p>
  $$p_{\text{atm}} + 0 + \rho g h = p_{\text{atm}} + \frac{1}{2}\rho v_2^2 + 0 \implies \frac{1}{2}\rho v_2^2 = \rho g h \implies v_2 = \sqrt{2gh}.$$
  <p>La velocità di uscita coincide con quella di un grave in caduta libera dall'altezza $h$ (ed è indipendente dalla densità $\rho$ del fluido!). $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Torchio idraulico e spinta di Stevino</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un torchio idraulico ha un pistone piccolo di raggio $r_1 = 2\,\text{cm}$ e un pistone grande di raggio $r_2 = 20\,\text{cm}$. Quale forza $F_1$ bisogna applicare sul pistone piccolo per sollevare un'auto di peso $F_2 = 15\,000\,\text{N}$?</p>
    <ol class="step-list">
      <li>Attenzione ai raggi! Il rapporto delle <strong>aree</strong> è il <em>quadrato</em> del rapporto dei raggi:
      $$\frac{S_2}{S_1} = \frac{\pi r_2^2}{\pi r_1^2} = \left(\frac{r_2}{r_1}\right)^2 = \left(\frac{20}{2}\right)^2 = 10^2 = 100.$$</li>
      <li>Per il principio di Pascal:
      $$F_1 = F_2 \cdot \frac{S_1}{S_2} = \frac{15\,000}{100} = 150\,\text{N}.$$
      (Per sollevare l'auto di $1\,\text{cm}$, però, occorre spingere il pistone piccolo per $100\,\text{cm} = 1\,\text{m}$!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Galleggiamento di un blocco di legno in acqua</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un cubo di legno di lato $L = 0{,}50\,\text{m}$ e densità $\rho_c = 600\,\text{kg/m}^3$ galleggia in acqua dolce ($\rho_a = 1000\,\text{kg/m}^3$). Calcola la frazione immersa, la frazione emersa e la spinta di Archimede all'equilibrio ($g = 10\,\text{m/s}^2$).</p>
    <ol class="step-list">
      <li>Frazione immersa:
      $$\frac{V_{\text{imm}}}{V_{\text{tot}}} = \frac{\rho_c}{\rho_a} = \frac{600}{1000} = 0{,}60 = 60\%.$$
      Quindi la frazione emersa è $1 - 0{,}60 = 40\%$.</li>
      <li>Volume totale del cubo: $V_{\text{tot}} = (0{,}50)^3 = 0{,}125\,\text{m}^3$. Volume immerso: $V_{\text{imm}} = 0{,}60 \cdot 0{,}125 = 0{,}075\,\text{m}^3$.</li>
      <li>Spinta di Archimede (all'equilibrio deve eguagliare il peso del cubo):
      $$F_A = \rho_a V_{\text{imm}} g = 1000 \cdot 0{,}075 \cdot 10 = 750\,\text{N}.$$
      Verifica: $P = \rho_c V_{\text{tot}} g = 600 \cdot 0{,}125 \cdot 10 = 750\,\text{N}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Effetto Venturi in un tubo orizzontale</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dell'acqua ($\rho = 1000\,\text{kg/m}^3$) scorre in regime stazionario in un tubo orizzontale la cui sezione passa da $A_1 = 20\,\text{cm}^2$ a $A_2 = 10\,\text{cm}^2$. Nel tratto largo la velocità è $v_1 = 2{,}0\,\text{m/s}$ e la pressione è $p_1 = 1{,}5 \times 10^5\,\text{Pa}$. Calcola la velocità $v_2$ e la pressione $p_2$ nel tratto stretto.</p>
    <ol class="step-list">
      <li>Dall'equazione di continuità ($A_1 v_1 = A_2 v_2$):
      $$v_2 = v_1 \frac{A_1}{A_2} = 2{,}0 \cdot \frac{20}{10} = 4{,}0\,\text{m/s}.$$</li>
      <li>Applichiamo Bernoulli con $y_1 = y_2$ (tubo orizzontale):
      $$p_2 = p_1 + \frac{1}{2}\rho(v_1^2 - v_2^2) = 1{,}5 \times 10^5 + \frac{1}{2}(1000)(2^2 - 4^2).$$</li>
      <li>Calcoliamo la differenza di pressione dinamica:
      $$\frac{1}{2}(1000)(4 - 16) = 500(-12) = -6000\,\text{Pa} = -6{,}0\,\text{kPa}.$$</li>
      <li>Quindi $p_2 = 150\,000 - 6000 = 144\,000\,\text{Pa} = 1{,}44 \times 10^5\,\text{Pa}$. Come previsto, nella strozzatura la velocità raddoppia e la pressione <strong>diminuisce</strong>!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 220" width="740" height="220" role="img" aria-label="Effetto Venturi in un tubo orizzontale che si restringe con colonne manometriche diverse">
    <defs>
      <marker id="m206-fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
    </defs>

    <!-- Pipe shape -->
    <path d="M 40 108 L 260 108 L 320 132 L 480 132 L 540 108 L 690 108 L 690 190 L 540 190 L 480 166 L 320 166 L 260 190 L 40 190 Z" fill="rgba(57, 197, 207, 0.14)" stroke="#9aa4b2" stroke-width="2"></path>

    <!-- Vertical manometer tubes -->
    <!-- Wide section tube -->
    <rect x="148" y="34" width="22" height="74" fill="#0d1117" stroke="#9aa4b2" stroke-width="1.6"></rect>
    <rect x="149" y="50" width="20" height="58" fill="rgba(88, 166, 255, 0.45)"></rect>
    <text x="159" y="25" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">p₁ ALTA</text>
    <!-- Narrow section tube -->
    <rect x="389" y="34" width="22" height="98" fill="#0d1117" stroke="#9aa4b2" stroke-width="1.6"></rect>
    <rect x="390" y="92" width="20" height="40" fill="rgba(247, 129, 102, 0.45)"></rect>
    <text x="400" y="25" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">p₂ BASSA</text>

    <!-- Velocity arrows -->
    <line x1="80" y1="149" x2="145" y2="149" stroke="#58a6ff" stroke-width="2.6" marker-end="url(#m206-fl)"></line>
    <text x="112" y="139" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">v₁ (lenta)</text>

    <line x1="340" y1="149" x2="462" y2="149" stroke="#3fb950" stroke-width="3.2" marker-end="url(#m206-fl)"></line>
    <text x="400" y="182" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">v₂ &gt; v₁ (veloce)</text>

    <line x1="580" y1="149" x2="645" y2="149" stroke="#58a6ff" stroke-width="2.6" marker-end="url(#m206-fl)"></line>

    <!-- Delta p marker -->
    <line x1="178" y1="50" x2="382" y2="50" stroke="#e3b341" stroke-width="1" stroke-dasharray="4,3"></line>
    <line x1="382" y1="92" x2="178" y2="92" stroke="#e3b341" stroke-width="1" stroke-dasharray="4,3"></line>
    <text x="280" y="75" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">Δp = ½ρ(v₂² − v₁²)</text>

    <!-- Bottom labels -->
    <text x="159" y="208" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">Sezione A₁ grande</text>
    <text x="400" y="208" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">Strozzatura A₂ &lt; A₁</text>
  </svg>
  <div class="visual-caption">Figura 1 — Effetto Venturi (Bernoulli in condotto orizzontale): nella strozzatura la velocità aumenta ($A_1 v_1 = A_2 v_2$) e la pressione statica diminuisce, come evidenziato dal livello più basso del liquido nel tubo piezometrico.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 190" width="720" height="190" role="img" aria-label="Tre condizioni di galleggiamento secondo il principio di Archimede">
    <defs>
      <marker id="m206-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950"></path>
      </marker>
      <marker id="m206-dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
    </defs>

    <!-- Tank 1: Sinks -->
    <rect x="28" y="42" width="196" height="118" rx="4" fill="rgba(57, 197, 207, 0.12)" stroke="#9aa4b2" stroke-width="1.6"></rect>
    <line x1="28" y1="62" x2="224" y2="62" stroke="#39c5cf" stroke-width="1.5"></line>
    <rect x="106" y="118" width="40" height="40" rx="3" fill="rgba(247, 129, 102, 0.35)" stroke="#f78166" stroke-width="1.8"></rect>
    <line x1="118" y1="118" x2="118" y2="88" stroke="#3fb950" stroke-width="2" marker-end="url(#m206-up)"></line>
    <line x1="134" y1="118" x2="134" y2="156" stroke="#f78166" stroke-width="2.4" marker-end="url(#m206-dn)"></line>
    <text x="126" y="28" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">ρ_c &gt; ρ_f  →  AFFONDA</text>
    <text x="126" y="178" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">P &gt; F_A (tutto immerso)</text>

    <!-- Tank 2: Neutral -->
    <rect x="262" y="42" width="196" height="118" rx="4" fill="rgba(57, 197, 207, 0.12)" stroke="#9aa4b2" stroke-width="1.6"></rect>
    <line x1="262" y1="62" x2="458" y2="62" stroke="#39c5cf" stroke-width="1.5"></line>
    <rect x="340" y="90" width="40" height="40" rx="3" fill="rgba(227, 179, 65, 0.35)" stroke="#e3b341" stroke-width="1.8"></rect>
    <line x1="352" y1="90" x2="352" y2="64" stroke="#3fb950" stroke-width="2" marker-end="url(#m206-up)"></line>
    <line x1="368" y1="130" x2="368" y2="156" stroke="#f78166" stroke-width="2" marker-end="url(#m206-dn)"></line>
    <text x="360" y="28" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">ρ_c = ρ_f  →  IN EQUILIBRIO</text>
    <text x="360" y="178" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">P = F_A (ovunque nel fluido)</text>

    <!-- Tank 3: Floats -->
    <rect x="496" y="42" width="196" height="118" rx="4" fill="rgba(57, 197, 207, 0.12)" stroke="#9aa4b2" stroke-width="1.6"></rect>
    <line x1="496" y1="62" x2="692" y2="62" stroke="#39c5cf" stroke-width="1.5"></line>
    <rect x="574" y="46" width="40" height="40" rx="3" fill="rgba(63, 185, 80, 0.35)" stroke="#3fb950" stroke-width="1.8"></rect>
    <line x1="586" y1="62" x2="586" y2="36" stroke="#3fb950" stroke-width="2" marker-end="url(#m206-up)"></line>
    <line x1="602" y1="86" x2="602" y2="112" stroke="#f78166" stroke-width="2" marker-end="url(#m206-dn)"></line>
    <text x="594" y="28" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">ρ_c &lt; ρ_f  →  GALLEGGIA</text>
    <text x="594" y="178" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">V_imm / V_tot = ρ_c / ρ_f</text>
  </svg>
  <div class="visual-caption">Figura 2 — Le tre condizioni di equilibrio per un corpo in un fluido secondo il principio di Archimede.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare il rapporto dei raggi invece dei quadrati nel torchio e nella continuità</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se il raggio di un tubo si dimezza, la velocità del fluido raddoppia».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nelle formule compaiono le <em>aree delle sezioni</em> $A = \pi r^2$. Dimezzando il raggio l'area si riduce di un fattore $4$, quindi la velocità <strong>quadruplica</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre $v_2/v_1 = A_1/A_2 = (r_1/r_2)^2 = (d_1/d_2)^2$. Stessa regola per il torchio idraulico: $F_2/F_1 = (r_2/r_1)^2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che la pressione nella strozzatura di un tubo aumenti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Dove il tubo è più stretto l'acqua va più forte, quindi spinge con maggiore pressione sulle pareti».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si confonde la pressione statica $p$ con la velocità $v$! Per Bernoulli ($p + \frac{1}{2}\rho v^2 = \text{cost}$), quando $v$ aumenta deve <em>diminuire</em> $p$ per conservare l'energia totale.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> in un tubo orizzontale, sezione stretta $\implies v$ alta $\implies p$ <strong>bassa</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Inserire la densità del corpo nella spinta di Archimede</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare la spinta su una sfera di ferro immersa in acqua usando $\rho_{\text{ferro}}$ anziché $\rho_{\text{acqua}}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la spinta dipende dal peso del <em>fluido spostato</em>, non dal materiale del corpo (due sfere di uguale volume, una di ferro e una di plastica, completamente immerse ricevono la <strong>stessa identica</strong> spinta!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $F_A = \rho_{\text{fluido}} \cdot V_{\text{immerso}} \cdot g$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Pensare che il livello dell'acqua salga quando un cubetto di ghiaccio galleggiante si scioglie</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il ghiaccio ha una parte fuori dall'acqua; sciogliendosi aggiungerà volume e farà traboccare il bicchiere».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per Archimede il ghiaccio galleggiante sposta esattamente una massa d'acqua liquida pari alla sua intera massa. Sciogliendosi occupa esattamente il volume sommerso che già spostava!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> quando un cubetto di ghiaccio puro galleggia in acqua dolce e si scioglie, il livello dell'acqua resta <strong>invariato</strong>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Pascal (torchio idraulico):</strong> $F_1/S_1 = F_2/S_2 \implies F_2/F_1 = (r_2/r_1)^2$. Il lavoro è conservato.</li>
    <li><strong>Stevino:</strong> $p = p_0 + \rho gh$ (indipendente dalla forma del recipiente; in acqua $+1\,\text{atm}$ ogni $\approx 10\,\text{m}$).</li>
    <li><strong>Archimede:</strong> $F_A = \rho_f V_{\text{imm}} g$. Se galleggia ($\rho_c < \rho_f$): $V_{\text{imm}}/V_{\text{tot}} = \rho_c/\rho_f$.</li>
    <li><strong>Continuità e Bernoulli:</strong> $A_1 v_1 = A_2 v_2$ e $p + \frac{1}{2}\rho v^2 + \rho gy = \text{cost}$. In un tubo orizzontale, strozzatura $\implies v\uparrow, p\downarrow$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola la pressione assoluta e la pressione idrostatica relativa sul fondo di un lago profondo $h = 30\,\text{m}$ ($\rho_{\text{acqua}} = 1000\,\text{kg/m}^3$, $g = 10\,\text{m/s}^2$, $p_{\text{atm}} = 1{,}0 \times 10^5\,\text{Pa}$).</p>`,
      answer: String.raw`$p_{\text{rel}} = 3{,}0 \times 10^5\,\text{Pa}$ ($3\,\text{atm}$); $p_{\text{ass}} = 4{,}0 \times 10^5\,\text{Pa}$ ($4\,\text{atm}$).`,
      solution: String.raw`
<ol>
  <li>Pressione idrostatica relativa:
  $$p_{\text{rel}} = \rho g h = 1000 \cdot 10 \cdot 30 = 3{,}0 \times 10^5\,\text{Pa} = 3{,}0\,\text{atm}.$$</li>
  <li>Pressione assoluta (aggiungendo quella atmosferica):
  $$p_{\text{ass}} = p_{\text{atm}} + p_{\text{rel}} = 1{,}0 \times 10^5 + 3{,}0 \times 10^5 = 4{,}0 \times 10^5\,\text{Pa} = 4{,}0\,\text{atm}.$$</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un tubo orizzontale porta acqua con portata costante. Se nel primo tratto la velocità è $v_1 = 1{,}5\,\text{m/s}$ e il diametro è $d_1 = 6\,\text{cm}$, quale sarà la velocità $v_2$ in un tratto successivo di diametro $d_2 = 3\,\text{cm}$?</p>`,
      answer: String.raw`$v_2 = 6{,}0\,\text{m/s}$.`,
      solution: String.raw`
<p>Dall'equazione di continuità $A_1 v_1 = A_2 v_2$ e $A = \pi d^2 / 4$:</p>
$$v_2 = v_1 \left(\frac{d_1}{d_2}\right)^2 = 1{,}5 \cdot \left(\frac{6}{3}\right)^2 = 1{,}5 \cdot 4 = 6{,}0\,\text{m/s}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un blocco di metallo ha peso in aria $P = 27\,\text{N}$ e, completamente immerso in acqua ($\rho_a = 1000\,\text{kg/m}^3$, $g = 10\,\text{m/s}^2$), ha peso apparente $P_{\text{app}} = 17\,\text{N}$. Determina la spinta di Archimede, il volume del blocco e la densità del metallo.</p>`,
      answer: String.raw`$F_A = 10\,\text{N}$; $V = 1{,}0 \times 10^{-3}\,\text{m}^3$ ($1\,\text{L}$); $\rho_c = 2700\,\text{kg/m}^3$.`,
      solution: String.raw`
<ol>
  <li>Spinta di Archimede: $F_A = P - P_{\text{app}} = 27 - 17 = 10\,\text{N}$.</li>
  <li>Volume del blocco (totalmente immerso):
  $$V = \frac{F_A}{\rho_a g} = \frac{10}{1000 \cdot 10} = 1{,}0 \times 10^{-3}\,\text{m}^3 = 1{,}0\,\text{L}.$$</li>
  <li>Massa del blocco: $m = P/g = 27/10 = 2{,}7\,\text{kg}$. Densità del metallo:
  $$\rho_c = \frac{m}{V} = \frac{2{,}7}{10^{-3}} = 2700\,\text{kg/m}^3 = 2{,}7\,\text{g/cm}^3 \quad (\text{alluminio!}).$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un grande serbatoio aperto pieno d'acqua viene praticato un piccolo foro a una profondità $h = 5{,}0\,\text{m}$ sotto la superficie libera ($g = 10\,\text{m/s}^2$). Con quale velocità esce inizialmente il getto? Se il foro ha area $A = 2{,}0\,\text{cm}^2$, qual è la portata volumetrica in $\text{L/s}$?</p>`,
      answer: String.raw`$v = 10\,\text{m/s}$; $Q = 2{,}0\,\text{L/s}$.`,
      solution: String.raw`
<ol>
  <li>Per il teorema di Torricelli:
  $$v = \sqrt{2gh} = \sqrt{2 \cdot 10 \cdot 5{,}0} = \sqrt{100} = 10\,\text{m/s}.$$</li>
  <li>Convertiamo l'area in $\text{m}^2$: $A = 2{,}0\,\text{cm}^2 = 2{,}0 \times 10^{-4}\,\text{m}^2$. La portata è:
  $$Q = A \cdot v = (2{,}0 \times 10^{-4}\,\text{m}^2)(10\,\text{m/s}) = 2{,}0 \times 10^{-3}\,\text{m}^3/\text{s} = 2{,}0\,\text{L/s}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un iceberg di densità $\rho_g = 900\,\text{kg/m}^3$ galleggia in acqua di mare di densità $\rho_m = 1000\,\text{kg/m}^3$. Quale percentuale del volume totale dell'iceberg <strong>emerge</strong> sopra il livello del mare?</p>`,
      options: [
        { label: "A", text: String.raw`$90\%$` },
        { label: "B", text: String.raw`$50\%$` },
        { label: "C", text: String.raw`$20\%$` },
        { label: "D", text: String.raw`$10\%$` },
        { label: "E", text: String.raw`$1\%$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>La frazione di volume <strong>immersa</strong> è data dal rapporto delle densità:</p>
$$\frac{V_{\text{imm}}}{V_{\text{tot}}} = \frac{\rho_g}{\rho_m} = \frac{900}{1000} = 0{,}90 = 90\%.$$
<p>Il quesito chiede però la percentuale che <strong>emerge</strong>:</p>
$$\frac{V_{\text{emerso}}}{V_{\text{tot}}} = 100\% - 90\% = 10\%.$$
<p>Risposta corretta: <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($90\%$):</strong> è la trappola principale — fornisce la frazione <em>immersa</em> anziché quella emersa!</li>
    <li><strong>B ($50\%$), C ($20\%$) e E ($1\%$):</strong> errori di calcolo o di lettura del rapporto $900/1000$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Due sfere piene $A$ e $B$ hanno esattamente lo <strong>stesso raggio</strong>, ma la sfera $A$ è di piombo ($\rho_A = 11\,300\,\text{kg/m}^3$) e la sfera $B$ è di vetro ($\rho_B = 2500\,\text{kg/m}^3$). Entrambe vengono immerse completamente in acqua ($\rho = 1000\,\text{kg/m}^3$) appese a due dinamometri. Come si confrontano le spinte di Archimede $F_A$ e $F_B$ ricevute?</p>`,
      options: [
        { label: "A", text: String.raw`$F_A > F_B$ perché il piombo è più denso` },
        { label: "B", text: String.raw`$F_A < F_B$ perché il vetro è più leggero` },
        { label: "C", text: String.raw`$F_A = F_B$ perché spostano lo stesso volume d'acqua` },
        { label: "D", text: String.raw`$F_A = \frac{11{,}3}{2{,}5}\,F_B$` },
        { label: "E", text: String.raw`Non si può determinare senza conoscere la profondità` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Per il principio di Archimede, la spinta verso l'alto vale $F = \rho_{\text{fluido}}\,V_{\text{imm}}\,g$.</p>
<p>Poiché entrambe le sfere hanno lo stesso raggio (quindi lo <em>stesso volume</em> $V$), sono entrambe completamente immerse e si trovano nello stesso liquido (acqua), spostano la stessa identica quantità d'acqua: quindi $F_A = F_B$ (opzione <strong>C</strong>). (Ciò che cambia è la lettura del dinamometro, ossia il peso apparente $P - F$.)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A e D:</strong> inseriscono erroneamente la densità del corpo nella formula della spinta di Archimede.</li>
    <li><strong>B:</strong> confonde la spinta idrostatica con la leggerezza del corpo.</li>
    <li><strong>E:</strong> per un liquido incomprimibile la spinta di Archimede non dipende dalla profondità (dipende solo dalla <em>differenza</em> di pressione tra base e cima del corpo).</li>
  </ul>
</div>
`
    }
  ]
};
