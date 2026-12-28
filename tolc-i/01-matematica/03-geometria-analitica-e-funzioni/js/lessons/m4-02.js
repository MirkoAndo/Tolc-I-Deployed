window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-02"] = {
  id: "m4-02",
  sections: {
    intro: String.raw`
<p>Con la <strong>funzione esponenziale</strong> $y = a^x$ entriamo nel cuore delle funzioni <em>trascendenti</em>: a differenza delle potenze $x^\alpha$, qui la variabile $x$ si trova all'<strong>esponente</strong> mentre la base $a$ è costante. Questa piccola inversione cambia drasticamente il ritmo di crescita: una funzione esponenziale con $a \gt 1$ finisce sempre per superare qualsiasi polinomio, per quanto grande ne sia il grado!</p>
<p>Le funzioni esponenziali descrivono fenomeni reali come la crescita di popolazioni, l'interesse composto, la carica di un condensatore e il decadimento radioattivo. Nel TOLC-I sono protagoniste sia nella lettura e trasformazione dei grafici sia come base indispensabile per comprendere logaritmi (Lezione 4.3) ed equazioni/disequazioni esponenziali (Modulo 5).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire $f(x) = a^x$ comprendendo esattamente perché la base debba soddisfare <strong>$a \gt 0$ e $a \neq 1$</strong>.</li>
  <li>Conoscere dominio $\mathbb{R}$, immagine $(0, +\infty)$, punto fisso $(0, 1)$ e asintoto orizzontale $y = 0$.</li>
  <li>Distinguere il comportamento strettamente crescente ($a \gt 1$) da quello strettamente decrescente ($0 \lt a \lt 1$) e la simmetria tra $a^x$ e $(1/a)^x = a^{-x}$.</li>
  <li>Confrontare curve esponenziali con basi diverse ($2^x, e^x, 3^x$) sia per $x \gt 0$ sia per $x \lt 0$.</li>
  <li>Applicare le trasformazioni grafiche a funzioni esponenziali e interpretare modelli semplici di crescita/decadimento.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 3.1 (dominio e immagine), 3.2 (iniettività e monotonia), 3.3 (grafici elementari), 3.4 (trasformazioni dei grafici) e 4.1 (funzioni potenza e confronto tra esponenti).</p>
`,
    theory: String.raw`
<h3>1. Definizione e vincoli sulla base ($a \gt 0$, $a \neq 1$)</h3>
<p>La <strong>funzione esponenziale</strong> di base $a$ è definita da $f(x) = a^x$. Perché si richiedono i due vincoli <strong>$a \gt 0$</strong> e <strong>$a \neq 1$</strong>?</p>
<ul>
  <li>Se $a \lt 0$: per esponenti come $x = \frac{1}{2}$ l'espressione $(-2)^{1/2} = \sqrt{-2}$ non esiste in $\mathbb{R}$; non si ottiene una funzione reale definita su tutto $\mathbb{R}$.</li>
  <li>Se $a = 0$: $0^x$ non esiste per $x \lt 0$ (divisione per zero) ed è indefinito in $x = 0$.</li>
  <li>Se $a = 1$: $1^x = 1$ è una banale funzione <em>costante</em>, priva di iniettività e quindi <strong>non invertibile</strong> (non esiste $\log_1 x$!).</li>
</ul>
<p>Tra tutte le basi ammissibili ha un ruolo speciale il <strong>numero di Nepero</strong> $e \approx 2{,}71828\dots$ (numero irrazionale compreso tra $2$ e $3$), che definisce la <em>funzione esponenziale naturale</em> $f(x) = e^x$.</p>

<h3>2. Proprietà universali (valide per ogni $a \gt 0, a \neq 1$)</h3>
<ul>
  <li><strong>Dominio:</strong> tutto $\mathbb{R}$ (l'esponente può essere positivo, nullo, negativo, frazionario o irrazionale).</li>
  <li><strong>Immagine e segno:</strong> <strong>$(0, +\infty)$</strong> — cioè <strong>$a^x \gt 0$ per ogni $x \in \mathbb{R}$</strong>! Non si annulla mai e non diventa mai negativa.</li>
  <li><strong>Intersezione con gli assi:</strong> taglia sempre l'asse $y$ in <strong>$(0, 1)$</strong> (poiché $a^0 = 1$); <strong>non interseca mai l'asse $x$</strong>.</li>
  <li><strong>Asintoto orizzontale:</strong> la retta <strong>$y = 0$</strong> (l'asse $x$).</li>
  <li><strong>Iniettività:</strong> è sempre strettamente monotona, quindi <strong>iniettiva</strong> ($a^{x_1} = a^{x_2} \iff x_1 = x_2$). È biiettiva solo come funzione $\mathbb{R} \to (0, +\infty)$!</li>
  <li><strong>Concavità:</strong> sempre rivolta verso l'<strong>alto</strong> (convessa).</li>
</ul>

<h3>3. I due casi: crescita ($a \gt 1$) e decrescenza ($0 \lt a \lt 1$)</h3>
<ul>
  <li><strong>Se $a \gt 1$</strong> (es. $2^x, e^x, 10^x$): funzione <strong>strettamente crescente</strong>. Quando $x \to +\infty$, $a^x \to +\infty$ (crescita rapidissima); quando $x \to -\infty$, $a^x \to 0^+$ (l'asintoto $y = 0$ è raggiunto «a sinistra»).</li>
  <li><strong>Se $0 \lt a \lt 1$</strong> (es. $\left(\frac{1}{2}\right)^x = 2^{-x}$): funzione <strong>strettamente decrescente</strong>. Quando $x \to -\infty$, $a^x \to +\infty$; quando $x \to +\infty$, $a^x \to 0^+$ (l'asintoto $y = 0$ è raggiunto «a destra»).</li>
</ul>
<p>Inoltre, poiché $\left(\dfrac{1}{a}\right)^x = a^{-x}$, il grafico di $y = \left(\dfrac{1}{a}\right)^x$ è esattamente il <strong>simmetrico di $y = a^x$ rispetto all'asse $y$</strong>!</p>

<h3>4. Confronto tra basi diverse</h3>
<p>Siano $1 \lt a \lt b$ (ad es. $a = 2$ e $b = e$ oppure $3$). Le due curve si incontrano in $(0, 1)$, ma:</p>
<ul>
  <li>per <strong>$x \gt 0$</strong>: la base più grande sta <strong>sopra</strong> ($a^x \lt b^x$, es. $2^x \lt e^x \lt 3^x$);</li>
  <li>per <strong>$x \lt 0$</strong>: l'ordine si <strong>inverte</strong> ($a^x \gt b^x$, es. $2^{-1} = \frac{1}{2} \gt \frac{1}{3} = 3^{-1}$)!</li>
</ul>

<h3>5. Modelli esponenziali di crescita e decadimento</h3>
<p>Nei problemi applicativi del TOLC-I (batteri, radioattività, interesse composto, deprezzamento) si incontra la legge:</p>
$$N(t) = N_0 \cdot a^t \qquad \text{oppure} \qquad N(t) = N_0 \cdot (1 + r)^t$$
<p>dove $N_0 = N(0)$ è il valore iniziale e $r$ è il tasso percentuale per unità di tempo ($r \gt 0$ crescita, $-1 \lt r \lt 0$ decadimento). Nel decadimento con <em>tempo di dimezzamento</em> $T$, la quantità residua è $N(t) = N_0 \cdot \left(\dfrac{1}{2}\right)^{t/T}$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Funzione esponenziale</div>
  <p>Dato un numero reale positivo $a \gt 0$ con $a \neq 1$, si definisce <strong>funzione esponenziale di base $a$</strong> la funzione $f: \mathbb{R} \to (0, +\infty)$ data da $f(x) = a^x$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Numero di Nepero $e$</div>
  <p>Il numero irrazionale trascendente $e = \lim_{n \to +\infty}\left(1 + \frac{1}{n}\right)^n \approx 2{,}71828\dots$ è la base della <strong>funzione esponenziale naturale</strong> $f(x) = e^x$ (spesso scritta $\exp(x)$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Proprietà algebriche fondamentali (per $a, b \gt 0$ e $x, y \in \mathbb{R}$)</div>
  $$a^x \cdot a^y = a^{x+y}, \qquad \frac{a^x}{a^y} = a^{x-y}, \qquad (a^x)^y = a^{xy}$$
  $$(a \cdot b)^x = a^x \cdot b^x, \qquad \left(\frac{a}{b}\right)^x = \frac{a^x}{b^x}, \qquad a^0 = 1, \qquad a^{-x} = \frac{1}{a^x}$$
  <p><strong>Attenzione:</strong> $a^{x+y} \neq a^x + a^y$ e $a^{x \cdot y} \neq a^x \cdot a^y$!</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Proprietà</th>
        <th>Base $a \gt 1$ (es. $2^x, e^x$)</th>
        <th>Base $0 \lt a \lt 1$ (es. $(1/2)^x, e^{-x}$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Dominio / Immagine</td>
        <td>$\mathbb{R}$ / $(0, +\infty)$</td>
        <td>$\mathbb{R}$ / $(0, +\infty)$</td>
      </tr>
      <tr>
        <td>Monotonia</td>
        <td>Strettamente <strong>crescente</strong></td>
        <td>Strettamente <strong>decrescente</strong></td>
      </tr>
      <tr>
        <td>Verso nelle disuguaglianze</td>
        <td>$a^{x_1} \lt a^{x_2} \iff x_1 \lt x_2$ (conserva)</td>
        <td>$a^{x_1} \lt a^{x_2} \iff x_1 \gt x_2$ (<strong>inverte</strong>)</td>
      </tr>
      <tr>
        <td>Andamento per $x \to +\infty$</td>
        <td>$a^x \to +\infty$</td>
        <td>$a^x \to 0^+$ (asintoto destro $y = 0$)</td>
      </tr>
      <tr>
        <td>Andamento per $x \to -\infty$</td>
        <td>$a^x \to 0^+$ (asintoto sinistro $y = 0$)</td>
        <td>$a^x \to +\infty$</td>
      </tr>
      <tr>
        <td>Punti notevoli</td>
        <td>$(-1, 1/a),\; (0, 1),\; (1, a)$</td>
        <td>$(-1, 1/a),\; (0, 1),\; (1, a)$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Effetto della traslazione verticale su asintoto e immagine</div>
  <p>Per $f(x) = k \cdot a^{x - h} + c$ (con $a \gt 0, a \neq 1, k \neq 0$):</p>
  <ul>
    <li>L'asintoto orizzontale diventa sempre <strong>$y = c$</strong>!</li>
    <li>Se $k \gt 0$: $\operatorname{Im}(f) = (c, +\infty)$ (sta <em>sopra</em> l'asintoto).</li>
    <li>Se $k \lt 0$: $\operatorname{Im}(f) = (-\infty, c)$ (sta <em>sotto</em> l'asintoto).</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione 1 — Perché $a^x \gt 0$ per ogni $x \in \mathbb{R}$</div>
  <p>Per un numero positivo $a \gt 0$:</p>
  <ul>
    <li>se $x = n \in \mathbb{N}^*$, $a^n = a \cdot a \cdots a$ è prodotto di fattori positivi, quindi $\gt 0$;</li>
    <li>se $x = 0$, $a^0 = 1 \gt 0$;</li>
    <li>se $x = -n \lt 0$, $a^{-n} = \dfrac{1}{a^n}$ è il reciproco di un numero positivo, quindi $\gt 0$;</li>
    <li>se $x = \dfrac{p}{q}$ razionale, $a^{p/q} = \sqrt[q]{a^p} \gt 0$ (radice aritmetica di un numero positivo).</li>
  </ul>
  <p>Passando all'estensione reale per continuità, la positività resta stretta (non si può mai raggiungere $0$ perché se $a^{x_0} = 0$ allora $a^{x_0} \cdot a^{-x_0} = 0$, contro $a^0 = 1$!). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Motivazione 2 — Perché $a^x$ è crescente per $a \gt 1$ e decrescente per $0 \lt a \lt 1$</div>
  <p>Siano $x_1 \lt x_2$, quindi $d = x_2 - x_1 \gt 0$. Confrontiamo $a^{x_2}$ con $a^{x_1}$ mediante il loro rapporto:</p>
  $$\frac{a^{x_2}}{a^{x_1}} = a^{x_2 - x_1} = a^d$$
  <p>Poiché $d \gt 0$:</p>
  <ul>
    <li>se $a \gt 1$, allora $a^d \gt 1 \implies a^{x_2} \gt a^{x_1}$ (strettamente <strong>crescente</strong>);</li>
    <li>se $0 \lt a \lt 1$, allora $a^d \lt 1 \implies a^{x_2} \lt a^{x_1}$ (strettamente <strong>decrescente</strong>). $\square$</li>
  </ul>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Dominio, immagine, asintoto e intersezioni di $y = 3 - 2^{x + 1}$</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Della funzione $f(x) = 3 - 2^{x + 1}$ determina dominio, immagine, asintoto orizzontale, monotonia e intersezioni con gli assi cartesiani.</p>
    <ol class="step-list">
      <li><strong>Dominio:</strong> nessuna restrizione sull'esponente $\implies D_f = \mathbb{R}$.</li>
      <li><strong>Immagine e asintoto:</strong> poiché $2^{x + 1} \gt 0$, cambiando segno si ha $-2^{x + 1} \lt 0$, quindi $3 - 2^{x + 1} \lt 3$. Dunque <strong>$\operatorname{Im}(f) = (-\infty, 3)$</strong> e l'asintoto orizzontale è <strong>$y = 3$</strong> (a sinistra, per $x \to -\infty$).</li>
      <li><strong>Monotonia:</strong> $2^{x+1}$ è crescente; il segno $-$ davanti la ribalta rispetto all'asse $x$, rendendo $f$ strettamente <strong>decrescente</strong> su $\mathbb{R}$.</li>
      <li><strong>Intersezioni con gli assi:</strong>
        <ul>
          <li>asse $y$ ($x = 0$): $f(0) = 3 - 2^1 = 1 \implies (0, 1)$;</li>
          <li>asse $x$ ($y = 0$): $3 - 2^{x+1} = 0 \implies 2^{x+1} = 3 \implies x + 1 = \log_2 3 \implies x = \log_2 3 - 1$.</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Confronto di espressioni esponenziali con basi diverse</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Stabilisci quale tra $a = 8^{10}$ e $b = 4^{16}$ è maggiore, e disponi in ordine crescente $c = 2^{-5}$, $d = e^{-5}$ e $f = \left(\frac{1}{3}\right)^5$.</p>
    <ol class="step-list">
      <li><strong>Confronto $8^{10}$ vs $4^{16}$:</strong> riduciamo entrambe alla base comune $2$:
      $$a = (2^3)^{10} = 2^{30}, \qquad b = (2^2)^{16} = 2^{32}.$$
      Poiché la base $2 \gt 1$ (funzione crescente) e $30 \lt 32$, si conclude subito che <strong>$a \lt b$</strong> ($8^{10} \lt 4^{16}$).</li>
      <li><strong>Ordine crescente di $c, d, f$:</strong> osserviamo che $c = \left(\frac{1}{2}\right)^5$, $d = \left(\frac{1}{e}\right)^5$ e $f = \left(\frac{1}{3}\right)^5$ hanno lo <em>stesso esponente positivo</em> $5$!</li>
      <li>Poiché $2 \lt e \approx 2{,}718 \lt 3$, passando ai reciproci si inverte l'ordine:
      $$\frac{1}{3} \lt \frac{1}{e} \lt \frac{1}{2} \implies \left(\frac{1}{3}\right)^5 \lt \left(\frac{1}{e}\right)^5 \lt \left(\frac{1}{2}\right)^5, \quad \text{cioè } f \lt d \lt c.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Modello di decadimento esponenziale (dimezzamento)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una sostanza radioattiva ha un tempo di dimezzamento di $4$ ore. Se all'istante $t = 0$ sono presenti $80\text{ g}$, quanta sostanza rimane dopo $12$ ore? E dopo quante ore ne rimarranno $5\text{ g}$?</p>
    <ol class="step-list">
      <li>La legge è $M(t) = 80 \cdot \left(\dfrac{1}{2}\right)^{t/4}$.</li>
      <li><strong>Dopo $t = 12$ ore:</strong> sono trascorsi $\dfrac{12}{4} = 3$ tempi di dimezzamento, quindi:
      $$M(12) = 80 \cdot \left(\frac{1}{2}\right)^3 = \frac{80}{8} = 10\text{ g}.$$</li>
      <li><strong>Quando rimangono $5\text{ g}$:</strong> imponiamo $80 \cdot \left(\frac{1}{2}\right)^{t/4} = 5$:
      $$\left(\frac{1}{2}\right)^{t/4} = \frac{5}{80} = \frac{1}{16} = \left(\frac{1}{2}\right)^4 \implies \frac{t}{4} = 4 \implies t = 16\text{ ore}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 280" width="640" height="280" role="img" aria-label="Grafici delle funzioni esponenziali 2^x, e^x e (1/2)^x passanti per il punto comune (0,1) con asintoto y = 0">
    <!-- Griglia (O in 320, 232; scala x:1u=68px, y:1u=38px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="116" y1="28" x2="116" y2="232"></line>
      <line x1="184" y1="28" x2="184" y2="232"></line>
      <line x1="252" y1="28" x2="252" y2="232"></line>
      <line x1="388" y1="28" x2="388" y2="232"></line>
      <line x1="456" y1="28" x2="456" y2="232"></line>
      <line x1="524" y1="28" x2="524" y2="232"></line>
      <line x1="90" y1="194" x2="550" y2="194"></line>
      <line x1="90" y1="156" x2="550" y2="156"></line>
      <line x1="90" y1="118" x2="550" y2="118"></line>
      <line x1="90" y1="80" x2="550" y2="80"></line>
      <line x1="90" y1="42" x2="550" y2="42"></line>
    </g>

    <!-- Assi (y=0 è anche asintoto orizzontale) -->
    <line x1="76" y1="232" x2="564" y2="232" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="572,232 561,226 561,238" fill="#c9d1d9"></polygon>
    <text x="578" y="237" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">x</text>

    <line x1="320" y1="254" x2="320" y2="22" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="320,14 314,25 326,25" fill="#c9d1d9"></polygon>
    <text x="330" y="22" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">y</text>

    <!-- y = (1/2)^x = 2^(-x) -->
    <polyline fill="none" stroke="#f78166" stroke-width="2.5" stroke-linecap="round"
      points="163.6,44.9 184,80 252,156 320,194 388,213 456,222.5 524,227.3 552,229"></polyline>
    <text x="160" y="42" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="end">y = (1/2)ˣ = 2⁻ˣ</text>

    <!-- y = 2^x -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.5" stroke-linecap="round"
      points="88,229 116,227.3 184,222.5 252,213 320,194 388,156 456,80 476.4,44.9"></polyline>
    <text x="482" y="54" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff">y = 2ˣ</text>

    <!-- y = e^x -->
    <polyline fill="none" stroke="#3fb950" stroke-width="2.6" stroke-linecap="round"
      points="116,230.1 184,226.9 252,218 320,194 354,169.3 388,128.7 422,61.7 428.8,43.8"></polyline>
    <text x="422" y="36" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="end">y = eˣ</text>

    <!-- Punto fisso (0, 1) -->
    <circle cx="320" cy="194" r="5.5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="330" y="191" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">(0, 1)</text>

    <!-- Punti in x=1 -->
    <circle cx="388" cy="156" r="3.8" fill="#58a6ff"></circle>
    <circle cx="388" cy="128.7" r="3.8" fill="#3fb950"></circle>
    <text x="396" y="160" font-family="system-ui, sans-serif" font-size="10.5" fill="#58a6ff">(1, 2)</text>
    <text x="396" y="132" font-family="system-ui, sans-serif" font-size="10.5" fill="#3fb950">(1, e)</text>

    <!-- Numeri sugli assi -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="116" y="248">-3</text>
      <text x="184" y="248">-2</text>
      <text x="252" y="248">-1</text>
      <text x="320" y="248">0</text>
      <text x="388" y="248">1</text>
      <text x="456" y="248">2</text>
      <text x="524" y="248">3</text>
    </g>
    <text x="320" y="270" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Asintoto orizzontale: y = 0 • Per x &gt; 0: 2ˣ &lt; eˣ; per x &lt; 0: 2ˣ &gt; eˣ</text>
  </svg>
  <div class="visual-caption">Figura 1 — Confronto tra $y = 2^x$, $y = e^x$ e $y = \left(\frac{1}{2}\right)^x$: passano tutte per $(0, 1)$, restano sempre strettamente positive ($y \gt 0$) e hanno asintoto orizzontale $y = 0$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Credere che $a^x$ possa essere nulla o negativa (es. per $x \lt 0$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $2^{-3} \lt 0$ oppure cercare una soluzione reale di $e^x = 0$ o $3^x = -1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la funzione esponenziale (con $a \gt 0$) ha immagine <strong>$(0, +\infty)$</strong>: un esponente negativo produce un reciproco positivo ($2^{-3} = \frac{1}{8}$), mai un numero negativo!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> qualsiasi equazione $a^{f(x)} = k$ con $k \le 0$ è immediatamente <strong>impossibile</strong> in $\mathbb{R}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che $2^x \lt 3^x$ valga per tutti gli $x \in \mathbb{R}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Siccome $2 \lt 3$, allora $2^x \lt 3^x$ per ogni $x$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = 0$ sono uguali ($1 = 1$), e per $x \lt 0$ si inverte! Ad esempio $2^{-1} = \frac{1}{2} \gt \frac{1}{3} = 3^{-1}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda lo scambio di posizione in $(0, 1)$: per $x \gt 0$, base maggiore $\implies$ potenza maggiore; per $x \lt 0$, base maggiore $\implies$ potenza <em>minore</em>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere l'asintoto orizzontale $y = 0$ con un asintoto verticale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che $y = e^x$ non è definita per $x = 0$ oppure che $y = 0$ sia raggiunto per $x = -\infty$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in $x = 0$, $e^0 = 1$ è perfettamente definita! L'asintoto $y = 0$ è <em>orizzontale</em> (la curva gli si avvicina senza mai toccarlo).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> non scambiare esponenziale ($D = \mathbb{R}$, asintoto orizz. $y = 0$) con logaritmo ($D = (0,+\infty)$, asintoto vert. $x = 0$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Applicare male le proprietà delle potenze alla somma</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> semplificare $2^x + 2^x = 4^x$ oppure $2^{x + 3} = 2^x + 2^3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $2^x + 2^x = 2 \cdot 2^x = 2^{x + 1}$ (si raccoglie!), mentre $2^{x + 3} = 2^x \cdot 2^3 = 8 \cdot 2^x$ (si moltiplica!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla le operazioni: somma all'esponente $\leftrightarrow$ <em>prodotto</em> delle potenze; somma di potenze uguali $\to$ <em>raccoglimento</em>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Definizione: $f(x) = a^x$ con <strong>$a \gt 0, a \neq 1$</strong>. Base naturale speciale: $e \approx 2{,}71828$.</li>
    <li>Dominio $\mathbb{R}$, immagine <strong>$(0, +\infty)$</strong> (sempre $\gt 0$!), intercetta $(0, 1)$, asintoto orizzontale $y = 0$.</li>
    <li><strong>$a \gt 1$:</strong> strettamente crescente (asintoto a sinistra). <strong>$0 \lt a \lt 1$:</strong> strettamente decrescente (asintoto a destra).</li>
    <li>$y = \left(\frac{1}{a}\right)^x = a^{-x}$ è simmetrica di $y = a^x$ rispetto all'asse $y$.</li>
    <li>Confronto $1 \lt a \lt b$: per $x \gt 0$, $a^x \lt b^x$; per $x \lt 0$, $a^x \gt b^x$.</li>
    <li>Traslazione: $f(x) = k a^{x-h} + c$ ha asintoto orizzontale $y = c$ ($\operatorname{Im}=(c,+\infty)$ se $k\gt 0$, $(-\infty,c)$ se $k\lt 0$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Determina dominio, immagine, asintoto orizzontale e monotonia delle seguenti funzioni: (a) $f(x) = 2^x - 4$; (b) $g(x) = \left(\dfrac{1}{3}\right)^x + 2$; (c) $h(x) = 1 - e^{-x}$.</p>`,
      answer: String.raw`(a) $D=\mathbb{R}$, $\operatorname{Im}=(-4,+\infty)$, $y=-4$, cresc.; (b) $D=\mathbb{R}$, $\operatorname{Im}=(2,+\infty)$, $y=2$, decr.; (c) $D=\mathbb{R}$, $\operatorname{Im}=(-\infty,1)$, $y=1$, cresc.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $2^x - 4$:</strong> poiché $2^x \gt 0$ è crescente, sottraendo $4$ resta strettamente <strong>crescente</strong>, con $\operatorname{Im} = (-4, +\infty)$ e asintoto $y = -4$.</li>
  <li><strong>(b) $(1/3)^x + 2$:</strong> base in $(0, 1)$, quindi strettamente <strong>decrescente</strong>, con $\operatorname{Im} = (2, +\infty)$ e asintoto $y = 2$.</li>
  <li><strong>(c) $1 - e^{-x}$:</strong> $e^{-x}$ è decrescente; cambiando segno $-e^{-x}$ diventa strettamente <strong>crescente</strong>! Con $+1$: $\operatorname{Im} = (-\infty, 1)$ e asintoto $y = 1$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Una funzione esponenziale $f(x) = C \cdot a^x$ soddisfa $f(0) = 5$ e $f(2) = 45$. Determina le costanti $C$ e $a$ (con $a \gt 0, a \neq 1$) e calcola $f(3)$.</p>`,
      answer: String.raw`$C = 5$, $a = 3$, $f(3) = 135$.`,
      solution: String.raw`
<ol>
  <li>Da $f(0) = 5$: $C \cdot a^0 = C \cdot 1 = 5 \implies C = 5$.</li>
  <li>Da $f(2) = 45$: $5 \cdot a^2 = 45 \implies a^2 = 9$. Poiché la base deve essere positiva, scartiamo $-3$ e otteniamo <strong>$a = 3$</strong>.</li>
  <li>Calcoliamo $f(3) = 5 \cdot 3^3 = 5 \cdot 27 = 135$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi la disequazione $2^x \gt 3^x$ ragionando sul grafico delle due funzioni esponenziali.</p>`,
      answer: String.raw`$x \lt 0$, ossia $(-\infty, 0)$.`,
      solution: String.raw`
<ol>
  <li>Entrambe le curve passano per $(0, 1)$ (quindi $x = 0$ non soddisfa la disuguaglianza stretta).</li>
  <li>Poiché $1 \lt 2 \lt 3$: per $x \gt 0$ la base maggiore sta sopra ($3^x \gt 2^x$); per $x \lt 0$ le posizioni si invertono ($2^x \gt 3^x$)!</li>
  <li><strong>Verifica algebrica:</strong> dividendo entrambi i membri per $3^x \gt 0$ si ottiene $\left(\dfrac{2}{3}\right)^x \gt 1 = \left(\dfrac{2}{3}\right)^0$. Poiché $\frac{2}{3} \in (0, 1)$, invertiamo il verso: <strong>$x \lt 0$</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una coltura batterica raddoppia ogni $3$ ore. Se inizialmente vi sono $500$ batteri: (a) scrivi la funzione $B(t)$ che esprime il numero di batteri dopo $t$ ore; (b) quanti batteri ci saranno dopo $15$ ore? (c) dopo quante ore i batteri raggiungeranno $32\,000$?</p>`,
      answer: String.raw`(a) $B(t) = 500 \cdot 2^{t/3}$; (b) $16\,000$; (c) $18$ ore.`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> Ogni $3$ ore si moltiplica per $2$, quindi $B(t) = 500 \cdot 2^{t/3}$.</li>
  <li><strong>(b)</strong> Per $t = 15$: $B(15) = 500 \cdot 2^{15/3} = 500 \cdot 2^5 = 500 \cdot 32 = 16\,000$.</li>
  <li><strong>(c)</strong> Imponiamo $500 \cdot 2^{t/3} = 32\,000 \implies 2^{t/3} = \dfrac{32\,000}{500} = 64 = 2^6 \implies \dfrac{t}{3} = 6 \implies t = 18$ ore.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti affermazioni sulla funzione $f(x) = e^{-x^2}$ è <strong>vera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`È strettamente crescente su tutto $\mathbb{R}$.` },
        { label: "B", text: String.raw`È una funzione pari con immagine $(0, 1]$.` },
        { label: "C", text: String.raw`Assume valori negativi per $x \lt 0$.` },
        { label: "D", text: String.raw`Ha il suo punto di minimo assoluto in $(0, 1)$.` },
        { label: "E", text: String.raw`Non è definita per $x \lt 0$.` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Analizziamo $f(x) = e^{-x^2}$ (la celebre «campana di Gauss»):</p>
<ul>
  <li>Dominio: tutto $\mathbb{R}$.</li>
  <li>Parità: $f(-x) = e^{-(-x)^2} = e^{-x^2} = f(x) \implies$ <strong>funzione pari</strong>!</li>
  <li>Immagine: poiché $x^2 \ge 0$, si ha $-x^2 \le 0$. Essendo $e^t$ strettamente crescente e positiva, $0 \lt e^{-x^2} \le e^0 = 1$, con il valore $1$ raggiunto in $x = 0$. Dunque $\operatorname{Im}(f) = (0, 1]$!</li>
</ul>
<p>Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> essendo pari e non costante, non può essere monotona su tutto $\mathbb{R}$ (cresce per $x \le 0$, decresce per $x \ge 0$).</li>
    <li><strong>C:</strong> un'esponenziale è <em>sempre</em> strettamente positiva ($e^t \gt 0$).</li>
    <li><strong>D:</strong> $(0, 1)$ è il <strong>massimo</strong> assoluto, non il minimo!</li>
    <li><strong>E:</strong> il dominio è tutto $\mathbb{R}$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti funzioni rappresenta il simmetrico del grafico di $y = 3^x$ rispetto all'<strong>asse $x$</strong>, traslato poi verso l'<strong>alto di $2$ unità</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$y = 3^{-x} + 2$` },
        { label: "B", text: String.raw`$y = -3^x + 2$` },
        { label: "C", text: String.raw`$y = 3^{x + 2}$` },
        { label: "D", text: String.raw`$y = -(3^x + 2)$` },
        { label: "E", text: String.raw`$y = -3^{-x} + 2$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Applichiamo le due trasformazioni nell'ordine indicato:</p>
<ol>
  <li>Simmetria rispetto all'asse $x$ ($f(x) \mapsto -f(x)$): $y = 3^x \longrightarrow y = -3^x$.</li>
  <li>Traslazione verso l'alto di $2$ unità ($g(x) \mapsto g(x) + 2$): $y = -3^x \longrightarrow y = -3^x + 2$.</li>
</ol>
<p>Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($3^{-x} + 2$):</strong> simmetria rispetto all'asse <em>$y$</em>, non all'asse $x$!</li>
    <li><strong>C ($3^{x+2}$):</strong> traslazione orizzontale a sinistra di $2$, nessuna simmetria.</li>
    <li><strong>D ($-(3^x + 2) = -3^x - 2$):</strong> inverte l'ordine delle trasformazioni (trasla in alto e poi ribalta, finendo in basso di $2$!).</li>
    <li><strong>E ($-3^{-x} + 2$):</strong> simmetria rispetto all'<em>origine</em>, non al solo asse $x$.</li>
  </ul>
</div>
`
    }
  ]
};
