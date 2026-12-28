window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-05"] = {
  id: "m2-05",
  sections: {
    intro: String.raw`
<p>Conoscere le proprietà dei logaritmi è condizione necessaria, ma nel TOLC-I serve anche la <strong>fluidità di calcolo</strong>: saper smontare un'espressione logaritmica complessa in blocchi elementari, saper condensare una somma algebrica in un unico logaritmo, scegliere la base strategica per il cambio di base, <strong>stimare tra quali due interi</strong> cade un logaritmo non esatto (come $\log_2 50$ o $\log_3 20$) e tradurre numeri grandissimi (tipo $2^{100}$) in numero di cifre decimali.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Espandere un unico logaritmo di un'espressione razionale/irrazionale in somma e differenza di logaritmi semplici.</li>
  <li>Condensare un'espressione contenente più logaritmi (anche in basi diverse!) in un unico logaritmo.</li>
  <li>Esprimere un logaritmo dato in funzione di uno o due logaritmi noti (tipo «se $\log 2 = a$ e $\log 3 = b$, quanto vale $\log 75$?»).</li>
  <li>Inquadrare e confrontare rapidamente logaritmi non esatti senza calcolatrice.</li>
  <li>Calcolare il numero di cifre di grandi potenze tramite $\log_{10}$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede definizione, condizioni di esistenza, proprietà algebriche e cambio di base dei logaritmi (Lezione 2.4).</p>
`,
    theory: String.raw`
<h3>1. Le due direzioni del calcolo logaritmico</h3>
<p>Quasi ogni esercizio di calcolo logaritmico procede in una di queste due direzioni opposte:</p>
<ul>
  <li><strong>Espansione (scomposizione):</strong> partendo da $\log_a\!\left(\frac{x^2\sqrt{y}}{z^3}\right)$, si trasforma in $2\log_a x + \frac{1}{2}\log_a y - 3\log_a z$. È la tecnica usata per scrivere un'espressione in termini di parametri noti $a = \log 2$, $b = \log 3$.</li>
  <li><strong>Condensazione (ricompattazione):</strong> partendo da $2\log_a x - \frac{1}{2}\log_a y + 1$, si porta ogni coefficiente all'esponente, si trasforma ogni costante numerica $k$ in $\log_a(a^k)$ (qui $1 = \log_a a$), e si unisce tutto in un unico logaritmo $\log_a\!\left(\frac{ax^2}{\sqrt{y}}\right)$. Questa tecnica è fondamentale per risolvere equazioni e disequazioni logaritmiche (Lezione 6.4).</li>
</ul>

<h3>2. Strategia per basi diverse</h3>
<p>Non si possono sommare o sottrarre direttamente due logaritmi con <strong>basi diverse</strong> (ad esempio $\log_2 x + \log_4 x$)! La prima mossa è sempre uniformare la base, scegliendo la base più piccola (di solito la radice comune come $2$, $3$, $5$, $10$) e applicando la regola $\log_{a^m} x = \frac{1}{m}\log_a x$ oppure la formula del cambio di base.</p>

<h3>3. Stima e confronto di logaritmi non esatti</h3>
<p>Per inquadrare $\log_a b$ (con $a \gt 1$, $b \gt 0$) tra due interi consecutivi, basta inquadrare l'argomento $b$ tra due <strong>potenze consecutive della base $a$</strong>:</p>
$$a^k \le b \lt a^{k+1} \implies k \le \log_a b \lt k + 1.$$
<p>Ad esempio, per $\log_2 50$: poiché $2^5 = 32 \lt 50 \lt 64 = 2^6$, segue immediatamente $5 \lt \log_2 50 \lt 6$ (e poiché $50$ è vicino a $64$, il valore sta intorno a $5{,}6$). Con la base $10$, questo metodo calcola all'istante quante cifre decimali ha un numero enorme: un intero positivo $N$ ha esattamente $\lfloor \log_{10} N \rfloor + 1$ cifre!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Parte intera (floor) e mantissa del logaritmo</div>
  <p>Per ogni numero reale $x$, la <strong>parte intera inferiore</strong> $\lfloor x \rfloor$ è il più grande intero minore o uguale a $x$ (es. $\lfloor 5{,}64 \rfloor = 5$). Se $N \gt 0$ è scritto in notazione scientifica $N = m \cdot 10^k$ ($1 \le m \lt 10$), allora:</p>
  $$\log_{10} N = \underbrace{k}_{\text{caratteristica } \lfloor \log_{10} N \rfloor} + \underbrace{\log_{10} m}_{\text{mantissa } \in [0, 1)}.$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Forma normale di un'espressione logaritmica</div>
  <p>In un problema di calcolo simbolico, un'espressione logaritmica si considera completamente semplificata quando:</p>
  <ul>
    <li>è espressa come <strong>unico logaritmo</strong> (nella condensazione), oppure come combinazione lineare di logaritmi con argomenti <strong>numeri primi</strong> (nell'espansione);</li>
    <li>tutti gli eventuali fattori razionali davanti ai logaritmi sono semplificati e tutte le basi sono uniformate.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Strategie e scorciatoie di calcolo logaritmico</div>
  <ul>
    <li><strong>Scrittura di una costante in base $a$:</strong> $\quad k = \log_a(a^k)$ (es. $3 = \log_2 8 = \log_{10} 1000 = \ln e^3$).</li>
    <li><strong>Identità di scambio esponente–base:</strong> $\quad a^{\log_c b} = b^{\log_c a}$ (per $a, b, c \gt 0,\; c \neq 1$).</li>
    <li><strong>Esponente con logaritmo della stessa base e coefficiente $k$:</strong>
    $$a^{k \log_a b} = \left(a^{\log_a b}\right)^k = b^k \qquad (b \gt 0).$$</li>
    <li><strong>Potenze di base e argomento simultanee ($m \neq 0$):</strong>
    $$\log_{a^m}(b^n) = \frac{n}{m} \log_a b.$$</li>
    <li><strong>Relazione tra $\log_{10} 2$ e $\log_{10} 5$:</strong>
    $$\log_{10} 5 = 1 - \log_{10} 2 \qquad (\text{perché } 2 \cdot 5 = 10!).$$</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Valori approssimati utili per stime rapide al TOLC-I</div>
  <ul>
    <li>$\log_{10} 2 \approx 0{,}301$ $\quad$ | $\quad$ $\log_{10} 3 \approx 0{,}477$ $\quad$ | $\quad$ $\log_{10} 5 \approx 0{,}699$</li>
    <li>$\ln 2 \approx 0{,}693$ $\quad$ | $\quad$ $\ln 3 \approx 1{,}099$ $\quad$ | $\quad$ $\ln 10 \approx 2{,}303$</li>
    <li><strong>Numero di cifre decimali</strong> di un intero positivo $N$: $\quad \#\text{cifre}(N) = \lfloor \log_{10} N \rfloor + 1$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Situazione di calcolo</th>
        <th>Mossa decisiva</th>
        <th>Esempio</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Addizione/sottrazione con costante</td>
        <td>Trasforma $k$ in $\log_a(a^k)$</td>
        <td>$\log_3 x + 2 = \log_3(9x)$</td>
      </tr>
      <tr>
        <td>Basi che sono potenze dello stesso numero</td>
        <td>Usa $\log_{a^m}(b) = \frac{1}{m}\log_a b$</td>
        <td>$\log_2 x + \log_4 x = \frac{3}{2}\log_2 x$</td>
      </tr>
      <tr>
        <td>Esprimere $\log_{10} n$ usando $\log 2$ e $\log 3$</td>
        <td>Scomponi $n$ e scrivi $5 = 10/2$</td>
        <td>$\log 15 = \log 3 + 1 - \log 2$</td>
      </tr>
      <tr>
        <td>Confrontare due logaritmi diversi</td>
        <td>Confrontali con un intero o frazione ponte (es. $\frac{1}{2}, 1, 2$)</td>
        <td>$\log_2 3 \gt \frac{3}{2}$? Poiché $3^2=9 \gt 8=2^3$, sì!</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula del numero di cifre $\lfloor \log_{10} N \rfloor + 1$</div>
  <p>Un intero positivo $N$ ha esattamente $d$ cifre in base $10$ se e solo se:</p>
  $$10^{d-1} \le N \lt 10^d.$$
  <p>Applicando la funzione strettamente crescente $\log_{10}$ a tutti i membri otteniamo l'equivalenza:</p>
  $$d - 1 \le \log_{10} N \lt d.$$
  <p>Per definizione di parte intera inferiore, ciò significa proprio $\lfloor \log_{10} N \rfloor = d - 1$, ovvero $d = \lfloor \log_{10} N \rfloor + 1$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Identità $\log_{a^m}(b^n) = \dfrac{n}{m}\log_a b$</div>
  <p>Per $a, b \gt 0$, $a \neq 1$, $m \neq 0$, applichiamo il cambio di base nella base $a$:</p>
  $$\log_{a^m}(b^n) = \frac{\log_a(b^n)}{\log_a(a^m)} = \frac{n \cdot \log_a b}{m \cdot \log_a a} = \frac{n}{m}\log_a b. \quad \square$$
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Condensazione di un'espressione in un unico logaritmo</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per $x, y \gt 0$, scrivi come un unico logaritmo in base $3$: $E = 2\log_3 x - \frac{1}{2}\log_3 y + \log_3(2x) - 1$.</p>
    <ol class="step-list">
      <li>Portiamo i coefficienti a esponente e scriviamo $1 = \log_3 3$:
      $$E = \log_3(x^2) - \log_3(\sqrt{y}) + \log_3(2x) - \log_3 3.$$</li>
      <li>I termini con segno $+$ vanno al <strong>numeratore</strong>; i termini con segno $-$ vanno al <strong>denominatore</strong>:
      $$E = \log_3\!\left(\frac{x^2 \cdot 2x}{\sqrt{y} \cdot 3}\right) = \log_3\!\left(\frac{2x^3}{3\sqrt{y}}\right).$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Esprimere $\log_6 15$ in funzione di $a = \log_{10} 2$ e $b = \log_{10} 3$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Posto $a = \log_{10} 2$ e $b = \log_{10} 3$, esprimi $\log_6 15$ in termini di $a$ e $b$.</p>
    <ol class="step-list">
      <li>Applichiamo il cambio di base in base $10$:
      $$\log_6 15 = \frac{\log_{10} 15}{\log_{10} 6}.$$</li>
      <li>Scomponiamo $15 = 3 \cdot 5 = 3 \cdot \frac{10}{2}$ e $6 = 2 \cdot 3$:
        <ul>
          <li>$\log_{10} 15 = \log_{10} 3 + \log_{10} 10 - \log_{10} 2 = b + 1 - a$.</li>
          <li>$\log_{10} 6 = \log_{10} 2 + \log_{10} 3 = a + b$.</li>
        </ul>
      </li>
      <li>Risultato finale: $\log_6 15 = \dfrac{1 - a + b}{a + b}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto fine di logaritmi senza calcolatrice (TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Senza usare la calcolatrice, stabilisci quale numero è più grande tra $\log_2 3$ e $\log_3 5$.</p>
    <ol class="step-list">
      <li>Cerchiamo una frazione semplice «ponte» tra i due valori: entrambi sono compresi tra $1$ e $2$, proviamo a confrontarli con $\dfrac{3}{2} = 1{,}5$!</li>
      <li><strong>Confronto $\log_2 3$ con $\frac{3}{2}$:</strong> equivale a confrontare $3$ con $2^{3/2}$. Elevando al quadrato entrambi i membri positivi: $3^2 = 9$ contro $(2^{3/2})^2 = 2^3 = 8$. Poiché $9 \gt 8$, si ha $\log_2 3 \gt \dfrac{3}{2}$.</li>
      <li><strong>Confronto $\log_3 5$ con $\frac{3}{2}$:</strong> equivale a confrontare $5$ con $3^{3/2}$. Elevando al quadrato: $5^2 = 25$ contro $(3^{3/2})^2 = 3^3 = 27$. Poiché $25 \lt 27$, si ha $\log_3 5 \lt \dfrac{3}{2}$.</li>
      <li><strong>Conclusione rigorosa:</strong> $\log_3 5 \lt \dfrac{3}{2} \lt \log_2 3$, quindi <strong>$\log_2 3$ è strettamente maggiore di $\log_3 5$</strong>!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 175" width="700" height="175" role="img" aria-label="Retta numerica con posizionamento esatto e stimato di log_2(b) per b da 1 a 16">
    <text x="350" y="24" font-family="system-ui, sans-serif" font-size="14.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Inquadramento visivo di log₂(b) sulla retta reale</text>

    <!-- Main axis: 0 to 4 (x = 90 + val*130) -->
    <line x1="60" y1="95" x2="640" y2="95" stroke="#c9d1d9" stroke-width="2.2"></line>
    <polygon points="648,95 636,89 636,101" fill="#c9d1d9"></polygon>

    <!-- Integer markers -->
    <g text-anchor="middle" font-family="system-ui, sans-serif">
      <line x1="90" y1="85" x2="90" y2="105" stroke="#e6edf3" stroke-width="2.5"></line>
      <text x="90" y="124" font-size="14" font-weight="700" fill="#e6edf3">0</text>
      <text x="90" y="142" font-size="11.5" fill="#9aa4b2">log₂(1)</text>

      <line x1="220" y1="85" x2="220" y2="105" stroke="#e6edf3" stroke-width="2.5"></line>
      <text x="220" y="124" font-size="14" font-weight="700" fill="#e6edf3">1</text>
      <text x="220" y="142" font-size="11.5" fill="#9aa4b2">log₂(2)</text>

      <line x1="350" y1="85" x2="350" y2="105" stroke="#e6edf3" stroke-width="2.5"></line>
      <text x="350" y="124" font-size="14" font-weight="700" fill="#e6edf3">2</text>
      <text x="350" y="142" font-size="11.5" fill="#9aa4b2">log₂(4)</text>

      <line x1="480" y1="85" x2="480" y2="105" stroke="#e6edf3" stroke-width="2.5"></line>
      <text x="480" y="124" font-size="14" font-weight="700" fill="#e6edf3">3</text>
      <text x="480" y="142" font-size="11.5" fill="#9aa4b2">log₂(8)</text>

      <line x1="610" y1="85" x2="610" y2="105" stroke="#e6edf3" stroke-width="2.5"></line>
      <text x="610" y="124" font-size="14" font-weight="700" fill="#e6edf3">4</text>
      <text x="610" y="142" font-size="11.5" fill="#9aa4b2">log₂(16)</text>

      <!-- Midpoints / examples -->
      <circle cx="296" cy="95" r="5" fill="#58a6ff"></circle>
      <text x="296" y="68" font-size="11.5" font-weight="700" fill="#58a6ff">log₂(3) ≈ 1,58</text>
      <line x1="296" y1="73" x2="296" y2="89" stroke="#58a6ff" stroke-width="1.5"></line>

      <circle cx="426" cy="95" r="5" fill="#39c5cf"></circle>
      <text x="426" y="68" font-size="11.5" font-weight="700" fill="#39c5cf">log₂(6) ≈ 2,58</text>
      <line x1="426" y1="73" x2="426" y2="89" stroke="#39c5cf" stroke-width="1.5"></line>

      <circle cx="522" cy="95" r="5" fill="#e3b341"></circle>
      <text x="522" y="68" font-size="11.5" font-weight="700" fill="#e3b341">log₂(10) ≈ 3,32</text>
      <line x1="522" y1="73" x2="522" y2="89" stroke="#e3b341" stroke-width="1.5"></line>
    </g>

    <text x="350" y="164" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Ogni intervallo unitario [k, k+1] corrisponde agli argomenti compresi tra 2ᵏ e 2ᵏ⁺¹</text>
  </svg>
  <div class="visual-caption">Figura 1 — Scala logaritmica in base $2$: poiché $\log_2 6 = \log_2(2\cdot 3) = 1 + \log_2 3$, raddoppiare l'argomento sposta il punto esattamente di $+1$ verso destra.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Portare fuori un fattore prima di aver separato il prodotto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\log_2(3x^2) = 2\log_2(3x)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'esponente $2$ agisce soltanto su $x$, non su $3$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> separa prima il prodotto: $\log_2(3x^2) = \log_2 3 + \log_2(x^2) = \log_2 3 + 2\log_2|x|$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sbagliare il denominatore nella condensazione con più segni meno</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\log a - \log b - \log c = \log\!\left(\dfrac{a\cdot c}{b}\right)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si applica «da destra a sinistra» come se fosse $\log a - (\log b - \log c)$, invertendo il segno di $\log c$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> raccogli il meno: $\log a - (\log b + \log c) = \log\!\left(\dfrac{a}{b\cdot c}\right)$. Ogni termine negativo sta al denominatore!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Sommare direttamente logaritmi in basi diverse</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\log_2 8 + \log_4 16 = \log_6 24$ oppure $\log_2 8 + \log_4 16 = \log_4 128$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le proprietà algebriche richiedono la <em>stessa base</em>; le basi non si sommano mai.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> valuta separatamente ($3 + 2 = 5$) oppure uniforma prima la base con la formula del cambio di base.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il numero di cifre di $10^k$ con $k$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se $\log_{10} N = 12{,}4$, allora $N$ ha $12$ cifre».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $10^{12}$ ha $1$ seguito da $12$ zeri, cioè <strong>$13$ cifre</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda sempre il $+1$: $\#\text{cifre}(N) = \lfloor \log_{10} N \rfloor + 1 = 12 + 1 = 13$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Per <strong>condensare</strong>: porta coefficienti a esponente, trasforma costanti $k$ in $\log_a(a^k)$, metti i termini con $+$ al numeratore e quelli con $-$ al denominatore.</li>
    <li>Per <strong>espandere</strong>: applica prima prodotto/quoziente, poi porta fuori gli esponenti; con basi $10$ usa $\log 5 = 1 - \log 2$.</li>
    <li>Con basi diverse uniforma sempre prima la base usando $\log_{a^m}(b^n) = \frac{n}{m}\log_a b$ o il cambio di base $\frac{\log_c b}{\log_c a}$.</li>
    <li>Per <strong>inquadrare</strong> $\log_a b$ ($a \gt 1$), racchiudi $b$ tra potenze consecutive di $a$: $a^k \le b \lt a^{k+1} \implies k \le \log_a b \lt k+1$.</li>
    <li>Il numero di cifre decimali di $N \gt 0$ è $\lfloor \log_{10} N \rfloor + 1$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore numerico esatto delle seguenti espressioni:</p><ol><li>$\log_2 48 - \log_2 3 + \log_3 1$</li><li>$3^{2\log_3 5} - \log_5\!\left(\dfrac{1}{125}\right)$</li></ol>`,
      answer: String.raw`1) $4$; 2) $28$.`,
      solution: String.raw`
<ol>
  <li>$\log_2 48 - \log_2 3 = \log_2\!\left(\frac{48}{3}\right) = \log_2 16 = 4$; inoltre $\log_3 1 = 0$. Risultato: $4 + 0 = 4$.</li>
  <li>$3^{2\log_3 5} = 3^{\log_3(5^2)} = 25$; inoltre $\log_5(5^{-3}) = -3$. Quindi $25 - (-3) = 28$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Condensa in un unico logaritmo naturale (per $a, b, c \gt 0$):</p><p>$$E = 3\ln a - \ln b - \frac{1}{2}\ln c + 2.$$</p>`,
      answer: String.raw`$E = \ln\!\left(\dfrac{e^2 a^3}{b\sqrt{c}}\right)$.`,
      solution: String.raw`
<ol>
  <li>Portiamo ogni coefficiente a esponente e scriviamo $2 = \ln(e^2)$:
  $$E = \ln(a^3) - \ln b - \ln(\sqrt{c}) + \ln(e^2).$$</li>
  <li>Tutti i termini con $+$ vanno al numeratore, quelli con $-$ vanno al denominatore:
  $$E = \ln\!\left(\frac{e^2 a^3}{b\sqrt{c}}\right).$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Calcola il valore esatto di:</p><p>$$S = \log_2 10 + \log_4 25 - \log_8 125 - \log_2 5.$$</p>`,
      answer: String.raw`$S = 1$.`,
      solution: String.raw`
<p>Uniformiamo tutte le basi alla base $2$ usando $\log_{2^m}(b^n) = \frac{n}{m}\log_2 b$:</p>
<ul>
  <li>$\log_2 10 = \log_2(2\cdot 5) = 1 + \log_2 5$.</li>
  <li>$\log_4 25 = \log_{2^2}(5^2) = \frac{2}{2}\log_2 5 = \log_2 5$.</li>
  <li>$\log_8 125 = \log_{2^3}(5^3) = \frac{3}{3}\log_2 5 = \log_2 5$.</li>
  <li>$-\log_2 5$.</li>
</ul>
<p>Sommiamo tutti i termini:</p>
$$S = (1 + \log_2 5) + \log_2 5 - \log_2 5 - \log_2 5 = 1!$$
<p>Tutte le parti in $\log_2 5$ si cancellano esattamente: il risultato esatto è <strong>$S = 1$</strong>.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Sapendo che $\log_{10} 2 \approx 0{,}301$, quante cifre decimali possiede il numero $2^{50}$? E qual è la sua prima cifra significativa?</p>`,
      answer: String.raw`$16$ cifre; prima cifra significativa $1$.`,
      solution: String.raw`
<ol>
  <li>Calcoliamo $\log_{10}(2^{50}) = 50 \cdot \log_{10} 2 \approx 50 \cdot 0{,}301 = 15{,}05$.</li>
  <li>La parte intera è $\lfloor 15{,}05 \rfloor = 15$, quindi il numero di cifre è $15 + 1 = 16$ cifre.</li>
  <li>La mantissa è $0{,}05$: poiché $10^{0{,}05} \gt 10^0 = 1$ e $10^{0{,}05} \lt 10^{0{,}301} \approx 2$, si ha $1 \lt 10^{0{,}05} \lt 2$, quindi la prima cifra significativa è <strong>$1$</strong>! (Infatti $2^{50} = 1\,125\,899\,906\,842\,624$, proprio $16$ cifre e inizia per $1$!)</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Sapendo che $\log_{10} 2 = a$ e $\log_{10} 3 = b$, l'espressione $\log_{10} 0{,}06 + \log_{10} 5$ è uguale a:</p>`,
      options: [
        { label: "A", text: String.raw`$b - 1$` },
        { label: "B", text: String.raw`$a + b - 1$` },
        { label: "C", text: String.raw`$b + 1$` },
        { label: "D", text: String.raw`$a + b - 2$` },
        { label: "E", text: String.raw`$b - 2$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Prima condensiamo la somma in un unico logaritmo — scorciatoia fulminea!</p>
$$\log_{10}(0{,}06) + \log_{10} 5 = \log_{10}(0{,}06 \cdot 5) = \log_{10}(0{,}3) = \log_{10}\!\left(\frac{3}{10}\right) = \log_{10} 3 - \log_{10} 10 = b - 1.$$
<p>Risposta corretta: <strong>A</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($a+b-1$):</strong> dimentica di sottrarre $a$ quando si riscrive $\log 5 = 1 - a$.</li>
    <li><strong>D ($a+b-2$):</strong> è il solo termine $\log_{10} 0{,}06 = \log(6/100) = a + b - 2$, dimenticando di sommare $\log_{10} 5$.</li>
    <li><strong>C ($b+1$):</strong> errore di segno su $\log_{10}(10) = 1$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Tra quali due numeri interi consecutivi è compreso il numero $K = \log_2 50 + \log_3 10$?</p>`,
      options: [
        { label: "A", text: String.raw`Tra $5$ e $6$` },
        { label: "B", text: String.raw`Tra $6$ e $7$` },
        { label: "C", text: String.raw`Tra $7$ e $8$` },
        { label: "D", text: String.raw`Tra $8$ e $9$` },
        { label: "E", text: String.raw`Tra $9$ e $10$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Stiamo attenti: sommando gli intervalli $5 \lt \log_2 50 \lt 6$ e $2 \lt \log_3 10 \lt 3$ otteniamo $7 \lt K \lt 9$, quindi occorre affinare la stima per decidere tra $(7, 8)$ e $(8, 9)$!</p>
<ul>
  <li><strong>$\log_2 50$:</strong> $2^5 = 32$ e $2^6 = 64$. Confrontiamo con $5{,}5$: $2^{5{,}5} = 32\sqrt{2} \approx 32 \cdot 1{,}414 \approx 45{,}25 \lt 50$, quindi $5{,}5 \lt \log_2 50 \lt 6$ (circa $5{,}64$).</li>
  <li><strong>$\log_3 10$:</strong> $3^2 = 9$ e $3^3 = 27$. Poiché $10$ è vicinissimo a $9$, confrontiamo con $2{,}2$: $3^{2{,}2} = 9 \cdot 3^{1/5}$. Ma $(10/9)^5 \approx (1{,}111)^5 \approx 1{,}69 \lt 3$, quindi $3^{1/5} \gt 10/9$, cioè $\log_3 10 \lt 2{,}2$ (in realtà $\approx 2{,}096$).</li>
</ul>
<p>Somma: $K \lt 6 + 2{,}2$... ancora più semplice: $\log_3 10 \lt 2{,}25$? Controlliamo $10^4 = 10\,000$ vs $3^9 = 19\,683$: $10^4 \lt 3^9 \implies \log_3 10 \lt \frac{9}{4} = 2{,}25$! Ancora meglio: confronto con $2$! Poiché $\log_2 50 \lt 5{,}75$ (infatti $2^{23/4} = 32\cdot 2^{3/4} \approx 32 \cdot 1{,}68 = 53{,}8 \gt 50$, o più semplicemente $50^4 = 6{,}25\cdot 10^6 \lt 8{,}39\cdot 10^6 = 2^{23}$), abbiamo:</p>
$$K \lt 5{,}75 + 2{,}25 = 8.$$
<p>D'altra parte $K \gt 5{,}5 + 2 = 7{,}5 \gt 7$. Dunque $7 \lt K \lt 8$ (valore esatto $K \approx 5{,}644 + 2{,}096 = 7{,}740$)! Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B (tra 6 e 7):</strong> impossibile perché $\log_2 50 \gt 5$ e $\log_3 10 \gt 2$, quindi $K \gt 7$.</li>
    <li><strong>D (tra 8 e 9):</strong> è la trappola principale per chi stima rozzamente $\log_2 50 \approx 5{,}9$ e $\log_3 10 \approx 2{,}3$, superando $8$.</li>
  </ul>
</div>
`
    }
  ]
};
