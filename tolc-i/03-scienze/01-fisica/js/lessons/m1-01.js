window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-01"] = {
  id: "m1-01",
  sections: {
    intro: String.raw`
<p>In fisica ogni affermazione quantitativa poggia su una <strong>misura</strong>. Nel TOLC-I una quota rilevante degli errori non nasce dalla mancata conoscenza di una formula, bensì da conversioni di unità sbagliate (per esempio da $\text{cm}^2$ a $\text{m}^2$, o da $\text{km/h}$ a $\text{m/s}$), da un uso scorretto delle potenze di $10$ oppure da una verifica dimensionale mancata.</p>
<p>Questa lezione fonda il linguaggio quantitativo dell'intero percorso di Fisica: stabilisce come si esprime una misura in modo inequivocabile nel <strong>Sistema Internazionale (SI)</strong>, come si stima e si propaga l'incertezza sperimentale e come l'<strong>analisi dimensionale</strong> consenta di scartare rapidamente i distrattori assurdi nei quesiti a risposta multipla.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere tra le <strong>sette grandezze fondamentali</strong> del Sistema Internazionale e le principali <strong>grandezze derivate</strong> della meccanica, termodinamica ed elettromagnetismo.</li>
  <li>Convertire correttamente unità di misura lineari, quadratiche, cubiche e composte usando i <strong>prefissi SI</strong> e la <strong>notazione scientifica</strong>.</li>
  <li>Applicare le regole sulle <strong>cifre significative</strong> e calcolare errore assoluto, relativo e percentuale (anche in misure ripetute).</li>
  <li>Usare l'<strong>analisi dimensionale</strong> per verificare la correttezza di una formula o determinare l'unità di misura di una costante fisica.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Nessun prerequisito interno al corso di Fisica. Sono utili le proprietà delle potenze in base $10$ e la manipolazione elementare di frazioni e proporzioni.</p>
`,
    theory: String.raw`
<h3>1. Grandezze fisiche, misura e Sistema Internazionale</h3>
<p>Una <strong>grandezza fisica</strong> è qualsiasi proprietà di un corpo o di un fenomeno che può essere misurata in modo oggettivo, cioè confrontata con una grandezza omogenea scelta come riferimento (l'<strong>unità di misura</strong>). Il risultato di una misura è sempre il prodotto tra un <em>numero</em> e un'<em>unità</em>: scrivere «la lunghezza vale $5$» è privo di significato fisico finché non specifichiamo se si tratta di $5\,\text{m}$, $5\,\text{cm}$ o $5\,\text{km}$.</p>
<p>Per evitare ambiguità tra Paesi e discipline diverse, la comunità scientifica adotta il <strong>Sistema Internazionale di unità di misura (SI)</strong>, basato su sette grandezze fondamentali reciprocamente indipendenti (lunghezza, massa, tempo, intensità di corrente elettrica, temperatura termodinamica, quantità di sostanza, intensità luminosa). Tutte le altre grandezze — come velocità, accelerazione, forza, energia, pressione, potenza, carica elettrica — sono <strong>grandezze derivate</strong>, definite algebricamente a partire da quelle fondamentali.</p>

<h3>2. Prefissi SI e notazione scientifica</h3>
<p>In fisica convivono scale enormemente diverse: il raggio di un atomo è dell'ordine di $10^{-10}\,\text{m}$, mentre la distanza Terra-Sole è circa $1{,}5 \times 10^{11}\,\text{m}$. Per scrivere questi valori in modo compatto si usano la <strong>notazione scientifica</strong> ($a \times 10^n$ con $1 \le |a| < 10$ e $n \in \mathbb{Z}$) e i <strong>prefissi decimali</strong> del SI (come $\text{k}$ per $10^3$, $\text{M}$ per $10^6$, $\text{m}$ per $10^{-3}$, $\mu$ per $10^{-6}$, $\text{n}$ per $10^{-9}$).</p>
<p>L'<strong>ordine di grandezza</strong> di un numero positivo $a \times 10^n$ (scritto in notazione scientifica) è la potenza di $10$ più vicina al numero: vale $10^n$ se $a < 5$, oppure $10^{n+1}$ se $a \ge 5$ (convenzione standard italiana per i test; nella variante logaritmica la soglia è $\sqrt{10} \approx 3{,}16$, e nei quesiti TOLC-I è raro che si ponga un valore tra $3{,}16$ e $5$).</p>

<h3>3. Equivalenze per superfici, volumi e grandezze composte</h3>
<p>La regola d'oro delle equivalenze è che il fattore di conversione subisce la <strong>stessa potenza</strong> dell'unità:</p>
<ul>
  <li>Poiché $1\,\text{m} = 10^2\,\text{cm}$, elevando al quadrato si ha $1\,\text{m}^2 = (10^2\,\text{cm})^2 = 10^4\,\text{cm}^2$, e non $10^2\,\text{cm}^2$.</li>
  <li>Elevando al cubo si ottiene $1\,\text{m}^3 = (10^2\,\text{cm})^3 = 10^6\,\text{cm}^3$.</li>
  <li>Nel passaggio tra unità di capacità e volume conviene ricordare che $1\,\text{L} = 1\,\text{dm}^3 = 10^{-3}\,\text{m}^3$ e $1\,\text{mL} = 1\,\text{cm}^3 = 10^{-6}\,\text{m}^3$.</li>
  <li>Per le grandezze composte si sostituisce ogni unità separatamente: ad esempio $1\,\text{km/h} = \frac{1000\,\text{m}}{3600\,\text{s}} = \frac{1}{3{,}6}\,\text{m/s}$.</li>
</ul>

<h3>4. Incertezza di misura, cifre significative ed errori</h3>
<p>Nessuna misura sperimentale è esattamente puntuale: la sensibilità finita dello strumento e le fluttuazioni accidentali introducono un'incertezza. Distinguere tra <strong>errori sistematici</strong> (che spostano tutte le misure nella stessa direzione, es. strumento starato) ed <strong>errori casuali/accidentali</strong> (che variano in modo imprevedibile per eccesso o per difetto e si riducono mediando più misure ripetute) è un tema teorico classico.</p>
<p>Una misura si esprime nella forma $x = (\bar{x} \pm \Delta x)\,\text{unità}$, dove $\Delta x$ è l'<strong>errore assoluto</strong> (stessa unità della grandezza, di norma arrotondato a una cifra significativa). Per confrontare la precisione di misure diverse non basta $\Delta x$: occorre l'<strong>errore relativo</strong> $e_r = \frac{\Delta x}{\bar{x}}$ (adimensionale), spesso espresso come <strong>errore percentuale</strong> $e_{\%} = e_r \cdot 100\%$.</p>
<p>Le <strong>cifre significative</strong> di un valore sono tutte le cifre certe più la prima cifra incerta: gli zeri iniziali a sinistra non contano (servono solo a posizionare la virgola, es. $0{,}0042$ ha $2$ cifre significative), gli zeri interni e finali dopo la virgola contano (es. $2{,}50$ ha $3$ cifre significative).</p>

<h3>5. Analisi dimensionale</h3>
<p>Ogni grandezza fisica possiede una <strong>dimensione</strong> espressa come prodotto di potenze delle dimensioni fondamentali, indicate tra parentesi quadre: lunghezza $[L]$, massa $[M]$, tempo $[T]$, corrente $[I]$, temperatura $[\Theta]$. Il <strong>principio di omogeneità dimensionale</strong> impone che:</p>
<ul>
  <li>si possano sommare, sottrarre o uguagliare solo termini aventi le <em>stesse identiche dimensioni</em>;</li>
  <li>gli argomenti di funzioni trascendenti ($\sin$, $\cos$, $\exp$, $\ln$) debbano essere <em>numeri puri</em> (adimensionali).</li>
</ul>
<p>L'analisi dimensionale è uno strumento potentissimo nel TOLC-I: consente di scovare in pochi secondi se una formula ha un esponente sbagliato o un fattore mancante, senza neppure ricordare la dimostrazione completa.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Misura e omogeneità</div>
  <p>Due grandezze fisiche si dicono <strong>omogenee</strong> se sono della stessa specie (quindi confrontabili, sommabili e misurabili con la stessa unità). La <strong>misura</strong> di una grandezza è il numero reale che esprime il rapporto tra la grandezza stessa e l'unità di misura scelta.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Errore assoluto, relativo e percentuale</div>
  <p>Data una serie di $n$ misure ripetute $x_1, x_2, \dots, x_n$, si definisce:</p>
  <ul>
    <li><strong>Valore medio:</strong> $\bar{x} = \dfrac{x_1 + x_2 + \dots + x_n}{n}$.</li>
    <li><strong>Errore assoluto (semidispersione massima):</strong> $\Delta x = \dfrac{x_{\max} - x_{\min}}{2}$ (per singola misura, la sensibilità dello strumento).</li>
    <li><strong>Errore relativo:</strong> $e_r = \dfrac{\Delta x}{|\bar{x}|}$ (adimensionale).</li>
    <li><strong>Errore percentuale:</strong> $e_{\%} = e_r \times 100\%$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Dimensione di una grandezza fisica</div>
  <p>La <strong>dimensione</strong> di una grandezza derivata $G$, indicata con $[G]$, è il monomio che esprime come l'unità di $G$ dipenda dalle unità fondamentali del SI: $[G] = [L]^a [M]^b [T]^c [I]^d [\Theta]^e \dots$</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Notazione scientifica e ordine di grandezza</div>
  <p>Un numero $x \neq 0$ è scritto in <strong>notazione scientifica</strong> nella forma $x = a \times 10^n$, con $1 \le |a| < 10$ e $n$ intero. Il suo <strong>ordine di grandezza</strong> (ODG) è la potenza di $10$ più vicina a $|x|$: $10^n$ se $|a| < 5$, $10^{n+1}$ se $|a| \ge 5$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Le 7 grandezze fondamentali del Sistema Internazionale (SI)</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Grandezza</th>
          <th class="center">Simbolo dim.</th>
          <th>Unità SI</th>
          <th class="center">Simbolo unità</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Lunghezza</td><td class="center">$[L]$</td><td>metro</td><td class="center">$\text{m}$</td></tr>
        <tr><td>Massa</td><td class="center">$[M]$</td><td>kilogrammo</td><td class="center">$\text{kg}$</td></tr>
        <tr><td>Tempo</td><td class="center">$[T]$</td><td>secondo</td><td class="center">$\text{s}$</td></tr>
        <tr><td>Intensità di corrente</td><td class="center">$[I]$</td><td>ampere</td><td class="center">$\text{A}$</td></tr>
        <tr><td>Temperatura termodinamica</td><td class="center">$[\Theta]$</td><td>kelvin</td><td class="center">$\text{K}$</td></tr>
        <tr><td>Quantità di sostanza</td><td class="center">$[N]$</td><td>mole</td><td class="center">$\text{mol}$</td></tr>
        <tr><td>Intensità luminosa</td><td class="center">$[J]$</td><td>candela</td><td class="center">$\text{cd}$</td></tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Principali grandezze derivate ed espressione dimensionale</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Grandezza</th>
          <th>Unità derivata</th>
          <th>Equivalenza in unità base</th>
          <th class="center">Dimensioni</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Velocità</td><td>$\text{m/s}$</td><td>$\text{m}\cdot\text{s}^{-1}$</td><td class="center">$[L][T]^{-1}$</td></tr>
        <tr><td>Accelerazione</td><td>$\text{m/s}^2$</td><td>$\text{m}\cdot\text{s}^{-2}$</td><td class="center">$[L][T]^{-2}$</td></tr>
        <tr><td>Forza</td><td>newton ($\text{N}$)</td><td>$\text{kg}\cdot\text{m}\cdot\text{s}^{-2}$</td><td class="center">$[M][L][T]^{-2}$</td></tr>
        <tr><td>Lavoro / Energia</td><td>joule ($\text{J}$)</td><td>$\text{kg}\cdot\text{m}^2\cdot\text{s}^{-2}$</td><td class="center">$[M][L]^2[T]^{-2}$</td></tr>
        <tr><td>Potenza</td><td>watt ($\text{W}$)</td><td>$\text{kg}\cdot\text{m}^2\cdot\text{s}^{-3}$</td><td class="center">$[M][L]^2[T]^{-3}$</td></tr>
        <tr><td>Pressione</td><td>pascal ($\text{Pa}$)</td><td>$\text{kg}\cdot\text{m}^{-1}\cdot\text{s}^{-2}$</td><td class="center">$[M][L]^{-1}[T]^{-2}$</td></tr>
        <tr><td>Carica elettrica</td><td>coulomb ($\text{C}$)</td><td>$\text{A}\cdot\text{s}$</td><td class="center">$[I][T]$</td></tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regole di propagazione degli errori e conversioni chiave</div>
  <ul>
    <li><strong>Somma e differenza ($z = x \pm y$):</strong> si sommano gli <em>errori assoluti</em>: $\Delta z = \Delta x + \Delta y$.</li>
    <li><strong>Prodotto e quoziente ($z = x \cdot y$ oppure $z = x / y$):</strong> si sommano gli <em>errori relativi</em>: $e_{r,z} = e_{r,x} + e_{r,y}$.</li>
    <li><strong>Potenza ($z = x^k$):</strong> l'errore relativo si moltiplica per $|k|$: $e_{r,z} = |k|\, e_{r,x}$.</li>
    <li><strong>Conversione velocità:</strong> $v\,[\text{m/s}] = \dfrac{v\,[\text{km/h}]}{3{,}6}$ e $v\,[\text{km/h}] = v\,[\text{m/s}] \cdot 3{,}6$.</li>
    <li><strong>Conversione densità:</strong> $1\,\text{g/cm}^3 = 1000\,\text{kg/m}^3 = 10^3\,\text{kg/m}^3$.</li>
    <li><strong>Ambito di validità:</strong> le regole lineari di propagazione (somma degli errori) forniscono il caso peggiore (errore massimo); per grandezze statisticamente indipendenti si usa la somma in quadratura $\sqrt{\Delta x^2 + \Delta y^2}$, sempre minore o uguale alla somma lineare.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Perché $1\,\text{g/cm}^3 = 10^3\,\text{kg/m}^3$</div>
  <p>Scriviamo separatamente numeratore e denominatore nelle unità fondamentali del SI:</p>
  $$1\,\frac{\text{g}}{\text{cm}^3} = \frac{10^{-3}\,\text{kg}}{(10^{-2}\,\text{m})^3} = \frac{10^{-3}\,\text{kg}}{10^{-6}\,\text{m}^3} = 10^{-3 - (-6)}\,\frac{\text{kg}}{\text{m}^3} = 10^{3}\,\frac{\text{kg}}{\text{m}^3}.$$
  <p>È il motivo per cui la densità dell'acqua liquida si ricorda indifferentemente come $1\,\text{g/cm}^3$ oppure $1000\,\text{kg/m}^3$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Errore relativo del prodotto $z = x \cdot y$</div>
  <p>Siano $x = \bar{x} \pm \Delta x$ e $y = \bar{y} \pm \Delta y$ con grandezze positive. Il valore massimo plausibile del prodotto è:</p>
  $$z_{\max} = (\bar{x} + \Delta x)(\bar{y} + \Delta y) = \bar{x}\bar{y} + \bar{x}\Delta y + \bar{y}\Delta x + \Delta x\,\Delta y.$$
  <p>Per errori piccoli ($\Delta x \ll \bar{x}$ e $\Delta y \ll \bar{y}$), il termine del secondo ordine $\Delta x\,\Delta y$ è trascurabile rispetto agli altri. Sottraendo $\bar{z} = \bar{x}\bar{y}$ otteniamo l'errore assoluto $\Delta z \approx \bar{x}\Delta y + \bar{y}\Delta x$. Dividendo entrambi i membri per $\bar{z} = \bar{x}\bar{y}$:</p>
  $$\frac{\Delta z}{\bar{z}} \approx \frac{\Delta y}{\bar{y}} + \frac{\Delta x}{\bar{x}} \implies e_{r,z} = e_{r,x} + e_{r,y}. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 3 — Verifica dimensionale del periodo del pendolo</div>
  <p>Supponiamo che il periodo $T$ di un pendolo semplice dipenda dalla lunghezza $L$ e dall'accelerazione di gravità $g$ secondo $T = k\,L^a g^b$, con $k$ costante adimensionale. Passiamo alle dimensioni:</p>
  $$[T]^1 = [L]^a \left([L][T]^{-2}\right)^b = [L]^{a+b}[T]^{-2b}.$$
  <p>Uguagliando gli esponenti di $[T]$ e $[L]$ nei due membri si ottiene il sistema:</p>
  $$-2b = 1 \implies b = -\frac{1}{2}; \qquad a + b = 0 \implies a = +\frac{1}{2}.$$
  <p>Quindi $T = k\sqrt{L/g}$ (la meccanica fissa poi $k = 2\pi$). L'analisi dimensionale esclude automaticamente qualsiasi dipendenza dalla massa $m$, poiché $[M]$ non compare in $[T]$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Equivalenze composte (velocità e densità)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Converti nel Sistema Internazionale: (a) $108\,\text{km/h}$; (b) $2{,}7\,\text{g/cm}^3$ (densità dell'alluminio); (c) $0{,}045\,\text{mm}^2$.</p>
    <ol class="step-list">
      <li><strong>(a) Velocità:</strong> dividiamo per $3{,}6$:
      $$108\,\text{km/h} = \frac{108}{3{,}6}\,\text{m/s} = 30\,\text{m/s}.$$
      Verifica: $30 \times 3600 = 108\,000\,\text{m} = 108\,\text{km}$ in $1\,\text{h}$.</li>
      <li><strong>(b) Densità:</strong> moltiplichiamo per $10^3$:
      $$2{,}7\,\text{g/cm}^3 = 2{,}7 \times 10^3\,\text{kg/m}^3 = 2700\,\text{kg/m}^3.$$</li>
      <li><strong>(c) Superficie:</strong> poiché $1\,\text{mm} = 10^{-3}\,\text{m}$, vale $1\,\text{mm}^2 = (10^{-3}\,\text{m})^2 = 10^{-6}\,\text{m}^2$:
      $$0{,}045\,\text{mm}^2 = 4{,}5 \times 10^{-2} \times 10^{-6}\,\text{m}^2 = 4{,}5 \times 10^{-8}\,\text{m}^2.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Misure ripetute e propagazione dell'errore</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> I lati di una lastra rettangolare sono misurati come $a = (20{,}0 \pm 0{,}2)\,\text{cm}$ e $b = (10{,}0 \pm 0{,}3)\,\text{cm}$. Determina il perimetro $P$ e l'area $A$ con il rispettivo errore assoluto e percentuale.</p>
    <ol class="step-list">
      <li><strong>Perimetro ($P = 2a + 2b$):</strong> il valore migliore è $P = 2(20{,}0) + 2(10{,}0) = 60{,}0\,\text{cm}$. Trattandosi di una somma, sommiamo gli errori assoluti:
      $$\Delta P = 2\Delta a + 2\Delta b = 2(0{,}2) + 2(0{,}3) = 1{,}0\,\text{cm}.$$
      Quindi $P = (60 \pm 1)\,\text{cm}$, con errore percentuale $e_{\%,P} = \frac{1{,}0}{60{,}0}\cdot 100\% \approx 1{,}7\%$.</li>
      <li><strong>Area ($A = a \cdot b$):</strong> il valore migliore è $A = 20{,}0 \times 10{,}0 = 200\,\text{cm}^2$. Calcoliamo gli errori relativi dei lati:
      $$e_{r,a} = \frac{0{,}2}{20{,}0} = 0{,}01 = 1\%, \qquad e_{r,b} = \frac{0{,}3}{10{,}0} = 0{,}03 = 3\%.$$</li>
      <li>Per un prodotto si sommano gli errori relativi:
      $$e_{r,A} = e_{r,a} + e_{r,b} = 0{,}01 + 0{,}03 = 0{,}04 = 4\%.$$</li>
      <li>L'errore assoluto sull'area è $\Delta A = e_{r,A} \cdot A = 0{,}04 \times 200 = 8\,\text{cm}^2$. Risultato finale: $A = (200 \pm 8)\,\text{cm}^2$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Analisi dimensionale di una costante fisica</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> La forza di attrito viscoso su una sfera di raggio $r$ che si muove a velocità $v$ in un fluido è data dalla legge di Stokes: $F = 6\pi\,\eta\,r\,v$. Quali sono le unità di misura nel SI del coefficiente di viscosità $\eta$?</p>
    <ol class="step-list">
      <li>Isoliamo $\eta$ (il fattore numerico $6\pi$ è adimensionale):
      $$\eta = \frac{F}{6\pi\,r\,v} \implies [\eta] = \frac{[F]}{[L]\,[v]}.$$</li>
      <li>Sostituiamo le dimensioni fondamentali: $[F] = [M][L][T]^{-2}$ e $[v] = [L][T]^{-1}$:
      $$[\eta] = \frac{[M][L][T]^{-2}}{[L]\cdot [L][T]^{-1}} = \frac{[M][L][T]^{-2}}{[L]^2[T]^{-1}} = [M][L]^{-1}[T]^{-1}.$$</li>
      <li>Traducendo in unità SI: $\text{kg}/(\text{m}\cdot\text{s})$. Inoltre, osservando che $1\,\text{Pa} = 1\,\text{N/m}^2$, si può scrivere equivalentemente $\text{Pa}\cdot\text{s}$:
      $$\frac{\text{N}}{\text{m}\cdot(\text{m/s})} = \frac{\text{N}\cdot\text{s}}{\text{m}^2} = \text{Pa}\cdot\text{s}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 215" width="740" height="215" role="img" aria-label="Scala logaritmica dei principali prefissi del Sistema Internazionale da nano a giga">
    <!-- Main axis -->
    <line x1="40" y1="108" x2="700" y2="108" stroke="#c9d1d9" stroke-width="2.2"></line>
    <polygon points="700,103 712,108 700,113" fill="#c9d1d9"></polygon>
    <polygon points="40,103 28,108 40,113" fill="#c9d1d9"></polygon>
    <text x="370" y="28" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Scala dei Prefissi del Sistema Internazionale (SI)</text>
    <text x="370" y="46" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Ogni tacca principale corrisponde a un fattore 10³ (tre ordini di grandezza)</text>

    <!-- Ticks: n(-9), μ(-6), m(-3), base(0), k(+3), M(+6), G(+9) -->
    <!-- x positions: 75, 173, 271, 370, 469, 567, 665 -->
    <!-- Highlight base -->
    <rect x="334" y="64" width="72" height="88" rx="6" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.5" stroke-dasharray="4,3"></rect>

    <line x1="75" y1="98" x2="75" y2="118" stroke="#d2a8ff" stroke-width="2.2"></line>
    <text x="75" y="88" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#d2a8ff" text-anchor="middle">n (nano)</text>
    <text x="75" y="138" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">10⁻⁹</text>
    <text x="75" y="160" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">scala atomica</text>

    <line x1="173" y1="98" x2="173" y2="118" stroke="#39c5cf" stroke-width="2.2"></line>
    <text x="173" y="88" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#39c5cf" text-anchor="middle">μ (micro)</text>
    <text x="173" y="138" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">10⁻⁶</text>
    <text x="173" y="160" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">cellule, capello</text>

    <line x1="271" y1="98" x2="271" y2="118" stroke="#3fb950" stroke-width="2.2"></line>
    <text x="271" y="88" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#3fb950" text-anchor="middle">m (milli)</text>
    <text x="271" y="138" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">10⁻³</text>
    <text x="271" y="160" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">mm, ms, mA</text>

    <!-- Intermediate small ticks: c(-2), d(-1) -->
    <line x1="304" y1="103" x2="304" y2="113" stroke="#9aa4b2" stroke-width="1.5"></line>
    <text x="304" y="132" font-family="ui-monospace, monospace" font-size="10" fill="#9aa4b2" text-anchor="middle">c (10⁻²)</text>

    <line x1="370" y1="96" x2="370" y2="120" stroke="#58a6ff" stroke-width="3"></line>
    <text x="370" y="84" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">UNITÀ</text>
    <text x="370" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">10⁰ = 1</text>
    <text x="370" y="160" font-family="system-ui, sans-serif" font-size="10.5" fill="#58a6ff" text-anchor="middle">m, s, A, J, W</text>

    <line x1="469" y1="98" x2="469" y2="118" stroke="#e3b341" stroke-width="2.2"></line>
    <text x="469" y="88" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e3b341" text-anchor="middle">k (kilo)</text>
    <text x="469" y="138" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">10³</text>
    <text x="469" y="160" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">km, kg, kW</text>

    <line x1="567" y1="98" x2="567" y2="118" stroke="#f78166" stroke-width="2.2"></line>
    <text x="567" y="88" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">M (mega)</text>
    <text x="567" y="138" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">10⁶</text>
    <text x="567" y="160" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">MW, MHz, MJ</text>

    <line x1="665" y1="98" x2="665" y2="118" stroke="#d2a8ff" stroke-width="2.2"></line>
    <text x="665" y="88" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#d2a8ff" text-anchor="middle">G (giga)</text>
    <text x="665" y="138" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">10⁹</text>
    <text x="665" y="160" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">GHz, GW</text>

    <!-- Bottom rule banner -->
    <rect x="115" y="178" width="510" height="26" rx="5" fill="#1c2128" stroke="#30363d" stroke-width="1"></rect>
    <text x="370" y="195" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">Attenzione ai simboli: m = milli (10⁻³) vs M = mega (10⁶) · kg è già l'unità base della massa</text>
  </svg>
  <div class="visual-caption">Figura 1 — Sottomultipli e multipli principali del Sistema Internazionale. Per le superfici raddoppia l'esponente ($1\,\text{cm}^2 = 10^{-4}\,\text{m}^2$); per i volumi triplicalo ($1\,\text{cm}^3 = 10^{-6}\,\text{m}^3$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 200" width="720" height="200" role="img" aria-label="Schema visivo di conversione tra lunghezza, area e volume da centimetri a metri">
    <!-- 1D Length -->
    <text x="115" y="34" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">1D — Lunghezza</text>
    <line x1="45" y1="95" x2="185" y2="95" stroke="#58a6ff" stroke-width="4"></line>
    <circle cx="45" cy="95" r="4" fill="#e6edf3"></circle>
    <circle cx="185" cy="95" r="4" fill="#e6edf3"></circle>
    <text x="115" y="82" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">1 m = 10² cm</text>
    <text x="115" y="160" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="middle">fattore: 10²</text>
    <text x="115" y="178" font-family="ui-monospace, monospace" font-size="11" fill="#39c5cf" text-anchor="middle">1 cm = 10⁻² m</text>

    <!-- 2D Area -->
    <text x="355" y="34" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">2D — Area</text>
    <rect x="305" y="52" width="100" height="86" fill="rgba(63, 185, 80, 0.16)" stroke="#3fb950" stroke-width="2"></rect>
    <line x1="305" y1="95" x2="405" y2="95" stroke="#3fb950" stroke-width="0.8" stroke-dasharray="3,3"></line>
    <line x1="355" y1="52" x2="355" y2="138" stroke="#3fb950" stroke-width="0.8" stroke-dasharray="3,3"></line>
    <text x="355" y="99" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">1 m²</text>
    <text x="355" y="160" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="middle">1 m² = (10²)² = 10⁴ cm²</text>
    <text x="355" y="178" font-family="ui-monospace, monospace" font-size="11" fill="#3fb950" text-anchor="middle">1 cm² = 10⁻⁴ m²</text>

    <!-- 3D Volume -->
    <text x="595" y="34" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e3b341" text-anchor="middle">3D — Volume</text>
    <polygon points="545,68 615,68 615,134 545,134" fill="rgba(227, 179, 65, 0.16)" stroke="#e3b341" stroke-width="2"></polygon>
    <polygon points="545,68 575,48 645,48 615,68" fill="rgba(227, 179, 65, 0.25)" stroke="#e3b341" stroke-width="1.8"></polygon>
    <polygon points="615,68 645,48 645,114 615,134" fill="rgba(227, 179, 65, 0.10)" stroke="#e3b341" stroke-width="1.8"></polygon>
    <text x="580" y="106" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">1 m³</text>
    <text x="595" y="160" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="middle">1 m³ = (10²)³ = 10⁶ cm³</text>
    <text x="595" y="178" font-family="ui-monospace, monospace" font-size="11" fill="#e3b341" text-anchor="middle">1 cm³ = 1 mL = 10⁻⁶ m³</text>
  </svg>
  <div class="visual-caption">Figura 2 — Effetto della dimensione geometrica sui fattori di conversione: il fattore lineare $10^2$ si eleva al quadrato ($10^4$) per le aree e al cubo ($10^6$) per i volumi.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Convertire $\text{cm}^2$ e $\text{cm}^3$ con il fattore lineare</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $50\,\text{cm}^2 = 0{,}5\,\text{m}^2$ oppure $1\,\text{m}^3 = 100\,\text{L}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la conversione $1\,\text{m} = 100\,\text{cm}$ vale solo per lunghezze (esponente $1$). Un quadrato di lato $1\,\text{m}$ contiene $100 \times 100 = 10\,000\,\text{cm}^2$, e un cubo di lato $1\,\text{m}$ contiene $10 \times 10 \times 10 = 1000\,\text{dm}^3 = 1000\,\text{L}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> eleva sempre anche il fattore numerico alla stessa potenza dell'unità: $50\,\text{cm}^2 = 50 \times 10^{-4}\,\text{m}^2 = 5 \times 10^{-3}\,\text{m}^2$ e $1\,\text{m}^3 = 10^3\,\text{L}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Moltiplicare anziché dividere per $3{,}6$ nel passaggio da $\text{km/h}$ a $\text{m/s}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> convertire $72\,\text{km/h}$ in $72 \times 3{,}6 = 259{,}2\,\text{m/s}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $1\,\text{m/s}$ è una velocità <em>maggiore</em> di $1\,\text{km/h}$ (in un'ora percorri $3600\,\text{m} = 3{,}6\,\text{km}$). Quindi il numero espresso in $\text{m/s}$ deve sempre essere più piccolo di quello in $\text{km/h}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> da $\text{km/h}$ a $\text{m/s}$ si <strong>divide</strong> per $3{,}6$: $72 / 3{,}6 = 20\,\text{m/s}$. Verifica sempre col buon senso fisico.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere precisione assoluta e relativa</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> sostenere che la misura $L_1 = (1{,}0 \pm 0{,}1)\,\text{m}$ sia più precisa di $L_2 = (100{,}0 \pm 0{,}5)\,\text{m}$ perché $0{,}1 < 0{,}5$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'errore assoluto non tiene conto della grandezza del valore misurato. Nel primo caso si sbaglia del $10\%$, nel secondo solo dello $0{,}5\%$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per confrontare la precisione di due misure confronta sempre l'<strong>errore relativo</strong> (o percentuale): $e_{r,1} = 0{,}1/1{,}0 = 10\%$ contro $e_{r,2} = 0{,}5/100{,}0 = 0{,}5\%$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Sottrarre gli errori nella differenza $z = x - y$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare l'errore di $x - y$ come $\Delta x - \Delta y$ (ottenendo perfino errore nullo se $\Delta x = \Delta y$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> gli errori rappresentano incertezze sconosciute: $x$ può essere sovrastimato e $y$ sottostimato, facendo sommare i due scarti nel caso peggiore.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sia nella somma sia nella differenza gli errori assoluti si <strong>sommano sempre</strong>: $\Delta(x - y) = \Delta x + \Delta y$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>SI:</strong> 7 grandezze fondamentali ($\text{m, kg, s, A, K, mol, cd}$); tutte le altre (es. $\text{N, J, W, Pa, C}$) sono grandezze derivate.</li>
    <li><strong>Conversioni rapide:</strong> $1\,\text{km/h} = \frac{1}{3{,}6}\,\text{m/s}$; $1\,\text{g/cm}^3 = 10^3\,\text{kg/m}^3$; $1\,\text{L} = 1\,\text{dm}^3 = 10^{-3}\,\text{m}^3$; $1\,\text{cm}^2 = 10^{-4}\,\text{m}^2$; $1\,\text{cm}^3 = 10^{-6}\,\text{m}^3$.</li>
    <li><strong>Notazione scientifica:</strong> $a \times 10^n$ con $1 \le |a| < 10$; l'ordine di grandezza è $10^n$ se $|a| < 5$, altrimenti $10^{n+1}$.</li>
    <li><strong>Errori:</strong> $\Delta(x \pm y) = \Delta x + \Delta y$; per prodotti/quozienti $e_{r} = e_{r,x} + e_{r,y}$; per potenze $e_{r}(x^k) = |k|\,e_{r,x}$.</li>
    <li><strong>Analisi dimensionale:</strong> entrambi i membri di un'equazione e tutti gli addendi sommati devono condividere le stesse dimensioni fondamentali $[L]^a[M]^b[T]^c\dots$</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Esprimi in notazione scientifica e indica l'ordine di grandezza (ODG) delle seguenti quantità, convertendole prima in unità fondamentali SI:</p><ol><li>$d = 0{,}0072\,\text{km}$</li><li>$m = 6{,}4 \times 10^5\,\text{mg}$</li><li>$t = 150\,\text{ms}$</li></ol>`,
      answer: String.raw`1) $7{,}2 \times 10^0\,\text{m}$, ODG $10^1\,\text{m}$; 2) $6{,}4 \times 10^{-1}\,\text{kg}$, ODG $10^0\,\text{kg}$; 3) $1{,}5 \times 10^{-1}\,\text{s}$, ODG $10^{-1}\,\text{s}$.`,
      solution: String.raw`
<ol>
  <li>$d = 0{,}0072\,\text{km} = 0{,}0072 \times 10^3\,\text{m} = 7{,}2\,\text{m} = 7{,}2 \times 10^0\,\text{m}$. Poiché $7{,}2 \ge 5$, l'ODG è $10^{0+1} = 10^1\,\text{m}$.</li>
  <li>Ricordiamo che $1\,\text{mg} = 10^{-3}\,\text{g} = 10^{-6}\,\text{kg}$. Quindi:
  $$m = 6{,}4 \times 10^5 \times 10^{-6}\,\text{kg} = 6{,}4 \times 10^{-1}\,\text{kg} = 0{,}64\,\text{kg}.$$
  Poiché $6{,}4 \ge 5$, l'ODG è $10^{-1+1} = 10^0\,\text{kg} = 1\,\text{kg}$.</li>
  <li>$t = 150\,\text{ms} = 150 \times 10^{-3}\,\text{s} = 1{,}5 \times 10^{-1}\,\text{s}$. Poiché $1{,}5 < 5$, l'ODG è $10^{-1}\,\text{s}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un serbatoio contiene $2{,}5\,\text{m}^3$ di olio con densità $\rho = 0{,}80\,\text{g/cm}^3$. Determina il volume in litri e la massa dell'olio in kilogrammi.</p>`,
      answer: String.raw`$V = 2500\,\text{L}$; $m = 2000\,\text{kg}$.`,
      solution: String.raw`
<ol>
  <li>Poiché $1\,\text{m}^3 = 1000\,\text{L}$, il volume in litri è:
  $$V = 2{,}5 \times 1000\,\text{L} = 2500\,\text{L}.$$</li>
  <li>Convertiamo la densità in unità SI: $\rho = 0{,}80\,\text{g/cm}^3 = 0{,}80 \times 10^3\,\text{kg/m}^3 = 800\,\text{kg/m}^3$.</li>
  <li>Calcoliamo la massa dalla definizione $\rho = m/V$:
  $$m = \rho V = 800\,\frac{\text{kg}}{\text{m}^3} \times 2{,}5\,\text{m}^3 = 2000\,\text{kg}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Quattro studenti misurano il tempo di caduta di una sfera ottenendo: $1{,}22\,\text{s}$, $1{,}28\,\text{s}$, $1{,}24\,\text{s}$, $1{,}26\,\text{s}$. Determina il valore medio $\bar{t}$, la semidispersione massima $\Delta t$, l'errore relativo e l'errore percentuale.</p>`,
      answer: String.raw`$t = (1{,}25 \pm 0{,}03)\,\text{s}$; $e_r = 0{,}024$; $e_{\%} = 2{,}4\%$.`,
      solution: String.raw`
<ol>
  <li><strong>Valore medio:</strong>
  $$\bar{t} = \frac{1{,}22 + 1{,}28 + 1{,}24 + 1{,}26}{4} = \frac{5{,}00}{4} = 1{,}25\,\text{s}.$$</li>
  <li><strong>Semidispersione massima:</strong> $t_{\max} = 1{,}28\,\text{s}$, $t_{\min} = 1{,}22\,\text{s}$, quindi:
  $$\Delta t = \frac{1{,}28 - 1{,}22}{2} = \frac{0{,}06}{2} = 0{,}03\,\text{s}.$$</li>
  <li><strong>Errore relativo e percentuale:</strong>
  $$e_r = \frac{0{,}03}{1{,}25} = 0{,}024 \implies e_{\%} = 2{,}4\%.$$</li>
  <li>La misura si riporta come $t = (1{,}25 \pm 0{,}03)\,\text{s}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Il lato di un cubo viene misurato con un errore percentuale del $2\%$. Qual è l'errore percentuale sul volume $V = L^3$ e sull'area della superficie totale $S = 6L^2$?</p>`,
      answer: String.raw`$e_{\%,V} = 6\%$; $e_{\%,S} = 4\%$.`,
      solution: String.raw`
<p>Applichiamo la regola di propagazione per le potenze: se $z = k\,x^n$ (con $k$ costante esatta), allora $e_{r,z} = |n|\,e_{r,x}$.</p>
<ol>
  <li>Per il volume $V = L^3$ ($n = 3$):
  $$e_{\%,V} = 3 \cdot e_{\%,L} = 3 \cdot 2\% = 6\%.$$</li>
  <li>Per la superficie totale $S = 6L^2$ ($n = 2$, il fattore esatto $6$ non introduce incertezza):
  $$e_{\%,S} = 2 \cdot e_{\%,L} = 2 \cdot 2\% = 4\%.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nell'equazione fisica $s = A t^2 + B \sqrt{t}$, dove $s$ è una lunghezza (in $\text{m}$) e $t$ è un tempo (in $\text{s}$), quali sono le unità di misura nel SI del rapporto $A / B$?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{m}\cdot\text{s}^{-3/2}$` },
        { label: "B", text: String.raw`$\text{s}^{-3/2}$` },
        { label: "C", text: String.raw`$\text{s}^{3/2}$` },
        { label: "D", text: String.raw`$\text{m}^{-1}\cdot\text{s}^{-2}$` },
        { label: "E", text: String.raw`Adimensionale` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Per il principio di omogeneità dimensionale, entrambi gli addendi $At^2$ e $B\sqrt{t}$ devono avere le stesse dimensioni di $s$, cioè $[L]$:</p>
<ul>
  <li>$[A t^2] = [L] \implies [A] = [L][T]^{-2}$ (in unità SI: $\text{m}\cdot\text{s}^{-2}$).</li>
  <li>$[B t^{1/2}] = [L] \implies [B] = [L][T]^{-1/2}$ (in unità SI: $\text{m}\cdot\text{s}^{-1/2}$).</li>
</ul>
<p>Calcoliamo ora le dimensioni del rapporto $A/B$:</p>
$$\left[\frac{A}{B}\right] = \frac{[L][T]^{-2}}{[L][T]^{-1/2}} = [T]^{-2 - (-1/2)} = [T]^{-3/2}.$$
<p>Nel SI corrisponde a $\text{s}^{-3/2}$, cioè l'opzione <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> dimentica di semplificare il metro $\text{m}$ tra numeratore e denominatore.</li>
    <li><strong>C:</strong> inverte il rapporto calcolando $[B/A] = [T]^{+3/2}$.</li>
    <li><strong>D:</strong> confonde la potenza di $\text{m}$ e usa solo $[A]$ ribaltata.</li>
    <li><strong>E:</strong> sarebbe vero solo se $A$ e $B$ moltiplicassero la stessa potenza di $t$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un'automobile viaggia alla velocità costante di $90\,\text{km/h}$ lungo un rettilineo. A quanto corrisponde tale velocità in $\text{m/s}$, e quanti millimetri percorre l'auto in $2\,\text{ms}$?</p>`,
      options: [
        { label: "A", text: String.raw`$25\,\text{m/s}$ e $50\,\text{mm}$` },
        { label: "B", text: String.raw`$25\,\text{m/s}$ e $5\,\text{mm}$` },
        { label: "C", text: String.raw`$324\,\text{m/s}$ e $648\,\text{mm}$` },
        { label: "D", text: String.raw`$25\,\text{m/s}$ e $0{,}05\,\text{mm}$` },
        { label: "E", text: String.raw`$15\,\text{m/s}$ e $30\,\text{mm}$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Convertiamo prima la velocità nel SI dividendo per $3{,}6$:</p>
$$v = \frac{90}{3{,}6}\,\text{m/s} = 25\,\text{m/s}.$$
<p>Convertiamo il tempo: $t = 2\,\text{ms} = 2 \times 10^{-3}\,\text{s}$. Lo spazio percorso è:</p>
$$s = v \cdot t = 25\,\frac{\text{m}}{\text{s}} \times 2 \times 10^{-3}\,\text{s} = 50 \times 10^{-3}\,\text{m} = 50\,\text{mm}.$$
<p>Infatti $10^{-3}\,\text{m} = 1\,\text{mm}$, quindi si legge direttamente $50\,\text{mm}$. Risposta corretta: <strong>A</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B e D:</strong> errori di un fattore $10$ o $1000$ nel convertire $50 \times 10^{-3}\,\text{m}$ in millimetri ($0{,}05\,\text{m}$ confuso con $0{,}05\,\text{mm}$).</li>
    <li><strong>C:</strong> moltiplica per $3{,}6$ invece di dividere ($90 \times 3{,}6 = 324$).</li>
    <li><strong>E:</strong> divide erroneamente per $6$ anziché per $3{,}6$.</li>
  </ul>
</div>
`
    }
  ]
};
