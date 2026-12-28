window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-02"] = {
  id: "m4-02",
  sections: {
    intro: String.raw`
<p>Nelle <strong>disequazioni trigonometriche</strong> l'obiettivo non è più individuare singoli punti sulla circonferenza goniometrica, ma identificare <strong>archi interi</strong> (intervalli di angoli) in cui la funzione supera, sta sotto o eguaglia una soglia assegnata. Nel TOLC-I sono tra gli argomenti più testati — sia da sole, sia nascoste dentro la ricerca del <em>dominio</em> di una funzione come $\sqrt{2\sin x - 1}$ o $\ln(\cos x)$.</p>
<p>La regola d'oro è una sola ma decisiva: <strong>leggi sempre gli archi soluzione in senso antiorario</strong>, partendo dall'estremo inferiore dell'arco fino a quello superiore, così che il primo numero scritto sia sempre minore del secondo! In questa lezione affrontiamo sistematicamente disequazioni elementari, con argomento composto, quadratiche/fattorizzabili, fratte (con studio dei segni e CE), lineari e sistemi.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Risolvere le disequazioni elementari in $\sin x$, $\cos x$ e $\tan x$ leggendo gli archi in senso antiorario sulla circonferenza goniometrica (e verificando col grafico).</li>
  <li>Gestire correttamente i casi banali o impossibili (es. $\sin x \gt 2$ impossibile, $\cos x \ge -1$ sempre vera).</li>
  <li>Risolvere disequazioni con argomento composto $\omega x + \varphi$ tramite sostituzione e divisione della periodicità.</li>
  <li>Risolvere disequazioni quadratiche, fattorizzabili e fratte tramite tabella dei segni su $[0, 2\pi)$ (rispettando le condizioni di esistenza).</li>
  <li>Risolvere disequazioni lineari (metodo dell'angolo aggiunto) e sistemi di disequazioni trigonometriche.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Grafici delle tre funzioni (<a href="#lesson/m2-01">2.1</a>–<a href="#lesson/m2-03">2.3</a>), funzioni inverse (<a href="#lesson/m2-04">2.4</a>), duplicazione (<a href="#lesson/m3-02">3.2</a>), equazioni trigonometriche (<a href="#lesson/m4-01">4.1</a>) e studio del segno / sistemi di disequazioni algebriche.</p>
`,
    theory: String.raw`
<h3>1. Disequazioni elementari: lettura in senso antiorario</h3>
<p>Per risolvere una disequazione elementare si risolve prima l'equazione associata (trovando i due punti di confine sulla circonferenza) e poi si colora l'arco giusto:</p>
<ul>
  <li><strong>$\sin x \gt m$ (o $\ge m$):</strong> tracci la retta orizzontale $y = m$ e prendi l'arco che sta <strong>al di sopra</strong> della retta. Percorrilo in senso antiorario: per $\sin x \gt \frac{1}{2}$, si parte da $\frac{\pi}{6}$ e si arriva a $\frac{5\pi}{6}$, cioè $\frac{\pi}{6} + 2k\pi \lt x \lt \frac{5\pi}{6} + 2k\pi$.</li>
  <li><strong>$\cos x \gt m$ (o $\ge m$):</strong> tracci la retta verticale $x = m$ e prendi l'arco che sta <strong>a destra</strong> della retta. <em>Attenzione all'attraversamento di $0$!</em> Per $\cos x \gt \frac{1}{2}$, l'arco destro va da $-\frac{\pi}{3}$ a $+\frac{\pi}{3}$ (scritto come un unico intervallo continuo $-\frac{\pi}{3} + 2k\pi \lt x \lt \frac{\pi}{3} + 2k\pi$, oppure in $[0, 2\pi)$ come $[0, \frac{\pi}{3}) \cup (\frac{5\pi}{3}, 2\pi)$). Non scrivere mai $\frac{5\pi}{3} \lt x \lt \frac{\pi}{3}$: è matematicamente privo di senso perché $\frac{5\pi}{3} \gt \frac{\pi}{3}$!</li>
  <li><strong>$\tan x \gt m$ (o $\ge m$):</strong> per comodità si risolve sul singolo ramo principale aperto $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ e poi si aggiunge $+k\pi$! Poiché su quel ramo $\tan x$ è strettamente crescente, da $\tan x \gt m$ segue $\arctan m + k\pi \lt x \lt \frac{\pi}{2} + k\pi$ (nota: l'estremo dell'asintoto $\frac{\pi}{2}+k\pi$ resta <strong>sempre strettamente escluso</strong>, anche se la disequazione ha $\ge$!).</li>
</ul>

<h3>2. Disequazioni con argomento composto $\omega x + \varphi$</h3>
<p>Si pone provvisoriamente $t = \omega x + \varphi$, si risolve la disequazione elementare in $t$ scrivendo esplicitamente la doppia disuguaglianza con il periodo ($2k\pi$ o $k\pi$), e solo alla fine si isola $x$. Se devi dividere per un coefficiente $\omega$ <strong>negativo</strong>, ricorda di invertire entrambi i versi della disuguaglianza!</p>

<h3>3. Disequazioni di 2° grado, fattorizzabili e fratte</h3>
<p>Si porta tutto a primo membro (forma $N(x)/D(x) \gtreqless 0$) e si fattorizza in fattori semplici. <strong>Non si moltiplica mai per un fattore contenente $x$</strong> il cui segno non è costante (come $\sin x$, $\cos x$ o $1 - 2\cos x$): si fa invece lo <strong>studio dei segni</strong> di ciascun fattore su un periodo comune $[0, 2\pi)$, tracciando una tabella dei segni lineare oppure cerchi concentrici per ogni fattore, escludendo sempre i punti che annullano il denominatore (pallino vuoto) o gli asintoti della tangente!</p>

<h3>4. Disequazioni lineari e sistemi</h3>
<p>Le disequazioni lineari $a\sin x + b\cos x + c \gt 0$ si trasformano subito con l'angolo aggiunto in $\sin(x+\varphi) \gt \frac{-c}{\sqrt{a^2+b^2}}$. Per i <strong>sistemi</strong> di disequazioni trigonometriche si risolve ciascuna disequazione separatamente su $[0, 2\pi)$ e poi si prende l'<strong>intersezione</strong> degli archi soluzione (i soli angoli che soddisfano tutte le disequazioni contemporaneamente), aggiungendo infine $+2k\pi$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Insieme delle soluzioni di una disequazione trigonometrica</div>
  <p>È il sottoinsieme $S \subseteq \mathbb{R}$ costituito da tutti gli angoli $x$ nel dominio di definizione delle espressioni presenti che rendono vera la disuguaglianza. Per le disequazioni periodiche si esprime come unione di intervalli traslati di $2k\pi$ (o $k\pi$ per la tangente e per prodotti simmetrici), con $k \in \mathbb{Z}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Estremi inclusi vs esclusi</div>
  <p>Nelle disequazioni con $\lt$ o $\gt$ gli estremi sono <strong>esclusi</strong> (pallino vuoto sulla circonferenza, parentesi tonda). Con $\le$ o $\ge$ sono <strong>inclusi</strong> (pallino pieno, parentesi quadra), <em>tranne</em> i punti esclusi dal dominio (es. denominatori nulli o asintoti $x = \frac{\pi}{2}+k\pi$ per $\tan x$).</p>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Disequazione ($-1 \lt m \lt 1$ per $\sin,\cos$; $\forall m\in\mathbb{R}$ per $\tan$)</th>
        <th>Soluzione generale ($k \in \mathbb{Z}$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$\sin x \gt m$ (con $\alpha = \arcsin m$)</td>
        <td>$\alpha + 2k\pi \lt x \lt (\pi - \alpha) + 2k\pi$</td>
      </tr>
      <tr>
        <td>$\sin x \lt m$ (con $\alpha = \arcsin m$)</td>
        <td>$(\pi - \alpha) + 2k\pi \lt x \lt (2\pi + \alpha) + 2k\pi$ (o $-(\pi+\alpha)+2k\pi \lt x \lt \alpha+2k\pi$)</td>
      </tr>
      <tr>
        <td>$\cos x \gt m$ (con $\alpha = \arccos m$)</td>
        <td>$-\alpha + 2k\pi \lt x \lt \alpha + 2k\pi$</td>
      </tr>
      <tr>
        <td>$\cos x \lt m$ (con $\alpha = \arccos m$)</td>
        <td>$\alpha + 2k\pi \lt x \lt (2\pi - \alpha) + 2k\pi$</td>
      </tr>
      <tr>
        <td>$\tan x \gt m$ (con $\alpha = \arctan m$)</td>
        <td>$\alpha + k\pi \lt x \lt \dfrac{\pi}{2} + k\pi$</td>
      </tr>
      <tr>
        <td>$\tan x \lt m$ (con $\alpha = \arctan m$)</td>
        <td>$-\dfrac{\pi}{2} + k\pi \lt x \lt \alpha + k\pi$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Casi limite immediati per $\sin x$ e $\cos x$ (evita calcoli inutili!)</div>
  <ul>
    <li>$\sin x \gt 1$, $\sin x \lt -1$, $\cos x \gt 1$, $\cos x \lt -1$: <strong>impossibili</strong> ($\varnothing$).</li>
    <li>$\sin x \le 1$, $\sin x \ge -1$, $\cos x \le 1$, $\cos x \ge -1$: <strong>sempre vere</strong> ($\forall x \in \mathbb{R}$).</li>
    <li>$\sin x \ge 1 \iff x = \frac{\pi}{2} + 2k\pi$ (solo singoli punti!); $\cos x \le -1 \iff x = \pi + 2k\pi$.</li>
    <li>$\sin x \lt 1 \iff x \neq \frac{\pi}{2} + 2k\pi$; $\cos x \gt -1 \iff x \neq \pi + 2k\pi$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Regola per $\tan x \gt m$ su tutto $\mathbb{R}$</div>
  <p>Consideriamo la funzione $y = \tan x$ sul ramo principale aperto $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ e sia $\alpha = \arctan m \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, l'unico punto del ramo in cui $\tan\alpha = m$.</p>
  <ol>
    <li>Poiché $\tan x$ è <strong>strettamente crescente</strong> su $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ (<a href="#lesson/m2-03">Lezione 2.3</a>), in tale intervallo vale $\tan x \gt \tan\alpha \iff x \gt \alpha$, dunque $\alpha \lt x \lt \frac{\pi}{2}$.</li>
    <li>Poiché $\tan x$ ha periodo minimo $\pi$, l'insieme completo delle soluzioni su $\mathbb{R}$ si ottiene replicando tale intervallo con traslazioni intere di $\pi$:
    $$\alpha + k\pi \lt x \lt \frac{\pi}{2} + k\pi \quad (k \in \mathbb{Z}).$$</li>
    <li>Anche se la disequazione è $\tan x \ge m$, solo $\alpha + k\pi$ viene incluso, mentre $\frac{\pi}{2} + k\pi$ resta escluso perché fuori dal dominio di $\tan x$. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché $\sin x \gt 0 \land \cos x \gt 0$ si legge come intersezione</div>
  <p>In una disequazione prodotto come $\sin x\cos x \gt 0$, i due fattori possono essere <em>entrambi positivi</em> (I quadrante) oppure <em>entrambi negativi</em> (III quadrante): unendo i due archi si ottiene $k\pi \lt x \lt \frac{\pi}{2} + k\pi$. (Verifica rapida: $\sin x\cos x = \frac{1}{2}\sin(2x) \gt 0 \iff 2k\pi \lt 2x \lt \pi + 2k\pi \iff k\pi \lt x \lt \frac{\pi}{2} + k\pi$!)</p>
  <p>In un <em>sistema</em> $\begin{cases}\sin x \gt 0 \\ \cos x \gt 0\end{cases}$, invece, entrambi devono essere positivi contemporaneamente: solo il I quadrante ($2k\pi \lt x \lt \frac{\pi}{2} + 2k\pi$). Non confondere mai lo studio dei segni con il sistema! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Disequazione con argomento composto</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$ la disequazione $2\sin(2x) + \sqrt{3} \ge 0$.</p>
    <ol class="step-list">
      <li>Isoliamo il seno: $\sin(2x) \ge -\dfrac{\sqrt{3}}{2}$.</li>
      <li>Poniamo $t = 2x$. Cerchiamo sulla circonferenza l'arco in cui $y \ge -\frac{\sqrt{3}}{2}$ (tutto tranne l'arco inferiore tra $\frac{4\pi}{3}$ e $\frac{5\pi}{3}$).</li>
      <li>Leggendolo in senso antiorario come unico intervallo continuo: partiamo da $-\dfrac{\pi}{3}$ (equiv. a $\frac{5\pi}{3}$) e arriviamo a $\dfrac{4\pi}{3}$!
      $$-\frac{\pi}{3} + 2k\pi \le 2x \le \frac{4\pi}{3} + 2k\pi \quad (k \in \mathbb{Z}).$$</li>
      <li>Dividiamo tutti e tre i membri per $2$:
      $$-\frac{\pi}{6} + k\pi \le x \le \frac{2\pi}{3} + k\pi \quad (k \in \mathbb{Z}).$$
      (Verifica con $x = 0$: $2\sin 0 + \sqrt{3} = \sqrt{3} \ge 0$ ✓; con $x = \frac{3\pi}{4}$: $2\sin\frac{3\pi}{2} + \sqrt{3} = -2 + 1{,}73 \lt 0$ ✓.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Disequazione fratta con studio dei segni su $[0, 2\pi)$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $[0, 2\pi)$ la disequazione $\dfrac{2\cos x - 1}{\sin x} \ge 0$.</p>
    <ol class="step-list">
      <li><strong>Condizione di esistenza:</strong> $\sin x \neq 0 \implies x \neq 0$ e $x \neq \pi$.</li>
      <li><strong>Segno del numeratore $N(x) = 2\cos x - 1 \ge 0$:</strong> $\cos x \ge \frac{1}{2}$, che in $[0, 2\pi)$ vale su $\left[0, \frac{\pi}{3}\right] \cup \left[\frac{5\pi}{3}, 2\pi\right)$. Gli zeri sono $\frac{\pi}{3}$ e $\frac{5\pi}{3}$ (inclusi!).</li>
      <li><strong>Segno del denominatore $D(x) = \sin x \gt 0$:</strong> in $[0, 2\pi)$ vale su $(0, \pi)$, negativo su $(\pi, 2\pi)$.</li>
      <li>Combiniamo i segni sui 4 intervalli individuati dai punti critici $0, \frac{\pi}{3}, \pi, \frac{5\pi}{3}$:
        <ul>
          <li>$\left(0, \frac{\pi}{3}\right]$: $N \ge 0, D \gt 0 \implies N/D \ge 0$ ✓</li>
          <li>$\left(\frac{\pi}{3}, \pi\right)$: $N \lt 0, D \gt 0 \implies N/D \lt 0$ ✗</li>
          <li>$\left(\pi, \frac{5\pi}{3}\right)$: $N \lt 0, D \lt 0 \implies N/D \gt 0$ ✓</li>
          <li>$\left[\frac{5\pi}{3}, 2\pi\right)$: $N \ge 0, D \lt 0 \implies N/D \le 0$ (solo $x = \frac{5\pi}{3}$ dà $0$ ✓)</li>
        </ul>
      </li>
      <li><strong>Soluzione finale in $[0, 2\pi)$:</strong> $\left(0,\; \dfrac{\pi}{3}\right] \cup \left(\pi,\; \dfrac{5\pi}{3}\right]$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Sistema e dominio di una funzione (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina l'insieme di esistenza in $[0, 2\pi)$ della funzione $f(x) = \sqrt{2\sin x - 1} + \ln(\cos x)$.</p>
    <ol class="step-list">
      <li>Imponiamo simultaneamente radicando $\ge 0$ e argomento del logaritmo $\gt 0$:
      $$\begin{cases} 2\sin x - 1 \ge 0 \\ \cos x \gt 0 \end{cases} \iff \begin{cases} \sin x \ge \dfrac{1}{2} \\ \cos x \gt 0 \end{cases}$$</li>
      <li>Prima disequazione in $[0, 2\pi)$: $\dfrac{\pi}{6} \le x \le \dfrac{5\pi}{6}$.</li>
      <li>Seconda disequazione in $[0, 2\pi)$: $\left[0, \dfrac{\pi}{2}\right) \cup \left(\dfrac{3\pi}{2}, 2\pi\right)$.</li>
      <li><strong>Intersezione:</strong> l'unico tratto comune alle due condizioni è $\dfrac{\pi}{6} \le x \lt \dfrac{\pi}{2}$ (cioè $\left[\frac{\pi}{6}, \frac{\pi}{2}\right)$: $\frac{\pi}{6}$ è incluso, $\frac{\pi}{2}$ è escluso perché annulla $\cos x$!).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 285" width="700" height="285" role="img" aria-label="Archi soluzione in senso antiorario per sin x > 1/2 e cos x <= -radice(2)/2">
    <!-- Left Circle: sin x > 1/2 -->
    <text x="180" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">sin x &gt; 1/2 (arco superiore aperto)</text>
    <line x1="65" y1="155" x2="295" y2="155" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="180" y1="265" x2="180" y2="45" stroke="#8b949e" stroke-width="1.3"></line>
    <!-- Excluded arc (bottom) -->
    <circle cx="180" cy="155" r="90" fill="none" stroke="#444c56" stroke-width="2"></circle>
    <!-- Solution arc from pi/6 (257.9,110) CCW to 5pi/6 (102.1,110) -->
    <path d="M 257.9 110 A 90 90 0 0 0 102.1 110" fill="none" stroke="#3fb950" stroke-width="5"></path>
    <!-- Region fill above y=1/2 inside circle -->
    <path d="M 257.9 110 A 90 90 0 0 0 102.1 110 Z" fill="rgba(63, 185, 80, 0.14)" stroke="none"></path>
    <!-- Threshold line y = 1/2 -->
    <line x1="65" y1="110" x2="295" y2="110" stroke="#e3b341" stroke-width="1.8" stroke-dasharray="5,4"></line>
    <!-- Open circles (excluded endpoints) -->
    <circle cx="257.9" cy="110" r="5" fill="#12171f" stroke="#3fb950" stroke-width="2.5"></circle>
    <circle cx="102.1" cy="110" r="5" fill="#12171f" stroke="#3fb950" stroke-width="2.5"></circle>
    <text x="266" y="102" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">π/6 (escl.)</text>
    <text x="94" y="102" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="end">5π/6 (escl.)</text>
    <text x="180" y="274" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950" text-anchor="middle">π/6 + 2kπ &lt; x &lt; 5π/6 + 2kπ</text>

    <!-- Separator -->
    <line x1="350" y1="25" x2="350" y2="275" stroke="#30363d" stroke-width="1"></line>

    <!-- Right Circle: cos x <= -sqrt(2)/2 -->
    <text x="520" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">cos x ≤ −√2/2 (arco sinistro chiuso)</text>
    <line x1="405" y1="155" x2="635" y2="155" stroke="#8b949e" stroke-width="1.3"></line>
    <line x1="520" y1="265" x2="520" y2="45" stroke="#8b949e" stroke-width="1.3"></line>
    <circle cx="520" cy="155" r="90" fill="none" stroke="#444c56" stroke-width="2"></circle>
    <!-- Solution arc from 3pi/4 (456.4,91.4) CCW to 5pi/4 (456.4,218.6) -->
    <path d="M 456.4 91.4 A 90 90 0 0 0 456.4 218.6" fill="none" stroke="#3fb950" stroke-width="5"></path>
    <path d="M 456.4 91.4 A 90 90 0 0 0 456.4 218.6 Z" fill="rgba(63, 185, 80, 0.14)" stroke="none"></path>
    <!-- Threshold line x = -sqrt(2)/2 -->
    <line x1="456.4" y1="45" x2="456.4" y2="265" stroke="#e3b341" stroke-width="1.8" stroke-dasharray="5,4"></line>
    <!-- Filled circles (included endpoints) -->
    <circle cx="456.4" cy="91.4" r="5" fill="#3fb950"></circle>
    <circle cx="456.4" cy="218.6" r="5" fill="#3fb950"></circle>
    <text x="448" y="84" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="end">3π/4 (incl.)</text>
    <text x="448" y="232" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="end">5π/4 (incl.)</text>
    <text x="520" y="274" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950" text-anchor="middle">3π/4 + 2kπ ≤ x ≤ 5π/4 + 2kπ</text>
  </svg>
  <div class="visual-caption">Figura 1 — Pallino vuoto = estremo escluso ($\lt$ o $\gt$); pallino pieno = estremo incluso ($\le$ o $\ge$). Leggi sempre gli archi verdi in senso antiorario.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Scrivere un intervallo assurdo con estremo sinistro maggiore del destro</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $\cos x \gt \frac{1}{2}$ scrivere $\dfrac{5\pi}{3} \lt x \lt \dfrac{\pi}{3}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nessun numero reale può essere contemporaneamente maggiore di $300^\circ$ e minore di $60^\circ$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa un angolo negativo per l'estremo inferiore ($-\frac{\pi}{3} + 2k\pi \lt x \lt \frac{\pi}{3} + 2k\pi$) oppure spezza in $[0, \frac{\pi}{3}) \cup (\frac{5\pi}{3}, 2\pi)$ dentro $[0, 2\pi)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Moltiplicare una disequazione per $\sin x$ o $\cos x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $\dfrac{\sin x}{\cos x} \gt 0$ moltiplicare per $\cos x$ e concludere $\sin x \gt 0$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\cos x$ cambia segno tra II/III e I/IV quadrante! Quando è negativo inverte il verso della disuguaglianza.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> non eliminare mai il denominatore: usa la <strong>tabella dei segni</strong> (qui $\tan x \gt 0$, cioè I e III quadrante!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Includere gli asintoti della tangente in $\tan x \ge m$ o $\tan x \le m$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> risolvere $\tan x \ge 1$ scrivendo $\dfrac{\pi}{4} + k\pi \le x \le \dfrac{\pi}{2} + k\pi$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in $x = \frac{\pi}{2} + k\pi$ la tangente <em>non esiste</em>, quindi quel punto non può mai appartenere all'insieme soluzione!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre la disuguaglianza <strong>stretta</strong> accanto all'asintoto: $\dfrac{\pi}{4} + k\pi \le x \lt \dfrac{\pi}{2} + k\pi$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Non invertire i segni quando si divide per $\omega \lt 0$ o non dividere il periodo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> risolvere $\cos(-2x) \gt 0$ dividendo per $-2$ senza invertire i versi di disuguaglianza.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la divisione per un numero negativo capovolge l'ordine reale.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sfrutta prima la parità/disparità ($\cos(-2x) = \cos(2x)$, $\sin(-2x) = -\sin(2x)$) per avere sempre $\omega \gt 0$, evitando errori di inversione!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$\sin x \gt m$: arco <em>sopra</em> la retta $y = m$; $\cos x \gt m$: arco a <em>destra</em> della retta $x = m$; $\tan x \gt m$: su $(-\frac{\pi}{2}, \frac{\pi}{2})$ dà $(\arctan m, \frac{\pi}{2})$ poi $+k\pi$.</li>
    <li>Leggi sempre gli archi in <strong>senso antiorario</strong> affinché l'estremo sinistro sia minore del destro (usa angoli negativi se l'arco attraversa $0$).</li>
    <li>Nelle disequazioni con $\le, \ge$ escludi sempre gli zeri dei denominatori e gli asintoti $x = \frac{\pi}{2} + k\pi$ della tangente.</li>
    <li>Nelle disequazioni fratte o fattorizzabili usa la <strong>tabella dei segni</strong> su $[0, 2\pi)$ (non eliminare mai un denominatore che cambia segno!).</li>
    <li>Nei <strong>sistemi</strong> prendi l'<strong>intersezione</strong> degli archi soluzione; nelle disequazioni lineari usa l'angolo aggiunto.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $[0, 2\pi)$ le seguenti disequazioni elementari:</p><ol><li>$\sin x \le \dfrac{\sqrt{2}}{2}$</li><li>$\cos x \gt -\dfrac{1}{2}$</li><li>$\tan x \ge 1$</li></ol>`,
      answer: String.raw`1) $[0, \frac{\pi}{4}] \cup [\frac{3\pi}{4}, 2\pi)$; 2) $[0, \frac{2\pi}{3}) \cup (\frac{4\pi}{3}, 2\pi)$; 3) $[\frac{\pi}{4}, \frac{\pi}{2}) \cup [\frac{5\pi}{4}, \frac{3\pi}{2})$.`,
      solution: String.raw`
<ol>
  <li>$\sin x = \frac{\sqrt{2}}{2}$ in $\frac{\pi}{4}$ e $\frac{3\pi}{4}$. L'arco sotto o sulla retta $y = \frac{\sqrt{2}}{2}$ in $[0, 2\pi)$ è $\left[0, \frac{\pi}{4}\right] \cup \left[\frac{3\pi}{4}, 2\pi\right)$.</li>
  <li>$\cos x = -\frac{1}{2}$ in $\frac{2\pi}{3}$ e $\frac{4\pi}{3}$. L'arco strettamente a destra di $x = -\frac{1}{2}$ in $[0, 2\pi)$ è $\left[0, \frac{2\pi}{3}\right) \cup \left(\frac{4\pi}{3}, 2\pi\right)$.</li>
  <li>Su ciascun ramo $\left(-\frac{\pi}{2}+k\pi, \frac{\pi}{2}+k\pi\right)$, $\tan x \ge 1$ dà $\left[\frac{\pi}{4}+k\pi, \frac{\pi}{2}+k\pi\right)$. In $[0, 2\pi)$ (per $k = 0, 1$): $\left[\frac{\pi}{4}, \frac{\pi}{2}\right) \cup \left[\frac{5\pi}{4}, \frac{3\pi}{2}\right)$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ le seguenti disequazioni con argomento composto:</p><ol><li>$\cos\!\left(x - \dfrac{\pi}{6}\right) \lt \dfrac{\sqrt{3}}{2}$</li><li>$\tan(2x) \lt 0$</li></ol>`,
      answer: String.raw`1) $\frac{\pi}{3}+2k\pi \lt x \lt 2\pi+2k\pi$; 2) $-\frac{\pi}{4}+\frac{k\pi}{2} \lt x \lt \frac{k\pi}{2}$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $t = x - \frac{\pi}{6}$: $\cos t \lt \frac{\sqrt{3}}{2} \iff \frac{\pi}{6} + 2k\pi \lt t \lt \frac{11\pi}{6} + 2k\pi$. Aggiungendo $\frac{\pi}{6}$:
  $$\frac{\pi}{3} + 2k\pi \lt x \lt 2\pi + 2k\pi \quad (k \in \mathbb{Z}).$$</li>
  <li>Poniamo $t = 2x$: $\tan t \lt 0 \iff -\frac{\pi}{2} + k\pi \lt t \lt k\pi$. Dividendo per $2$:
  $$-\frac{\pi}{4} + \frac{k\pi}{2} \lt x \lt \frac{k\pi}{2} \quad (k \in \mathbb{Z}).$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $[0, 2\pi)$ la disequazione di secondo grado $2\sin^2 x - 3\sin x + 1 \le 0$.</p>`,
      answer: String.raw`$\left[\dfrac{\pi}{6},\; \dfrac{5\pi}{6}\right]$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $t = \sin x$: $2t^2 - 3t + 1 \le 0$. Le radici di $2t^2 - 3t + 1 = 0$ sono $t = \dfrac{3 \pm \sqrt{9 - 8}}{4} = \dfrac{3 \pm 1}{4}$, ossia $t_1 = \dfrac{1}{2}$ e $t_2 = 1$.</li>
  <li>Essendo il coefficiente di $t^2$ positivo e il verso $\le 0$, prendiamo i valori interni: $\dfrac{1}{2} \le \sin x \le 1$.</li>
  <li>La disuguaglianza $\sin x \le 1$ è sempre vera; resta dunque $\sin x \ge \dfrac{1}{2}$, che in $[0, 2\pi)$ dà:
  $$\frac{\pi}{6} \le x \le \frac{5\pi}{6}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $[0, 2\pi)$ la disequazione fratta $\dfrac{\sin(2x)}{\cos x} \lt 0$ (attenzione alle CE e alla duplicazione!).</p>`,
      answer: String.raw`$(\pi,\; \frac{3\pi}{2}) \cup (\frac{3\pi}{2},\; 2\pi)$ (ovvero $(\pi, 2\pi)\setminus\{\frac{3\pi}{2}\}$).`,
      solution: String.raw`
<ol>
  <li><strong>Condizione di esistenza:</strong> $\cos x \neq 0 \implies x \neq \dfrac{\pi}{2}$ e $x \neq \dfrac{3\pi}{2}$.</li>
  <li>Applichiamo la duplicazione del seno a numeratore:
  $$\frac{2\sin x\cos x}{\cos x} \lt 0.$$</li>
  <li>Poiché per le CE $\cos x \neq 0$, possiamo semplificare $\cos x$ <strong>mantenendo però le CE $\cos x \neq 0$!</strong> Resta:
  $$2\sin x \lt 0 \iff \sin x \lt 0.$$</li>
  <li>In $[0, 2\pi)$, $\sin x \lt 0$ vale su $(\pi, 2\pi)$. Togliendo il punto escluso dalla CE ($x = \frac{3\pi}{2}$), la soluzione esatta è:
  $$\left(\pi,\; \frac{3\pi}{2}\right) \cup \left(\frac{3\pi}{2},\; 2\pi\right).$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'insieme delle soluzioni della disequazione $\sin x \gt \cos x$ nell'intervallo $[0, 2\pi)$?</p>`,
      options: [
        { label: "A", text: String.raw`$\left(\dfrac{\pi}{4},\; \dfrac{5\pi}{4}\right)$` },
        { label: "B", text: String.raw`$\left(\dfrac{\pi}{4},\; \dfrac{\pi}{2}\right) \cup \left(\dfrac{5\pi}{4},\; \dfrac{3\pi}{2}\right)$` },
        { label: "C", text: String.raw`$\left[0,\; \dfrac{\pi}{4}\right) \cup \left(\dfrac{5\pi}{4},\; 2\pi\right)$` },
        { label: "D", text: String.raw`$\left(\dfrac{\pi}{4},\; \dfrac{\pi}{2}\right)$` },
        { label: "E", text: String.raw`$\left(\dfrac{\pi}{4},\; \pi\right)$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Sulla circonferenza goniometrica, $\sin x \gt \cos x$ corrisponde a $y \gt x$: la semicirconferenza che giace <strong>strettamente sopra</strong> la bisettrice $y = x$. Percorrendola in senso antiorario in $[0, 2\pi)$, essa va da $x = \dfrac{\pi}{4}$ a $x = \dfrac{5\pi}{4}$ (estremi esclusi).<br>
(Con l'angolo aggiunto: $\sin x - \cos x = \sqrt{2}\sin(x - \frac{\pi}{4}) \gt 0 \iff 0 \lt x - \frac{\pi}{4} \lt \pi \iff \frac{\pi}{4} \lt x \lt \frac{5\pi}{4}$!)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> è l'errore di chi divide per $\cos x$ senza considerare che per $\cos x \lt 0$ il verso si inverte ($\tan x \gt 1$ non equivale a $\sin x \gt \cos x$!).</li>
    <li><strong>C:</strong> è la soluzione della disequazione <em>opposta</em> ($\cos x \gt \sin x$).</li>
    <li><strong>D:</strong> si limita erroneamente al solo I quadrante, dimenticando II e III.</li>
    <li><strong>E:</strong> dimentica il tratto nel III quadrante $(\pi, \frac{5\pi}{4})$, dove per esempio in $\frac{7\pi}{6}$ si ha $-\frac{1}{2} \gt -\frac{\sqrt{3}}{2}$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il dominio naturale della funzione $f(x) = \sqrt{2\cos^2 x - 1}$ ristretto all'intervallo $[0, \pi]$?</p>`,
      options: [
        { label: "A", text: String.raw`$\left[0,\; \dfrac{\pi}{4}\right]$` },
        { label: "B", text: String.raw`$\left[0,\; \dfrac{\pi}{4}\right] \cup \left[\dfrac{3\pi}{4},\; \pi\right]$` },
        { label: "C", text: String.raw`$\left[\dfrac{\pi}{4},\; \dfrac{3\pi}{4}\right]$` },
        { label: "D", text: String.raw`$\left[0,\; \dfrac{\pi}{2}\right]$` },
        { label: "E", text: String.raw`$\left[0,\; \pi\right]$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Il radicando deve essere non negativo: $2\cos^2 x - 1 \ge 0$. Riconosciamo subito la formula di duplicazione $2\cos^2 x - 1 = \cos(2x)$!</p>
$$\cos(2x) \ge 0.$$
<p>Mentre $x$ percorre $[0, \pi]$, l'angolo $t = 2x$ percorre $[0, 2\pi]$. In $[0, 2\pi]$, $\cos t \ge 0$ vale su:</p>
$$0 \le 2x \le \frac{\pi}{2} \quad \lor \quad \frac{3\pi}{2} \le 2x \le 2\pi.$$
<p>Dividendo per $2$ otteniamo: $\left[0,\; \dfrac{\pi}{4}\right] \cup \left[\dfrac{3\pi}{4},\; \pi\right]$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> dimentica le soluzioni negative di $\cos x \le -\frac{\sqrt{2}}{2}$ (nel II quadrante, dove $(\cos x)^2 \ge \frac{1}{2}$!).</li>
    <li><strong>C:</strong> è la regione in cui $2\cos^2 x - 1 \le 0$ (il radicando è negativo!).</li>
    <li><strong>D:</strong> confonde $2\cos^2 x - 1 \ge 0$ con $\cos x \ge 0$.</li>
  </ul>
</div>
`
    }
  ]
};
