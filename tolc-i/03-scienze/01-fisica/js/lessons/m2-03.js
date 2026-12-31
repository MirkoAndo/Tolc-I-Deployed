window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-03"] = {
  id: "m2-03",
  sections: {
    intro: String.raw`
<p>Quando due corpi interagiscono per un tempo brevissimo — come due biglie che si urtano, un pallone colpito da un calciatore o un proiettile sparato da un fucile — le forze istantanee cambiano rapidamente e sono difficili da misurare. La fisica aggira questo ostacolo introducendo due grandezze potenti: la <strong>quantità di moto</strong> ($\vec{p} = m\vec{v}$) e l'<strong>impulso</strong> ($\vec{J} = \vec{F}\Delta t$).</p>
<p>In assenza di forze esterne risultanti, la quantità di moto totale di un sistema si conserva <em>sempre</em>, anche negli urti anelastici in cui l'energia cinetica viene parzialmente dissipata. Per questo è uno degli argomenti preferiti nei quesiti di meccanica del TOLC-I.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere tra <strong>massa inerziale</strong> e <strong>massa gravitazionale</strong> e definire il vettore <strong>quantità di moto</strong> ($\vec{p} = m\vec{v}$).</li>
  <li>Applicare il <strong>teorema dell'impulso</strong> ($\vec{J} = \vec{F}_m \Delta t = \Delta\vec{p}$) per stimare forze medie d'urto e leggere l'area nei grafici $F(t)$.</li>
  <li>Enunciare e applicare la <strong>conservazione della quantità di moto</strong> a esplosioni, rinculi e sistemi isolati.</li>
  <li>Classificare e risolvere <strong>urti elastici</strong>, <strong>anelastici</strong> e <strong>completamente anelastici</strong> (1D).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.2, 1.3 e 2.2: somma vettoriale con segno in 1D, velocità, secondo e terzo principio della dinamica.</p>
`,
    theory: String.raw`
<h3>1. Massa inerziale, massa gravitazionale e quantità di moto</h3>
<p>La <strong>massa</strong> compare in fisica sotto due vesti concettualmente distinte: la <em>massa inerziale</em> $m_i = F/a$ (misura la resistenza di un corpo alle variazioni di moto) e la <em>massa gravitazionale</em> $m_g = P/g$ (misura l'intensità con cui un corpo risente dell'attrazione gravitazionale). Gli esperimenti verificano con altissima precisione che $m_i = m_g$ (principio di equivalenza): è il motivo per cui tutti i corpi cadono con la stessa accelerazione $g$ nel vuoto.</p>
<p>La <strong>quantità di moto</strong> di un corpo è il vettore $\vec{p} = m\vec{v}$, misurato nel SI in $\text{kg}\cdot\text{m/s}$ (equivalente a $\text{N}\cdot\text{s}$). Ha sempre la stessa direzione e verso della velocità: un'auto lenta ma molto pesante può avere la stessa quantità di moto di un proiettile minuscolo ma velocissimo.</p>

<h3>2. Impulso di una forza e teorema dell'impulso</h3>
<p>L'<strong>impulso</strong> $\vec{J}$ di una forza costante $\vec{F}$ applicata per un intervallo di tempo $\Delta t$ è il vettore $\vec{J} = \vec{F}\Delta t$. Se la forza varia nel tempo, il modulo dell'impulso è l'<strong>area</strong> sotto la curva $F(t)$, e si definisce la forza media $\vec{F}_m$ tale che $\vec{J} = \vec{F}_m \Delta t$.</p>
<p>Dal secondo principio di Newton discende il <strong>teorema dell'impulso</strong>: $\vec{J} = \Delta\vec{p} = \vec{p}_f - \vec{p}_i$. Esso spiega la funzione degli airbag, dei caschi, dei paraurti e del piegare le ginocchia quando si salta a terra: a parità di variazione di quantità di moto $\Delta p$ (arrestarsi da una data velocità), <em>allungare il tempo d'impatto $\Delta t$</em> riduce drasticamente la forza media d'urto $F_m = \Delta p / \Delta t$.</p>

<h3>3. Conservazione della quantità di moto</h3>
<p>In un <strong>sistema isolato</strong> — cioè un sistema su cui la risultante delle <em>forze esterne</em> è nulla ($\sum \vec{F}_{\text{est}} = \vec{0}$) — le forze interne si elidono a coppie per il terzo principio di Newton ($\vec{F}_{12} + \vec{F}_{21} = \vec{0}$). Quindi la variazione totale di quantità di moto è nulla: $\vec{p}_{\text{tot},i} = \vec{p}_{\text{tot},f}$.</p>
<p>Questo principio governa anche i <strong>fenomeni di rinculo e propulsione</strong> (un fucile che spara un proiettile, un pattinatore che spinge un altro pattinatore sul ghiaccio, un razzo nello spazio che espelle gas): se il sistema parte fermo ($\vec{p}_{\text{tot},i} = \vec{0}$), le due parti si muovono in versi opposti con velocità inversamente proporzionali alle masse ($m_1 v_1 = -m_2 v_2$).</p>

<h3>4. Classificazione degli urti</h3>
<p>Durante un urto la durata è così breve che le eventuali forze esterne (es. attrito) sono trascurabili rispetto alle enormi forze impulsive interne: pertanto la <strong>quantità di moto totale si conserva in tutti i tipi di urto</strong>. Gli urti si classificano invece in base al comportamento dell'<em>energia cinetica</em> $K = \frac{1}{2}mv^2$ (che approfondiremo in 2.4):</p>
<ul>
  <li><strong>Urto elastico:</strong> si conservano sia $\vec{p}_{\text{tot}}$ sia l'energia cinetica $K_{\text{tot}}$ (es. biglie d'acciaio o molecole di gas). Caso notevole 1D: se due masse <em>uguali</em> ($m_1 = m_2$) si urtano elasticamente, si <strong>scambiano esattamente le velocità</strong>!</li>
  <li><strong>Urto anelastico:</strong> si conserva $\vec{p}_{\text{tot}}$, ma una parte dell'energia cinetica si trasforma in calore, suono o deformazione ($K_f < K_i$).</li>
  <li><strong>Urto completamente anelastico (o plastico):</strong> i due corpi restano <em>incastrati insieme</em> dopo l'urto muovendosi a una velocità comune $v_f$. La perdita di energia cinetica è la massima compatibile con la conservazione di $\vec{p}$.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Quantità di moto ($\vec{p}$)</div>
  <p>La <strong>quantità di moto</strong> di un punto materiale di massa $m$ e velocità $\vec{v}$ è il vettore $\vec{p} = m\vec{v}$. La sua unità nel Sistema Internazionale è $\text{kg}\cdot\text{m/s}$ (equivalente a $\text{N}\cdot\text{s}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Impulso di una forza ($\vec{J}$)</div>
  <p>Si definisce <strong>impulso</strong> di una forza costante $\vec{F}$ applicata durante un intervallo $\Delta t$ il vettore $\vec{J} = \vec{F}\,\Delta t$ (unità SI: $\text{N}\cdot\text{s} = \text{kg}\cdot\text{m/s}$). Per una forza variabile, $J = \text{Area sottesa da } F(t)$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Sistema isolato</div>
  <p>Un sistema di corpi si dice <strong>isolato</strong> quando la risultante di tutte le forze esterne agenti su di esso è nulla ($\sum \vec{F}_{\text{est}} = \vec{0}$), anche se sono presenti forti interazioni interne tra i corpi del sistema.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Urto elastico e urto completamente anelastico</div>
  <p>In un <strong>urto elastico</strong> si conservano sia la quantità di moto totale sia l'energia cinetica totale. In un <strong>urto completamente anelastico</strong> si conserva la quantità di moto totale, ma i corpi rimangono uniti dopo la collisione con la stessa velocità finale.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule fondamentali di impulso, quantità di moto e urti (1D)</div>
  <ul>
    <li><strong>Quantità di moto:</strong> $\vec{p} = m\vec{v}$; $\;$ forma generale del 2° principio: $\vec{F}_{\text{ris}} = \dfrac{\Delta\vec{p}}{\Delta t}$.</li>
    <li><strong>Teorema dell'impulso:</strong> $\vec{J} = \vec{F}_m\,\Delta t = \Delta\vec{p} = m\vec{v}_f - m\vec{v}_i$.</li>
    <li><strong>Conservazione ($\sum \vec{F}_{\text{est}} = \vec{0}$):</strong> $m_1\vec{v}_{1i} + m_2\vec{v}_{2i} = m_1\vec{v}_{1f} + m_2\vec{v}_{2f}$.</li>
    <li><strong>Rinculo (da fermo, $\vec{p}_i = \vec{0}$):</strong> $m_1 v_{1f} + m_2 v_{2f} = 0 \implies v_{2f} = -\dfrac{m_1}{m_2} v_{1f}$.</li>
    <li><strong>Urto completamente anelastico (1D):</strong>
    $$v_f = \frac{m_1 v_{1i} + m_2 v_{2i}}{m_1 + m_2}.$$</li>
    <li><strong>Urto elastico centrale (1D) — casi notevoli:</strong>
      <ul>
        <li>Stesse masse ($m_1 = m_2$): $v_{1f} = v_{2i}$ e $v_{2f} = v_{1i}$ (<em>scambio di velocità</em>).</li>
        <li>Muro / bersaglio enorme ($m_2 \gg m_1$, $v_{2i} = 0$): $v_{1f} \approx -v_{1i}$ (rimbalzo elastico), $v_{2f} \approx 0$.</li>
        <li>Formula generale: $v_{1f} = \dfrac{(m_1 - m_2)v_{1i} + 2m_2 v_{2i}}{m_1 + m_2}$, $\; v_{2f} = \dfrac{(m_2 - m_1)v_{2i} + 2m_1 v_{1i}}{m_1 + m_2}$.</li>
      </ul>
    </li>
    <li><strong>Relazione tra energia cinetica e quantità di moto:</strong> $K = \dfrac{p^2}{2m}$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Teorema dell'impulso dal secondo principio</div>
  <p>Per un corpo di massa costante $m$ soggetto a una forza risultante media $\vec{F}_m$ nell'intervallo $\Delta t$, l'accelerazione media è $\vec{a}_m = (\vec{v}_f - \vec{v}_i)/\Delta t$. Dal secondo principio:</p>
  $$\vec{F}_m = m\vec{a}_m = m\,\frac{\vec{v}_f - \vec{v}_i}{\Delta t} = \frac{m\vec{v}_f - m\vec{v}_i}{\Delta t} = \frac{\Delta\vec{p}}{\Delta t}.$$
  <p>Moltiplicando per $\Delta t$ si ottiene $\vec{J} = \vec{F}_m\Delta t = \Delta\vec{p}$. (Questa formulazione $\vec{F} = \Delta\vec{p}/\Delta t$ è anzi più generale di $\vec{F} = m\vec{a}$, perché resta valida anche per sistemi a massa variabile come i razzi!) $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Conservazione di $\vec{p}$ dal terzo principio</div>
  <p>Consideriamo due corpi isolati che interagiscono durante un urto di durata $\Delta t$. Per il terzo principio, in ogni istante $\vec{F}_{1\to 2} = -\vec{F}_{2\to 1}$. Applicando il teorema dell'impulso a ciascun corpo:</p>
  $$\Delta\vec{p}_1 = \vec{F}_{2\to 1}\,\Delta t, \qquad \Delta\vec{p}_2 = \vec{F}_{1\to 2}\,\Delta t = -\vec{F}_{2\to 1}\,\Delta t.$$
  <p>Sommando membro a membro: $\Delta\vec{p}_1 + \Delta\vec{p}_2 = \Delta(\vec{p}_1 + \vec{p}_2) = \vec{0}$, ovvero $\vec{p}_{\text{tot},f} = \vec{p}_{\text{tot},i}$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Scambio di velocità nell'urto elastico tra masse uguali</div>
  <p>Siano $m_1 = m_2 = m$, con il secondo corpo inizialmente fermo ($v_{2i} = 0$) per semplicità. La conservazione di $p$ e di $K$ (semplificando $m$ e $\frac{1}{2}m$) danno:</p>
  $$\begin{cases} v_{1i} = v_{1f} + v_{2f} \\ v_{1i}^2 = v_{1f}^2 + v_{2f}^2 \end{cases}$$
  <p>Elevando al quadrato la prima equazione si ha $v_{1i}^2 = v_{1f}^2 + v_{2f}^2 + 2v_{1f}v_{2f}$. Confrontandola con la seconda equazione si deduce $2v_{1f}v_{2f} = 0$. Escludendo la soluzione banale di mancato urto ($v_{2f} = 0, v_{1f} = v_{1i}$), resta necessariamente $v_{1f} = 0$ e $v_{2f} = v_{1i}$: il primo corpo si arresta completamente e trasferisce l'intera velocità al secondo! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Forza media nel rimbalzo di una pallina (segni!)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una pallina da tennis di massa $m = 0{,}060\,\text{kg}$ colpisce perpendicolarmente un muro a $v_i = 20\,\text{m/s}$ e rimbalza nella stessa direzione in verso opposto con modulo $v_f = 15\,\text{m/s}$. Se il contatto dura $\Delta t = 0{,}010\,\text{s}$, calcola la variazione di quantità di moto e il modulo della forza media esercitata dal muro.</p>
    <ol class="step-list">
      <li>Fissiamo l'asse $+x$ nel verso della velocità <em>iniziale</em>: $v_i = +20\,\text{m/s}$ e $v_f = -15\,\text{m/s}$ (segno meno perché rimbalza indietro!).</li>
      <li>Calcoliamo $\Delta p$ con attenzione ai segni:
      $$\Delta p = m(v_f - v_i) = 0{,}060(-15 - 20) = 0{,}060(-35) = -2{,}1\,\text{kg}\cdot\text{m/s}.$$</li>
      <li>Dal teorema dell'impulso:
      $$F_m = \frac{\Delta p}{\Delta t} = \frac{-2{,}1}{0{,}010} = -210\,\text{N}.$$
      Il modulo della forza media è $210\,\text{N}$, diretta in verso opposto al moto iniziale (il muro spinge indietro la palla).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Urto completamente anelastico tra due vagoni</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un vagone di massa $m_1 = 2000\,\text{kg}$ che viaggia a $v_1 = 6{,}0\,\text{m/s}$ urta un vagone fermo di massa $m_2 = 1000\,\text{kg}$ e si aggancia ad esso. Calcola la velocità comune finale e la frazione di energia cinetica persa nell'urto.</p>
    <ol class="step-list">
      <li>Applicando la conservazione della quantità di moto:
      $$m_1 v_1 + 0 = (m_1 + m_2)v_f \implies v_f = \frac{2000 \cdot 6{,}0}{2000 + 1000} = \frac{12\,000}{3000} = 4{,}0\,\text{m/s}.$$</li>
      <li>Energia cinetica iniziale:
      $$K_i = \frac{1}{2}m_1 v_1^2 = \frac{1}{2}(2000)(36) = 36\,000\,\text{J} = 36\,\text{kJ}.$$</li>
      <li>Energia cinetica finale:
      $$K_f = \frac{1}{2}(m_1 + m_2)v_f^2 = \frac{1}{2}(3000)(16) = 24\,000\,\text{J} = 24\,\text{kJ}.$$</li>
      <li>Energia persa: $\Delta K_{\text{persa}} = 36 - 24 = 12\,\text{kJ}$, pari a $\frac{12}{36} = \frac{1}{3} \approx 33{,}3\%$ dell'energia cinetica iniziale (dissipata in calore, suono e deformazione degli agganci).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Rinculo di un fucile e confronto tra energie cinetiche</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un fucile di massa $M = 4{,}0\,\text{kg}$, inizialmente fermo, spara un proiettile di massa $m = 0{,}010\,\text{kg}$ ($10\,\text{g}$) alla velocità di $400\,\text{m/s}$. Calcola la velocità di rinculo del fucile e confronta l'energia cinetica del proiettile con quella del fucile.</p>
    <ol class="step-list">
      <li>Il sistema fucile+proiettile parte fermo ($p_i = 0$). Durante lo sparo la quantità di moto si conserva:
      $$M v_F + m v_p = 0 \implies v_F = -\frac{m}{M} v_p = -\frac{0{,}010}{4{,}0}\cdot 400 = -1{,}0\,\text{m/s}.$$
      (Il fucile rincula indietro a $1{,}0\,\text{m/s}$.)</li>
      <li>Quantità di moto in modulo: $p_p = 0{,}010 \cdot 400 = 4{,}0\,\text{kg}\cdot\text{m/s}$ e $p_F = 4{,}0 \cdot 1{,}0 = 4{,}0\,\text{kg}\cdot\text{m/s}$ (sono <strong>uguali</strong>!).</li>
      <li>Energie cinetiche:
      $$K_p = \frac{1}{2}(0{,}010)(400)^2 = 800\,\text{J}, \qquad K_F = \frac{1}{2}(4{,}0)(1{,}0)^2 = 2{,}0\,\text{J}.$$
      Usando $K = p^2/(2m)$: a parità di $p$, il proiettile ha massa $400$ volte minore e dunque energia cinetica $400$ volte <em>maggiore</em> ($800 / 2 = 400$)!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Grafico forza-tempo di un urto morbido contro un urto rigido a parità di impulso">
    <defs>
      <marker id="m203-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>
    <!-- Axes -->
    <line x1="70" y1="184" x2="680" y2="184" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m203-ax)"></line>
    <line x1="70" y1="195" x2="70" y2="28" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m203-ax)"></line>
    <text x="688" y="188" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3">t</text>
    <text x="46" y="34" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3">F</text>
    <text x="375" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Stesso impulso J = Δp (stessa area sotto la curva)</text>

    <!-- Sharp peak (no airbag) -->
    <path d="M 110 184 Q 160 184, 180 54 Q 200 184, 250 184" fill="rgba(247, 129, 102, 0.24)" stroke="#f78166" stroke-width="2.8"></path>
    <line x1="110" y1="54" x2="250" y2="54" stroke="#f78166" stroke-width="1" stroke-dasharray="4,3"></line>
    <text x="180" y="45" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">Picco F_max alto (urto rigido)</text>
    <text x="180" y="203" font-family="ui-monospace, monospace" font-size="10.5" fill="#f78166" text-anchor="middle">Δt₁ breve</text>

    <!-- Wide low peak (with airbag) -->
    <path d="M 330 184 Q 440 124, 495 124 Q 550 124, 650 184" fill="rgba(63, 185, 80, 0.22)" stroke="#3fb950" stroke-width="2.8"></path>
    <line x1="330" y1="124" x2="650" y2="124" stroke="#3fb950" stroke-width="1" stroke-dasharray="4,3"></line>
    <text x="490" y="114" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">Forza media ridotta (airbag / casco)</text>
    <text x="490" y="203" font-family="ui-monospace, monospace" font-size="10.5" fill="#3fb950" text-anchor="middle">Δt₂ lungo</text>

    <!-- Equal area badge -->
    <text x="375" y="222" font-family="ui-monospace, monospace" font-size="11" fill="#e3b341" text-anchor="middle">Area(rossa) = Area(verde) = J = Δp   ⇒   F_m = Δp / Δt</text>
  </svg>
  <div class="visual-caption">Figura 1 — Principio fisico dei dispositivi di sicurezza: a parità di arresto ($\Delta p$), aumentare la durata d'impatto $\Delta t$ abbatte il picco e il valore medio della forza subita.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 190" width="740" height="190" role="img" aria-label="Schema prima e dopo per urto elastico tra masse uguali e urto completamente anelastico">
    <defs>
      <marker id="m203-v1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
      <marker id="m203-v2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950"></path>
      </marker>
    </defs>

    <!-- Left: Elastic equal masses -->
    <rect x="18" y="14" width="340" height="162" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="188" y="36" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Urto elastico (m₁ = m₂)</text>
    <text x="58" y="66" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">Prima:</text>
    <circle cx="122" cy="64" r="14" fill="rgba(88, 166, 255, 0.25)" stroke="#58a6ff" stroke-width="2"></circle>
    <line x1="138" y1="64" x2="196" y2="64" stroke="#58a6ff" stroke-width="2.5" marker-end="url(#m203-v1)"></line>
    <text x="167" y="56" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff" text-anchor="middle">v</text>
    <circle cx="242" cy="64" r="14" fill="rgba(63, 185, 80, 0.25)" stroke="#3fb950" stroke-width="2"></circle>
    <text x="272" y="68" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2">ferma</text>

    <line x1="40" y1="92" x2="336" y2="92" stroke="#30363d" stroke-width="1" stroke-dasharray="4,4"></line>
    <text x="58" y="124" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">Dopo:</text>
    <circle cx="152" cy="122" r="14" fill="rgba(88, 166, 255, 0.25)" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="152" y="148" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">v₁f = 0</text>
    <circle cx="212" cy="122" r="14" fill="rgba(63, 185, 80, 0.25)" stroke="#3fb950" stroke-width="2"></circle>
    <line x1="228" y1="122" x2="286" y2="122" stroke="#3fb950" stroke-width="2.5" marker-end="url(#m203-v2)"></line>
    <text x="257" y="114" font-family="ui-monospace, monospace" font-size="10.5" fill="#3fb950" text-anchor="middle">v</text>
    <text x="188" y="166" font-family="system-ui, sans-serif" font-size="10.5" fill="#e3b341" text-anchor="middle">Si conservano sia p sia K (scambio velocità)</text>

    <!-- Right: Completely inelastic equal masses -->
    <rect x="382" y="14" width="340" height="162" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="552" y="36" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">Completamente anelastico (m₁ = m₂)</text>
    <text x="422" y="66" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">Prima:</text>
    <circle cx="486" cy="64" r="14" fill="rgba(88, 166, 255, 0.25)" stroke="#58a6ff" stroke-width="2"></circle>
    <line x1="502" y1="64" x2="560" y2="64" stroke="#58a6ff" stroke-width="2.5" marker-end="url(#m203-v1)"></line>
    <text x="531" y="56" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff" text-anchor="middle">v</text>
    <circle cx="606" cy="64" r="14" fill="rgba(247, 129, 102, 0.25)" stroke="#f78166" stroke-width="2"></circle>
    <text x="636" y="68" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2">ferma</text>

    <line x1="404" y1="92" x2="700" y2="92" stroke="#30363d" stroke-width="1" stroke-dasharray="4,4"></line>
    <text x="422" y="124" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">Dopo:</text>
    <circle cx="526" cy="122" r="14" fill="rgba(88, 166, 255, 0.25)" stroke="#58a6ff" stroke-width="2"></circle>
    <circle cx="554" cy="122" r="14" fill="rgba(247, 129, 102, 0.25)" stroke="#f78166" stroke-width="2"></circle>
    <line x1="570" y1="122" x2="602" y2="122" stroke="#3fb950" stroke-width="2.5" marker-end="url(#m203-v2)"></line>
    <text x="590" y="114" font-family="ui-monospace, monospace" font-size="10.5" fill="#3fb950" text-anchor="middle">v/2</text>
    <text x="552" y="166" font-family="system-ui, sans-serif" font-size="10.5" fill="#f78166" text-anchor="middle">Si conserva p · K dimezzata (50% persa)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Confronto visivo tra urto elastico e urto completamente anelastico di due masse uguali (una inizialmente ferma).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare il segno negativo nel rimbalzo quando si calcola $\Delta p$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> una palla arriva contro un muro a $10\,\text{m/s}$ e rimbalza indietro a $10\,\text{m/s}$: concludere $\Delta p = m(10 - 10) = 0$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la quantità di moto è un <em>vettore</em>! Invertendo il verso, la velocità passa da $+10$ a $-10\,\text{m/s}$, subendo una variazione doppia.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\Delta p = m(-10 - 10) = -20m$ (in modulo $2mv$, il doppio della quantità di moto iniziale).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che nell'urto anelastico non si conservi la quantità di moto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Si conserva $p$ solo negli urti elastici; in quelli anelastici si perde».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ciò che viene parzialmente dissipato negli urti anelastici è l'<em>energia cinetica</em> $K$, non la quantità di moto $\vec{p}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> in assenza di forze esterne impulsive, $\vec{p}_{\text{tot}}$ si conserva in <strong>tutti</strong> gli urti (elastici, anelastici e completamente anelastici).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere quantità di moto uguale con energia cinetica uguale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Nel rinculo, il proiettile e il fucile hanno la stessa quantità di moto in modulo, quindi hanno la stessa energia cinetica».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> poiché $K = p^2/(2m)$, a parità di quantità di moto il corpo con massa minore ha energia cinetica <em>molto maggiore</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa il rapporto $K_1/K_2 = m_2/m_1$ quando $|p_1| = |p_2|$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Sommare i moduli delle quantità di moto in un urto frontale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per due carrelli che viaggiano l'uno contro l'altro con $p_1 = 10$ e $p_2 = 6$, scrivere $p_{\text{tot}} = 10 + 6 = 16$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> i due vettori hanno versi opposti lungo la stessa retta.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> assegna il segno positivo a un verso: $p_{\text{tot}} = +10 + (-6) = +4\,\text{kg}\cdot\text{m/s}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Quantità di moto:</strong> $\vec{p} = m\vec{v}$ ($\text{kg}\cdot\text{m/s} = \text{N}\cdot\text{s}$). Relazione con energia cinetica: $K = p^2/(2m)$.</li>
    <li><strong>Teorema dell'impulso:</strong> $\vec{J} = \vec{F}_m \Delta t = \Delta\vec{p}$ (area sotto il grafico $F(t)$). Aumentare $\Delta t$ riduce $F_m$.</li>
    <li><strong>Conservazione:</strong> se $\sum \vec{F}_{\text{est}} = \vec{0}$, allora $\vec{p}_{\text{tot},i} = \vec{p}_{\text{tot},f}$ (urti, esplosioni, rinculi).</li>
    <li><strong>Urti 1D:</strong> elastico (conserva $p$ e $K$; masse uguali scambiano velocità); completamente anelastico ($v_f = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$, massima perdita di $K$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola la quantità di moto (modulo) di: (a) un'automobile di massa $1200\,\text{kg}$ che viaggia a $72\,\text{km/h}$; (b) un proiettile di $20\,\text{g}$ che viaggia a $500\,\text{m/s}$.</p>`,
      answer: String.raw`(a) $24\,000\,\text{kg}\cdot\text{m/s}$; (b) $10\,\text{kg}\cdot\text{m/s}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) Auto:</strong> $v = 72/3{,}6 = 20\,\text{m/s}$, quindi $p = mv = 1200 \cdot 20 = 24\,000\,\text{kg}\cdot\text{m/s}$.</li>
  <li><strong>(b) Proiettile:</strong> $m = 20\,\text{g} = 0{,}020\,\text{kg}$, quindi $p = 0{,}020 \cdot 500 = 10\,\text{kg}\cdot\text{m/s}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Su un corpo inizialmente fermo di massa $m = 5{,}0\,\text{kg}$ agisce una forza costante $F = 30\,\text{N}$ per $\Delta t = 2{,}0\,\text{s}$ in assenza di attrito. Determina l'impulso trasmesso e la velocità finale del corpo.</p>`,
      answer: String.raw`$J = 60\,\text{N}\cdot\text{s}$; $v_f = 12\,\text{m/s}$.`,
      solution: String.raw`
<ol>
  <li>Impulso: $J = F\,\Delta t = 30 \cdot 2{,}0 = 60\,\text{N}\cdot\text{s}$.</li>
  <li>Dal teorema dell'impulso ($v_i = 0$):
  $$J = m(v_f - 0) \implies v_f = \frac{J}{m} = \frac{60}{5{,}0} = 12\,\text{m/s}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due pattinatori su ghiaccio liscio, inizialmente fermi a contatto, si spingono reciprocamente. Il primo ha massa $m_1 = 60\,\text{kg}$ e parte verso destra a $v_1 = 2{,}0\,\text{m/s}$; il secondo ha massa $m_2 = 80\,\text{kg}$. Calcola la velocità del secondo pattinatore (modulo e verso).</p>`,
      answer: String.raw`$v_2 = -1{,}5\,\text{m/s}$ ($1{,}5\,\text{m/s}$ verso sinistra).`,
      solution: String.raw`
<p>Il sistema è isolato sul piano orizzontale e parte fermo ($p_i = 0$). Fissiamo $+x$ verso destra:</p>
$$m_1 v_1 + m_2 v_2 = 0 \implies v_2 = -\frac{m_1}{m_2}v_1 = -\frac{60}{80}\cdot 2{,}0 = -1{,}5\,\text{m/s}.$$
<p>Il segno negativo conferma che il secondo pattinatore scivola verso sinistra.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due carrelli viaggiano l'uno incontro all'altro su una rotaia senza attrito: il primo ha massa $m_1 = 2{,}0\,\text{kg}$ e velocità $v_1 = +5{,}0\,\text{m/s}$; il secondo ha massa $m_2 = 3{,}0\,\text{kg}$ e velocità $v_2 = -5{,}0\,\text{m/s}$. Dopo un urto completamente anelastico restano agganciati. Determina la velocità finale comune e l'energia cinetica dissipata.</p>`,
      answer: String.raw`$v_f = -1{,}0\,\text{m/s}$; $\Delta K_{\text{persa}} = 60\,\text{J}$.`,
      solution: String.raw`
<ol>
  <li>Conservazione di $p$:
  $$v_f = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2} = \frac{2(5) + 3(-5)}{2 + 3} = \frac{10 - 15}{5} = -1{,}0\,\text{m/s}.$$</li>
  <li>Energia cinetica iniziale:
  $$K_i = \frac{1}{2}(2)(5)^2 + \frac{1}{2}(3)(-5)^2 = 25 + 37{,}5 = 62{,}5\,\text{J}.$$</li>
  <li>Energia cinetica finale:
  $$K_f = \frac{1}{2}(2 + 3)(-1)^2 = 2{,}5\,\text{J}.$$</li>
  <li>Energia cinetica dissipata: $K_i - K_f = 62{,}5 - 2{,}5 = 60\,\text{J}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un corpo $A$ di massa $m$ e un corpo $B$ di massa $4m$ hanno la <strong>stessa quantità di moto</strong> in modulo ($p_A = p_B$). Qual è il rapporto tra le loro energie cinetiche $K_A / K_B$?</p>`,
      options: [
        { label: "A", text: String.raw`$1/4$` },
        { label: "B", text: String.raw`$1/2$` },
        { label: "C", text: String.raw`$1$` },
        { label: "D", text: String.raw`$4$` },
        { label: "E", text: String.raw`$16$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Esprimiamo l'energia cinetica in funzione della quantità di moto e della massa: $K = \dfrac{p^2}{2m}$.</p>
<p>Poiché $p_A = p_B = p$, calcoliamo il rapporto:</p>
$$\frac{K_A}{K_B} = \frac{p^2 / (2m)}{p^2 / (2\cdot 4m)} = \frac{4m}{m} = 4.$$
<p>Risposta corretta: <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($1/4$):</strong> inverte il rapporto pensando che massa maggiore implichi energia maggiore.</li>
    <li><strong>B ($1/2$):</strong> estrae una radice quadrata non necessaria.</li>
    <li><strong>C ($1$):</strong> confonde quantità di moto uguale con energia cinetica uguale.</li>
    <li><strong>E ($16$):</strong> eleva erroneamente al quadrato il rapporto delle masse (sarebbe vero a parità di <em>forza e tempo</em>? No, neanche — a parità di <em>velocità</em> vale $1/4$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una pallina di massa $m$ colpisce frontalmente in modo elastico un muro rigido e immobile con velocità di modulo $v$, rimbalzando indietro con velocità di modulo $v$. Qual è il modulo dell'impulso ricevuto dalla pallina?</p>`,
      options: [
        { label: "A", text: String.raw`$0$` },
        { label: "B", text: String.raw`$\frac{1}{2}mv$` },
        { label: "C", text: String.raw`$mv$` },
        { label: "D", text: String.raw`$2mv$` },
        { label: "E", text: String.raw`$mv^2$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Fissando il verso positivo verso il muro, $v_i = +v$ e $v_f = -v$. Per il teorema dell'impulso:</p>
$$J = \Delta p = m(v_f - v_i) = m(-v - v) = -2mv.$$
<p>Il modulo dell'impulso è $|J| = 2mv$ (opzione <strong>D</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($0$):</strong> dimentica il cambio di verso nella sottrazione vettoriale.</li>
    <li><strong>B e E:</strong> confondono l'impulso con l'energia cinetica ($\frac{1}{2}mv^2$).</li>
    <li><strong>C ($mv$):</strong> corrisponde al caso di un corpo che si <em>arresta</em> contro il muro senza rimbalzare.</li>
  </ul>
</div>
`
    }
  ]
};
