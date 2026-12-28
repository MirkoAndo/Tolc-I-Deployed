window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-02"] = {
  id: "m2-02",
  sections: {
    intro: String.raw`
<p>Le <strong>radici e i radicali</strong> rappresentano l'operazione inversa dell'elevamento a potenza: dato il risultato $a$ e l'esponente $n$, cercare la base $b$ tale che $b^n = a$. Nel TOLC-I i radicali compaiono continuamente sia in forma esplicita (semplificazione, razionalizzazione, radicali con lettere, potenze con esponente frazionario) sia dentro equazioni di secondo grado, teoremi di Pitagora, logaritmi e funzioni.</p>
<p>Questa lezione chiarisce in modo definitivo la differenza tra <strong>indice pari</strong> e <strong>indice dispari</strong>, il ruolo insostituibile del <strong>valore assoluto</strong> ($\sqrt{a^2} = |a|$), la razionalizzazione e l'identità tra radicali e potenze a esponente razionale.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Determinare con esattezza le condizioni di esistenza (CE) di radicali a indice pari e dispari.</li>
  <li>Applicare correttamente la proprietà invariantiva, la semplificazione di indice/esponente e il trasporto dentro e fuori dal segno di radice (con attenzione al segno dei fattori!).</li>
  <li>Eseguire addizione (solo tra radicali simili), moltiplicazione, divisione, potenza e radice di radicali.</li>
  <li>Razionalizzare denominatori monomi, con radice di indice $n$ e binomi $\sqrt{a} \pm \sqrt{b}$.</li>
  <li>Convertire fluidamente tra radicali e potenze a esponente frazionario $a^{m/n}$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede valore assoluto e $\sqrt{a^2} = |a|$ (Lezione 1.5) e proprietà delle potenze (Lezione 2.1).</p>
`,
    theory: String.raw`
<h3>1. Indice pari contro indice dispari</h3>
<p>In $\mathbb{R}$, il comportamento di $\sqrt[n]{a}$ ($n \in \mathbb{N}, n \ge 2$) dipende radicalmente dalla parità dell'indice $n$:</p>
<ul>
  <li><strong>Se $n$ è pari</strong> (es. $\sqrt{a}$, $\sqrt[4]{a}$): nessun numero reale elevato a potenza pari è negativo. Dunque la radice esiste <strong>solo per $a \ge 0$</strong> e — per evitare ambiguità tra $+3$ e $-3$ — si definisce la <em>radice aritmetica</em> come l'unico numero <strong>non negativo</strong> $b \ge 0$ tale che $b^n = a$. Quindi $\sqrt{9} = 3$ (e <strong>mai</strong> $\pm 3$!).</li>
  <li><strong>Se $n$ è dispari</strong> (es. $\sqrt[3]{a}$, $\sqrt[5]{a}$): elevare a potenza dispari conserva il segno. Dunque $\sqrt[n]{a}$ esiste <strong>per ogni $a \in \mathbb{R}$</strong> e mantiene lo stesso segno di $a$: ad esempio $\sqrt[3]{-8} = -2$.</li>
</ul>

<h3>2. Trasporto fuori e dentro radice: il ruolo del segno</h3>
<p>Quando il radicando è un prodotto di potenze, i fattori con esponente maggiore o uguale all'indice possono essere «estratti» dalla radice. Per numeri positivi basta dividere l'esponente per l'indice (quoziente = esponente fuori, resto = esponente dentro): $\sqrt{72} = \sqrt{2^3 \cdot 3^2} = 2\cdot 3\sqrt{2} = 6\sqrt{2}$.</p>
<p>Quando compaiono <strong>lettere o fattori negativi</strong>, per gli indici <strong>pari</strong> non è lecito ignorare il segno: $\sqrt{a^2 b} = |a|\sqrt{b}$ (con $b \ge 0$). Allo stesso modo, non si può portare un numero negativo <em>dentro</em> una radice di indice pari: $-2\sqrt{3} = -\sqrt{2^2 \cdot 3} = -\sqrt{12}$ (il segno meno deve restare fuori!). Per gli indici <strong>dispari</strong> invece il segno entra ed esce liberamente: $-2\sqrt[3]{3} = \sqrt[3]{(-2)^3\cdot 3} = \sqrt[3]{-24}$.</p>

<h3>3. Razionalizzazione e potenze a esponente razionale</h3>
<p><strong>Razionalizzare</strong> significa riscrivere una frazione equivalente eliminando i radicali dal denominatore. È utile non solo per eleganza, ma perché nel TOLC-I le opzioni A–E sono quasi sempre scritte in forma razionalizzata e perché permette di sommare tra loro frazioni come $\frac{1}{\sqrt{2}} + \sqrt{2}$.</p>
<p>Infine, il ponte decisivo verso il calcolo avanzato e gli esponenziali è la scrittura di un radicale come <strong>potenza a esponente razionale</strong>: $\sqrt[n]{a^m} = a^{m/n}$ (per $a \gt 0$, oppure $a \ge 0$ se $m/n \gt 0$). Questa convenzione permette di gestire prodotti e radici annidate di indici diversi semplicemente sommando o moltiplicando frazioni agli esponenti!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Radice $n$-esima reale ($n \in \mathbb{N},\; n \ge 2$)</div>
  <ul>
    <li><strong>$n$ pari ($a \ge 0$):</strong> $\sqrt[n]{a}$ è l'unico numero reale $b \ge 0$ tale che $b^n = a$. (Per $a \lt 0$, $\sqrt[n]{a}$ non esiste in $\mathbb{R}$.)</li>
    <li><strong>$n$ dispari ($a \in \mathbb{R}$):</strong> $\sqrt[n]{a}$ è l'unico numero reale $b \in \mathbb{R}$ tale che $b^n = a$.</li>
  </ul>
  <p>Il numero $n$ si chiama <em>indice</em>, $a$ si chiama <em>radicando</em>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Radicali simili</div>
  <p>Due radicali si dicono <strong>simili</strong> se, dopo essere stati ridotti alla forma più semplice (indice minimo e fattori estratti), hanno lo <strong>stesso indice</strong> e lo <strong>stesso radicando</strong> (es. $3\sqrt{5}$ e $-7\sqrt{5}$). Solo i radicali simili si possono sommare algebricamente: $3\sqrt{5} - 7\sqrt{5} = -4\sqrt{5}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Potenza a esponente razionale</div>
  <p>Per $a \gt 0$, $m \in \mathbb{Z}$ e $n \in \mathbb{N}\setminus\{0\}$ (con frazione $\frac{m}{n}$ ridotta ai minimi termini):</p>
  $$a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m.$$
  <p>(Se $m/n \gt 0$, vale anche per $a = 0$: $0^{m/n} = 0$. Per evitare paradossi con le frazioni equivalenti, nelle proprietà generali delle potenze frazionarie si richiede sempre la base $a \gt 0$.)</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Condizioni di esistenza e semplificazioni con valore assoluto</div>
  <ul>
    <li>Per $n$ <strong>pari</strong>: $\sqrt[n]{A(x)}$ esiste in $\mathbb{R} \iff A(x) \ge 0$; inoltre $\sqrt[n]{a^n} = |a|$ per ogni $a \in \mathbb{R}$.</li>
    <li>Per $n$ <strong>dispari</strong>: $\sqrt[n]{A(x)}$ esiste per ogni $x$ nel dominio di $A$; inoltre $\sqrt[n]{a^n} = a$ per ogni $a \in \mathbb{R}$.</li>
    <li><strong>Proprietà invariantiva (per $a \ge 0$):</strong> $\sqrt[n]{a^m} = \sqrt[n\cdot k]{a^{m\cdot k}}$ (con $k \in \mathbb{N}^*$).</li>
    <li><strong>Trasporto fuori radice (indice pari, $b \ge 0$):</strong> $\sqrt[2k]{a^{2k}\cdot b} = |a| \sqrt[2k]{b}$.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Operazioni tra radicali (con radicandi $\ge 0$ se indice pari)</div>
  <ul>
    <li><strong>Prodotto (stesso indice):</strong> $\sqrt[n]{a} \cdot \sqrt[n]{b} = \sqrt[n]{a \cdot b}$.</li>
    <li><strong>Quoziente (stesso indice, $b \neq 0$):</strong> $\dfrac{\sqrt[n]{a}}{\sqrt[n]{b}} = \sqrt[n]{\dfrac{a}{b}}$.</li>
    <li><strong>Indici diversi:</strong> riduci prima al minimo comune indice $M = \operatorname{mcm}(n, p)$ usando la proprietà invariantiva.</li>
    <li><strong>Potenza di radicale:</strong> $(\sqrt[n]{a})^m = \sqrt[n]{a^m}$.</li>
    <li><strong>Radice di radicale:</strong> $\sqrt[m]{\sqrt[n]{a}} = \sqrt[m\cdot n]{a}$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Forma del denominatore</th>
        <th>Fattore razionalizzante</th>
        <th>Risultato</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$\dfrac{c}{\sqrt{a}}$ ($a \gt 0$)</td>
        <td>$\dfrac{\sqrt{a}}{\sqrt{a}}$</td>
        <td>$\dfrac{c\sqrt{a}}{a}$</td>
      </tr>
      <tr>
        <td>$\dfrac{c}{\sqrt[n]{a^m}}$ ($a \gt 0,\; 1 \le m \lt n$)</td>
        <td>$\dfrac{\sqrt[n]{a^{n-m}}}{\sqrt[n]{a^{n-m}}}$</td>
        <td>$\dfrac{c\sqrt[n]{a^{n-m}}}{a}$</td>
      </tr>
      <tr>
        <td>$\dfrac{c}{\sqrt{a} + \sqrt{b}}$ ($a, b \ge 0,\; a \neq b$)</td>
        <td>$\dfrac{\sqrt{a} - \sqrt{b}}{\sqrt{a} - \sqrt{b}}$</td>
        <td>$\dfrac{c(\sqrt{a} - \sqrt{b})}{a - b}$</td>
      </tr>
      <tr>
        <td>$\dfrac{c}{\sqrt{a} - \sqrt{b}}$ ($a, b \ge 0,\; a \neq b$)</td>
        <td>$\dfrac{\sqrt{a} + \sqrt{b}}{\sqrt{a} + \sqrt{b}}$</td>
        <td>$\dfrac{c(\sqrt{a} + \sqrt{b})}{a - b}$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Regola del prodotto $\sqrt[n]{a}\cdot\sqrt[n]{b} = \sqrt[n]{ab}$ (per $a, b \ge 0$)</div>
  <p>Eleviamo il membro sinistro alla potenza $n$-esima, usando la proprietà della potenza di un prodotto:</p>
  $$\left(\sqrt[n]{a} \cdot \sqrt[n]{b}\right)^n = \left(\sqrt[n]{a}\right)^n \cdot \left(\sqrt[n]{b}\right)^n = a \cdot b.$$
  <p>Poiché $\sqrt[n]{a} \ge 0$ e $\sqrt[n]{b} \ge 0$, il loro prodotto è non negativo. Per l'unicità della radice aritmetica $n$-esima di $ab$, deve coincidere con $\sqrt[n]{ab}$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché $\sqrt[n]{a^m}$ si scrive come $a^{m/n}$ (per $a \gt 0$)</div>
  <p>Se vogliamo estendere la proprietà della potenza di potenza $(a^p)^q = a^{p\cdot q}$ a esponenti razionali, l'unica definizione coerente per $a^{1/n}$ deve soddisfare:</p>
  $$\left(a^{1/n}\right)^n = a^{(1/n)\cdot n} = a^1 = a.$$
  <p>Quindi $a^{1/n}$ deve essere proprio la radice $n$-esima aritmetica $\sqrt[n]{a}$. Di conseguenza $a^{m/n} = (a^{1/n})^m = (\sqrt[n]{a})^m = \sqrt[n]{a^m}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Somma algebrica di radicali e trasporto fuori radice</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Semplifica $E = \sqrt{50} - 2\sqrt{18} + \sqrt{72} - \sqrt{27}$.</p>
    <ol class="step-list">
      <li>Scomponiamo ogni radicando evidenziando i quadrati perfetti:
        <ul>
          <li>$\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2}$</li>
          <li>$2\sqrt{18} = 2\sqrt{9 \cdot 2} = 2 \cdot 3\sqrt{2} = 6\sqrt{2}$</li>
          <li>$\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$</li>
          <li>$\sqrt{27} = \sqrt{9 \cdot 3} = 3\sqrt{3}$</li>
        </ul>
      </li>
      <li>Sommiamo solo i radicali <strong>simili</strong> (quelli con $\sqrt{2}$):
      $$E = (5 - 6 + 6)\sqrt{2} - 3\sqrt{3} = 5\sqrt{2} - 3\sqrt{3}.$$
      (Non si può semplificare ulteriormente perché $\sqrt{2}$ e $\sqrt{3}$ non sono simili.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Razionalizzazione doppia e radicali con indici diversi</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> (a) Razionalizza $\dfrac{6}{\sqrt{5} - \sqrt{2}}$. (b) Riduci a un unico radicale $\dfrac{\sqrt[3]{4}}{\sqrt{2}}$.</p>
    <ol class="step-list">
      <li><strong>Parte (a):</strong> moltiplichiamo numeratore e denominatore per il coniugato $(\sqrt{5} + \sqrt{2})$, sfruttando $(A-B)(A+B) = A^2 - B^2$:
      $$\frac{6(\sqrt{5} + \sqrt{2})}{(\sqrt{5} - \sqrt{2})(\sqrt{5} + \sqrt{2})} = \frac{6(\sqrt{5} + \sqrt{2})}{5 - 2} = \frac{6(\sqrt{5} + \sqrt{2})}{3} = 2(\sqrt{5} + \sqrt{2}).$$</li>
      <li><strong>Parte (b):</strong> passiamo agli esponenti razionali (molto più rapido!):
      $$\frac{\sqrt[3]{2^2}}{\sqrt{2}} = \frac{2^{2/3}}{2^{1/2}} = 2^{\frac{2}{3} - \frac{1}{2}} = 2^{\frac{4-3}{6}} = 2^{1/6} = \sqrt[6]{2}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Radicale letterale con valore assoluto e radice annidata</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Semplifica (a) $\sqrt{x^3 y^2}$ per $x \ge 0$ e $y \lt 0$; (b) $\sqrt{2\sqrt{2\sqrt{2}}}$ scrivendola come potenza di $2$.</p>
    <ol class="step-list">
      <li><strong>Parte (a):</strong> separiamo i fattori quadrati: $\sqrt{x^2 \cdot x \cdot y^2} = |x|\cdot |y|\cdot\sqrt{x}$. Poiché $x \ge 0$, si ha $|x| = x$; poiché $y \lt 0$, si ha $|y| = -y$. Risultato: $-xy\sqrt{x}$ (che è infatti positivo, come deve essere una radice quadrata aritmetica!).</li>
      <li><strong>Parte (b):</strong> lavoriamo dall'interno verso l'esterno usando le potenze frazionarie:
      $$\sqrt{2 \cdot \sqrt{2 \cdot 2^{1/2}}} = \sqrt{2 \cdot \sqrt{2^{3/2}}} = \sqrt{2 \cdot 2^{3/4}} = \sqrt{2^{7/4}} = \left(2^{7/4}\right)^{1/2} = 2^{7/8}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 190" width="680" height="190" role="img" aria-label="Schema comparativo tra radice di indice pari e radice di indice dispari">
    <!-- Left Card: Even Index -->
    <rect x="20" y="18" width="308" height="154" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="174" y="44" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="middle">INDICE PARI  (n = 2, 4, 6, ...)</text>
    <line x1="40" y1="54" x2="308" y2="54" stroke="rgba(88, 166, 255, 0.35)" stroke-width="1.5"></line>
    <text x="40" y="79" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3">• Esiste in ℝ solo se:  <tspan font-weight="700" fill="#58a6ff">radicando ≥ 0</tspan></text>
    <text x="40" y="103" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3">• Risultato:  <tspan font-weight="700" fill="#58a6ff">sempre ≥ 0</tspan>  (√9 = +3)</text>
    <text x="40" y="127" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3">• Estrazione:  <tspan font-weight="700" fill="#e3b341">√(a²) = |a|</tspan>  (serve modulo!)</text>
    <text x="40" y="151" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3">• Esempio:  √(−4) non esiste in ℝ</text>

    <!-- Right Card: Odd Index -->
    <rect x="352" y="18" width="308" height="154" rx="8" fill="rgba(57, 197, 207, 0.11)" stroke="#39c5cf" stroke-width="2"></rect>
    <text x="506" y="44" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#39c5cf" text-anchor="middle">INDICE DISPARI  (n = 3, 5, 7, ...)</text>
    <line x1="372" y1="54" x2="640" y2="54" stroke="rgba(57, 197, 207, 0.35)" stroke-width="1.5"></line>
    <text x="372" y="79" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3">• Esiste in ℝ per:  <tspan font-weight="700" fill="#39c5cf">ogni radicando ∈ ℝ</tspan></text>
    <text x="372" y="103" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3">• Risultato:  <tspan font-weight="700" fill="#39c5cf">stesso segno del radicando</tspan></text>
    <text x="372" y="127" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3">• Estrazione:  <tspan font-weight="700" fill="#39c5cf">∛(a³) = a</tspan>  (nessun modulo)</text>
    <text x="372" y="151" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3">• Esempio:  ∛(−8) = −2 ∈ ℝ</text>
  </svg>
  <div class="visual-caption">Figura 1 — Tabella visiva di confronto rapido tra radicali a indice pari e dispari: ricorda sempre la distinzione su CE, segno del risultato e valore assoluto.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Spezzare la radice su una somma o differenza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\sqrt{a^2 + b^2} = a + b$ oppure $\sqrt{9 + 16} = \sqrt{9} + \sqrt{16} = 3 + 4 = 7$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la radice si distribuisce su prodotti e quozienti, <em>mai</em> su somme e sottrazioni. In realtà $\sqrt{9+16} = \sqrt{25} = 5 \neq 7$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> esegui sempre prima le somme sotto radice; $\sqrt{a^2 + b^2}$ non si può semplificare!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scrivere $\sqrt{16} = \pm 4$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> confondere le soluzioni di $x^2 = 16$ ($x = \pm 4$) con il valore del simbolo $\sqrt{16}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la radice quadrata aritmetica è una funzione, quindi restituisce un solo valore (quello non negativo).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\sqrt{16} = +4$ (sempre positivo!); è solo risolvendo $x^2 = 16$ che si scrive $x = \pm\sqrt{16} = \pm 4$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Portare un segno meno dentro una radice quadrata</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $-3\sqrt{2} = \sqrt{(-3)^2 \cdot 2} = \sqrt{18}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il membro sinistro è negativo, quello destro è positivo!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> lascia il segno meno fuori dalla radice di indice pari: $-3\sqrt{2} = -\sqrt{9 \cdot 2} = -\sqrt{18}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare il valore assoluto nell'estrazione con lettere</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> semplificare $\sqrt[4]{x^4} = x$ oppure $\sqrt{x^6} = x^3$ senza ipotesi su $x$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = -2$, $\sqrt{(-2)^6} = \sqrt{64} = +8$, mentre $x^3 = -8$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi $\sqrt[4]{x^4} = |x|$ e $\sqrt{x^6} = |x^3| = |x|^3$ quando il segno di $x$ non è noto.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Indice pari:</strong> esiste solo per radicando $\ge 0$, dà sempre risultato $\ge 0$, e $\sqrt[2k]{a^{2k}} = |a|$.</li>
    <li><strong>Indice dispari:</strong> esiste per ogni reale, conserva il segno del radicando, e $\sqrt[2k+1]{a^{2k+1}} = a$.</li>
    <li>La radice si distribuisce su <strong>prodotti e quozienti</strong>, mai su somme e sottrazioni ($\sqrt{a^2+b^2} \neq a+b$).</li>
    <li>Si sommano solo <strong>radicali simili</strong> (stesso indice e stesso radicando).</li>
    <li>Razionalizzazione binomia: moltiplica sopra e sotto per il coniugato ($\sqrt{a} \mp \sqrt{b}$).</li>
    <li>Esponenti razionali: $\sqrt[n]{a^m} = a^{m/n}$ (per $a \gt 0$) — strumento velocissimo per semplificare radici di indice diverso o annidate.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Semplifica le seguenti espressioni numeriche:</p><ol><li>$\sqrt{75} - \sqrt{48} + 2\sqrt{12} - \sqrt{27}$</li><li>$\sqrt[3]{54} - 2\sqrt[3]{16} + \sqrt[3]{-2}$</li></ol>`,
      answer: String.raw`1) $2\sqrt{3}$; 2) $-2\sqrt[3]{2}$.`,
      solution: String.raw`
<ol>
  <li>$\sqrt{75} = 5\sqrt{3}$, $\sqrt{48} = 4\sqrt{3}$, $2\sqrt{12} = 4\sqrt{3}$, $\sqrt{27} = 3\sqrt{3}$.
  Somma: $(5 - 4 + 4 - 3)\sqrt{3} = 2\sqrt{3}$.</li>
  <li>$\sqrt[3]{54} = \sqrt[3]{27 \cdot 2} = 3\sqrt[3]{2}$; $-2\sqrt[3]{16} = -2\sqrt[3]{8\cdot 2} = -4\sqrt[3]{2}$; $\sqrt[3]{-2} = -\sqrt[3]{2}$.
  Somma: $(3 - 4 - 1)\sqrt[3]{2} = -2\sqrt[3]{2}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Razionalizza i denominatori e semplifica:</p><ol><li>$\dfrac{10}{\sqrt{5}}$</li><li>$\dfrac{4}{\sqrt[3]{2}}$</li><li>$\dfrac{2}{\sqrt{7} + \sqrt{5}}$</li></ol>`,
      answer: String.raw`1) $2\sqrt{5}$; 2) $2\sqrt[3]{4}$; 3) $\sqrt{7} - \sqrt{5}$.`,
      solution: String.raw`
<ol>
  <li>$\dfrac{10\sqrt{5}}{5} = 2\sqrt{5}$.</li>
  <li>Moltiplichiamo per $\sqrt[3]{2^2}$: $\dfrac{4\sqrt[3]{4}}{\sqrt[3]{2^3}} = \dfrac{4\sqrt[3]{4}}{2} = 2\sqrt[3]{4}$.</li>
  <li>Moltiplichiamo per $(\sqrt{7} - \sqrt{5})$: $\dfrac{2(\sqrt{7}-\sqrt{5})}{7 - 5} = \dfrac{2(\sqrt{7}-\sqrt{5})}{2} = \sqrt{7} - \sqrt{5}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Scrivi come unica potenza di base $3$ l'espressione (senza approssimazioni):</p><p>$$K = \frac{\sqrt{27} \cdot \sqrt[3]{9}}{3^{-1/6} \cdot \sqrt[6]{3}}.$$</p>`,
      answer: String.raw`$K = 3^{13/6}$ (cioè $9\sqrt[6]{3}$).`,
      solution: String.raw`
<p>Convertiamo ogni fattore in potenza di $3$:</p>
<ul>
  <li>$\sqrt{27} = (3^3)^{1/2} = 3^{3/2}$</li>
  <li>$\sqrt[3]{9} = (3^2)^{1/3} = 3^{2/3}$</li>
  <li>$3^{-1/6}$</li>
  <li>$\sqrt[6]{3} = 3^{1/6}$</li>
</ul>
<p>Applichiamo le proprietà delle potenze (denominatore: $3^{-1/6 + 1/6} = 3^0 = 1$):</p>
$$K = 3^{\frac{3}{2} + \frac{2}{3} - 0} = 3^{\frac{9 + 4}{6}} = 3^{13/6} = 3^{2 + 1/6} = 9\sqrt[6]{3}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Ordina in senso crescente senza calcolatrice i tre radicali $\sqrt{2}$, $\sqrt[3]{3}$ e $\sqrt[6]{6}$.</p>`,
      answer: String.raw`$\sqrt[6]{6} \lt \sqrt{2} \lt \sqrt[3]{3}$.`,
      solution: String.raw`
<p>Riduciamo i tre radicali allo stesso indice $M = \operatorname{mcm}(2, 3, 6) = 6$:</p>
<ul>
  <li>$\sqrt{2} = \sqrt[6]{2^3} = \sqrt[6]{8}$.</li>
  <li>$\sqrt[3]{3} = \sqrt[6]{3^2} = \sqrt[6]{9}$.</li>
  <li>$\sqrt[6]{6}$ (già con indice $6$).</li>
</ul>
<p>Poiché la funzione radice sesta è crescente per radicandi positivi, confrontiamo i radicandi: $6 \lt 8 \lt 9 \implies \sqrt[6]{6} \lt \sqrt{2} \lt \sqrt[3]{3}$.</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>L'espressione $\left(\sqrt{3} + \sqrt{12}\right)^2 - \dfrac{6}{\sqrt{3}}$ è uguale a:</p>`,
      options: [
        { label: "A", text: String.raw`$15 - 2\sqrt{3}$` },
        { label: "B", text: String.raw`$27 - 2\sqrt{3}$` },
        { label: "C", text: String.raw`$27 - 6\sqrt{3}$` },
        { label: "D", text: String.raw`$15 - 6\sqrt{3}$` },
        { label: "E", text: String.raw`$25$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Semplifichiamo prima dentro la parentesi: $\sqrt{12} = 2\sqrt{3}$, quindi $\sqrt{3} + 2\sqrt{3} = 3\sqrt{3}$.</p>
<p>Eleviamo al quadrato: $(3\sqrt{3})^2 = 9 \cdot 3 = 27$.</p>
<p>Razionalizziamo la frazione: $\dfrac{6}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.</p>
<p>Risultato: $27 - 2\sqrt{3}$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($15 - 2\sqrt{3}$):</strong> errore di chi calcola $(\sqrt{3}+\sqrt{12})^2 = 3 + 12 = 15$ dimenticando il doppio prodotto $2\sqrt{36} = 12$!</li>
    <li><strong>C ($27 - 6\sqrt{3}$):</strong> dimentica di dividere $6$ per $3$ quando razionalizza $\frac{6}{\sqrt{3}}$.</li>
    <li><strong>D ($15 - 6\sqrt{3}$):</strong> combina entrambi gli errori precedenti.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Se $a \lt 0$ e $b \gt 0$, quale delle seguenti espressioni è equivalente a $\sqrt{9a^2 b^4} + \sqrt[3]{-8a^3 b^3}$?</p>`,
      options: [
        { label: "A", text: String.raw`$ab(3b - 2)$` },
        { label: "B", text: String.raw`$-ab(3b + 2)$` },
        { label: "C", text: String.raw`$ab(3b + 2)$` },
        { label: "D", text: String.raw`$a b^2 - 2ab$` },
        { label: "E", text: String.raw`$3ab^2 + 2ab$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Estraiamo con cura entrambi i radicali:</p>
<ul>
  <li><strong>Primo radicale (indice pari):</strong> $\sqrt{9a^2 b^4} = 3|a|\cdot|b^2|$. Poiché $a \lt 0$, si ha $|a| = -a$; poiché $b^2 \gt 0$, si ha $|b^2| = b^2$. Quindi $\sqrt{9a^2 b^4} = -3ab^2$.</li>
  <li><strong>Secondo radicale (indice dispari):</strong> nessun modulo! $\sqrt[3]{-8a^3 b^3} = -2ab$.</li>
</ul>
<p>Sommiamo e raccogliamo $-ab$:</p>
$$-3ab^2 - 2ab = -ab(3b + 2).$$
<p><em>Verifica rapida con $a = -1, b = 1$:</em> $\sqrt{9} + \sqrt[3]{8} = 3 + 2 = 5$. Controllo opzione B: $-(-1)(1)(3+2) = 5$! Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($ab(3b-2)$):</strong> errore di chi dimentica il valore assoluto nel primo radicale ottenendo $+3ab^2 - 2ab$.</li>
    <li><strong>C ($ab(3b+2)$):</strong> opposto del risultato esatto (dà $-5$ per $a=-1, b=1$).</li>
    <li><strong>E ($3ab^2 + 2ab$):</strong> dimentica entrambi i segni meno.</li>
  </ul>
</div>
`
    }
  ]
};
