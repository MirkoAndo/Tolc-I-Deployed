window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-02"] = {
  id: "m5-02",
  sections: {
    intro: String.raw`
<p>Come riesce una carica $Q$ a esercitare una forza a distanza su un'altra carica $q$ attraverso lo spazio vuoto? La fisica moderna risponde con un'idea rivoluzionaria introdotta da Michael Faraday: la carica $Q$ modifica lo spazio circostante generando un <strong>campo elettrico $\vec{E}$</strong>, e ogni altra carica $q$ interagisce localmente con questo campo subendo la forza $\vec{F} = q\vec{E}$.</p>
<p>In questa lezione definiamo il <strong>campo elettrico</strong>, impariamo a disegnare e interpretare le <strong>linee di forza</strong>, calcoliamo il campo di una carica puntiforme, di un sistema di cariche e il <strong>campo uniforme</strong> tra due lastre piane parallele, e concludiamo con il comportamento dei <strong>conduttori in equilibrio elettrostatico</strong> (schermatura e gabbia di Faraday).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire il <strong>campo elettrico</strong> ($\vec{E} = \vec{F}/q_0$) e comprendere perché esso <em>non dipende</em> dalla carica di prova $q_0$.</li>
  <li>Calcolare modulo, direzione e verso del campo generato da una o più cariche puntiformi (<strong>principio di sovrapposizione</strong>).</li>
  <li>Interpretare correttamente le <strong>linee di forza</strong> (uscenti dalle $+$, entranti nelle $-$, densità proporzionale a $|\vec{E}|$, mai si incrociano).</li>
  <li>Descrivere il <strong>campo uniforme</strong> tra armature piane e le proprietà dei conduttori in equilibrio ($E_{\text{int}} = 0$, carica solo in superficie, <strong>gabbia di Faraday</strong>).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.2 e 5.1: somma vettoriale per componenti, legge di Coulomb e costante dielettrica.</p>
`,
    theory: String.raw`
<h3>1. Definizione operativa di campo elettrico</h3>
<p>Per sondare lo spazio attorno a una o più cariche sorgenti si introduce una piccola <strong>carica di prova positiva $q_0 > 0$</strong> (abbastanza piccola da non perturbare le sorgenti) e si misura la forza elettrica $\vec{F}$ che essa subisce. Il <strong>campo elettrico</strong> in quel punto è il vettore $\vec{E} = \dfrac{\vec{F}}{q_0}$, misurato nel SI in <strong>$\text{N/C}$</strong> (equivalente a <strong>$\text{V/m}$</strong>, come vedremo in 5.3).</p>
<p>Poiché $\vec{F}$ è proporzionale a $q_0$, il rapporto $\vec{E}$ <em>non dipende da $q_0$</em>: esiste nello spazio anche se in quel punto non mettiamo alcuna carica! Una volta noto $\vec{E}$, la forza su qualunque carica $q$ vale $\vec{F} = q\vec{E}$: ha lo <strong>stesso verso di $\vec{E}$ se $q > 0$</strong>, e <strong>verso opposto a $\vec{E}$ se $q < 0$</strong>.</p>

<h3>2. Campo di una carica puntiforme e sovrapposizione</h3>
<p>Per una carica sorgente puntiforme $Q$, la legge di Coulomb dà il modulo $E = k_0 \dfrac{|Q|}{r^2}$ (o diviso $\varepsilon_r$ in un dielettrico). La direzione è radiale: <strong>uscente</strong> da $Q$ se $Q > 0$, <strong>entrante</strong> verso $Q$ se $Q < 0$. Per più cariche sorgenti vale il <strong>principio di sovrapposizione</strong>: $\vec{E}_{\text{tot}} = \sum \vec{E}_i$ (somma <em>vettoriale</em>!). In particolare, tra due cariche identiche e opposte (<em>dipolo elettrico</em>), al punto medio i due campi si sommano (non si annullano!); tra due cariche identiche dello stesso segno, al punto medio i campi si elidono ($\vec{E} = \vec{0}$).</p>

<h3>3. Linee di forza e campo uniforme</h3>
<p>Le <strong>linee di campo (o linee di forza)</strong> sono curve orientate che permettono di visualizzare $\vec{E}$ ovunque nello spazio. Seguono quattro regole rigide:</p>
<ol>
  <li>In ogni punto, $\vec{E}$ è <strong>tangente</strong> alla linea di campo e orientato secondo la freccia.</li>
  <li>Nascono sempre sulle cariche <strong>positive</strong> (o all'infinito) e terminano sulle cariche <strong>negative</strong> (o all'infinito).</li>
  <li>Più le linee sono <strong>fitte</strong>, più il campo è intenso (il numero di linee uscenti da $Q$ è proporzionale a $|Q|$).</li>
  <li><strong>Due linee di campo non si incrociano mai</strong> (altrimenti nello stesso punto $\vec{E}$ avrebbe due direzioni distinte, impossibile!).</li>
</ol>
<p>Tra due grandi lastre piane parallele cariche con densità superficiali uguali e opposte $+\sigma$ e $-\sigma$ (un condensatore piano), le linee sono rette parallele ed equidistanti dirette dalla piastra positiva a quella negativa: il campo è <strong>uniforme</strong> e vale $E = \dfrac{\sigma}{\varepsilon_0 \varepsilon_r}$.</p>

<h3>4. Conduttori in equilibrio elettrostatico e teorema di Gauss</h3>
<p>Per il <strong>teorema di Gauss</strong>, il flusso del campo elettrico attraverso qualunque superficie chiusa dipende solo dalla carica netta racchiusa al suo interno: $\Phi(\vec{E}) = Q_{\text{int}} / \varepsilon_0$. Applicato a un <strong>conduttore in equilibrio elettrostatico</strong> (cariche ferme) implica tre proprietà fondamentali: (1) il campo elettrico <strong>all'interno</strong> del conduttore (e dentro una cavità priva di cariche: <strong>gabbia di Faraday</strong>) è rigorosamente <strong>nullo</strong> ($\vec{E}_{\text{int}} = \vec{0}$); (2) tutta la carica in eccesso si distribuisce esclusivamente sulla <strong>superficie esterna</strong>; (3) il campo appena fuori dalla superficie è sempre <strong>perpendicolare</strong> ad essa (con intensità maggiore vicino alle <em>punte</em>: potere delle punte e parafulmini!).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Vettore campo elettrico ($\vec{E}$)</div>
  <p>In un punto dello spazio, il <strong>campo elettrico</strong> $\vec{E}$ è il rapporto tra la forza elettrica $\vec{F}$ subita da una piccola carica di prova positiva $q_0$ posta in quel punto e la carica stessa: $\vec{E} = \dfrac{\vec{F}}{q_0}$. Unità SI: $\text{N/C}$ (equivalente a $\text{V/m}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Densità superficiale di carica ($\sigma$)</div>
  <p>Per una superficie carica di area $A$ con carica totale $Q$ uniformemente distribuita, la <strong>densità superficiale di carica</strong> è $\sigma = \dfrac{Q}{A}$ (unità SI: $\text{C/m}^2$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Gabbia di Faraday</div>
  <p>Una <strong>gabbia di Faraday</strong> è un involucro chiuso in materiale conduttore (anche una rete metallica o la carrozzeria di un'automobile) capace di schermare completamente l'ambiente interno dai campi elettrostatici esterni ($\vec{E}_{\text{int}} = \vec{0}$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Principali espressioni del campo elettrico</div>
  <ul>
    <li><strong>Forza su una carica $q$ immersa in $\vec{E}$:</strong> $\vec{F} = q\,\vec{E}$ (stesso verso se $q > 0$, opposto se $q < 0$).</li>
    <li><strong>Carica puntiforme $Q$ (nel vuoto):</strong> $E = k_0\,\dfrac{|Q|}{r^2} = \dfrac{1}{4\pi\varepsilon_0}\,\dfrac{|Q|}{r^2}$.</li>
    <li><strong>Sfera conduttrice carica di raggio $R$ (carica $Q$):</strong>
      <ul>
        <li>Interno ($r < R$): $E = 0$.</li>
        <li>Esterno ($r \ge R$): $E = k_0\,\dfrac{|Q|}{r^2}$ (come una carica puntiforme al centro!).</li>
      </ul>
    </li>
    <li><strong>Singola lastra piana infinita ($\sigma$):</strong> $E = \dfrac{|\sigma|}{2\varepsilon_0}$ (costante, indipendente dalla distanza!).</li>
    <li><strong>Campo uniforme tra due lastre opposte ($+\sigma, -\sigma$):</strong> $E = \dfrac{\sigma}{\varepsilon_0 \varepsilon_r} = \dfrac{Q}{\varepsilon_0 \varepsilon_r A}$.</li>
    <li><strong>Teorema di Gauss:</strong> $\Phi_S(\vec{E}) = \dfrac{Q_{\text{int}}}{\varepsilon_0}$ (con $\varepsilon_0 \approx 8{,}85 \times 10^{-12}\,\text{C}^2/(\text{N}\cdot\text{m}^2)$).</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché il campo interno a un conduttore in equilibrio è nullo</div>
  <p>Supponiamo per assurdo che all'interno di un conduttore esistesse un campo elettrico $\vec{E}_{\text{int}} \neq \vec{0}$. Poiché un conduttore contiene cariche libere mobili (elettroni), queste subirebbero una forza $\vec{F} = -e\vec{E}_{\text{int}} \neq \vec{0}$ e si metterebbero in moto formando una corrente elettrica — contraddicendo l'ipotesi di <strong>equilibrio elettrostatico</strong>! Pertanto le cariche si ridistribuiscono istantaneamente finché il campo interno si annulla perfettamente ($\vec{E}_{\text{int}} = \vec{0}$). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Campo uniforme tra due lastre piane parallele opposte</div>
  <p>Una singola lastra infinita carica $+\sigma$ genera un campo $E_1 = \frac{\sigma}{2\varepsilon_0}$ uscente da entrambi i lati; una lastra $-\sigma$ genera un campo $E_2 = \frac{\sigma}{2\varepsilon_0}$ entrante da entrambi i lati.</p>
  <ul>
    <li><strong>Tra le due lastre:</strong> i due vettori $\vec{E}_1$ e $\vec{E}_2$ hanno lo <em>stesso verso</em> (da $+$ verso $-$), quindi si sommano: $E_{\text{in}} = \frac{\sigma}{2\varepsilon_0} + \frac{\sigma}{2\varepsilon_0} = \frac{\sigma}{\varepsilon_0}$.</li>
    <li><strong>All'esterno delle lastre:</strong> i due vettori hanno <em>versi opposti</em>, quindi si elidono perfettamente: $E_{\text{out}} = \frac{\sigma}{2\varepsilon_0} - \frac{\sigma}{2\varepsilon_0} = 0$. $\square$</li>
  </ul>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Moto di un elettrone in un campo elettrico uniforme</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un elettrone ($|q| = e = 1{,}6 \times 10^{-19}\,\text{C}$, $m = 9{,}1 \times 10^{-31}\,\text{kg}$) è posto in un campo elettrico uniforme $E = 910\,\text{N/C}$ diretto verso destra ($+x$). Determina modulo e verso della forza e dell'accelerazione subita dall'elettrone.</p>
    <ol class="step-list">
      <li>Poiché l'elettrone ha carica <em>negativa</em>, forza e accelerazione hanno verso opposto a $\vec{E}$, cioè <strong>verso sinistra ($-x$)</strong>.</li>
      <li>Modulo della forza:
      $$F = e\,E = (1{,}6 \times 10^{-19})(910) \approx 1{,}46 \times 10^{-16}\,\text{N}.$$</li>
      <li>Modulo dell'accelerazione:
      $$a = \frac{F}{m} = \frac{1{,}6 \times 10^{-19} \cdot 910}{9{,}1 \times 10^{-31}} = 1{,}6 \times 10^{-19} \cdot 10^{33} = 1{,}6 \times 10^{14}\,\text{m/s}^2!$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Campo elettrico al punto medio di un dipolo</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un dipolo è costituito da $q_1 = +4\,\text{nC}$ (in $x = 0$) e $q_2 = -4\,\text{nC}$ (in $x = 2\,\text{m}$). Calcola direzione, verso e modulo del campo elettrico risultante nel punto medio $M$ ($x = 1\,\text{m}$).</p>
    <ol class="step-list">
      <li>La distanza di $M$ da entrambe le cariche è $r = 1{,}0\,\text{m}$.</li>
      <li>Il campo $\vec{E}_1$ (uscente da $+q_1$) punta verso $+x$ (destra); il campo $\vec{E}_2$ (entrante in $-q_2$) punta anch'esso verso $+x$ (destra)! Quindi i due campi si <strong>sommano</strong>.</li>
      <li>Calcolo del modulo totale:
      $$E_1 = E_2 = (9 \times 10^9)\frac{4 \times 10^{-9}}{1^2} = 36\,\text{N/C} \implies E_{\text{tot}} = 36 + 36 = 72\,\text{N/C}$$
      diretto lungo $+x$ (dalla carica positiva verso quella negativa).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Equilibrio di una gocciolina carica in aria (Millikan)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una gocciolina d'olio di massa $m = 3{,}2 \times 10^{-15}\,\text{kg}$ e carica negativa $q = -2e$ resta sospesa immobile tra due piastre orizzontali parallele ($g = 10\,\text{m/s}^2$, $e = 1{,}6 \times 10^{-19}\,\text{C}$). Qual è il verso e il modulo del campo elettrico $\vec{E}$?</p>
    <ol class="step-list">
      <li>Per bilanciare il peso diretto verso il basso, la forza elettrica $\vec{F}_e = q\vec{E}$ deve puntare <strong>verso l'alto</strong>. Poiché la carica $q$ è <em>negativa</em>, il campo $\vec{E}$ deve puntare <strong>verso il basso</strong>!</li>
      <li>Imponiamo l'equilibrio $|q|E = mg$:
      $$E = \frac{mg}{2e} = \frac{(3{,}2 \times 10^{-15})(10)}{2(1{,}6 \times 10^{-19})} = \frac{3{,}2 \times 10^{-14}}{3{,}2 \times 10^{-19}} = 1{,}0 \times 10^5\,\text{N/C}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 220" width="740" height="220" role="img" aria-label="Linee di campo elettrico di una carica positiva, una negativa e un dipolo elettrico">
    <!-- Panel 1: +Q -->
    <rect x="16" y="16" width="212" height="188" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="122" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">Carica positiva (+Q)</text>
    <!-- 8 radial lines out -->
    <line x1="122" y1="116" x2="122" y2="54" stroke="#f78166" stroke-width="2"></line>
    <line x1="122" y1="116" x2="122" y2="178" stroke="#f78166" stroke-width="2"></line>
    <line x1="122" y1="116" x2="60" y2="116" stroke="#f78166" stroke-width="2"></line>
    <line x1="122" y1="116" x2="184" y2="116" stroke="#f78166" stroke-width="2"></line>
    <line x1="122" y1="116" x2="78" y2="72" stroke="#f78166" stroke-width="1.8"></line>
    <line x1="122" y1="116" x2="166" y2="72" stroke="#f78166" stroke-width="1.8"></line>
    <line x1="122" y1="116" x2="78" y2="160" stroke="#f78166" stroke-width="1.8"></line>
    <line x1="122" y1="116" x2="166" y2="160" stroke="#f78166" stroke-width="1.8"></line>
    <polygon points="122,50 117,60 127,60" fill="#f78166"></polygon>
    <polygon points="122,182 117,172 127,172" fill="#f78166"></polygon>
    <polygon points="56,116 66,111 66,121" fill="#f78166"></polygon>
    <polygon points="188,116 178,111 178,121" fill="#f78166"></polygon>
    <circle cx="122" cy="116" r="16" fill="#0d1117" stroke="#f78166" stroke-width="2.2"></circle>
    <text x="122" y="122" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="#f78166" text-anchor="middle">+</text>
    <text x="122" y="196" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Linee uscenti radialmente</text>

    <!-- Panel 2: Dipole -->
    <rect x="244" y="16" width="252" height="188" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="370" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">Dipolo elettrico (+q e −q)</text>
    <!-- straight middle line -->
    <line x1="322" y1="116" x2="418" y2="116" stroke="#39c5cf" stroke-width="2"></line>
    <polygon points="376,116 366,111 366,121" fill="#39c5cf"></polygon>
    <!-- curved dipole arcs -->
    <path d="M 314 102 Q 370 46, 426 102" fill="none" stroke="#39c5cf" stroke-width="2"></path>
    <path d="M 314 130 Q 370 186, 426 130" fill="none" stroke="#39c5cf" stroke-width="2"></path>
    <path d="M 304 100 Q 370 18, 436 100" fill="none" stroke="#39c5cf" stroke-width="1.6"></path>
    <path d="M 304 132 Q 370 214, 436 132" fill="none" stroke="#39c5cf" stroke-width="1.6"></path>
    <polygon points="376,74 366,69 366,79" fill="#39c5cf"></polygon>
    <polygon points="376,158 366,153 366,163" fill="#39c5cf"></polygon>
    <circle cx="308" cy="116" r="15" fill="#0d1117" stroke="#f78166" stroke-width="2.2"></circle>
    <text x="308" y="122" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#f78166" text-anchor="middle">+</text>
    <circle cx="432" cy="116" r="15" fill="#0d1117" stroke="#58a6ff" stroke-width="2.2"></circle>
    <text x="432" y="121" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="#58a6ff" text-anchor="middle">−</text>
    <text x="370" y="196" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Da (+) verso (−) · mai si incrociano</text>

    <!-- Panel 3: Uniform field -->
    <rect x="512" y="16" width="212" height="188" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="618" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Campo uniforme (piastre)</text>
    <!-- left + plate -->
    <rect x="540" y="60" width="12" height="110" rx="2" fill="rgba(247, 129, 102, 0.4)" stroke="#f78166" stroke-width="1.8"></rect>
    <text x="530" y="120" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#f78166" text-anchor="end">+</text>
    <!-- right - plate -->
    <rect x="684" y="60" width="12" height="110" rx="2" fill="rgba(88, 166, 255, 0.4)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="706" y="120" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#58a6ff">−</text>
    <!-- parallel arrows -->
    <line x1="556" y1="74" x2="678" y2="74" stroke="#3fb950" stroke-width="2"></line>
    <line x1="556" y1="98" x2="678" y2="98" stroke="#3fb950" stroke-width="2"></line>
    <line x1="556" y1="122" x2="678" y2="122" stroke="#3fb950" stroke-width="2"></line>
    <line x1="556" y1="146" x2="678" y2="146" stroke="#3fb950" stroke-width="2"></line>
    <polygon points="682,74 672,69 672,79" fill="#3fb950"></polygon>
    <polygon points="682,98 672,93 672,103" fill="#3fb950"></polygon>
    <polygon points="682,122 672,117 672,127" fill="#3fb950"></polygon>
    <polygon points="682,146 672,141 672,151" fill="#3fb950"></polygon>
    <text x="618" y="196" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">E = σ / ε₀ = cost ovunque</text>
  </svg>
  <div class="visual-caption">Figura 1 — Configurazioni canoniche delle linee di forza del campo elettrico.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 160" width="720" height="160" role="img" aria-label="Grafico del modulo del campo elettrico in funzione della distanza r dal centro di una sfera conduttrice carica di raggio R">
    <defs>
      <marker id="m502-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>
    <!-- axes -->
    <line x1="80" y1="126" x2="460" y2="126" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m502-ax)"></line>
    <line x1="80" y1="138" x2="80" y2="24" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m502-ax)"></line>
    <text x="466" y="130" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">r</text>
    <text x="58" y="30" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">E(r)</text>
    <!-- E = 0 inside -->
    <line x1="80" y1="126" x2="180" y2="126" stroke="#3fb950" stroke-width="3.6"></line>
    <!-- Jump at R -->
    <line x1="180" y1="126" x2="180" y2="42" stroke="#e3b341" stroke-width="1.6" stroke-dasharray="4,3"></line>
    <!-- 1/r^2 decay outside -->
    <path d="M 180 42 Q 225 98, 430 120" fill="none" stroke="#58a6ff" stroke-width="3"></path>
    <text x="180" y="144" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">R</text>
    <text x="130" y="114" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#3fb950" text-anchor="middle">E = 0</text>
    <text x="295" y="76" font-family="ui-monospace, monospace" font-size="11" fill="#58a6ff">E = k₀Q / r²</text>
    <!-- Summary box -->
    <rect x="498" y="28" width="204" height="104" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.3"></rect>
    <text x="600" y="54" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">Sfera conduttrice carica</text>
    <text x="514" y="80" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950">• Interno (r &lt; R): E = 0</text>
    <text x="514" y="100" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341">• Superficie: E = k₀Q/R²</text>
    <text x="514" y="120" font-family="system-ui, sans-serif" font-size="11" fill="#58a6ff">• Esterno: come carica punt.</text>
  </svg>
  <div class="visual-caption">Figura 2 — Modulo del campo elettrico dentro e fuori una sfera conduttrice carica di raggio $R$ in equilibrio elettrostatico.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che il campo elettrico dipenda dalla carica di prova $q_0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se raddoppio la carica di prova $q_0$, il campo elettrico $\vec{E} = \vec{F}/q_0$ si dimezza».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> raddoppiando $q_0$, per la legge di Coulomb raddoppia anche la forza $\vec{F}$: il rapporto $\vec{F}/q_0$ resta identico!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il campo elettrico dipende solo dalle <em>cariche sorgenti</em> e dalla posizione, mai da $q_0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Affermare che un elettrone si muova nello stesso verso di $\vec{E}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> disegnare la forza su un elettrone concorde alle linee del campo elettrico.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il verso delle linee di campo corrisponde alla forza su una carica <em>positiva</em>. Per un elettrone ($q = -e < 0$), $\vec{F} = -e\vec{E}$ ha verso <strong>opposto</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> carica $+$ spinta lungo $\vec{E}$; carica $-$ spinta contro $\vec{E}$ (verso le piastre positive).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere campo di un dipolo al punto medio con zero</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Al centro tra $+q$ e $-q$ il campo elettrico è zero per simmetria».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> al centro di un dipolo $+q$ respinge verso destra e $-q$ attira verso destra: i due campi si <strong>sommano</strong> ($E = 2k_0 q/(d/2)^2$)! È il <em>potenziale scalare</em> (lezione 5.3) che si annulla lì.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il campo è nullo al centro tra due cariche <strong>dello stesso segno</strong> ($+q$ e $+q$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Pensare che dentro una sfera metallica cava carica ci sia campo intenso</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Al centro di un guscio metallico carico positivamente si accumula un forte campo elettrico».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> tutte le cariche si dispongono sulla superficie esterna e, per simmetria e gabbia di Faraday, il campo in tutta la cavità interna è <strong>zero</strong>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> in qualsiasi conduttore in equilibrio elettrostatico $\vec{E}_{\text{int}} = \vec{0}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Campo elettrico:</strong> $\vec{E} = \vec{F}/q_0$ ($\text{N/C} = \text{V/m}$), indipendente da $q_0$. Forza: $\vec{F} = q\vec{E}$ (opposta a $\vec{E}$ per $q < 0$).</li>
    <li><strong>Carica puntiforme:</strong> $E = k_0|Q|/r^2$ (uscente da $+$, entrante in $-$).</li>
    <li><strong>Linee di forza:</strong> da $+$ a $-$; densità $\propto |\vec{E}|$; mai si incrociano.</li>
    <li><strong>Campo uniforme tra lastre opposte:</strong> $E = \sigma / (\varepsilon_0\varepsilon_r)$, costante ovunque tra le piastre.</li>
    <li><strong>Conduttori in equilibrio:</strong> $\vec{E}_{\text{int}} = \vec{0}$ (gabbia di Faraday), carica solo in superficie esterna, $\vec{E} \perp$ alla superficie.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Una carica puntiforme di prova $q_0 = +5{,}0\,\text{nC}$ posta in un punto $P$ subisce una forza elettrica di modulo $F = 2{,}0 \times 10^{-4}\,\text{N}$ diretta verso Nord. Determina modulo, direzione e verso del campo elettrico in $P$ e la forza che subirebbe una carica $q = -10\,\text{nC}$ posta nello stesso punto.</p>`,
      answer: String.raw`$E = 4{,}0 \times 10^4\,\text{N/C}$ verso Nord; $\vec{F}' = 4{,}0 \times 10^{-4}\,\text{N}$ verso Sud.`,
      solution: String.raw`
<ol>
  <li>$E = \dfrac{F}{q_0} = \dfrac{2{,}0 \times 10^{-4}}{5{,}0 \times 10^{-9}} = 4{,}0 \times 10^4\,\text{N/C}$, verso <strong>Nord</strong> (stesso verso della forza su carica positiva).</li>
  <li>$F' = |q|E = (10 \times 10^{-9})(4{,}0 \times 10^4) = 4{,}0 \times 10^{-4}\,\text{N}$, verso <strong>Sud</strong> (opposto a $\vec{E}$ perché $q < 0$).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Calcola il modulo del campo elettrico generato nel vuoto da una carica puntiforme $Q = +3{,}0\,\mu\text{C}$ alla distanza $r = 3{,}0\,\text{m}$ ($k_0 = 9{,}0 \times 10^9\,\text{N}\cdot\text{m}^2/\text{C}^2$).</p>`,
      answer: String.raw`$E = 3000\,\text{N/C}$ ($3{,}0 \times 10^3\,\text{N/C}$).`,
      solution: String.raw`
$$E = k_0\,\frac{|Q|}{r^2} = (9{,}0 \times 10^9)\,\frac{3{,}0 \times 10^{-6}}{9{,}0} = 3{,}0 \times 10^3\,\text{N/C}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una sfera conduttrice di raggio $R = 10\,\text{cm}$ possiede una carica totale $Q = +2{,}0\,\mu\text{C}$. Determina il modulo del campo elettrico: (a) a distanza $r = 5\,\text{cm}$ dal centro; (b) sulla superficie ($r = 10\,\text{cm}$); (c) a distanza $r = 20\,\text{cm}$ dal centro.</p>`,
      answer: String.raw`(a) $0\,\text{N/C}$; (b) $1{,}8 \times 10^6\,\text{N/C}$; (c) $4{,}5 \times 10^5\,\text{N/C}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $r = 5\,\text{cm} < R$:</strong> punto interno al conduttore in equilibrio $\implies E = 0\,\text{N/C}$.</li>
  <li><strong>(b) $r = R = 0{,}10\,\text{m}$:</strong>
  $$E = (9 \times 10^9)\frac{2 \times 10^{-6}}{(0{,}10)^2} = \frac{1{,}8 \times 10^4}{10^{-2}} = 1{,}8 \times 10^6\,\text{N/C}.$$</li>
  <li><strong>(c) $r = 0{,}20\,\text{m} = 2R$:</strong> raddoppiando la distanza il campo diventa $1/4$:
  $$E = \frac{1{,}8 \times 10^6}{4} = 4{,}5 \times 10^5\,\text{N/C}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Ai vertici di un quadrato di lato $L$ sono fissate quattro cariche: $+q, -q, +q, -q$ in ordine ciclico. Quanto vale il campo elettrico risultante al centro del quadrato? E se invece fossero tutte e quattro uguali a $+q$?</p>`,
      answer: String.raw`In entrambi i casi $\vec{E}_{\text{centro}} = \vec{0}$ per simmetria.`,
      solution: String.raw`
<p>Nel caso $(+q, -q, +q, -q)$, le due cariche $+q$ occupano vertici <em>diametralmente opposti</em>: generano al centro campi di ugual modulo e versi opposti che si elidono. Lo stesso vale per le due cariche $-q$ sull'altra diagonale. Totale: $\vec{E} = \vec{0}$.</p>
<p>Anche nel caso di quattro cariche uguali $+q$, ciascuna coppia diametralmente opposta si elide esattamente: $\vec{E} = \vec{0}$.</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti affermazioni sulle <strong>linee di forza</strong> del campo elettrico elettrostatico è <strong>falsa</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`In ogni punto sono tangenti al vettore campo elettrico` },
        { label: "B", text: String.raw`Escono dalle cariche positive ed entrano nelle cariche negative` },
        { label: "C", text: String.raw`Si infittiscono nelle regioni dove il campo è più intenso` },
        { label: "D", text: String.raw`Possono incrociarsi in un punto in cui agiscono più cariche` },
        { label: "E", text: String.raw`Sono perpendicolari alla superficie di un conduttore in equilibrio elettrostatico` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Due linee di campo elettrostatico <strong>non si incrociano mai</strong>: se si incrociassero, nel punto d'intersezione il vettore $\vec{E}$ dovrebbe avere simultaneamente due direzioni tangenti diverse, il che è impossibile (il campo risultante è unico!). Quindi l'affermazione falsa è <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A, B, C ed E:</strong> sono tutte proprietà rigorose e verificate delle linee del campo elettrostatico.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un protone (carica $+e$) e un elettrone (carica $-e$) vengono lasciati liberi da fermi nello stesso campo elettrico uniforme $\vec{E}$. Come si confrontano i moduli delle <strong>forze</strong> ($F_p, F_e$) e delle <strong>accelerazioni</strong> ($a_p, a_e$) subite dalle due particelle?</p>`,
      options: [
        { label: "A", text: String.raw`$F_p = F_e$ e $a_p = a_e$` },
        { label: "B", text: String.raw`$F_p > F_e$ e $a_p = a_e$` },
        { label: "C", text: String.raw`$F_p = F_e$ e $a_e \gg a_p$` },
        { label: "D", text: String.raw`$F_e > F_p$ e $a_e \gg a_p$` },
        { label: "E", text: String.raw`$F_p = F_e$ e $a_p \gg a_e$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Entrambe le particelle hanno lo stesso modulo di carica ($|q| = e$) nello stesso campo $E$: pertanto subiscono la <strong>stessa forza in modulo</strong> ($F_p = F_e = eE$, in versi opposti!).</p>
<p>Poiché la massa del protone è circa $1836$ volte maggiore di quella dell'elettrone ($m_p \approx 1836\,m_e$), dal 2° principio ($a = F/m$) risulta <strong>$a_e \approx 1836\,a_p \gg a_p$</strong> (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> ignora la grande differenza tra $m_p$ e $m_e$.</li>
    <li><strong>B e D:</strong> attribuiscono forze diverse pur essendo $|q_p| = |q_e|$.</li>
    <li><strong>E:</strong> assegna erroneamente l'accelerazione maggiore alla particella più pesante.</li>
  </ul>
</div>
`
    }
  ]
};
