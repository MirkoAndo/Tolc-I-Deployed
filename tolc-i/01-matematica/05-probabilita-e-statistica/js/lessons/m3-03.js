window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-03"] = {
  id: "m3-03",
  sections: {
    intro: String.raw`
<p>Immagina due studenti con la stessa media esatta del $7$: il primo ha preso $\{7, 7, 7, 7\}$, il secondo ha preso $\{4, 10, 4, 10\}$. Gli indici di posizione (media e mediana) dicono che sono «identici», ma la realtà è completamente diversa: il primo è perfettamente costante, il secondo oscilla in modo estremo. Per catturare quanto i dati siano <strong>dispersi (o concentrati)</strong> attorno alla media introduciamo gli <strong>indici di dispersione</strong>, primo fra tutti la <strong>varianza</strong> $\sigma^2$ e la sua radice quadrata, la <strong>deviazione standard</strong> $\sigma$.</p>
<p>Nel TOLC-I la varianza compare sia in esercizi di calcolo diretto su piccoli insiemi di dati (dove la <em>formula operativa</em> $\sigma^2 = \overline{x^2} - \bar{x}^2$ fa risparmiare tempo prezioso) sia in quesiti teorici sulle proprietà: quando la varianza è zero, come cambia aggiungendo una costante $b$ o moltiplicando per $a$, e come confrontare la variabilità di grandezze con medie o unità diverse tramite il <strong>coefficiente di variazione</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Comprendere i limiti del <strong>campo di variazione (range)</strong> e perché la somma degli scarti semplici è inutilizzabile (sempre $0$).</li>
  <li>Calcolare <strong>varianza</strong> ($\sigma^2$) e <strong>deviazione standard</strong> ($\sigma$) sia con la formula definitoria sia con la <strong>formula operativa</strong> $\sigma^2 = \overline{x^2} - \bar{x}^2$, anche su tabelle di frequenza.</li>
  <li>Distinguere la varianza di popolazione (denominatore $N$) dalla varianza campionaria corretta (denominatore $N-1$).</li>
  <li>Applicare le leggi di trasformazione lineare: $\operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)$ e $\sigma(aX+b) = |a|\sigma(X)$, e usare il <strong>coefficiente di variazione</strong> $\text{CV} = \sigma / |\bar{x}|$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede le lezioni <a href="#lesson/m2-01">2.1 — Frequenze assolute, relative, percentuali e cumulate</a>, <a href="#lesson/m2-03">2.3 — Lettura e interpretazione di istogrammi</a>, <a href="#lesson/m3-01">3.1 — Media aritmetica semplice, ponderata e per classi</a> e <a href="#lesson/m3-02">3.2 — Moda, mediana e quartili (indici di posizione)</a>.</p>
`,
    theory: String.raw`
<h3>1. Range e perché non basta la media degli scarti semplici</h3>
<p>La misura più rudimentale di dispersione è il <strong>campo di variazione</strong> (o <em>range</em>): $R = x_{\max} - x_{\min}$. È immediato da calcolare, ma ignora completamente come si distribuiscono i dati intermedi ed è iper-sensibile a un singolo outlier. Ad esempio, $\{1, 5, 5, 5, 9\}$ e $\{1, 1, 5, 9, 9\}$ hanno lo stesso range ($8$), pur avendo dispersione molto diversa.</p>
<p>Un'idea più fine sarebbe misurare la distanza media di ogni dato da $\bar{x}$, usando gli scarti $x_i - \bar{x}$. Ma sappiamo dalla Lezione 3.1 che la somma algebrica degli scarti è <strong>sempre uguale a zero</strong> (gli scarti positivi cancellano quelli negativi)! Per impedire la cancellazione esistono due vie:</p>
<ul>
  <li>Prendere i valori assoluti $\to$ <strong>scarto semplice medio</strong> $S_m = \dfrac{1}{N}\sum |x_i - \bar{x}|$ (intuitivo, ma scomodo dal punto di vista algebrico).</li>
  <li>Elevare gli scarti al quadrato $\to$ <strong>varianza</strong> $\sigma^2 = \dfrac{1}{N}\sum (x_i - \bar{x})^2$ (algebricamente eccellente, perché i quadrati sono non negativi e derivabili, e penalizzano maggiormente gli scarti molto grandi).</li>
</ul>

<h3>2. Varianza e deviazione standard (scarto quadratico medio)</h3>
<p>Elevando gli scarti al quadrato si ottiene un difetto pratico: l'<strong>unità di misura</strong> diventa il quadrato di quella dei dati! Se misuriamo altezze in centimetri ($\text{cm}$), la varianza si esprime in $\text{cm}^2$; se misuriamo tempi in secondi, in $\text{s}^2$. Per tornare all'unità di misura originale si estrae la radice quadrata non negativa ottenendo la <strong>deviazione standard</strong> (o scarto quadratico medio) $\sigma = \sqrt{\sigma^2}$. Così un'altezza media di $175\text{ cm}$ con $\sigma = 8\text{ cm}$ è immediatamente interpretabile!</p>
<p><strong>Nota su $N$ vs $N-1$:</strong> nei quesiti di statistica descrittiva del TOLC-I la varianza è quasi sempre la <strong>varianza di popolazione</strong> $\sigma^2 = \dfrac{1}{N}\sum (x_i - \bar{x})^2$. In statistica inferenziale, quando da un campione si vuole <em>stimare</em> senza distorsione la varianza di una popolazione ignota, si usa il denominatore $N - 1$ (correzione di Bessel): $s^2 = \dfrac{1}{N-1}\sum (x_i - \bar{x})^2$. In presenza di dubbi su un test, controlla sempre se il testo parla di «varianza campionaria corretta» (allora $N-1$) o semplicemente di «varianza dei dati» (allora $N$).</p>

<h3>3. La formula operativa (scorciatoia decisiva per il TOLC-I)</h3>
<p>Calcolare $(x_i - \bar{x})^2$ uno per uno diventa lento e pieno di frazioni quando $\bar{x}$ è un numero decimale (es. $\bar{x} = 4{,}33\dots$). Grazie a un'identità algebrica che dimostriamo tra poco, la varianza si riscrive in modo molto più rapido come:</p>
$$\sigma^2 = \overline{x^2} - \bar{x}^2 = \left(\frac{1}{N}\sum_{i=1}^{N} x_i^2\right) - \left(\frac{1}{N}\sum_{i=1}^{N} x_i\right)^2$$
<p>In parole povere: <strong>«media dei quadrati meno quadrato della media»</strong>. Poiché la varianza è sempre $\ge 0$, questa formula garantisce automaticamente anche la disuguaglianza $\overline{x^2} \ge \bar{x}^2$ (caso particolare di Cauchy-Schwarz), un controllo lampo per accorgersi subito di errori di segno o di calcolo!</p>

<h3>4. Effetto delle trasformazioni lineari $Y = aX + b$</h3>
<p>Come reagisce la dispersione se modifichiamo tutti i dati con $y_i = a x_i + b$?</p>
<ul>
  <li><strong>Traslazione ($+b$):</strong> aggiungere o togliere la stessa costante a tutti i dati sposta rigidamente la distribuzione sull'asse reale senza «allargarla» né «stringerla». Quindi <strong>la varianza e la deviazione standard non cambiano!</strong></li>
  <li><strong>Riscalamento ($\cdot a$):</strong> moltiplicare tutti i dati per $a$ moltiplica ogni distanza (scarto) per $|a|$, quindi la deviazione standard si moltiplica per $|a|$ e la <strong>varianza si moltiplica per $a^2$</strong> (anche se $a$ è negativo, es. $a = -3 \implies \operatorname{Var}(-3X) = 9\operatorname{Var}(X)$!).</li>
</ul>

<h3>5. Coefficiente di variazione (CV)</h3>
<p>Ha senso dire che lo stipendio ($\sigma = 400\text{ €}$, $\bar{x} = 2000\text{ €}$) è «più variabile» dell'altezza ($\sigma = 8\text{ cm}$, $\bar{x} = 175\text{ cm}$)? No, hanno unità di misura diverse e ordini di grandezza imparagonabili! Il <strong>coefficiente di variazione</strong> $\text{CV} = \dfrac{\sigma}{|\bar{x}|}$ (spesso espresso in percentuale) è un indice <strong>puro (adimensionale)</strong>: nell'esempio $\text{CV}_{\text{stipendio}} = \frac{400}{2000} = 20\%$, mentre $\text{CV}_{\text{altezza}} = \frac{8}{175} \approx 4{,}6\%$. Ora il confronto è matematicamente sensato!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Range e scarto semplice medio</div>
  <ul>
    <li><strong>Campo di variazione (range):</strong> $R = x_{\max} - x_{\min}$ ($R \ge 0$).</li>
    <li><strong>Scarto semplice medio:</strong> $S_m = \dfrac{1}{N}\sum_{i=1}^{N} |x_i - \bar{x}|$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Varianza ($\sigma^2$ o $\operatorname{Var}(X)$)</div>
  <p>Dati $N \ge 1$ numeri reali $x_1, \dots, x_N$ con media aritmetica $\bar{x}$, la <strong>varianza</strong> (di popolazione) è la media aritmetica dei quadrati degli scarti dalla media:</p>
  $$\sigma^2 = \operatorname{Var}(X) = \frac{1}{N}\sum_{i=1}^{N} (x_i - \bar{x})^2.$$
  <p>Per una distribuzione di frequenze con $k$ modalità distinte ($n_i$ frequenze assolute, $f_i$ frequenze relative):</p>
  $$\sigma^2 = \frac{1}{N}\sum_{i=1}^{k} (x_i - \bar{x})^2 n_i = \sum_{i=1}^{k} (x_i - \bar{x})^2 f_i.$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Deviazione standard ($\sigma$) e coefficiente di variazione (CV)</div>
  <ul>
    <li><strong>Deviazione standard (o scarto quadratico medio):</strong> radice quadrata non negativa della varianza, $\sigma = \sqrt{\sigma^2}$. Ha la stessa unità di misura dei dati.</li>
    <li><strong>Coefficiente di variazione:</strong> definito per $\bar{x} \neq 0$, è il rapporto adimensionale $\text{CV} = \dfrac{\sigma}{|\bar{x}|}$ (o $\dfrac{\sigma}{|\bar{x}|}\cdot 100\%$).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formula operativa (computazionale) della varianza</div>
  $$\sigma^2 = \overline{x^2} - \bar{x}^2 = \frac{1}{N}\sum_{i=1}^{N} x_i^2 - \bar{x}^2$$
  <p>Versione per tabelle di frequenza (e per classi usando $c_i$ al posto di $x_i$):</p>
  $$\sigma^2 = \frac{1}{N}\sum_{i=1}^{k} x_i^2 n_i - \bar{x}^2 = \sum_{i=1}^{k} x_i^2 f_i - \bar{x}^2.$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Proprietà fondamentali di varianza e deviazione standard</div>
  <ul>
    <li><strong>Non negatività:</strong> $\sigma^2 \ge 0$ e $\sigma \ge 0$ sempre.</li>
    <li><strong>Caratterizzazione della varianza nulla:</strong> $\sigma^2 = 0 \iff \sigma = 0 \iff x_1 = x_2 = \dots = x_N$ (tutti i dati sono uguali tra loro e alla media!).</li>
    <li><strong>Invarianza per traslazione:</strong> $\operatorname{Var}(X + b) = \operatorname{Var}(X)$ e $\sigma(X + b) = \sigma(X)$.</li>
    <li><strong>Omogeneità quadratica / lineare:</strong> $\operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X)$ e $\sigma(aX + b) = |a|\,\sigma(X)$ per ogni $a, b \in \mathbb{R}$.</li>
    <li><strong>Disuguaglianza di non negatività:</strong> $\overline{x^2} \ge \bar{x}^2$ sempre (con uguaglianza se e solo se i dati sono tutti uguali).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Varianza di una variabile binaria (Bernoulli $\{0, 1\}$) e unione di gruppi</div>
  <ul>
    <li>Se i dati valgono solo $1$ (con frequenza relativa $p$) e $0$ (con frequenza relativa $q = 1 - p$): $\bar{x} = p$ e $\sigma^2 = p(1 - p)$.</li>
    <li><strong>Varianza campionaria corretta (Bessel, per stima inferenziale):</strong> $s^2 = \dfrac{1}{N-1}\sum_{i=1}^N (x_i - \bar{x})^2 = \dfrac{N}{N-1}\sigma^2$ ($N \ge 2$).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Indice</th>
        <th>Unità di misura</th>
        <th>Effetto di $y = ax + b$</th>
        <th>Sensibile a outlier?</th>
        <th>Quando è $0$?</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Range $R$</td>
        <td>Stessa dei dati</td>
        <td>$|a|\cdot R$</td>
        <td>Moltissimo</td>
        <td>Tutti i dati uguali</td>
      </tr>
      <tr>
        <td>$\text{IQR} = Q_3 - Q_1$</td>
        <td>Stessa dei dati</td>
        <td>$|a|\cdot \text{IQR}$</td>
        <td>No (robusto)</td>
        <td>Almeno $50\%$ centrale uguale</td>
      </tr>
      <tr>
        <td>Varianza $\sigma^2$</td>
        <td><strong>Quadrato</strong> dei dati</td>
        <td><strong>$a^2 \cdot \sigma^2$</strong></td>
        <td>Sì (quadratica!)</td>
        <td>Tutti i dati uguali</td>
      </tr>
      <tr>
        <td>Dev. standard $\sigma$</td>
        <td>Stessa dei dati</td>
        <td><strong>$|a| \cdot \sigma$</strong></td>
        <td>Sì</td>
        <td>Tutti i dati uguali</td>
      </tr>
      <tr>
        <td>Coeff. var. $\text{CV}$</td>
        <td>Adimensionale ($\%$)</td>
        <td>Invariante se $b=0$ e $a \neq 0$</td>
        <td>Sì</td>
        <td>Tutti i dati uguali ($\neq 0$)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Derivazione della formula operativa $\sigma^2 = \overline{x^2} - \bar{x}^2$</div>
  <p>Partiamo dalla definizione di varianza e sviluppiamo il quadrato di binomio $(x_i - \bar{x})^2 = x_i^2 - 2\bar{x}x_i + \bar{x}^2$:</p>
  $$\sigma^2 = \frac{1}{N}\sum_{i=1}^{N} (x_i - \bar{x})^2 = \frac{1}{N}\sum_{i=1}^{N} x_i^2 - \frac{2\bar{x}}{N}\sum_{i=1}^{N} x_i + \frac{1}{N}\sum_{i=1}^{N} \bar{x}^2.$$
  <p>Riconosciamo nei tre addendi: (1) la media dei quadrati $\overline{x^2}$; (2) $-2\bar{x}\cdot\bar{x} = -2\bar{x}^2$; (3) $\frac{N\bar{x}^2}{N} = +\bar{x}^2$. Sommando i termini simili:</p>
  $$\sigma^2 = \overline{x^2} - 2\bar{x}^2 + \bar{x}^2 = \overline{x^2} - \bar{x}^2. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Legge di trasformazione lineare $\operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X)$</div>
  <p>Siano $y_i = a x_i + b$ per $i = 1, \dots, N$. Dalla linearità della media (Lezione 3.1) sappiamo che $\bar{y} = a\bar{x} + b$. Calcoliamo ciascuno scarto di $y$:</p>
  $$y_i - \bar{y} = (a x_i + b) - (a\bar{x} + b) = a(x_i - \bar{x}).$$
  <p>La costante additiva $b$ si <strong>cancella esattamente</strong>! Elevando al quadrato e mediando:</p>
  $$\operatorname{Var}(Y) = \frac{1}{N}\sum_{i=1}^{N} \big[a(x_i - \bar{x})\big]^2 = a^2 \left(\frac{1}{N}\sum_{i=1}^{N}(x_i - \bar{x})^2\right) = a^2 \operatorname{Var}(X).$$
  <p>Estraendo la radice quadrata non negativa si ottiene $\sigma(Y) = \sqrt{a^2 \operatorname{Var}(X)} = |a|\,\sigma(X)$ (ricordando che $\sqrt{a^2} = |a|$!). $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Calcolo della varianza con entrambi i metodi</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola media, varianza e deviazione standard dei dati $\{2, 4, 4, 4, 5, 5, 7, 9\}$ ($N = 8$) sia con la definizione sia con la formula operativa.</p>
    <ol class="step-list">
      <li><strong>Media:</strong> $\bar{x} = \dfrac{2+4+4+4+5+5+7+9}{8} = \dfrac{40}{8} = 5$.</li>
      <li><strong>Metodo definitorio:</strong> scarti $(x_i - 5)$: $-3, -1, -1, -1, 0, 0, +2, +4$ (controllo somma: $-6 + 6 = 0$).
      Quadrati degli scarti: $9, 1, 1, 1, 0, 0, 4, 16$. Somma $= 32$.
      $$\sigma^2 = \frac{32}{8} = 4 \implies \sigma = \sqrt{4} = 2.$$</li>
      <li><strong>Metodo operativo (verifica):</strong> quadrati $x_i^2$: $4, 16, 16, 16, 25, 25, 49, 81$. Somma $= 232$.
      $$\overline{x^2} = \frac{232}{8} = 29 \implies \sigma^2 = 29 - 5^2 = 29 - 25 = 4 \implies \sigma = 2.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Varianza da una tabella di frequenze (uso della formula operativa)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> La distribuzione dei voti di $N = 20$ studenti è: $x_1 = 4$ ($n_1 = 2$), $x_2 = 6$ ($n_2 = 8$), $x_3 = 8$ ($n_3 = 6$), $x_4 = 10$ ($n_4 = 4$). Determina varianza, deviazione standard e coefficiente di variazione.</p>
    <ol class="step-list">
      <li><strong>Media:</strong>
      $$\bar{x} = \frac{4\cdot 2 + 6\cdot 8 + 8\cdot 6 + 10\cdot 4}{20} = \frac{8 + 48 + 48 + 40}{20} = \frac{144}{20} = 7{,}2.$$</li>
      <li><strong>Media dei quadrati $\overline{x^2}$ (molto più comoda che sottrarre $7{,}2$!):</strong>
      $$\sum x_i^2 n_i = 16\cdot 2 + 36\cdot 8 + 64\cdot 6 + 100\cdot 4 = 32 + 288 + 384 + 400 = 1104.$$
      $$\overline{x^2} = \frac{1104}{20} = 55{,}2.$$</li>
      <li><strong>Varianza e deviazione standard:</strong>
      $$\sigma^2 = 55{,}2 - (7{,}2)^2 = 55{,}2 - 51{,}84 = 3{,}36 \implies \sigma = \sqrt{3{,}36} \approx 1{,}83.$$</li>
      <li><strong>Coefficiente di variazione:</strong> $\text{CV} = \dfrac{1{,}83}{7{,}2} \approx 0{,}255 = 25{,}5\%$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Trasformazioni lineari e ricostruzione di $\sum x_i^2$</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dieci dati numerici hanno media $\bar{x} = 8$ e varianza $\sigma_X^2 = 9$. (a) Quali sono la media, la varianza e la deviazione standard della serie $Y = -2X + 15$? (b) Quanto vale la somma dei quadrati $\sum_{i=1}^{10} x_i^2$?</p>
    <ol class="step-list">
      <li><strong>Parte (a) — Trasformazione lineare ($a = -2$, $b = 15$):</strong>
      <ul>
        <li>Media: $\bar{y} = -2 \cdot 8 + 15 = -16 + 15 = -1$.</li>
        <li>Varianza: la costante $+15$ non ha alcun effetto, il fattore $-2$ si eleva al quadrato $\Rightarrow \sigma_Y^2 = (-2)^2 \cdot 9 = 4 \cdot 9 = 36$.</li>
        <li>Deviazione standard: $\sigma_Y = \sqrt{36} = 6$ (verifica: $|-2|\cdot\sigma_X = 2 \cdot 3 = 6$).</li>
      </ul></li>
      <li><strong>Parte (b) — Formula operativa inversa:</strong>
      $$\sigma_X^2 = \frac{1}{10}\sum x_i^2 - \bar{x}^2 \implies 9 = \frac{1}{10}\sum x_i^2 - 8^2 \implies \frac{1}{10}\sum x_i^2 = 9 + 64 = 73.$$
      Moltiplicando per $N = 10$ otteniamo $\sum_{i=1}^{10} x_i^2 = 730$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 220" width="720" height="220" role="img" aria-label="Confronto grafico tra due distribuzioni con stessa media x̄=10 ma varianza molto diversa">
    <text x="360" y="25" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Stessa media (x̄ = 10), dispersione completamente diversa</text>

    <!-- Common mean vertical dashed line: value 10 -> x = 360 (scale: 1 unit = 28 px, 0 -> 80, 20 -> 640) -->
    <line x1="360" y1="42" x2="360" y2="188" stroke="#e3b341" stroke-width="2" stroke-dasharray="5,4"></line>
    <text x="360" y="206" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">x̄ = 10</text>

    <!-- Series A: {9, 9, 10, 11, 11}, var=0.8, sigma=0.89 -->
    <text x="86" y="70" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">Serie A (concentrata)</text>
    <text x="86" y="86" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2">σ² = 0,8   |   σ ≈ 0,89</text>
    <line x1="80" y1="100" x2="640" y2="100" stroke="#444c56" stroke-width="1.5"></line>
    <circle cx="332" cy="94" r="6" fill="#3fb950"></circle>
    <circle cx="332" cy="80" r="6" fill="#3fb950"></circle>
    <circle cx="360" cy="94" r="6" fill="#3fb950"></circle>
    <circle cx="388" cy="94" r="6" fill="#3fb950"></circle>
    <circle cx="388" cy="80" r="6" fill="#3fb950"></circle>

    <!-- Series B: {2, 6, 10, 14, 18}, var=32, sigma=5.66 -->
    <text x="86" y="136" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166">Serie B (dispersa)</text>
    <text x="86" y="152" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2">σ² = 32   |   σ ≈ 5,66</text>
    <line x1="80" y1="170" x2="640" y2="170" stroke="#444c56" stroke-width="1.5"></line>
    <circle cx="136" cy="170" r="6.5" fill="#f78166"></circle>
    <circle cx="248" cy="170" r="6.5" fill="#f78166"></circle>
    <circle cx="360" cy="170" r="6.5" fill="#f78166"></circle>
    <circle cx="472" cy="170" r="6.5" fill="#f78166"></circle>
    <circle cx="584" cy="170" r="6.5" fill="#f78166"></circle>

    <!-- Numeric axis ticks -->
    <g font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">
      <text x="136" y="189">2</text>
      <text x="248" y="189">6</text>
      <text x="332" y="114">9</text>
      <text x="388" y="114">11</text>
      <text x="472" y="189">14</text>
      <text x="584" y="189">18</text>
    </g>

    <!-- Spread double arrow on Series B -->
    <line x1="136" y1="158" x2="584" y2="158" stroke="rgba(247,129,102,0.55)" stroke-width="1.5" stroke-dasharray="3,2"></line>
  </svg>
  <div class="visual-caption">Figura 1 — Le serie A e B hanno la stessa media ($10$), ma nella serie B gli scarti sono molto più ampi: la varianza è $40$ volte maggiore ($32$ contro $0{,}8$)!</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 156" width="720" height="156" role="img" aria-label="Effetto di traslazione e riscalamento lineare su media, varianza e deviazione standard">
    <!-- Left box: Translation X + b -->
    <rect x="24" y="18" width="320" height="122" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="184" y="42" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Traslazione: Y = X + b</text>
    <path d="M 54 98 Q 92 96, 108 66 Q 124 96, 162 98" fill="rgba(88,166,255,0.2)" stroke="#58a6ff" stroke-width="1.8"></path>
    <path d="M 192 98 Q 230 96, 246 66 Q 262 96, 300 98" fill="rgba(63,185,80,0.2)" stroke="#3fb950" stroke-width="1.8"></path>
    <line x1="116" y1="68" x2="236" y2="68" stroke="#e3b341" stroke-width="1.8"></line>
    <polygon points="240,68 232,63 232,73" fill="#e3b341"></polygon>
    <text x="178" y="61" font-family="ui-monospace, monospace" font-size="11" fill="#e3b341" text-anchor="middle">+b</text>
    <text x="184" y="122" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">x̄ → x̄ + b   |   σ² invariata!   |   σ invariata!</text>

    <!-- Right box: Scaling aX -->
    <rect x="376" y="18" width="320" height="122" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="536" y="42" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">Riscalamento: Y = a·X  (es. a = 2)</text>
    <path d="M 484 98 Q 514 96, 536 58 Q 558 96, 588 98" fill="rgba(88,166,255,0.2)" stroke="#58a6ff" stroke-width="1.8"></path>
    <path d="M 412 98 Q 486 96, 536 74 Q 586 96, 660 98" fill="rgba(210,168,255,0.2)" stroke="#d2a8ff" stroke-width="2"></path>
    <text x="536" y="122" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">x̄ → a·x̄   |   σ² → a²·σ²   |   σ → |a|·σ</text>
  </svg>
  <div class="visual-caption">Figura 2 — Traslare i dati sposta solo la curva senza alterarne la larghezza; moltiplicare per $a$ allarga o restringe le distanze di $|a|$ (e le aree quadratiche / varianze di $a^2$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Aggiungere la costante $b$ o moltiplicare per $a$ la varianza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se aggiungo $+5$ a tutti i dati, la varianza aumenta di $+5$» oppure «se raddoppio tutti i dati, la varianza raddoppia».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> aggiungere $+5$ non cambia le distanze reciproche dei dati ($\Delta \sigma^2 = 0$); raddoppiare ogni dato ($a = 2$) raddoppia gli scarti e <strong>quadruplica</strong> gli scarti al quadrato ($2^2 = 4$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> memorizza la coppia d'oro $\operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)$ e $\sigma(aX+b) = |a|\sigma(X)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scrivere $\sigma(aX) = a\,\sigma(X)$ dimenticando il valore assoluto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se $\sigma(X) = 3$, allora $\sigma(-2X) = -6$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> varianza e deviazione standard sono <strong>sempre non negative</strong>! Cambiare segno a tutti i dati li specchia rispetto a $0$ ma non può rendere negativa una distanza.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\sigma(-2X) = |-2| \cdot 3 = +6$ (e $\operatorname{Var}(-2X) = (-2)^2 \cdot 9 = +36$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare di fare il quadrato di $\bar{x}$ nella formula operativa</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare $\sigma^2 = \overline{x^2} - \bar{x}$ anziché $\overline{x^2} - \bar{x}^2$ (oppure confondere $\overline{x^2}$ con $\bar{x}^2$!).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se manca il quadrato su $\bar{x}$ si sottraggono grandezze con unità di misura diverse (es. $\text{cm}^2 - \text{cm}$), ottenendo un risultato dimensionalmente assurdo!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda la frase «<strong>media dei quadrati meno quadrato della media</strong>» e controlla sempre che il risultato sia $\ge 0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere varianza ($\sigma^2$) e deviazione standard ($\sigma$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> rispondere con $9$ quando il quesito chiede la <em>deviazione standard</em> (avendo calcolato la varianza $\sigma^2 = 9$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nel TOLC-I sia $\sigma^2$ sia $\sigma$ sono quasi sempre presenti tra le cinque opzioni A–E come distrattore reciproco!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> rileggi con cura l'ultima riga del testo prima di segnare la risposta: se dice «varianza» lascia il quadrato; se dice «deviazione standard / scarto quadratico medio» estrai la radice!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Range:</strong> $R = x_{\max} - x_{\min}$ (semplice ma sensibile agli outlier).</li>
    <li><strong>Varianza:</strong> $\sigma^2 = \frac{1}{N}\sum (x_i - \bar{x})^2 = \overline{x^2} - \bar{x}^2 \ge 0$ (unità al quadrato). Vale $0$ se e solo se tutti i dati sono identici.</li>
    <li><strong>Deviazione standard:</strong> $\sigma = \sqrt{\sigma^2} \ge 0$ (stessa unità di misura dei dati).</li>
    <li><strong>Trasformazioni lineari:</strong> $\operatorname{Var}(aX+b) = a^2 \operatorname{Var}(X)$ e $\sigma(aX+b) = |a|\,\sigma(X)$.</li>
    <li><strong>Coefficiente di variazione:</strong> $\text{CV} = \dfrac{\sigma}{|\bar{x}|}$ (adimensionale; indispensabile per confrontare la variabilità di fenomeni con medie o unità diverse).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola media, varianza $\sigma^2$ e deviazione standard $\sigma$ della serie numerica $\{1, 3, 5, 7, 9\}$.</p>`,
      answer: String.raw`$\bar{x} = 5$, $\sigma^2 = 8$, $\sigma = 2\sqrt{2} \approx 2{,}83$.`,
      solution: String.raw`
<ol>
  <li>Media: $\bar{x} = \dfrac{1+3+5+7+9}{5} = \dfrac{25}{5} = 5$.</li>
  <li>Scarti da $5$: $-4, -2, 0, +2, +4$.</li>
  <li>Quadrati degli scarti: $16, 4, 0, 4, 16$. Somma $= 40$.</li>
  <li>Varianza: $\sigma^2 = \dfrac{40}{5} = 8$.</li>
  <li>Deviazione standard: $\sigma = \sqrt{8} = 2\sqrt{2} \approx 2{,}83$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Una distribuzione ha media $\bar{x} = 20$ e deviazione standard $\sigma_X = 4$. Determina media, varianza e deviazione standard della nuova variabile $Y = 3X - 10$.</p>`,
      answer: String.raw`$\bar{y} = 50$, $\sigma_Y^2 = 144$, $\sigma_Y = 12$.`,
      solution: String.raw`
<ol>
  <li>Media: $\bar{y} = 3\bar{x} - 10 = 3(20) - 10 = 50$.</li>
  <li>Deviazione standard: $\sigma_Y = |3| \cdot \sigma_X = 3 \cdot 4 = 12$.</li>
  <li>Varianza: $\sigma_Y^2 = 3^2 \cdot \sigma_X^2 = 9 \cdot 16 = 144$ (verifica: $12^2 = 144$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due macchine riempiono confezioni diverse: la macchina A produce sacchetti di peso medio $500$ g con $\sigma_A = 10$ g; la macchina B produce bustine di peso medio $25$ g con $\sigma_B = 1{,}5$ g. Quale macchina è <strong>relativamente più precisa</strong> (meno variabile rispetto al peso prodotto)? Giustifica con il coefficiente di variazione.</p>`,
      answer: String.raw`La macchina A ($\text{CV}_A = 2\%$ contro $\text{CV}_B = 6\%$).`,
      solution: String.raw`
<p>Non si possono confrontare direttamente $10$ g e $1{,}5$ g perché lavorano su scale di peso completamente diverse (rapporto $20:1$). Calcoliamo il coefficiente di variazione:</p>
<ul>
  <li><strong>Macchina A:</strong> $\text{CV}_A = \dfrac{10}{500} = 0{,}02 = 2\%$.</li>
  <li><strong>Macchina B:</strong> $\text{CV}_B = \dfrac{1{,}5}{25} = 0{,}06 = 6\%$.</li>
</ul>
<p>Nonostante la deviazione standard assoluta di A sia più grande, la <strong>macchina A è tre volte più precisa in termini relativi</strong> ($2\% \lt 6\%$).</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un sondaggio su $N = 10$ persone si registra il valore $x_i = 1$ per $4$ persone e $x_i = 3$ per $6$ persone. Calcola media, varianza e deviazione standard utilizzando la formula operativa $\sigma^2 = \overline{x^2} - \bar{x}^2$.</p>`,
      answer: String.raw`$\bar{x} = 2{,}2$, $\sigma^2 = 0{,}96$, $\sigma = \sqrt{0{,}96} \approx 0{,}98$.`,
      solution: String.raw`
<ol>
  <li>Frequenze relative: $f(1) = 0{,}4$, $f(3) = 0{,}6$.</li>
  <li>Media: $\bar{x} = 1 \cdot 0{,}4 + 3 \cdot 0{,}6 = 0{,}4 + 1{,}8 = 2{,}2$.</li>
  <li>Media dei quadrati: $\overline{x^2} = 1^2 \cdot 0{,}4 + 3^2 \cdot 0{,}6 = 0{,}4 + 5{,}4 = 5{,}8$.</li>
  <li>Varianza: $\sigma^2 = 5{,}8 - (2{,}2)^2 = 5{,}8 - 4{,}84 = 0{,}96$.</li>
  <li>Deviazione standard: $\sigma = \sqrt{0{,}96} \approx 0{,}98$.</li>
</ol>
<p><em>Verifica rapida:</em> la variabile è $X = 1 + 2B$ dove $B \in \{0,1\}$ con $p=0{,}6$, quindi $\operatorname{Var}(X) = 2^2 \cdot p(1-p) = 4 \cdot 0{,}6 \cdot 0{,}4 = 0{,}96$!</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un insieme di $N = 5$ numeri reali ha varianza $\sigma^2 = 0$. Sapendo che la media aritmetica dei $5$ numeri è $7$, qual è la somma dei quadrati dei $5$ numeri?</p>`,
      options: [
        { label: "A", text: "$7$" },
        { label: "B", text: "$35$" },
        { label: "C", text: "$49$" },
        { label: "D", text: "$245$" },
        { label: "E", text: "Non determinabile senza conoscere i singoli numeri" }
      ],
      correctOption: "D",
      solution: String.raw`
<p>La varianza vale $0$ <strong>se e solo se</strong> tutti i $5$ numeri sono identici e quindi tutti uguali alla media aritmetica $\bar{x} = 7$: la serie è necessariamente $\{7, 7, 7, 7, 7\}$.</p>
<p>La somma dei quadrati è quindi:</p>
$$\sum_{i=1}^{5} x_i^2 = 5 \cdot 7^2 = 5 \cdot 49 = 245.$$
<p>(Verifica con la formula operativa: $\sigma^2 = 0 \implies \overline{x^2} = \bar{x}^2 = 49 \implies \sum x_i^2 = 5 \cdot 49 = 245$.)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($49$):</strong> calcola $\overline{x^2} = 7^2$ dimenticando di moltiplicare per $N = 5$.</li>
    <li><strong>B ($35$):</strong> calcola la somma semplice $\sum x_i = 5 \cdot 7$ anziché la somma dei quadrati.</li>
    <li><strong>E:</strong> trappola concettuale per chi non ricorda che $\sigma^2 = 0$ determina univocamente tutti i dati!</li>
    <li><strong>A ($7$):</strong> ripete semplicemente il valore della media.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Se a ciascun dato di un campione avente varianza $\sigma^2 = 16$ si aggiunge $5$ e poi si divide tutto per $-2$, qual è la <strong>deviazione standard</strong> della nuova serie di dati?</p>`,
      options: [
        { label: "A", text: "$-2$" },
        { label: "B", text: "$2$" },
        { label: "C", text: "$4$" },
        { label: "D", text: "$4{,}5$" },
        { label: "E", text: "$8$" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>La trasformazione è $Y = \dfrac{X + 5}{-2} = -\dfrac{1}{2}X - \dfrac{5}{2}$, quindi $a = -\dfrac{1}{2}$ e $b = -\dfrac{5}{2}$.</p>
<ol>
  <li>La deviazione standard iniziale è $\sigma_X = \sqrt{16} = 4$.</li>
  <li>La traslazione $b$ non modifica la dispersione; il fattore $a$ moltiplica la deviazione standard per $|a|$:
  $$\sigma_Y = \left|-\frac{1}{2}\right| \cdot \sigma_X = \frac{1}{2} \cdot 4 = 2.$$</li>
</ol>
<p>(Verifica tramite varianza: $\sigma_Y^2 = \left(-\frac{1}{2}\right)^2 \cdot 16 = \frac{1}{4}\cdot 16 = 4 \implies \sigma_Y = \sqrt{4} = 2$.)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($-2$):</strong> dimentica il valore assoluto in $|a|$ (una deviazione standard non può mai essere negativa!).</li>
    <li><strong>C ($4$):</strong> risponde con la nuova <em>varianza</em> ($\sigma_Y^2 = 4$) anziché con la deviazione standard ($\sigma_Y = 2$), oppure divide erroneamente $\sigma^2$ per $4$ senza fare la radice.</li>
    <li><strong>E ($8$):</strong> divide $16$ per $2$ senza passare per $a^2$ né estrarre la radice.</li>
    <li><strong>D ($4{,}5$):</strong> somma indebitamente il contributo della traslazione $+5$.</li>
  </ul>
</div>
`
    }
  ]
};
