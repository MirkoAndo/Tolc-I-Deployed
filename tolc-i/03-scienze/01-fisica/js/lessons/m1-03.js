window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-03"] = {
  id: "m1-03",
  sections: {
    intro: String.raw`
<p>La <strong>cinematica</strong> descrive <em>come</em> si muovono i corpi nello spazio e nel tempo, senza ancora interrogarsi sulle cause del moto (le forze, oggetto della dinamica). Il punto di partenza inevitabile è la scelta di un <strong>sistema di riferimento</strong>: affermare che un treno è «in movimento» o che una valigia è «ferma» ha senso soltanto se specifichiamo rispetto a chi effettuiamo l'osservazione.</p>
<p>In questa lezione distinguiamo con rigore <strong>spostamento</strong> e <strong>distanza percorsa</strong>, definiamo la <strong>velocità media</strong> e la <strong>velocità istantanea</strong>, analizziamo il <strong>moto rettilineo uniforme (MRU)</strong> e impariamo a leggere senza errori i grafici spazio-tempo $s(t)$ e velocità-tempo $v(t)$ — uno dei formati più frequenti nella sezione Scienze del TOLC-I.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Comprendere i concetti di <strong>punto materiale</strong>, <strong>traiettoria</strong> e <strong>sistema di riferimento</strong>, applicando la composizione galileiana delle velocità in una dimensione.</li>
  <li>Distinguere tra vettore <strong>spostamento</strong> ($\Delta\vec{r}$) e <strong>distanza percorsa</strong> ($d$), e tra velocità scalare media e velocità vettoriale media.</li>
  <li>Scrivere e applicare la <strong>legge oraria del moto rettilineo uniforme (MRU)</strong>, inclusi problemi di incontro e sorpasso.</li>
  <li>Interpretare correttamente pendenze e aree nei grafici <strong>$s(t)$</strong> e <strong>$v(t)$</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.1 e 1.2: conversioni tra $\text{km/h}$ e $\text{m/s}$, grandezze scalari e vettoriali, somma vettoriale. È utile saper leggere l'equazione di una retta $y = mx + q$ nel piano cartesiano.</p>
`,
    theory: String.raw`
<h3>1. Punto materiale, traiettoria e sistema di riferimento</h3>
<p>Per semplificare l'analisi di un moto traslatorio, quando le dimensioni di un corpo sono trascurabili rispetto alle distanze percorse, lo si schematizza come un <strong>punto materiale</strong> (una particella priva di estensione ma dotata di massa). L'insieme successivo delle posizioni occupate dal punto nel tempo si chiama <strong>traiettoria</strong>.</p>
<p>Il moto è sempre <em>relativo</em>: richiede un <strong>sistema di riferimento</strong>, costituito da un sistema di assi cartesiani solidale con un osservatore e da un orologio per misurare il tempo $t$. Un passeggero seduto su un treno in corsa è fermo nel sistema di riferimento del treno, ma si muove a $100\,\text{km/h}$ rispetto a un osservatore fermo a terra. Per passare tra due sistemi in moto rettilineo uniforme l'uno rispetto all'altro vale la <strong>legge di composizione galileiana delle velocità</strong>: $\vec{v}_{\text{ass}} = \vec{v}_{\text{rel}} + \vec{v}_{\text{trasc}}$.</p>

<h3>2. Spostamento e distanza percorsa</h3>
<p>Se all'istante $t_1$ il corpo occupa la posizione $\vec{r}_1$ e all'istante $t_2$ la posizione $\vec{r}_2$, il <strong>vettore spostamento</strong> è $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$: dipende <em>unicamente</em> dal punto iniziale e dal punto finale, ignorando il cammino seguito. La <strong>distanza percorsa</strong> $d$ (spazio effettivo) è invece la lunghezza totale della traiettoria seguita ed è sempre uno scalare $\ge 0$.</p>
<p>Di conseguenza vale sempre la disuguaglianza $|\Delta\vec{r}| \le d$, e l'uguaglianza si ha solo per un moto rettilineo senza inversioni di verso. Un corridore che completa un giro esatto di una pista da $400\,\text{m}$ percorre una distanza $d = 400\,\text{m}$, ma ha spostamento <strong>nullo</strong> ($\Delta\vec{r} = \vec{0}$).</p>

<h3>3. Velocità media, istantanea e velocità scalare</h3>
<p>La <strong>velocità media</strong> lungo un intervallo $\Delta t = t_2 - t_1$ è il rapporto tra spostamento e tempo impiegato: $\vec{v}_m = \Delta\vec{r}/\Delta t$ (in 1D, $v_m = \Delta x/\Delta t$). Essa può essere positiva, negativa (se il corpo torna indietro rispetto al verso scelto dell'asse) o nulla (se torna al punto di partenza).</p>
<p>La <strong>velocità scalare media</strong> (in inglese <em>average speed</em>) è invece il rapporto $d/\Delta t$ tra distanza totale percorsa e tempo totale: è sempre $\ge 0$ e non va confusa con la media aritmetica delle velocità! Se un'auto percorre metà strada a $40\,\text{km/h}$ e metà a $60\,\text{km/h}$, la velocità media non è $50\,\text{km/h}$, bensì la <strong>media armonica</strong> $48\,\text{km/h}$, perché trascorre più tempo nel tratto lento.</p>
<p>La <strong>velocità istantanea</strong> $v(t)$ è il limite della velocità media quando $\Delta t \to 0$ (la derivata $dx/dt$); geometricamente coincide con la pendenza della retta <em>tangente</em> al grafico $x(t)$ in quell'istante.</p>

<h3>4. Moto rettilineo uniforme (MRU) e lettura dei grafici</h3>
<p>Un corpo si muove di <strong>moto rettilineo uniforme (MRU)</strong> se la sua traiettoria è una retta e il suo vettore velocità è costante in modulo, direzione e verso. In tal caso la velocità istantanea coincide sempre con la velocità media e la legge oraria $x(t) = x_0 + v(t - t_0)$ è una funzione lineare del tempo.</p>
<ul>
  <li>Nel <strong>grafico spazio-tempo $x(t)$</strong>: l'MRU è una <em>retta</em>; l'intercetta sull'asse verticale è la posizione iniziale $x_0$ e il coefficiente angolare (pendenza) è la velocità $v$. Una retta orizzontale ($v=0$) indica quiete; una retta decrescente ($v<0$) indica moto nel verso opposto all'asse.</li>
  <li>Nel <strong>grafico velocità-tempo $v(t)$</strong>: l'MRU è una <em>retta orizzontale</em>; l'<strong>area con segno</strong> compresa tra la curva e l'asse dei tempi nell'intervallo $[t_1, t_2]$ è esattamente lo spostamento $\Delta x$.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Vettore spostamento</div>
  <p>Si definisce <strong>spostamento</strong> tra gli istanti $t_1$ e $t_2$ il vettore $\Delta\vec{r} = \vec{r}(t_2) - \vec{r}(t_1)$ diretto dalla posizione iniziale a quella finale. In moto unidimensionale lungo l'asse $x$ si riduce allo scalare con segno $\Delta x = x_2 - x_1$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Velocità vettoriale media e velocità istantanea</div>
  <p>La <strong>velocità media</strong> sull'intervallo $[t_1, t_2]$ è $\vec{v}_m = \dfrac{\Delta\vec{r}}{\Delta t} = \dfrac{\vec{r}_2 - \vec{r}_1}{t_2 - t_1}$. La <strong>velocità istantanea</strong> all'istante $t$ è il limite $\vec{v}(t) = \lim_{\Delta t \to 0} \dfrac{\Delta\vec{r}}{\Delta t}$. L'unità SI è $\text{m/s}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Moto rettilineo uniforme (MRU)</div>
  <p>Un punto materiale si muove di <strong>moto rettilineo uniforme</strong> quando il suo vettore velocità $\vec{v}$ rimane costante nel tempo: percorre cioè spazi uguali in intervalli di tempo uguali, lungo una retta.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Sistema di riferimento e legge oraria</div>
  <p>Un <strong>sistema di riferimento</strong> è l'insieme di una terna di assi coordinati e di un orologio. La <strong>legge oraria</strong> $\vec{r}(t)$ (o $x(t)$ in 1D) è la funzione matematica che associa a ogni istante di tempo $t$ la posizione occupata dal punto materiale.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule fondamentali della cinematica uniforme</div>
  <ul>
    <li><strong>Spostamento (1D):</strong> $\Delta x = x_2 - x_1$.</li>
    <li><strong>Velocità media (vettoriale / con segno):</strong> $v_m = \dfrac{\Delta x}{\Delta t} = \dfrac{x_2 - x_1}{t_2 - t_1}$.</li>
    <li><strong>Velocità scalare media:</strong> $v_{\text{sc},m} = \dfrac{d_{\text{tot}}}{\Delta t_{\text{tot}}}$.</li>
    <li><strong>Legge oraria del MRU (con $t_0 = 0$):</strong> $x(t) = x_0 + v\,t \iff \Delta x = v\,\Delta t$.</li>
    <li><strong>Composizione galileiana (velocità relative):</strong> $\vec{v}_{\text{ass}} = \vec{v}_{\text{rel}} + \vec{v}_{\text{trasc}}$ (valida per $v \ll c$, dove $c$ è la velocità della luce).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Due casi classici di velocità media</div>
  <ul>
    <li><strong>Tempi uguali</strong> ($t_1 = t_2$) a velocità $v_1$ e $v_2$ nello stesso verso: <em>media aritmetica</em>
    $$v_m = \frac{v_1 + v_2}{2}.$$</li>
    <li><strong>Spazi uguali</strong> ($d_1 = d_2$) a velocità $v_1$ e $v_2$ nello stesso verso: <em>media armonica</em>
    $$v_m = \frac{2\,v_1 v_2}{v_1 + v_2}.$$</li>
  </ul>
  <p><em>Nota:</em> per due valori positivi distinti $v_1 \neq v_2$, la media armonica è <strong>sempre strettamente minore</strong> della media aritmetica.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Grafico</th>
        <th>Significato dell'ordinata</th>
        <th>Significato della pendenza</th>
        <th>Significato dell'area sottesa</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>$x(t)$</strong> (spazio-tempo)</td>
        <td>Posizione $x$ all'istante $t$</td>
        <td>Velocità $v$ (media = secante, istantanea = tangente)</td>
        <td>Nessun significato cinematico elementare</td>
      </tr>
      <tr>
        <td><strong>$v(t)$</strong> (velocità-tempo)</td>
        <td>Velocità $v$ all'istante $t$</td>
        <td>Accelerazione $a$</td>
        <td>Spostamento $\Delta x$ (con segno: sopra $+$, sotto $-$)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Velocità scalare media su due tratti di uguale lunghezza</div>
  <p>Un corpo percorre due tratti consecutivi della stessa lunghezza $d$ alle velocità costanti $v_1$ e $v_2$ nello stesso verso. I tempi impiegati sono:</p>
  $$t_1 = \frac{d}{v_1}, \qquad t_2 = \frac{d}{v_2}.$$
  <p>La distanza totale è $d_{\text{tot}} = 2d$ e il tempo totale è $t_{\text{tot}} = t_1 + t_2 = d\left(\frac{1}{v_1} + \frac{1}{v_2}\right) = d\,\frac{v_1 + v_2}{v_1 v_2}$. Quindi:</p>
  $$v_m = \frac{d_{\text{tot}}}{t_{\text{tot}}} = \frac{2d}{d\,\frac{v_1 + v_2}{v_1 v_2}} = \frac{2\,v_1 v_2}{v_1 + v_2}.$$
  <p>La lunghezza $d$ si semplifica: il risultato è indipendente dalla distanza scelta. Verifichiamo inoltre che è sempre minore della media aritmetica se $v_1 \neq v_2$:</p>
  $$\frac{v_1 + v_2}{2} - \frac{2v_1 v_2}{v_1 + v_2} = \frac{(v_1 + v_2)^2 - 4v_1 v_2}{2(v_1 + v_2)} = \frac{(v_1 - v_2)^2}{2(v_1 + v_2)} > 0. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Significato geometrico dell'area nel grafico $v(t)$ per il MRU</div>
  <p>In un moto rettilineo uniforme la velocità è costante: $v(t) = v_0$. Sul piano $(t, v)$, il grafico tra $t_1$ e $t_2$ è un segmento orizzontale che individua con l'asse dei tempi un rettangolo di base $b = t_2 - t_1 = \Delta t$ e altezza con segno $h = v_0$.</p>
  <p>L'area con segno del rettangolo vale $A = b \cdot h = v_0\,\Delta t$, che per la legge oraria coincide esattamente con lo spostamento $\Delta x = x_2 - x_1$. (Nel caso di velocità variabile, si suddivide $[t_1, t_2]$ in rettangolini infinitesimi e si ottiene l'integrale definito $\Delta x = \int_{t_1}^{t_2} v(t)\,dt$.) $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Moto di andata e ritorno: spostamento vs distanza</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un nuotatore attraversa in linea retta una vasca lunga $50\,\text{m}$ in $30\,\text{s}$ e poi ritorna esattamente al punto di partenza in $40\,\text{s}$. Calcola la velocità vettoriale media e la velocità scalare media sull'intera prova.</p>
    <ol class="step-list">
      <li>Il tempo totale è $\Delta t_{\text{tot}} = 30 + 40 = 70\,\text{s}$.</li>
      <li>Poiché il nuotatore ritorna al punto di partenza, il vettore spostamento è $\Delta x = x_{\text{fin}} - x_{\text{iniz}} = 0\,\text{m}$. Quindi la <strong>velocità vettoriale media</strong> è:
      $$v_m = \frac{0\,\text{m}}{70\,\text{s}} = 0\,\text{m/s}.$$</li>
      <li>La distanza totale percorsa è $d_{\text{tot}} = 50 + 50 = 100\,\text{m}$. La <strong>velocità scalare media</strong> è:
      $$v_{\text{sc},m} = \frac{100\,\text{m}}{70\,\text{s}} \approx 1{,}43\,\text{m/s}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Problema di incontro tra due corpi in MRU</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due ciclisti partono contemporaneamente da due paesi $A$ e $B$ distanti $36\,\text{km}$, l'uno verso l'altro, con velocità costanti $v_A = 20\,\text{km/h}$ e $v_B = 16\,\text{km/h}$. Dopo quanto tempo si incontrano e a che distanza da $A$?</p>
    <ol class="step-list">
      <li>Fissiamo l'origine in $A$ ($x_A(0) = 0$) e orientiamo l'asse verso $B$ ($x_B(0) = 36\,\text{km}$). Le velocità con segno sono $v_A = +20\,\text{km/h}$ e $v_B = -16\,\text{km/h}$.</li>
      <li>Scriviamo le due leggi orarie (in $\text{km}$ e $\text{h}$):
      $$x_A(t) = 20\,t, \qquad x_B(t) = 36 - 16\,t.$$</li>
      <li>L'incontro avviene quando $x_A(t) = x_B(t)$:
      $$20\,t = 36 - 16\,t \implies 36\,t = 36 \implies t = 1\,\text{h}.$$
      (Scorciatoia galileiana: la velocità relativa di avvicinamento è $20 + 16 = 36\,\text{km/h}$, quindi $t = 36/36 = 1\,\text{h}$.)</li>
      <li>Sostituendo $t = 1\,\text{h}$ in $x_A(t)$: si incontrano a $x_A(1) = 20\,\text{km}$ da $A$ (e verifica: $x_B(1) = 36 - 16 = 20\,\text{km}$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Velocità media su due tratti di uguale lunghezza</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un'auto percorre la prima metà di un viaggio in salita alla velocità costante di $30\,\text{km/h}$ e la seconda metà in discesa alla velocità costante di $60\,\text{km/h}$. Qual è la velocità media dell'intero viaggio?</p>
    <ol class="step-list">
      <li>Riconosciamo subito che i due tratti hanno <strong>uguale lunghezza</strong> (ciascuno metà del viaggio totale). Non si usa la media aritmetica $(30+60)/2 = 45\,\text{km/h}$!</li>
      <li>Applichiamo la formula della media armonica:
      $$v_m = \frac{2\,v_1 v_2}{v_1 + v_2} = \frac{2 \cdot 30 \cdot 60}{30 + 60} = \frac{3600}{90} = 40\,\text{km/h}.$$</li>
      <li>Verifica con un valore numerico: se l'intero viaggio è di $120\,\text{km}$ ($60\,\text{km}$ salita + $60\,\text{km}$ discesa), la salita dura $60/30 = 2\,\text{h}$ e la discesa dura $60/60 = 1\,\text{h}$. Totale: $120\,\text{km}$ in $3\,\text{h}$, cioè esattamente $40\,\text{km/h}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 250" width="740" height="250" role="img" aria-label="Grafico spazio-tempo di un moto a tratti e corrispondente grafico velocità-tempo">
    <defs>
      <marker id="m103-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>

    <!-- Left Graph: x(t) -->
    <rect x="18" y="16" width="340" height="218" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="188" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Grafico spazio-tempo x(t)</text>
    <!-- grid -->
    <line x1="65" y1="65" x2="325" y2="65" stroke="#30363d" stroke-width="0.8" stroke-dasharray="3,3"></line>
    <line x1="65" y1="130" x2="325" y2="130" stroke="#30363d" stroke-width="0.8" stroke-dasharray="3,3"></line>
    <line x1="150" y1="55" x2="150" y2="195" stroke="#30363d" stroke-width="0.8" stroke-dasharray="3,3"></line>
    <line x1="235" y1="55" x2="235" y2="195" stroke="#30363d" stroke-width="0.8" stroke-dasharray="3,3"></line>
    <!-- axes -->
    <line x1="65" y1="195" x2="335" y2="195" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m103-ax)"></line>
    <line x1="65" y1="205" x2="65" y2="52" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m103-ax)"></line>
    <text x="338" y="199" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">t (s)</text>
    <text x="48" y="57" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">x (m)</text>
    <!-- ticks -->
    <text x="58" y="199" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="end">0</text>
    <text x="58" y="134" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="end">10</text>
    <text x="58" y="69" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="end">20</text>
    <text x="150" y="210" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">2</text>
    <text x="235" y="210" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">4</text>
    <text x="320" y="210" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">6</text>
    <!-- curve: (0,0)->(2,20)->(4,20)->(6,10) -->
    <polyline points="65,195 150,65 235,65 320,130" fill="none" stroke="#58a6ff" stroke-width="3" stroke-linejoin="round"></polyline>
    <circle cx="65" cy="195" r="3.5" fill="#58a6ff"></circle>
    <circle cx="150" cy="65" r="3.5" fill="#3fb950"></circle>
    <circle cx="235" cy="65" r="3.5" fill="#e3b341"></circle>
    <circle cx="320" cy="130" r="3.5" fill="#f78166"></circle>
    <text x="95" y="114" font-family="system-ui, sans-serif" font-size="10" fill="#3fb950" text-anchor="middle">v = +10</text>
    <text x="192" y="57" font-family="system-ui, sans-serif" font-size="10" fill="#e3b341" text-anchor="middle">fermo (v=0)</text>
    <text x="292" y="92" font-family="system-ui, sans-serif" font-size="10" fill="#f78166" text-anchor="middle">v = −5</text>

    <!-- Right Graph: v(t) -->
    <rect x="382" y="16" width="340" height="218" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="552" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Corrispondente grafico v(t)</text>
    <!-- shaded areas -->
    <rect x="429" y="75" width="85" height="65" fill="rgba(63, 185, 80, 0.22)" stroke="none"></rect>
    <rect x="599" y="140" width="85" height="32.5" fill="rgba(247, 129, 102, 0.22)" stroke="none"></rect>
    <!-- grid -->
    <line x1="429" y1="75" x2="689" y2="75" stroke="#30363d" stroke-width="0.8" stroke-dasharray="3,3"></line>
    <line x1="429" y1="172.5" x2="689" y2="172.5" stroke="#30363d" stroke-width="0.8" stroke-dasharray="3,3"></line>
    <!-- axes (v=0 at y=140) -->
    <line x1="429" y1="140" x2="699" y2="140" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m103-ax)"></line>
    <line x1="429" y1="205" x2="429" y2="52" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m103-ax)"></line>
    <text x="702" y="144" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">t</text>
    <text x="410" y="57" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">v</text>
    <!-- ticks -->
    <text x="422" y="79" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="end">+10</text>
    <text x="422" y="144" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="end">0</text>
    <text x="422" y="176" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="end">−5</text>
    <text x="514" y="154" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">2</text>
    <text x="599" y="154" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">4</text>
    <text x="684" y="154" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">6</text>
    <!-- v(t) steps -->
    <line x1="429" y1="75" x2="514" y2="75" stroke="#3fb950" stroke-width="3.2"></line>
    <line x1="514" y1="140" x2="599" y2="140" stroke="#e3b341" stroke-width="3.2"></line>
    <line x1="599" y1="172.5" x2="684" y2="172.5" stroke="#f78166" stroke-width="3.2"></line>
    <!-- area labels -->
    <text x="471" y="112" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">+20 m</text>
    <text x="641" y="160" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">−10 m</text>
    <text x="556" y="216" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Δx = +20 − 10 = +10 m  ·  d = 20 + 10 = 30 m</text>
  </svg>
  <div class="visual-caption">Figura 1 — Corrispondenza tra grafico $x(t)$ (sinistra) e grafico $v(t)$ (destra). La pendenza di $x(t)$ fornisce il valore di $v(t)$; l'area con segno sotto $v(t)$ restituisce lo spostamento $\Delta x$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 175" width="720" height="175" role="img" aria-label="Confronto tra distanza percorsa lungo una traiettoria curva e vettore spostamento">
    <defs>
      <marker id="m103-disp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950"></path>
      </marker>
    </defs>
    <!-- Curved path -->
    <path d="M 90 120 Q 190 10, 320 110 T 560 95" fill="none" stroke="#58a6ff" stroke-width="3" stroke-dasharray="7,4"></path>
    <!-- Displacement arrow -->
    <line x1="90" y1="120" x2="555" y2="95" stroke="#3fb950" stroke-width="3.2" marker-end="url(#m103-disp)"></line>
    <!-- Points -->
    <circle cx="90" cy="120" r="6" fill="#e3b341"></circle>
    <circle cx="560" cy="95" r="6" fill="#f78166"></circle>
    <text x="90" y="146" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">Inizio (t₁)</text>
    <text x="560" y="122" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">Fine (t₂)</text>
    <text x="240" y="48" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff">Distanza percorsa d (lunghezza curva)</text>
    <text x="340" y="132" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Vettore spostamento Δr (|Δr| ≤ d)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Differenza geometrica tra distanza percorsa $d$ (lunghezza effettiva della traiettoria) e modulo dello spostamento $|\Delta\vec{r}|$ (segmento rettilineo tra posizione iniziale e finale).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare la media aritmetica delle velocità su tratti di uguale lunghezza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per un viaggio di andata a $40\,\text{km/h}$ e ritorno a $60\,\text{km/h}$, rispondere «velocità scalare media $= 50\,\text{km/h}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la velocità media si pesa sul <em>tempo</em>, non sullo spazio. A $40\,\text{km/h}$ il corpo resta in moto più a lungo che a $60\,\text{km/h}$, quindi la media è sbilanciata verso il valore più basso.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa la media armonica $v_m = \frac{2v_1 v_2}{v_1 + v_2} = \frac{4800}{100} = 48\,\text{km/h}$. (E per la velocità <em>vettoriale</em> media andata+ritorno, vale $0\,\text{km/h}$!)</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare il grafico $x(t)$ con una «fotografia della traiettoria»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> vedere un grafico $x(t)$ con una retta inclinata e concludere che il corpo sta salendo lungo una collina.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'asse orizzontale è il <em>tempo</em> $t$, non una coordinata spaziale! Il moto è unidimensionale (su una retta): un tratto orizzontale significa che il corpo è <strong>fermo</strong>, e una retta inclinata verso il basso significa che si muove nel verso negativo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> leggi sempre per prima cosa le etichette degli assi prima di interpretare la forma della curva.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare il segno negativo dell'area sotto l'asse $t$ in $v(t)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> sommare in modulo le aree positive e negative sotto $v(t)$ per trovare la posizione finale.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quando $v(t) < 0$ il corpo torna indietro. La somma dei valori assoluti fornisce la <em>distanza percorsa</em> $d$, non lo <em>spostamento</em> $\Delta x$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per lo spostamento sottrai le aree sotto l'asse $t$; per la distanza totale sommale in valore assoluto.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere i segni nella composizione galileiana delle velocità</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> se due auto viaggiano una verso l'altra a $60\,\text{km/h}$ e $40\,\text{km/h}$, dire che la velocità relativa è $60 - 40 = 20\,\text{km/h}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le due velocità hanno versi <em>opposti</em>, quindi nella formula vettoriale $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$ i moduli si sommano: $60 - (-40) = 100\,\text{km/h}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> fissa sempre un verso positivo esplicito e assegna il segno $+$ o $-$ a ogni velocità prima di calcolare la differenza.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Sistema di riferimento:</strong> il moto è sempre relativo; $\vec{v}_{\text{ass}} = \vec{v}_{\text{rel}} + \vec{v}_{\text{trasc}}$.</li>
    <li><strong>Spostamento vs distanza:</strong> $|\Delta\vec{r}| \le d$. In un percorso chiuso $\Delta\vec{r} = \vec{0}$ ma $d > 0$.</li>
    <li><strong>Velocità media:</strong> vettoriale $v_m = \Delta x / \Delta t$; scalare $v_{\text{sc},m} = d_{\text{tot}} / \Delta t_{\text{tot}}$. Su spazi uguali si usa la media armonica $\frac{2v_1 v_2}{v_1 + v_2}$.</li>
    <li><strong>MRU:</strong> $x(t) = x_0 + vt$; retta in $x(t)$ con pendenza $v$, retta orizzontale in $v(t)$ con area sottesa $= \Delta x$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un treno viaggia di moto rettilineo uniforme alla velocità di $144\,\text{km/h}$. Quanti metri percorre in $25\,\text{s}$ e quanto tempo impiega a percorrere $1{,}8\,\text{km}$?</p>`,
      answer: String.raw`$1000\,\text{m}$ in $25\,\text{s}$; $45\,\text{s}$ per $1{,}8\,\text{km}$.`,
      solution: String.raw`
<ol>
  <li>Convertiamo la velocità nel SI: $v = \frac{144}{3{,}6} = 40\,\text{m/s}$.</li>
  <li>Spazio percorso in $t = 25\,\text{s}$:
  $$\Delta x = v \cdot t = 40\,\text{m/s} \times 25\,\text{s} = 1000\,\text{m} = 1\,\text{km}.$$</li>
  <li>Tempo per percorrere $\Delta x = 1{,}8\,\text{km} = 1800\,\text{m}$:
  $$t = \frac{\Delta x}{v} = \frac{1800\,\text{m}}{40\,\text{m/s}} = 45\,\text{s}.$$</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Su un tapis roulant che avanza a $1{,}2\,\text{m/s}$ rispetto al pavimento, una persona cammina a $1{,}5\,\text{m/s}$ rispetto al tapis roulant. Qual è la sua velocità rispetto al pavimento: (a) se cammina nello stesso verso del nastro; (b) se cammina in verso opposto?</p>`,
      answer: String.raw`(a) $2{,}7\,\text{m/s}$ nel verso del nastro; (b) $0{,}3\,\text{m/s}$ in verso opposto al nastro.`,
      solution: String.raw`
<p>Fissiamo l'asse $+x$ nel verso di avanzamento del nastro, quindi $v_{\text{trasc}} = +1{,}2\,\text{m/s}$.</p>
<ol>
  <li><strong>(a) Stesso verso ($v_{\text{rel}} = +1{,}5\,\text{m/s}$):</strong>
  $$v_{\text{ass}} = v_{\text{rel}} + v_{\text{trasc}} = 1{,}5 + 1{,}2 = +2{,}7\,\text{m/s}.$$</li>
  <li><strong>(b) Verso opposto ($v_{\text{rel}} = -1{,}5\,\text{m/s}$):</strong>
  $$v_{\text{ass}} = -1{,}5 + 1{,}2 = -0{,}3\,\text{m/s},$$
  cioè avanza lentamente in verso opposto al movimento del nastro.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un automobilista parte da $A$ alle $9{:}00$ alla velocità costante di $60\,\text{km/h}$. Mezz'ora dopo, una seconda auto parte dallo stesso punto $A$ e nella stessa direzione alla velocità costante di $80\,\text{km/h}$. A che ora e a quale distanza da $A$ la seconda auto raggiunge la prima?</p>`,
      answer: String.raw`Alle ore $11{:}00$, a $120\,\text{km}$ da $A$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $t = 0$ alle $9{:}30$ (istante in cui parte la seconda auto). In mezz'ora ($0{,}5\,\text{h}$) la prima auto ha già percorso:
  $$x_{1,0} = 60\,\text{km/h} \times 0{,}5\,\text{h} = 30\,\text{km}.$$</li>
  <li>Scriviamo le leggi orarie per $t \ge 0$:
  $$x_1(t) = 30 + 60\,t, \qquad x_2(t) = 80\,t.$$</li>
  <li>Condizione di sorpasso $x_1(t) = x_2(t)$:
  $$30 + 60\,t = 80\,t \implies 20\,t = 30 \implies t = 1{,}5\,\text{h} = 1\,\text{h}\,30\,\text{min}.$$</li>
  <li>L'orario del sorpasso è $9{:}30 + 1\,\text{h}\,30\,\text{min} = 11{:}00$. La distanza da $A$ è $x_2(1{,}5) = 80 \times 1{,}5 = 120\,\text{km}$ (verifica: la prima auto ha viaggiato per $2\,\text{h}$ a $60\,\text{km/h}$, percorrendo $120\,\text{km}$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un corridore percorre $100\,\text{m}$ in $10\,\text{s}$, si ferma per $5\,\text{s}$ e poi torna indietro percorrendo $40\,\text{m}$ in $5\,\text{s}$. Calcola sull'intero intervallo di $20\,\text{s}$: (a) la distanza totale; (b) lo spostamento; (c) la velocità vettoriale media; (d) la velocità scalare media.</p>`,
      answer: String.raw`(a) $140\,\text{m}$; (b) $+60\,\text{m}$; (c) $+3{,}0\,\text{m/s}$; (d) $7{,}0\,\text{m/s}$.`,
      solution: String.raw`
<ol>
  <li><strong>Distanza totale:</strong> somma dei tratti percorsi indipendentemente dal verso:
  $$d = 100 + 0 + 40 = 140\,\text{m}.$$</li>
  <li><strong>Spostamento:</strong> scegliamo $+x$ nel verso iniziale. La posizione finale è $x_{\text{fin}} = 100 - 40 = +60\,\text{m}$, quindi $\Delta x = +60\,\text{m}$.</li>
  <li><strong>Velocità vettoriale media:</strong>
  $$v_m = \frac{\Delta x}{\Delta t} = \frac{+60\,\text{m}}{20\,\text{s}} = +3{,}0\,\text{m/s}.$$</li>
  <li><strong>Velocità scalare media:</strong>
  $$v_{\text{sc},m} = \frac{d}{\Delta t} = \frac{140\,\text{m}}{20\,\text{s}} = 7{,}0\,\text{m/s}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un ciclista pedala per $1$ ora a $20\,\text{km/h}$ e successivamente per $1$ ora a $30\,\text{km/h}$ nella stessa direzione. Un secondo ciclista percorre la stessa distanza totale di $50\,\text{km}$ facendo metà percorso ($25\,\text{km}$) a $20\,\text{km/h}$ e metà percorso ($25\,\text{km}$) a $30\,\text{km/h}$. Come si confrontano le loro velocità medie $v_1$ e $v_2$?</p>`,
      options: [
        { label: "A", text: String.raw`$v_1 = 25\,\text{km/h}$ e $v_2 = 25\,\text{km/h}$` },
        { label: "B", text: String.raw`$v_1 = 25\,\text{km/h}$ e $v_2 = 24\,\text{km/h}$` },
        { label: "C", text: String.raw`$v_1 = 24\,\text{km/h}$ e $v_2 = 25\,\text{km/h}$` },
        { label: "D", text: String.raw`$v_1 = 26\,\text{km/h}$ e $v_2 = 24\,\text{km/h}$` },
        { label: "E", text: String.raw`$v_1 = 25\,\text{km/h}$ e $v_2 = 26\,\text{km/h}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Calcoliamo separatamente le due velocità medie:</p>
<ul>
  <li><strong>Primo ciclista (tempi uguali):</strong> percorre $20 + 30 = 50\,\text{km}$ in $1 + 1 = 2\,\text{h}$:
  $$v_1 = \frac{50}{2} = 25\,\text{km/h} \quad (\text{media aritmetica}).$$</li>
  <li><strong>Secondo ciclista (spazi uguali):</strong> applichiamo la media armonica:
  $$v_2 = \frac{2 \cdot 20 \cdot 30}{20 + 30} = \frac{1200}{50} = 24\,\text{km/h}.$$</li>
</ul>
<p>Quindi $v_1 = 25\,\text{km/h}$ e $v_2 = 24\,\text{km/h}$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> errore classico di applicare la media aritmetica anche al caso di spazi uguali.</li>
    <li><strong>C:</strong> scambia tra loro i due casi (media armonica vs aritmetica).</li>
    <li><strong>D e E:</strong> forniscono un valore ($26\,\text{km/h}$) impossibile perché maggiore della media aritmetica.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un punto materiale si muove lungo l'asse $x$ partendo da $x_0 = 4\,\text{m}$. Da $t = 0$ a $t = 3\,\text{s}$ si muove con velocità costante $v_1 = +2\,\text{m/s}$; poi da $t = 3\,\text{s}$ a $t = 5\,\text{s}$ con velocità costante $v_2 = -4\,\text{m/s}$. Qual è la posizione finale all'istante $t = 5\,\text{s}$ e qual è la distanza totale percorsa?</p>`,
      options: [
        { label: "A", text: String.raw`$x_f = 2\,\text{m}$ e $d = 14\,\text{m}$` },
        { label: "B", text: String.raw`$x_f = -2\,\text{m}$ e $d = 14\,\text{m}$` },
        { label: "C", text: String.raw`$x_f = 2\,\text{m}$ e $d = 2\,\text{m}$` },
        { label: "D", text: String.raw`$x_f = 18\,\text{m}$ e $d = 14\,\text{m}$` },
        { label: "E", text: String.raw`$x_f = 2\,\text{m}$ e $d = 6\,\text{m}$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Calcoliamo i due spostamenti parziali (aree con segno nel grafico $v(t)$):</p>
<ul>
  <li>Primo tratto ($0 \le t \le 3\,\text{s}$): $\Delta x_1 = (+2)(3) = +6\,\text{m}$.</li>
  <li>Secondo tratto ($3 \le t \le 5\,\text{s}$): $\Delta x_2 = (-4)(2) = -8\,\text{m}$.</li>
</ul>
<p>La posizione finale è:</p>
$$x_f = x_0 + \Delta x_1 + \Delta x_2 = 4 + 6 - 8 = 2\,\text{m}.$$
<p>La distanza totale percorsa è la somma dei valori assoluti dei due spostamenti:</p>
$$d = |\Delta x_1| + |\Delta x_2| = 6 + 8 = 14\,\text{m}.$$
<p>Risposta corretta: <strong>A</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> dimentica la posizione iniziale $x_0 = 4\,\text{m}$ (calcola solo $\Delta x = 6 - 8 = -2\,\text{m}$).</li>
    <li><strong>C:</strong> confonde la distanza percorsa con il modulo dello spostamento netto $|\Delta x| = 2\,\text{m}$.</li>
    <li><strong>D:</strong> somma $4 + 6 + 8 = 18\,\text{m}$ ignorando il segno negativo della seconda velocità.</li>
    <li><strong>E:</strong> calcola solo la distanza del primo tratto.</li>
  </ul>
</div>
`
    }
  ]
};
