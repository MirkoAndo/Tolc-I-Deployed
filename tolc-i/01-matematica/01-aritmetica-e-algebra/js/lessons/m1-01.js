window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-01"] = {
  id: "m1-01",
  sections: {
    intro: String.raw`
<p>Ogni problema di matematica del TOLC-I — dalle disequazioni fratte allo studio di funzione, fino alla probabilità — si appoggia su una domanda preliminare spesso sottovalutata: <strong>in quale insieme numerico stiamo lavorando?</strong> Dire che l'equazione $x^2 = 2$ «non ha soluzioni» è falso in $\mathbb{R}$ ma vero in $\mathbb{Q}$; allo stesso modo, chiedersi «quanti numeri stanno tra $1$ e $2$?» produce risposte radicalmente diverse in $\mathbb{N}$ (nessuno), in $\mathbb{Z}$ (nessuno) o in $\mathbb{Q}$ e $\mathbb{R}$ (infiniti).</p>
<p>Nel TOLC-I gli insiemi numerici compaiono sia direttamente (quesiti di classificazione, confronto, affermazioni vere/false su razionali e irrazionali, intervalli e condizioni di appartenenza) sia indirettamente, perché ogni condizione di esistenza e ogni soluzione va espressa con precisione nella notazione degli intervalli reali.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere con sicurezza i numeri naturali ($\mathbb{N}$), interi ($\mathbb{Z}$), razionali ($\mathbb{Q}$), irrazionali ($\mathbb{R}\setminus\mathbb{Q}$) e reali ($\mathbb{R}$).</li>
  <li>Comprendere la catena di inclusioni $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$ e le motivazioni algebriche di ciascun ampliamento.</li>
  <li>Riconoscere la rappresentazione decimale corrispondente a ciascun insieme numerico.</li>
  <li>Padroneggiare le proprietà di ordinamento, discretezza, densità e completezza sulla retta reale.</li>
  <li>Leggere e scrivere correttamente intervalli limitati, illimitati, aperti, chiusi e operazioni di unione e intersezione tra intervalli.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa è la lezione d'apertura della macroarea: non richiede prerequisiti interni. È sufficiente familiarità intuitiva con il conteggio, il segno meno e le frazioni di uso quotidiano.</p>
`,
    theory: String.raw`
<h3>Perché servono più insiemi numerici?</h3>
<p>La storia degli insiemi numerici è guidata dall'esigenza di rendere <strong>sempre possibili</strong> determinate operazioni. Ogni volta che un'operazione esce dall'insieme disponibile, si costruisce un insieme più ampio che contiene il precedente e risolve il limite incontrato.</p>

<h3>1. Dai numeri naturali ($\mathbb{N}$) ai numeri interi ($\mathbb{Z}$)</h3>
<p>I <strong>numeri naturali</strong> nascono per contare oggetti discreti: $0, 1, 2, 3, \dots$ (in alcuni testi universitari lo $0$ è escluso e si usa $\mathbb{N}_0$ per includerlo; nel percorso TOLC-I conviene ricordare sempre di verificare se lo $0$ è compreso dal testo del quesito, e indicare con $\mathbb{N}^+$ o $\mathbb{N}\setminus\{0\}$ i naturali strettamente positivi).</p>
<p>In $\mathbb{N}$ l'addizione e la moltiplicazione sono sempre operazioni <em>interne</em> (somma e prodotto di due naturali sono naturali). La <strong>sottrazione</strong> invece non è interna: ad esempio $3 - 7$ non ha risultato in $\mathbb{N}$. Per dare senso a tutte le sottrazioni e a equazioni del tipo $x + a = b$ si introducono i numeri negativi, ottenendo l'insieme degli <strong>interi relativi</strong> $\mathbb{Z}$.</p>

<h3>2. Dai numeri interi ($\mathbb{Z}$) ai numeri razionali ($\mathbb{Q}$)</h3>
<p>In $\mathbb{Z}$ sono interne addizione, sottrazione e moltiplicazione, ma non la <strong>divisione</strong>: ad esempio $3 : 4$ non è un numero intero. Per risolvere ogni equazione del tipo $qx = p$ (con $p, q \in \mathbb{Z}$ e $q \neq 0$) si costruisce l'insieme dei <strong>numeri razionali</strong> $\mathbb{Q}$, costituito da tutte le frazioni $\frac{p}{q}$.</p>
<p>Una proprietà cruciale che distingue $\mathbb{Q}$ da $\mathbb{Z}$ è la <strong>densità</strong>: in $\mathbb{Z}$ ogni numero ha un precedente e un successivo immediato (struttura <em>discreta</em>); in $\mathbb{Q}$ invece, dati due razionali distinti $a \lt b$, esiste sempre almeno un altro razionale compreso tra essi, ad esempio la loro media aritmetica $\frac{a+b}{2}$. Ripetendo l'operazione si ottengono infiniti numeri razionali in qualsiasi intervallo, per quanto piccolo.</p>

<h3>3. I buchi di $\mathbb{Q}$: numeri irrazionali e numeri reali ($\mathbb{R}$)</h3>
<p>Nonostante $\mathbb{Q}$ sia denso, non «riempie» tutti i punti della retta geometrica. Già i pitagorici scoprirono che la diagonale del quadrato di lato $1$ ha lunghezza $\sqrt{2}$, un numero che <strong>non può essere scritto come frazione</strong> tra interi. Lo stesso accade per $\sqrt{3}$, $\sqrt{5}$, $\pi$ (rapporto tra circonferenza e diametro) ed $e$ (numero di Nepero).</p>
<p>Questi numeri formano l'insieme dei <strong>numeri irrazionali</strong> ($\mathbb{I} = \mathbb{R}\setminus\mathbb{Q}$). La loro scrittura decimale è <strong>illimitata e non periodica</strong>. Unendo razionali e irrazionali si ottiene l'insieme dei <strong>numeri reali</strong> $\mathbb{R}$, che possiede la proprietà di <strong>completezza</strong>: esiste una corrispondenza biunivoca tra $\mathbb{R}$ e tutti i punti di una retta orientata (la <em>retta reale</em>). Non resta alcun buco.</p>

<h3>4. Ordinamento e notazione degli intervalli</h3>
<p>L'insieme $\mathbb{R}$ è <strong>totalmente ordinato</strong>: presi due numeri reali $a$ e $b$, vale esattamente una tra le tre relazioni $a \lt b$, $a = b$, $a \gt b$ (legge di tricotomia). Per descrivere insiemi connessi di numeri reali — essenziali nelle disequazioni e nei domini di funzione — si utilizzano gli <strong>intervalli</strong>, distinguendo con cura se gli estremi sono inclusi (parentesi quadra $[\,]$ o pallino pieno) o esclusi (parentesi tonda $(\,)$ o pallino vuoto). I simboli $-\infty$ e $+\infty$ non sono numeri reali, quindi portano <strong>sempre</strong> la parentesi tonda.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Insiemi numerici principali</div>
  <ul>
    <li><strong>Naturali:</strong> $\mathbb{N} = \{0, 1, 2, 3, 4, \dots\}$ (interi non negativi). Si indica $\mathbb{N}^* = \mathbb{N}\setminus\{0\} = \{1, 2, 3, \dots\}$.</li>
    <li><strong>Interi relativi:</strong> $\mathbb{Z} = \{\dots, -3, -2, -1, 0, 1, 2, 3, \dots\}$.</li>
    <li><strong>Razionali:</strong> $\mathbb{Q} = \left\{ \dfrac{p}{q} \;\middle|\; p \in \mathbb{Z},\; q \in \mathbb{Z}\setminus\{0\} \right\}$. Due frazioni $\frac{p}{q}$ e $\frac{r}{s}$ rappresentano lo stesso numero razionale se e solo se $ps = qr$.</li>
    <li><strong>Irrazionali:</strong> $\mathbb{R}\setminus\mathbb{Q}$, cioè tutti i numeri reali non esprimibili come rapporto tra interi (decimali illimitati non periodici).</li>
    <li><strong>Reali:</strong> $\mathbb{R} = \mathbb{Q} \cup (\mathbb{R}\setminus\mathbb{Q})$, insieme completo dei numeri rappresentabili sulla retta reale.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Proprietà di discretezza, densità e completezza</div>
  <ul>
    <li>Un insieme ordinato è <strong>discreto</strong> se ogni elemento (eventualmente tranne il minimo/massimo) possiede un precedente e un successivo immediato. ($\mathbb{N}$ e $\mathbb{Z}$ sono discreti.)</li>
    <li>Un insieme ordinato $A$ è <strong>denso</strong> in sé se per ogni $a, b \in A$ con $a \lt b$ esiste almeno un $c \in A$ tale che $a \lt c \lt b$. ($\mathbb{Q}$ e $\mathbb{R}$ sono densi.)</li>
    <li>$\mathbb{R}$ è <strong>completo</strong> (o continuo): è in corrispondenza biunivoca con tutti i punti di una retta orientata.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Intervalli reali</div>
  <p>Siano $a, b \in \mathbb{R}$ con $a \lt b$. Si definiscono:</p>
  <ul>
    <li><strong>Chiuso:</strong> $[a, b] = \{x \in \mathbb{R} \mid a \le x \le b\}$.</li>
    <li><strong>Aperto:</strong> $(a, b) = \{x \in \mathbb{R} \mid a \lt x \lt b\}$ (nella notazione scolastica italiana si trova anche $]a, b[$).</li>
    <li><strong>Semiaperti:</strong> $[a, b) = \{x \in \mathbb{R} \mid a \le x \lt b\}$ e $(a, b] = \{x \in \mathbb{R} \mid a \lt x \le b\}$.</li>
    <li><strong>Illimitati:</strong> $[a, +\infty) = \{x \in \mathbb{R} \mid x \ge a\}$, $(-\infty, b) = \{x \in \mathbb{R} \mid x \lt b\}$, e analogamente $(a, +\infty)$ e $(-\infty, b]$. L'intera retta reale è $(-\infty, +\infty) = \mathbb{R}$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Cardinalità degli insiemi numerici (cenno utile)</div>
  <p>Sebbene $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q}$ siano inclusioni strette, questi tre insiemi hanno tutti la stessa infinità (<strong>numerabile</strong>): possono essere messi in corrispondenza biunivoca con $\mathbb{N}$. L'insieme $\mathbb{R}$ e l'insieme degli irrazionali sono invece <strong>più che numerabili</strong> (hanno la potenza del continuo).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Catena di inclusioni e decomposizione di $\mathbb{R}$</div>
  $$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}, \qquad \mathbb{Q} \cap (\mathbb{R}\setminus\mathbb{Q}) = \varnothing, \qquad \mathbb{Q} \cup (\mathbb{R}\setminus\mathbb{Q}) = \mathbb{R}$$
  <p><em>Ambito di attenzione:</em> gli insiemi dei numeri razionali e irrazionali sono <strong>disgiunti</strong>. Nessun numero può essere contemporaneamente razionale e irrazionale.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Chiusura degli insiemi rispetto alle operazioni (validità)</div>
  <ul>
    <li>Se $a, b \in \mathbb{Q}$, allora $a+b,\; a-b,\; a\cdot b \in \mathbb{Q}$ e (se $b \neq 0$) $\dfrac{a}{b} \in \mathbb{Q}$.</li>
    <li><strong>Attenzione agli irrazionali:</strong> l'insieme $\mathbb{R}\setminus\mathbb{Q}$ <strong>non è chiuso</strong> né rispetto all'addizione né rispetto alla moltiplicazione! Esempi: $\sqrt{2} + (-\sqrt{2}) = 0 \in \mathbb{Q}$; $\sqrt{2}\cdot\sqrt{2} = 2 \in \mathbb{Q}$; $\sqrt{2}\cdot\sqrt{8} = \sqrt{16} = 4 \in \mathbb{Q}$.</li>
    <li><strong>Operazione mista razionale + irrazionale:</strong> se $q \in \mathbb{Q}$ e $i \in \mathbb{R}\setminus\mathbb{Q}$, allora $q + i$ è <strong>sempre irrazionale</strong>. Se inoltre $q \neq 0$, anche $q \cdot i$ è <strong>sempre irrazionale</strong>. (Se $q = 0$, $0 \cdot i = 0 \in \mathbb{Q}$.)</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Identificazione rapida dalla rappresentazione decimale</div>
  <ul>
    <li><strong>Decimale finito</strong> (es. $0{,}375$) $\Rightarrow$ sempre in $\mathbb{Q}$.</li>
    <li><strong>Decimale illimitato periodico</strong> (es. $1{,}2\overline{3}$) $\Rightarrow$ sempre in $\mathbb{Q}$.</li>
    <li><strong>Decimale illimitato non periodico</strong> (es. $0{,}1010010001\dots$, $\pi$, $\sqrt{2}$) $\Rightarrow$ sempre irrazionale ($\mathbb{R}\setminus\mathbb{Q}$).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Insieme</th>
        <th>Addizione ($+$)</th>
        <th>Sottrazione ($-$)</th>
        <th>Moltiplicazione ($\cdot$)</th>
        <th>Divisione ($:$, div. $\neq 0$)</th>
        <th>Radice quadrata (di el. $\ge 0$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$\mathbb{N}$</td>
        <td>Interna</td>
        <td>Non interna</td>
        <td>Interna</td>
        <td>Non interna</td>
        <td>Non interna</td>
      </tr>
      <tr>
        <td>$\mathbb{Z}$</td>
        <td>Interna</td>
        <td>Interna</td>
        <td>Interna</td>
        <td>Non interna</td>
        <td>Non interna</td>
      </tr>
      <tr>
        <td>$\mathbb{Q}$</td>
        <td>Interna</td>
        <td>Interna</td>
        <td>Interna</td>
        <td>Interna</td>
        <td>Non interna</td>
      </tr>
      <tr>
        <td>$\mathbb{R}\setminus\mathbb{Q}$</td>
        <td>Non interna</td>
        <td>Non interna</td>
        <td>Non interna</td>
        <td>Non interna</td>
        <td>Non interna</td>
      </tr>
      <tr>
        <td>$\mathbb{R}$</td>
        <td>Interna</td>
        <td>Interna</td>
        <td>Interna</td>
        <td>Interna</td>
        <td>Interna</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Irrazionalità di $\sqrt{2}$ (per assurdo)</div>
  <p>Vogliamo dimostrare che non esistono interi $p, q$ ($q \neq 0$) tali che $\sqrt{2} = \frac{p}{q}$.</p>
  <ol>
    <li>Supponiamo <strong>per assurdo</strong> che $\sqrt{2} \in \mathbb{Q}$. Possiamo scrivere $\sqrt{2} = \frac{p}{q}$ con la frazione <em>ridotta ai minimi termini</em>, cioè con $p$ e $q$ primi tra loro ($\operatorname{MCD}(p,q)=1$, quindi non entrambi pari).</li>
    <li>Elevando entrambi i membri al quadrato otteniamo $2 = \frac{p^2}{q^2}$, da cui $p^2 = 2q^2$.</li>
    <li>Quindi $p^2$ è un numero pari. Poiché il quadrato di un numero dispari è sempre dispari ($(2k+1)^2 = 4k^2+4k+1$), anche $p$ deve essere pari.</li>
    <li>Scriviamo allora $p = 2k$ con $k \in \mathbb{Z}$ e sostituiamo: $(2k)^2 = 2q^2 \Rightarrow 4k^2 = 2q^2 \Rightarrow q^2 = 2k^2$.</li>
    <li>Con lo stesso ragionamento deduciamo che anche $q^2$, e dunque $q$, è pari.</li>
    <li><strong>Contraddizione:</strong> sia $p$ sia $q$ risultano divisibili per $2$, contro l'ipotesi che $\frac{p}{q}$ fosse ridotta ai minimi termini. Pertanto $\sqrt{2} \notin \mathbb{Q}$. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Somma di un razionale e un irrazionale</div>
  <p>Siano $q \in \mathbb{Q}$ e $i \in \mathbb{R}\setminus\mathbb{Q}$. Dimostriamo che $s = q + i$ è irrazionale.</p>
  <ol>
    <li>Supponiamo per assurdo che $s \in \mathbb{Q}$.</li>
    <li>Allora $i = s - q$. Ma $s$ e $q$ appartengono entrambi a $\mathbb{Q}$, e $\mathbb{Q}$ è chiuso rispetto alla sottrazione.</li>
    <li>Ne seguirebbe $i \in \mathbb{Q}$, in contraddizione con l'ipotesi che $i$ sia irrazionale. Dunque $q + i \in \mathbb{R}\setminus\mathbb{Q}$. $\square$</li>
  </ol>
  <p>Un argomento del tutto analogo dimostra che, se $q \in \mathbb{Q}\setminus\{0\}$ e $i \in \mathbb{R}\setminus\mathbb{Q}$, allora $q\cdot i \in \mathbb{R}\setminus\mathbb{Q}$ (infatti se $p = q\cdot i \in \mathbb{Q}$, allora $i = \frac{p}{q} \in \mathbb{Q}$, assurdo).</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Classificazione di un elenco di numeri</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per ciascuno dei numeri $a = -5$, $b = \frac{12}{3}$, $c = -\frac{7}{4}$, $d = \sqrt{9}$, $e = \sqrt{12}$, $f = 0{,}2\overline{7}$, indica l'insieme numerico più piccolo (tra $\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}\setminus\mathbb{Q}$) a cui appartiene.</p>
    <ol class="step-list">
      <li>$a = -5$: è intero ma negativo, quindi non sta in $\mathbb{N}$; il più piccolo insieme è $\mathbb{Z}$.</li>
      <li>$b = \frac{12}{3} = 4$: anche se è scritto come frazione, il suo <em>valore</em> è $4 \in \mathbb{N}$. L'appartenenza dipende dal valore, non dalla forma!</li>
      <li>$c = -\frac{7}{4} = -1{,}75$: non è intero, ma è un rapporto tra interi, quindi appartiene a $\mathbb{Q}$.</li>
      <li>$d = \sqrt{9} = 3$: nonostante il simbolo di radice, $9$ è un quadrato perfetto; la sua radice aritmetica vale $3 \in \mathbb{N}$.</li>
      <li>$e = \sqrt{12} = 2\sqrt{3}$: poiché $12$ non è un quadrato perfetto, $\sqrt{3}$ è irrazionale e $2 \in \mathbb{Q}\setminus\{0\}$, il prodotto $2\sqrt{3}$ sta in $\mathbb{R}\setminus\mathbb{Q}$.</li>
      <li>$f = 0{,}2\overline{7}$: è un decimale illimitato periodico, quindi è sempre esprimibile come frazione (nel dettaglio $\frac{27-2}{90} = \frac{25}{90} = \frac{5}{18}$), perciò appartiene a $\mathbb{Q}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Unione, intersezione e complementare di intervalli</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dati gli intervalli $A = [-2, 4)$ e $B = (1, 7]$, determina $A \cap B$, $A \cup B$ e $A \setminus B$.</p>
    <ol class="step-list">
      <li><strong>Intersezione ($A \cap B$):</strong> elementi che appartengono sia ad $A$ sia a $B$. Occorre $x \ge -2 \land x \lt 4$ e contemporaneamente $x \gt 1 \land x \le 7$. Il massimo degli estremi inferiori è $1$ (escluso da $B$), il minimo degli estremi superiori è $4$ (escluso da $A$). Quindi $A \cap B = (1, 4)$.</li>
      <li><strong>Unione ($A \cup B$):</strong> elementi che appartengono ad almeno uno dei due insiemi. Poiché $A$ e $B$ si sovrappongono su $(1,4)$, l'unione è un unico intervallo che va dall'estremo inferiore $-2$ (incluso in $A$) all'estremo superiore $7$ (incluso in $B$): $A \cup B = [-2, 7]$.</li>
      <li><strong>Differenza ($A \setminus B$):</strong> elementi in $A$ che <em>non</em> stanno in $B$. In $A$ si parte da $-2$ incluso. Il numero $1$ appartiene ad $A$ e <em>non</em> appartiene a $B$ (perché $B$ è aperto a sinistra in $1$), quindi $1$ resta in $A \setminus B$! Tutti i numeri $\gt 1$ appartengono a $B$ e vanno rimossi. Risultato: $A \setminus B = [-2, 1]$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Riconoscere la razionalità di un'espressione con radicali</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Stabilisci se il numero $K = (\sqrt{5} - \sqrt{2})(\sqrt{5} + \sqrt{2}) + \dfrac{\sqrt{18}}{\sqrt{2}}$ è naturale, razionale non intero o irrazionale.</p>
    <ol class="step-list">
      <li>Riconosciamo nel primo addendo la differenza di quadrati $(a-b)(a+b) = a^2 - b^2$: $(\sqrt{5})^2 - (\sqrt{2})^2 = 5 - 2 = 3$.</li>
      <li>Semplifichiamo il secondo addendo usando la proprietà del quoziente tra radici positive: $\dfrac{\sqrt{18}}{\sqrt{2}} = \sqrt{\dfrac{18}{2}} = \sqrt{9} = 3$.</li>
      <li>Sommiamo i due risultati: $K = 3 + 3 = 6$.</li>
      <li><strong>Conclusione:</strong> sebbene l'espressione contenga quattro radici quadrate di numeri non quadrati perfetti, il suo valore esatto è $6$, che è un <strong>numero naturale</strong> (e quindi anche intero, razionale e reale).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 300" width="700" height="300" role="img" aria-label="Diagramma di Eulero-Venn degli insiemi numerici N, Z, Q, irrazionali e R">
    <rect x="20" y="18" width="660" height="264" rx="14" fill="#1c2128" stroke="#c9d1d9" stroke-width="2.5"></rect>
    <text x="40" y="46" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#e6edf3">ℝ — Numeri reali</text>

    <rect x="44" y="64" width="416" height="196" rx="12" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="62" y="90" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#58a6ff">ℚ — Razionali</text>
    <text x="348" y="92" font-family="system-ui, sans-serif" font-size="13" fill="#58a6ff">3/4, -5/2, 0,16̄</text>

    <rect x="74" y="108" width="320" height="132" rx="10" fill="rgba(57, 197, 207, 0.11)" stroke="#39c5cf" stroke-width="2"></rect>
    <text x="92" y="132" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#39c5cf">ℤ — Interi</text>
    <text x="292" y="134" font-family="system-ui, sans-serif" font-size="13" fill="#39c5cf">-1, -7, -42</text>

    <rect x="108" y="150" width="210" height="72" rx="8" fill="#1c2128" stroke="#e3b341" stroke-width="2"></rect>
    <text x="126" y="176" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e3b341">ℕ — Naturali</text>
    <text x="126" y="202" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">0, 1, 2, 3, √9, 12/3, ...</text>

    <rect x="480" y="64" width="180" height="196" rx="12" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="2" stroke-dasharray="6,4"></rect>
    <text x="498" y="90" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#f78166">ℝ \ ℚ</text>
    <text x="498" y="110" font-family="system-ui, sans-serif" font-size="12.5" font-weight="600" fill="#f78166">Irrazionali</text>
    <text x="502" y="146" font-family="system-ui, sans-serif" font-size="14" fill="#c9d1d9">√2 ≈ 1,4142...</text>
    <text x="502" y="174" font-family="system-ui, sans-serif" font-size="14" fill="#c9d1d9">π ≈ 3,1415...</text>
    <text x="502" y="202" font-family="system-ui, sans-serif" font-size="14" fill="#c9d1d9">e ≈ 2,7182...</text>
    <text x="502" y="230" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">-√5, log₂(3)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Diagramma di inclusione degli insiemi numerici: $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$, con gli irrazionali $\mathbb{R}\setminus\mathbb{Q}$ completamente disgiunti da $\mathbb{Q}$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 700 120" width="700" height="120" role="img" aria-label="Rappresentazione dell'intervallo semiaperto [-2, 4) e di (1, 7] sulla retta reale">
    <line x1="35" y1="62" x2="660" y2="62" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="665,62 654,56 654,68" fill="#c9d1d9"></polygon>
    <text x="672" y="67" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#c9d1d9">ℝ</text>

    <!-- Ticks from -3 to 8 (step 52px, x = 80 + (val+3)*50) -->
    <g font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">
      <line x1="80" y1="56" x2="80" y2="68" stroke="#8b949e" stroke-width="1.5"></line><text x="80" y="88">-3</text>
      <line x1="130" y1="56" x2="130" y2="68" stroke="#8b949e" stroke-width="1.5"></line><text x="130" y="88">-2</text>
      <line x1="180" y1="56" x2="180" y2="68" stroke="#8b949e" stroke-width="1.5"></line><text x="180" y="88">-1</text>
      <line x1="230" y1="54" x2="230" y2="70" stroke="#e6edf3" stroke-width="2"></line><text x="230" y="88" font-weight="700">0</text>
      <line x1="280" y1="56" x2="280" y2="68" stroke="#8b949e" stroke-width="1.5"></line><text x="280" y="88">1</text>
      <line x1="330" y1="56" x2="330" y2="68" stroke="#8b949e" stroke-width="1.5"></line><text x="330" y="88">2</text>
      <line x1="380" y1="56" x2="380" y2="68" stroke="#8b949e" stroke-width="1.5"></line><text x="380" y="88">3</text>
      <line x1="430" y1="56" x2="430" y2="68" stroke="#8b949e" stroke-width="1.5"></line><text x="430" y="88">4</text>
      <line x1="480" y1="56" x2="480" y2="68" stroke="#8b949e" stroke-width="1.5"></line><text x="480" y="88">5</text>
      <line x1="530" y1="56" x2="530" y2="68" stroke="#8b949e" stroke-width="1.5"></line><text x="530" y="88">6</text>
      <line x1="580" y1="56" x2="580" y2="68" stroke="#8b949e" stroke-width="1.5"></line><text x="580" y="88">7</text>
      <line x1="630" y1="56" x2="630" y2="68" stroke="#8b949e" stroke-width="1.5"></line><text x="630" y="88">8</text>
    </g>

    <!-- Interval A = [-2, 4) -->
    <line x1="130" y1="40" x2="430" y2="40" stroke="#58a6ff" stroke-width="4"></line>
    <circle cx="130" cy="40" r="5" fill="#58a6ff"></circle>
    <circle cx="430" cy="40" r="5" fill="#161b22" stroke="#58a6ff" stroke-width="2.5"></circle>
    <text x="200" y="27" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff">A = [-2, 4)</text>

    <!-- Interval B = (1, 7] -->
    <line x1="280" y1="24" x2="580" y2="24" stroke="#39c5cf" stroke-width="4"></line>
    <circle cx="280" cy="24" r="5" fill="#161b22" stroke="#39c5cf" stroke-width="2.5"></circle>
    <circle cx="580" cy="24" r="5" fill="#39c5cf"></circle>
    <text x="505" y="15" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf">B = (1, 7]</text>

    <!-- Highlight A∩B = (1, 4) -->
    <line x1="280" y1="62" x2="430" y2="62" stroke="#e3b341" stroke-width="6" opacity="0.65"></line>
    <text x="355" y="109" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">A ∩ B = (1, 4)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Pallino pieno = estremo incluso (parentesi quadra); pallino vuoto = estremo escluso (parentesi tonda).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere la forma di scrittura con la natura del numero</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\sqrt{16}$ e $\pi/\pi$ sono irrazionali perché contengono una radice o $\pi$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un numero si classifica in base al suo <em>valore</em>, non ai simboli usati per scriverlo. Qui $\sqrt{16} = 4$ e $\frac{\pi}{\pi} = 1$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> semplifica sempre completamente l'espressione prima di determinare l'insieme numerico più piccolo: entrambi i valori appartengono a $\mathbb{N}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che il prodotto o la somma di due irrazionali sia sempre irrazionale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se $a$ e $b$ sono irrazionali, allora $a \cdot b$ è certamente irrazionale».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la parte irrazionale può elidersi (nella somma) o completare un quadrato perfetto (nel prodotto).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> cerca sempre controesempi semplici come $\sqrt{2} \cdot \sqrt{8} = 4 \in \mathbb{N}$ oppure $(2+\sqrt{3}) + (2-\sqrt{3}) = 4 \in \mathbb{N}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere $\pi = 3{,}14$ o $\pi = \frac{22}{7}$ come uguaglianza esatta</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\pi$ è razionale perché vale $3{,}14$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $3{,}14 = \frac{157}{50}$ e $\frac{22}{7}$ sono solo <em>approssimazioni razionali</em> di $\pi$, non il suo valore esatto.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda che $\pi$ (come $e$ e $\sqrt{p}$ per ogni $p$ primo) è un numero irrazionale esatto; usa il simbolo $\approx$ per le approssimazioni.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Usare parentesi quadre per $+\infty$ o $-\infty$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $[2, +\infty]$ per indicare $x \ge 2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $+\infty$ e $-\infty$ non sono numeri reali, quindi non possono mai «appartenere» a un intervallo di $\mathbb{R}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> utilizzare sempre parentesi tonda (o quadra aperta verso l'esterno) accanto all'infinito: $[2, +\infty)$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>La gerarchia fondamentale è $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$, con gli irrazionali $\mathbb{R}\setminus\mathbb{Q}$ disgiunti da $\mathbb{Q}$.</li>
    <li>Ogni ampliamento rende interne nuove operazioni: $\mathbb{Z}$ la sottrazione, $\mathbb{Q}$ la divisione (divisore $\neq 0$), $\mathbb{R}$ le radici di numeri non negativi e la completezza della retta.</li>
    <li>$\mathbb{N}$ e $\mathbb{Z}$ sono <strong>discreti</strong>; $\mathbb{Q}$ e $\mathbb{R}$ sono <strong>densi</strong>; solo $\mathbb{R}$ è <strong>completo</strong>.</li>
    <li>Classifica sempre un numero dopo averlo semplificato: la presenza di $\sqrt{\phantom{x}}$ o $\pi$ non implica automaticamente irrazionalità.</li>
    <li>L'insieme degli irrazionali <strong>non è chiuso</strong> rispetto alle operazioni aritmetiche; invece $q + i$ è sempre irrazionale e $q\cdot i$ è irrazionale se $q \neq 0$.</li>
    <li>Negli intervalli: parentesi quadra $[\,]$ = estremo incluso, tonda $(\,)$ = estremo escluso; $\pm\infty$ hanno sempre parentesi tonda.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Indica l'insieme numerico più piccolo (tra $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}\setminus\mathbb{Q}$) a cui appartiene ciascuno dei seguenti numeri: $-\sqrt{25}$, $\dfrac{15}{6}$, $0{,}\overline{9}$, $\sqrt{7} - 2$, $\dfrac{2\pi}{\pi}$.</p>`,
      answer: String.raw`$-\sqrt{25} \in \mathbb{Z}$; $\frac{15}{6} \in \mathbb{Q}$; $0{,}\overline{9} = 1 \in \mathbb{N}$; $\sqrt{7}-2 \in \mathbb{R}\setminus\mathbb{Q}$; $\frac{2\pi}{\pi} = 2 \in \mathbb{N}$.`,
      solution: String.raw`
<ol>
  <li>$-\sqrt{25} = -5$: è un intero negativo, quindi sta in $\mathbb{Z}$ (non in $\mathbb{N}$).</li>
  <li>$\dfrac{15}{6} = \dfrac{5}{2} = 2{,}5$: frazione non riducibile a intero, quindi sta in $\mathbb{Q}$.</li>
  <li>$0{,}\overline{9} = \dfrac{9}{9} = 1$: un classico trabocchetto! Il numero decimale $0{,}999\dots$ coincide esattamente con $1$, quindi sta in $\mathbb{N}$.</li>
  <li>$\sqrt{7} - 2$: poiché $\sqrt{7}$ è irrazionale e $-2 \in \mathbb{Q}$, la loro somma è irrazionale ($\mathbb{R}\setminus\mathbb{Q}$).</li>
  <li>$\dfrac{2\pi}{\pi} = 2$: semplificando $\pi$ (che è $\neq 0$) rimane il numero naturale $2 \in \mathbb{N}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Rappresenta in forma di intervallo i seguenti sottoinsiemi di $\mathbb{R}$ e precisa per ciascuno se è aperto, chiuso, semiaperto o illimitato:</p><ol><li>$S_1 = \{x \in \mathbb{R} \mid -3 \lt x \le 5\}$</li><li>$S_2 = \{x \in \mathbb{R} \mid x \lt 0\}$</li><li>$S_3 = \{x \in \mathbb{R} \mid x \ge 4\}$</li></ol>`,
      answer: String.raw`$S_1 = (-3, 5]$ (semiaperto a sinistra); $S_2 = (-\infty, 0)$ (illimitato aperto); $S_3 = [4, +\infty)$ (illimitato chiuso a sinistra).`,
      solution: String.raw`
<ol>
  <li>In $S_1$, $-3$ è escluso (disuguaglianza stretta $\lt$) e $5$ è incluso ($\le$): si scrive $(-3, 5]$, intervallo limitato semiaperto (aperto a sinistra, chiuso a destra).</li>
  <li>In $S_2$, non c'è limite inferiore e $0$ è escluso: si scrive $(-\infty, 0)$, intervallo illimitato inferiormente e aperto.</li>
  <li>In $S_3$, $4$ è incluso e non c'è limite superiore: si scrive $[4, +\infty)$, intervallo illimitato superiormente e chiuso (a sinistra).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Dati gli intervalli $A = (-4, 3]$, $B = [3, 8)$ e $C = [-1, 5]$, determina:</p><ol><li>$A \cap B$</li><li>$A \cup B$</li><li>$(A \cup B) \setminus C$</li></ol>`,
      answer: String.raw`$A \cap B = \{3\}$; $A \cup B = (-4, 8)$; $(A \cup B) \setminus C = (-4, -1) \cup (5, 8)$.`,
      solution: String.raw`
<ol>
  <li><strong>$A \cap B$:</strong> $A$ arriva fino a $3$ <em>incluso</em>, mentre $B$ parte da $3$ <em>incluso</em>. L'unico elemento comune ai due intervalli è il numero $3$, quindi $A \cap B = \{3\}$ (un singoletto).</li>
  <li><strong>$A \cup B$:</strong> poiché $3$ appartiene a entrambi gli intervalli, non ci sono buchi tra $A$ e $B$: la loro unione è l'unico intervallo $(-4, 8)$.</li>
  <li><strong>$(A \cup B) \setminus C = (-4, 8) \setminus [-1, 5]$:</strong> togliamo da $(-4, 8)$ tutti i punti da $-1$ a $5$ <em>estremi inclusi</em>. Quindi sia $-1$ sia $5$ non restano nella differenza: si ottiene l'unione di due intervalli disgiunti $(-4, -1) \cup (5, 8)$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Trova almeno un numero razionale e un numero irrazionale compresi strettamente tra $\dfrac{1}{3}$ e $\dfrac{2}{5}$.</p>`,
      answer: String.raw`Esempio: razionale $\frac{11}{30}$ (circa $0{,}3667$); irrazionale $\frac{1}{3} + \frac{\sqrt{2}}{100}$ (circa $0{,}3475$).`,
      solution: String.raw`
<ol>
  <li>Portiamo le due frazioni allo stesso denominatore $15$: $\dfrac{1}{3} = \dfrac{5}{15}$ e $\dfrac{2}{5} = \dfrac{6}{15}$. La loro distanza è $\dfrac{1}{15}$.</li>
  <li><strong>Numero razionale:</strong> calcoliamo la media aritmetica:
  $$\frac{\frac{5}{15} + \frac{6}{15}}{2} = \frac{11}{30}.$$
  Si verifica subito che $\frac{10}{30} \lt \frac{11}{30} \lt \frac{12}{30}$.</li>
  <li><strong>Numero irrazionale:</strong> aggiungiamo all'estremo inferiore un multiplo razionale positivo di $\sqrt{2}$ più piccolo della distanza $\frac{1}{15} \approx 0{,}0667$. Poiché $1 \lt \sqrt{2} \lt 2$, si ha $0 \lt \frac{\sqrt{2}}{100} \lt \frac{2}{100} = \frac{1}{50} \lt \frac{1}{15}$. Quindi $i = \frac{1}{3} + \frac{\sqrt{2}}{100}$ è irrazionale (somma di un razionale e un irrazionale non nullo) ed è strettamente compreso tra $\frac{1}{3}$ e $\frac{2}{5}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti affermazioni, riferite a due generici numeri reali $a$ e $b$, è <strong>sicuramente vera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Se $a$ e $b$ sono irrazionali, allora $a + b$ è irrazionale.` },
        { label: "B", text: String.raw`Se $a$ è razionale e $b$ è irrazionale, allora $a \cdot b$ è irrazionale.` },
        { label: "C", text: String.raw`Se $a$ e $b$ sono razionali distinti, tra $a$ e $b$ esiste almeno un numero irrazionale.` },
        { label: "D", text: String.raw`Se $a$ e $b$ sono irrazionali, allora $\dfrac{a}{b}$ è irrazionale.` },
        { label: "E", text: String.raw`Se $a^2 \in \mathbb{N}$, allora $a \in \mathbb{Z}$.` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Tra due qualsiasi numeri reali distinti (e in particolare tra due razionali distinti $a \lt b$) esistono infiniti numeri razionali e infiniti numeri irrazionali (ad esempio $a + \frac{b-a}{2}\cdot\frac{\sqrt{2}}{2}$, poiché $0 \lt \frac{\sqrt{2}}{2} \lt 1$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A falsa:</strong> controesempio $a = \sqrt{2}$, $b = -\sqrt{2}$ $\Rightarrow$ $a+b = 0 \in \mathbb{Q}$.</li>
    <li><strong>B falsa:</strong> manca l'ipotesi $a \neq 0$! Se $a = 0$, allora $a \cdot b = 0 \in \mathbb{Q}$.</li>
    <li><strong>D falsa:</strong> controesempio $a = b = \sqrt{2}$ $\Rightarrow$ $\frac{a}{b} = 1 \in \mathbb{N}$.</li>
    <li><strong>E falsa:</strong> controesempio $a = \sqrt{2}$ $\Rightarrow$ $a^2 = 2 \in \mathbb{N}$, ma $a \notin \mathbb{Z}$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quanti tra i seguenti cinque numeri sono <strong>razionali</strong>?</p><p>$$x_1 = (\sqrt{3} - 1)^2, \quad x_2 = \frac{\sqrt{50}}{\sqrt{2}}, \quad x_3 = 2{,}1\overline{4}, \quad x_4 = \sqrt{3^2 + 4^2}, \quad x_5 = \frac{1}{\sqrt{2}} - \frac{\sqrt{2}}{2}$$</p>`,
      options: [
        { label: "A", text: "1" },
        { label: "B", text: "2" },
        { label: "C", text: "3" },
        { label: "D", text: "4" },
        { label: "E", text: "5" }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Valutiamo singolarmente ciascuno dei cinque numeri:</p>
<ul>
  <li>$x_1 = (\sqrt{3}-1)^2 = 3 - 2\sqrt{3} + 1 = 4 - 2\sqrt{3}$: somma tra $4 \in \mathbb{Q}$ e $-2\sqrt{3} \in \mathbb{R}\setminus\mathbb{Q}$, quindi è <strong>irrazionale</strong>.</li>
  <li>$x_2 = \dfrac{\sqrt{50}}{\sqrt{2}} = \sqrt{25} = 5 \in \mathbb{N} \subset \mathbb{Q}$: <strong>razionale</strong>.</li>
  <li>$x_3 = 2{,}1\overline{4}$: decimale illimitato periodico, dunque <strong>razionale</strong> (vale $\frac{193}{90}$).</li>
  <li>$x_4 = \sqrt{9 + 16} = \sqrt{25} = 5 \in \mathbb{N} \subset \mathbb{Q}$: <strong>razionale</strong>.</li>
  <li>$x_5 = \dfrac{1}{\sqrt{2}} - \dfrac{\sqrt{2}}{2} = \dfrac{\sqrt{2}}{2} - \dfrac{\sqrt{2}}{2} = 0 \in \mathbb{N} \subset \mathbb{Q}$: <strong>razionale</strong>!</li>
</ul>
<p>In totale i numeri razionali sono esattamente <strong>4</strong> ($x_2, x_3, x_4, x_5$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B (2) e C (3):</strong> sono le risposte di chi non razionalizza $x_5$ (pensando sia una differenza di irrazionali non semplificabile) oppure crede erroneamente che $x_3$ periodico sia irrazionale o che $\sqrt{3^2+4^2}$ dia $7$.</li>
    <li><strong>E (5):</strong> errore di chi calcola $(\sqrt{3}-1)^2$ dimenticando il doppio prodotto $-2\sqrt{3}$ e ottenendo $3+1=4$ o $3-1=2$.</li>
  </ul>
</div>
`
    }
  ]
};
