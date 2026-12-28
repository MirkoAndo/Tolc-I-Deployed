window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-03"] = {
  id: "m5-03",
  sections: {
    intro: String.raw`
<p><strong>Integrazione TOLC-I —</strong> Eccoci alla lezione conclusiva della macroarea, in cui tutti gli strumenti dei Moduli 1–5 convergono nella competenza più preziosa durante una prova a tempo come il TOLC-I: <strong>risolvere problemi misti per via grafica</strong>.</p>
<p>Equazioni come $e^x = 2 - x$, $\ln x = -x^2 + 3$ o $2^x = x + 3$ <strong>non possiedono alcuna formula algebrica chiusa</strong> per essere risolte a mano — eppure compaiono continuamente nei test di ammissione! Il motivo è semplice: il quesito non chiede il valore decimale della soluzione, bensì <em>quante</em> soluzioni reali esistono, in quale intervallo cadono, oppure quale segno ha una funzione mista. Con un rapido schizzo di due grafici elementari la risposta si legge in 15 secondi.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Contare esattamente il numero di soluzioni reali di un'equazione mista $f(x) = g(x)$ mediante le intersezioni tra i grafici di $y = f(x)$ e $y = g(x)$.</li>
  <li>Utilizzare monotonia, concavità e valori in punti chiave per garantire unicità o esistenza delle radici (es. $e^x \ge x + 1$, $\ln x \le x - 1$).</li>
  <li>Risolvere sistemi misti tra rette, coniche, potenze, esponenziali e logaritmi.</li>
  <li>Affrontare domini e segni di funzioni composte complesse combinando C.E. di radicali, frazioni, esponenziali e logaritmi.</li>
  <li>Applicare strategie rapide a eliminazione (controllo di dominio, segno, simmetria e valutazione in punti facili) tipiche del TOLC-I.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Tutte le lezioni precedenti della macroarea (1.4, 2.1, 2.2, 3.4, 4.1, 4.2, 4.3, 5.1, 5.2).</p>
`,
    theory: String.raw`
<h3>1. Il metodo grafico: da $f(x) = g(x)$ alle intersezioni</h3>
<p>Ogni equazione in una incognita $h(x) = 0$ può essere riscritta nella forma $f(x) = g(x)$ separando la parte «difficile» (es. $e^x$, $\ln x$, $\sqrt{x}$, $|x|$) da quella «facile» (una retta, una parabola, una circonferenza, una costante $k$). Le soluzioni reali dell'equazione coincidono esattamente con le <strong>ascisse dei punti di intersezione</strong> tra i due grafici.</p>
<p>Quando uno dei due grafici è una funzione strettamente crescente (es. $\ln x$ o $e^x$) e l'altro è una funzione strettamente decrescente (es. $-x + 2$ o $1/x$ su $x \gt 0$), possono incrociarsi in <strong>al più un punto</strong>! Questo principio di monotonia opposta garantisce con certezza assoluta l'unicità della soluzione.</p>

<h3>2. Due disuguaglianze celebri (tangenza nell'origine/in $(1,0)$)</h3>
<p>Esistono due disuguaglianze geometriche così utili da meritare un posto fisso nella memoria di chi prepara il TOLC-I:</p>
<ul>
  <li><strong>$e^x \ge x + 1$ per ogni $x \in \mathbb{R}$</strong> (con uguaglianza <em>solo</em> in $x = 0$): la retta $y = x + 1$ è la retta tangente al grafico di $y = e^x$ nel punto $(0, 1)$, e poiché $e^x$ è strettamente convessa sta interamente sopra la sua tangente!</li>
  <li><strong>$\ln x \le x - 1$ per ogni $x \gt 0$</strong> (con uguaglianza <em>solo</em> in $x = 1$): è esattamente la riflessione rispetto a $y = x$ della disuguaglianza precedente (infatti scambiando $x$ e $y$ nella retta $y = x + 1$ si ottiene $y = x - 1$, tangente a $\ln x$ in $(1, 0)$!).</li>
</ul>

<h3>3. Sistemi misti tra curve geometriche e funzioni trascendenti</h3>
<p>Nei quesiti che chiedono quante soluzioni possiede un sistema tra una conica (parabola, circonferenza, ellisse, iperbole) e una curva come $y = e^x$, $y = \ln x$ o $y = |x|$:</p>
<ol>
  <li><strong>Controlla il dominio e le limitazioni:</strong> ad esempio, una circonferenza $x^2 + y^2 = r^2$ vive tutta in $[-r, r] \times [-r, r]$; una retta o esponenziale esce sempre verso $+\infty$.</li>
  <li><strong>Testa i punti chiave:</strong> verifica se l'origine $(0,0)$, il punto $(0,1)$ o $(1,0)$ si trovano <em>dentro</em> o <em>fuori</em> dalla curva chiusa (es. per $x^2 + y^2 = 1$, il punto $(0, 1)$ di $e^x$ sta esattamente sulla circonferenza!).</li>
  <li><strong>Traccia e conta:</strong> combina gli andamenti (crescenza, concavità, asintoti) per contare esattamente le intersezioni in ciascun quadrante.</li>
</ol>

<h3>4. Domini e segni di funzioni composte complesse</h3>
<p>Quando una funzione combina più strati — ad esempio $f(x) = \sqrt{\ln(x^2 - 1)}$ o $g(x) = \dfrac{e^x - 1}{\ln(x + 2)}$ — procedi sempre <strong>dall'esterno verso l'interno</strong> per scrivere il sistema di C.E., e usa la tabella dei segni sui singoli fattori elementari senza mai dimenticare gli zeri di $e^x - 1 = 0 \iff x = 0$ e $\ln(x + 2) = 0 \iff x = -1$.</p>

<h3>5. Strategie rapide a eliminazione per il TOLC-I</h3>
<ul>
  <li><strong>Test dei punti «comodi»:</strong> sostituisci $x = 0$, $x = 1$, $x = -1$ o $x = e$ per scartare subito 2 o 3 opzioni tra A–E!</li>
  <li><strong>Controllo degli estremi di dominio:</strong> se il testo contiene un logaritmo o una radice al denominatore, verifica se le opzioni includono erroneamente estremi con parentesi quadra $[\,]$ o valori negativi.</li>
  <li><strong>Controllo di segno/asintoto:</strong> se $e^x$ appare da sola, non può dare soluzioni negative; se $x \to +\infty$, l'esponenziale batte qualsiasi polinomio, e qualsiasi polinomio ($x^\alpha$ con $\alpha \gt 0$) batte il logaritmo!</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Localizzazione (separazione) di una radice</div>
  <p>Se due curve continue $y = f(x)$ e $y = g(x)$ soddisfano $f(a) \lt g(a)$ e $f(b) \gt g(b)$ su un intervallo $[a, b]$ (cioè la differenza $h(x) = f(x) - g(x)$ cambia segno agli estremi), allora per il <strong>teorema degli zeri</strong> esiste almeno una soluzione $x_0 \in (a, b)$ dell'equazione $f(x) = g(x)$. Se inoltre $f$ è crescente e $g$ è decrescente, tale soluzione è <strong>unica</strong>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Gerarchia asintotica per $x \to +\infty$</div>
  <p>Per valori molto grandi di $x$, con $a \gt 1$ e $\alpha \gt 0$, vale la gerarchia di crescita:</p>
  $$\log_a x \;\ll\; x^\alpha \;\ll\; a^x$$
  <p>Ad esempio, $e^x$ finisce sempre per superare qualsiasi potenza $x^{100}$, e $\sqrt{x}$ finisce sempre per superare $\ln x$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Disuguaglianze notevoli e criteri di unicità</div>
  <ul>
    <li>$e^x \ge x + 1$ per ogni $x \in \mathbb{R}$ (uguaglianza solo per $x = 0$).</li>
    <li>$\ln x \le x - 1$ per ogni $x \gt 0$ (uguaglianza solo per $x = 1$).</li>
    <li><strong>Criterio di monotonia opposta:</strong> se su un intervallo $I$ la funzione $f$ è strettamente crescente e $g$ è strettamente decrescente, l'equazione $f(x) = g(x)$ ha <strong>al più una</strong> soluzione in $I$.</li>
    <li><strong>Segni dei fattori trascendenti più frequenti:</strong>
      $$e^{u} - 1 \gt 0 \iff u \gt 0, \qquad \ln(u) \gt 0 \iff u \gt 1, \qquad \log_a(u) \gt 0 \;(0 \lt a \lt 1) \iff 0 \lt u \lt 1$$</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione — Perché $\ln x = 2 - x$ ha esattamente una soluzione in $(1, 2)$</div>
  <p>Consideriamo $f(x) = \ln x$ e $g(x) = 2 - x$, entrambe definite e continue sul dominio comune $(0, +\infty)$:</p>
  <ol>
    <li><strong>Unicità:</strong> $f(x) = \ln x$ è <em>strettamente crescente</em> su $(0, +\infty)$, mentre $g(x) = 2 - x$ è <em>strettamente decrescente</em> (retta con $m = -1$). Due curve con monotonia opposta possono intersecarsi in <strong>al più un punto</strong>!</li>
    <li><strong>Esistenza e localizzazione:</strong> valutiamo entrambe negli estremi di $[1, 2]$:
      <ul>
        <li>in $x = 1$: $f(1) = \ln 1 = 0 \lt 1 = g(1)$ (qui $\ln x$ sta <em>sotto</em> la retta);</li>
        <li>in $x = 2$: $f(2) = \ln 2 \approx 0{,}693 \gt 0 = g(2)$ (qui $\ln x$ sta <em>sopra</em> la retta!).</li>
      </ul>
    </li>
    <li>Poiché entrambe sono continue su $[1, 2]$ e hanno scambiato posizione, esiste <strong>esattamente una</strong> soluzione reale $x_0$ in tutto $(0, +\infty)$, e tale soluzione appartiene con certezza all'intervallo <strong>$(1, 2)$</strong> (numericamente $x_0 \approx 1{,}557$). $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Contare le soluzioni di $e^x = 2 - x^2$</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Stabilisci quante soluzioni reali possiede l'equazione $e^x = 2 - x^2$ e indica il segno di ciascuna.</p>
    <ol class="step-list">
      <li>Confrontiamo i grafici di $f(x) = e^x$ (sempre $\gt 0$, crescente, passa per $(0, 1)$) e $g(x) = 2 - x^2$ (parabola con concavità verso il basso, vertice $(0, 2)$ e zeri in $x = \pm\sqrt{2} \approx \pm 1{,}41$).</li>
      <li>Poiché $e^x \gt 0$ sempre, eventuali intersezioni devono trovarsi nella zona dove $2 - x^2 \gt 0$, cioè in $(-\sqrt{2}, \sqrt{2})$.</li>
      <li>Controlliamo i punti chiave:
        <ul>
          <li>in $x = -\sqrt{2}$: $e^{-\sqrt{2}} \gt 0 = g(-\sqrt{2})$ ($e^x$ sta sopra);</li>
          <li>in $x = 0$: $e^0 = 1 \lt 2 = g(0)$ ($e^x$ sta sotto!);</li>
          <li>in $x = \sqrt{2}$: $e^{\sqrt{2}} \gt 0 = g(\sqrt{2})$ ($e^x$ sta sopra!).</li>
        </ul>
      </li>
      <li>Inoltre, poiché $e^x$ è strettamente convessa e $2 - x^2$ è strettamente concava, la differenza $e^x + x^2 - 2$ è strettamente convessa e può avere al più 2 zeri! Dunque ci sono esattamente <strong>2 soluzioni reali: una negativa in $(-\sqrt{2}, 0)$ e una positiva in $(0, \sqrt{2})$</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Intersezioni tra la circonferenza $x^2 + y^2 = 1$ e $y = \ln x$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quante soluzioni reali ha il sistema $\begin{cases} x^2 + y^2 = 1 \\ y = \ln x \end{cases}$?</p>
    <ol class="step-list">
      <li>La circonferenza ha centro $O(0,0)$ e raggio $1$; la curva $y = \ln x$ esiste solo per $x \gt 0$.</li>
      <li>Per $x \in (0, 1)$, la funzione $\ln x$ sale da $-\infty$ (per $x \to 0^+$) fino a $0$ (in $x = 1$). Pertanto entra nella circonferenza attraversando l'arco nel <strong>IV quadrante</strong> in <strong>1 punto</strong> interno a $(0, 1)$!</li>
      <li>Esattamente in $x = 1$, la curva $\ln x$ passa per $(1, 0)$, che è un <strong>punto della circonferenza</strong>!</li>
      <li>Per $x \gt 1$, la curva $\ln x$ esce definitivamente all'esterno della circonferenza (che termina in $x = 1$).</li>
      <li>In totale il sistema ha esattamente <strong>2 soluzioni reali</strong> (una con $0 \lt x \lt 1$ e $y \lt 0$, l'altra è $(1, 0)$)!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Dominio e segno di una funzione composta complessa</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina il dominio naturale di $f(x) = \sqrt{\ln(x^2 - 3)}$ e stabilisci per quali $x$ la funzione è strettamente positiva.</p>
    <ol class="step-list">
      <li><strong>Condizioni di esistenza (dall'esterno verso l'interno):</strong>
        <ul>
          <li>Radice quadrata esterna: $\ln(x^2 - 3) \ge 0$.</li>
          <li>Argomento del logaritmo interno: $x^2 - 3 \gt 0$.</li>
        </ul>
      </li>
      <li>Risolviamo $\ln(x^2 - 3) \ge 0$: essendo base $e \gt 1$ e $0 = \ln 1$, si ottiene <strong>$x^2 - 3 \ge 1$</strong> (che include già automaticamente $x^2 - 3 \gt 0$!).</li>
      <li>Quindi $x^2 \ge 4 \iff x \le -2 \;\lor\; x \ge 2$.</li>
      <li><strong>Dominio:</strong> $D_f = (-\infty, -2] \cup [2, +\infty)$.</li>
      <li><strong>Quando è strettamente positiva ($f(x) \gt 0$)?</strong> Escludendo gli zeri $x = \pm 2$ (dove $\ln 1 = 0$): <strong>$(-\infty, -2) \cup (2, +\infty)$</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 285" width="640" height="285" role="img" aria-label="Risoluzione grafica di ln(x) = 2 - x con intersezione unica nell'intervallo (1, 2)">
    <!-- Griglia (O in 90, 200; x:1u=100px, y:1u=64px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="190" y1="24" x2="190" y2="268"></line>
      <line x1="290" y1="24" x2="290" y2="268"></line>
      <line x1="390" y1="24" x2="390" y2="268"></line>
      <line x1="490" y1="24" x2="490" y2="268"></line>
      <line x1="90" y1="72" x2="520" y2="72"></line>
      <line x1="90" y1="136" x2="520" y2="136"></line>
      <line x1="90" y1="264" x2="520" y2="264"></line>
    </g>

    <!-- Fascia di separazione (1, 2) -->
    <rect x="190" y="28" width="100" height="236" fill="rgba(227, 179, 65, 0.07)"></rect>
    <text x="240" y="42" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">x₀ ∈ (1, 2)</text>

    <!-- Assi -->
    <line x1="68" y1="200" x2="538" y2="200" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="546,200 535,194 535,206" fill="#c9d1d9"></polygon>
    <text x="554" y="205" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">x</text>

    <line x1="90" y1="274" x2="90" y2="22" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="90,14 84,25 96,25" fill="#c9d1d9"></polygon>
    <text x="100" y="22" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">y</text>

    <!-- y = 2 - x (strett. decrescente) -->
    <line x1="90" y1="72" x2="390" y2="264" stroke="#f78166" stroke-width="2.6"></line>
    <text x="116" y="74" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166">y = 2 − x (decr.)</text>

    <!-- y = ln(x) (strett. crescente) -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.7" stroke-linecap="round"
      points="125,267.2 140,244.4 190,200 245.7,171.6 290,155.6 361.8,136 440,119.8 490,111.3"></polyline>
    <text x="494" y="106" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff">y = ln(x) (cresc.)</text>

    <!-- Intersezione unica (1.557, 0.443) -> (245.7, 171.6) -->
    <line x1="245.7" y1="171.6" x2="245.7" y2="200" stroke="#e3b341" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <circle cx="245.7" cy="171.6" r="5.5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="256" y="165" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">x₀ ≈ 1,56</text>

    <!-- Punti di confronto in x=1 e x=2 -->
    <circle cx="190" cy="200" r="3.8" fill="#58a6ff"></circle>
    <circle cx="190" cy="136" r="3.8" fill="#f78166"></circle>
    <circle cx="290" cy="155.6" r="3.8" fill="#58a6ff"></circle>
    <circle cx="290" cy="200" r="3.8" fill="#f78166"></circle>

    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="190" y="218">1</text>
      <text x="290" y="218">2</text>
      <text x="390" y="218">3</text>
      <text x="490" y="218">4</text>
    </g>
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="end">
      <text x="82" y="140">1</text>
      <text x="82" y="76">2</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Separazione grafica della radice unica di $\ln x = 2 - x$: monotonia opposta garantisce unicità; lo scambio di posizione tra $x=1$ e $x=2$ localizza $x_0 \in (1, 2)$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 230" width="640" height="230" role="img" aria-label="Rappresentazione delle disuguaglianze notevoli e^x >= x+1 e ln(x) <= x-1 con le rispettive rette tangenti">
    <!-- Pannello sinistro: e^x >= x + 1 -->
    <rect x="20" y="14" width="285" height="202" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="162" y="34" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">eˣ ≥ x + 1  (∀ x ∈ ℝ)</text>
    <!-- O=(162, 178), x:1u=44px, y:1u=30px -->
    <line x1="40" y1="178" x2="284" y2="178" stroke="#9aa4b2" stroke-width="1.3"></line>
    <line x1="162" y1="202" x2="162" y2="46" stroke="#9aa4b2" stroke-width="1.3"></line>
    <!-- y = x + 1: (-1.5,-0.5)(96,193), (0,1)(162,148), (2,3)(250,88) -->
    <line x1="90" y1="197" x2="262" y2="80" stroke="#e3b341" stroke-width="1.9" stroke-dasharray="5,4"></line>
    <!-- y = e^x: x=-2.5(0.08)(52,175.6), -1(0.37)(118,167), 0(1)(162,148), 0.5(1.65)(184,128.5), 1(2.72)(206,96.4), 1.45(4.26)(225.8,50.1) -->
    <polyline fill="none" stroke="#3fb950" stroke-width="2.5" stroke-linecap="round"
      points="52,175.6 118,167 162,148 184,128.5 206,96.4 225.8,50.1"></polyline>
    <circle cx="162" cy="148" r="4.5" fill="#e3b341"></circle>
    <text x="150" y="138" font-family="system-ui, sans-serif" font-size="10.5" fill="#e3b341" text-anchor="end">(0, 1)</text>
    <text x="162" y="206" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Tangente in (0, 1): sta sempre sopra</text>

    <!-- Pannello destro: ln(x) <= x - 1 -->
    <rect x="335" y="14" width="285" height="202" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="477" y="34" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">ln(x) ≤ x − 1  (∀ x &gt; 0)</text>
    <!-- O=(392, 128), x:1u=48px, y:1u=36px -->
    <line x1="354" y1="128" x2="600" y2="128" stroke="#9aa4b2" stroke-width="1.3"></line>
    <line x1="392" y1="198" x2="392" y2="46" stroke="#9aa4b2" stroke-width="1.3"></line>
    <!-- y = x - 1: (0,-1)(392,164), (1,0)(440,128), (3,2)(536,56) -->
    <line x1="364" y1="185" x2="546" y2="49" stroke="#e3b341" stroke-width="1.9" stroke-dasharray="5,4"></line>
    <!-- y = ln(x): x=0.25(-1.39)(404,178), 0.5(-0.69)(416,153), 1(0)(440,128), 2(0.69)(488,103), 3(1.10)(536,88.4), 4(1.39)(584,78) -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.5" stroke-linecap="round"
      points="404,178 416,153 440,128 488,103 536,88.4 584,78"></polyline>
    <circle cx="440" cy="128" r="4.5" fill="#e3b341"></circle>
    <text x="446" y="144" font-family="system-ui, sans-serif" font-size="10.5" fill="#e3b341">(1, 0)</text>
    <text x="477" y="206" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Tangente in (1, 0): sta sempre sotto</text>
  </svg>
  <div class="visual-caption">Figura 2 — Le due disuguaglianze chiave di tangenza ($e^x \ge x + 1$ e $\ln x \le x - 1$), l'una simmetrica dell'altra rispetto alla bisettrice $y = x$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Tentare di risolvere algebricamente equazioni miste trascendenti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> applicare $\ln$ a $e^x + x = 2$ scrivendo $x + \ln x = \ln 2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il logaritmo non si distribuisce sulla somma! Non esiste alcuna formula elementare per ricavare $x$ da equazioni che mescolano polinomi ed esponenziali/logaritmi.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riscrivi come $e^x = 2 - x$ e applica subito il metodo grafico (cercando intersezioni, monotonia opposta e valori in punti semplici).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Perdere una soluzione quando un'esponenziale incrocia una parabola</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> notare solo $x = 2$ e $x = 4$ in $2^x = x^2$ e concludere che ci sono «$2$ soluzioni reali».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> anche per $x \lt 0$ le due curve si incontrano! In $x = 0$ si ha $2^0 = 1 \gt 0 = 0^2$, mentre in $x = -1$ si ha $2^{-1} = \frac{1}{2} \lt 1 = (-1)^2$: esiste una <strong>terza</strong> soluzione negativa ($x \approx -0{,}77$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre il comportamento in entrambi i rami ($x \lt 0$ e $x \gt 0$) e negli estremi $x \to \pm\infty$ per non perdere intersezioni!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare i punti sul bordo nei sistemi misti (es. tangenza in $(1, 0)$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> nel sistema $\{x^2 + y^2 = 1,\; y = \ln x\}$, contare solo l'intersezione nel IV quadrante dimenticando $(1, 0)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> uno schizzo frettoloso può far passare $\ln x$ appena fuori da $(1, 0)$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sostituisci sempre i punti notevoli ($x = 0, 1, -1$) in <em>entrambe</em> le equazioni del sistema!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare la gerarchia asintotica ($\ln x \ll x^\alpha \ll a^x$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> pensare che $y = 100x$ superi per sempre $y = 2^x$ perché per $x = 1, 2, 3$ vale $100x \gt 2^x$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un'esponenziale con base $\gt 1$ raggiunge e supera qualunque funzione lineare o polinomiale (qui già per $x = 10$: $2^{10} = 1024 \gt 1000 = 100 \cdot 10$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda sempre che per $x \to +\infty$, $\log_a x \ll x^\alpha \ll a^x$: l'esponenziale vince sempre!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Per equazioni miste non risolvibili algebricamente, riscrivi come $f(x) = g(x)$ e conta le <strong>intersezioni grafiche</strong>.</li>
    <li><strong>Unicità:</strong> una funzione strettamente crescente e una strettamente decrescente si incontrano in <strong>al più 1 punto</strong>.</li>
    <li><strong>Localizzazione:</strong> se due curve continue si scambiano di posto tra $a$ e $b$, esiste almeno una soluzione in $(a, b)$.</li>
    <li>Disuguaglianze chiave: <strong>$e^x \ge x + 1$</strong> ($\forall x \in \mathbb{R}$) e <strong>$\ln x \le x - 1$</strong> ($\forall x \gt 0$).</li>
    <li>Gerarchia asintotica per $x \to +\infty$ ($a \gt 1, \alpha \gt 0$): <strong>$\log_a x \ll x^\alpha \ll a^x$</strong>.</li>
    <li>Al TOLC-I abbina sempre l'intuizione grafica al controllo rapido dei punti notevoli ($0, \pm 1, e$), dei domini e delle parentesi tonde/quadre.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Stabilisci quante soluzioni reali possiede ciascuna delle seguenti equazioni usando il metodo grafico: (a) $e^x = -x$; (b) $\ln x = -x + 1$; (c) $2^x = x + 1$.</p>`,
      answer: String.raw`(a) $1$ soluzione (in $(-1, 0)$); (b) $1$ soluzione ($x = 1$); (c) $2$ soluzioni ($x = 0$ e $x = 1$).`,
      solution: String.raw`
<ol>
  <li><strong>(a) $e^x = -x$:</strong> $e^x$ strettamente crescente, $-x$ strettamente decrescente $\implies$ al più 1 soluzione. In $x = -1$: $e^{-1} \lt 1$; in $x = 0$: $e^0 = 1 \gt 0$. Dunque esattamente <strong>1 soluzione</strong> in $(-1, 0)$.</li>
  <li><strong>(b) $\ln x = -x + 1$:</strong> crescente vs decrescente su $(0, +\infty)$ $\implies$ al più 1 soluzione. Verificando $x = 1$: $\ln 1 = 0 = -1 + 1$! Unica soluzione esatta <strong>$x = 1$</strong>.</li>
  <li><strong>(c) $2^x = x + 1$:</strong> sostituendo si trovano subito $x = 0$ ($2^0 = 1 = 0+1$) e $x = 1$ ($2^1 = 2 = 1+1$). Poiché $2^x$ è strettamente convessa e $x + 1$ è una retta, una retta può tagliare una curva strettamente convessa in <strong>al più 2 punti</strong>! Dunque esattamente <strong>2 soluzioni</strong>: $x = 0$ e $x = 1$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Senza eseguire calcoli complicati, usa le due disuguaglianze notevoli ($e^x \ge x + 1$ e $\ln x \le x - 1$) per stabilire il numero esatto di soluzioni reali di: (a) $e^x = x$; (b) $\ln x = x$.</p>`,
      answer: String.raw`(a) Nessuna soluzione ($\varnothing$); (b) Nessuna soluzione ($\varnothing$).`,
      solution: String.raw`
<ol>
  <li><strong>(a) $e^x = x$:</strong> poiché $e^x \ge x + 1 \gt x$ per <em>ogni</em> $x \in \mathbb{R}$, il grafico di $e^x$ sta sempre strettamente sopra la bisettrice $y = x$: <strong>$0$ soluzioni reali</strong>!</li>
  <li><strong>(b) $\ln x = x$:</strong> poiché $\ln x \le x - 1 \lt x$ per <em>ogni</em> $x \gt 0$, il grafico di $\ln x$ sta sempre strettamente sotto la bisettrice $y = x$: <strong>$0$ soluzioni reali</strong>!</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina il dominio naturale e studia il segno della funzione $f(x) = \dfrac{e^x - 1}{\ln(x + 2)}$.</p>`,
      answer: String.raw`$D_f = (-2, -1) \cup (-1, +\infty)$; $f(x) \gt 0$ per $x \in (-2, -1) \cup (0, +\infty)$; $f(x) = 0$ per $x = 0$; $f(x) \lt 0$ per $x \in (-1, 0)$.`,
      solution: String.raw`
<ol>
  <li><strong>Dominio:</strong> $x + 2 \gt 0 \implies x \gt -2$, e $\ln(x + 2) \neq 0 \iff x + 2 \neq 1 \iff x \neq -1$. Quindi $D_f = (-2, -1) \cup (-1, +\infty)$.</li>
  <li><strong>Segno del numeratore:</strong> $e^x - 1 \gt 0 \iff e^x \gt e^0 \iff x \gt 0$ (si annulla in $x = 0$).</li>
  <li><strong>Segno del denominatore:</strong> $\ln(x + 2) \gt 0 \iff x + 2 \gt 1 \iff x \gt -1$ (negativo in $(-2, -1)$).</li>
  <li><strong>Quadro dei segni su $D_f$:</strong>
    <ul>
      <li>$-2 \lt x \lt -1$: $(-)/(-) = (+)$ ($\mathbf{f \gt 0}$);</li>
      <li>$-1 \lt x \lt 0$: $(-)/(+) = (-)$ ($\mathbf{f \lt 0}$);</li>
      <li>$x = 0$: $\mathbf{f = 0}$;</li>
      <li>$x \gt 0$: $(+)/(+) = (+)$ ($\mathbf{f \gt 0}$).</li>
    </ul>
  </li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Quante soluzioni reali possiede il sistema misto $\begin{cases} y = x^2 - 1 \\ y = \left(\dfrac{1}{2}\right)^x \end{cases}$?</p>`,
      answer: String.raw`$3$ soluzioni reali: $x_1 \in (-3{,}5,\, -3{,}4)$, $x_2 = -3$ e $x_3 \in (1, 2)$.`,
      solution: String.raw`
<ol>
  <li>$f(x) = x^2 - 1$: parabola rivolta verso l'alto, vertice $(0, -1)$, zeri in $\pm 1$, tende a $+\infty$ per $x \to \pm\infty$.</li>
  <li>$g(x) = \left(\frac{1}{2}\right)^x = 2^{-x}$: sempre $\gt 0$, decrescente, passa per $(0, 1)$, tende a $+\infty$ per $x \to -\infty$ e a $0^+$ per $x \to +\infty$.</li>
  <li>Confrontiamo i valori nei punti chiave:
    <ul>
      <li><strong>Per $x \gt 1$:</strong> $f(1) = 0 \lt \frac{1}{2} = g(1)$ e $f(2) = 3 \gt \frac{1}{4} = g(2)$. Essendo $f$ crescente e $g$ decrescente su $(1, +\infty)$, c'è esattamente <strong>1 soluzione</strong> in $(1, 2)$ ($x_3 \approx 1{,}19$).</li>
      <li><strong>Per $x \in [-1, 1]$:</strong> $f(x) \le 0 \lt g(x)$, nessuna intersezione!</li>
      <li><strong>Per $x \lt -1$:</strong> in $x = -3$, $f(-3) = 8 = 2^3 = g(-3)$ (<strong>soluzione esatta $x_2 = -3$</strong>!). Tuttavia in $x = -3{,}2$ la parabola sta ancora leggermente <em>sopra</em> ($9{,}24 \gt 2^{3{,}2} \approx 9{,}19$), mentre in $x = -3{,}5$ l'esponenziale torna definitivamente <em>sopra</em> ($11{,}25 \lt 2^{3{,}5} \approx 11{,}31$): esiste dunque un'altra intersezione $x_1 \in (-3{,}5,\, -3{,}4)$!</li>
    </ul>
  </li>
  <li>In totale il sistema ammette <strong>$3$ soluzioni reali</strong>.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante soluzioni reali possiede il sistema $\begin{cases} \dfrac{x^2}{4} + y^2 = 1 \\ y = e^x - 1 \end{cases}$?</p>`,
      options: [
        { label: "A", text: String.raw`0` },
        { label: "B", text: String.raw`1` },
        { label: "C", text: String.raw`2` },
        { label: "D", text: String.raw`3` },
        { label: "E", text: String.raw`4` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Analizziamo le due curve:</p>
<ul>
  <li>L'ellisse $\dfrac{x^2}{4} + y^2 = 1$ è centrata nell'origine, con semiassi $a = 2$ (orizzontale) e $b = 1$ (verticale). Contiene l'origine $(0, 0)$ al suo <strong>interno</strong>!</li>
  <li>La curva $y = e^x - 1$ è definita su tutto $\mathbb{R}$, strettamente crescente, ha asintoto orizzontale $y = -1$ per $x \to -\infty$, passa esattamente per l'origine <strong>$(0, 0)$</strong> e tende a $+\infty$ per $x \to +\infty$.</li>
</ul>
<p>Poiché la curva continua passa per $(0, 0)$ (punto interno all'ellisse) e per $x \to -\infty$ resta sempre strettamente <em>sopra</em> $y = -1$ (raggiungendo $x = -2$ con $y = e^{-2} - 1 \in (-1, 0)$, quindi uscendo a sinistra dell'ellisse), mentre per $x \to +\infty$ tende a $+\infty$ (uscendo in alto a destra nel I quadrante), essa taglia il contorno dell'ellisse esattamente <strong>1 volta nel III quadrante</strong> e <strong>1 volta nel I quadrante</strong>: totale <strong>2 soluzioni reali</strong>! Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B (1 soluzione):</strong> errore di chi conta solo l'intersezione nel I quadrante dimenticando che per $x \lt 0$ la curva sta in $(-1, 0)$ ed esce dall'ellisse nel III quadrante.</li>
    <li><strong>A (0):</strong> ignora il fatto che $(0, 0)$ è interno all'ellisse.</li>
    <li><strong>D (3) ed E (4):</strong> una curva strettamente crescente che attraversa un'ellisse passando per il centro (restando nel I e III quadrante) non può rientrarvi una seconda volta.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti equazioni ammette <strong>almeno una soluzione reale negativa</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$\ln x = -x$` },
        { label: "B", text: String.raw`$e^x = x$` },
        { label: "C", text: String.raw`$2^x = x^2$` },
        { label: "D", text: String.raw`$\sqrt{x} = -x - 1$` },
        { label: "E", text: String.raw`$\log_2 x = x^2$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Eliminiamo immediatamente A, D ed E per motivi di <strong>dominio</strong>: $\ln x$, $\sqrt{x}$ e $\log_2 x$ non sono neppure definite per $x \lt 0$! Eliminiamo B perché per $x \lt 0$ si ha $e^x \gt 0 \gt x$ (impossibile). In <strong>C</strong>, confrontiamo $2^x$ e $x^2$ per $x \lt 0$:</p>
<ul>
  <li>in $x = 0$: $2^0 = 1 \gt 0 = 0^2$ ($2^x$ sopra);</li>
  <li>in $x = -1$: $2^{-1} = \frac{1}{2} \lt 1 = (-1)^2$ ($2^x$ sotto!).</li>
</ul>
<p>Per continuità esiste certamente una soluzione reale negativa in $(-1, 0)$ (circa $x \approx -0{,}77$)! Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A, D, E:</strong> il dominio richiede $x \gt 0$ (o $x \ge 0$), rendendo immediatamente impossibili le soluzioni negative.</li>
    <li><strong>B:</strong> per ogni $x \lt 0$, $e^x$ è positivo mentre $x$ è negativo, quindi non possono mai coincidere.</li>
  </ul>
</div>
`
    }
  ]
};
