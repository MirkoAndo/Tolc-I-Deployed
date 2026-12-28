window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-01"] = {
  id: "m5-01",
  sections: {
    intro: String.raw`
<p>Dopo aver studiato a fondo il grafico e le proprietà della funzione esponenziale, questa lezione traduce tutta quella conoscenza in tecniche operative sicure per risolvere <strong>equazioni e disequazioni esponenziali</strong> — uno degli argomenti con il più alto rendimento in termini di punteggio nel TOLC-I.</p>
<p>La buona notizia è che, grazie alla stretta monotonia e alla stretta positività ($a^x \gt 0$) di ogni esponenziale, le regole sono pochissime e cristalline: occorre soltanto saper riconoscere la strategia giusta tra riduzione alla stessa base, raccoglimento, uso dei logaritmi e sostituzione $t = a^x \gt 0$.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Risolvere equazioni esponenziali elementari $a^{f(x)} = b$ e $a^{f(x)} = a^{g(x)}$, riconoscendo istantaneamente i casi impossibili ($b \le 0$).</li>
  <li>Utilizzare i logaritmi per risolvere equazioni con basi diverse non riconducibili a una base comune (es. $2^{x+1} = 3^x$).</li>
  <li>Applicare il raccoglimento a fattore comune e il metodo della sostituzione $t = a^x \gt 0$ per equazioni e disequazioni di secondo grado o fratte.</li>
  <li>Risolvere disequazioni esponenziali controllando con rigore il verso: <strong>conserva</strong> per $a \gt 1$, <strong>inverte</strong> per $0 \lt a \lt 1$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 4.2 (funzioni esponenziali e monotonia) e 4.3 (logaritmi e proprietà). È richiesta sicurezza con equazioni/disequazioni di secondo grado e fratte.</p>
`,
    theory: String.raw`
<h3>1. Equazioni esponenziali elementari</h3>
<p>Un'equazione si dice <strong>esponenziale</strong> quando l'incognita compare almeno una volta all'esponente di una potenza con base $a \gt 0, a \neq 1$. Per l'equazione elementare $a^{f(x)} = b$:</p>
<ul>
  <li>se <strong>$b \le 0$</strong>: l'equazione è <strong>impossibile</strong> in $\mathbb{R}$ (perché $a^{f(x)} \gt 0$ sempre!);</li>
  <li>se <strong>$b \gt 0$</strong>: per l'iniettività e la suriettività su $(0, +\infty)$ esiste un'unica riscrittura $b = a^{\log_a b}$, e si ottiene <strong>$f(x) = \log_a b$</strong>.</li>
</ul>
<p>In particolare, se si riesce a scrivere entrambi i membri come potenze della stessa base $a$: $a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$ (ricordando sempre di verificare le condizioni di esistenza delle eventuali frazioni o radici presenti in $f(x)$ e $g(x)$!).</p>

<h3>2. Basi diverse non riconducibili: due vie</h3>
<p>Per equazioni del tipo $a^{f(x)} = c \cdot b^{g(x)}$ con basi positive diverse (es. $2^{x + 1} = 5 \cdot 3^{x - 2}$), si usano i logaritmi:</p>
<ul>
  <li>si applica il logaritmo naturale $\ln$ (o $\log_{10}$) a entrambi i membri (lecito perché entrambi sono <em>strettamente positivi</em>!);</li>
  <li>si portano giù gli esponenti con $\ln(u^k) = k\ln u$;</li>
  <li>si risolve l'equazione lineare (o algebrica) ottenuta raccogliendo $x$.</li>
</ul>
<p>Attenzione al caso speciale $a^{f(x)} = b^{f(x)}$ (stesso esponente, basi diverse $a, b \gt 0, a \neq b$): dividendo per $b^{f(x)} \gt 0$ si ottiene $\left(\dfrac{a}{b}\right)^{f(x)} = 1$, che si annulla unicamente per <strong>$f(x) = 0$</strong>!</p>

<h3>3. Raccoglimento e sostituzione ($t = a^x \gt 0$)</h3>
<p>Quando compaiono somme o differenze di potenze esponenziali, non possiamo passare direttamente ai logaritmi! Si usano invece due tecniche standard:</p>
<ul>
  <li><strong>Raccoglimento a fattor comune</strong> (quando gli esponenti hanno lo stesso coefficiente di $x$, es. $2^{x + 2} - 2^x + 3\cdot 2^{x - 1} = 18$): si spezzano le potenze ($2^x \cdot 4 - 2^x + \frac{3}{2}\cdot 2^x = 18$) e si raccoglie $2^x$, ottenendo un'equazione elementare!</li>
  <li><strong>Sostituzione $t = a^{f(x)}$ con il vincolo $t \gt 0$</strong> (quando compaiono $a^{2x} = (a^x)^2$, $a^x$, $a^{-x} = 1/a^x$): l'equazione diventa algebrica in $t$. Una volta trovate le radici $t_1, t_2$, vanno <strong>accettate solo quelle strettamente positive</strong> ($t \gt 0$)!</li>
</ul>

<h3>4. Disequazioni esponenziali: il controllo della base</h3>
<p>Per risolvere una disequazione $a^{f(x)} \lt a^{g(x)}$ (o $\le, \gt, \ge$) si applica la monotonia della funzione esponenziale:</p>
<ul>
  <li><strong>Se $a \gt 1$</strong> (funzione strettamente <em>crescente</em>): si passa agli esponenti <strong>conservando il verso</strong>: $f(x) \lt g(x)$.</li>
  <li><strong>Se $0 \lt a \lt 1$</strong> (funzione strettamente <em>decrescente</em>): si passa agli esponenti <strong>invertendo il verso</strong>: $f(x) \gt g(x)$.</li>
</ul>
<p>Per la disequazione elementare $a^{f(x)} \lt b$ con <strong>$b \le 0$</strong>: è <strong>impossibile</strong> ($\varnothing$). Al contrario, $a^{f(x)} \gt b$ con <strong>$b \le 0$</strong> è verificata per <strong>ogni $x$ nel dominio di $f(x)$</strong>!</p>
<p>Nelle <strong>disequazioni fratte</strong> con esponenziali, un fattore $a^{f(x)}$ è sempre $\gt 0$ e non fa mai cambiare segno; attenzione invece a espressioni del tipo $a^{f(x)} - k$ (con $k \gt 0$), che cambiano segno eccome!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Principio di equivalenza per equazioni e disequazioni esponenziali</div>
  <p>Siano $a \gt 0, a \neq 1$, e siano $f(x), g(x)$ definite sullo stesso dominio $D$. Su $D$ valgono:</p>
  <ul>
    <li>$a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$ (sempre, per iniettività);</li>
    <li>se $a \gt 1$: $a^{f(x)} \gt a^{g(x)} \iff f(x) \gt g(x)$ (verso <strong>conservato</strong>);</li>
    <li>se $0 \lt a \lt 1$: $a^{f(x)} \gt a^{g(x)} \iff f(x) \lt g(x)$ (verso <strong>invertito</strong>).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Sostituzione canonica</div>
  <p>In ogni equazione o disequazione esponenziale ridotta tramite $t = a^{f(x)}$, la variabile ausiliaria $t$ è sempre soggetta alla restrizione implicita <strong>$t \gt 0$</strong>. Eventuali soluzioni $t \le 0$ dell'equazione algebrica vanno <strong>scartate</strong>; nelle disequazioni si interseca sempre con $t \gt 0$.</p>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Disequazione elementare ($a \gt 0, a \neq 1$)</th>
        <th>Caso $b \le 0$</th>
        <th>Caso $b \gt 0$, base $a \gt 1$</th>
        <th>Caso $b \gt 0$, base $0 \lt a \lt 1$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$a^{f(x)} = b$</td>
        <td>Impossibile ($\varnothing$)</td>
        <td>$f(x) = \log_a b$</td>
        <td>$f(x) = \log_a b$</td>
      </tr>
      <tr>
        <td>$a^{f(x)} \gt b$</td>
        <td>Sempre vera (su $D_f$)</td>
        <td>$f(x) \gt \log_a b$</td>
        <td>$f(x) \lt \log_a b$</td>
      </tr>
      <tr>
        <td>$a^{f(x)} \lt b$</td>
        <td>Impossibile ($\varnothing$)</td>
        <td>$f(x) \lt \log_a b$</td>
        <td>$f(x) \gt \log_a b$</td>
      </tr>
      <tr>
        <td>$a^{f(x)} \ge b$</td>
        <td>Sempre vera (su $D_f$)</td>
        <td>$f(x) \ge \log_a b$</td>
        <td>$f(x) \le \log_a b$</td>
      </tr>
      <tr>
        <td>$a^{f(x)} \le b$</td>
        <td>Impossibile ($\varnothing$)</td>
        <td>$f(x) \le \log_a b$</td>
        <td>$f(x) \ge \log_a b$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Trucco rapido: evitare le basi tra $0$ e $1$!</div>
  <p>Se incontri una base frazionaria come $\left(\dfrac{1}{2}\right)^{x - 3} \gt \left(\dfrac{1}{4}\right)^{x + 1}$, puoi sempre riscriverla in base $2 \gt 1$ usando $\frac{1}{2} = 2^{-1}$ e $\frac{1}{4} = 2^{-2}$:</p>
  $$2^{-(x - 3)} \gt 2^{-2(x + 1)} \iff -x + 3 \gt -2x - 2 \iff x \gt -5$$
  <p>Così usi sempre la base $a \gt 1$ e <strong>non rischi mai di dimenticare di invertire il verso</strong>!</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione — Perché passare ai logaritmi in $a^{f(x)} \gt b$ inverte il verso se $0 \lt a \lt 1$</div>
  <p>Sia $b \gt 0$ e $0 \lt a \lt 1$. Applichiamo la funzione $\log_a$ a entrambi i membri della disuguaglianza $a^{f(x)} \gt b$ (lecito poiché $a^{f(x)} \gt 0$ e $b \gt 0$).</p>
  <p>Come dimostrato nella Lezione 4.3, la funzione $\log_a$ con $0 \lt a \lt 1$ è <strong>strettamente decrescente</strong>, quindi trasforma una disuguaglianza $u \gt v$ in $\log_a u \lt \log_a v$:</p>
  $$\log_a(a^{f(x)}) \lt \log_a b \iff f(x) \lt \log_a b.$$
  <p>Viceversa, se $a \gt 1$, la funzione $\log_a$ è strettamente crescente e conserva il verso: $f(x) \gt \log_a b$. (Lo stesso risultato discende immediatamente dal fatto che $a^{f(x)} = (a^{-1})^{-f(x)}$ con $a^{-1} \gt 1$: $-f(x) \gt -\log_a b \iff f(x) \lt \log_a b$.) $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Equazione con raccoglimento e disequazione con base in $(0, 1)$</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi: (a) $3^{x + 2} - 3^x = 72$; (b) $\left(\dfrac{1}{2}\right)^{x^2 - 3} \ge \dfrac{1}{2}$.</p>
    <ol class="step-list">
      <li><strong>(a) Raccoglimento:</strong> scriviamo $3^{x + 2} = 9 \cdot 3^x$ e raccogliamo $3^x$:
      $$9 \cdot 3^x - 3^x = 72 \implies 8 \cdot 3^x = 72 \implies 3^x = 9 = 3^2 \implies x = 2.$$</li>
      <li><strong>(b) Disequazione:</strong> entrambi i membri hanno base $\dfrac{1}{2} \in (0, 1)$ (esponente a destra $= 1$). Poiché la base è compresa tra $0$ e $1$, <strong>invertiamo il verso</strong>:
      $$x^2 - 3 \le 1 \implies x^2 - 4 \le 0 \implies -2 \le x \le 2.$$
      Soluzione: $[-2, 2]$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Equazione di secondo grado con sostituzione $t = 2^x$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi l'equazione $4^x - 6 \cdot 2^x + 8 = 0$ e la variante $4^x - 2^x - 6 = 0$.</p>
    <ol class="step-list">
      <li>Riconosciamo $4^x = (2^2)^x = (2^x)^2$. Poniamo $t = 2^x$ con il vincolo <strong>$t \gt 0$</strong>.</li>
      <li><strong>Prima equazione:</strong> $t^2 - 6t + 8 = 0 \iff (t - 2)(t - 4) = 0 \implies t_1 = 2,\; t_2 = 4$. Entrambe sono positive, quindi entrambe accettabili:
        <ul>
          <li>$2^x = 2 \implies x_1 = 1$;</li>
          <li>$2^x = 4 = 2^2 \implies x_2 = 2$.</li>
        </ul>
      </li>
      <li><strong>Seconda equazione:</strong> $t^2 - t - 6 = 0 \iff (t - 3)(t + 2) = 0 \implies t_1 = 3,\; t_2 = -2$. Scartiamo $t_2 = -2$ (perché $2^x \gt 0$ sempre!). Resta solo $2^x = 3 \implies$ <strong>$x = \log_2 3$</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Disequazione esponenziale fratta</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina l'insieme delle soluzioni reali di $\dfrac{2^x - 4}{3^x - 1} \le 0$.</p>
    <ol class="step-list">
      <li>Studiamo il segno di numeratore e denominatore separatamente:
        <ul>
          <li><strong>Numeratore:</strong> $2^x - 4 \ge 0 \iff 2^x \ge 2^2 \iff x \ge 2$ (zero $x = 2$ <strong>incluso</strong>!).</li>
          <li><strong>Denominatore:</strong> $3^x - 1 \gt 0 \iff 3^x \gt 3^0 \iff x \gt 0$ (zero $x = 0$ <strong>escluso</strong>!).</li>
        </ul>
      </li>
      <li>Quadro dei segni nei tre intervalli individuati da $0$ e $2$:
        <ul>
          <li>$x \lt 0$: $(-)/(-) = (+)$ (no);</li>
          <li>$0 \lt x \le 2$: $(-)/(+) = (-)$ (e $=0$ in $2$) $\implies$ <strong>sì</strong>;</li>
          <li>$x \gt 2$: $(+)/(+) = (+)$ (no).</li>
        </ul>
      </li>
      <li>Soluzione finale: <strong>$(0, 2]$</strong> (tonda in $0$, quadra in $2$).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 245" width="640" height="245" role="img" aria-label="Schema decisionale per la risoluzione di equazioni e disequazioni esponenziali">
    <rect x="200" y="14" width="240" height="40" rx="8" fill="#1c2128" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="320" y="39" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Equazione / Disequazione esponenziale</text>

    <!-- Frecce dal nodo radice -->
    <line x1="250" y1="54" x2="108" y2="90" stroke="#9aa4b2" stroke-width="1.6"></line>
    <line x1="320" y1="54" x2="320" y2="90" stroke="#9aa4b2" stroke-width="1.6"></line>
    <line x1="390" y1="54" x2="532" y2="90" stroke="#9aa4b2" stroke-width="1.6"></line>

    <!-- Ramo 1: Stessa base -->
    <rect x="14" y="90" width="188" height="62" rx="7" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="108" y="112" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Un solo termine per lato</text>
    <text x="108" y="130" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">aᶠ⁽ˣ⁾ = aᵍ⁽ˣ⁾ oppure aᶠ⁽ˣ⁾ = b</text>
    <text x="108" y="144" font-family="system-ui, sans-serif" font-size="10.2" fill="#9aa4b2" text-anchor="middle">(se b ≤ 0: controlla subito!)</text>

    <!-- Ramo 2: Somma / termini simili -->
    <rect x="226" y="90" width="188" height="62" rx="7" fill="rgba(227, 179, 65, 0.12)" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="320" y="112" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">Somma di termini in aˣ</text>
    <text x="320" y="130" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Es. 3ˣ⁺¹ − 3ˣ = 18</text>
    <text x="320" y="144" font-family="system-ui, sans-serif" font-size="10.2" fill="#9aa4b2" text-anchor="middle">Spezza le potenze e raccogli aˣ</text>

    <!-- Ramo 3: Polinomio in aˣ -->
    <rect x="438" y="90" width="188" height="62" rx="7" fill="rgba(210, 168, 255, 0.12)" stroke="#d2a8ff" stroke-width="1.8"></rect>
    <text x="532" y="112" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="middle">Termini a²ˣ, aˣ, a⁻ˣ</text>
    <text x="532" y="130" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Es. 4ˣ − 6·2ˣ + 8 = 0</text>
    <text x="532" y="144" font-family="system-ui, sans-serif" font-size="10.2" fill="#9aa4b2" text-anchor="middle">Poni t = aˣ con vincolo t &gt; 0</text>

    <!-- Sotto-riquadro controllo base -->
    <line x1="108" y1="152" x2="108" y2="178" stroke="#9aa4b2" stroke-width="1.6"></line>
    <line x1="320" y1="152" x2="320" y2="178" stroke="#9aa4b2" stroke-width="1.6"></line>
    <line x1="532" y1="152" x2="532" y2="178" stroke="#9aa4b2" stroke-width="1.6"></line>

    <rect x="14" y="178" width="612" height="50" rx="7" fill="#161b22" stroke="#30363d" stroke-width="1.6"></rect>
    <text x="320" y="199" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">CONTROLLO OBBLIGATORIO NELLE DISEQUAZIONI E NELLA SOSTITUZIONE</text>
    <text x="320" y="218" font-family="system-ui, sans-serif" font-size="11.2" fill="#e6edf3" text-anchor="middle">a &gt; 1 → conserva il verso &nbsp;|&nbsp; 0 &lt; a &lt; 1 → inverti il verso &nbsp;|&nbsp; Basi diverse → applica ln &nbsp;|&nbsp; Scarta sempre t ≤ 0</text>
  </svg>
  <div class="visual-caption">Figura 1 — Mappa decisionale rapida per scegliere la strategia risolutiva ottimale davanti a qualsiasi equazione o disequazione esponenziale.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Non invertire il verso della disequazione quando $0 \lt a \lt 1$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\left(\dfrac{1}{3}\right)^x \lt \dfrac{1}{9} = \left(\dfrac{1}{3}\right)^2 \implies x \lt 2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> prova $x = 0 \lt 2$: ottieni $1 \lt \frac{1}{9}$, falso! Con base in $(0, 1)$ la funzione è <em>decrescente</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> inverti il verso ottenendo $x \gt 2$ (oppure riscrivi subito $3^{-x} \lt 3^{-2} \implies -x \lt -2 \implies x \gt 2$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dimenticare di scartare $t \le 0$ nella sostituzione $t = a^x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $9^x - 2\cdot 3^x - 3 = 0$, ottenere $t_1 = 3, t_2 = -1$ e scrivere «$2$ soluzioni reali».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'equazione $3^x = -1$ è <strong>impossibile</strong> in $\mathbb{R}$! Esiste solo la soluzione $3^x = 3 \implies x = 1$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> appena scrivi $t = a^x$, aggiungi accanto <strong>$(t \gt 0)$</strong> e controlla ogni radice prima di tornare a $x$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Applicare il logaritmo termine a termine a una somma</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da $2^x + 3^x = 5$, dedurre $x\ln 2 + x\ln 3 = \ln 5$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\ln(u + v) \neq \ln u + \ln v$! Il logaritmo si applica solo quando ogni membro è un <em>prodotto</em> o una singola potenza.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> prima riduci la somma con raccoglimento/sostituzione oppure, se mista ($2^x + 3^x = 5$), ragiona per monotonia (qui $f(x)=2^x+3^x$ è strettamente crescente e $f(1)=5$, quindi $x = 1$ è l'unica soluzione!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere $e^x \gt -2$ (sempre vera) con $e^x \lt -2$ (impossibile)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> vedere un numero negativo a destra e scrivere automaticamente «impossibile».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un esponenziale è sempre $\gt 0$, quindi è sempre <em>maggiore</em> di qualunque numero negativo ($e^x \gt -2$ è vera per ogni $x \in \mathbb{R}$!), ed è invece impossibile che sia <em>minore o uguale</em> a un numero negativo o a $0$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sostituisci mentalmente «numero positivo» al posto di $a^{f(x)}$: «$\text{positivo} \gt -2$» è vera sempre; «$\text{positivo} \lt -2$» è impossibile.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Equazione $a^{f(x)} = b$: impossibile se $b \le 0$; $f(x) = \log_a b$ se $b \gt 0$.</li>
    <li>Stessa base $a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$ (ricordando eventuali C.E. di $f, g$).</li>
    <li>Basi diverse non riducibili: applica $\ln$ a entrambi i membri (solo se un singolo termine per lato!). Stesso esponente $a^{f(x)} = b^{f(x)} \iff f(x) = 0$.</li>
    <li>Somma di potenze in $a^x$: spezza e raccogli $a^x$. Termini in $a^{2x}, a^x, a^{-x}$: sostituisci $t = a^x$ con il vincolo obbligatorio <strong>$t \gt 0$</strong>.</li>
    <li>Disequazioni: $a \gt 1$ <strong>conserva</strong> il verso; $0 \lt a \lt 1$ lo <strong>inverte</strong>. Suggerimento: trasforma basi come $\frac{1}{2}$ in $2^{-1}$ per lavorare sempre con base $\gt 1$!</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi le seguenti equazioni esponenziali: (a) $2^{3x - 1} = 32$; (b) $5^{x + 1} + 5^x = 150$; (c) $3^{2x} = -9$.</p>`,
      answer: String.raw`(a) $x = 2$; (b) $x = 2$; (c) impossibile ($\varnothing$).`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> $2^{3x - 1} = 2^5 \implies 3x - 1 = 5 \implies 3x = 6 \implies x = 2$.</li>
  <li><strong>(b)</strong> Raccogliamo $5^x$: $5^x(5 + 1) = 150 \implies 6 \cdot 5^x = 150 \implies 5^x = 25 = 5^2 \implies x = 2$.</li>
  <li><strong>(c)</strong> Poiché $3^{2x} \gt 0$ per ogni $x \in \mathbb{R}$, non può mai valere $-9$: <strong>impossibile</strong>.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi le seguenti disequazioni esponenziali: (a) $3^{2x - 4} \gt 1$; (b) $\left(\dfrac{1}{2}\right)^{x + 1} \le 4$; (c) $e^x \gt -3$.</p>`,
      answer: String.raw`(a) $x \gt 2$; (b) $x \ge -3$; (c) $\forall x \in \mathbb{R}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> $3^{2x - 4} \gt 3^0$. Base $3 \gt 1$ (conserva il verso): $2x - 4 \gt 0 \implies x \gt 2$.</li>
  <li><strong>(b)</strong> Scriviamo tutto in base $2 \gt 1$: $2^{-(x + 1)} \le 2^2 \implies -x - 1 \le 2 \implies -x \le 3 \implies x \ge -3$.</li>
  <li><strong>(c)</strong> Un'esponenziale è sempre strettamente positiva, quindi sempre $\gt -3$: soluzione tutto <strong>$\mathbb{R}$</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi l'equazione $2^{x + 1} = 3^{x - 1}$ esprimendo il risultato in forma esatta tramite logaritmi naturali.</p>`,
      answer: String.raw`$x = \dfrac{\ln 6}{\ln(3/2)} = \dfrac{\ln 2 + \ln 3}{\ln 3 - \ln 2}$.`,
      solution: String.raw`
<ol>
  <li>Poiché entrambi i membri sono positivi, applichiamo $\ln$:
  $$(x + 1)\ln 2 = (x - 1)\ln 3.$$</li>
  <li>Sviluppiamo i prodotti e raccogliamo i termini con $x$ a destra:
  $$x\ln 2 + \ln 2 = x\ln 3 - \ln 3 \implies \ln 2 + \ln 3 = x(\ln 3 - \ln 2).$$</li>
  <li>Applichiamo le proprietà dei logaritmi ($\ln 2 + \ln 3 = \ln 6$ e $\ln 3 - \ln 2 = \ln\frac{3}{2} \neq 0$):
  $$x = \frac{\ln 6}{\ln(3/2)} = \log_{3/2}(6).$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi la disequazione $9^x - 4 \cdot 3^x + 3 \lt 0$.</p>`,
      answer: String.raw`$0 \lt x \lt 1$, ossia $(0, 1)$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $t = 3^x$ ($t \gt 0$). Poiché $9^x = (3^x)^2 = t^2$, otteniamo:
  $$t^2 - 4t + 3 \lt 0 \iff (t - 1)(t - 3) \lt 0 \iff 1 \lt t \lt 3.$$</li>
  <li>L'intervallo $(1, 3)$ soddisfa già $t \gt 0$. Torniamo alla variabile $x$:
  $$1 \lt 3^x \lt 3 \iff 3^0 \lt 3^x \lt 3^1.$$</li>
  <li>Poiché la base $3 \gt 1$ conserva i versi: <strong>$0 \lt x \lt 1$</strong>, ossia $(0, 1)$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante soluzioni reali possiede l'equazione $25^x - 3 \cdot 5^x - 4 = 0$?</p>`,
      options: [
        { label: "A", text: String.raw`Nessuna` },
        { label: "B", text: String.raw`Esattamente 1` },
        { label: "C", text: String.raw`Esattamente 2` },
        { label: "D", text: String.raw`Esattamente 3` },
        { label: "E", text: String.raw`Infinite` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Poniamo $t = 5^x$ con il vincolo obbligatorio <strong>$t \gt 0$</strong>:</p>
$$t^2 - 3t - 4 = 0 \iff (t - 4)(t + 1) = 0 \implies t_1 = 4,\quad t_2 = -1.$$
<p>Poiché $5^x \gt 0$ per ogni $x \in \mathbb{R}$, scartiamo $t_2 = -1$! Rimane solo $5^x = 4 \implies x = \log_5 4$: esattamente <strong>1 soluzione reale</strong>. Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C (2 soluzioni):</strong> errore classico di chi conta entrambe le radici dell'equazione in $t$ senza scartare $t_2 = -1 \lt 0$!</li>
    <li><strong>A (nessuna):</strong> errore di chi crede che $5^x = 4$ non abbia soluzioni perché $4$ non è una potenza intera di $5$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'insieme delle soluzioni reali della disequazione $\left(\dfrac{1}{4}\right)^{x} \gt \left(\dfrac{1}{2}\right)^{x + 3}$?</p>`,
      options: [
        { label: "A", text: String.raw`$x \gt 3$` },
        { label: "B", text: String.raw`$x \lt 3$` },
        { label: "C", text: String.raw`$x \gt -3$` },
        { label: "D", text: String.raw`$x \lt -3$` },
        { label: "E", text: String.raw`$0 \lt x \lt 3$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Riduciamo entrambi i membri alla base $2 \gt 1$ (per evitare qualsiasi errore di verso!):</p>
$$(2^{-2})^x \gt (2^{-1})^{x + 3} \iff 2^{-2x} \gt 2^{-x - 3}$$
<p>Essendo $2 \gt 1$, conserviamo il verso:</p>
$$-2x \gt -x - 3 \implies -x \gt -3 \implies x \lt 3.$$
<p>(Controllo rapido: per $x = 0 \lt 3$, $(1/4)^0 = 1 \gt (1/2)^3 = 1/8$, vero!) Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($x \gt 3$):</strong> errore tipico di chi non inverte il verso lavorando in base $\frac{1}{2} \in (0, 1)$, oppure non inverte il verso dividendo $-x \gt -3$ per $-1$!</li>
    <li><strong>C e D ($\pm 3$):</strong> errore di segno nell'esponente $-(x + 3) = -x + 3$ anziché $-x - 3$.</li>
    <li><strong>E ($0 \lt x \lt 3$):</strong> errore di chi impone erroneamente $x \gt 0$ pensando che un esponenziale richieda esponente positivo.</li>
  </ul>
</div>
`
    }
  ]
};
