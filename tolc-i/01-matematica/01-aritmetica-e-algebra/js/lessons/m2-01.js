window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-01"] = {
  id: "m2-01",
  sections: {
    intro: String.raw`
<p>Le <strong>potenze</strong> sono il linguaggio con cui la matematica e la fisica esprimono sia la crescita esplosiva sia numeri enormi o minuscoli (come la distanza Terra-Sole o la massa di un elettrone). Nel TOLC-I le potenze compaiono in quasi ogni prova, spesso mascherate in quesiti di <strong>confronto</strong> («quale tra questi numeri è il più grande?»), <strong>somma di potenze uguali</strong> ($2^{10}+2^{10}=2^{11}$), <strong>notazione scientifica</strong> e semplificazioni di frazioni con esponenti negativi.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire con rigore le potenze a esponente naturale, nullo ($a^0 = 1$ per $a \neq 0$) e intero negativo ($a^{-n} = 1/a^n$).</li>
  <li>Applicare le cinque proprietà fondamentali delle potenze verificandone sempre le condizioni sulla base (stessa base oppure stesso esponente).</li>
  <li>Distinguere con sicurezza tra $-a^n$ e $(-a)^n$ e tra $(a^m)^n$ e $a^{(m^n)}$.</li>
  <li>Semplificare somme/differenze di potenze tramite raccoglimento a fattor comune.</li>
  <li>Esprimere numeri in notazione scientifica, determinarne l'ordine di grandezza e stimare confronti tra potenze grandi.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede proprietà delle operazioni e regola dei segni (Lezione 1.2) e operazioni con le frazioni (Lezione 1.4).</p>
`,
    theory: String.raw`
<h3>1. Dalla moltiplicazione ripetuta agli esponenti nulli e negativi</h3>
<p>Per $a \in \mathbb{R}$ e $n \in \mathbb{N}$ con $n \ge 1$, la potenza $a^n$ abbrevia il prodotto di $n$ fattori uguali ad $a$: $a^n = \underbrace{a \cdot a \cdots a}_{n\text{ volte}}$. Questa definizione intuitiva però non dice nulla su cosa significhino $a^0$ o $a^{-3}$ (non ha senso «moltiplicare $a$ per se stesso zero volte» o «$-3$ volte»!).</p>
<p>L'algebra estende la definizione in modo unico imponendo che <strong>le proprietà delle potenze restino vere anche per $n \le 0$</strong>. Ad esempio, scendendo di un'unità nell'esponente di base $2$ si divide per $2$: $2^3 = 8 \to 2^2 = 4 \to 2^1 = 2 \to 2^0 = 1 \to 2^{-1} = \frac{1}{2} \to 2^{-2} = \frac{1}{4}$. Questa estensione funziona per ogni base $a \neq 0$. L'espressione $0^0$ resta invece priva di un valore univoco in algebra elementare (<em>forma indeterminata</em>).</p>

<h3>2. Attenzione: le proprietà valgono per prodotto e quoziente, mai per somma e differenza</h3>
<p>L'errore più frequente sulle potenze consiste nel tentare di applicare regole inventate a somme o differenze, come $2^3 + 2^4 = 2^7$ oppure $(a + b)^2 = a^2 + b^2$. Le proprietà delle potenze nascono dalla natura moltiplicativa dell'operazione e funzionano <strong>soltanto</strong> con moltiplicazioni, divisioni ed elevamenti a potenza.</p>
<p>Quando invece compare una <em>somma</em> di potenze con la stessa base (es. $3^{10} + 3^{10} + 3^{10}$ oppure $2^{12} - 2^{10}$), l'unico strumento corretto è la <strong>proprietà distributiva</strong> (raccoglimento della potenza con esponente minore): $2^{12} - 2^{10} = 2^{10}(2^2 - 1) = 3 \cdot 2^{10}$.</p>

<h3>3. Notazione scientifica e ordine di grandezza</h3>
<p>Un numero reale positivo $x$ è scritto in <strong>notazione scientifica</strong> se è espresso nella forma $x = m \cdot 10^k$, con $1 \le m \lt 10$ (<em>mantissa</em> o coefficiente) e $k \in \mathbb{Z}$ (esponente). L'<strong>ordine di grandezza</strong> è la potenza di $10$ più vicina al numero (convenzionalmente, con criterio arrotondato su $\sqrt{10} \approx 3{,}16$ o sulla soglia pratica $5$: se $m \lt 5$ è $10^k$, se $m \ge 5$ è $10^{k+1}$; nei quesiti TOLC-I i numeri proposti sono quasi sempre ben lontani dalla soglia).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Potenza a esponente intero</div>
  <p>Sia $a \in \mathbb{R}$ e $n \in \mathbb{N}\setminus\{0\}$:</p>
  <ul>
    <li>$a^n = \underbrace{a \cdot a \cdots a}_{n\text{ fattori}}$ (con $a^1 = a$).</li>
    <li>Per $a \neq 0$: $a^0 = 1$. (L'espressione $0^0$ è <strong>indeterminata</strong> in $\mathbb{R}$.)</li>
    <li>Per $a \neq 0$: $a^{-n} = \dfrac{1}{a^n} = \left(\dfrac{1}{a}\right)^n$. In particolare, per una frazione con $a, b \neq 0$: $\left(\dfrac{a}{b}\right)^{-n} = \left(\dfrac{b}{a}\right)^n$.</li>
    <li>Per $n \ge 1$: $0^n = 0$ e $1^n = 1$. (Invece $0^{-n}$ è <strong>impossibile</strong> perché richiederebbe dividere per $0$.)</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Segno di una potenza con base negativa</div>
  <p>Per ogni $a \gt 0$ e $n \in \mathbb{Z}$:</p>
  <ul>
    <li>$(-a)^n = +a^n$ se $n$ è <strong>pari</strong>.</li>
    <li>$(-a)^n = -a^n$ se $n$ è <strong>dispari</strong>.</li>
    <li><strong>Attenzione:</strong> $-a^n$ significa sempre $-(a^n)$, quindi è <em>sempre negativo</em> indipendentemente dalla parità di $n$!</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Notazione scientifica</div>
  <p>Un numero reale $x \neq 0$ è in <strong>notazione scientifica</strong> quando è scritto come:</p>
  $$x = \pm m \cdot 10^k, \qquad \text{con } 1 \le m \lt 10 \text{ e } k \in \mathbb{Z}.$$
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Le cinque proprietà fondamentali delle potenze</div>
  <p>Valgono per ogni $a, b \in \mathbb{R}$ e $m, n \in \mathbb{Z}$, purché siano definite tutte le potenze coinvolte (cioè base $\neq 0$ se l'esponente è $\le 0$):</p>
  <ol>
    <li><strong>Prodotto di potenze con la stessa base:</strong> $\quad a^m \cdot a^n = a^{m+n}$.</li>
    <li><strong>Quoziente di potenze con la stessa base ($a \neq 0$):</strong> $\quad \dfrac{a^m}{a^n} = a^{m-n}$.</li>
    <li><strong>Potenza di potenza:</strong> $\quad (a^m)^n = a^{m \cdot n}$.</li>
    <li><strong>Prodotto di potenze con lo stesso esponente:</strong> $\quad a^n \cdot b^n = (a \cdot b)^n$.</li>
    <li><strong>Quoziente di potenze con lo stesso esponente ($b \neq 0$):</strong> $\quad \dfrac{a^n}{b^n} = \left(\dfrac{a}{b}\right)^n$.</li>
  </ol>
</div>

<div class="formula-box">
  <div class="formula-box-title">Attenzione: torre di potenze vs potenza di potenza</div>
  <p>Senza parentesi, gli esponenti si valutano <strong>dall'alto verso il basso</strong>:</p>
  $$a^{m^n} = a^{(m^n)} \neq (a^m)^n = a^{m \cdot n}.$$
  <p>Esempio: $2^{3^2} = 2^9 = 512$, mentre $(2^3)^2 = 2^6 = 64$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Situazione</th>
        <th>Regola corretta</th>
        <th>Esempio</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Esponente negativo su intero</td>
        <td>$a^{-n} = \dfrac{1}{a^n}$ ($a \neq 0$)</td>
        <td>$3^{-2} = \dfrac{1}{9}$ (<em>resta positivo!</em>)</td>
      </tr>
      <tr>
        <td>Esponente negativo su frazione</td>
        <td>$\left(\dfrac{a}{b}\right)^{-n} = \left(\dfrac{b}{a}\right)^n$</td>
        <td>$\left(-\dfrac{2}{3}\right)^{-3} = \left(-\dfrac{3}{2}\right)^3 = -\dfrac{27}{8}$</td>
      </tr>
      <tr>
        <td>Spostamento tra numeratore e denominatore</td>
        <td>$\dfrac{a^{-m}}{b^{-n}} = \dfrac{b^n}{a^m}$</td>
        <td>$\dfrac{2^{-3}}{5^{-1}} = \dfrac{5}{2^3} = \dfrac{5}{8}$</td>
      </tr>
      <tr>
        <td>Somma di $k$ potenze identiche</td>
        <td>$\underbrace{a^n + \dots + a^n}_{k\text{ volte}} = k \cdot a^n$</td>
        <td>$2^{15} + 2^{15} = 2 \cdot 2^{15} = 2^{16}$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché $a^0 = 1$ e $a^{-n} = 1/a^n$ (per $a \neq 0$)</div>
  <p>Vogliamo che la proprietà del quoziente $\dfrac{a^m}{a^n} = a^{m-n}$ continui a valere per ogni $m, n \in \mathbb{N}$:</p>
  <ol>
    <li>Ponendo $m = n$ otteniamo da un lato $\dfrac{a^n}{a^n} = 1$ (poiché $a \neq 0 \implies a^n \neq 0$), e dall'altro $a^{n-n} = a^0$. Per coerenza deve dunque essere <strong>$a^0 = 1$</strong>.</li>
    <li>Ponendo $m = 0$ otteniamo da un lato $\dfrac{a^0}{a^n} = \dfrac{1}{a^n}$, e dall'altro $a^{0-n} = a^{-n}$. Per coerenza deve dunque essere <strong>$a^{-n} = \dfrac{1}{a^n}$</strong>. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Le proprietà 1 e 3 per esponenti naturali</div>
  <p>Per $m, n \in \mathbb{N}\setminus\{0\}$:</p>
  <ul>
    <li>$a^m \cdot a^n = (\underbrace{a\cdots a}_{m\text{ volte}})\cdot(\underbrace{a\cdots a}_{n\text{ volte}}) = \underbrace{a\cdots a}_{m+n\text{ volte}} = a^{m+n}$ (per associatività della moltiplicazione).</li>
    <li>$(a^m)^n = \underbrace{a^m \cdot a^m \cdots a^m}_{n\text{ gruppi da } m\text{ fattori}} = \underbrace{a\cdots a}_{m\cdot n\text{ volte}} = a^{m\cdot n}$. $\square$</li>
  </ul>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Semplificazione di una frazione di potenze</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Semplifica l'espressione $E = \dfrac{2^{-3} \cdot (4^2)^3 \cdot 8^{-1}}{16^0 \cdot 2^{-2}}$.</p>
    <ol class="step-list">
      <li>Riconduciamo tutte le potenze alla stessa base prima $2$: $4 = 2^2$, $8 = 2^3$, $16^0 = 1$.</li>
      <li>Applichiamo la potenza di potenza: $(4^2)^3 = ((2^2)^2)^3 = 2^{2\cdot 2\cdot 3} = 2^{12}$; $8^{-1} = (2^3)^{-1} = 2^{-3}$.</li>
      <li>Sostituendo: $E = \dfrac{2^{-3} \cdot 2^{12} \cdot 2^{-3}}{1 \cdot 2^{-2}}$.</li>
      <li>Applichiamo le proprietà del prodotto e del quoziente (sommando/sottraendo gli esponenti):
      $$E = 2^{(-3 + 12 - 3) - (-2)} = 2^{6 + 2} = 2^8 = 256.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Somma e differenza di potenze mediante raccoglimento</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il valore esatto di $F = \dfrac{3^{20} - 3^{18}}{3^{19} + 3^{18}}$.</p>
    <ol class="step-list">
      <li>Non si possono semplificare i singoli addendi! Raccogliamo invece la potenza con l'esponente <strong>più piccolo</strong> ($3^{18}$) sia al numeratore sia al denominatore:
      $$F = \frac{3^{18}(3^2 - 1)}{3^{18}(3^1 + 1)}.$$</li>
      <li>Semplifichiamo il fattore comune $3^{18} \neq 0$:
      $$F = \frac{9 - 1}{3 + 1} = \frac{8}{4} = 2.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto rapido di potenze grandi e notazione scientifica</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> (a) Ordina in senso crescente $a = 2^{30}$, $b = 3^{20}$, $c = 5^{10}$. (b) Calcola in notazione scientifica $\dfrac{4{,}8 \cdot 10^{-5} \cdot 5 \cdot 10^{12}}{1{,}2 \cdot 10^{3}}$.</p>
    <ol class="step-list">
      <li><strong>Parte (a):</strong> osserviamo che $\operatorname{MCD}(30, 20, 10) = 10$. Riscriviamo le tre potenze con lo <em>stesso esponente</em> $10$:
        <ul>
          <li>$a = 2^{30} = (2^3)^{10} = 8^{10}$.</li>
          <li>$b = 3^{20} = (3^2)^{10} = 9^{10}$.</li>
          <li>$c = 5^{10}$.</li>
        </ul>
        Poiché tutte le basi sono positive e l'esponente $10$ è positivo, si confrontano le basi: $5 \lt 8 \lt 9 \implies c \lt a \lt b$.</li>
      <li><strong>Parte (b):</strong> separiamo coefficienti numerici e potenze di $10$:
      $$\frac{4{,}8 \cdot 5}{1{,}2} \cdot 10^{-5 + 12 - 3} = (4 \cdot 5) \cdot 10^4 = 20 \cdot 10^4.$$
      Portiamo $20$ nell'intervallo $[1, 10)$: $20 = 2 \cdot 10^1$, quindi il risultato in notazione scientifica è $2 \cdot 10^5$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 205" width="700" height="205" role="img" aria-label="Scala logaritmica visiva delle potenze di 2 da esponente -3 a +4">
    <text x="350" y="24" font-family="system-ui, sans-serif" font-size="14.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Estensione delle potenze di base 2: ogni passo a destra moltiplica per 2</text>

    <!-- Main arrow -->
    <line x1="36" y1="112" x2="660" y2="112" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="668,112 657,106 657,118" fill="#c9d1d9"></polygon>

    <!-- 8 nodes: -3,-2,-1,0,1,2,3,4 at x = 75 + i*78 -->
    <g text-anchor="middle" font-family="system-ui, sans-serif">
      <!-- -3 -->
      <circle cx="75" cy="112" r="24" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="2"></circle>
      <text x="75" y="109" font-size="13" font-weight="700" fill="#f78166">2⁻³</text>
      <text x="75" y="124" font-size="11.5" fill="#c9d1d9">1/8</text>
      <!-- -2 -->
      <circle cx="153" cy="112" r="24" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="2"></circle>
      <text x="153" y="109" font-size="13" font-weight="700" fill="#f78166">2⁻²</text>
      <text x="153" y="124" font-size="11.5" fill="#c9d1d9">1/4</text>
      <!-- -1 -->
      <circle cx="231" cy="112" r="24" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="2"></circle>
      <text x="231" y="109" font-size="13" font-weight="700" fill="#f78166">2⁻¹</text>
      <text x="231" y="124" font-size="11.5" fill="#c9d1d9">1/2</text>
      <!-- 0 -->
      <circle cx="309" cy="112" r="27" fill="rgba(227, 179, 65, 0.12)" stroke="#e3b341" stroke-width="2.5"></circle>
      <text x="309" y="109" font-size="14" font-weight="700" fill="#e3b341">2⁰</text>
      <text x="309" y="125" font-size="12" font-weight="700" fill="#c9d1d9">= 1</text>
      <!-- 1 -->
      <circle cx="387" cy="112" r="24" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></circle>
      <text x="387" y="109" font-size="13" font-weight="700" fill="#58a6ff">2¹</text>
      <text x="387" y="124" font-size="11.5" fill="#c9d1d9">2</text>
      <!-- 2 -->
      <circle cx="465" cy="112" r="24" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></circle>
      <text x="465" y="109" font-size="13" font-weight="700" fill="#58a6ff">2²</text>
      <text x="465" y="124" font-size="11.5" fill="#c9d1d9">4</text>
      <!-- 3 -->
      <circle cx="543" cy="112" r="24" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></circle>
      <text x="543" y="109" font-size="13" font-weight="700" fill="#58a6ff">2³</text>
      <text x="543" y="124" font-size="11.5" fill="#c9d1d9">8</text>
      <!-- 4 -->
      <circle cx="621" cy="112" r="24" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></circle>
      <text x="621" y="109" font-size="13" font-weight="700" fill="#58a6ff">2⁴</text>
      <text x="621" y="124" font-size="11.5" fill="#c9d1d9">16</text>

      <!-- Top ×2 labels -->
      <text x="114" y="70" font-size="11.5" font-weight="700" fill="#39c5cf">× 2 →</text>
      <text x="192" y="70" font-size="11.5" font-weight="700" fill="#39c5cf">× 2 →</text>
      <text x="270" y="70" font-size="11.5" font-weight="700" fill="#39c5cf">× 2 →</text>
      <text x="348" y="70" font-size="11.5" font-weight="700" fill="#39c5cf">× 2 →</text>
      <text x="426" y="70" font-size="11.5" font-weight="700" fill="#39c5cf">× 2 →</text>
      <text x="504" y="70" font-size="11.5" font-weight="700" fill="#39c5cf">× 2 →</text>
      <text x="582" y="70" font-size="11.5" font-weight="700" fill="#39c5cf">× 2 →</text>

      <!-- Bottom zone labels -->
      <text x="153" y="168" font-size="12" font-weight="600" fill="#f78166">Esponenti negativi</text>
      <text x="153" y="185" font-size="11" fill="#9aa4b2">Valori in (0, 1) — sempre positivi!</text>
      <text x="504" y="168" font-size="12" font-weight="600" fill="#58a6ff">Esponenti positivi</text>
      <text x="504" y="185" font-size="11" fill="#9aa4b2">← Ogni passo a sinistra divide per 2</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Un esponente negativo <strong>non rende mai negativo il risultato</strong>: indica il reciproco della potenza positiva corrispondente.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che un esponente negativo renda negativo il numero</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $2^{-3} = -8$ oppure $5^{-1} = -5$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il segno meno all'esponente non cambia il segno della base, ma indica il <em>reciproco</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8}$ (positivo!) e $5^{-1} = \dfrac{1}{5}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Applicare la regola del prodotto a una somma di potenze</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $2^5 + 2^5 = 2^{10}$ oppure $2^5 + 2^5 = 4^5$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si sommano due quantità identiche: $x + x = 2x$, non $x^2$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $2^5 + 2^5 = 2 \cdot 2^5 = 2^6$ (aumenta l'esponente di $1$, non si raddoppia!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Distribuire l'esponente sulla somma</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $(a + b)^2 = a^2 + b^2$ oppure $(3 + 4)^2 = 9 + 16 = 25$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'esponente si distribuisce solo su prodotti e quozienti. In realtà $(3+4)^2 = 7^2 = 49$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa il quadrato del binomio $(a + b)^2 = a^2 + 2ab + b^2$ (o calcola prima la somma se sono numeri).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere $(2^3)^2$ con $2^{3^2}$ oppure $a^0$ con $0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $5^0 = 0$ oppure $2^{3^2} = 2^6 = 64$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> qualunque base non nulla elevata a $0$ vale $1$; inoltre senza parentesi si calcola prima la potenza in alto ($3^2 = 9$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $5^0 = 1$; $2^{3^2} = 2^9 = 512$ mentre $(2^3)^2 = 2^6 = 64$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Per $a \neq 0$: $a^0 = 1$ e $a^{-n} = 1/a^n$ (l'esponente negativo fa il reciproco, <strong>non</strong> cambia il segno!).</li>
    <li>Le cinque proprietà delle potenze valgono solo per <strong>prodotti, quozienti e potenze</strong>: $a^m a^n = a^{m+n}$, $a^m/a^n = a^{m-n}$, $(a^m)^n = a^{mn}$, $a^n b^n = (ab)^n$, $a^n/b^n = (a/b)^n$.</li>
    <li>Per somme e differenze di potenze usa sempre il <strong>raccoglimento</strong> ($2^n + 2^n = 2^{n+1}$).</li>
    <li>Distingui sempre $-a^n = -(a^n)$ da $(-a)^n$, e $(a^m)^n = a^{mn}$ da $a^{m^n} = a^{(m^n)}$.</li>
    <li>Notazione scientifica: $\pm m \cdot 10^k$ con $1 \le m \lt 10$ e $k \in \mathbb{Z}$.</li>
    <li>Per confrontare potenze grandi riducile allo stesso esponente (tramite $\operatorname{MCD}$ degli esponenti) o alla stessa base.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore esatto delle seguenti espressioni:</p><ol><li>$(-3)^2 - 3^2 + (-2)^3 - (-2)^{-2} \cdot 4$</li><li>$\left(\dfrac{2}{3}\right)^{-2} \cdot \left(\dfrac{3}{4}\right)^2 : \left(\dfrac{1}{2}\right)^{-1}$</li></ol>`,
      answer: String.raw`1) $-9$; 2) $\frac{81}{128}$.`,
      solution: String.raw`
<ol>
  <li>$(-3)^2 = 9$; $-3^2 = -9$; $(-2)^3 = -8$; $(-2)^{-2} = \frac{1}{(-2)^2} = \frac{1}{4}$, quindi $\frac{1}{4}\cdot 4 = 1$.
  Risultato: $9 - 9 - 8 - 1 = -9$.</li>
  <li>$\left(\frac{2}{3}\right)^{-2} = \frac{9}{4}$; $\left(\frac{3}{4}\right)^2 = \frac{9}{16}$; $\left(\frac{1}{2}\right)^{-1} = 2$.
  Quindi $\frac{9}{4} \cdot \frac{9}{16} : 2 = \frac{81}{64} \cdot \frac{1}{2} = \frac{81}{128}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Scrivi in notazione scientifica ed esegui il calcolo lasciando il risultato in notazione scientifica:</p><p>$$N = \frac{0{,}00036 \cdot 2{,}5 \cdot 10^8}{0{,}009}.$$</p>`,
      answer: String.raw`$N = 1 \cdot 10^7$ (cioè $10^7$).`,
      solution: String.raw`
<ol>
  <li>Convertiamo ogni numero in notazione scientifica: $0{,}00036 = 3{,}6 \cdot 10^{-4}$; $0{,}009 = 9 \cdot 10^{-3}$.</li>
  <li>Sostituiamo: $N = \dfrac{3{,}6 \cdot 10^{-4} \cdot 2{,}5 \cdot 10^8}{9 \cdot 10^{-3}}$.</li>
  <li>Separiamo coefficienti e potenze di $10$:
  $$\frac{3{,}6}{9} \cdot 2{,}5 = 0{,}4 \cdot 2{,}5 = 1; \qquad 10^{-4 + 8 - (-3)} = 10^7.$$
  <em>Attenzione!</em> $-4 + 8 - (-3) = 4 + 3 = 7$! Quindi $N = 1 \cdot 10^7 = 10^7$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Semplifica la seguente espressione riducendo tutto in fattori primi ($a, b \neq 0$):</p><p>$$S = \frac{6^5 \cdot 12^{-2} \cdot 9^2}{8^{-1} \cdot 3^4}.$$</p>`,
      answer: String.raw`$S = 2^4 \cdot 3^3 = 432$.`,
      solution: String.raw`
<ol>
  <li>Esprimiamo ogni base in fattori primi $2$ e $3$:
    <ul>
      <li>$6^5 = 2^5 \cdot 3^5$</li>
      <li>$12^{-2} = (2^2 \cdot 3)^{-2} = 2^{-4} \cdot 3^{-2}$</li>
      <li>$9^2 = (3^2)^2 = 3^4$</li>
      <li>$8^{-1} = (2^3)^{-1} = 2^{-3}$</li>
    </ul>
  </li>
  <li>Raggruppiamo gli esponenti della base $2$: al numeratore $5 - 4 = 1$; al denominatore $-3$. Totale: $2^{1 - (-3)} = 2^4 = 16$.</li>
  <li>Raggruppiamo gli esponenti della base $3$: al numeratore $5 - 2 + 4 = 7$; al denominatore $4$. Totale: $3^{7 - 4} = 3^3 = 27$.</li>
  <li>Risultato finale: $S = 2^4 \cdot 3^3 = 16 \cdot 27 = 432$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Semplifica l'espressione $T = \dfrac{2^{n+2} + 2^{n+1} - 2^n}{5 \cdot 2^{n-1}}$ (dove $n \in \mathbb{Z}$).</p>`,
      answer: String.raw`$T = 2$.`,
      solution: String.raw`
<ol>
  <li>Al numeratore raccogliamo la potenza con l'esponente minore, cioè $2^n$:
  $$2^n(2^2 + 2^1 - 1) = 2^n(4 + 2 - 1) = 5 \cdot 2^n.$$</li>
  <li>Sostituiamo nella frazione:
  $$T = \frac{5 \cdot 2^n}{5 \cdot 2^{n-1}} = 2^{n - (n-1)} = 2^1 = 2.$$
  (Il risultato non dipende nemmeno dal valore di $n$!)</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quanto vale la <strong>metà</strong> di $2^{20}$ più il <strong>doppio</strong> di $2^{18}$?</p>`,
      options: [
        { label: "A", text: String.raw`$2^{19}$` },
        { label: "B", text: String.raw`$2^{20}$` },
        { label: "C", text: String.raw`$2^{38}$` },
        { label: "D", text: String.raw`$3 \cdot 2^{18}$` },
        { label: "E", text: String.raw`$2^{21}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Traducendo letteralmente in potenze:</p>
<ul>
  <li>La metà di $2^{20}$ è $\dfrac{2^{20}}{2^1} = 2^{20-1} = 2^{19}$.</li>
  <li>Il doppio di $2^{18}$ è $2^1 \cdot 2^{18} = 2^{19}$.</li>
</ul>
<p>Sommando le due quantità uguali:</p>
$$2^{19} + 2^{19} = 2 \cdot 2^{19} = 2^{20}.$$
<p>Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($2^{19}$):</strong> è uno solo dei due addendi (o errore di chi divide $2^{20}$ per $2$ e dimentica di sommare).</li>
    <li><strong>C ($2^{38}$):</strong> errore classico di chi somma gli esponenti $19 + 19 = 38$ invece di raccogliere $2 \cdot 2^{19}$.</li>
    <li><strong>E ($2^{21}$):</strong> si ottiene raddoppiando due volte.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti potenze è la <strong>più grande</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$2^{60}$` },
        { label: "B", text: String.raw`$3^{45}$` },
        { label: "C", text: String.raw`$4^{28}$` },
        { label: "D", text: String.raw`$5^{30}$` },
        { label: "E", text: String.raw`$16^{14}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Per prima cosa confrontiamo le potenze in base $2$:</p>
<ul>
  <li>C: $4^{28} = (2^2)^{28} = 2^{56} \lt 2^{60}$.</li>
  <li>E: $16^{14} = (2^4)^{14} = 2^{56} \lt 2^{60}$.</li>
</ul>
<p>Quindi C ed E sono subito eliminate (entrambe minori di A). Restano A $= 2^{60}$, B $= 3^{45}$, D $= 5^{30}$. Osserviamo che $\operatorname{MCD}(60, 45, 30) = 15$! Portiamole tutte all'esponente comune $15$:</p>
<ul>
  <li>A: $2^{60} = (2^4)^{15} = 16^{15}$.</li>
  <li>B: $3^{45} = (3^3)^{15} = 27^{15}$.</li>
  <li>D: $5^{30} = (5^2)^{15} = 25^{15}$.</li>
</ul>
<p>Confrontando le basi: $16 \lt 25 \lt 27$, quindi la più grande è <strong>$3^{45}$ (opzione B)</strong>!</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($2^{60}$):</strong> inganna per l'esponente più alto, ma la base ridotta all'esponente $15$ è solo $16$.</li>
    <li><strong>D ($5^{30}$):</strong> molto vicina ($25^{15}$ contro $27^{15}$), ma strettamente minore di $3^{45}$.</li>
    <li><strong>E ($16^{14}$):</strong> inganna per la base più grande, ma vale solo $2^{56}$.</li>
  </ul>
</div>
`
    }
  ]
};
