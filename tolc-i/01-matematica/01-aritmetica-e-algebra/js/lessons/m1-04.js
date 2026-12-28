window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-04"] = {
  id: "m1-04",
  sections: {
    intro: String.raw`
<p>Le <strong>frazioni</strong> e i <strong>numeri decimali</strong> sono due modi equivalenti di scrivere i numeri razionali $\mathbb{Q}$. Nel TOLC-I — dove <strong>non è consentito l'uso della calcolatrice</strong> — saper semplificare frazioni prima di moltiplicare, confrontare rapidamente due rapporti, convertire un decimale periodico nella sua frazione generatrice ed eseguire stime accurate fa la differenza tra finire il test in anticipo e perdere tempo in conti lunghi.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Applicare la proprietà invariantiva per semplificare frazioni ai minimi termini e trovare denominatori comuni ottimali tramite $\operatorname{mcm}$.</li>
  <li>Eseguire senza errori addizione, sottrazione, moltiplicazione, divisione, frazioni di frazioni e confronto tra frazioni.</li>
  <li>Stabilire a priori (senza dividere!) se una frazione ridotta genera un decimale finito, periodico semplice o periodico misto.</li>
  <li>Convertire qualsiasi numero decimale finito o periodico nella sua frazione generatrice e padroneggiare l'identità $0{,}\overline{9} = 1$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede proprietà delle operazioni e legge dei segni (Lezione 1.2) e calcolo di $\operatorname{MCD}$ e $\operatorname{mcm}$ (Lezione 1.3).</p>
`,
    theory: String.raw`
<h3>1. Frazioni equivalenti e riduzione ai minimi termini</h3>
<p>Una frazione $\frac{a}{b}$ (con $a \in \mathbb{Z}$, $b \in \mathbb{Z}\setminus\{0\}$) rappresenta il quoziente tra numeratore $a$ e denominatore $b$. Infinite frazioni diverse rappresentano lo stesso numero razionale: ad esempio $\frac{2}{3} = \frac{4}{6} = \frac{-6}{-9}$. La <strong>proprietà invariantiva</strong> stabilisce che moltiplicando o dividendo entrambi i termini per lo stesso numero non nullo $k$, il valore non cambia.</p>
<p>Una frazione si dice <strong>ridotta ai minimi termini</strong> (o <em>irriducibile</em>) quando $\operatorname{MCD}(|a|, |b|) = 1$. Per ridurre rapidamente una frazione ai minimi termini si dividono numeratore e denominatore per il loro $\operatorname{MCD}$. È inoltre buona norma tenere il segno meno davanti alla linea di frazione o al numeratore: $\frac{3}{-5} = \frac{-3}{5} = -\frac{3}{5}$.</p>

<h3>2. Operazioni e confronto rapido</h3>
<p>Per sommare o sottrarre frazioni serve lo stesso denominatore; il più conveniente è il $\operatorname{mcm}$ dei denominatori (non necessariamente il loro prodotto, che gonfia i calcoli!). Per moltiplicare invece basta moltiplicare numeratori tra loro e denominatori tra loro, ma conviene sempre eseguire prima la <strong>semplificazione a croce</strong>. Dividere per una frazione $\frac{c}{d}$ ($c\neq 0$) equivale a moltiplicare per la sua reciproca $\frac{d}{c}$.</p>
<p>Per <strong>confrontare</strong> due frazioni $\frac{a}{b}$ e $\frac{c}{d}$ con denominatori positivi ($b, d \gt 0$), il metodo più rapido è il <strong>prodotto in croce</strong>: $\frac{a}{b} \lt \frac{c}{d} \iff ad \lt bc$. Altri trucchi velocissimi per il TOLC-I: se due frazioni positive hanno lo stesso numeratore, è maggiore quella con denominatore minore; se sono frazioni proprie ($\lt 1$) del tipo $\frac{n}{n+1}$, all'aumentare di $n$ si avvicinano sempre più a $1$, quindi crescono ($\frac{3}{4} \lt \frac{5}{6} \lt \frac{99}{100}$).</p>

<h3>3. Dalla frazione al decimale e viceversa</h3>
<p>Eseguendo la divisione $a : b$ tra due interi, i resti possibili sono soltanto $0, 1, \dots, b-1$ (un numero finito!). Quindi o a un certo punto il resto diventa $0$ — generando un <strong>decimale finito</strong> — oppure un resto si ripete, costringendo da quel punto in poi anche le cifre del quoziente a ripetersi identicamente all'infinito — generando un <strong>decimale periodico</strong>.</p>
<p>È possibile prevedere il tipo di decimale guardando solo il denominatore $b$ della frazione <em>già ridotta ai minimi termini</em>:</p>
<ul>
  <li>Solo fattori $2$ e/o $5$ $\Rightarrow$ <strong>decimale finito</strong> (perché possiamo moltiplicare fino a ottenere una potenza di $10$).</li>
  <li>Nessun fattore $2$ né $5$ $\Rightarrow$ <strong>decimale periodico semplice</strong> (il periodo inizia subito dopo la virgola).</li>
  <li>Sia fattori $2$/$5$ sia altri primi $\Rightarrow$ <strong>decimale periodico misto</strong> (presenza di un <em>antiperiodo</em> tra virgola e periodo).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Classificazione delle frazioni</div>
  <p>Considerata la frazione $\frac{a}{b}$ con $a, b \in \mathbb{N}$ e $b \neq 0$:</p>
  <ul>
    <li><strong>Propria:</strong> $a \lt b$ (valore $\lt 1$, es. $\frac{3}{7}$).</li>
    <li><strong>Impropria:</strong> $a \gt b$ e $a$ non multiplo di $b$ (valore $\gt 1$, es. $\frac{7}{4} = 1 + \frac{3}{4}$).</li>
    <li><strong>Apparente:</strong> $a$ è multiplo di $b$ (valore intero, es. $\frac{12}{4} = 3$).</li>
    <li><strong>Irriducibile:</strong> $\operatorname{MCD}(|a|, |b|) = 1$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Numeri decimali limitati, periodici semplici e misti</div>
  <ul>
    <li><strong>Limitato (finito):</strong> numero finito di cifre decimali dopo la virgola (es. $2{,}375$).</li>
    <li><strong>Periodico semplice:</strong> dopo la virgola compare subito un blocco finito di cifre (<em>periodo</em>) che si ripete indefinitamente (es. $1{,}\overline{27} = 1{,}272727\dots$).</li>
    <li><strong>Periodico misto:</strong> tra la virgola e il periodo compare un blocco finito di cifre che non si ripete (<em>antiperiodo</em>) (es. $0{,}3\overline{18} = 0{,}3181818\dots$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Frazione generatrice</div>
  <p>Dato un numero decimale finito o periodico $x$, la sua <strong>frazione generatrice</strong> è l'unica frazione irriducibile $\frac{p}{q}$ (con $q \gt 0$) il cui sviluppo decimale coincide con $x$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Operazioni tra frazioni (con $b, d \neq 0$)</div>
  <ul>
    <li><strong>Equivalenza:</strong> $\dfrac{a}{b} = \dfrac{c}{d} \iff a\cdot d = b\cdot c$.</li>
    <li><strong>Somma e differenza:</strong> $\dfrac{a}{b} \pm \dfrac{c}{d} = \dfrac{a \cdot \frac{m}{b} \pm c \cdot \frac{m}{d}}{m}$, dove $m = \operatorname{mcm}(b, d)$.</li>
    <li><strong>Moltiplicazione:</strong> $\dfrac{a}{b} \cdot \dfrac{c}{d} = \dfrac{a \cdot c}{b \cdot d}$.</li>
    <li><strong>Divisione ($c \neq 0$):</strong> $\dfrac{a}{b} : \dfrac{c}{d} = \dfrac{\;a/b\;}{\;c/d\;} = \dfrac{a}{b} \cdot \dfrac{d}{c} = \dfrac{a \cdot d}{b \cdot c}$.</li>
    <li><strong>Confronto (con $b, d \gt 0$):</strong> $\dfrac{a}{b} \lt \dfrac{c}{d} \iff a\cdot d \lt b\cdot c$.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regole per la frazione generatrice</div>
  <p><em>(Poi semplificare sempre ai minimi termini!)</em></p>
  <ul>
    <li><strong>Decimale limitato</strong> (con $n$ cifre dopo la virgola):
    $$\frac{\text{numero senza virgola}}{10^n} \qquad \text{es. } 2{,}35 = \frac{235}{100} = \frac{47}{20}.$$</li>
    <li><strong>Periodico semplice</strong> (con $p$ cifre nel periodo):
    $$\frac{(\text{numero senza virgola}) - (\text{parte intera})}{\underbrace{99\dots 9}_{p\text{ cifre } 9}} \qquad \text{es. } 2{,}\overline{15} = \frac{215 - 2}{99} = \frac{213}{99} = \frac{71}{33}.$$</li>
    <li><strong>Periodico misto</strong> (con $p$ cifre nel periodo e $a$ cifre nell'antiperiodo):
    $$\frac{(\text{numero senza virgola}) - (\text{cifre prima del periodo})}{\underbrace{99\dots 9}_{p\text{ volte}}\underbrace{00\dots 0}_{a\text{ volte}}} \qquad \text{es. } 1{,}3\overline{27} = \frac{1327 - 13}{990} = \frac{1314}{990} = \frac{73}{55}.$$</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Denominatore $b$ (frazione irriducibile)</th>
        <th>Tipo di numero decimale</th>
        <th>Esempio</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$b = 2^r \cdot 5^s$ (solo $2$ e/o $5$)</td>
        <td>Decimale <strong>limitato</strong> con $\max(r, s)$ cifre decimali</td>
        <td>$\dfrac{7}{40} = \dfrac{7}{2^3\cdot 5} = 0{,}175$ (3 cifre)</td>
      </tr>
      <tr>
        <td>Né $2$ né $5$ dividono $b$</td>
        <td>Periodico <strong>semplice</strong></td>
        <td>$\dfrac{5}{11} = 0{,}\overline{45}$</td>
      </tr>
      <tr>
        <td>$b$ divisibile per $2$ o $5$ <em>e</em> per un altro primo</td>
        <td>Periodico <strong>misto</strong> con $\max(r, s)$ cifre di antiperiodo</td>
        <td>$\dfrac{5}{12} = \dfrac{5}{2^2\cdot 3} = 0{,}41\overline{6}$ (2 cifre)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché compare $99\dots 900\dots 0$ nella frazione generatrice</div>
  <p>Consideriamo un numero periodico misto, ad esempio $x = 1{,}3\overline{27}$ (antiperiodo di $a = 1$ cifra, periodo di $p = 2$ cifre).</p>
  <ol>
    <li>Moltiplichiamo $x$ per $10^{a+p} = 10^3 = 1000$ in modo da spostare la virgola subito <em>dopo il primo periodo</em>:
    $$1000x = 1327{,}272727\dots$$</li>
    <li>Moltiplichiamo $x$ per $10^a = 10^1 = 10$ in modo da spostare la virgola subito <em>prima del periodo</em>:
    $$10x = 13{,}272727\dots$$</li>
    <li>Sottraiamo membro a membro: le infinite code decimali identiche $0{,}272727\dots$ si cancellano esattamente!
    $$(1000 - 10)x = 1327 - 13 \implies 990x = 1314 \implies x = \frac{1314}{990} = \frac{73}{55}.$$</li>
  </ol>
  <p>In generale $10^{a+p} - 10^a = 10^a(10^p - 1)$ si scrive proprio come $p$ cifre $9$ seguite da $a$ cifre $0$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché $0{,}\overline{9} = 1$ esatto</div>
  <p>Poniamo $x = 0{,}\overline{9} = 0{,}9999\dots$. Moltiplichiamo per $10$: $10x = 9{,}9999\dots$. Sottraiamo $x$: $9x = 9$, dunque $x = \dfrac{9}{9} = 1$.</p>
  <p>In alternativa: $1 = 3 \cdot \dfrac{1}{3} = 3 \cdot 0{,}3333\dots = 0{,}9999\dots = 0{,}\overline{9}$. Non è un'approssimazione: due numeri reali distinti dovrebbero avere almeno un altro numero tra loro, e non esiste alcun numero reale compreso tra $0{,}\overline{9}$ e $1$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Espressione con frazioni, decimali periodici e frazioni doppie</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il valore esatto di $E = \dfrac{0{,}\overline{3} + \frac{1}{2}}{1 - 0{,}25} \cdot \dfrac{9}{10}$.</p>
    <ol class="step-list">
      <li>Convertiamo i decimali in frazioni irriducibili: $0{,}\overline{3} = \frac{3}{9} = \frac{1}{3}$; $0{,}25 = \frac{25}{100} = \frac{1}{4}$.</li>
      <li>Calcoliamo numeratore e denominatore della prima frazione:
        <ul>
          <li>$\dfrac{1}{3} + \dfrac{1}{2} = \dfrac{2+3}{6} = \dfrac{5}{6}$.</li>
          <li>$1 - \dfrac{1}{4} = \dfrac{3}{4}$.</li>
        </ul>
      </li>
      <li>Trasformiamo la frazione doppia in moltiplicazione per il reciproco: $\dfrac{5/6}{3/4} = \dfrac{5}{6} \cdot \dfrac{4}{3} = \dfrac{20}{18} = \dfrac{10}{9}$.</li>
      <li>Moltiplichiamo per $\dfrac{9}{10}$ semplificando a croce: $E = \dfrac{10}{9} \cdot \dfrac{9}{10} = 1$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Ordinamento di quattro frazioni senza calcolatrice</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Ordina in senso crescente le frazioni $\dfrac{7}{12},\; \dfrac{3}{5},\; \dfrac{5}{8},\; \dfrac{11}{20}$.</p>
    <ol class="step-list">
      <li>Troviamo il $\operatorname{mcm}$ dei denominatori $12=2^2\cdot 3$, $5$, $8=2^3$, $20=2^2\cdot 5$: si ha $\operatorname{mcm} = 2^3 \cdot 3 \cdot 5 = 120$.</li>
      <li>Trasformiamo ogni frazione con denominatore $120$:
        <ul>
          <li>$\dfrac{7}{12} = \dfrac{70}{120}$, $\quad \dfrac{3}{5} = \dfrac{72}{120}$, $\quad \dfrac{5}{8} = \dfrac{75}{120}$, $\quad \dfrac{11}{20} = \dfrac{66}{120}$.</li>
        </ul>
      </li>
      <li>A parità di denominatore positivo ordiniamo i numeratori ($66 \lt 70 \lt 72 \lt 75$):
      $$\frac{11}{20} \lt \frac{7}{12} \lt \frac{3}{5} \lt \frac{5}{8}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Problema TOLC-I su frazioni successive di un intero</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un serbatoio viene svuotato dei $\frac{2}{5}$ della sua capacità al mattino. Nel pomeriggio viene prelevato $\frac{1}{3}$ dell'acqua <em>rimasta</em>. Se alla fine nel serbatoio ci sono ancora $60$ litri, qual era la capacità iniziale?</p>
    <ol class="step-list">
      <li>Dopo il mattino rimane: $1 - \dfrac{2}{5} = \dfrac{3}{5}$ della capacità iniziale.</li>
      <li>Nel pomeriggio si toglie $\dfrac{1}{3}$ del <em>rimanente</em>, quindi ne resta $\dfrac{2}{3}$: la frazione rimasta alla fine è $\dfrac{2}{3} \cdot \dfrac{3}{5} = \dfrac{2}{5}$ della capacità iniziale.</li>
      <li>Sappiamo che $\dfrac{2}{5}$ del totale corrispondono a $60$ litri.</li>
      <li>Dunque $\dfrac{1}{5}$ vale $60 : 2 = 30$ litri, e l'intero serbatoio ($\dfrac{5}{5}$) contiene $30 \cdot 5 = 150$ litri.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 205" width="700" height="205" role="img" aria-label="Schema decisionale per determinare il tipo di numero decimale generato da una frazione">
    <text x="350" y="25" font-family="system-ui, sans-serif" font-size="14.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Schema rapido: che decimale genera la frazione a/b?</text>

    <!-- Step 1 -->
    <rect x="200" y="42" width="300" height="36" rx="6" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="350" y="65" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">1. Riduci a/b ai minimi termini!</text>

    <line x1="350" y1="78" x2="350" y2="96" stroke="#c9d1d9" stroke-width="2"></line>

    <!-- Step 2 -->
    <rect x="175" y="96" width="350" height="34" rx="6" fill="#21262d" stroke="#c9d1d9" stroke-width="1.8"></rect>
    <text x="350" y="118" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="#e6edf3" text-anchor="middle">2. Scomponi il denominatore b in fattori primi</text>

    <!-- Branches -->
    <line x1="250" y1="130" x2="120" y2="152" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="350" y1="130" x2="350" y2="152" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="450" y1="130" x2="580" y2="152" stroke="#c9d1d9" stroke-width="1.8"></line>

    <!-- Leaf 1 -->
    <rect x="20" y="152" width="200" height="44" rx="6" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="120" y="170" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Solo 2 e/o 5</text>
    <text x="120" y="187" font-family="system-ui, sans-serif" font-size="12" fill="#c9d1d9" text-anchor="middle">Decimale LIMITATO</text>

    <!-- Leaf 2 -->
    <rect x="250" y="152" width="200" height="44" rx="6" fill="rgba(57, 197, 207, 0.11)" stroke="#39c5cf" stroke-width="2"></rect>
    <text x="350" y="170" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">Né 2 né 5</text>
    <text x="350" y="187" font-family="system-ui, sans-serif" font-size="12" fill="#c9d1d9" text-anchor="middle">Periodico SEMPLICE</text>

    <!-- Leaf 3 -->
    <rect x="480" y="152" width="200" height="44" rx="6" fill="rgba(227, 179, 65, 0.12)" stroke="#e3b341" stroke-width="2"></rect>
    <text x="580" y="170" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">2/5 insieme ad altri primi</text>
    <text x="580" y="187" font-family="system-ui, sans-serif" font-size="12" fill="#c9d1d9" text-anchor="middle">Periodico MISTO</text>
  </svg>
  <div class="visual-caption">Figura 1 — Il passo 1 è obbligatorio! Ad esempio $\frac{3}{15}$ ha $3$ nel denominatore, ma ridotta è $\frac{1}{5} = 0{,}2$ (decimale limitato!).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 680 96" width="680" height="96" role="img" aria-label="Rappresentazione a barra dell'Esempio 3: 2/5 svuotati, 1/5 svuotato nel pomeriggio, 2/5 rimasti">
    <text x="340" y="20" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Visualizzazione a barra dell'Esempio 3 (capacità divisa in 5 quinti)</text>
    <!-- 5 segments from x=60 to x=620 (each 112px) -->
    <rect x="60" y="34" width="224" height="36" fill="rgba(247, 129, 102, 0.20)" stroke="#f78166" stroke-width="1.8"></rect>
    <rect x="284" y="34" width="112" height="36" fill="rgba(227, 179, 65, 0.20)" stroke="#e3b341" stroke-width="1.8"></rect>
    <rect x="396" y="34" width="224" height="36" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <line x1="172" y1="34" x2="172" y2="70" stroke="#f78166" stroke-width="1" stroke-dasharray="4,3"></line>
    <line x1="508" y1="34" x2="508" y2="70" stroke="#58a6ff" stroke-width="1" stroke-dasharray="4,3"></line>
    <text x="172" y="57" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">Mattino: 2/5 (60 L)</text>
    <text x="340" y="57" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">1/3 di 3/5 = 1/5</text>
    <text x="508" y="57" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Rimasti: 2/5 = 60 L</text>
    <text x="340" y="88" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">Ogni quinto vale 30 L → Capacità totale = 5 × 30 L = 150 L</text>
  </svg>
  <div class="visual-caption">Figura 2 — Nei problemi di frazioni successive, il modello a barra evita l'errore di sommare frazioni riferite a totali diversi.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Sommare numeratori con numeratori e denominatori con denominatori</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{1+1}{2+3} = \dfrac{2}{5}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si sommano metà e terzi, che sono unità di misura diverse; inoltre $\frac{2}{5} = 0{,}4$ è persino più piccolo del solo $\frac{1}{2} = 0{,}5$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riduci prima a denominatore comune: $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{3+2}{6} = \dfrac{5}{6}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Semplificare termini di una somma anziché fattori di un prodotto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\dfrac{6 + 3}{3} = \dfrac{6 + \cancel{3}}{\cancel{3}} = 6$ (o peggio $6 + 1 = 7$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la proprietà invariantiva vale solo dividendo <em>tutto</em> il numeratore e <em>tutto</em> il denominatore per lo stesso fattore.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> raccogli prima il fattore comune o separa la somma: $\dfrac{6+3}{3} = \dfrac{3(2+1)}{3} = 2 + 1 = 3$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Classificare il decimale senza ridurre prima la frazione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\dfrac{7}{14}$ è periodico semplice perché $14$ contiene il fattore $7$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il criterio sui fattori di $b$ vale soltanto per frazioni <em>irriducibili</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riduci sempre prima ai minimi termini: $\dfrac{7}{14} = \dfrac{1}{2} = 0{,}5$ (decimale limitato).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Sottrarre solo la parte intera nei periodici misti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $1{,}2\overline{3} = \dfrac{123 - 1}{90} = \dfrac{122}{90}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nel periodico misto va sottratto tutto il numero formato dalle cifre <em>prima del periodo</em> (parte intera + antiperiodo), non solo la parte intera.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $1{,}2\overline{3} = \dfrac{123 - 12}{90} = \dfrac{111}{90} = \dfrac{37}{30}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Due frazioni $\frac{a}{b}$ e $\frac{c}{d}$ sono equivalenti se e solo se $ad = bc$; semplifica sempre dividendo per $\operatorname{MCD}(|a|, |b|)$.</li>
    <li>Addizione/sottrazione richiedono denominatore comune ($\operatorname{mcm}$); moltiplicazione si semplifica a croce; divisione = prodotto per il reciproco.</li>
    <li>Per confrontare frazioni con denominatori positivi usa il prodotto in croce: $\frac{a}{b} \lt \frac{c}{d} \iff ad \lt bc$.</li>
    <li>Non si semplificano mai addendi in una frazione, ma solo fattori comuni all'intero numeratore e denominatore.</li>
    <li>Per prevedere il tipo di decimale riduci prima ai minimi termini e guarda i fattori primi del denominatore: solo $2, 5 \to$ limitato; né $2$ né $5 \to$ periodico semplice; entrambi $\to$ periodico misto.</li>
    <li>Nella frazione generatrice: al denominatore tanti $9$ quante le cifre del periodo e tanti $0$ quante quelle dell'antiperiodo; al numeratore sottrai tutto ciò che precede il periodo.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Trasforma in frazione generatrice ridotta ai minimi termini i seguenti numeri decimali:</p><p>$0{,}48$, $\quad 1{,}\overline{6}$, $\quad 0{,}2\overline{18}$, $\quad 3{,}1\overline{5}$.</p>`,
      answer: String.raw`$\frac{12}{25}$, $\frac{5}{3}$, $\frac{12}{55}$, $\frac{142}{45}$.`,
      solution: String.raw`
<ol>
  <li>$0{,}48 = \dfrac{48}{100} = \dfrac{12}{25}$ (dividendo per $4$).</li>
  <li>$1{,}\overline{6} = \dfrac{16 - 1}{9} = \dfrac{15}{9} = \dfrac{5}{3}$.</li>
  <li>$0{,}2\overline{18} = \dfrac{218 - 2}{990} = \dfrac{216}{990} = \dfrac{12}{55}$ (dividendo per $\operatorname{MCD}(216,990)=18$).</li>
  <li>$3{,}1\overline{5} = \dfrac{315 - 31}{90} = \dfrac{284}{90} = \dfrac{142}{45}$ (dividendo per $2$; $142 = 2\cdot 71$ e $45 = 3^2\cdot 5$ sono coprimi).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Senza eseguire le divisioni, indica quali tra le seguenti frazioni generano un decimale <strong>limitato</strong>, un <strong>periodico semplice</strong> o un <strong>periodico misto</strong>:</p><p>$$\frac{9}{24}, \quad \frac{11}{30}, \quad \frac{14}{35}, \quad \frac{7}{13}, \quad \frac{21}{28}.$$</p>`,
      answer: String.raw`Limitato: $\frac{9}{24}, \frac{14}{35}, \frac{21}{28}$; periodico semplice: $\frac{7}{13}$; periodico misto: $\frac{11}{30}$.`,
      solution: String.raw`
<ol>
  <li>$\dfrac{9}{24} = \dfrac{3}{8} = \dfrac{3}{2^3}$: solo fattore $2 \Rightarrow$ <strong>limitato</strong> ($0{,}375$).</li>
  <li>$\dfrac{11}{30} = \dfrac{11}{2\cdot 3\cdot 5}$ (già ridotta): contiene $2, 5$ e $3 \Rightarrow$ <strong>periodico misto</strong> ($0{,}3\overline{6}$).</li>
  <li>$\dfrac{14}{35} = \dfrac{2}{5}$: solo fattore $5 \Rightarrow$ <strong>limitato</strong> ($0{,}4$).</li>
  <li>$\dfrac{7}{13}$ (già ridotta): $13$ è diverso da $2$ e $5 \Rightarrow$ <strong>periodico semplice</strong>.</li>
  <li>$\dfrac{21}{28} = \dfrac{3}{4} = \dfrac{3}{2^2}$: solo fattore $2 \Rightarrow$ <strong>limitato</strong> ($0{,}75$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Calcola il valore esatto della seguente espressione:</p><p>$$E = \left(\frac{5}{6} - 0{,}\overline{6}\right) : \left(1{,}5 - \frac{5}{4}\right) + \frac{2}{3} \cdot 0{,}2\overline{5}.$$</p>`,
      answer: String.raw`$E = \frac{113}{135}$`,
      solution: String.raw`
<ol>
  <li>Convertiamo i decimali: $0{,}\overline{6} = \frac{6}{9} = \frac{2}{3}$; $1{,}5 = \frac{3}{2}$; $0{,}2\overline{5} = \frac{25-2}{90} = \frac{23}{90}$.</li>
  <li>Prima parentesi: $\dfrac{5}{6} - \dfrac{2}{3} = \dfrac{5 - 4}{6} = \dfrac{1}{6}$.</li>
  <li>Seconda parentesi: $\dfrac{3}{2} - \dfrac{5}{4} = \dfrac{6 - 5}{4} = \dfrac{1}{4}$.</li>
  <li>Divisione: $\dfrac{1}{6} : \dfrac{1}{4} = \dfrac{1}{6} \cdot 4 = \dfrac{2}{3}$.</li>
  <li>Prodotto: $\dfrac{2}{3} \cdot \dfrac{23}{90} = \dfrac{23}{135}$ (semplificando $2$ con $90 \to 45$).</li>
  <li>Somma finale: $\dfrac{2}{3} + \dfrac{23}{135} = \dfrac{90 + 23}{135} = \dfrac{113}{135}$. (Poiché $113$ è primo e non divide $135$, è già ridotta.)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina la frazione compresa esattamente a metà tra $\dfrac{3}{7}$ e $\dfrac{5}{9}$, e disponi le tre frazioni in ordine crescente.</p>`,
      answer: String.raw`$\frac{31}{63}$; ordine: $\frac{3}{7} \lt \frac{31}{63} \lt \frac{5}{9}$.`,
      solution: String.raw`
<ol>
  <li>La frazione esattamente a metà è la media aritmetica:
  $$m = \frac{1}{2}\left(\frac{3}{7} + \frac{5}{9}\right) = \frac{1}{2}\left(\frac{27 + 35}{63}\right) = \frac{1}{2} \cdot \frac{62}{63} = \frac{31}{63}.$$</li>
  <li>Controllo dell'ordine (con denominatore $63$): $\dfrac{3}{7} = \dfrac{27}{63}$, $\; m = \dfrac{31}{63}$, $\; \dfrac{5}{9} = \dfrac{35}{63}$. La distanza è $\frac{4}{63}$ da entrambi gli estremi!</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti frazioni è la <strong>più grande</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{7}{10}$` },
        { label: "B", text: String.raw`$\dfrac{11}{15}$` },
        { label: "C", text: String.raw`$\dfrac{13}{18}$` },
        { label: "D", text: String.raw`$\dfrac{17}{24}$` },
        { label: "E", text: String.raw`$\dfrac{21}{30}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Convertiamo le cinque frazioni con denominatore comune $\operatorname{mcm}(10, 15, 18, 24, 30) = 360$:</p>
<ul>
  <li>A: $\dfrac{7}{10} = \dfrac{252}{360} = 0{,}700$.</li>
  <li>B: $\dfrac{11}{15} = \dfrac{264}{360} = 0{,}7\overline{3}$.</li>
  <li>C: $\dfrac{13}{18} = \dfrac{260}{360} = 0{,}7\overline{2}$.</li>
  <li>D: $\dfrac{17}{24} = \dfrac{255}{360} = 0{,}708\overline{3}$.</li>
  <li>E: $\dfrac{21}{30} = \dfrac{7}{10} = \dfrac{252}{360} = 0{,}700$.</li>
</ul>
<p>La frazione più grande è quindi $\dfrac{11}{15}$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($\frac{13}{18}$) e D ($\frac{17}{24}$):</strong> sono vicine ma strettamente minori di $\frac{11}{15}$ (per esempio $\frac{13}{18}$ vs $\frac{11}{15}$: prodotto in croce $13\cdot 15 = 195 \lt 198 = 11\cdot 18$).</li>
    <li><strong>E ($\frac{21}{30}$):</strong> inganna chi si fa influenzare dai numeri più grandi, ma ridotta ai minimi termini vale $\frac{7}{10}$, identica ad A!</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un ciclista percorre i $\dfrac{3}{8}$ di un tracciato nella prima ora e i $\dfrac{2}{5}$ del <em>tratto rimanente</em> nella seconda ora. Quale frazione dell'intero tracciato deve ancora percorrere?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{9}{40}$` },
        { label: "B", text: String.raw`$\dfrac{1}{4}$` },
        { label: "C", text: String.raw`$\dfrac{3}{8}$` },
        { label: "D", text: String.raw`$\dfrac{19}{40}$` },
        { label: "E", text: String.raw`$\dfrac{31}{40}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Dopo la prima ora il tratto rimanente è:</p>
$$1 - \frac{3}{8} = \frac{5}{8}.$$
<p>Nella seconda ora il ciclista percorre $\dfrac{2}{5}$ di questo resto, quindi lascia da percorrere i $1 - \dfrac{2}{5} = \dfrac{3}{5}$ del resto:</p>
$$\frac{3}{5} \cdot \frac{5}{8} = \frac{3}{8}.$$
<p>Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\frac{9}{40}$):</strong> errore di chi calcola $1 - \frac{3}{8} - \frac{2}{5} = \frac{40 - 15 - 16}{40} = \frac{9}{40}$, dimenticando che i $\frac{2}{5}$ sono riferiti al <em>resto</em> e non al totale!</li>
    <li><strong>B ($\frac{1}{4} = \frac{2}{8}$):</strong> corrisponde alla frazione percorsa nella <em>seconda</em> ora ($\frac{2}{5}\cdot\frac{5}{8} = \frac{2}{8}$), non a quella ancora da percorrere.</li>
    <li><strong>E ($\frac{31}{40}$):</strong> è la somma errata $\frac{3}{8} + \frac{2}{5}$ (tratto percorso ignorando il riferimento al resto).</li>
  </ul>
</div>
`
    }
  ]
};
