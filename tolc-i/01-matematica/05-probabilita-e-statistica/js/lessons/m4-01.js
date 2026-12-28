window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-01"] = {
  id: "m4-01",
  sections: {
    intro: String.raw`
<p>Questa lezione di sintesi chiude la macroarea unificando in un solo quadro tutti gli strumenti costruiti nei tre moduli precedenti: il <strong>calcolo combinatorio</strong> (Modulo 1) diventa il motore per contare casi favorevoli e possibili; le <strong>frequenze relative</strong> (Modulo 2) forniscono la base della definizione frequentista di probabilità; e la <strong>media/varianza</strong> (Modulo 3) descrivono i risultati di un esperimento aleatorio ripetuto.</p>
<p>Nel TOLC-I i quesiti di <strong>probabilità classica e combinatoria</strong> rappresentano la sintesi per eccellenza dell'intera macroarea: estrazioni di palline con o senza reimmissione, lanci di dadi e monete, selezione casuale di commissioni, problemi con la clausola «almeno uno» e lettura di probabilità da tabelle di contingenza o grafici.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Applicare la <strong>definizione classica di Laplace</strong> $P(E) = \dfrac{|E|}{|\Omega|}$ verificando sempre l'ipotesi di <strong>equiprobabilità</strong> degli esiti elementari.</li>
  <li>Collegare la <strong>frequenza relativa</strong> $f_n(E)$ alla probabilità tramite la definizione frequentista e la legge empirica del caso.</li>
  <li>Calcolare probabilità di <strong>evento complementare</strong>, <strong>unione</strong> (eventi compatibili e incompatibili) e <strong>intersezione</strong> (eventi indipendenti e dipendenti).</li>
  <li>Risolvere problemi di <strong>estrazioni con e senza reimmissione</strong> sia con il calcolo combinatorio sia con i diagrammi ad albero.</li>
  <li>Applicare con coerenza la formula di Laplace scegliendo lo stesso modello di conteggio (combinazioni <em>o</em> disposizioni) a numeratore e a denominatore.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede tutte le lezioni precedenti: Modulo 1 (<a href="#lesson/m1-01">1.1</a>, <a href="#lesson/m1-02">1.2</a>, <a href="#lesson/m1-03">1.3</a>), <a href="#lesson/m2-01">2.1</a> e Modulo 3 (<a href="#lesson/m3-01">3.1</a>, <a href="#lesson/m3-02">3.2</a>, <a href="#lesson/m3-03">3.3</a>).</p>
`,
    theory: String.raw`
<h3>1. Spazio campionario, eventi e probabilità classica (Laplace)</h3>
<p>In un esperimento aleatorio (come lanciare un dado o pescare una carta), l'insieme di tutti i possibili esiti elementari forma lo <strong>spazio campionario</strong> $\Omega$. Un <strong>evento</strong> $E \subseteq \Omega$ è un sottoinsieme dello spazio campionario (es. «esce un numero pari» $\Rightarrow E = \{2, 4, 6\}$). Quando tutti i casi elementari di $\Omega$ sono <strong>ugualmente possibili (equiprobabili)</strong>, vale la celebre definizione classica di Laplace:</p>
$$P(E) = \frac{\text{numero di casi favorevoli}}{\text{numero di casi possibili}} = \frac{|E|}{|\Omega|}.$$
<p>È qui che il Modulo 1 sprigiona tutta la sua potenza: spesso $|\Omega|$ e $|E|$ sono troppo grandi per essere elencati e si contano con disposizioni, permutazioni o combinazioni. La regola d'oro di coerenza è: <strong>usa esattamente lo stesso modello di conteggio sopra e sotto!</strong> Se conti i sottoinsiemi non ordinati (combinazioni) a denominatore, devi contare sottoinsiemi non ordinati anche a numeratore.</p>

<h3>2. Ponte con la statistica: definizione frequentista</h3>
<p>Cosa fare quando non possiamo garantire la simmetria (es. una moneta truccata, o la probabilità che un componente elettronico si guasti)? Ripetiamo l'esperimento $N$ volte nelle stesse condizioni e misuriamo la <strong>frequenza relativa</strong> $f_N(E) = \dfrac{n_N(E)}{N}$. Per la <strong>legge empirica del caso</strong> (rigorosamente formalizzata dalla <em>legge dei grandi numeri</em>), al crescere di $N$ la frequenza relativa tende a stabilizzarsi attorno a un valore costante, che identifica la probabilità $P(E)$. Questo collega direttamente la statistica descrittiva (Modulo 2) alla teoria della probabilità!</p>

<h3>3. Eventi composti: complementare, unione e intersezione</h3>
<p>Tre regole governano la maggior parte dei quesiti d'esame:</p>
<ul>
  <li><strong>Evento complementare ($\overline{E} = \Omega \setminus E$, «NON si verifica $E$»):</strong> $P(\overline{E}) = 1 - P(E)$. Come nel calcolo combinatorio, quando un testo chiede «<strong>almeno uno</strong>», calcola quasi sempre $1 - P(\text{nessuno})$!</li>
  <li><strong>Unione ($A \cup B$, «$A$ OPPURE $B$»):</strong> si somma usando il principio di inclusione-esclusione: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Se $A$ e $B$ sono <strong>incompatibili</strong> ($A \cap B = \varnothing$), la formula si semplifica in $P(A) + P(B)$.</li>
  <li><strong>Intersezione ($A \cap B$, «$A$ E $B$»):</strong> vale la regola del prodotto condizionato $P(A \cap B) = P(A) \cdot P(B \mid A)$. Se $A$ e $B$ sono <strong>indipendenti</strong> (l'esito di $A$ non altera la probabilità di $B$, es. due lanci distinti di un dado o estrazioni <em>con reimmissione</em>), allora $P(B \mid A) = P(B)$ e si ha $P(A \cap B) = P(A) \cdot P(B)$.</li>
</ul>

<h3>4. Estrazioni con reimmissione vs senza reimmissione</h3>
<p>Immaginiamo un'urna con $R$ palline rosse e $B$ blu (totale $T = R + B$). Estraiamo due palline in sequenza:</p>
<ul>
  <li><strong>Con reimmissione:</strong> dopo la prima estrazione rimettiamo la pallina nell'urna. La composizione resta identica, gli eventi sono <strong>indipendenti</strong> e la probabilità di due rosse è $\dfrac{R}{T} \cdot \dfrac{R}{T} = \left(\dfrac{R}{T}\right)^2$.</li>
  <li><strong>Senza reimmissione (o estrazione simultanea):</strong> la seconda estrazione pesca da un'urna con <em>una pallina in meno</em> ($T - 1$). Gli eventi sono <strong>dipendenti</strong>: la probabilità di due rosse è $\dfrac{R}{T} \cdot \dfrac{R-1}{T-1}$, che coincide esattamente con la formula combinatoria $\dfrac{\binom{R}{2}}{\binom{T}{2}}$!</li>
</ul>

<h3>5. Valore atteso e collegamento con media e varianza</h3>
<p>Se associamo un punteggio numerico $x_i$ a ciascun esito di probabilità $p_i = P(X = x_i)$, la <strong>media teorica (valore atteso)</strong> $E[X] = \sum x_i p_i$ e la <strong>varianza teorica</strong> $\operatorname{Var}(X) = \sum x_i^2 p_i - (E[X])^2$ hanno esattamente la <em>stessa identica struttura matematica</em> delle formule statistiche basate sulle frequenze relative $f_i$ (Lezioni 3.1 e 3.3), con $p_i$ al posto di $f_i$!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Spazio campionario, evento e assiomi della probabilità</div>
  <ul>
    <li><strong>Spazio campionario ($\Omega$):</strong> insieme di tutti gli esiti elementari possibili di un esperimento aleatorio.</li>
    <li><strong>Evento ($E \subseteq \Omega$):</strong> sottoinsieme dello spazio campionario. $E = \varnothing$ è l'<em>evento impossibile</em> ($P(\varnothing) = 0$); $E = \Omega$ è l'<em>evento certo</em> ($P(\Omega) = 1$).</li>
    <li><strong>Assiomi di Kolmogorov:</strong> (1) $0 \le P(E) \le 1$; (2) $P(\Omega) = 1$; (3) se $A \cap B = \varnothing$, allora $P(A \cup B) = P(A) + P(B)$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Eventi incompatibili vs eventi indipendenti</div>
  <ul>
    <li><strong>Incompatibili (mutuamente esclusivi):</strong> non possono verificarsi contemporaneamente, ossia $A \cap B = \varnothing$ (dunque $P(A \cap B) = 0$).</li>
    <li><strong>Indipendenti:</strong> il verificarsi dell'uno non modifica la probabilità dell'altro, ossia $P(A \cap B) = P(A) \cdot P(B)$.</li>
  </ul>
  <p><em>Avvertenza fondamentale:</em> due eventi con probabilità strettamente positiva ($P(A) \gt 0$, $P(B) \gt 0$) <strong>non possono mai</strong> essere contemporaneamente incompatibili e indipendenti!</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Probabilità condizionata</div>
  <p>Dati due eventi $A, B$ con $P(A) \gt 0$, la <strong>probabilità di $B$ dato $A$</strong> (sapendo che $A$ si è verificato) è:</p>
  $$P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Definizione classica (Laplace) e complementare</div>
  $$P(E) = \frac{|E|}{|\Omega|} \quad (\text{esiti equiprobabili}), \qquad P(\overline{E}) = 1 - P(E), \qquad P(\text{almeno uno}) = 1 - P(\text{nessuno}).$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Teoremi della somma (unione) e del prodotto (intersezione)</div>
  <ul>
    <li><strong>Unione generale:</strong> $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ (se incompatibili: $P(A) + P(B)$).</li>
    <li><strong>Intersezione generale:</strong> $P(A \cap B) = P(A) \cdot P(B \mid A)$ (se indipendenti: $P(A) \cdot P(B)$).</li>
    <li><strong>Prove ripetute indipendenti (schema binomiale):</strong> in $n$ prove indipendenti con probabilità di successo $p$ e insucesso $q = 1 - p$, la probabilità di ottenere <strong>esattamente $k$ successi</strong> è:
    $$P(X = k) = \binom{n}{k} p^k (1 - p)^{n-k} \qquad (k = 0, 1, \dots, n).$$</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Estrazioni di $k$ palline da un'urna ($R$ rosse, $T - R$ non rosse)</div>
  <ul>
    <li><strong>Senza reimmissione (ipergeometrica):</strong> probabilità di ottenere esattamente $r$ rosse in $k$ estrazioni:
    $$P(X = r) = \frac{\binom{R}{r} \binom{T - R}{k - r}}{\binom{T}{k}}.$$</li>
    <li><strong>Con reimmissione (binomiale):</strong> $P(X = r) = \binom{k}{r} \left(\dfrac{R}{T}\right)^r \left(\dfrac{T-R}{T}\right)^{k-r}$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Situazione di conteggio/esame</th>
        <th>Strumento chiave</th>
        <th>Collegamento con i Moduli 1–3</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Estrazione simultanea da un gruppo/urna</td>
        <td>Combinazioni $\binom{n}{k}$</td>
        <td>Modulo 1.3 (combinazioni semplici)</td>
      </tr>
      <tr>
        <td>Sequenza ordinata (es. anagrammi casuali)</td>
        <td>Permutazioni / Disposizioni</td>
        <td>Moduli 1.1 e 1.2</td>
      </tr>
      <tr>
        <td>«Almeno un successo in $n$ prove»</td>
        <td>Complementare $1 - (1-p)^n$</td>
        <td>Complementare combinatorio (1.1, 1.3)</td>
      </tr>
      <tr>
        <td>Tabella / grafico di una popolazione</td>
        <td>Frequenza relativa $n_i / N$</td>
        <td>Moduli 2.1, 2.2, 2.3</td>
      </tr>
      <tr>
        <td>Valore atteso di una variabile casuale</td>
        <td>$E[X] = \sum x_i p_i$</td>
        <td>Media da frequenze relative (3.1)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Coerenza tra modello ordinato e modello non ordinato</div>
  <p>Consideriamo un'urna con $R$ palline rosse e $B$ blu ($T = R + B$) e calcoliamo la probabilità di estrarre $2$ palline rosse <em>senza reimmissione</em> in due modi diversi:</p>
  <ol>
    <li><strong>Con l'albero probabilistico (sequenza ordinata):</strong>
    $$P(R_1 \cap R_2) = P(R_1) \cdot P(R_2 \mid R_1) = \frac{R}{T} \cdot \frac{R - 1}{T - 1} = \frac{R(R-1)}{T(T-1)} = \frac{D_{R,2}}{D_{T,2}}.$$</li>
    <li><strong>Con le combinazioni (coppia non ordinata):</strong>
    $$\frac{\binom{R}{2}}{\binom{T}{2}} = \frac{\frac{R(R-1)}{2}}{\frac{T(T-1)}{2}} = \frac{R(R-1)}{T(T-1)}.$$</li>
  </ol>
  <p>Il fattore $k! = 2!$ presente al denominatore di numeratore e denominatore si <strong>semplifica esattamente</strong>! Ecco perché i due approcci coincidono — a patto di essere coerenti usando combinazioni <em>sia</em> sopra <em>sia</em> sotto (oppure disposizioni <em>sia</em> sopra <em>sia</em> sotto). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché eventi positivi incompatibili non sono mai indipendenti</div>
  <p>Siano $A$ e $B$ due eventi con $P(A) \gt 0$ e $P(B) \gt 0$. Se fossero <em>incompatibili</em> avremmo $A \cap B = \varnothing$, quindi $P(A \cap B) = 0$. Se fossero anche <em>indipendenti</em> dovrebbe valere $P(A \cap B) = P(A) \cdot P(B)$. Ma il prodotto di due numeri strettamente positivi è <strong>strettamente positivo</strong> ($P(A)\cdot P(B) \gt 0 \neq 0$): contraddizione! In termini intuitivi, se $A$ e $B$ sono incompatibili, sapere che $A$ è accaduto azzera istantaneamente la probabilità di $B$ ($P(B\mid A) = 0 \neq P(B)$), quindi c'è la <em>massima dipendenza</em> possibile. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Estrazione simultanea con combinazioni (palline e commissioni)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Da un'urna contenente $5$ palline rosse e $4$ blu (totale $9$) si estraggono contemporaneamente $3$ palline. Qual è la probabilità di ottenere: (a) tutte e $3$ rosse; (b) esattamente $2$ rosse e $1$ blu; (c) <strong>almeno una</strong> pallina rossa?</p>
    <ol class="step-list">
      <li><strong>Casi possibili (stesso denominatore per tutti i punti):</strong>
      $$|\Omega| = \binom{9}{3} = \frac{9 \cdot 8 \cdot 7}{6} = 84.$$</li>
      <li><strong>(a) Tutte rosse:</strong> $\binom{5}{3} = \binom{5}{2} = 10$ casi favorevoli $\implies P = \dfrac{10}{84} = \dfrac{5}{42}$.</li>
      <li><strong>(b) Esattamente $2$ rosse e $1$ blu:</strong> $\binom{5}{2} \cdot \binom{4}{1} = 10 \cdot 4 = 40$ casi favorevoli $\implies P = \dfrac{40}{84} = \dfrac{10}{21}$.</li>
      <li><strong>(c) Almeno una rossa (tecnica del complementare!):</strong> l'evento contrario è «nessuna rossa», cioè tutte e $3$ blu, che ha $\binom{4}{3} = 4$ casi favorevoli.
      $$P(\text{almeno 1 R}) = 1 - \frac{4}{84} = 1 - \frac{1}{21} = \frac{20}{21}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Differenza tra con e senza reimmissione (albero probabilistico)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un'urna contiene $3$ palline rosse e $2$ blu. Si estraggono $2$ palline in successione. Calcola la probabilità che le due palline abbiano <strong>colori diversi</strong>: (a) <em>con</em> reimmissione; (b) <em>senza</em> reimmissione.</p>
    <ol class="step-list">
      <li>L'evento «colori diversi» si scompone in due rami disgiunti dell'albero: $RB$ (prima rossa, seconda blu) oppure $BR$ (prima blu, seconda rossa).</li>
      <li><strong>(a) Con reimmissione (indipendenti):</strong>
      $$P(RB) = \frac{3}{5} \cdot \frac{2}{5} = \frac{6}{25}, \qquad P(BR) = \frac{2}{5} \cdot \frac{3}{5} = \frac{6}{25}.$$
      Somma: $P = \dfrac{6}{25} + \dfrac{6}{25} = \dfrac{12}{25} = 0{,}48$.</li>
      <li><strong>(b) Senza reimmissione (dipendenti):</strong>
      $$P(RB) = \frac{3}{5} \cdot \frac{2}{4} = \frac{6}{20}, \qquad P(BR) = \frac{2}{5} \cdot \frac{3}{4} = \frac{6}{20}.$$
      Somma: $P = \dfrac{6}{20} + \dfrac{6}{20} = \dfrac{12}{20} = \dfrac{3}{5} = 0{,}60$.</li>
      <li><strong>Verifica combinatoria per (b):</strong> $\dfrac{\binom{3}{1}\binom{2}{1}}{\binom{5}{2}} = \dfrac{3 \cdot 2}{10} = \dfrac{6}{10} = \dfrac{3}{5}$. Identico!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Problema integrato TOLC-I (anagramma casuale + valore atteso)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> (a) Scegliendo a caso un anagramma della parola <code>CASA</code>, qual è la probabilità che le due <code>A</code> siano <strong>vicine</strong>? (b) Si lancia una moneta equa $3$ volte: si vincono $10\text{ €}$ se escono almeno $2$ Teste, altrimenti si perdono $6\text{ €}$. Calcola il valore atteso (media) e la varianza della vincita $X$.</p>
    <ol class="step-list">
      <li><strong>Parte (a) — Permutazioni con ripetizione + blocco:</strong>
      Gli anagrammi distinti (equiprobabili!) della parola <code>CASA</code> sono $P_4^{(2)} = \dfrac{4!}{2!} = 12$.
      Per contare quelli con le due <code>A</code> vicine usiamo il metodo del blocco: $\{[AA], C, S\}$ sono $3$ oggetti distinti $\Rightarrow 3! = 6$ permutazioni (con $1$ solo ordine interno perché le due <code>A</code> sono identiche!).
      $$P = \frac{6}{12} = \frac{1}{2}.$$</li>
      <li><strong>Parte (b) — Spazio campionario di $3$ lanci ($2^3 = 8$ esiti):</strong>
      Gli esiti con «almeno $2$ Teste» ($2$ o $3$ Teste) sono $\binom{3}{2} + \binom{3}{3} = 3 + 1 = 4$, quindi $P(X = +10) = \frac{4}{8} = 0{,}5$ e $P(X = -6) = 0{,}5$.</li>
      <li><strong>Valore atteso (media):</strong> $E[X] = 10(0{,}5) + (-6)(0{,}5) = 5 - 3 = +2\text{ €}$.</li>
      <li><strong>Varianza (formula operativa):</strong> $E[X^2] = 100(0{,}5) + 36(0{,}5) = 68$, quindi:
      $$\operatorname{Var}(X) = 68 - 2^2 = 64\text{ €}^2 \implies \sigma = \sqrt{64} = 8\text{ €}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 215" width="720" height="215" role="img" aria-label="Diagramma di Eulero-Venn dello spazio campionario Omega con eventi A, B, unione, intersezione e complementare">
    <!-- Sample space Omega -->
    <rect x="28" y="20" width="410" height="175" rx="10" fill="#1c2128" stroke="#c9d1d9" stroke-width="2"></rect>
    <text x="46" y="46" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3">Ω  (Spazio campionario, P(Ω) = 1)</text>

    <!-- Event A circle -->
    <circle cx="178" cy="116" r="56" fill="rgba(88, 166, 255, 0.2)" stroke="#58a6ff" stroke-width="2.2"></circle>
    <text x="150" y="120" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#58a6ff" text-anchor="middle">A</text>

    <!-- Event B circle -->
    <circle cx="258" cy="116" r="56" fill="rgba(63, 185, 80, 0.2)" stroke="#3fb950" stroke-width="2.2"></circle>
    <text x="286" y="120" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#3fb950" text-anchor="middle">B</text>

    <!-- Intersection label -->
    <text x="218" y="114" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">A ∩ B</text>
    <text x="218" y="130" font-family="system-ui, sans-serif" font-size="9.5" fill="#e6edf3" text-anchor="middle">(sovrapp.)</text>

    <!-- Complement label -->
    <text x="380" y="176" font-family="ui-monospace, monospace" font-size="11.5" fill="#f78166" text-anchor="middle">Ā ∩ B̄</text>

    <!-- Right Formula Summary Card -->
    <rect x="462" y="20" width="234" height="175" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="480" y="48" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3">Regole operative chiave</text>
    <g font-family="ui-monospace, monospace" font-size="11" fill="#c9d1d9">
      <text x="480" y="78" fill="#f78166">P(Ā) = 1 − P(A)</text>
      <text x="480" y="106" fill="#58a6ff">P(A ∪ B) = P(A)+P(B)</text>
      <text x="480" y="122" fill="#e3b341">          − P(A ∩ B)</text>
      <text x="480" y="152" fill="#3fb950">Incomp.: P(A∩B) = 0</text>
      <text x="480" y="174" fill="#d2a8ff">Indip.:  P(A∩B) = P(A)·P(B)</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Rappresentazione di Eulero-Venn delle relazioni tra eventi in $\Omega$: l'area comune $A \cap B$ va sottratta nel calcolo di $P(A \cup B)$ per evitare il doppio conteggio.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 225" width="720" height="225" role="img" aria-label="Confronto ad albero probabilistico tra estrazione con reimmissione e senza reimmissione da un'urna 3R 2B">
    <!-- Left Tree: WITH replacement -->
    <text x="180" y="24" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Con reimmissione (indipendenti)</text>
    <circle cx="52" cy="118" r="10" fill="#1c2128" stroke="#c9d1d9" stroke-width="1.8"></circle>

    <!-- 1st level -->
    <line x1="62" y1="114" x2="146" y2="74" stroke="#f78166" stroke-width="1.8"></line>
    <text x="98" y="84" font-family="ui-monospace, monospace" font-size="10.5" fill="#f78166">3/5</text>
    <line x1="62" y1="122" x2="146" y2="162" stroke="#58a6ff" stroke-width="1.8"></line>
    <text x="98" y="156" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff">2/5</text>

    <!-- 2nd level -->
    <line x1="168" y1="68" x2="256" y2="50" stroke="#f78166" stroke-width="1.6"></line>
    <text x="208" y="53" font-family="ui-monospace, monospace" font-size="10" fill="#f78166">3/5</text>
    <line x1="168" y1="78" x2="256" y2="96" stroke="#58a6ff" stroke-width="1.6"></line>
    <text x="208" y="96" font-family="ui-monospace, monospace" font-size="10" fill="#58a6ff">2/5</text>

    <line x1="168" y1="158" x2="256" y2="140" stroke="#f78166" stroke-width="1.6"></line>
    <text x="208" y="143" font-family="ui-monospace, monospace" font-size="10" fill="#f78166">3/5</text>
    <line x1="168" y1="168" x2="256" y2="186" stroke="#58a6ff" stroke-width="1.6"></line>
    <text x="208" y="186" font-family="ui-monospace, monospace" font-size="10" fill="#58a6ff">2/5</text>

    <g font-family="system-ui, sans-serif" font-size="11" font-weight="700" text-anchor="middle">
      <circle cx="157" cy="73" r="11" fill="#1c2128" stroke="#f78166" stroke-width="1.8"></circle><text x="157" y="77" fill="#f78166">R</text>
      <circle cx="157" cy="163" r="11" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></circle><text x="157" y="167" fill="#58a6ff">B</text>
    </g>
    <g font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">
      <text x="264" y="54">RR: 9/25</text>
      <text x="264" y="100" fill="#e3b341">RB: 6/25</text>
      <text x="264" y="144" fill="#e3b341">BR: 6/25</text>
      <text x="264" y="190">BB: 4/25</text>
    </g>

    <!-- Divider -->
    <line x1="360" y1="24" x2="360" y2="205" stroke="#30363d" stroke-width="1" stroke-dasharray="4,4"></line>

    <!-- Right Tree: WITHOUT replacement -->
    <text x="540" y="24" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">Senza reimmissione (dipendenti)</text>
    <circle cx="412" cy="118" r="10" fill="#1c2128" stroke="#c9d1d9" stroke-width="1.8"></circle>

    <!-- 1st level -->
    <line x1="422" y1="114" x2="506" y2="74" stroke="#f78166" stroke-width="1.8"></line>
    <text x="458" y="84" font-family="ui-monospace, monospace" font-size="10.5" fill="#f78166">3/5</text>
    <line x1="422" y1="122" x2="506" y2="162" stroke="#58a6ff" stroke-width="1.8"></line>
    <text x="458" y="156" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff">2/5</text>

    <!-- 2nd level (denominator becomes 4!) -->
    <line x1="528" y1="68" x2="616" y2="50" stroke="#f78166" stroke-width="1.6"></line>
    <text x="568" y="53" font-family="ui-monospace, monospace" font-size="10" fill="#f78166">2/4</text>
    <line x1="528" y1="78" x2="616" y2="96" stroke="#58a6ff" stroke-width="1.6"></line>
    <text x="568" y="96" font-family="ui-monospace, monospace" font-size="10" fill="#58a6ff">2/4</text>

    <line x1="528" y1="158" x2="616" y2="140" stroke="#f78166" stroke-width="1.6"></line>
    <text x="568" y="143" font-family="ui-monospace, monospace" font-size="10" fill="#f78166">3/4</text>
    <line x1="528" y1="168" x2="616" y2="186" stroke="#58a6ff" stroke-width="1.6"></line>
    <text x="568" y="186" font-family="ui-monospace, monospace" font-size="10" fill="#58a6ff">1/4</text>

    <g font-family="system-ui, sans-serif" font-size="11" font-weight="700" text-anchor="middle">
      <circle cx="517" cy="73" r="11" fill="#1c2128" stroke="#f78166" stroke-width="1.8"></circle><text x="517" y="77" fill="#f78166">R</text>
      <circle cx="517" cy="163" r="11" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></circle><text x="517" y="167" fill="#58a6ff">B</text>
    </g>
    <g font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">
      <text x="624" y="54">RR: 6/20</text>
      <text x="624" y="100" fill="#e3b341">RB: 6/20</text>
      <text x="624" y="144" fill="#e3b341">BR: 6/20</text>
      <text x="624" y="190">BB: 2/20</text>
    </g>

    <text x="360" y="213" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">In entrambi gli alberi: somma delle probabilità delle foglie = 1  (25/25 = 1 e 20/20 = 1).</text>
  </svg>
  <div class="visual-caption">Figura 2 — Albero dell'Esempio 2 (urna $3R, 2B$). Senza reimmissione il denominatore al secondo passo cala a $4$ e cambia anche il numeratore in base al ramo percorso.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Mescolare combinazioni e disposizioni nella stessa frazione di Laplace</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Probabilità di pescare $2$ palline rosse da un'urna con $3R$ e $2B$ (senza reimmissione): $\dfrac{D_{3,2}}{\binom{5}{2}} = \dfrac{3 \cdot 2}{10} = \dfrac{6}{10}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $3 \cdot 2 = D_{3,2}$ conta le coppie rosse in modo <em>ordinato</em>, mentre $\binom{5}{2} = 10$ conta tutte le coppie in modo <em>non ordinato</em>! Si ottiene $\frac{6}{10}$ invece di $\frac{3}{10}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre lo <strong>stesso modello</strong> a numeratore e denominatore: $\dfrac{\binom{3}{2}}{\binom{5}{2}} = \dfrac{3}{10}$, oppure $\dfrac{D_{3,2}}{D_{5,2}} = \dfrac{6}{20} = \dfrac{3}{10}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sommare le probabilità come se «almeno uno» fosse additivo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Lancio una moneta $2$ volte: probabilità di almeno una Testa $= \frac{1}{2} + \frac{1}{2} = 1$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> i due eventi $T_1$ e $T_2$ <strong>non sono incompatibili</strong> (può uscire $TT$!), quindi sommarli conta due volte la coppia $TT$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa inclusione-esclusione ($\frac{1}{2} + \frac{1}{2} - \frac{1}{4} = \frac{3}{4}$) oppure il <strong>complementare</strong>: $1 - P(CC) = 1 - \frac{1}{4} = \frac{3}{4}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare le permutazioni dell'ordine in «esattamente $1$ rossa e $1$ blu»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> con $3R$ e $2B$ senza reimmissione, scrivere $P(\text{una per colore}) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> questo calcolo copre solo la sequenza <em>prima rossa, poi blu</em> ($RB$) e dimentica la sequenza opposta <em>prima blu, poi rossa</em> ($BR$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> somma tutti i rami favorevoli dell'albero ($RB + BR$) oppure moltiplica per il numero di ordini $\binom{2}{1} = 2$: $2 \cdot \frac{3}{10} = \frac{3}{5}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere incompatibilità e indipendenza (o ignorare l'equiprobabilità)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Lanciando due dadi, la somma può essere da $2$ a $12$ ($11$ valori), quindi la probabilità che esca $7$ è $\frac{1}{11}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le $11$ somme possibili <strong>non sono equiprobabili</strong>! Gli esiti equiprobabili sono le $6 \cdot 6 = 36$ coppie ordinate $(d_1, d_2)$. La somma $7$ si ottiene in $6$ modi, la somma $2$ in $1$ solo modo!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> individua sempre lo spazio campionario <em>equiprobabile</em> prima di applicare Laplace: $P(\text{somma} = 7) = \dfrac{6}{36} = \dfrac{1}{6}$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Laplace:</strong> $P(E) = \dfrac{|E|}{|\Omega|}$ vale <em>solo</em> per esiti equiprobabili e con lo <strong>stesso modello combinatorio</strong> sopra e sotto.</li>
    <li><strong>Approccio frequentista:</strong> al crescere delle prove $N$, la frequenza relativa $f_N(E)$ si avvicina a $P(E)$.</li>
    <li><strong>Complementare:</strong> $P(\overline{E}) = 1 - P(E)$ (fondamentale per «almeno uno»).</li>
    <li><strong>Unione e intersezione:</strong> $P(A \cup B) = P(A) + P(B) - P(A \cap B)$; $P(A \cap B) = P(A)\cdot P(B \mid A)$ (prodotto semplice se indipendenti).</li>
    <li><strong>Con vs senza reimmissione:</strong> con reimmissione $\to$ eventi indipendenti (schema binomiale); senza reimmissione $\to$ eventi dipendenti (schema ipergeometrico $\frac{\binom{R}{r}\binom{T-R}{k-r}}{\binom{T}{k}}$).</li>
    <li><strong>Sintesi con la statistica:</strong> $E[X] = \sum x_i p_i$ e $\operatorname{Var}(X) = \sum x_i^2 p_i - (E[X])^2$ estendono direttamente media e varianza dalle frequenze relative alle probabilità.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Si lanciano due dadi equilibrati a $6$ facce. Qual è la probabilità che la <strong>somma</strong> delle due facce sia: (a) uguale a $8$; (b) un numero maggiore o uguale a $10$?</p>`,
      answer: String.raw`(a) $\frac{5}{36}$; (b) $\frac{6}{36} = \frac{1}{6}$.`,
      solution: String.raw`
<p>Lo spazio campionario equiprobabile è formato da $|\Omega| = 6 \cdot 6 = 36$ coppie ordinate $(d_1, d_2)$:</p>
<ol>
  <li><strong>Somma $= 8$:</strong> coppie favorevoli $(2,6), (3,5), (4,4), (5,3), (6,2)$ $\implies 5$ casi. $P = \dfrac{5}{36}$.</li>
  <li><strong>Somma $\ge 10$:</strong> somma $10$: $(4,6),(5,5),(6,4)$ ($3$ casi); somma $11$: $(5,6),(6,5)$ ($2$ casi); somma $12$: $(6,6)$ ($1$ caso). Totale $3+2+1 = 6$ casi. $P = \dfrac{6}{36} = \dfrac{1}{6}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Da un mazzo di $52$ carte da poker si estrae una carta a caso. Calcola la probabilità che sia una <strong>carta di cuori</strong> <em>oppure</em> un <strong>asso</strong>.</p>`,
      answer: String.raw`$\frac{16}{52} = \frac{4}{13}$.`,
      solution: String.raw`
<p>Siano $C = \text{cuori}$ ($13$ carte) e $A = \text{asso}$ ($4$ carte). I due eventi <strong>non sono incompatibili</strong> perché esiste l'Asso di Cuori ($|C \cap A| = 1$):</p>
$$P(C \cup A) = P(C) + P(A) - P(C \cap A) = \frac{13}{52} + \frac{4}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una classe è composta da $6$ ragazzi e $4$ ragazze. Si estraggono a caso $3$ studenti per formare una delegazione. Qual è la probabilità che la delegazione contenga <strong>almeno una ragazza</strong>? E qual è la probabilità che contenga <strong>esattamente $2$ ragazzi e $1$ ragazza</strong>?</p>`,
      answer: String.raw`$P(\text{almeno 1 ragazza}) = \frac{5}{6}$; $P(2M, 1F) = \frac{1}{2}$.`,
      solution: String.raw`
<p>Casi possibili (combinazioni semplici): $|\Omega| = \binom{10}{3} = \dfrac{10 \cdot 9 \cdot 8}{6} = 120$.</p>
<ol>
  <li><strong>Almeno una ragazza (complementare = tutti ragazzi):</strong>
  $$P(\text{tutti ragazzi}) = \frac{\binom{6}{3}}{\binom{10}{3}} = \frac{20}{120} = \frac{1}{6} \implies P(\text{almeno 1 ragazza}) = 1 - \frac{1}{6} = \frac{5}{6}.$$</li>
  <li><strong>Esattamente $2$ ragazzi e $1$ ragazza:</strong>
  $$P(2M, 1F) = \frac{\binom{6}{2}\binom{4}{1}}{\binom{10}{3}} = \frac{15 \cdot 4}{120} = \frac{60}{120} = \frac{1}{2}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un dado equo a $6$ facce viene lanciato $4$ volte. Calcola la probabilità che il numero $6$ esca: (a) <strong>almeno una volta</strong>; (b) <strong>esattamente $2$ volte</strong>.</p>`,
      answer: String.raw`(a) $1 - \left(\frac{5}{6}\right)^4 = \frac{671}{1296} \approx 51{,}8\%$; (b) $\binom{4}{2}\left(\frac{1}{6}\right)^2\left(\frac{5}{6}\right)^2 = \frac{150}{1296} = \frac{25}{216} \approx 11{,}6\%$.`,
      solution: String.raw`
<p>I $4$ lanci sono prove indipendenti con $p = \frac{1}{6}$ (esce $6$) e $q = \frac{5}{6}$ (non esce $6$). Si nota $6^4 = 1296$ e $5^4 = 625$.</p>
<ol>
  <li><strong>Almeno un $6$ (complementare = zero volte $6$):</strong>
  $$P(\text{almeno uno}) = 1 - \left(\frac{5}{6}\right)^4 = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0{,}5177.$$</li>
  <li><strong>Esattamente due volte $6$ (formula binomiale):</strong>
  $$P(X = 2) = \binom{4}{2}\left(\frac{1}{6}\right)^2\left(\frac{5}{6}\right)^2 = 6 \cdot \frac{1}{36} \cdot \frac{25}{36} = \frac{150}{1296} = \frac{25}{216} \approx 0{,}1157.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una scatola contiene $8$ batterie cariche e $2$ scariche. Un tecnico ne estrae casualmente $2$ contemporaneamente (senza reimmissione). Qual è la probabilità che <strong>almeno una</strong> delle due batterie estratte sia scarica?</p>`,
      options: [
        { label: "A", text: "$\dfrac{1}{45}$" },
        { label: "B", text: "$\dfrac{16}{45}$" },
        { label: "C", text: "$\dfrac{17}{45}$" },
        { label: "D", text: "$\dfrac{18}{45}$" },
        { label: "E", text: "$\dfrac{28}{45}$" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Conviene calcolare il complementare («entrambe le batterie sono cariche»):</p>
<ol>
  <li>Casi possibili: $\binom{10}{2} = \dfrac{10 \cdot 9}{2} = 45$.</li>
  <li>Casi con entrambe cariche: $\binom{8}{2} = \dfrac{8 \cdot 7}{2} = 28$.</li>
  <li>Probabilità richiesta:
  $$P(\text{almeno una scarica}) = 1 - \frac{28}{45} = \frac{17}{45}.$$</li>
</ol>
<p><em>Verifica diretta:</em> $(1\text{ scarica e }1\text{ carica}) + (2\text{ scariche}) = \dfrac{\binom{2}{1}\binom{8}{1} + \binom{2}{2}}{45} = \dfrac{16 + 1}{45} = \dfrac{17}{45}$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>E ($\frac{28}{45}$):</strong> risponde con la probabilità dell'evento <em>complementare</em> (entrambe cariche)!</li>
    <li><strong>B ($\frac{16}{45}$):</strong> calcola «esattamente una scarica» dimenticando il caso «entrambe scariche» ($\frac{1}{45}$).</li>
    <li><strong>A ($\frac{1}{45}$):</strong> calcola solo la probabilità che siano entrambe scariche.</li>
    <li><strong>D ($\frac{18}{45} = \frac{2}{5}$):</strong> errore di chi somma $\frac{2}{10} + \frac{2}{10}$ come se fossero incompatibili con reimmissione!</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Da un'indagine su $100$ studenti risultano i seguenti dati: $60$ studiano inglese ($I$), $45$ studiano spagnolo ($S$) e $20$ studiano <strong>sia</strong> inglese sia spagnolo. Scegliendo uno studente a caso, qual è la probabilità che studi inglese <strong>sapendo che</strong> studia spagnolo ($P(I \mid S)$)?</p>`,
      options: [
        { label: "A", text: "$\dfrac{1}{5}$" },
        { label: "B", text: "$\dfrac{1}{3}$" },
        { label: "C", text: "$\dfrac{4}{9}$" },
        { label: "D", text: "$\dfrac{3}{5}$" },
        { label: "E", text: "$\dfrac{17}{20}$" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>La frase «<em>sapendo che studia spagnolo</em>» restringe lo spazio campionario ai soli $45$ studenti che studiano spagnolo! Tra questi $45$, quelli che studiano anche inglese sono i $20$ dell'intersezione $I \cap S$:</p>
$$P(I \mid S) = \frac{P(I \cap S)}{P(S)} = \frac{20/100}{45/100} = \frac{20}{45} = \frac{4}{9}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\frac{1}{5} = \frac{20}{100}$):</strong> calcola $P(I \cap S)$, non condizionando su $S$.</li>
    <li><strong>B ($\frac{1}{3} = \frac{20}{60}$):</strong> inverte il condizionamento calcolando $P(S \mid I)$ (denominatore $60$ anziché $45$)!</li>
    <li><strong>D ($\frac{3}{5} = \frac{60}{100}$):</strong> ignora il condizionamento e risponde con $P(I)$.</li>
    <li><strong>E ($\frac{17}{20} = \frac{85}{100}$):</strong> calcola l'<em>unione</em> $P(I \cup S) = \frac{60+45-20}{100}$.</li>
  </ul>
</div>
`
    }
  ]
};
