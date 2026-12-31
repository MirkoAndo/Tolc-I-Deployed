window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-05"] = {
  id: "m1-05",
  sections: {
    intro: String.raw`
<p>Questa lezione rappresenta un'<strong>integrazione strategica TOLC-I</strong> che estende la cinematica dalla retta al <strong>piano</strong>. Due moti bidimensionali compaiono con grande frequenza nei quesiti di Fisica: il <strong>moto parabolico</strong> (di un proiettile, di una palla lanciata obliquamente o di un oggetto che cade orizzontalmente da un tavolo) e il <strong>moto circolare uniforme</strong> (satelliti, ruote, particelle cariche in un campo magnetico).</p>
<p>Entrambi si dominano con poche idee cristalline: per il moto parabolico basta il <em>principio di indipendenza dei moti</em> (MRU orizzontale + MRUA verticale); per il moto circolare uniforme basta ricordare che, pur restando costante il modulo della velocità, la direzione cambia continuamente generando un'<strong>accelerazione centripeta</strong> diretta verso il centro.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Scomporre il <strong>moto parabolico</strong> (lancio orizzontale e obliquo) nelle componenti orizzontale e verticale, calcolando tempo di volo, altezza massima e gittata.</li>
  <li>Comprendere perché la gittata è massima a $\theta = 45^\circ$ ed è uguale per angoli complementari.</li>
  <li>Definire <strong>periodo</strong> ($T$), <strong>frequenza</strong> ($f$), <strong>velocità angolare</strong> ($\omega$) e collegarli alla velocità tangenziale ($v = \omega r$).</li>
  <li>Calcolare modulo, direzione e verso dell'<strong>accelerazione centripeta</strong> ($a_c = v^2/r = \omega^2 r$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.2, 1.3 e 1.4: scomposizione trigonometrica di un vettore, leggi orarie del MRU e del MRUA, caduta libera e lancio verticale.</p>
`,
    theory: String.raw`
<h3>1. Principio di indipendenza dei moti e moto parabolico</h3>
<p>Quando un corpo viene lanciato in aria (trascurando l'attrito e assumendo $g$ costante), subisce una sola accelerazione: $\vec{g}$, puramente verticale. Per il <strong>principio di composizione/indipendenza dei moti</strong> di Galileo, le coordinate $x$ e $y$ evolvono in modo totalmente indipendente, unite solo dallo stesso parametro tempo $t$:</p>
<ul>
  <li><strong>Lungo l'asse orizzontale $x$:</strong> non c'è accelerazione ($a_x = 0$), quindi il moto è un <strong>MRU</strong> con velocità costante $v_x = v_{0x} = v_0\cos\theta$.</li>
  <li><strong>Lungo l'asse verticale $y$ (verso l'alto):</strong> l'accelerazione è $a_y = -g$, quindi il moto è un <strong>MRUA</strong> (esattamente il lancio verticale già studiato in 1.4) con $v_{0y} = v_0\sin\theta$.</li>
</ul>
<p>Eliminando $t$ si ottiene una <strong>parabola</strong> con concavità verso il basso. Un caso particolarmente importante è il <strong>lancio orizzontale</strong> da altezza $h$ ($\theta = 0^\circ$, quindi $v_{0y} = 0$): il corpo tocca terra <em>nello stesso identico tempo</em> $t_c = \sqrt{2h/g}$ di un secondo corpo lasciato cadere verticalmente da fermo dalla stessa altezza! La componente orizzontale $v_0$ determina solo quanto lontano atterra ($R = v_0 t_c$), non il tempo di volo.</p>

<h3>2. Grandezze caratteristiche del lancio obliquo</h3>
<p>Se il lancio parte da quota $y_0 = 0$ e atterra alla stessa quota $y = 0$ con velocità $v_0$ e angolo $\theta$ sopra l'orizzontale:</p>
<ul>
  <li>Al culmine la velocità verticale si annulla ($v_y = 0$), ma la velocità <strong>non è zero</strong>: resta la componente orizzontale $v_{\min} = v_0\cos\theta$.</li>
  <li>Il <strong>tempo di volo</strong> dipende solo da $v_{0y}$: $t_v = \frac{2v_0\sin\theta}{g}$.</li>
  <li>La <strong>gittata</strong> (distanza orizzontale) è $R = \frac{v_0^2 \sin(2\theta)}{g}$. Poiché $\sin(2\theta) \le 1$, essa è massima per $2\theta = 90^\circ$, cioè $\theta = 45^\circ$. Inoltre, poiché $\sin(2(90^\circ-\theta)) = \sin(180^\circ - 2\theta) = \sin(2\theta)$, due lanci con angoli <strong>complementari</strong> (es. $30^\circ$ e $60^\circ$) alla stessa velocità iniziale hanno la <em>stessa gittata</em>.</li>
</ul>

<h3>3. Moto circolare uniforme (MCU)</h3>
<p>Un punto materiale descrive un <strong>moto circolare uniforme</strong> quando si muove lungo una circonferenza di raggio $r$ mantenendo <em>costante il modulo</em> della velocità $v$. Attenzione: la velocità <strong>vettoriale</strong> $\vec{v}$ non è costante perché cambia continuamente direzione (è sempre tangente alla circonferenza).</p>
<p>Essendo un moto periodico, si descrive con tre grandezze legate tra loro: il <strong>periodo</strong> $T$ (tempo per compiere un giro completo, in $\text{s}$), la <strong>frequenza</strong> $f = 1/T$ (numero di giri al secondo, in $\text{Hz} = \text{s}^{-1}$) e la <strong>velocità angolare</strong> $\omega = \Delta\theta/\Delta t = 2\pi/T = 2\pi f$ (in $\text{rad/s}$).</p>

<h3>4. Accelerazione centripeta</h3>
<p>Poiché $\vec{v}$ ruota continuamente verso l'interno della curva, esiste un'accelerazione sempre <strong>perpendicolare alla velocità</strong> e diretta verso il centro della circonferenza: l'<strong>accelerazione centripeta</strong> $\vec{a}_c$. Essa non cambia il modulo di $\vec{v}$ (l'accelerazione tangenziale è nulla nel MCU), ma ne curva la traiettoria. Il suo modulo è costante: $a_c = \frac{v^2}{r} = \omega^2 r$. (Questo risultato sarà essenziale nel Modulo 6 per il moto delle cariche nel campo magnetico!)</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Gittata e tempo di volo</div>
  <p>Nel lancio obliquo da una superficie piana orizzontale, il <strong>tempo di volo</strong> $t_v$ è l'intervallo tra lancio e ritorno alla stessa quota ($y = 0$); la <strong>gittata</strong> $R$ è la massima distanza orizzontale percorsa in quel tempo ($R = x(t_v)$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Periodo, frequenza e velocità angolare</div>
  <p>Nel moto circolare uniforme:</p>
  <ul>
    <li>Il <strong>periodo</strong> $T$ ($\text{s}$) è la durata di una rivoluzione completa ($2\pi\,\text{rad}$).</li>
    <li>La <strong>frequenza</strong> $f = 1/T$ ($\text{Hz} = \text{s}^{-1}$) è il numero di giri compiuti nell'unità di tempo. (Attenzione: $1\,\text{gpm} = 1\,\text{rpm} = \frac{1}{60}\,\text{Hz}$.)</li>
    <li>La <strong>velocità angolare</strong> $\omega = \dfrac{\Delta\theta}{\Delta t}$ ($\text{rad/s}$) è l'angolo in radianti spazzato dal raggio vettore per unità di tempo.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Accelerazione centripeta ($\vec{a}_c$)</div>
  <p>L'<strong>accelerazione centripeta</strong> è l'accelerazione di un corpo in moto curvilineo responsabile della sola variazione di <em>direzione</em> della velocità. È sempre ortogonale al vettore velocità $\vec{v}$ e rivolta verso il centro di curvatura della traiettoria.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Moto parabolico (asse $x$ orizzontale, $y$ verso l'alto, attrito nullo)</div>
  <ul>
    <li><strong>Lancio orizzontale da quota $h$ ($v_{0x}=v_0, v_{0y}=0$):</strong>
    $$x(t) = v_0 t, \qquad y(t) = h - \frac{1}{2}gt^2, \qquad t_c = \sqrt{\frac{2h}{g}}, \qquad R = v_0\sqrt{\frac{2h}{g}}.$$</li>
    <li><strong>Lancio obliquo da quota $y_0 = 0$ con velocità $v_0$ e angolo $\theta$:</strong>
    $$v_x(t) = v_0\cos\theta, \qquad v_y(t) = v_0\sin\theta - gt,$$
    $$x(t) = (v_0\cos\theta)t, \qquad y(t) = (v_0\sin\theta)t - \frac{1}{2}gt^2.$$</li>
    <li><strong>Tempo di volo, altezza massima e gittata (ritorno alla stessa quota):</strong>
    $$t_v = \frac{2v_0\sin\theta}{g}, \qquad h_{\max} = \frac{v_0^2\sin^2\theta}{2g}, \qquad R = \frac{v_0^2\sin(2\theta)}{g}.$$</li>
    <li><strong>Gittata massima ($\theta = 45^\circ$):</strong> $R_{\max} = \dfrac{v_0^2}{g}$.</li>
  </ul>
  <p><strong>Ambito di validità:</strong> le formule di $t_v$ e $R$ valgono solo se lancio e arrivo sono alla <em>stessa quota</em> e senza resistenza dell'aria.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Moto circolare uniforme (raggio $r$)</div>
  <ul>
    <li><strong>Relazione periodo-frequenza:</strong> $f = \dfrac{1}{T} \iff T = \dfrac{1}{f}$.</li>
    <li><strong>Velocità angolare:</strong> $\omega = \dfrac{2\pi}{T} = 2\pi f$.</li>
    <li><strong>Velocità tangenziale (scalare):</strong> $v = \dfrac{2\pi r}{T} = 2\pi f r = \omega r$.</li>
    <li><strong>Accelerazione centripeta:</strong>
    $$a_c = \frac{v^2}{r} = \omega^2 r = \frac{4\pi^2 r}{T^2} = 4\pi^2 f^2 r = \omega v.$$</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula della gittata e angolo ottimale di $45^\circ$</div>
  <p>Nel lancio obliquo da $y_0 = 0$, il ritorno al suolo si ha quando $y(t) = 0$ (con $t > 0$):</p>
  $$(v_0\sin\theta)\,t - \frac{1}{2}gt^2 = 0 \implies t\left(v_0\sin\theta - \frac{1}{2}gt\right) = 0 \implies t_v = \frac{2v_0\sin\theta}{g}.$$
  <p>Sostituiamo $t_v$ nella legge oraria orizzontale $x(t) = (v_0\cos\theta)\,t$:</p>
  $$R = (v_0\cos\theta)\cdot\frac{2v_0\sin\theta}{g} = \frac{v_0^2\,(2\sin\theta\cos\theta)}{g}.$$
  <p>Usando la formula di duplicazione $2\sin\theta\cos\theta = \sin(2\theta)$ si ricava:</p>
  $$R = \frac{v_0^2\sin(2\theta)}{g}.$$
  <p>A parità di $v_0$ e $g$, il valore massimo si raggiunge quando $\sin(2\theta) = 1$, ovvero $2\theta = 90^\circ \implies \theta = 45^\circ$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Modulo dell'accelerazione centripeta ($a_c = v^2/r$)</div>
  <p>In un piccolo intervallo $\Delta t$, il punto materiale ruota di un angolo $\Delta\theta = \omega\,\Delta t$ lungo la circonferenza, percorrendo un arco $\Delta s \approx r\,\Delta\theta$. Poiché il vettore velocità $\vec{v}$ è sempre perpendicolare al raggio, anch'esso ruota dello stesso angolo $\Delta\theta$ mantenendo modulo costante $v$.</p>
  <p>Nel triangolo isoscele formato da $\vec{v}_1$, $\vec{v}_2$ e $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$, per angoli piccoli la base vale $|\Delta\vec{v}| \approx v\,\Delta\theta$. Dividendo per $\Delta t$ e passando al limite $\Delta t \to 0$:</p>
  $$a_c = \lim_{\Delta t \to 0} \frac{|\Delta\vec{v}|}{\Delta t} = v \lim_{\Delta t \to 0} \frac{\Delta\theta}{\Delta t} = v\,\omega.$$
  <p>Sostituendo $\omega = v/r$ si ottiene $a_c = \frac{v^2}{r}$, mentre sostituendo $v = \omega r$ si ottiene $a_c = \omega^2 r$. Poiché al limite $\Delta\theta \to 0$ il vettore $\Delta\vec{v}$ è perpendicolare a $\vec{v}$ e punta verso l'interno della curva, $\vec{a}_c$ è diretta radialmente verso il centro. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Lancio orizzontale da un tavolo (usa $g = 10\,\text{m/s}^2$)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una biglia rotola su un piano orizzontale alto $h = 5{,}0\,\text{m}$ e lascia il bordo con velocità orizzontale $v_0 = 6{,}0\,\text{m/s}$. Determina il tempo di caduta, la distanza orizzontale dal bordo e il modulo della velocità d'impatto al suolo.</p>
    <ol class="step-list">
      <li><strong>Tempo di caduta:</strong> dipende solo dalla quota verticale $h$:
      $$t_c = \sqrt{\frac{2h}{g}} = \sqrt{\frac{2 \cdot 5{,}0}{10}} = \sqrt{1} = 1{,}0\,\text{s}.$$</li>
      <li><strong>Distanza orizzontale (gittata):</strong>
      $$R = v_0\,t_c = 6{,}0 \cdot 1{,}0 = 6{,}0\,\text{m}.$$</li>
      <li><strong>Velocità d'impatto:</strong> all'arrivo $v_x = 6{,}0\,\text{m/s}$ (costante) e $v_y = -g\,t_c = -10\,\text{m/s}$. Per Pitagora:
      $$v = \sqrt{v_x^2 + v_y^2} = \sqrt{6^2 + (-10)^2} = \sqrt{36 + 100} = \sqrt{136} \approx 11{,}7\,\text{m/s}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Lancio obliquo di un pallone</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un calciatore calcia un pallone dal suolo con velocità $v_0 = 20\,\text{m/s}$ e angolo $\theta = 30^\circ$ ($g = 10\,\text{m/s}^2$). Calcola tempo di volo, altezza massima, gittata e velocità nel punto più alto della traiettoria.</p>
    <ol class="step-list">
      <li>Scomponiamo la velocità iniziale:
      $$v_{0x} = 20\cos 30^\circ = 10\sqrt{3}\,\text{m/s} \approx 17{,}3\,\text{m/s}, \qquad v_{0y} = 20\sin 30^\circ = 10\,\text{m/s}.$$</li>
      <li><strong>Tempo di volo:</strong>
      $$t_v = \frac{2v_{0y}}{g} = \frac{2 \cdot 10}{10} = 2{,}0\,\text{s}.$$</li>
      <li><strong>Altezza massima:</strong>
      $$h_{\max} = \frac{v_{0y}^2}{2g} = \frac{10^2}{20} = 5{,}0\,\text{m}.$$</li>
      <li><strong>Gittata:</strong>
      $$R = v_{0x} \cdot t_v = 10\sqrt{3} \cdot 2{,}0 = 20\sqrt{3}\,\text{m} \approx 34{,}6\,\text{m}.$$
      (Verifica: $\frac{v_0^2\sin 60^\circ}{g} = \frac{400 \cdot \sqrt{3}/2}{10} = 20\sqrt{3}\,\text{m}$.)</li>
      <li><strong>Velocità al culmine:</strong> $v_y = 0$, quindi $v = v_{0x} = 10\sqrt{3}\,\text{m/s} \approx 17{,}3\,\text{m/s}$ orizzontale.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Moto circolare uniforme: conversione da giri al minuto (rpm)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Il cestello di una centrifuga di raggio $r = 0{,}20\,\text{m}$ compie $300$ giri al minuto ($\text{rpm}$). Calcola frequenza, periodo, velocità angolare, velocità tangenziale e accelerazione centripeta (esprimi in funzione di $\pi$ e in valore approssimato).</p>
    <ol class="step-list">
      <li><strong>Frequenza e periodo:</strong> $300\,\text{giri}/60\,\text{s}$:
      $$f = \frac{300}{60} = 5{,}0\,\text{Hz}, \qquad T = \frac{1}{f} = 0{,}20\,\text{s}.$$</li>
      <li><strong>Velocità angolare:</strong>
      $$\omega = 2\pi f = 2\pi(5{,}0) = 10\pi\,\text{rad/s} \approx 31{,}4\,\text{rad/s}.$$</li>
      <li><strong>Velocità tangenziale:</strong>
      $$v = \omega r = 10\pi \cdot 0{,}20 = 2\pi\,\text{m/s} \approx 6{,}28\,\text{m/s}.$$</li>
      <li><strong>Accelerazione centripeta:</strong>
      $$a_c = \omega^2 r = (10\pi)^2 \cdot 0{,}20 = 100\pi^2 \cdot 0{,}20 = 20\pi^2\,\text{m/s}^2 \approx 197\,\text{m/s}^2 \approx 20\,g.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Traiettoria parabolica con vettori velocità costante vx e componente verticale vy variabile">
    <defs>
      <marker id="m105-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
      <marker id="m105-vx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
      <marker id="m105-vy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950"></path>
      </marker>
      <marker id="m105-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
    </defs>

    <!-- Axes -->
    <line x1="60" y1="198" x2="680" y2="198" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m105-ax)"></line>
    <line x1="60" y1="210" x2="60" y2="30" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m105-ax)"></line>
    <text x="688" y="202" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3">x</text>
    <text x="46" y="36" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3">y</text>

    <!-- Parabola from (60,198) peak at (340,68) land at (620,198) -->
    <path d="M 60 198 Q 340 -62, 620 198" fill="none" stroke="#d2a8ff" stroke-width="2.8" stroke-dasharray="6,4"></path>

    <!-- h_max line -->
    <line x1="340" y1="68" x2="340" y2="198" stroke="#444c56" stroke-width="1.4" stroke-dasharray="4,4"></line>
    <text x="348" y="138" font-family="ui-monospace, monospace" font-size="11.5" fill="#e3b341">h_max</text>

    <!-- Launch point vectors -->
    <circle cx="60" cy="198" r="4" fill="#e6edf3"></circle>
    <line x1="60" y1="198" x2="120" y2="198" stroke="#58a6ff" stroke-width="2.4" marker-end="url(#m105-vx)"></line>
    <line x1="60" y1="198" x2="60" y2="128" stroke="#3fb950" stroke-width="2.4" marker-end="url(#m105-vy)"></line>
    <text x="90" y="216" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff" text-anchor="middle">vₓ = cost</text>
    <text x="40" y="160" font-family="ui-monospace, monospace" font-size="10.5" fill="#3fb950" text-anchor="middle">v₀ᵧ</text>

    <!-- Mid-up point (approx x=200, y=100) -->
    <circle cx="200" cy="100" r="4" fill="#e6edf3"></circle>
    <line x1="200" y1="100" x2="260" y2="100" stroke="#58a6ff" stroke-width="2.4" marker-end="url(#m105-vx)"></line>
    <line x1="200" y1="100" x2="200" y2="62" stroke="#3fb950" stroke-width="2.4" marker-end="url(#m105-vy)"></line>
    <text x="234" y="92" font-family="ui-monospace, monospace" font-size="10" fill="#58a6ff">vₓ</text>
    <text x="184" y="78" font-family="ui-monospace, monospace" font-size="10" fill="#3fb950">vᵧ</text>

    <!-- Apex point (340, 68) -->
    <circle cx="340" cy="68" r="4.5" fill="#e3b341"></circle>
    <line x1="340" y1="68" x2="400" y2="68" stroke="#58a6ff" stroke-width="2.6" marker-end="url(#m105-vx)"></line>
    <line x1="340" y1="68" x2="340" y2="104" stroke="#f78166" stroke-width="2.2" marker-end="url(#m105-g)"></line>
    <text x="340" y="54" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">Culmine: vᵧ = 0, v = vₓ, a = g</text>
    <text x="328" y="96" font-family="ui-monospace, monospace" font-size="10.5" fill="#f78166" text-anchor="end">g</text>

    <!-- Mid-down point (approx x=480, y=100) -->
    <circle cx="480" cy="100" r="4" fill="#e6edf3"></circle>
    <line x1="480" y1="100" x2="540" y2="100" stroke="#58a6ff" stroke-width="2.4" marker-end="url(#m105-vx)"></line>
    <line x1="480" y1="100" x2="480" y2="138" stroke="#3fb950" stroke-width="2.4" marker-end="url(#m105-vy)"></line>
    <text x="515" y="92" font-family="ui-monospace, monospace" font-size="10" fill="#58a6ff">vₓ</text>
    <text x="464" y="132" font-family="ui-monospace, monospace" font-size="10" fill="#3fb950">vᵧ</text>

    <!-- Gittata brace -->
    <circle cx="620" cy="198" r="4" fill="#e6edf3"></circle>
    <line x1="60" y1="226" x2="620" y2="226" stroke="#e3b341" stroke-width="1.6"></line>
    <line x1="60" y1="220" x2="60" y2="232" stroke="#e3b341" stroke-width="1.6"></line>
    <line x1="620" y1="220" x2="620" y2="232" stroke="#e3b341" stroke-width="1.6"></line>
    <text x="340" y="240" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">Gittata R = v₀²·sin(2θ) / g</text>
  </svg>
  <div class="visual-caption">Figura 1 — Nel moto parabolico la componente orizzontale $v_x$ resta costante in tutta la traiettoria, mentre $v_y$ varia come in un lancio verticale (nulla al culmine, dove resta però $v = v_x$ e $a = g$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 220" width="720" height="220" role="img" aria-label="Moto circolare uniforme con vettore velocità tangenziale v e accelerazione centripeta ac perpendicolari">
    <defs>
      <marker id="m105-vt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
      <marker id="m105-ac" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
    </defs>

    <!-- Circle -->
    <circle cx="210" cy="112" r="76" fill="rgba(88, 166, 255, 0.05)" stroke="#9aa4b2" stroke-width="1.8" stroke-dasharray="6,4"></circle>
    <circle cx="210" cy="112" r="3.5" fill="#e6edf3"></circle>
    <text x="200" y="128" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2">O</text>
    <!-- radius line -->
    <line x1="210" y1="112" x2="286" y2="112" stroke="#444c56" stroke-width="1.5"></line>
    <text x="248" y="106" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">r</text>

    <!-- Point P1 top -->
    <circle cx="210" cy="36" r="5" fill="#e3b341"></circle>
    <line x1="210" y1="36" x2="148" y2="36" stroke="#58a6ff" stroke-width="2.6" marker-end="url(#m105-vt)"></line>
    <line x1="210" y1="36" x2="210" y2="80" stroke="#f78166" stroke-width="2.6" marker-end="url(#m105-ac)"></line>
    <text x="142" y="39" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="end">v</text>
    <text x="220" y="65" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166">a_c</text>

    <!-- Point P2 right -->
    <circle cx="286" cy="112" r="5" fill="#e3b341"></circle>
    <line x1="286" y1="112" x2="286" y2="54" stroke="#58a6ff" stroke-width="2.6" marker-end="url(#m105-vt)"></line>
    <line x1="286" y1="112" x2="242" y2="112" stroke="#f78166" stroke-width="2.6" marker-end="url(#m105-ac)"></line>
    <text x="296" y="64" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#58a6ff">v</text>
    <text x="258" y="130" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166">a_c</text>

    <!-- Right angle at P1 -->
    <polyline points="200,36 200,46 210,46" fill="none" stroke="#9aa4b2" stroke-width="1.2"></polyline>

    <!-- Right summary card -->
    <rect x="370" y="30" width="320" height="162" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="530" y="56" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Relazioni chiave del MCU</text>
    <line x1="388" y1="68" x2="672" y2="68" stroke="#30363d" stroke-width="1"></line>
    <text x="388" y="94" font-family="ui-monospace, monospace" font-size="12" fill="#39c5cf">ω = 2π/T = 2πf     [rad/s]</text>
    <text x="388" y="118" font-family="ui-monospace, monospace" font-size="12" fill="#58a6ff">v = ω·r = 2πr/T    [m/s]</text>
    <text x="388" y="142" font-family="ui-monospace, monospace" font-size="12" fill="#f78166">a_c = v²/r = ω²·r  [m/s²]</text>
    <text x="388" y="170" font-family="system-ui, sans-serif" font-size="11.5" fill="#e3b341">v ⊥ a_c sempre · |v| costante · v⃗ variabile</text>
  </svg>
  <div class="visual-caption">Figura 2 — Nel moto circolare uniforme (qui in senso antiorario) $\vec{v}$ è tangente e $\vec{a}_c$ è radiale verso il centro $O$: essendo $\vec{v} \perp \vec{a}_c$, il modulo di $\vec{v}$ non varia.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dire che nel moto circolare uniforme l'accelerazione è zero</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un satellite in orbita circolare a velocità costante di $7{,}8\,\text{km/s}$ ha accelerazione nulla».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è costante solo il <em>modulo</em> della velocità, non il vettore! Poiché la direzione cambia di continuo, esiste l'accelerazione centripeta $a_c = v^2/r \neq 0$ diretta verso il centro.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> nel MCU $a_{\text{tang}} = 0$, ma $a_{\text{tot}} = a_c = v^2/r = \omega^2 r > 0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che la velocità sia zero al culmine del moto parabolico</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che al punto più alto della parabola $v = 0$ (confondendo lancio obliquo e lancio verticale).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> al culmine si annulla solo la componente <em>verticale</em> $v_y$. La componente orizzontale $v_x = v_0\cos\theta$ rimane intatta (per $\theta \neq 90^\circ$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> al culmine la velocità è minima ma non nulla: $v_{\min} = v_0\cos\theta$ (orizzontale).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere l'effetto del raggio su $a_c$ a parità di $v$ oppure di $\omega$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che «raddoppiando il raggio l'accelerazione centripeta dimezza sempre».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> dipende da quale grandezza resta costante! Da $a_c = v^2/r$, a parità di $v$ l'accelerazione dimezza ($a_c \propto 1/r$). Ma da $a_c = \omega^2 r$, a parità di $\omega$ (es. due punti sullo stesso disco rigido!) l'accelerazione <strong>raddoppia</strong> ($a_c \propto r$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre se il testo tiene fissa $v$ oppure $\omega$ (o $T, f$) prima di scegliere la formula.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare di dividere per $60$ nella conversione da rpm a Hz</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> usare $f = 120\,\text{Hz}$ per una ruota che fa $120$ giri al minuto.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'hertz ($\text{Hz}$) conta i giri al <em>secondo</em>, non al minuto.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dividi sempre per $60$: $120\,\text{rpm} = 120/60 = 2\,\text{Hz}$, da cui $\omega = 2\pi f = 4\pi\,\text{rad/s}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Moto parabolico:</strong> MRU orizzontale ($v_x = v_0\cos\theta$) + MRUA verticale ($a_y = -g$). Al culmine $v_y = 0$, $v = v_x$, $a = -g$.</li>
    <li><strong>Lancio orizzontale da quota $h$:</strong> tempo di volo $t_c = \sqrt{2h/g}$ indipendente da $v_0$; gittata $R = v_0 t_c$.</li>
    <li><strong>Lancio obliquo (stessa quota):</strong> $t_v = \frac{2v_0\sin\theta}{g}$, $h_{\max} = \frac{v_0^2\sin^2\theta}{2g}$, $R = \frac{v_0^2\sin(2\theta)}{g}$. Massima a $\theta = 45^\circ$; uguale per angoli complementari.</li>
    <li><strong>MCU:</strong> $f = 1/T$, $\omega = 2\pi f = 2\pi/T$, $v = \omega r$, $a_c = v^2/r = \omega^2 r$ sempre diretta verso il centro ($\vec{a}_c \perp \vec{v}$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Una pallina cade orizzontalmente dal tetto di un edificio alto $20\,\text{m}$ con velocità iniziale $v_0 = 15\,\text{m/s}$ ($g = 10\,\text{m/s}^2$). Quanto tempo impiega a toccare terra e a che distanza orizzontale dalla base cade?</p>`,
      answer: String.raw`$t_c = 2{,}0\,\text{s}$; $R = 30\,\text{m}$.`,
      solution: String.raw`
<ol>
  <li>Tempo di caduta (uguale a quello di caduta libera verticale):
  $$t_c = \sqrt{\frac{2h}{g}} = \sqrt{\frac{2 \cdot 20}{10}} = \sqrt{4} = 2{,}0\,\text{s}.$$</li>
  <li>Distanza orizzontale percorsa in MRU:
  $$R = v_0\,t_c = 15\,\text{m/s} \times 2{,}0\,\text{s} = 30\,\text{m}.$$</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un sasso legato a una fune lunga $0{,}50\,\text{m}$ ruota di moto circolare uniforme compiendo $2$ giri al secondo. Calcola il periodo, la velocità angolare, la velocità tangenziale e il modulo dell'accelerazione centripeta (esprimi in funzione di $\pi$).</p>`,
      answer: String.raw`$T = 0{,}50\,\text{s}$; $\omega = 4\pi\,\text{rad/s}$; $v = 2\pi\,\text{m/s}$; $a_c = 8\pi^2\,\text{m/s}^2$.`,
      solution: String.raw`
<ol>
  <li>$f = 2\,\text{Hz} \implies T = \frac{1}{f} = 0{,}50\,\text{s}$.</li>
  <li>$\omega = 2\pi f = 2\pi \cdot 2 = 4\pi\,\text{rad/s}$.</li>
  <li>$v = \omega r = 4\pi \cdot 0{,}50 = 2\pi\,\text{m/s} \approx 6{,}28\,\text{m/s}$.</li>
  <li>$a_c = \omega^2 r = (4\pi)^2 \cdot 0{,}50 = 16\pi^2 \cdot 0{,}50 = 8\pi^2\,\text{m/s}^2 \approx 79\,\text{m/s}^2$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un cannone spara un proiettile con velocità iniziale $v_0 = 40\,\text{m/s}$ inclinata di $45^\circ$ rispetto all'orizzontale ($g = 10\,\text{m/s}^2$). Determina la gittata massima e l'altezza massima raggiunta.</p>`,
      answer: String.raw`$R_{\max} = 160\,\text{m}$; $h_{\max} = 40\,\text{m}$.`,
      solution: String.raw`
<ol>
  <li>Poiché $\theta = 45^\circ$, $\sin(2\theta) = \sin 90^\circ = 1$:
  $$R_{\max} = \frac{v_0^2}{g} = \frac{40^2}{10} = \frac{1600}{10} = 160\,\text{m}.$$</li>
  <li>Per l'altezza massima, ricordando che $\sin^2 45^\circ = \left(\frac{\sqrt{2}}{2}\right)^2 = \frac{1}{2}$:
  $$h_{\max} = \frac{v_0^2\sin^2 45^\circ}{2g} = \frac{1600 \cdot \frac{1}{2}}{20} = \frac{800}{20} = 40\,\text{m}.$$
  Si noti la proprietà elegante: a $45^\circ$ vale sempre $h_{\max} = R_{\max}/4$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due punti $A$ e $B$ si trovano su una giostra rigida che ruota uniformemente con periodo $T = 4\,\text{s}$. Il punto $A$ dista $r_A = 1{,}0\,\text{m}$ dal centro e il punto $B$ dista $r_B = 3{,}0\,\text{m}$. Calcola i rapporti $\omega_B/\omega_A$, $v_B/v_A$ e $a_{c,B}/a_{c,A}$.</p>`,
      answer: String.raw`$\omega_B/\omega_A = 1$; $v_B/v_A = 3$; $a_{c,B}/a_{c,A} = 3$.`,
      solution: String.raw`
<p>Essendo entrambi solidali con la stessa giostra rigida, compiono un giro nello stesso periodo $T = 4\,\text{s}$, quindi hanno la stessa velocità angolare $\omega = \frac{2\pi}{4} = \frac{\pi}{2}\,\text{rad/s}$:</p>
<ol>
  <li>$\dfrac{\omega_B}{\omega_A} = 1$.</li>
  <li>Poiché $v = \omega r$ con $\omega$ uguale: $\dfrac{v_B}{v_A} = \dfrac{r_B}{r_A} = \dfrac{3{,}0}{1{,}0} = 3$.</li>
  <li>Poiché $a_c = \omega^2 r$ con $\omega$ uguale: $\dfrac{a_{c,B}}{a_{c,A}} = \dfrac{r_B}{r_A} = \dfrac{3{,}0}{1{,}0} = 3$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Dalla stessa altezza $h$ e nello stesso istante, una sfera $A$ viene lasciata cadere verticalmente da fermo mentre una sfera $B$ identica viene lanciata orizzontalmente con velocità $v_0 = 12\,\text{m/s}$. Trascurando l'attrito dell'aria, quale affermazione è <strong>corretta</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`La sfera $A$ tocca terra prima perché percorre un tragitto più breve` },
        { label: "B", text: String.raw`La sfera $B$ tocca terra prima perché ha una velocità iniziale maggiore` },
        { label: "C", text: String.raw`Le due sfere toccano terra nello stesso istante, con lo stesso modulo di velocità` },
        { label: "D", text: String.raw`Le due sfere toccano terra nello stesso istante, ma $B$ con modulo di velocità maggiore di $A$` },
        { label: "E", text: String.raw`Il tempo di volo dipende dal rapporto $v_0 / h$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Per il principio di indipendenza dei moti, lungo l'asse verticale $y$ entrambe le sfere partono con $v_{0y} = 0$ e subiscono la stessa accelerazione $g$: quindi impiegano esattamente lo stesso tempo $t_c = \sqrt{2h/g}$ a toccare il suolo.</p>
<p>All'istante d'impatto hanno la stessa componente verticale $v_y = gt_c$, ma la sfera $B$ conserva anche la componente orizzontale $v_x = v_0 = 12\,\text{m/s}$. Pertanto $v_B = \sqrt{v_0^2 + (gt_c)^2} > gt_c = v_A$ (opzione <strong>D</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> confonde lunghezza della traiettoria con tempo di caduta verticale.</li>
    <li><strong>B:</strong> suppone che la velocità orizzontale acceleri la discesa.</li>
    <li><strong>C:</strong> dimentica il contributo della velocità orizzontale al modulo della velocità totale di $B$.</li>
    <li><strong>E:</strong> il tempo di caduta dipende solo da $h$ e $g$, non da $v_0$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un'automobile percorre una curva circolare di raggio $r$ a velocità scalare costante $v$, subendo un'accelerazione centripeta $a_c$. Se l'auto raddoppia la velocità ($v' = 2v$) su una curva di raggio doppio ($r' = 2r$), come cambia la nuova accelerazione centripeta $a_c'$?</p>`,
      options: [
        { label: "A", text: String.raw`$a_c' = a_c$ (resta invariata)` },
        { label: "B", text: String.raw`$a_c' = 2\,a_c$` },
        { label: "C", text: String.raw`$a_c' = 4\,a_c$` },
        { label: "D", text: String.raw`$a_c' = \frac{1}{2}\,a_c$` },
        { label: "E", text: String.raw`$a_c' = 8\,a_c$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Usiamo la formula dell'accelerazione centripeta in funzione di $v$ e $r$: $a_c = \dfrac{v^2}{r}$.</p>
<p>Sostituendo $v' = 2v$ e $r' = 2r$:</p>
$$a_c' = \frac{(2v)^2}{2r} = \frac{4v^2}{2r} = 2\,\frac{v^2}{r} = 2\,a_c.$$
<p>Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> dimentica che la velocità compare <em>al quadrato</em> (pensa che il doppio sopra e sotto si elidano).</li>
    <li><strong>C:</strong> raddoppia la velocità al quadrato ($4\times$) dimenticando di dividere per il raggio raddoppiato.</li>
    <li><strong>D:</strong> inverte numeratore e denominatore.</li>
    <li><strong>E:</strong> moltiplica $4 \times 2$ invece di dividere.</li>
  </ul>
</div>
`
    }
  ]
};
