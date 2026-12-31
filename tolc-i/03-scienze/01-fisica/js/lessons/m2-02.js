window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-02"] = {
  id: "m2-02",
  sections: {
    intro: String.raw`
<p>I <strong>tre principi della dinamica</strong> formulati da Isaac Newton nel 1687 costituiscono il pilastro dell'intera meccanica classica. Con tre enunciati compatti spiegano la quiete, il moto rettilineo uniforme, la caduta dei gravi, le curve automobilistiche, i razzi nello spazio e le bilance negli ascensori.</p>
<p>Nel TOLC-I i quesiti sui principi di Newton verificano sia la capacità di calcolo ($\vec{F}_{\text{ris}} = m\vec{a}$, sistemi di blocchi, macchina di Atwood, forza centripeta), sia soprattutto la <em>comprensione concettuale</em>: quando si applica il principio d'inerzia, che cosa sono i sistemi inerziali e perché la coppia di azione e reazione <strong>non si annulla mai</strong> sullo stesso corpo.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Enunciare e applicare la <strong>legge d'inerzia</strong> (1° principio) e distinguere <strong>sistemi inerziali</strong> da sistemi non inerziali.</li>
  <li>Utilizzare la <strong>legge fondamentale della dinamica</strong> (2° principio, $\vec{F}_{\text{ris}} = m\vec{a}$) su singoli corpi e sistemi di corpi collegati tramite <strong>diagramma di corpo libero</strong>.</li>
  <li>Applicare correttamente il <strong>principio di azione e reazione</strong> (3° principio, $\vec{F}_{AB} = -\vec{F}_{BA}$), individuando i due corpi distinti su cui agiscono le forze.</li>
  <li>Riconoscere il ruolo della <strong>forza centripeta</strong> come risultante radiale nel moto circolare uniforme ($F_c = mv^2/r$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.3, 1.4, 1.5 e 2.1: accelerazione, accelerazione centripeta, forza peso, reazione normale, tensione, attrito dinamico e scomposizione sul piano inclinato.</p>
`,
    theory: String.raw`
<h3>1. Primo principio: la legge d'inerzia</h3>
<p>L'intuizione quotidiana (ereditata da Aristotele) porta a credere che per mantenere in moto un corpo serva una forza continua, solo perché sulla Terra agisce sempre l'attrito. Galileo e Newton hanno ribaltato questa visione: un corpo mantiene spontaneamente il proprio stato di <strong>quiete</strong> o di <strong>moto rettilineo uniforme</strong> (cioè $\vec{v} = \text{cost}$) finché non interviene una forza risultante esterna non nulla.</p>
<p>La tendenza dei corpi ad opporsi alle variazioni della loro velocità si chiama <strong>inerzia</strong>, e la sua misura quantitativa è la <strong>massa inerziale $m$</strong>. Il primo principio definisce anche i <strong>sistemi di riferimento inerziali</strong> (quelli in cui la legge d'inerzia vale, come le stelle fisse o, con ottima approssimazione, la superficie terrestre; qualunque sistema che si muova di MRU rispetto a un sistema inerziale è a sua volta inerziale). In un sistema accelerato (es. un autobus che frena) compaiono <em>forze apparenti</em> o fittizie (come la spinta in avanti dei passeggeri) che non derivano da interazioni fisiche reali.</p>

<h3>2. Secondo principio: legge fondamentale della dinamica</h3>
<p>Quando la forza risultante $\vec{F}_{\text{ris}} = \sum \vec{F}_i$ non è nulla, il corpo subisce un'accelerazione $\vec{a}$ direttamente proporzionale a $\vec{F}_{\text{ris}}$, con la stessa direzione e lo stesso verso, e inversamente proporzionale alla massa $m$: $\vec{F}_{\text{ris}} = m\vec{a}$ (per massa costante). È fondamentale ricordare che nella formula compare la <strong>somma vettoriale di tutte le forze</strong>, non una forza isolata: un'auto può viaggiare a velocità costante ($a = 0$) pur col motore acceso, perché la forza motrice è bilanciata esattamente dalle resistenze ($\vec{F}_{\text{ris}} = \vec{0}$).</p>
<p>Nel <strong>moto circolare uniforme</strong> la risultante delle forze ha componente tangenziale nulla e componente radiale (detta <strong>forza centripeta</strong>) pari a $F_c = ma_c = \frac{mv^2}{r} = m\omega^2 r$. La forza centripeta non è una nuova forza della natura: è il <em>ruolo</em> svolto da una forza reale (tensione della fune, attrito pneumatici-asfalto, gravità per un pianeta).</p>

<h3>3. Terzo principio: azione e reazione</h3>
<p>Ogni forza nasce sempre dall'interazione reciproca tra <strong>due</strong> corpi $A$ e $B$: se $A$ esercita una forza $\vec{F}_{AB}$ su $B$, allora $B$ esercita simultaneamente una forza $\vec{F}_{BA}$ su $A$ avente <em>stesso modulo, stessa direzione e verso opposto</em>: $\vec{F}_{AB} = -\vec{F}_{BA}$.</p>
<p>La conseguenza più importante — e più testata nel TOLC-I — è che azione e reazione agiscono <strong>su due corpi diversi</strong>, quindi <em>non si equilibrano né si annullano mai tra loro</em>! L'uguaglianza in modulo non implica affatto accelerazioni uguali: se una mosca si schianta contro un camion, le due forze d'urto sono identiche in modulo, ma la mosca ha massa minuscola e subisce un'accelerazione enormemente maggiore ($a = F/m$).</p>

<h3>4. Il metodo del diagramma di corpo libero</h3>
<p>Per risolvere qualunque problema di dinamica (blocchi a contatto, piani inclinati, ascensori, carrucole di Atwood):</p>
<ol>
  <li>Isola mentalmente ogni singolo corpo e disegna <em>tutte e sole</em> le forze esterne che agiscono <strong>su di esso</strong>.</li>
  <li>Scegli un sistema di assi cartesiani opportuno (di norma uno parallelo alla direzione dell'accelerazione).</li>
  <li>Scrivi $\sum F_x = ma_x$ e $\sum F_y = ma_y$ per ciascun corpo.</li>
  <li>Collega i corpi tramite i vincoli cinematici (es. stessa accelerazione $a$ in modulo se legati da fune inestensibile) e la stessa tensione $T$ (per fune e carrucola ideali).</li>
</ol>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Primo principio (Legge d'inerzia)</div>
  <p>In un sistema di riferimento inerziale, un corpo su cui non agiscono forze, o sul quale la risultante delle forze esterne è nulla ($\sum \vec{F} = \vec{0}$), permane nel proprio stato di quiete o di moto rettilineo uniforme ($\vec{v} = \text{cost}$, quindi $\vec{a} = \vec{0}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Secondo principio della dinamica</div>
  <p>In un sistema inerziale, l'accelerazione $\vec{a}$ di un corpo di massa costante $m$ è data dalla relazione vettoriale $\vec{F}_{\text{ris}} = m\vec{a}$, ovvero $\vec{a} = \dfrac{\sum \vec{F}_i}{m}$. Nel SI, $1\,\text{N} = 1\,\text{kg}\cdot\text{m/s}^2$ è la forza che imprime a una massa di $1\,\text{kg}$ l'accelerazione di $1\,\text{m/s}^2$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Terzo principio (Azione e reazione)</div>
  <p>Se un corpo $A$ esercita una forza $\vec{F}_{A\to B}$ su un corpo $B$, allora il corpo $B$ esercita simultaneamente su $A$ una forza $\vec{F}_{B\to A}$ uguale in modulo e direzione ma di verso opposto: $\vec{F}_{A\to B} = -\vec{F}_{B\to A}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Sistema di riferimento inerziale</div>
  <p>Un <strong>sistema inerziale</strong> è un sistema di riferimento in cui vale il primo principio della dinamica. Tutti i sistemi in moto rettilineo uniforme rispetto a un sistema inerziale sono anch'essi inerziali; tutti i sistemi accelerati o in rotazione sono <em>non inerziali</em>.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formulazioni operative dei tre principi e casi classici</div>
  <ul>
    <li><strong>Equilibrio (1° principio):</strong> $\sum \vec{F}_i = \vec{0} \iff \vec{v} = \text{cost}$.</li>
    <li><strong>2° principio (componenti):</strong> $\sum F_x = m\,a_x$, $\;\sum F_y = m\,a_y$.</li>
    <li><strong>3° principio:</strong> $\vec{F}_{AB} = -\vec{F}_{BA} \implies |\vec{F}_{AB}| = |\vec{F}_{BA}|$.</li>
    <li><strong>Forza centripeta (MCU):</strong> $F_c = m\,\dfrac{v^2}{r} = m\,\omega^2 r$.</li>
    <li><strong>Peso apparente in ascensore</strong> (asse verso l'alto, $a > 0$ se accelera verso l'alto o frena scendendo):
    $$N = m(g + a).$$
    In caduta libera ($a = -g$): $N = 0$ (<em>assenza di peso apparente</em>).</li>
    <li><strong>Piano inclinato (discesa):</strong>
      <ul>
        <li>Senza attrito: $a = g\sin\theta$ (indipendente da $m$).</li>
        <li>Con attrito dinamico $\mu_d$: $a = g(\sin\theta - \mu_d\cos\theta)$.</li>
      </ul>
    </li>
    <li><strong>Macchina di Atwood</strong> (due masse $m_1 > m_2$ collegate da fune su carrucola ideale):
    $$a = \frac{m_1 - m_2}{m_1 + m_2}\,g, \qquad T = \frac{2\,m_1 m_2}{m_1 + m_2}\,g.$$</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Accelerazione e tensione nella macchina di Atwood</div>
  <p>Consideriamo due masse $m_1 > m_2$ appese ai lati di una carrucola ideale priva di massa e attrito, unite da una fune inestensibile. La massa $m_1$ scende con accelerazione $a$, la massa $m_2$ sale con la stessa accelerazione in modulo $a$, e la tensione $T$ ha uguale modulo su entrambe.</p>
  <p>Scriviamo il 2° principio per ciascuna massa lungo il verso del proprio moto:</p>
  $$\begin{cases} m_1 g - T = m_1 a \\ T - m_2 g = m_2 a \end{cases}$$
  <p>Sommiamo membro a membro le due equazioni (la tensione interna $T$ si elide):</p>
  $$(m_1 - m_2)g = (m_1 + m_2)a \implies a = \frac{m_1 - m_2}{m_1 + m_2}\,g.$$
  <p>Sostituendo $a$ nella seconda equazione otteniamo la tensione:</p>
  $$T = m_2(g + a) = m_2 g \left(1 + \frac{m_1 - m_2}{m_1 + m_2}\right) = \frac{2\,m_1 m_2}{m_1 + m_2}\,g.$$
  <p>Controllo ai casi limite: se $m_1 = m_2$, allora $a = 0$ e $T = m_1 g$; se $m_2 = 0$, allora $a = g$ (caduta libera) e $T = 0$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Accelerazione su un piano inclinato scabro</div>
  <p>Per un blocco di massa $m$ che scivola verso il basso lungo un piano inclinato di angolo $\theta$ con attrito dinamico $\mu_d$, lungo la normale vale $N = mg\cos\theta$ (quindi $f_d = \mu_d mg\cos\theta$ diretta verso l'alto). Lungo il piano verso il basso:</p>
  $$P_\parallel - f_d = ma \implies mg\sin\theta - \mu_d mg\cos\theta = ma.$$
  <p>Dividendo per $m > 0$ otteniamo $a = g(\sin\theta - \mu_d\cos\theta)$. Se $\mu_d = 0$ si riduce a $a = g\sin\theta$. Il corpo scende a velocità costante ($a = 0$) quando $\tan\theta = \mu_d$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Due blocchi a contatto spinti su piano liscio</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due blocchi $A$ ($m_A = 3{,}0\,\text{kg}$) e $B$ ($m_B = 5{,}0\,\text{kg}$) sono appoggiati a contatto su un piano orizzontale privo di attrito. Una forza orizzontale $F = 24\,\text{N}$ spinge il blocco $A$ verso $B$. Calcola l'accelerazione del sistema e la forza di contatto $F_{AB}$ tra i due blocchi.</p>
    <ol class="step-list">
      <li>Trattiamo prima i due blocchi come un unico sistema di massa totale $m_{\text{tot}} = 3{,}0 + 5{,}0 = 8{,}0\,\text{kg}$ (le forze interne di contatto si elidono nel sistema globale):
      $$a = \frac{F}{m_A + m_B} = \frac{24}{8{,}0} = 3{,}0\,\text{m/s}^2.$$</li>
      <li>Isoliamo il solo blocco $B$: l'unica forza orizzontale agente su $B$ è la spinta $F_{AB}$ esercitata da $A$. Per il 2° principio su $B$:
      $$F_{AB} = m_B \cdot a = 5{,}0 \cdot 3{,}0 = 15\,\text{N}.$$</li>
      <li>Verifica sul blocco $A$: per il 3° principio, $B$ spinge indietro $A$ con $F_{BA} = 15\,\text{N}$. Quindi $F_{\text{ris},A} = F - F_{BA} = 24 - 15 = 9{,}0\,\text{N} = 3{,}0 \cdot 3{,}0 = m_A a$. Perfetto!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Peso apparente in un ascensore</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una persona di massa $m = 60\,\text{kg}$ sale su una bilancia pesapersone dentro un ascensore ($g = 10\,\text{m/s}^2$). Quanto segna la bilancia (in $\text{N}$) nei seguenti tre casi? (a) L'ascensore sale a velocità costante; (b) parte verso l'alto con accelerazione $2{,}0\,\text{m/s}^2$; (c) frena salendo con decelerazione $2{,}0\,\text{m/s}^2$.</p>
    <ol class="step-list">
      <li>La bilancia misura il modulo della reazione normale $N$ che esercita sui piedi della persona. Fissiamo l'asse $+y$ verso l'alto: $N - mg = ma \implies N = m(g + a)$.</li>
      <li><strong>(a) Velocità costante ($a = 0$):</strong>
      $$N = 60(10 + 0) = 600\,\text{N} \quad (\text{uguale al peso reale}).$$</li>
      <li><strong>(b) Accelera verso l'alto ($a = +2{,}0\,\text{m/s}^2$):</strong>
      $$N = 60(10 + 2{,}0) = 720\,\text{N} \quad (\text{sembra più pesante}).$$</li>
      <li><strong>(c) Frena mentre sale ($a = -2{,}0\,\text{m/s}^2$):</strong> l'accelerazione è diretta verso il basso perché la velocità positiva diminuisce!
      $$N = 60(10 - 2{,}0) = 480\,\text{N} \quad (\text{sembra più leggero}).$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Forza centripeta e tensione massima di una fune</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una sfera di massa $m = 2{,}0\,\text{kg}$ legata a una fune lunga $r = 1{,}0\,\text{m}$ ruota in un piano orizzontale liscio di moto circolare uniforme. Se la fune può sopportare una tensione massima $T_{\max} = 50\,\text{N}$ prima di spezzarsi, qual è la velocità massima $v_{\max}$ della sfera? E cosa accade alla traiettoria nell'istante in cui la fune si rompe?</p>
    <ol class="step-list">
      <li>Nel piano orizzontale la tensione della fune è l'unica forza radiale e svolge interamente il ruolo di forza centripeta:
      $$T = F_c = \frac{mv^2}{r}.$$</li>
      <li>Imponendo $T = T_{\max} = 50\,\text{N}$:
      $$\frac{2{,}0 \cdot v_{\max}^2}{1{,}0} = 50 \implies v_{\max}^2 = 25 \implies v_{\max} = 5{,}0\,\text{m/s}.$$</li>
      <li><strong>Dopo la rottura della fune:</strong> scompare la forza centripeta ($\vec{F}_{\text{ris}} = \vec{0}$ sul piano orizzontale). Per il <strong>primo principio di inerzia</strong>, la sfera non parte radialmente verso l'esterno, bensì prosegue in linea retta lungo la <strong>tangente</strong> alla circonferenza nel punto di rottura, con velocità costante di $5{,}0\,\text{m/s}$!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Macchina di Atwood e diagrammi di corpo libero delle due masse m1 e m2">
    <defs>
      <marker id="m202-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
      <marker id="m202-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
      <marker id="m202-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950"></path>
      </marker>
    </defs>

    <!-- Left: Pulley system -->
    <rect x="20" y="18" width="290" height="210" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="165" y="40" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Macchina di Atwood (m₁ &gt; m₂)</text>
    <!-- Ceiling mount -->
    <line x1="165" y1="54" x2="165" y2="82" stroke="#9aa4b2" stroke-width="3"></line>
    <line x1="125" y1="54" x2="205" y2="54" stroke="#9aa4b2" stroke-width="3"></line>
    <!-- Pulley -->
    <circle cx="165" cy="96" r="24" fill="#0d1117" stroke="#c9d1d9" stroke-width="2.5"></circle>
    <circle cx="165" cy="96" r="4" fill="#e3b341"></circle>
    <!-- Rope -->
    <line x1="141" y1="96" x2="141" y2="152" stroke="#e3b341" stroke-width="2"></line>
    <line x1="189" y1="96" x2="189" y2="178" stroke="#e3b341" stroke-width="2"></line>
    <!-- m2 left (smaller) -->
    <rect x="123" y="152" width="36" height="32" rx="4" fill="rgba(88, 166, 255, 0.2)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="141" y="172" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">m₂</text>
    <line x1="106" y1="176" x2="106" y2="148" stroke="#3fb950" stroke-width="2" marker-end="url(#m202-green)"></line>
    <text x="96" y="166" font-family="ui-monospace, monospace" font-size="11" fill="#3fb950" text-anchor="end">a</text>
    <!-- m1 right (larger) -->
    <rect x="167" y="178" width="44" height="40" rx="4" fill="rgba(247, 129, 102, 0.2)" stroke="#f78166" stroke-width="2"></rect>
    <text x="189" y="202" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">m₁</text>
    <line x1="228" y1="182" x2="228" y2="210" stroke="#3fb950" stroke-width="2" marker-end="url(#m202-green)"></line>
    <text x="236" y="200" font-family="ui-monospace, monospace" font-size="11" fill="#3fb950">a</text>

    <!-- Right: Free-Body Diagrams -->
    <rect x="332" y="18" width="388" height="210" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="526" y="40" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Diagrammi di corpo libero</text>

    <!-- FBD m2 -->
    <circle cx="425" cy="128" r="16" fill="rgba(88, 166, 255, 0.2)" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="425" y="132" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">m₂</text>
    <line x1="425" y1="112" x2="425" y2="62" stroke="#58a6ff" stroke-width="2.6" marker-end="url(#m202-blue)"></line>
    <text x="436" y="74" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff">T</text>
    <line x1="425" y1="144" x2="425" y2="178" stroke="#f78166" stroke-width="2.6" marker-end="url(#m202-red)"></line>
    <text x="436" y="176" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166">m₂g</text>
    <text x="425" y="208" font-family="ui-monospace, monospace" font-size="11" fill="#e3b341" text-anchor="middle">T − m₂g = m₂a</text>
    <text x="425" y="222" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">(T &gt; m₂g: sale)</text>

    <!-- Divider -->
    <line x1="526" y1="54" x2="526" y2="214" stroke="#30363d" stroke-width="1" stroke-dasharray="4,4"></line>

    <!-- FBD m1 -->
    <circle cx="622" cy="128" r="18" fill="rgba(247, 129, 102, 0.2)" stroke="#f78166" stroke-width="2"></circle>
    <text x="622" y="132" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">m₁</text>
    <line x1="622" y1="110" x2="622" y2="62" stroke="#58a6ff" stroke-width="2.6" marker-end="url(#m202-blue)"></line>
    <text x="634" y="74" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff">T</text>
    <line x1="622" y1="146" x2="622" y2="192" stroke="#f78166" stroke-width="2.6" marker-end="url(#m202-red)"></line>
    <text x="634" y="186" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166">m₁g</text>
    <text x="622" y="208" font-family="ui-monospace, monospace" font-size="11" fill="#e3b341" text-anchor="middle">m₁g − T = m₁a</text>
    <text x="622" y="222" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">(m₁g &gt; T: scende)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Macchina di Atwood e diagrammi di corpo libero separati. La tensione $T$ ha valore intermedio tra i due pesi: $m_2 g < T < m_1 g$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 185" width="720" height="185" role="img" aria-label="Coppia azione e reazione tra libro appoggiato e tavolo, distinta dall'equilibrio peso-normale sul libro">
    <defs>
      <marker id="m202-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950"></path>
      </marker>
      <marker id="m202-dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
      <marker id="m202-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#39c5cf"></path>
      </marker>
    </defs>

    <!-- Left: Equilibrium (NOT 3rd law) -->
    <rect x="20" y="16" width="320" height="154" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="180" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">EQUILIBRIO (stesso corpo: 1°/2° principio)</text>
    <rect x="115" y="92" width="130" height="24" rx="3" fill="rgba(88, 166, 255, 0.2)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="180" y="108" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Libro</text>
    <line x1="180" y1="92" x2="180" y2="52" stroke="#3fb950" stroke-width="2.6" marker-end="url(#m202-up)"></line>
    <text x="190" y="64" font-family="ui-monospace, monospace" font-size="11" fill="#3fb950">N (su libro)</text>
    <line x1="180" y1="116" x2="180" y2="152" stroke="#f78166" stroke-width="2.6" marker-end="url(#m202-dn)"></line>
    <text x="190" y="144" font-family="ui-monospace, monospace" font-size="11" fill="#f78166">P (su libro)</text>
    <text x="58" y="158" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">NON è coppia azione-reazione!</text>

    <!-- Right: True 3rd law pair -->
    <rect x="380" y="16" width="320" height="154" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="540" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">AZIONE-REAZIONE (2 corpi diversi: 3° princ.)</text>
    <!-- book -->
    <rect x="465" y="68" width="150" height="22" rx="3" fill="rgba(88, 166, 255, 0.2)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="540" y="83" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Libro (A)</text>
    <!-- table -->
    <rect x="440" y="114" width="200" height="20" rx="2" fill="rgba(201, 209, 217, 0.14)" stroke="#9aa4b2" stroke-width="1.8"></rect>
    <text x="540" y="128" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Tavolo (B)</text>
    <!-- pair -->
    <line x1="510" y1="68" x2="510" y2="46" stroke="#3fb950" stroke-width="2.5" marker-end="url(#m202-up)"></line>
    <text x="500" y="56" font-family="ui-monospace, monospace" font-size="10.5" fill="#3fb950" text-anchor="end">F_{B→A}</text>
    <line x1="570" y1="134" x2="570" y2="156" stroke="#39c5cf" stroke-width="2.5" marker-end="url(#m202-cy)"></line>
    <text x="580" y="152" font-family="ui-monospace, monospace" font-size="10.5" fill="#39c5cf">F_{A→B}</text>
    <text x="540" y="106" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">F_{B→A} = −F_{A→B}</text>
  </svg>
  <div class="visual-caption">Figura 2 — Distinzione chiave per il TOLC-I: peso e reazione normale agiscono <em>sullo stesso libro</em> (si equilibrano, non sono coppia di Newton); la vera coppia azione-reazione è tra libro e tavolo (due corpi distinti, stessa natura di contatto).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Credere che peso $\vec{P}$ e reazione normale $\vec{N}$ siano coppia di azione e reazione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un vaso sul tavolo resta fermo per il terzo principio della dinamica, perché il peso e la normale sono azione e reazione».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le forze di azione e reazione agiscono su <em>due corpi diversi</em> e sono della <em>stessa natura fisica</em>. Qui sia $\vec{P}$ sia $\vec{N}$ agiscono sullo stesso vaso! La reazione al peso terrestre è la forza gravitazionale con cui il vaso attira la Terra verso l'alto; la reazione alla normale del tavolo è la spinta del vaso sul tavolo verso il basso.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> l'equilibrio $\vec{N} + \vec{P} = \vec{0}$ sul vaso discende dal <strong>primo principio</strong>, non dal terzo.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che in un urto il corpo più pesante eserciti una forza maggiore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un camion che urta un'utilitaria esercita sull'utilitaria una forza molto più intensa di quella che l'utilitaria esercita sul camion».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> viola direttamente il terzo principio! Le due forze d'urto hanno <strong>identico modulo</strong> ($F_{12} = F_{21}$). L'utilitaria subisce conseguenze ben più gravi perché ha massa minore e quindi accelerazione $a = F/m$ molto maggiore.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda sempre: forze uguali in modulo $\neq$ accelerazioni uguali (se le masse sono diverse).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Pensare che la forza sia necessaria per mantenere la velocità costante</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se un corpo si muove verso destra a velocità costante, deve esistere una forza risultante diretta verso destra».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> una forza risultante non nulla produce <em>accelerazione</em>, non velocità! La velocità costante implica $\vec{a} = \vec{0}$ e quindi $\vec{F}_{\text{ris}} = \vec{0}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\vec{F}_{\text{ris}}$ ha sempre la stessa direzione e verso dell'<strong>accelerazione $\vec{a}$</strong>, non necessariamente della velocità $\vec{v}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere la traiettoria tangenziale con una fuga radiale nel MCU</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> se si spezza il filo di una fionda, la pietra vola radialmente verso l'esterno (spinta dalla «forza centrifuga»).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in un sistema inerziale non esiste alcuna forza centrifuga verso l'esterno. Al venir meno della tensione centripeta, il corpo conserva il vettore velocità istantaneo, che è <em>tangente</em> alla traiettoria.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> quando cessa la forza centripeta, il corpo prosegue in linea retta lungo la <strong>tangente</strong> alla curva.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>1° principio (inerzia):</strong> $\sum \vec{F} = \vec{0} \iff \vec{v} = \text{cost}$ nei sistemi inerziali.</li>
    <li><strong>2° principio:</strong> $\vec{F}_{\text{ris}} = m\vec{a}$ ($1\,\text{N} = 1\,\text{kg}\cdot\text{m/s}^2$). La risultante punta sempre come $\vec{a}$.</li>
    <li><strong>3° principio (azione-reazione):</strong> $\vec{F}_{AB} = -\vec{F}_{BA}$ su <em>due corpi distinti</em> e della stessa natura fisica (mai sullo stesso corpo!).</li>
    <li><strong>Applicazioni chiave:</strong> ascensore $N = m(g+a)$; piano inclinato $a = g(\sin\theta - \mu_d\cos\theta)$; Atwood $a = \frac{m_1-m_2}{m_1+m_2}g$; forza centripeta $F_c = mv^2/r = m\omega^2 r$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un carrello di massa $m = 4{,}0\,\text{kg}$ inizialmente fermo su un piano orizzontale liscio viene spinto da una forza costante $F = 12\,\text{N}$ per $5{,}0\,\text{s}$. Calcola l'accelerazione, la velocità raggiunta e lo spazio percorso.</p>`,
      answer: String.raw`$a = 3{,}0\,\text{m/s}^2$; $v = 15\,\text{m/s}$; $\Delta x = 37{,}5\,\text{m}$.`,
      solution: String.raw`
<ol>
  <li>Dal 2° principio: $a = \dfrac{F}{m} = \dfrac{12}{4{,}0} = 3{,}0\,\text{m/s}^2$.</li>
  <li>Velocità dopo $5{,}0\,\text{s}$: $v = at = 3{,}0 \cdot 5{,}0 = 15\,\text{m/s}$.</li>
  <li>Spazio percorso: $\Delta x = \dfrac{1}{2}at^2 = \dfrac{1}{2}(3{,}0)(25) = 37{,}5\,\text{m}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Due masse $m_1 = 6{,}0\,\text{kg}$ e $m_2 = 4{,}0\,\text{kg}$ sono collegate da una fune ideale che passa su una carrucola priva di attrito e massa (macchina di Atwood, $g = 10\,\text{m/s}^2$). Determina il modulo dell'accelerazione del sistema e la tensione $T$ della fune.</p>`,
      answer: String.raw`$a = 2{,}0\,\text{m/s}^2$; $T = 48\,\text{N}$.`,
      solution: String.raw`
<ol>
  <li>Accelerazione del sistema:
  $$a = \frac{m_1 - m_2}{m_1 + m_2}\,g = \frac{6{,}0 - 4{,}0}{6{,}0 + 4{,}0} \cdot 10 = \frac{2}{10}\cdot 10 = 2{,}0\,\text{m/s}^2.$$</li>
  <li>Tensione della fune (usando l'equazione di $m_2$ che sale):
  $$T = m_2(g + a) = 4{,}0(10 + 2{,}0) = 48\,\text{N}.$$
  Verifica su $m_1$: $m_1(g - a) = 6{,}0(10 - 2{,}0) = 48\,\text{N}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un blocco di massa $m = 2{,}0\,\text{kg}$ scende lungo un piano inclinato lungo $10\,\text{m}$ e alto $6{,}0\,\text{m}$, con coefficiente di attrito dinamico $\mu_d = 0{,}25$ ($g = 10\,\text{m/s}^2$). Calcola l'accelerazione del blocco e la sua velocità alla base se parte da fermo dalla sommità.</p>`,
      answer: String.raw`$a = 4{,}0\,\text{m/s}^2$; $v = 4\sqrt{5}\,\text{m/s} \approx 8{,}94\,\text{m/s}$.`,
      solution: String.raw`
<ol>
  <li>Dal triangolo del piano inclinato ($L = 10\,\text{m}, h = 6\,\text{m}$, base $b = 8\,\text{m}$): $\sin\theta = 0{,}60$ e $\cos\theta = 0{,}80$.</li>
  <li>Accelerazione lungo il piano:
  $$a = g(\sin\theta - \mu_d\cos\theta) = 10(0{,}60 - 0{,}25 \cdot 0{,}80) = 10(0{,}60 - 0{,}20) = 4{,}0\,\text{m/s}^2.$$</li>
  <li>Velocità alla base tramite l'equazione senza tempo ($v_0 = 0, \Delta s = 10\,\text{m}$):
  $$v = \sqrt{2aL} = \sqrt{2 \cdot 4{,}0 \cdot 10} = \sqrt{80} = 4\sqrt{5}\,\text{m/s} \approx 8{,}94\,\text{m/s}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un blocco di massa $m_1 = 3{,}0\,\text{kg}$ giace su un tavolo orizzontale privo di attrito ed è legato tramite una fune ideale che passa su una carrucola al bordo del tavolo a un blocco sospeso $m_2 = 2{,}0\,\text{kg}$ ($g = 10\,\text{m/s}^2$). Calcola l'accelerazione del sistema e la tensione della fune.</p>`,
      answer: String.raw`$a = 4{,}0\,\text{m/s}^2$; $T = 12\,\text{N}$.`,
      solution: String.raw`
<p>Scriviamo le equazioni del 2° principio per i due blocchi (sul tavolo non c'è attrito, quindi solo $T$ tira $m_1$):</p>
$$\begin{cases} T = m_1 a \\ m_2 g - T = m_2 a \end{cases}$$
<p>Sommiamo le equazioni:</p>
$$m_2 g = (m_1 + m_2)a \implies a = \frac{m_2}{m_1 + m_2}\,g = \frac{2{,}0}{3{,}0 + 2{,}0}\cdot 10 = 4{,}0\,\text{m/s}^2.$$
<p>Tensione: $T = m_1 a = 3{,}0 \cdot 4{,}0 = 12\,\text{N}$. (Verifica: $m_2(g - a) = 2(10 - 4) = 12\,\text{N}$.) </p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un camion carico di massa $M = 10\,000\,\text{kg}$ si scontra frontalmente con un'utilitaria di massa $m = 1000\,\text{kg}$. Durante l'urto, come si confrontano i moduli delle forze ($F_C$ subita dal camion, $F_U$ subita dall'utilitaria) e delle accelerazioni ($a_C, a_U$)?</p>`,
      options: [
        { label: "A", text: String.raw`$F_C = F_U$ e $a_C = a_U$` },
        { label: "B", text: String.raw`$F_U = 10\,F_C$ e $a_U = 10\,a_C$` },
        { label: "C", text: String.raw`$F_C = F_U$ e $a_U = 10\,a_C$` },
        { label: "D", text: String.raw`$F_C = F_U$ e $a_C = 10\,a_U$` },
        { label: "E", text: String.raw`$F_U = 10\,F_C$ e $a_U = 100\,a_C$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Per il <strong>terzo principio della dinamica</strong>, le forze che due corpi si scambiano durante un'interazione sono sempre uguali in modulo: $F_C = F_U = F$.</p>
<p>Applicando il <strong>secondo principio</strong> ($a = F/m$):</p>
$$\frac{a_U}{a_C} = \frac{F/m}{F/M} = \frac{M}{m} = \frac{10\,000}{1000} = 10 \implies a_U = 10\,a_C.$$
<p>Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> dimentica che le masse sono diverse nell'applicazione di $a = F/m$.</li>
    <li><strong>B e E:</strong> violano il 3° principio attribuendo una forza 10 volte maggiore all'utilitaria.</li>
    <li><strong>D:</strong> inverte il rapporto delle accelerazioni (assegna l'accelerazione maggiore al camion più pesante).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una persona di massa $m = 50\,\text{kg}$ si trova su una bilancia dentro un ascensore che sta <strong>scendendo</strong> e contemporaneamente <strong>frena</strong> con decelerazione costante di modulo $a = 2{,}0\,\text{m/s}^2$ ($g = 10\,\text{m/s}^2$). Quanto vale la forza indicata dalla bilancia?</p>`,
      options: [
        { label: "A", text: String.raw`$400\,\text{N}$` },
        { label: "B", text: String.raw`$500\,\text{N}$` },
        { label: "C", text: String.raw`$600\,\text{N}$` },
        { label: "D", text: String.raw`$100\,\text{N}$` },
        { label: "E", text: String.raw`$0\,\text{N}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>L'ascensore scende (velocità verso il basso) ma <strong>frena</strong> (la velocità in modulo diminuisce): dunque il vettore accelerazione $\vec{a}$ è diretto <strong>verso l'alto</strong>!</p>
<p>Scegliendo l'asse $+y$ verso l'alto ($a = +2{,}0\,\text{m/s}^2$):</p>
$$N - mg = ma \implies N = m(g + a) = 50(10 + 2{,}0) = 600\,\text{N}.$$
<p>(Si prova la stessa sensazione di «schiacciamento» quando l'ascensore rallenta arrivando al piano terra!) Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($400\,\text{N}$):</strong> errore classico di associare «scende» ad $a < 0$, calcolando $50(10 - 2)$.</li>
    <li><strong>B ($500\,\text{N}$):</strong> peso reale ($a = 0$, velocità costante).</li>
    <li><strong>D ($100\,\text{N}$):</strong> calcola solo $ma$ dimenticando il termine $mg$.</li>
    <li><strong>E ($0\,\text{N}$):</strong> corrisponderebbe a caduta libera ($a = -g$).</li>
  </ul>
</div>
`
    }
  ]
};
