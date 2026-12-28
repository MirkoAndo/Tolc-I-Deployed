window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-02"] = {
  id: "m5-02",
  sections: {
    intro: String.raw`
<p>Le <strong>equazioni e disequazioni logaritmiche</strong> sono probabilmente la prova del nove più temuta — e al tempo stesso più facilmente padroneggiabile con il metodo giusto — dell'intera sezione Matematica del TOLC-I. Quasi tutti gli errori in questo argomento nascono da un'unica dimenticanza: <strong>non scrivere le condizioni di esistenza (C.E.) prima di applicare le proprietà dei logaritmi</strong>!</p>
<p>In questa lezione fissiamo un protocollo in tre passi a prova di errore: (1) condizioni di esistenza su <em>tutti</em> i logaritmi originali; (2) riduzione a forma elementare tramite proprietà e cambio di base (con controllo della base $a \gt 1$ vs $0 \lt a \lt 1$); (3) intersezione finale con le C.E. (o controllo diretto delle soluzioni).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Impostare correttamente le condizioni di esistenza obbligatorie fin dalla prima riga dell'esercizio.</li>
  <li>Risolvere equazioni elementari $\log_a f(x) = b$ e $\log_a f(x) = \log_a g(x)$, e ridurre equazioni più complesse a un logaritmo unico o a una sostituzione $t = \log_a x$.</li>
  <li>Risolvere disequazioni logaritmiche impostando il <strong>sistema completo</strong> tra C.E. e disuguaglianza tra gli argomenti (conservando o invertendo il verso secondo la base!).</li>
  <li>Gestire equazioni e disequazioni con basi diverse (cambio di base) e con logaritmi di logaritmi.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 3.1 (domini e sistemi di disequazioni), 4.3 (funzioni logaritmiche, proprietà, cambio di base) e 5.1 (equazioni e disequazioni esponenziali).</p>
`,
    theory: String.raw`
<h3>1. La regola aurea: le C.E. vanno scritte PRIMA di tutto!</h3>
<p>Quando applichiamo proprietà come $\log_a f(x) + \log_a g(x) = \log_a\big(f(x)g(x)\big)$, l'espressione risultante può essere definita anche per valori di $x$ in cui $f(x) \lt 0$ e $g(x) \lt 0$ (il loro prodotto è positivo!), mentre nell'equazione <strong>originale</strong> entrambi i logaritmi non esistono! Per questo motivo le C.E. vanno <strong>sempre</strong> scritte guardando l'equazione di partenza:</p>
$$\text{Per ogni } \log_{a_i}\big(A_i(x)\big) \text{ presente nel testo originale: } \quad A_i(x) \gt 0$$
<p>(Se compare anche una base variabile $a(x)$, si aggiungono $a(x) \gt 0 \;\land\; a(x) \neq 1$.)</p>

<h3>2. Equazioni logaritmiche elementari e riducibili</h3>
<ul>
  <li><strong>Forma $\log_a f(x) = b$</strong> ($b \in \mathbb{R}$): attenzione, $b$ può essere <em>qualunque numero reale</em> (anche negativo o zero!). Per definizione di logaritmo:
    $$\log_a f(x) = b \iff f(x) = a^b$$
    Si osservi che $a^b$ è automaticamente $\gt 0$, quindi la C.E. $f(x) \gt 0$ è già soddisfatta da ogni soluzione di $f(x) = a^b$!</li>
  <li><strong>Forma $\log_a f(x) = \log_a g(x)$:</strong> si risolve il sistema:
    $$\begin{cases} f(x) \gt 0 \\ g(x) \gt 0 \\ f(x) = g(x) \end{cases}$$
    (In pratica basta verificare $f(x) \gt 0$ <em>oppure</em> $g(x) \gt 0$, perché per la terza equazione sono uguali!)</li>
  <li><strong>Riduzione a logaritmo unico:</strong> si trasformano eventuali costanti $k$ in $\log_a(a^k)$, si portano i coefficienti ad esponente ($c\log_a u = \log_a(u^c)$), si riuniscono somme e differenze in un solo logaritmo, si risolve l'equazione algebrica e infine si <strong>scartano le soluzioni fuori dalle C.E.</strong>!</li>
  <li><strong>Sostituzione $t = \log_a f(x)$:</strong> a differenza dell'esponenziale, qui <strong>$t$ può assumere QUALUNQUE valore reale ($t \in \mathbb{R}$)!</strong> Non si scarta $t \lt 0$ né $t = 0$! Le uniche C.E. riguardano l'argomento $f(x) \gt 0$.</li>
</ul>

<h3>3. Disequazioni logaritmiche: sistema obbligatorio!</h3>
<p>Nelle disequazioni logaritmiche è fondamentale costruire il <strong>sistema</strong> unendo le C.E. di <em>tutti</em> i logaritmi originali con la disuguaglianza ottenuta togliendo i logaritmi — prestando massima attenzione al valore della base $a$:</p>
<ul>
  <li><strong>Se $a \gt 1$</strong> (funzione crescente): il verso si <strong>conserva</strong>!</li>
  <li><strong>Se $0 \lt a \lt 1$</strong> (funzione decrescente): il verso si <strong>inverte</strong>!</li>
</ul>
<p>Esempio emblematico: $\log_2(x - 1) \lt 3$. Se dimentichi la C.E. ottieni $x - 1 \lt 8 \implies x \lt 9$, sbagliato! Il sistema corretto è:</p>
$$\begin{cases} x - 1 \gt 0 & (\text{C.E.}) \\ x - 1 \lt 2^3 = 8 & (\text{verso conservato perché } 2 \gt 1) \end{cases} \implies 1 \lt x \lt 9.$$
<p><em>Trucco prezioso:</em> quando vedi $\log_{1/2} u$, puoi riscriverlo subito come $-\log_2 u$ per tornare alla base $2 \gt 1$ ed evitare errori di verso!</p>

<h3>4. Logaritmi con basi diverse</h3>
<p>Se compaiono logaritmi con basi diverse (ad esempio $\log_2 x$ e $\log_4 x$, oppure $\log_2 x$ e $\log_3 x$), usa la <strong>formula del cambio di base</strong> $\log_b x = \dfrac{\log_a x}{\log_a b}$ per ricondurli tutti alla stessa base $a \gt 1$. Un caso ricorrente è $\log_{a^k} x = \dfrac{1}{k}\log_a x$ (es. $\log_4 x = \frac{1}{2}\log_2 x$, $\log_{1/2} x = -\log_2 x$).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Protocollo generale per equazioni e disequazioni logaritmiche</div>
  <ol>
    <li><strong>C.E. (prima riga!):</strong> imponi strettamente positivo ($A_i(x) \gt 0$) l'argomento di ogni logaritmo presente nel testo originale.</li>
    <li><strong>Riduzione:</strong> porta tutto alla stessa base (eventualmente con cambio di base), applica le proprietà dei logaritmi o la sostituzione $t = \log_a f(x) \in \mathbb{R}$.</li>
    <li><strong>Inversione e intersezione:</strong> togli il logaritmo rispettando il verso (conservato per $a \gt 1$, invertito per $0 \lt a \lt 1$) e <strong>interseca</strong> il risultato con le C.E. iniziali.</li>
  </ol>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Differenza chiave tra sostituzione esponenziale e logaritmica</div>
  <ul>
    <li>Esponenziale: $t = a^x \implies$ vincolo <strong>$t \gt 0$</strong> (scarti $t \le 0$).</li>
    <li>Logaritmica: $t = \log_a x \implies$ <strong>$t \in \mathbb{R}$</strong> (accetti <em>tutti</em> i $t$ reali, anche negativi o nulli! L'unica restrizione è sull'argomento $x \gt 0$).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Forma elementare ($a \gt 0, a \neq 1$)</th>
        <th>Base $a \gt 1$ (crescente)</th>
        <th>Base $0 \lt a \lt 1$ (decrescente)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$\log_a f(x) = b$ ($b \in \mathbb{R}$)</td>
        <td colspan="2">$f(x) = a^b$ &nbsp;(la C.E. $f(x) \gt 0$ è già soddisfatta perché $a^b \gt 0$)</td>
      </tr>
      <tr>
        <td>$\log_a f(x) = \log_a g(x)$</td>
        <td colspan="2">$f(x) = g(x)$ con $f(x) \gt 0$ (e quindi automaticamente $g(x) \gt 0$)</td>
      </tr>
      <tr>
        <td>$\log_a f(x) \gt b$</td>
        <td>$f(x) \gt a^b$ &nbsp;(già $\gt 0$!)</td>
        <td>$0 \lt f(x) \lt a^b$ &nbsp;(<strong>C.E. indispensabile!</strong>)</td>
      </tr>
      <tr>
        <td>$\log_a f(x) \lt b$</td>
        <td>$0 \lt f(x) \lt a^b$ &nbsp;(<strong>C.E. indispensabile!</strong>)</td>
        <td>$f(x) \gt a^b$ &nbsp;(già $\gt 0$!)</td>
      </tr>
      <tr>
        <td>$\log_a f(x) \gt \log_a g(x)$</td>
        <td>$\begin{cases} g(x) \gt 0 \\ f(x) \gt g(x) \end{cases}$</td>
        <td>$\begin{cases} f(x) \gt 0 \\ f(x) \lt g(x) \end{cases}$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Identità rapide per uniformare le basi</div>
  $$\log_{a^k} x = \frac{1}{k}\log_a x, \qquad \log_{1/a} x = -\log_a x, \qquad \log_a(x^k) = k\log_a x \;(x \gt 0)$$
  <p>Nota sul sistema minimo: se $a \gt 1$ e hai $\log_a f(x) \gt \log_a g(x)$, imponendo $f(x) \gt g(x) \gt 0$ resta automaticamente garantito anche $f(x) \gt 0$ (perché è più grande del più piccolo, che è già positivo!). Comunque scrivere sempre tutte le C.E. iniziali non sbaglia mai!</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione 1 — Perché $\log_2(x - 1) + \log_2(x - 3) = 3$ genera una soluzione estranea</div>
  <p>Se applichiamo la proprietà della somma otteniamo $\log_2[(x - 1)(x - 3)] = 3$, da cui $(x - 1)(x - 3) = 8 \implies x^2 - 4x - 5 = 0 \implies (x - 5)(x + 1) = 0$.</p>
  <p>Otteniamo due candidati: $x_1 = 5$ e $x_2 = -1$. Perché $x_2 = -1$ compare pur essendo sbagliato? Perché per $x = -1$ si ha $x - 1 = -2$ e $x - 3 = -4$, e il loro <em>prodotto</em> $(-2)(-4) = +8$ è positivo, ingannando l'equazione trasformata! Tuttavia, nell'equazione <strong>originale</strong> compaiono $\log_2(-2)$ e $\log_2(-4)$, entrambi inesistenti in $\mathbb{R}$. Le C.E. iniziali ($x \gt 1 \land x \gt 3 \iff x \gt 3$) eliminano immediatamente $x_2 = -1$, lasciando la sola soluzione vera $x = 5$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Motivazione 2 — Perché $\log_a f(x) \lt b$ (con $a \gt 1$) impone $0 \lt f(x) \lt a^b$</div>
  <p>Poiché $a \gt 1$, la funzione esponenziale $t \mapsto a^t$ è strettamente crescente e trasforma $\log_a f(x) \lt b$ in $f(x) \lt a^b$. Tuttavia, affinché $\log_a f(x)$ esista in $\mathbb{R}$, occorre anche $f(x) \gt 0$. Combinando $f(x) \gt 0$ e $f(x) \lt a^b$ (dove $a^b \gt 0$ sempre) si ottiene necessariamente la doppia limitazione $0 \lt f(x) \lt a^b$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Equazione con proprietà dei logaritmi e controllo C.E.</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi $\log_3(x + 2) + \log_3(x - 6) = 2$.</p>
    <ol class="step-list">
      <li><strong>Condizioni di esistenza (subito!):</strong>
      $$\begin{cases} x + 2 \gt 0 \\ x - 6 \gt 0 \end{cases} \iff \begin{cases} x \gt -2 \\ x \gt 6 \end{cases} \implies \text{C.E.: } x \gt 6.$$</li>
      <li>Applichiamo la proprietà del prodotto e riscriviamo $2 = \log_3 9$:
      $$\log_3\big[(x + 2)(x - 6)\big] = \log_3 9 \implies (x + 2)(x - 6) = 9.$$</li>
      <li>Sviluppiamo l'equazione di secondo grado:
      $$x^2 - 4x - 12 = 9 \implies x^2 - 4x - 21 = 0 \implies (x - 7)(x + 3) = 0.$$</li>
      <li>Candidati: $x_1 = 7$ e $x_2 = -3$. Confrontiamo con le C.E. ($x \gt 6$): $x_2 = -3$ viene <strong>scartata</strong>!</li>
      <li>Unica soluzione accettabile: <strong>$x = 7$</strong>. (Verifica: $\log_3 9 + \log_3 1 = 2 + 0 = 2$!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Disequazione con base compresa tra $0$ e $1$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi la disequazione $\log_{1/2}(2x - 1) \gt \log_{1/2}(x + 3)$.</p>
    <ol class="step-list">
      <li><strong>C.E. originali:</strong> $2x - 1 \gt 0 \implies x \gt \frac{1}{2}$, e $x + 3 \gt 0 \implies x \gt -3$. Intersezione: $x \gt \frac{1}{2}$.</li>
      <li>Poiché la base è $\dfrac{1}{2} \in (0, 1)$, passando agli argomenti <strong>invertiamo il verso</strong>:
      $$2x - 1 \lt x + 3 \implies x \lt 4.$$</li>
      <li>Mettiamo a sistema le C.E. con la disuguaglianza:
      $$\begin{cases} x \gt \frac{1}{2} \\ x \lt 4 \end{cases} \implies \frac{1}{2} \lt x \lt 4.$$</li>
      <li>Soluzione: $\left(\dfrac{1}{2}, 4\right)$. (Verifica con $x = 1$: $\log_{1/2}(1) = 0 \gt -2 = \log_{1/2}(4)$, vero!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Equazione con sostituzione $t = \log_2 x$ e basi diverse</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina tutte le soluzioni reali di $(\log_2 x)^2 - \log_4(x^2) - 3 = 0$.</p>
    <ol class="step-list">
      <li><strong>C.E.:</strong> da $\log_2 x$ segue <strong>$x \gt 0$</strong> (che rende definito anche $\log_4(x^2)$).</li>
      <li><strong>Uniformiamo le basi:</strong> poiché $x \gt 0$, applichiamo $\log_4(x^2) = 2\log_4 x = 2 \cdot \dfrac{1}{2}\log_2 x = \log_2 x$!</li>
      <li>Poniamo $t = \log_2 x$ (<strong>nessuna restrizione su $t$</strong>: $t \in \mathbb{R}$!):
      $$t^2 - t - 3 = 0 \implies t = \frac{1 \pm \sqrt{1 + 12}}{2} = \frac{1 \pm \sqrt{13}}{2}.$$</li>
      <li>Poiché $t \in \mathbb{R}$ accetta anche il valore negativo $t_2 = \frac{1 - \sqrt{13}}{2} \approx -1{,}30$, torniamo a $x = 2^t$:
      $$x_1 = 2^{(1 + \sqrt{13})/2}, \qquad x_2 = 2^{(1 - \sqrt{13})/2}.$$
      <strong>Entrambe</strong> sono strettamente positive (essendo potenze di $2$!), quindi entrambe accettabili!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 235" width="640" height="235" role="img" aria-label="Schema grafico della disequazione log_2(x - 1) minore di 3 che mostra l'importanza dell'asintoto x = 1 e dell'intersezione in x = 9">
    <!-- Griglia (O in 70, 178; x:1u=48px fino a x=10->550; y:1u=34px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="118" y1="22" x2="118" y2="212"></line>
      <line x1="166" y1="22" x2="166" y2="212"></line>
      <line x1="214" y1="22" x2="214" y2="212"></line>
      <line x1="262" y1="22" x2="262" y2="212"></line>
      <line x1="310" y1="22" x2="310" y2="212"></line>
      <line x1="358" y1="22" x2="358" y2="212"></line>
      <line x1="406" y1="22" x2="406" y2="212"></line>
      <line x1="454" y1="22" x2="454" y2="212"></line>
      <line x1="502" y1="22" x2="502" y2="212"></line>
      <line x1="550" y1="22" x2="550" y2="212"></line>
      <line x1="60" y1="144" x2="574" y2="144"></line>
      <line x1="60" y1="110" x2="574" y2="110"></line>
      <line x1="60" y1="76" x2="574" y2="76"></line>
      <line x1="60" y1="42" x2="574" y2="42"></line>
    </g>

    <!-- Fascia soluzione (1, 9) -> x in [118, 502] -->
    <rect x="118" y="24" width="384" height="186" fill="rgba(63, 185, 80, 0.08)"></rect>

    <!-- Assi -->
    <line x1="54" y1="178" x2="584" y2="178" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="592,178 581,172 581,184" fill="#c9d1d9"></polygon>
    <text x="598" y="183" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">x</text>

    <line x1="70" y1="216" x2="70" y2="20" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="70,12 64,23 76,23" fill="#c9d1d9"></polygon>
    <text x="80" y="20" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">y</text>

    <!-- Asintoto verticale C.E.: x = 1 -> px = 118 -->
    <line x1="118" y1="22" x2="118" y2="212" stroke="#f78166" stroke-width="2" stroke-dasharray="6,4"></line>
    <text x="112" y="40" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="end">C.E.: x &gt; 1</text>

    <!-- Retta orizzontale y = 3 -> py = 76 -->
    <line x1="60" y1="76" x2="574" y2="76" stroke="#e3b341" stroke-width="1.8" stroke-dasharray="6,4"></line>
    <text x="576" y="71" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="end">y = 3</text>

    <!-- Curva y = log_2(x - 1): x=1.5(-1), 2(0), 3(1), 5(2), 9(3), 10(3.17) -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.7" stroke-linecap="round"
      points="142,212 166,178 214,144 310,110 502,76 550,70.2"></polyline>
    <text x="415" y="106" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff">y = log₂(x − 1)</text>

    <!-- Intersezione (9, 3) -->
    <circle cx="502" cy="76" r="5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="502" y="64" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">(9, 3)</text>

    <!-- Segmento soluzione sull'asse x -->
    <line x1="118" y1="178" x2="502" y2="178" stroke="#3fb950" stroke-width="5.5" opacity="0.75"></line>
    <circle cx="118" cy="178" r="5" fill="#161b22" stroke="#3fb950" stroke-width="2.2"></circle>
    <circle cx="502" cy="178" r="5" fill="#161b22" stroke="#3fb950" stroke-width="2.2"></circle>

    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="118" y="196" fill="#3fb950" font-weight="700">1</text>
      <text x="166" y="196">2</text>
      <text x="310" y="196">5</text>
      <text x="502" y="196" fill="#3fb950" font-weight="700">9</text>
    </g>
    <text x="310" y="224" font-family="system-ui, sans-serif" font-size="11.8" font-weight="700" fill="#3fb950" text-anchor="middle">Soluzione: 1 &lt; x &lt; 9 (arrestata dall'asintoto x = 1!)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Interpretazione grafica della disequazione $\log_2(x - 1) \lt 3$: la soluzione si ferma obbligatoriamente all'asintoto verticale $x = 1$ (C.E.).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare le condizioni di esistenza nelle disequazioni logaritmiche</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\ln(x - 2) \lt 0 \implies x - 2 \lt 1 \implies x \lt 3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> valori come $x = 0$ o $x = 2$ non appartengono al dominio di $\ln(x - 2)$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi sempre il sistema $\{x - 2 \gt 0,\; x - 2 \lt 1\}$, ottenendo la soluzione corretta <strong>$2 \lt x \lt 3$</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scartare $t \le 0$ nella sostituzione $t = \log_a x$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $(\ln x)^2 - \ln x - 2 = 0$, trovare $t_1 = 2, t_2 = -1$ e scartare $t_2 = -1$ «perché il logaritmo non può essere negativo».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> confonde l'esponenziale con il logaritmo! Il logaritmo può assumere qualsiasi valore reale: $\ln x = -1$ ha l'ottima soluzione positiva $x = e^{-1} = \frac{1}{e} \gt 0$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> in $t = \log_a x$, accetta <strong>sempre</strong> tutte le radici reali di $t$ e convertile in $x = a^t$ (che sarà sempre positiva!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare le C.E. di $\log_a(x) + \log_a(x-2)$ con quelle di $\log_a[x(x-2)]$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> porre $x(x - 2) \gt 0 \iff x \lt 0 \;\lor\; x \gt 2$ come C.E. di $\log_a x + \log_a(x - 2) = 1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le C.E. vanno calcolate sull'equazione <em>originale</em>, dove $x \gt 0$ e $x - 2 \gt 0$ devono valere separatamente ($\implies x \gt 2$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi sempre le C.E. prima di fare <em>qualsiasi</em> trasformazione algebrica.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Non invertire il verso per basi $0 \lt a \lt 1$ (o non cambiare base)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\log_{1/3}(x) \gt 2 \implies x \gt \left(\frac{1}{3}\right)^2 = \frac{1}{9}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la base $\frac{1}{3}$ è compresa tra $0$ e $1$ (funzione decrescente!): ad es. per $x = 1 \gt \frac{1}{9}$ si ha $\log_{1/3}(1) = 0 \ngtr 2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> inverti il verso e aggiungi la C.E.: $0 \lt x \lt \frac{1}{9}$ (oppure riscrivi $-\log_3 x \gt 2 \iff \log_3 x \lt -2 \iff 0 \lt x \lt 3^{-2} = \frac{1}{9}$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Regola n. 1:</strong> scrivi sempre le C.E. ($A_i(x) \gt 0$) sull'espressione <em>originale</em> prima di applicare qualsiasi proprietà dei logaritmi.</li>
    <li>Equazioni: $\log_a f(x) = b \iff f(x) = a^b$; $\log_a f(x) = \log_a g(x) \iff \{f(x) = g(x),\; f(x) \gt 0\}$.</li>
    <li>Sostituzione $t = \log_a x$: accetta <strong>tutti</strong> i $t \in \mathbb{R}$ (anche negativi e zero!), poi ricava $x = a^t \gt 0$.</li>
    <li>Disequazioni: sistema <strong>obbligatorio</strong> tra C.E. e disuguaglianza; conserva il verso se $a \gt 1$, inverti il verso se $0 \lt a \lt 1$.</li>
    <li>Per uniformare basi diverse: $\log_{a^k} x = \frac{1}{k}\log_a x$, $\log_{1/a} x = -\log_a x$, $\log_b x = \frac{\ln x}{\ln b}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi le seguenti equazioni logaritmiche: (a) $\log_2(3x - 5) = 4$; (b) $\ln(x^2 - 3) = \ln(2x)$; (c) $\log_5(x) + \log_5(x - 4) = 1$.</p>`,
      answer: String.raw`(a) $x = 7$; (b) $x = 3$ ($-1$ scartata); (c) $x = 5$ ($-1$ scartata).`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> $3x - 5 = 2^4 = 16 \implies 3x = 21 \implies x = 7$. (C.E. automaticamente verificata.)</li>
  <li><strong>(b)</strong> C.E.: $x^2 - 3 \gt 0 \;\land\; 2x \gt 0 \implies x \gt \sqrt{3}$. Equazione: $x^2 - 2x - 3 = 0 \iff (x - 3)(x + 1) = 0$. Scartiamo $x = -1$; unica soluzione <strong>$x = 3$</strong>.</li>
  <li><strong>(c)</strong> C.E.: $x \gt 0 \;\land\; x \gt 4 \implies x \gt 4$. Equazione: $\log_5[x(x - 4)] = \log_5 5 \implies x^2 - 4x - 5 = 0 \iff (x - 5)(x + 1) = 0$. Scartiamo $x = -1$; unica soluzione <strong>$x = 5$</strong>.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi le seguenti disequazioni logaritmiche: (a) $\log_3(x + 1) \le 2$; (b) $\log_{1/2}(x - 3) \ge -1$.</p>`,
      answer: String.raw`(a) $-1 \lt x \le 8$; (b) $3 \lt x \le 5$.`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> Sistema con C.E. e verso conservato ($3 \gt 1$):
  $$\begin{cases} x + 1 \gt 0 \\ x + 1 \le 3^2 = 9 \end{cases} \implies -1 \lt x \le 8.$$</li>
  <li><strong>(b)</strong> Sistema con C.E. e verso <strong>invertito</strong> ($\frac{1}{2} \in (0, 1)$):
  $$\begin{cases} x - 3 \gt 0 \\ x - 3 \le (1/2)^{-1} = 2 \end{cases} \implies 3 \lt x \le 5.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi l'equazione $(\ln x)^2 - 3\ln x + 2 = 0$ e determina la somma e il prodotto delle sue soluzioni reali.</p>`,
      answer: String.raw`$x_1 = e$, $x_2 = e^2$; somma $e + e^2$, prodotto $e^3$.`,
      solution: String.raw`
<ol>
  <li>C.E.: $x \gt 0$.</li>
  <li>Poniamo $t = \ln x$ ($t \in \mathbb{R}$): $t^2 - 3t + 2 = 0 \iff (t - 1)(t - 2) = 0 \implies t_1 = 1,\; t_2 = 2$.</li>
  <li>Tornando a $x$: $\ln x = 1 \implies x_1 = e$; $\ln x = 2 \implies x_2 = e^2$. Entrambe sono positive e accettabili.</li>
  <li>Somma: $e + e^2$; prodotto: $e \cdot e^2 = e^3$. (<em>Nota furba:</em> il prodotto delle soluzioni è sempre $a^{t_1 + t_2} = e^{-b/A} = e^3$!)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi la disequazione $\log_2(x - 1) + \log_2(x + 1) \le 3$.</p>`,
      answer: String.raw`$1 \lt x \le 3$, ossia $(1, 3]$.`,
      solution: String.raw`
<ol>
  <li><strong>C.E. originali:</strong> $x - 1 \gt 0 \;\land\; x + 1 \gt 0 \implies x \gt 1$.</li>
  <li>Riduciamo a un solo logaritmo: $\log_2\big[(x - 1)(x + 1)\big] \le 3 \implies \log_2(x^2 - 1) \le \log_2 8$.</li>
  <li>Essendo $2 \gt 1$ conserviamo il verso:
  $$x^2 - 1 \le 8 \implies x^2 \le 9 \implies -3 \le x \le 3.$$</li>
  <li>Intersechiamo $[-3, 3]$ con la C.E. $x \gt 1$: si ottiene <strong>$(1, 3]$</strong>.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'insieme delle soluzioni reali della disequazione $\log_{1/3}(x^2 - 2x) \ge -1$?</p>`,
      options: [
        { label: "A", text: String.raw`$[-1, 3]$` },
        { label: "B", text: String.raw`$[-1, 0) \cup (2, 3]$` },
        { label: "C", text: String.raw`$(-\infty, -1] \cup [3, +\infty)$` },
        { label: "D", text: String.raw`$(0, 2)$` },
        { label: "E", text: String.raw`$(-1, 0) \cup (2, 3)$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Impostiamo il sistema con la C.E. e la disuguaglianza invertita (poiché $\frac{1}{3} \in (0, 1)$ e $\left(\frac{1}{3}\right)^{-1} = 3$):</p>
$$\begin{cases} x^2 - 2x \gt 0 & (\text{C.E.}) \\ x^2 - 2x \le 3 & (\text{verso invertito}) \end{cases}$$
<ul>
  <li>Prima: $x(x - 2) \gt 0 \iff x \lt 0 \;\lor\; x \gt 2$.</li>
  <li>Seconda: $x^2 - 2x - 3 \le 0 \iff (x - 3)(x + 1) \le 0 \iff -1 \le x \le 3$.</li>
</ul>
<p>Intersecando $[-1, 3]$ con $(-\infty, 0) \cup (2, +\infty)$ si ottiene <strong>$[-1, 0) \cup (2, 3]$</strong>! Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($[-1, 3]$):</strong> dimentica la C.E. $x^2 - 2x \gt 0$, includendo l'intervallo $[0, 2]$ dove il logaritmo non esiste!</li>
    <li><strong>C:</strong> non inverte il verso della disequazione per base $\frac{1}{3} \in (0, 1)$.</li>
    <li><strong>D ($(0, 2)$):</strong> è proprio la zona <em>vietata</em> dalla C.E.</li>
    <li><strong>E:</strong> esclude erroneamente gli estremi $-1$ e $3$ nonostante il simbolo $\ge$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante soluzioni reali distinte ha l'equazione $\log_2(x^2) = 4$?</p>`,
      options: [
        { label: "A", text: String.raw`Nessuna` },
        { label: "B", text: String.raw`Esattamente 1 ($x = 4$)` },
        { label: "C", text: String.raw`Esattamente 2 ($x = -4$ e $x = 4$)` },
        { label: "D", text: String.raw`Esattamente 1 ($x = 8$)` },
        { label: "E", text: String.raw`Esattamente 2 ($x = -8$ e $x = 8$)` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>La C.E. è $x^2 \gt 0 \iff x \neq 0$ (quindi i numeri negativi sono <strong>ammessi</strong>!). Per definizione di logaritmo:</p>
$$x^2 = 2^4 = 16 \implies x = \pm 4.$$
<p>Entrambi soddisfano $x \neq 0$ (infatti $\log_2((-4)^2) = \log_2 16 = 4$!). Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B (solo $x = 4$):</strong> trappola famosissima di chi scrive $2\log_2 x = 4$ dimenticando il valore assoluto ($2\log_2 |x| = 4$) e perde $x = -4$!</li>
    <li><strong>D ed E ($\pm 8$):</strong> errore di calcolo $2^4 = 8$ invece di $16$, oppure $x = 2 \cdot 4 = 8$.</li>
  </ul>
</div>
`
    }
  ]
};
