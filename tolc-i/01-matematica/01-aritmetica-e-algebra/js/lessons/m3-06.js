window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-06"] = {
  id: "m3-06",
  sections: {
    intro: String.raw`
<p><strong>[Integrazione essenziale TOLC-I]</strong> Le <strong>frazioni algebriche</strong> sono il ponte indispensabile tra le scomposizioni di polinomi (Lezione 3.5) e le equazioni/disequazioni razionali fratte (Lezioni 5.3 e 5.4). Nel TOLC-I compaiono spessissimo quesiti del tipo «l'espressione $\frac{x^2 - 4}{x^2 - 2x}$ è equivalente a...» con un distrattore che dimentica la <strong>condizione di esistenza $x \neq 2$</strong>!</p>
<p>Proprio questo è il cuore concettuale della lezione: <em>due frazioni algebriche possono avere la stessa formula semplificata ma domini diversi</em>, quindi le condizioni di esistenza vanno sempre determinate <strong>prima di qualsiasi semplificazione</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Determinare con sicurezza le condizioni di esistenza (CE) di qualsiasi frazione algebrica scomponendo tutti i denominatori.</li>
  <li>Semplificare frazioni algebriche tramite fattorizzazione, evitando l'errore di semplificare addendi.</li>
  <li>Eseguire somma, differenza, moltiplicazione, divisione ed elevamento a potenza tra frazioni algebriche (inclusa la gestione dei segni e delle frazioni doppie).</li>
  <li>Aggiornare correttamente le CE quando si esegue una <strong>divisione</strong> (che trasforma il numeratore del divisore in un denominatore!).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede operazioni con le frazioni numeriche (Lezione 1.4) e scomposizione completa di polinomi (Lezione 3.5).</p>
`,
    theory: String.raw`
<h3>1. Che cos'è una frazione algebrica e perché le CE vengono PRIMA di tutto</h3>
<p>Una <strong>frazione algebrica</strong> è il quoziente $\dfrac{A(x)}{B(x)}$ di due polinomi $A(x)$ e $B(x)$ con $B(x)$ non identicamente nullo. Come in aritmetica, non è lecito dividere per zero: dunque la frazione ha significato solo per i valori reali delle variabili che rendono <strong>$B(x) \neq 0$</strong>.</p>
<p>Considera l'esempio fondamentale: $\dfrac{x^2 - 9}{x - 3}$. Scomponendo il numeratore otteniamo $\dfrac{(x - 3)(x + 3)}{x - 3}$. Possiamo semplificare il fattore $(x - 3)$ e ottenere $x + 3$? <strong>Sì, ma soltanto per $x \neq 3$!</strong> Infatti, sostituendo $x = 3$ nella frazione originaria otteniamo $\frac{0}{0}$ (privo di significato), mentre in $x + 3$ otteniamo $6$. Per questo le CE si determinano sempre all'inizio, sulla frazione <em>non ancora semplificata</em>.</p>

<h3>2. Semplificazione: scomporre prima, cancellare poi</h3>
<p>La regola d'oro delle frazioni algebriche è semplicissima ma inderogabile: <strong>si semplificano solo fattori comuni, mai addendi</strong>. In $\frac{x + 2}{x}$ non puoi cancellare la $x$; in $\frac{2(x + 1)}{x + 1}$ puoi cancellare l'intero binomio $(x + 1)$ (con $x \neq -1$). Per questo il primo passo è sempre fattorizzare completamente numeratori e denominatori.</p>

<h3>3. Operazioni e trappola del quoziente</h3>
<ul>
  <li><strong>Addizione e sottrazione:</strong> scomponi i denominatori, trova il loro $\operatorname{mcm}$ (fattori irriducibili comuni e non comuni presi con massimo esponente), porta tutte le frazioni allo stesso denominatore e somma i numeratori (attenzione al segno $-$ davanti a una frazione: cambia segno a <em>tutto</em> il numeratore!).</li>
  <li><strong>Moltiplicazione:</strong> scomponi tutto, imponi le CE di tutti i denominatori, semplifica a croce i fattori comuni e moltiplica ciò che resta.</li>
  <li><strong>Divisione:</strong> trasformala nel prodotto per la frazione reciproca $\dfrac{A}{B} : \dfrac{C}{D} = \dfrac{A}{B} \cdot \dfrac{D}{C}$. <em>Attenzione alle CE!</em> Devi escludere non solo gli zeri di $B$ e di $D$, ma anche gli zeri di <strong>$C$</strong> (che diventa il nuovo denominatore dopo il ribaltamento!).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Frazione algebrica e Condizioni di Esistenza (CE)</div>
  <p>Date due espressioni polinomiali $A(x)$ e $B(x)$ (con $B$ non nullo), $\dfrac{A(x)}{B(x)}$ è una <strong>frazione algebrica</strong>. Le sue <strong>condizioni di esistenza (CE)</strong> sono l'insieme delle condizioni $B(x) \neq 0$, ossia l'esclusione di tutti gli zeri reali del denominatore.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Frazioni algebriche equivalenti</div>
  <p>Due frazioni algebriche $\dfrac{A(x)}{B(x)}$ e $\dfrac{C(x)}{D(x)}$ si dicono <strong>equivalenti</strong> (sul dominio comune in cui $B(x)\neq 0$ e $D(x)\neq 0$) se $A(x)\cdot D(x) = B(x)\cdot C(x)$. Una frazione si dice <em>irriducibile</em> se numeratore e denominatore non hanno fattori polinomiali comuni di grado $\ge 1$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — $\operatorname{mcm}$ di polinomi</div>
  <p>Dopo aver scomposto i polinomi in fattori irriducibili in $\mathbb{R}$, il loro <strong>$\operatorname{mcm}$</strong> è il prodotto di tutti i fattori distinti (comuni e non comuni), presi ciascuno con il <strong>massimo</strong> esponente con cui compare.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Regole operative sulle frazioni algebriche</div>
  <ul>
    <li><strong>Semplificazione (con $K \neq 0$):</strong> $\quad \dfrac{A \cdot K}{B \cdot K} = \dfrac{A}{B}$ $\quad$ (CE: $B \neq 0 \land K \neq 0$).</li>
    <li><strong>Cambio di segno tra fattori opposti:</strong> $\quad \dfrac{B - A}{A - B} = -1$ $\quad$ (CE: $A \neq B$).</li>
    <li><strong>Somma e differenza (CE: $B, D \neq 0$):</strong> $\quad \dfrac{A}{B} \pm \dfrac{C}{D} = \dfrac{A \cdot \frac{M}{B} \pm C \cdot \frac{M}{D}}{M}$, con $M = \operatorname{mcm}(B, D)$.</li>
    <li><strong>Prodotto (CE: $B, D \neq 0$):</strong> $\quad \dfrac{A}{B} \cdot \dfrac{C}{D} = \dfrac{A \cdot C}{B \cdot D}$.</li>
    <li><strong>Divisione (CE: $B \neq 0,\; D \neq 0,\; \mathbf{C \neq 0}$):</strong> $\quad \dfrac{A}{B} : \dfrac{C}{D} = \dfrac{A}{B} \cdot \dfrac{D}{C} = \dfrac{A \cdot D}{B \cdot C}$.</li>
    <li><strong>Potenza negativa (CE: $A \neq 0,\; B \neq 0$):</strong> $\quad \left(\dfrac{A}{B}\right)^{-n} = \left(\dfrac{B}{A}\right)^n$.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Condizioni di esistenza per denominatori notevoli</div>
  <ul>
    <li>$x^2 - a^2 \neq 0 \iff x \neq a \land x \neq -a$.</li>
    <li>$x^2 + a^2 \neq 0$ (con $a \neq 0$): <strong>sempre verificata</strong> in $\mathbb{R}$ (nessun valore da escludere!).</li>
    <li>$x(x - a) \neq 0 \iff x \neq 0 \land x \neq a$.</li>
    <li>$(x - a)^2 \neq 0 \iff x \neq a$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché $\dfrac{B - A}{A - B} = -1$ (per $A \neq B$)</div>
  <p>Raccogliamo il fattore $(-1)$ al numeratore:</p>
  $$B - A = (-1)\cdot(-B + A) = -(A - B).$$
  <p>Dividendo per $(A - B) \neq 0$ otteniamo:</p>
  $$\frac{B - A}{A - B} = \frac{-(A - B)}{A - B} = -1. \quad \square$$
  <p><em>Attenzione:</em> invece per una somma $\dfrac{B + A}{A + B} = +1$, mentre per un quadrato $(B - A)^2 = (A - B)^2$ quindi $\dfrac{(B - A)^2}{(A - B)^2} = +1$!</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché nella divisione $\frac{A}{B} : \frac{C}{D}$ serve anche $C \neq 0$</div>
  <p>Scrivendo la divisione come quoziente di due frazioni $\dfrac{A/B}{C/D}$, devono esistere sia il numeratore (che richiede $B \neq 0$) sia il denominatore (che richiede $D \neq 0$), e inoltre <strong>il divisore intero $\frac{C}{D}$ deve essere diverso da zero</strong>. Ma una frazione $\frac{C}{D}$ vale $0$ se e solo se il suo numeratore $C$ vale $0$. Pertanto occorre imporre simultaneamente $B \neq 0 \land D \neq 0 \land C \neq 0$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — CE e semplificazione con fattori opposti</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina le CE e semplifica $F(x) = \dfrac{2x - x^2}{x^2 - 4}$. Quanto vale $F(2)$?</p>
    <ol class="step-list">
      <li>Scomponiamo numeratore e denominatore:
      $$F(x) = \frac{x(2 - x)}{(x - 2)(x + 2)}.$$</li>
      <li>Imponiamo le CE <strong>prima</strong> di semplificare: $(x - 2)(x + 2) \neq 0 \iff x \neq 2 \land x \neq -2$.</li>
      <li>Riconosciamo i fattori opposti: $2 - x = -(x - 2)$. Semplifichiamo per $(x - 2)$:
      $$F(x) = \frac{-x(x - 2)}{(x - 2)(x + 2)} = -\frac{x}{x + 2} \qquad (x \neq \pm 2).$$</li>
      <li><strong>Quanto vale $F(2)$?</strong> Non esiste! Anche se l'espressione semplificata $-\frac{x}{x+2}$ darebbe $-\frac{1}{2}$ per $x=2$, il valore $x=2$ è escluso dalle CE della frazione originaria.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Somma e differenza di frazioni algebriche con mcm polinomiale</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Riduci a un'unica frazione semplificata, indicando le CE: $E = \dfrac{x + 1}{x^2 - 1} - \dfrac{1}{x - 1} + \dfrac{2}{x + 1}$.</p>
    <ol class="step-list">
      <li>Scomponiamo il primo denominatore: $x^2 - 1 = (x - 1)(x + 1)$. Le CE sono $x \neq 1 \land x \neq -1$.</li>
      <li>(Scorciatoia!) La prima frazione si semplifica già subito: $\dfrac{x+1}{(x-1)(x+1)} = \dfrac{1}{x - 1}$ (con $x \neq \pm 1$).</li>
      <li>Sostituendo: $E = \dfrac{1}{x - 1} - \dfrac{1}{x - 1} + \dfrac{2}{x + 1} = \dfrac{2}{x + 1}$ (con $x \neq \pm 1$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Espressione composta con divisione e frazione doppia</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Semplifica (precisando tutte le CE) $G = \left(\dfrac{1}{x} - \dfrac{1}{x + 2}\right) : \dfrac{2}{x^2 + 2x}$.</p>
    <ol class="step-list">
      <li>Fattorizziamo $x^2 + 2x = x(x + 2)$. I denominatori danno le CE: $x \neq 0 \land x \neq -2$. (Il numeratore del divisore è $2 \neq 0$, nessuna restrizione ulteriore.)</li>
      <li>Calcoliamo la parentesi con $\operatorname{mcm} = x(x + 2)$:
      $$\frac{(x + 2) - x}{x(x + 2)} = \frac{2}{x(x + 2)}.$$</li>
      <li>Trasformiamo la divisione in prodotto per il reciproco e semplifichiamo a croce:
      $$G = \frac{2}{x(x + 2)} \cdot \frac{x(x + 2)}{2} = 1 \qquad (\text{per } x \neq 0 \land x \neq -2).$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 185" width="700" height="185" role="img" aria-label="Flusso operativo in 5 passaggi per manipolare e semplificare frazioni algebriche">
    <text x="350" y="24" font-family="system-ui, sans-serif" font-size="14.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Protocollo sicuro in 5 passi per le frazioni algebriche</text>

    <!-- 5 step boxes -->
    <g font-family="system-ui, sans-serif" text-anchor="middle">
      <rect x="16" y="52" width="118" height="90" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
      <circle cx="75" cy="76" r="14" fill="#58a6ff"></circle>
      <text x="75" y="81" font-size="13" font-weight="700" fill="#0d1117">1</text>
      <text x="75" y="106" font-size="12" font-weight="700" fill="#e6edf3">Scomponi</text>
      <text x="75" y="123" font-size="10.5" fill="#9aa4b2">tutti i numeratori</text>
      <text x="75" y="135" font-size="10.5" fill="#9aa4b2">e denominatori</text>

      <line x1="134" y1="97" x2="152" y2="97" stroke="#c9d1d9" stroke-width="2"></line>
      <polygon points="154,97 146,92 146,102" fill="#c9d1d9"></polygon>

      <rect x="154" y="52" width="118" height="90" rx="8" fill="rgba(227, 179, 65, 0.20)" stroke="#e3b341" stroke-width="2"></rect>
      <circle cx="213" cy="76" r="14" fill="#e3b341"></circle>
      <text x="213" y="81" font-size="13" font-weight="700" fill="#0d1117">2</text>
      <text x="213" y="106" font-size="12" font-weight="700" fill="#e3b341">Fissa le CE!</text>
      <text x="213" y="123" font-size="10.5" fill="#9aa4b2">ogni denom. ≠ 0</text>
      <text x="213" y="135" font-size="10.5" fill="#9aa4b2">(+ num. divisore)</text>

      <line x1="272" y1="97" x2="290" y2="97" stroke="#c9d1d9" stroke-width="2"></line>
      <polygon points="292,97 284,92 284,102" fill="#c9d1d9"></polygon>

      <rect x="292" y="52" width="118" height="90" rx="8" fill="rgba(57, 197, 207, 0.11)" stroke="#39c5cf" stroke-width="2"></rect>
      <circle cx="351" cy="76" r="14" fill="#39c5cf"></circle>
      <text x="351" y="81" font-size="13" font-weight="700" fill="#0d1117">3</text>
      <text x="351" y="106" font-size="12" font-weight="700" fill="#e6edf3">Semplifica</text>
      <text x="351" y="123" font-size="10.5" fill="#9aa4b2">solo FATTORI</text>
      <text x="351" y="135" font-size="10.5" fill="#9aa4b2">comuni (mai +/−)</text>

      <line x1="410" y1="97" x2="428" y2="97" stroke="#c9d1d9" stroke-width="2"></line>
      <polygon points="430,97 422,92 422,102" fill="#c9d1d9"></polygon>

      <rect x="430" y="52" width="118" height="90" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
      <circle cx="489" cy="76" r="14" fill="#58a6ff"></circle>
      <text x="489" y="81" font-size="13" font-weight="700" fill="#0d1117">4</text>
      <text x="489" y="106" font-size="12" font-weight="700" fill="#e6edf3">Esegui operaz.</text>
      <text x="489" y="123" font-size="10.5" fill="#9aa4b2">mcm per somme</text>
      <text x="489" y="135" font-size="10.5" fill="#9aa4b2">reciproco per «:»</text>

      <line x1="548" y1="97" x2="566" y2="97" stroke="#c9d1d9" stroke-width="2"></line>
      <polygon points="568,97 560,92 560,102" fill="#c9d1d9"></polygon>

      <rect x="568" y="52" width="118" height="90" rx="8" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="2"></rect>
      <circle cx="627" cy="76" r="14" fill="#3fb950"></circle>
      <text x="627" y="81" font-size="13" font-weight="700" fill="#0d1117">5</text>
      <text x="627" y="106" font-size="12" font-weight="700" fill="#3fb950">Riduci finale</text>
      <text x="627" y="123" font-size="10.5" fill="#9aa4b2">riporta sempre</text>
      <text x="627" y="135" font-size="10.5" fill="#9aa4b2">le CE iniziali!</text>
    </g>

    <text x="350" y="168" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#e3b341" text-anchor="middle">Il passo 2 precede sempre il passo 3: una volta cancellato un fattore, le sue radici proibite diventano invisibili!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Ordine rigoroso di lavoro per non perdere mai condizioni di esistenza lungo il calcolo.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Semplificare addendi anziché fattori</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\dfrac{x^2 + 3}{x + 3} = x$ oppure $\dfrac{2x + 1}{2} = x + 1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si cancella un pezzo di somma! Basta provare $x = 1$: $\frac{1+3}{1+3} = 1$, mentre $x = 1$ (prova $x=2$: $\frac{7}{5} \neq 2$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> semplifica soltanto ciò che è <em>moltiplicato</em> per tutto il numeratore e tutto il denominatore.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Calcolare le CE dopo aver semplificato</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\dfrac{x^2 - 1}{x - 1} = x + 1$, quindi «CE: tutto $\mathbb{R}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nella frazione originaria $x = 1$ annulla il denominatore e genera $\frac{0}{0}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi subito CE: $x \neq 1$, e mantienila anche accanto al risultato $x + 1$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare il segno $-$ davanti a una frazione con numeratore polinomio</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\dfrac{3x}{x - 1} - \dfrac{x - 2}{x - 1} = \dfrac{3x - x - 2}{x - 1}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la linea di frazione funziona come una <em>parentesi</em> attorno a tutto il numeratore! Il $-$ va distribuito su $x$ e su $-2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\dfrac{3x - (x - 2)}{x - 1} = \dfrac{3x - x + 2}{x - 1} = \dfrac{2x + 2}{x - 1}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare gli zeri del numeratore della frazione divisore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $\dfrac{x}{x-1} : \dfrac{x-3}{x+2}$, porre solo $x \neq 1$ e $x \neq -2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = 3$ la seconda frazione vale $0$, e si starebbe dividendo per zero!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> nelle divisioni escludi anche gli zeri del numeratore del divisore: CE $x \neq 1,\; x \neq -2,\; x \neq 3$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Prima scomponi, poi imponi le CE, poi semplifica:</strong> mai invertire l'ordine!</li>
    <li>Si semplificano soltanto <strong>fattori comuni</strong>, mai addendi.</li>
    <li>Fattori opposti danno $-1$: $\dfrac{b - a}{a - b} = -1$ ($a \neq b$).</li>
    <li>Il segno meno davanti a una linea di frazione cambia segno a <strong>tutti</strong> i termini del numeratore.</li>
    <li>Nelle divisioni $\frac{A}{B} : \frac{C}{D}$, le CE includono <strong>tre</strong> condizioni: $B \neq 0$, $D \neq 0$ e <strong>$C \neq 0$</strong>.</li>
    <li>Attenzione: $\dfrac{1}{x^2 + 1}$ ha CE = tutto $\mathbb{R}$ perché $x^2 + 1$ non si annulla mai in $\mathbb{R}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Determina le condizioni di esistenza (CE) e semplifica le seguenti frazioni algebriche:</p><ol><li>$\dfrac{x^2 - 9}{x^2 + 6x + 9}$</li><li>$\dfrac{3x - 15}{25 - x^2}$</li></ol>`,
      answer: String.raw`1) CE: $x \neq -3$, sempl.: $\frac{x-3}{x+3}$; 2) CE: $x \neq \pm 5$, sempl.: $-\frac{3}{x+5}$.`,
      solution: String.raw`
<ol>
  <li>$\dfrac{(x-3)(x+3)}{(x+3)^2}$: CE $x \neq -3$. Semplificando $(x+3)$ resta $\dfrac{x-3}{x+3}$.</li>
  <li>$\dfrac{3(x-5)}{(5-x)(5+x)}$: CE $x \neq 5 \land x \neq -5$. Poiché $\dfrac{x-5}{5-x} = -1$, resta $-\dfrac{3}{x+5}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Esegui la seguente somma algebrica indicando le CE:</p><p>$$A = \frac{2x + 1}{x - 2} - \frac{x + 3}{x - 2} + \frac{4}{2 - x}.$$</p>`,
      answer: String.raw`CE: $x \neq 2$; $A = \frac{x - 6}{x - 2}$.`,
      solution: String.raw`
<ol>
  <li>Notiamo che $2 - x = -(x - 2)$, quindi $\dfrac{4}{2 - x} = -\dfrac{4}{x - 2}$. Unica CE: $x \neq 2$.</li>
  <li>Ora tutte le frazioni hanno lo stesso denominatore $(x - 2)$:
  $$A = \frac{(2x + 1) - (x + 3) - 4}{x - 2} = \frac{2x + 1 - x - 3 - 4}{x - 2} = \frac{x - 6}{x - 2}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Semplifica completamente precisando tutte le CE:</p><p>$$B = \frac{x^2 - 5x + 6}{x^2 - 4} : \frac{x^2 - 3x}{x^2 + 2x}.$$</p>`,
      answer: String.raw`CE: $x \neq 0, \pm 2, 3$; $B = 1$.`,
      solution: String.raw`
<ol>
  <li>Scomponiamo tutti i polinomi:
  $$B = \frac{(x - 2)(x - 3)}{(x - 2)(x + 2)} : \frac{x(x - 3)}{x(x + 2)}.$$</li>
  <li>CE (denominatori <em>e</em> numeratore della frazione divisore!):
    <ul>
      <li>$x^2 - 4 \neq 0 \implies x \neq \pm 2$</li>
      <li>$x^2 + 2x \neq 0 \implies x \neq 0 \land x \neq -2$</li>
      <li>$x^2 - 3x \neq 0 \implies x \neq 0 \land x \neq 3$</li>
    </ul>
    Complessivamente: $x \neq 0,\; x \neq 2,\; x \neq -2,\; x \neq 3$.</li>
  <li>Trasformiamo in prodotto per il reciproco e semplifichiamo:
  $$B = \frac{(x - 2)(x - 3)}{(x - 2)(x + 2)} \cdot \frac{x(x + 2)}{x(x - 3)} = 1.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Riduci la seguente frazione doppia a un'unica frazione algebrica semplice, indicando le CE:</p><p>$$C = \frac{\dfrac{a}{b} - \dfrac{b}{a}}{1 - \dfrac{b}{a}}.$$</p>`,
      answer: String.raw`CE: $a \neq 0,\; b \neq 0,\; a \neq b$; $C = \frac{a+b}{b}$.`,
      solution: String.raw`
<ol>
  <li>CE: dai denominatori interni $a \neq 0$ e $b \neq 0$; dal denominatore principale $1 - \frac{b}{a} \neq 0 \implies a \neq b$.</li>
  <li>Calcoliamo numeratore e denominatore:
    <ul>
      <li>Numeratore: $\dfrac{a^2 - b^2}{ab} = \dfrac{(a - b)(a + b)}{ab}$.</li>
      <li>Denominatore: $\dfrac{a - b}{a}$.</li>
    </ul>
  </li>
  <li>Moltiplichiamo per il reciproco e semplifichiamo $(a - b)$ e $a$:
  $$C = \frac{(a - b)(a + b)}{ab} \cdot \frac{a}{a - b} = \frac{a + b}{b}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per $x \neq 1$ e $x \neq -1$, a quale espressione è equivalente $\dfrac{x^2 + x}{x^2 - 1} - \dfrac{1}{x - 1}$?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{x}{x + 1}$` },
        { label: "B", text: String.raw`$\dfrac{1}{x + 1}$` },
        { label: "C", text: String.raw`$\dfrac{x - 1}{x + 1}$` },
        { label: "D", text: String.raw`$\dfrac{x}{x - 1}$` },
        { label: "E", text: String.raw`$1$` }
      ],
      correctOption: "E",
      solution: String.raw`
<p>Scomponiamo il denominatore della prima frazione: $x^2 - 1 = (x - 1)(x + 1)$. Il $\operatorname{mcm}$ è proprio $(x - 1)(x + 1)$:</p>
$$\frac{(x^2 + x) - (x + 1)}{(x - 1)(x + 1)} = \frac{x^2 + x - x - 1}{(x - 1)(x + 1)} = \frac{x^2 - 1}{(x - 1)(x + 1)} = 1.$$
<p><em>Controllo rapido con $x = 2$:</em> $\frac{4+2}{4-1} - \frac{1}{2-1} = \frac{6}{3} - 1 = 2 - 1 = 1$. Risposta corretta: <strong>E</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\frac{x}{x+1}$):</strong> si ottiene sostituendo $x=2 \to \frac{2}{3} \neq 1$ (errore di chi semplifica $x^2$ o dimentica di moltiplicare $-1$ per $(x+1)$).</li>
    <li><strong>D ($\frac{x}{x-1}$):</strong> errore di chi somma solo i termini in $x$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quali valori reali di $x$ la frazione algebrica $F(x) = \dfrac{x^2 - 4}{(x^2 + 4)(x - 2)}$ <strong>non è definita</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Solo per $x = 2$` },
        { label: "B", text: String.raw`Per $x = 2$ e $x = -2$` },
        { label: "C", text: String.raw`Solo per $x = -2$` },
        { label: "D", text: String.raw`Per nessun valore reale di $x$` },
        { label: "E", text: String.raw`Per $x = 0$, $x = 2$ e $x = -2$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Una frazione non è definita quando il suo <strong>denominatore</strong> si annulla: $(x^2 + 4)(x - 2) = 0$.</p>
<p>Per la legge di annullamento del prodotto:</p>
<ul>
  <li>$x^2 + 4 = 0 \implies x^2 = -4$: <strong>nessuna soluzione reale!</strong> ($x^2 + 4 \ge 4 \gt 0$ sempre.)</li>
  <li>$x - 2 = 0 \implies x = 2$.</li>
</ul>
<p>Pertanto la frazione non è definita <strong>solo per $x = 2$</strong> (opzione <strong>A</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($x = \pm 2$):</strong> confonde $x^2 + 4$ con $x^2 - 4$ (oppure esclude anche lo zero del numeratore $x = -2$, che invece è lecito e fa valere $F(-2) = 0$!).</li>
    <li><strong>D:</strong> errore di chi semplifica prima $(x - 2)$ con $x^2 - 4 = (x-2)(x+2)$ ottenendo $\frac{x+2}{x^2+4}$ e dimentica la CE originaria $x \neq 2$!</li>
  </ul>
</div>
`
    }
  ]
};
