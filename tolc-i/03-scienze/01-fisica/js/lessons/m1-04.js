window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-04"] = {
  id: "m1-04",
  sections: {
    intro: String.raw`
<p>Nel mondo reale quasi nessun moto mantiene velocità costante: un'auto frena al semaforo, un treno parte dalla stazione, una pietra lasciata cadere acquista velocità sempre maggiore. Per descrivere come cambia la velocità nel tempo si introduce l'<strong>accelerazione</strong>.</p>
<p>Questa lezione sviluppa in modo completo il <strong>moto rettilineo uniformemente accelerato (MRUA)</strong>, l'equazione indipendente dal tempo (indispensabile nei quesiti rapidi del TOLC-I), la <strong>caduta libera</strong> e il <strong>lancio verticale</strong> sotto l'azione della gravità terrestre, oltre alla lettura di pendenze e aree nei grafici $v(t)$ e $a(t)$.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire l'<strong>accelerazione media</strong> e l'<strong>accelerazione istantanea</strong>, comprendendo quando un corpo sta accelerando o decelerando in base al segno relativo tra $v$ e $a$.</li>
  <li>Padroneggiare le tre leggi fondamentali del <strong>MRUA</strong> (legge delle velocità, legge oraria parabolica ed equazione senza tempo $v^2 = v_0^2 + 2a\Delta x$).</li>
  <li>Risolvere problemi di <strong>caduta libera</strong> e <strong>lancio verticale</strong> scegliendo senza ambiguità il verso dell'asse verticale.</li>
  <li>Ricavare spostamento e accelerazione leggendo aree e pendenze nei grafici <strong>$v(t)$</strong> e <strong>$a(t)$</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.2 e 1.3: natura vettoriale di spostamento e velocità, moto rettilineo uniforme, significato di pendenza e area nei grafici cinematici. È utile saper risolvere equazioni di secondo grado e conoscere la forma della parabola.</p>
`,
    theory: String.raw`
<h3>1. Accelerazione media e accelerazione istantanea</h3>
<p>L'<strong>accelerazione</strong> misura la rapidità con cui cambia il vettore velocità nel tempo. Poiché $\vec{v}$ è un vettore, esiste un'accelerazione sia quando cambia il <em>modulo</em> della velocità (un'auto che frena o accelera), sia quando cambia la sua <em>direzione</em> (un'auto in curva a velocità scalare costante, caso che vedremo nella lezione 1.5).</p>
<p>In moto rettilineo l'accelerazione media sull'intervallo $[t_1, t_2]$ è $a_m = \Delta v / \Delta t$, misurata in $\text{m/s}^2$. Un valore di $a = 3\,\text{m/s}^2$ significa che ogni secondo la velocità varia di $+3\,\text{m/s}$.</p>
<p>Una distinzione cruciale per il TOLC-I riguarda il <strong>segno dell'accelerazione</strong>: dire «$a < 0$» <em>non</em> significa automaticamente che il corpo stia rallentando! Un corpo <strong>accelera</strong> (aumenta il modulo della velocità) quando $v$ e $a$ sono <em>concordi</em> (entrambi $+$ o entrambi $-$); <strong>decelera</strong> (diminuisce il modulo della velocità) quando $v$ e $a$ sono <em>discordi</em>.</p>

<h3>2. Moto rettilineo uniformemente accelerato (MRUA)</h3>
<p>Quando l'accelerazione $a$ è costante nel tempo lungo una retta, si ha un <strong>moto rettilineo uniformemente accelerato (MRUA)</strong>:</p>
<ul>
  <li>La <strong>velocità</strong> varia <em>linearmente</em> con il tempo: $v(t) = v_0 + at$. Nel grafico $v(t)$ è una retta inclinata con pendenza pari ad $a$.</li>
  <li>La <strong>posizione</strong> varia <em>quadraticamente</em> con il tempo: $x(t) = x_0 + v_0 t + \frac{1}{2}at^2$. Nel grafico $x(t)$ è una <strong>parabola</strong>: concavità verso l'alto se $a > 0$, verso il basso se $a < 0$.</li>
  <li>La <strong>velocità media</strong> su qualunque intervallo $[t_1, t_2]$ nel MRUA coincide esattamente con la media aritmetica tra velocità iniziale e finale: $v_m = \frac{v_1 + v_2}{2}$.</li>
  <li>Eliminando il tempo si ottiene l'<strong>equazione senza tempo</strong> (o di Torricelli): $v^2 = v_0^2 + 2a\Delta x$, straordinariamente rapida per calcolare spazi di frenata o velocità finali.</li>
</ul>

<h3>3. Caduta libera e lancio verticale</h3>
<p>In assenza di resistenza dell'aria e vicino alla superficie terrestre, <strong>tutti i corpi</strong> — indipendentemente dalla loro massa — cadono con la stessa accelerazione di gravità costante diretta verso il basso, di modulo $g \approx 9{,}81\,\text{m/s}^2$ (nei calcoli mentali del TOLC-I spesso approssimata a $10\,\text{m/s}^2$).</p>
<p>Per un corpo lanciato verticalmente verso l'alto con velocità iniziale $v_0$ (asse $y$ diretto verso l'alto, quindi $a = -g$):</p>
<ul>
  <li>Nel punto di <strong>altezza massima</strong> la velocità si annulla istantaneamente ($v = 0$), ma l'accelerazione <em>non</em> è nulla: vale sempre $a = -g$ diretta verso il basso!</li>
  <li>Il moto è perfettamente simmetrico rispetto al culmine: il tempo di salita uguaglia il tempo di discesa, e il corpo ripassa per la quota di lancio con la stessa velocità in modulo ma di verso opposto ($-v_0$).</li>
</ul>

<h3>4. Lettura avanzata dei grafici cinematici</h3>
<p>Per ogni moto rettilineo (anche non uniforme) vale una gerarchia geometrica immediata: passando da $x(t) \to v(t) \to a(t)$ si calcola la <strong>pendenza</strong>; procedendo all'indietro $a(t) \to v(t) \to x(t)$ si calcola l'<strong>area con segno</strong> sotto il grafico (area sotto $a(t)$ $= \Delta v$; area sotto $v(t)$ $= \Delta x$). Nel MRUA l'area sotto la retta $v(t)$ è un trapezio (o un triangolo se $v_0 = 0$), da cui scaturisce subito la legge oraria.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Accelerazione media e istantanea</div>
  <p>L'<strong>accelerazione media</strong> nell'intervallo $\Delta t = t_2 - t_1$ è $\vec{a}_m = \dfrac{\vec{v}_2 - \vec{v}_1}{t_2 - t_1} = \dfrac{\Delta\vec{v}}{\Delta t}$. L'<strong>accelerazione istantanea</strong> è il limite $\vec{a}(t) = \lim_{\Delta t \to 0} \dfrac{\Delta\vec{v}}{\Delta t}$. Nel SI si misura in $\text{m/s}^2$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Moto rettilineo uniformemente accelerato (MRUA)</div>
  <p>Un moto si dice <strong>rettilineo uniformemente accelerato</strong> se la traiettoria è una retta e l'accelerazione $a$ è costante nel tempo (cioè la velocità subisce variazioni uguali in intervalli di tempo uguali).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Caduta libera</div>
  <p>La <strong>caduta libera</strong> è il moto di un corpo soggetto esclusivamente alla forza peso (attrito dell'aria trascurabile) in prossimità della superficie terrestre, caratterizzato da accelerazione costante $\vec{g}$ diretta verticalmente verso il basso, di modulo $g \approx 9{,}81\,\text{m/s}^2$ (spesso arrotondata a $10\,\text{m/s}^2$ nei test).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Moto accelerato vs moto decelerato (ritardato)</div>
  <p>In un dato istante il moto è <strong>accelerato</strong> (la velocità scalare $|v|$ aumenta) se $v \cdot a > 0$ (stesso segno); è <strong>decelerato o ritardato</strong> ($|v|$ diminuisce) se $v \cdot a < 0$ (segni opposti).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Leggi fondamentali del MRUA (con $t_0 = 0$ e $a = \text{cost}$)</div>
  <ul>
    <li><strong>Legge delle velocità:</strong> $v(t) = v_0 + a\,t$.</li>
    <li><strong>Legge oraria (posizione):</strong> $x(t) = x_0 + v_0\,t + \dfrac{1}{2}\,a\,t^2$.</li>
    <li><strong>Equazione senza tempo (Torricelli):</strong> $v^2 = v_0^2 + 2\,a\,\Delta x$, dove $\Delta x = x - x_0$.</li>
    <li><strong>Velocità media nel MRUA:</strong> $\Delta x = \dfrac{v_0 + v}{2}\,t$.</li>
    <li><strong>Partenza da fermo ($v_0 = 0, x_0 = 0$):</strong> $v = at$, $\; x = \dfrac{1}{2}at^2$, $\; v = \sqrt{2ax}$.</li>
    <li><strong>Spazio di frenata fino all'arresto ($v = 0$, decel. $a < 0$):</strong> $d_{\text{fren}} = \dfrac{v_0^2}{2\,|a|}$ (<em>cresce con il quadrato di $v_0$!</em>).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Caduta libera e lancio verticale (asse $y$ verso l'alto, $a = -g$)</div>
  <ul>
    <li><strong>Corpo lasciato cadere da fermo da altezza $h$:</strong> tempo di caduta $t_c = \sqrt{\dfrac{2h}{g}}$, velocità di impatto $|v| = \sqrt{2gh} = g\,t_c$.</li>
    <li><strong>Lancio verticale verso l'alto con velocità $v_0 > 0$:</strong>
      <ul>
        <li>Tempo di salita (fino a $v = 0$): $t_s = \dfrac{v_0}{g}$.</li>
        <li>Tempo totale di volo (ritorno alla quota iniziale): $t_{\text{tot}} = 2t_s = \dfrac{2v_0}{g}$.</li>
        <li>Altezza massima raggiunta: $h_{\max} = \dfrac{v_0^2}{2g}$.</li>
      </ul>
    </li>
  </ul>
  <p><strong>Ambito di validità:</strong> attrito dell'aria trascurabile e variazioni di quota piccole rispetto al raggio terrestre ($R_T \approx 6370\,\text{km}$), così che $g$ resti costante.</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Legge oraria del MRUA dall'area nel grafico $v(t)$</div>
  <p>Per un MRUA con velocità iniziale $v_0$ e accelerazione costante $a$, la velocità all'istante $t$ è $v(t) = v_0 + at$. Nel grafico $v(t)$, l'area compresa tra l'istante $0$ e l'istante $t$ è un trapezio rettangolo con basi $b_1 = v_0$ e $b_2 = v(t) = v_0 + at$ e altezza pari al tempo $t$:</p>
  $$\Delta x = \text{Area trapezio} = \frac{(b_1 + b_2)\cdot t}{2} = \frac{(v_0 + v_0 + at)\,t}{2} = \frac{2v_0 t + at^2}{2} = v_0 t + \frac{1}{2}at^2.$$
  <p>Aggiungendo la posizione iniziale $x_0$ si ottiene $x(t) = x_0 + v_0 t + \frac{1}{2}at^2$. In modo equivalente il trapezio si scompone in un rettangolo di area $v_0 t$ più un triangolo rettangolo di area $\frac{1}{2} t (at) = \frac{1}{2}at^2$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Equazione senza tempo $v^2 = v_0^2 + 2a\Delta x$</div>
  <p>Ricaviamo il tempo $t$ dalla legge delle velocità (supponendo $a \neq 0$):</p>
  $$v = v_0 + at \implies t = \frac{v - v_0}{a}.$$
  <p>Sostituiamo questo valore nella formula dello spostamento tramite la velocità media $\Delta x = \frac{v + v_0}{2}\,t$:</p>
  $$\Delta x = \frac{v + v_0}{2} \cdot \frac{v - v_0}{a} = \frac{v^2 - v_0^2}{2a}.$$
  <p>Moltiplicando entrambi i membri per $2a$ e isolando $v^2$ si ricava:</p>
  $$v^2 = v_0^2 + 2a\Delta x. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Legge dei numeri dispari di Galileo</div>
  <p>Un corpo parte da fermo ($v_0 = 0$) con accelerazione costante $a$. Nei primi $n$ intervalli di tempo uguali $\tau$, le posizioni sono $x_n = \frac{1}{2}a(n\tau)^2 = n^2 \cdot \left(\frac{1}{2}a\tau^2\right)$. Lo spazio percorso nel solo $n$-esimo intervallo è dunque:</p>
  $$\Delta x_n = x_n - x_{n-1} = \big[n^2 - (n-1)^2\big]\left(\frac{1}{2}a\tau^2\right) = (2n - 1)\left(\frac{1}{2}a\tau^2\right).$$
  <p>Gli spazi percorsi in secondi successivi stanno quindi nel rapporto dei numeri dispari $1 : 3 : 5 : 7 : \dots$ — una scorciatoia preziosissima per i quesiti rapidi! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Accelerazione e spazio percorso in partenza</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un'auto parte da ferma e raggiunge la velocità di $108\,\text{km/h}$ in $6{,}0\,\text{s}$ con accelerazione costante. Calcola l'accelerazione e lo spazio percorso in tale intervallo.</p>
    <ol class="step-list">
      <li>Convertiamo la velocità finale in unità SI: $v = \frac{108}{3{,}6} = 30\,\text{m/s}$.</li>
      <li>Calcoliamo l'accelerazione ($v_0 = 0$):
      $$a = \frac{v - v_0}{t} = \frac{30 - 0}{6{,}0} = 5{,}0\,\text{m/s}^2.$$</li>
      <li>Calcoliamo lo spazio percorso con la legge oraria:
      $$\Delta x = \frac{1}{2}at^2 = \frac{1}{2}(5{,}0)(6{,}0)^2 = \frac{1}{2}(5)(36) = 90\,\text{m}.$$
      Verifica con la velocità media: $v_m = \frac{0 + 30}{2} = 15\,\text{m/s} \implies \Delta x = 15 \times 6 = 90\,\text{m}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Lancio verticale verso l'alto (usa $g = 10\,\text{m/s}^2$)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una palla viene lanciata verticalmente verso l'alto da terra con velocità iniziale $v_0 = 20\,\text{m/s}$. Trascurando l'attrito dell'aria e assumendo $g = 10\,\text{m/s}^2$, calcola: (a) il tempo per raggiungere l'altezza massima; (b) l'altezza massima; (c) gli istanti in cui si trova a quota $y = 15\,\text{m}$.</p>
    <ol class="step-list">
      <li>Fissiamo l'asse $y$ verso l'alto con origine al suolo ($y_0 = 0, v_0 = +20\,\text{m/s}, a = -10\,\text{m/s}^2$).</li>
      <li><strong>(a) Tempo di salita:</strong> al culmine $v = 0$, quindi:
      $$0 = 20 - 10\,t_s \implies t_s = 2{,}0\,\text{s}.$$</li>
      <li><strong>(b) Altezza massima:</strong> usando l'equazione senza tempo con $v = 0$:
      $$h_{\max} = \frac{v_0^2}{2g} = \frac{20^2}{2 \cdot 10} = \frac{400}{20} = 20\,\text{m}.$$</li>
      <li><strong>(c) Istanti a quota $y = 15\,\text{m}$:</strong> imponiamo nella legge oraria:
      $$15 = 20\,t - 5\,t^2 \implies 5t^2 - 20t + 15 = 0 \implies t^2 - 4t + 3 = 0.$$
      Scomponendo: $(t - 1)(t - 3) = 0$, da cui $t_1 = 1\,\text{s}$ (in salita) e $t_2 = 3\,\text{s}$ (in discesa). Notare la simmetria rispetto a $t_s = 2\,\text{s}$!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Spazio di frenata e dipendenza quadratica da $v_0$</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un'auto che viaggia a $50\,\text{km/h}$ si arresta in uno spazio di frenata $d_1 = 12\,\text{m}$ con decelerazione costante. Se la stessa auto viaggia a $100\,\text{km/h}$ (stessa decelerazione massima), quanto vale lo spazio di frenata $d_2$? E cosa accade se l'accelerazione frenante viene dimezzata?</p>
    <ol class="step-list">
      <li>Dall'equazione senza tempo con $v = 0$:
      $$0 = v_0^2 - 2|a|d \implies d = \frac{v_0^2}{2|a|}.$$</li>
      <li>La distanza di frenata è <strong>direttamente proporzionale al quadrato</strong> della velocità iniziale e <strong>inversamente proporzionale</strong> al modulo della decelerazione.</li>
      <li>Raddoppiando la velocità da $50$ a $100\,\text{km/h}$ ($v_2 = 2v_1$), lo spazio di frenata si <em>quadruplica</em>:
      $$d_2 = 2^2 \cdot d_1 = 4 \cdot 12\,\text{m} = 48\,\text{m}.$$
      (Non serve nemmeno convertire $\text{km/h}$ in $\text{m/s}$ perché si lavora sul rapporto!)</li>
      <li>Se inoltre $|a|$ viene dimezzata, $d$ raddoppia ulteriormente: $d_3 = 2 \cdot 48 = 96\,\text{m}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Confronto dei tre grafici x(t), v(t) e a(t) per un moto rettilineo uniformemente accelerato">
    <defs>
      <marker id="m104-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>

    <!-- Panel 1: x(t) parabola -->
    <rect x="14" y="16" width="224" height="212" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="126" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Posizione x(t)</text>
    <line x1="42" y1="185" x2="212" y2="185" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m104-ax)"></line>
    <line x1="42" y1="196" x2="42" y2="54" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m104-ax)"></line>
    <text x="215" y="189" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">t</text>
    <text x="30" y="60" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">x</text>
    <!-- parabola x = x0 + v0 t + 0.5 a t^2 -->
    <path d="M 42 165 Q 112 152, 195 66" fill="none" stroke="#58a6ff" stroke-width="3"></path>
    <circle cx="42" cy="165" r="3.5" fill="#e3b341"></circle>
    <text x="51" y="162" font-family="ui-monospace, monospace" font-size="10" fill="#e3b341">x₀</text>
    <text x="126" y="212" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Parabola (concava in alto se a &gt; 0)</text>

    <!-- Panel 2: v(t) linear + area -->
    <rect x="258" y="16" width="224" height="212" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="370" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">Velocità v(t)</text>
    <!-- Trapezoid area -->
    <polygon points="286,185 286,145 436,75 436,185" fill="rgba(63, 185, 80, 0.20)" stroke="none"></polygon>
    <line x1="286" y1="185" x2="456" y2="185" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m104-ax)"></line>
    <line x1="286" y1="196" x2="286" y2="54" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m104-ax)"></line>
    <text x="459" y="189" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">t</text>
    <text x="274" y="60" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">v</text>
    <line x1="286" y1="145" x2="436" y2="75" stroke="#3fb950" stroke-width="3"></line>
    <line x1="436" y1="75" x2="436" y2="185" stroke="#3fb950" stroke-width="1" stroke-dasharray="4,3"></line>
    <circle cx="286" cy="145" r="3.5" fill="#e3b341"></circle>
    <text x="274" y="148" font-family="ui-monospace, monospace" font-size="10" fill="#e3b341" text-anchor="end">v₀</text>
    <text x="366" y="150" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">Area = Δx</text>
    <text x="348" y="96" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">pendenza = a</text>
    <text x="370" y="212" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Retta: v(t) = v₀ + a·t</text>

    <!-- Panel 3: a(t) constant -->
    <rect x="502" y="16" width="224" height="212" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="614" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">Accelerazione a(t)</text>
    <rect x="530" y="110" width="150" height="75" fill="rgba(247, 129, 102, 0.20)" stroke="none"></rect>
    <line x1="530" y1="185" x2="700" y2="185" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m104-ax)"></line>
    <line x1="530" y1="196" x2="530" y2="54" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m104-ax)"></line>
    <text x="703" y="189" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">t</text>
    <text x="518" y="60" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">a</text>
    <line x1="530" y1="110" x2="680" y2="110" stroke="#f78166" stroke-width="3"></line>
    <line x1="680" y1="110" x2="680" y2="185" stroke="#f78166" stroke-width="1" stroke-dasharray="4,3"></line>
    <text x="522" y="114" font-family="ui-monospace, monospace" font-size="10" fill="#f78166" text-anchor="end">a₀</text>
    <text x="605" y="152" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">Area = Δv</text>
    <text x="614" y="212" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Retta orizzontale: a = cost</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le tre rappresentazioni grafiche del MRUA con $a > 0$ e $v_0 > 0$: posizione parabolica, velocità lineare (area $= \Delta x$) e accelerazione costante (area $= \Delta v$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 205" width="720" height="205" role="img" aria-label="Diagramma dei quattro casi di segno tra velocità e accelerazione">
    <!-- 4 quadrants / cards -->
    <rect x="20" y="22" width="160" height="158" rx="8" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="1.6"></rect>
    <text x="100" y="48" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">v &gt; 0 ,  a &gt; 0</text>
    <text x="100" y="84" font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3" text-anchor="middle">Verso +x</text>
    <text x="100" y="108" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">|v| AUMENTA</text>
    <text x="100" y="132" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">(moto accelerato)</text>
    <text x="100" y="160" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">v→  a→</text>

    <rect x="194" y="22" width="160" height="158" rx="8" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="1.6"></rect>
    <text x="274" y="48" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">v &gt; 0 ,  a &lt; 0</text>
    <text x="274" y="84" font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3" text-anchor="middle">Verso +x</text>
    <text x="274" y="108" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">|v| DIMINUISCE</text>
    <text x="274" y="132" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">(decelera: frenata)</text>
    <text x="274" y="160" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">v→  ←a</text>

    <rect x="368" y="22" width="160" height="158" rx="8" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="1.6"></rect>
    <text x="448" y="48" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">v &lt; 0 ,  a &gt; 0</text>
    <text x="448" y="84" font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3" text-anchor="middle">Verso −x</text>
    <text x="448" y="108" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">|v| DIMINUISCE</text>
    <text x="448" y="132" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">(decelera in −x)</text>
    <text x="448" y="160" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">←v  a→</text>

    <rect x="542" y="22" width="160" height="158" rx="8" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="1.6"></rect>
    <text x="622" y="48" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">v &lt; 0 ,  a &lt; 0</text>
    <text x="622" y="84" font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3" text-anchor="middle">Verso −x</text>
    <text x="622" y="108" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">|v| AUMENTA</text>
    <text x="622" y="132" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">(es. caduta libera)</text>
    <text x="622" y="160" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">←v  ←a</text>
  </svg>
  <div class="visual-caption">Figura 2 — Regola dei segni tra velocità e accelerazione: il corpo accelera ($|v|$ cresce) quando $v$ e $a$ sono <em>concordi</em>, decelera ($|v|$ cala) quando sono <em>discordi</em>.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che al punto di massima altezza l'accelerazione sia zero</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Quando una palla lanciata verso l'alto raggiunge la cima e si ferma un istante, anche la sua accelerazione è nulla».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> al culmine è nulla solo la <em>velocità istantanea</em> ($v = 0$). La forza di gravità continua ad agire identica anche in quell'istante, quindi $a = -g \neq 0$. Se $a$ fosse zero insieme a $v$, la palla resterebbe sospesa in aria per sempre!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> in tutta la traiettoria di un lancio verticale (salita, culmine e discesa) vale costantemente $a = -g$ diretta verso il basso.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Identificare «accelerazione negativa» con «decelerazione»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere $a = -9{,}8\,\text{m/s}^2$ per un sasso che cade verso il basso e concludere che sta rallentando.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se l'asse $y$ è orientato verso l'alto, anche la velocità del sasso che cade è negativa ($v < 0$). Essendo $v$ e $a$ entrambe negative (concordi), il sasso sta <strong>accelerando</strong> verso il basso!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre il prodotto $v \cdot a$: positivo $\implies$ accelera; negativo $\implies$ rallenta.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che un corpo più pesante cada più velocemente nel vuoto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> una sfera di ferro di $10\,\text{kg}$ cade da $20\,\text{m}$ in metà tempo rispetto a una di $5\,\text{kg}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la massa non compare in nessuna equazione della caduta libera ($t_c = \sqrt{2h/g}$). In assenza di attrito dell'aria una piuma e un martello cadono con la stessa identica accelerazione $g$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> nel vuoto o con resistenza dell'aria trascurabile, tutti i corpi lasciati cadere dalla stessa altezza toccano terra simultaneamente con la stessa velocità $\sqrt{2gh}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Usare la formula del MRU ($\Delta x = v\,t$) per un moto accelerato</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> un'auto accelera da $0$ a $20\,\text{m/s}$ in $4\,\text{s}$, quindi percorre $20 \times 4 = 80\,\text{m}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $20\,\text{m/s}$ è la velocità <em>finale</em>, raggiunta solo all'ultimo istante. In tutto l'intervallo l'auto ha viaggiato in media a $10\,\text{m/s}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa $\Delta x = v_m t = \frac{0+20}{2}\cdot 4 = 40\,\text{m}$ oppure $\Delta x = \frac{1}{2}at^2 = \frac{1}{2}(5)(16) = 40\,\text{m}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Accelerazione:</strong> $a_m = \Delta v/\Delta t$ ($\text{m/s}^2$). Un corpo accelera se $v$ e $a$ sono concordi, decelera se sono discordi.</li>
    <li><strong>Equazioni MRUA:</strong> $v = v_0 + at$; $\; x = x_0 + v_0 t + \frac{1}{2}at^2$; $\; v^2 = v_0^2 + 2a\Delta x$; $\; \Delta x = \frac{v_0+v}{2}t$.</li>
    <li><strong>Spazio di frenata:</strong> $d = \frac{v_0^2}{2|a|}$ (raddoppiando $v_0$, lo spazio di frenata quadruplica).</li>
    <li><strong>Caduta libera e lancio verticale:</strong> $a = g \approx 9{,}81\,\text{m/s}^2$ (indipendente dalla massa); $t_c = \sqrt{2h/g}$, $v = \sqrt{2gh}$, $h_{\max} = v_0^2/(2g)$. Al culmine $v = 0$ ma $a = -g$.</li>
    <li><strong>Grafici:</strong> area sotto $a(t) = \Delta v$; area sotto $v(t) = \Delta x$; pendenza di $v(t) = a$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un treno viaggia a $20\,\text{m/s}$ e frena con decelerazione costante di modulo $2{,}5\,\text{m/s}^2$ fino a fermarsi. Calcola il tempo di arresto e lo spazio percorso durante la frenata.</p>`,
      answer: String.raw`$t = 8{,}0\,\text{s}$; $\Delta x = 80\,\text{m}$.`,
      solution: String.raw`
<ol>
  <li>Fissiamo il verso positivo lungo il moto: $v_0 = +20\,\text{m/s}$, $v = 0$, $a = -2{,}5\,\text{m/s}^2$.</li>
  <li>Tempo di arresto dalla legge delle velocità:
  $$0 = 20 - 2{,}5\,t \implies t = \frac{20}{2{,}5} = 8{,}0\,\text{s}.$$</li>
  <li>Spazio di frenata (con la velocità media o l'equazione senza tempo):
  $$\Delta x = \frac{v_0^2}{2|a|} = \frac{20^2}{2 \cdot 2{,}5} = \frac{400}{5} = 80\,\text{m}.$$</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Una pietra viene lasciata cadere da ferma dalla cima di una torre alta $80\,\text{m}$ (usa $g = 10\,\text{m/s}^2$, attrito trascurabile). Determina il tempo di caduta e la velocità con cui tocca il suolo.</p>`,
      answer: String.raw`$t_c = 4{,}0\,\text{s}$; $v = 40\,\text{m/s}$.`,
      solution: String.raw`
<ol>
  <li>Tempo di caduta libera da $h = \frac{1}{2}gt_c^2$:
  $$t_c = \sqrt{\frac{2h}{g}} = \sqrt{\frac{2 \cdot 80}{10}} = \sqrt{16} = 4{,}0\,\text{s}.$$</li>
  <li>Velocità d'impatto:
  $$v = g\,t_c = 10 \cdot 4{,}0 = 40\,\text{m/s}.$$
  Verifica: $\sqrt{2gh} = \sqrt{2 \cdot 10 \cdot 80} = \sqrt{1600} = 40\,\text{m/s}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un motociclista parte da fermo e accelera uniformemente per $5\,\text{s}$ con $a_1 = 4\,\text{m/s}^2$; poi mantiene la velocità costante raggiunta per $10\,\text{s}$; infine frena uniformemente fermandosi in $4\,\text{s}$. Calcola lo spazio totale percorso nei $19\,\text{s}$.</p>`,
      answer: String.raw`$d_{\text{tot}} = 290\,\text{m}$.`,
      solution: String.raw`
<p>Scomponiamo il grafico $v(t)$ in un trapezio (oppure sommiamo i tre tratti):</p>
<ol>
  <li><strong>Tratto 1 (MRUA, $0 \to 5\,\text{s}$):</strong> velocità massima $v_{\max} = 4 \cdot 5 = 20\,\text{m/s}$. Area del triangolo:
  $$\Delta x_1 = \frac{1}{2}(5)(20) = 50\,\text{m}.$$</li>
  <li><strong>Tratto 2 (MRU, $5 \to 15\,\text{s}$):</strong> durata $10\,\text{s}$ a $20\,\text{m/s}$. Area del rettangolo:
  $$\Delta x_2 = 10 \cdot 20 = 200\,\text{m}.$$</li>
  <li><strong>Tratto 3 (frenata, $15 \to 19\,\text{s}$):</strong> durata $4\,\text{s}$ da $20$ a $0\,\text{m/s}$. Area del triangolo:
  $$\Delta x_3 = \frac{1}{2}(4)(20) = 40\,\text{m}.$$</li>
  <li><strong>Totale:</strong> $d_{\text{tot}} = 50 + 200 + 40 = 290\,\text{m}$. (Verifica area trapezio: $\frac{19 + 10}{2}\cdot 20 = 29 \cdot 10 = 290\,\text{m}$.)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Dalla cima di un palazzo alto $45\,\text{m}$ si lancia verticalmente verso il basso una palla con velocità iniziale $v_0 = 10\,\text{m/s}$ (usa $g = 10\,\text{m/s}^2$). Con quale velocità e dopo quanto tempo colpisce il suolo?</p>`,
      answer: String.raw`$v = 31{,}6\,\text{m/s}$ ($10\sqrt{10}\,\text{m/s}$); $t = (\sqrt{10} - 1)\,\text{s} \approx 2{,}16\,\text{s}$.`,
      solution: String.raw`
<ol>
  <li>Scegliamo l'asse $y$ diretto verso il <em>basso</em> con origine sul tetto ($y_0 = 0, v_0 = +10\,\text{m/s}, a = +g = +10\,\text{m/s}^2$, suolo a $y = 45\,\text{m}$).</li>
  <li>Calcoliamo la velocità finale con l'equazione senza tempo:
  $$v^2 = v_0^2 + 2gy = 10^2 + 2(10)(45) = 100 + 900 = 1000 \implies v = \sqrt{1000} = 10\sqrt{10}\,\text{m/s} \approx 31{,}6\,\text{m/s}.$$</li>
  <li>Ricaviamo il tempo dalla legge delle velocità $v = v_0 + gt$:
  $$t = \frac{v - v_0}{g} = \frac{10\sqrt{10} - 10}{10} = (\sqrt{10} - 1)\,\text{s} \approx 2{,}16\,\text{s}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un oggetto viene lasciato cadere da fermo in caduta libera (attrito trascurabile). Se nella prima metà del tempo totale di caduta percorre una distanza $h_1$, quale distanza $h_2$ percorre nella <strong>seconda</strong> metà del tempo di caduta?</p>`,
      options: [
        { label: "A", text: String.raw`$h_2 = h_1$` },
        { label: "B", text: String.raw`$h_2 = 2\,h_1$` },
        { label: "C", text: String.raw`$h_2 = 3\,h_1$` },
        { label: "D", text: String.raw`$h_2 = 4\,h_1$` },
        { label: "E", text: String.raw`$h_2 = \frac{1}{2}\,h_1$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Sia $T$ il tempo totale di caduta. La legge oraria da fermo è $h(t) = \frac{1}{2}gt^2$.</p>
<ul>
  <li>Nella prima metà del tempo ($t = T/2$):
  $$h_1 = \frac{1}{2}g\left(\frac{T}{2}\right)^2 = \frac{1}{4}\left(\frac{1}{2}gT^2\right) = \frac{1}{4}H.$$</li>
  <li>L'altezza totale caduta al tempo $T$ è $H = 4h_1$.</li>
  <li>Quindi lo spazio percorso nella seconda metà del tempo è:
  $$h_2 = H - h_1 = 4h_1 - h_1 = 3\,h_1.$$</li>
</ul>
<p>(Si ottiene immediatamente anche dalla legge dei numeri dispari di Galileo: rapporto $1:3$.) Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> confonde caduta libera con moto uniforme.</li>
    <li><strong>B:</strong> suppone erroneamente proporzionalità lineare tra spazio e tempo.</li>
    <li><strong>D:</strong> riporta l'altezza <em>totale</em> $H = 4h_1$ dimenticando di sottrarre $h_1$.</li>
    <li><strong>E:</strong> inverte la fisica: il corpo cade più veloce nella seconda metà, non più lento.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una pallina viene lanciata verticalmente verso l'alto con velocità iniziale $v_0 = 30\,\text{m/s}$ ($g = 10\,\text{m/s}^2$, aria trascurabile). Quale delle seguenti affermazioni è <strong>vera</strong> all'istante $t = 3\,\text{s}$?</p>`,
      options: [
        { label: "A", text: String.raw`La velocità è $0\,\text{m/s}$ e l'accelerazione è $0\,\text{m/s}^2$` },
        { label: "B", text: String.raw`La velocità è $0\,\text{m/s}$ e l'accelerazione è $10\,\text{m/s}^2$ diretta verso il basso` },
        { label: "C", text: String.raw`La velocità è $10\,\text{m/s}$ verso l'alto e l'accelerazione è $10\,\text{m/s}^2$ verso il basso` },
        { label: "D", text: String.raw`La velocità è $0\,\text{m/s}$ e l'accelerazione è $10\,\text{m/s}^2$ diretta verso l'alto` },
        { label: "E", text: String.raw`La pallina è già tornata al punto di lancio` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Con asse $y$ verso l'alto, $v(t) = v_0 - gt = 30 - 10\,t$. All'istante $t = 3\,\text{s}$:</p>
$$v(3) = 30 - 10(3) = 0\,\text{m/s}.$$
<p>La pallina si trova dunque nel punto di massima altezza ($h_{\max} = \frac{30^2}{20} = 45\,\text{m}$). L'accelerazione di gravità rimane però costante in ogni istante del volo e vale $a = -10\,\text{m/s}^2$, cioè $10\,\text{m/s}^2$ diretta verso il basso (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> la trappola classica di credere che $v = 0 \implies a = 0$.</li>
    <li><strong>C:</strong> sbaglia il calcolo di $v(3)$ (corrisponde a $t = 2\,\text{s}$).</li>
    <li><strong>D:</strong> attribuisce alla gravità un verso sbagliato (verso l'alto).</li>
    <li><strong>E:</strong> il ritorno al punto di lancio avviene al doppio del tempo di salita, cioè a $t = 6\,\text{s}$.</li>
  </ul>
</div>
`
    }
  ]
};
