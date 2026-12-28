window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-03"] = {
  id: "m2-03",
  sections: {
    intro: String.raw`
<p>I quesiti di <strong>individuazione di relazioni tra elementi</strong> chiedono di passare da un elenco disordinato di affermazioni («Marco è più alto di Luca, ma non di Sara; Gianni è il fratello del marito di Elena…») a una <strong>struttura ordinata e interrogabile</strong>: una catena di disuguaglianze, un grafo orientato, un albero genealogico o una classificazione per proprietà comuni.</p>
<p>Affrontare questi problemi solo «a mente» moltiplica il rischio di confondere l'ordine parziale con l'ordine totale oppure di sbagliare un grado di parentela. Disegnare la struttura relazionale con simboli coerenti rende la soluzione immediata e a prova di errore.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Costruire e leggere <strong>catene di confronto</strong> distinguendo un <strong>ordine totale</strong> da un <strong>ordine parziale</strong> (dove alcune coppie restano inconfrontabili).</li>
  <li>Riconoscere e verificare le proprietà formali di una relazione binaria: <strong>riflessiva, simmetrica, antisimmetrica e transitiva</strong>.</li>
  <li>Risolvere enigmi di <strong>parentela e alberi genealogici</strong> senza ambiguità (distinguendo consanguinei, affini e generazioni).</li>
  <li>Rappresentare legami complessi mediante <strong>grafi orientati</strong> e individuare l'<strong>elemento intruso</strong> tramite criteri rigorosi di appartenenza.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Si richiamano le catene deduttive e i diagrammi insiemistici di <a href="#lesson/m1-02">1.2</a> e la precisione sulle relazioni semantiche di <a href="#lesson/m2-01">2.1</a>.</p>
`,
    theory: String.raw`
<h3>1. Relazioni d'ordine: totale vs parziale</h3>
<p>Quando leggiamo affermazioni comparative («più veloce di», «più vecchio di», «costa meno di», «arriva prima di»), stiamo definendo una <strong>relazione d'ordine</strong> tra elementi. La regola d'oro è convertire ogni frase nello stesso verso (per esempio sempre con il simbolo $\succ$, «precede» / «maggiore di») e unire le catene:</p>
<ul>
  <li>Da «$B$ è più alto di $A$» e «$C$ è più basso di $A$», riscriviamo tutto in verso decrescente: $B \succ A$ e $A \succ C$, ottenendo la catena $B \succ A \succ C$.</li>
  <li><strong>Ordine totale:</strong> ogni coppia di elementi distinti è confrontabile (es. $A \succ B \succ C \succ D$).</li>
  <li><strong>Ordine parziale:</strong> alcune coppie <em>non sono confrontabili</em> sulla base dei soli dati! Se sappiamo solo che $A \succ B$ e $A \succ C$, sappiamo che $A$ è il massimo, ma <em>non possiamo ordinare</em> $B$ e $C$ tra loro: potrebbero essere $B \succ C$, $C \succ B$ o persino $B = C$ (se la relazione ammette pareggi).</li>
</ul>

<h3>2. Proprietà fondamentali delle relazioni binarie</h3>
<p>Una relazione binaria $\mathcal{R}$ su un insieme $S$ può godere di proprietà precise che il TOLC-I sfrutta sia direttamente sia nei problemi di deduzione:</p>
<ul>
  <li><strong>Riflessiva:</strong> ogni elemento è in relazione con se stesso ($a \mathcal{R} a$). Esempio: «ha la stessa età di», «è multiplo di».</li>
  <li><strong>Simmetrica:</strong> se $a \mathcal{R} b$, allora anche $b \mathcal{R} a$. Esempio: «è compagno di classe di», «è fratello di» (nel senso stesso insieme). <em>Attenzione:</em> «ama», «è padre di» e «è maggiore di» <strong>non</strong> sono simmetriche!</li>
  <li><strong>Antisimmetrica:</strong> se $a \mathcal{R} b$ e $b \mathcal{R} a$, allora necessariamente $a = b$. Esempio: $\le$ sui numeri, oppure l'inclusione $\subseteq$ tra insiemi.</li>
  <li><strong>Transitiva:</strong> se $a \mathcal{R} b$ e $b \mathcal{R} c$, allora necessariamente $a \mathcal{R} c$. È la proprietà che permette di saldare le catene di confronto! <em>Attenzione:</em> «è amico di», «è diverso da» e «è padre di» <strong>non</strong> sono transitive!</li>
</ul>
<p>Una relazione contemporaneamente riflessiva, simmetrica e transitiva si chiama <strong>relazione di equivalenza</strong> (suddivide l'insieme in gruppi disgiunti chiamati <em>classi di equivalenza</em>, come «avere lo stesso resto nella divisione per $3$»).</p>

<h3>3. Alberi genealogici e parentele</h3>
<p>Negli enigmi di parentela (es. <em>«Il figlio del fratello di mia madre è…»</em> oppure <em>«Guardando una foto, Marco dice: non ho fratelli né sorelle, ma il padre di quell'uomo è il figlio di mio padre»</em>) la lettura di getto porta quasi sempre fuori strada. Il metodo sicuro si compone di tre passi:</p>
<ol>
  <li><strong>Disegna la griglia generazionale per livelli orizzontali:</strong> Nonni (liv. $+2$), Genitori/Zii (liv. $+1$), Ego/Fratelli/Cugini/Coniugi (liv. $0$), Figli/Nipoti da fratelli (liv. $-1$), Nipoti da figli (liv. $-2$).</li>
  <li><strong>Risolvi «a gambero» (dall'ultimo elemento verso il primo):</strong> in «il figlio di mio padre», se Marco è figlio unico maschio, «il figlio di mio padre» è <em>Marco stesso</em>! Quindi «il padre di quell'uomo è Marco» $\implies$ quell'uomo è il <strong>figlio di Marco</strong>.</li>
  <li><strong>Attenzione alle parentele multiple e al sesso non specificato:</strong> in italiano «nipote» indica sia il figlio del figlio sia il figlio del fratello/sorella; inoltre, la frase «$A$ è genitore di $B$» o «$A$ è cugino di $B$» non specifica sempre il genere, mentre «cognato/a» indica sia il coniuge del fratello/sorella sia il fratello/sorella del coniuge.</li>
</ol>

<h3>4. Grafi orientati e individuazione dell'elemento intruso</h3>
<p>Quando le relazioni non sono lineari (reti di voli, amicizie unidirezionali, regole di precedenza tra fasi di un progetto), si utilizza un <strong>grafo orientato</strong>: i nodi sono gli elementi e una freccia $A \to B$ rappresenta «$A$ è collegato/precede $B$». Se un problema chiede il percorso minimo, i nodi raggiungibili o l'elemento con più frecce uscenti/entranti, il grafo rende la risposta visivamente istantanea.</p>
<p>Infine, nei quesiti di <strong>individuazione dell'elemento intruso</strong> (<em>odd one out</em>), quattro elementi su cinque condividono una proprietà <em>precisa e definibile</em> (aritmetica, geometrica, insiemistica o semantica) e uno solo la viola. Verifica sempre che la regola proposta separi esattamente <strong>4 elementi da 1</strong> (una regola che esclude due elementi non è valida) e privilegia il criterio più strutturale rispetto a somiglianze superficiali.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Relazione di equivalenza</div>
  <p>Una relazione binaria $\mathcal{R}$ su un insieme $S$ è una <strong>relazione di equivalenza</strong> se è:</p>
  <ul>
    <li><strong>riflessiva:</strong> $\forall a \in S,\; a \mathcal{R} a$;</li>
    <li><strong>simmetrica:</strong> $\forall a, b \in S,\; a \mathcal{R} b \Rightarrow b \mathcal{R} a$;</li>
    <li><strong>transitiva:</strong> $\forall a, b, c \in S,\; (a \mathcal{R} b \land b \mathcal{R} c) \Rightarrow a \mathcal{R} c$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Ordine parziale e ordine totale</div>
  <p>Una relazione $\preceq$ su $S$ è un <strong>ordine parziale</strong> se è riflessiva, antisimmetrica e transitiva. Si dice <strong>ordine totale</strong> se inoltre vale la <em>totalità</em> (confrontabilità): per ogni coppia $a, b \in S$ vale $a \preceq b$ oppure $b \preceq a$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Relazione d'ordine stretto ($\succ$)</div>
  <p>Una relazione d'ordine stretto (come «strettamente maggiore di», «nato prima di», «più alto di») è <strong>irriflessiva</strong> ($a \not\succ a$), <strong>asimmetrica</strong> ($a \succ b \Rightarrow b \not\succ a$) e <strong>transitiva</strong> ($a \succ b \land b \succ c \Rightarrow a \succ c$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Elementi massimali/minimali vs massimo/minimo</div>
  <p>In un ordine parziale:</p>
  <ul>
    <li>Un elemento $m$ è <strong>massimo</strong> se supera (o uguaglia) <em>tutti</em> gli altri elementi. Se esiste, è unico.</li>
    <li>Un elemento $m$ è <strong>massimale</strong> se <em>nessun altro</em> elemento lo supera. In un ordine parziale possono esistere <em>più</em> elementi massimali inconfrontabili tra loro!</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Relazione di esempio</th>
        <th class="center">Riflessiva</th>
        <th class="center">Simmetrica</th>
        <th class="center">Antisimmetrica</th>
        <th class="center">Transitiva</th>
        <th>Classificazione</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>«ha la stessa età di»</td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td class="center"><span class="cell-no">No</span></td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td>Equivalenza</td>
      </tr>
      <tr>
        <td>«è minore o uguale a» ($\le$)</td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td class="center"><span class="cell-no">No</span></td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td>Ordine totale</td>
      </tr>
      <tr>
        <td>«divide esattamente» ($a \mid b$ su $\mathbb{N}^+$)</td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td class="center"><span class="cell-no">No</span></td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td>Ordine parziale</td>
      </tr>
      <tr>
        <td>«è più alto di» ($\gt$)</td>
        <td class="center"><span class="cell-no">No</span></td>
        <td class="center"><span class="cell-no">No</span></td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td>Ordine stretto</td>
      </tr>
      <tr>
        <td>«è padre di»</td>
        <td class="center"><span class="cell-no">No</span></td>
        <td class="center"><span class="cell-no">No</span></td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td class="center"><span class="cell-no">No</span></td>
        <td>Nessuna delle precedenti</td>
      </tr>
      <tr>
        <td>«è diverso da» ($\neq$)</td>
        <td class="center"><span class="cell-no">No</span></td>
        <td class="center"><span class="cell-ok">Sì</span></td>
        <td class="center"><span class="cell-no">No</span></td>
        <td class="center"><span class="cell-no">No</span></td>
        <td>Solo simmetrica</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regole rapide per «non-più» e parentele composte</div>
  <ul>
    <li><strong>«$A$ non è più alto di $B$»</strong> si traduce $A \le B$ (può essere più basso <em>oppure</em> alto uguale!), <strong>non</strong> $A \lt B$.</li>
    <li><strong>«$A$ non è meno caro di $B$»</strong> si traduce $A \ge B$ (più caro o uguale).</li>
    <li><strong>Parentele in italiano — metodo di riduzione:</strong>
      «fratello/sorella del genitore» = zio/a; «figlio/a dello zio/a» = cugino/a; «genitore del coniuge» = suocero/a; «coniuge del figlio/a» = genero/nuora; «figlio/a del fratello/sorella» = nipote (in linea collaterale).</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — In un ordine parziale finito, il massimo (se esiste) è unico</div>
  <p>Supponiamo per assurdo che esistano due massimi $m_1$ e $m_2$ in un insieme $(S, \preceq)$.</p>
  <ol>
    <li>Poiché $m_1$ è massimo, vale $m_2 \preceq m_1$.</li>
    <li>Poiché $m_2$ è massimo, vale $m_1 \preceq m_2$.</li>
    <li>Per la proprietà <strong>antisimmetrica</strong> dell'ordine parziale, da $m_2 \preceq m_1$ e $m_1 \preceq m_2$ segue necessariamente $m_1 = m_2$. $\square$</li>
  </ol>
  <p><em>Nota:</em> la stessa dimostrazione non si può applicare agli elementi <em>massimali</em>, perché due massimali distinti sono inconfrontabili (non vale né $m_1 \preceq m_2$ né $m_2 \preceq m_1$).</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché «è diverso da» ($\neq$) non è transitiva</div>
  <p>Per confutare la transitività basta un singolo controesempio (lezione 1.3): scegliamo $a = 1$, $b = 2$, $c = 1$.</p>
  <ul>
    <li>Vale $a \neq b$ ($1 \neq 2$: vero).</li>
    <li>Vale $b \neq c$ ($2 \neq 1$: vero).</li>
    <li>Non vale $a \neq c$ ($1 \neq 1$: falso!).</li>
  </ul>
  <p>Quindi la relazione $\neq$ non è transitiva (e perciò non è di equivalenza). $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Catena parziale e confronto indeterminato</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Cinque pacchi hanno pesi diversi: $A$ pesa più di $B$; $B$ pesa più di $D$; $A$ pesa meno di $E$; $C$ pesa meno di $E$ e più di $D$. È possibile stabilire con certezza il pacco più pesante, il più leggero e il confronto tra $A$ e $C$?</p>
    <ol class="step-list">
      <li>Riscriviamo tutte le relazioni nel medesimo verso ($X \succ Y$ = «$X$ pesa più di $Y$»):
      $A \succ B$, $\;B \succ D$, $\;E \succ A$, $\;E \succ C$, $\;C \succ D$.</li>
      <li>Uniamo i rami: abbiamo due cammini che vanno da $E$ a $D$:
        <ul>
          <li>Cammino 1: $E \succ A \succ B \succ D$.</li>
          <li>Cammino 2: $E \succ C \succ D$.</li>
        </ul>
      </li>
      <li><strong>Massimo (più pesante):</strong> <strong>$E$</strong> supera tutti gli altri (certamente il più pesante).</li>
      <li><strong>Minimo (più leggero):</strong> <strong>$D$</strong> è superato da tutti gli altri (certamente il più leggero).</li>
      <li><strong>Confronto tra $A$ e $C$:</strong> appartengono a due rami paralleli senza alcuna disuguaglianza che li leghi! Quindi il confronto tra $A$ e $C$ è <strong>indeterminato</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Enigma di parentela risolto «a gambero»</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Giulia afferma: <em>«La madre della figlia di mio suocero è la mia unica cognata (in quanto moglie di mio fratello) oppure…?»</em> — Risolviamo un classico preciso: <em>«Paolo guarda un ritratto e dice: "Non ho né fratelli né sorelle, eppure il padre della persona nel ritratto è il figlio di mio padre". Chi è la persona nel ritratto?»</em></p>
    <ol class="step-list">
      <li>Risolviamo l'espressione finale partendo dalla parola «mio»: <strong>«il figlio di mio padre»</strong>.</li>
      <li>Poiché Paolo è maschio e <em>non ha fratelli né sorelle</em> (è figlio unico), «il figlio di mio padre» non può essere altri che <strong>Paolo stesso</strong>!</li>
      <li>Sostituiamo nella frase: <em>«il padre della persona nel ritratto è Paolo»</em>.</li>
      <li>Conclusione: la persona nel ritratto è <strong>un figlio (o una figlia) di Paolo</strong>! (Attenzione: «persona» non specifica il sesso, quindi «figlio o figlia» è più preciso di solo «figlio».)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Individuazione dell'intruso con criterio strutturale</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Qual è l'intruso tra i seguenti cinque numeri: <code>121, 169, 225, 256, 289</code>?</p>
    <ol class="step-list">
      <li>Controllo rapido di prima proprietà: sono tutti quadrati perfetti ($11^2, 13^2, 15^2, 16^2, 17^2$). Quindi essere quadrato perfetto non li separa.</li>
      <li>Controllo di parità: $121$ (dispari), $169$ (dispari), $225$ (dispari), <strong>$256$ (pari)</strong>, $289$ (dispari). Separa esattamente $4$ contro $1$!</li>
      <li>Verifica se esiste una proprietà più restrittiva che isoli un altro numero: le radici sono $\{11, 13, 15, 16, 17\}$. $15$ e $16$ sono entrambi composti, mentre $\{11, 13, 17\}$ sono primi (separerebbe $3$ contro $2$, non valido).</li>
      <li>Quindi l'unica regola chiara che separa $4$ da $1$ è «essere un quadrato perfetto di un numero dispari»: l'intruso è <strong>$256$</strong> ($16^2$, l'unico pari).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Diagramma di Hasse di un ordine parziale che mostra elementi confrontabili e inconfrontabili">
    <!-- Edges (arrow downwards = maggiore di) -->
    <g stroke="#58a6ff" stroke-width="2">
      <line x1="210" y1="54" x2="132" y2="112"></line>
      <line x1="230" y1="54" x2="308" y2="112"></line>
      <line x1="132" y1="138" x2="210" y2="194"></line>
      <line x1="308" y1="138" x2="230" y2="194"></line>
      <line x1="382" y1="54" x2="322" y2="112" stroke="#e3b341"></line>
    </g>

    <!-- Incomparable dashed indicators -->
    <line x1="146" y1="125" x2="294" y2="125" stroke="#f78166" stroke-width="1.6" stroke-dasharray="5,4"></line>
    <text x="220" y="118" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="middle">inconfrontabili</text>

    <line x1="246" y1="40" x2="366" y2="40" stroke="#f78166" stroke-width="1.6" stroke-dasharray="5,4"></line>
    <text x="306" y="32" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#f78166" text-anchor="middle">2 massimali!</text>

    <!-- Nodes -->
    <circle cx="220" cy="40" r="21" fill="rgba(88, 166, 255, 0.20)" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="220" y="45" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">A</text>

    <circle cx="392" cy="40" r="21" fill="rgba(227, 179, 65, 0.20)" stroke="#e3b341" stroke-width="2"></circle>
    <text x="392" y="45" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">E</text>

    <circle cx="124" cy="125" r="21" fill="#1c2128" stroke="#39c5cf" stroke-width="2"></circle>
    <text x="124" y="130" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">B</text>

    <circle cx="316" cy="125" r="21" fill="#1c2128" stroke="#39c5cf" stroke-width="2"></circle>
    <text x="316" y="130" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">C</text>

    <circle cx="220" cy="204" r="21" fill="rgba(63, 185, 80, 0.20)" stroke="#3fb950" stroke-width="2"></circle>
    <text x="220" y="209" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">D</text>

    <!-- Legend box -->
    <rect x="454" y="24" width="268" height="196" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="588" y="48" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Lettura del Diagramma di Hasse</text>
    <line x1="470" y1="58" x2="706" y2="58" stroke="#30363d" stroke-width="1"></line>
    <text x="470" y="82" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">• Si legge dall'<tspan font-weight="700">alto verso il basso</tspan> (A ≻ B).</text>
    <text x="470" y="106" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">• Per transitività: A ≻ B ≻ D ⇒ A ≻ D.</text>
    <text x="470" y="130" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950">• <tspan font-weight="700">Minimo unico:</tspan> D (sotto tutti).</text>
    <text x="470" y="154" font-family="system-ui, sans-serif" font-size="11.5" fill="#e3b341">• <tspan font-weight="700">Nessun massimo unico:</tspan> A ed E</text>
    <text x="480" y="170" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">sono entrambi massimali.</text>
    <text x="470" y="196" font-family="system-ui, sans-serif" font-size="11.5" fill="#f78166">• <tspan font-weight="700">Coppie aperte:</tspan> B vs C e A vs E.</text>
  </svg>
  <div class="visual-caption">Figura 1 — Diagramma di Hasse dell'ordine parziale $\{A \succ B, A \succ C, B \succ D, C \succ D, E \succ C\}$: mostra visivamente ciò che è determinato e ciò che resta inconfrontabile.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Albero genealogico strutturato per livelli di generazione">
    <!-- Level guide labels on left -->
    <g font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#9aa4b2">
      <text x="16" y="46">Liv. +2</text>
      <text x="16" y="114">Liv. +1</text>
      <text x="16" y="182">Liv.  0</text>
    </g>
    <g stroke="#30363d" stroke-width="1" stroke-dasharray="3,4">
      <line x1="72" y1="42" x2="720" y2="42"></line>
      <line x1="72" y1="110" x2="720" y2="110"></line>
      <line x1="72" y1="178" x2="720" y2="178"></line>
    </g>

    <!-- Family tree connections -->
    <!-- Couple Nonni -->
    <line x1="255" y1="42" x2="345" y2="42" stroke="#e3b341" stroke-width="2"></line>
    <line x1="300" y1="42" x2="300" y2="74" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="190" y1="74" x2="425" y2="74" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="190" y1="74" x2="190" y2="92" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="425" y1="74" x2="425" y2="92" stroke="#c9d1d9" stroke-width="1.8"></line>

    <!-- Couple Genitori (Madre + Padre) -->
    <line x1="190" y1="110" x2="118" y2="110" stroke="#e3b341" stroke-width="2"></line>
    <line x1="154" y1="110" x2="154" y2="144" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="154" y1="144" x2="230" y2="144" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="154" y1="144" x2="154" y2="160" stroke="#c9d1d9" stroke-width="1.8"></line>
    <line x1="230" y1="144" x2="230" y2="160" stroke="#c9d1d9" stroke-width="1.8"></line>

    <!-- Couple Zio + Zia -->
    <line x1="425" y1="110" x2="508" y2="110" stroke="#e3b341" stroke-width="2"></line>
    <line x1="466" y1="110" x2="466" y2="160" stroke="#c9d1d9" stroke-width="1.8"></line>

    <!-- Nodes Liv +2 -->
    <rect x="200" y="24" width="84" height="34" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="242" y="46" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Nonno</text>
    <rect x="316" y="24" width="84" height="34" rx="17" fill="#1c2128" stroke="#d2a8ff" stroke-width="1.8"></rect>
    <text x="358" y="46" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Nonna</text>

    <!-- Nodes Liv +1 -->
    <rect x="76" y="92" width="76" height="34" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="114" y="114" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Padre</text>
    <rect x="166" y="92" width="76" height="34" rx="17" fill="#1c2128" stroke="#d2a8ff" stroke-width="1.8"></rect>
    <text x="204" y="114" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Madre</text>
    <rect x="387" y="92" width="76" height="34" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="425" y="114" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Zio</text>
    <rect x="482" y="92" width="76" height="34" rx="17" fill="#1c2128" stroke="#d2a8ff" stroke-width="1.8"></rect>
    <text x="520" y="114" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Zia</text>

    <!-- Nodes Liv 0 -->
    <rect x="118" y="160" width="70" height="34" rx="6" fill="rgba(63, 185, 80, 0.22)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="153" y="182" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">EGO</text>
    <rect x="200" y="160" width="78" height="34" rx="17" fill="#1c2128" stroke="#d2a8ff" stroke-width="1.8"></rect>
    <text x="239" y="182" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Sorella</text>
    <rect x="424" y="160" width="84" height="34" rx="5" fill="#1c2128" stroke="#39c5cf" stroke-width="1.8"></rect>
    <text x="466" y="182" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Cugino/a</text>

    <!-- Mini legend right -->
    <rect x="576" y="26" width="146" height="168" rx="8" fill="#161b22" stroke="#30363d" stroke-width="1.3"></rect>
    <text x="649" y="48" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Legenda rapida</text>
    <rect x="590" y="64" width="24" height="14" rx="2" fill="#1c2128" stroke="#58a6ff" stroke-width="1.5"></rect>
    <text x="622" y="75" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">Rett. = maschio</text>
    <rect x="590" y="88" width="24" height="14" rx="7" fill="#1c2128" stroke="#d2a8ff" stroke-width="1.5"></rect>
    <text x="622" y="99" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">Ovale = femmina</text>
    <line x1="590" y1="119" x2="614" y2="119" stroke="#e3b341" stroke-width="2"></line>
    <text x="622" y="123" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">Coppia / coniugi</text>
    <line x1="590" y1="143" x2="614" y2="143" stroke="#c9d1d9" stroke-width="1.8"></line>
    <text x="622" y="147" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">Fratelli / figli</text>
    <text x="590" y="176" font-family="system-ui, sans-serif" font-size="10" fill="#e3b341">Padre ↔ Zia = cognati</text>
  </svg>
  <div class="visual-caption">Figura 2 — Albero genealogico stratificato per generazione: fissare il livello $+2, +1, 0$ azzera la confusione tra zii, cugini e nipoti.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Assumere un ordine totale quando le premesse danno solo un ordine parziale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> sapendo solo che «Marco è più alto di Luca» e «Giulia è più alta di Luca», ordinare «Marco &gt; Giulia &gt; Luca».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la lista di lettura nel testo non è un ordine di altezza! Marco e Giulia restano inconfrontabili (potrebbe essere Giulia &gt; Marco o anche Marco = Giulia).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa un diagramma ramificato (come il Diagramma di Hasse) e annota solo le frecce esplicitamente garantite.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Trattare come transitive relazioni che non lo sono</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da «$A$ ha battuto $B$» e «$B$ ha battuto $C$» (in un torneo sportivo) dedurre «$A$ ha battuto $C$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la relazione «ha battuto» in un torneo non è transitiva (come carta-forbice-sasso).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> prima di concatenare due frecce $a \mathcal{R} b$ e $b \mathcal{R} c$, verifica sempre se $\mathcal{R}$ è davvero transitiva nel dominio del problema.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Ignorare la possibilità di «uguale» in frasi con «non più» o «almeno»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> tradurre «Anna non è più veloce di Bruno» come «Anna è più lenta di Bruno» ($A \lt B$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la negazione di $\gt$ è $\le$, non $\lt$: Anna e Bruno potrebbero avere esattamente la stessa velocità!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa simboli non stretti ($\le, \ge$) ogni volta che compaiono negazioni di comparativi.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Scegliere un intruso basato su una proprietà debole anziché su quella strutturale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in <code>14, 21, 28, 35, 36</code> scegliere $14$ perché «è l'unico minore di $20$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nei quesiti di logica numerica, le proprietà aritmetiche strutturali (come divisibilità e primalità) prevalgono nettamente su soglie arbitrarie inventate.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla in ordine: divisibilità/multipli, parità, potenze/quadrati, numeri primi, somma delle cifre. Qui $14, 21, 28, 35$ sono tutti multipli di $7$, mentre $36$ no!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Ordine totale vs parziale:</strong> porta tutte le disuguaglianze nello stesso verso ($\succ$) e usa un diagramma a rami per non inventare confronti inesistenti.</li>
    <li><strong>Proprietà chiave:</strong> riflessiva ($a\mathcal{R}a$), simmetrica ($a\mathcal{R}b \Rightarrow b\mathcal{R}a$), antisimmetrica ($a\mathcal{R}b \land b\mathcal{R}a \Rightarrow a=b$), transitiva ($a\mathcal{R}b \land b\mathcal{R}c \Rightarrow a\mathcal{R}c$).</li>
    <li><strong>Relazione di equivalenza:</strong> riflessiva + simmetrica + transitiva (partiziona l'insieme in gruppi disgiunti).</li>
    <li><strong>Alberi genealogici:</strong> disponi le persone per generazione e risolvi le catene di parentela «a gambero» partendo dal parlante.</li>
    <li><strong>Elemento intruso:</strong> trova una regola strutturale netta che raggruppi esattamente $4$ elementi lasciandone fuori $1$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Determina quali tra le proprietà <em>riflessiva, simmetrica, antisimmetrica, transitiva</em> valgono per ciascuna relazione definita sull'insieme delle rette del piano euclideo:</p><ol><li>«è parallela a» (con la convenzione che ogni retta è parallela a se stessa).</li><li>«è perpendicolare a».</li></ol>`,
      answer: String.raw`1) Riflessiva, simmetrica e transitiva (equivalenza); 2) Solo simmetrica.`,
      solution: String.raw`
<ol>
  <li><strong>Parallelismo ($\parallel$):</strong> ogni retta è parallela a sé stessa (<em>riflessiva</em>); se $r \parallel s$ allora $s \parallel r$ (<em>simmetrica</em>); se $r \parallel s$ e $s \parallel t$ allora $r \parallel t$ (<em>transitiva</em>). Non è antisimmetrica (rette parallele distinte esistono). È quindi una <strong>relazione di equivalenza</strong> (le classi di equivalenza sono le direzioni!).</li>
  <li><strong>Perpendicolarità ($\perp$):</strong> nessuna retta è perpendicolare a se stessa (non riflessiva); se $r \perp s$ allora $s \perp r$ (<strong>simmetrica</strong>); se $r \perp s$ e $s \perp t$, allora $r$ e $t$ sono <em>parallele</em>, non perpendicolari (non transitiva!). Non è antisimmetrica.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Indica l'<strong>elemento intruso</strong> e motiva con la proprietà esatta che accomuna gli altri quattro:</p><ol><li><code>quadrato, triangolo, pentagono, esagono, cubo</code></li><li><code>13, 17, 23, 27, 29</code></li></ol>`,
      answer: String.raw`1) cubo (unico solido 3D); 2) 27 (unico numero composto).`,
      solution: String.raw`
<ol>
  <li><strong><code>cubo</code>:</strong> è l'unica figura solida tridimensionale; le altre quattro sono poligoni piani bidimensionali.</li>
  <li><strong><code>27</code>:</strong> è l'unico numero composto ($27 = 3^3$); gli altri quattro ($13, 17, 23, 29$) sono tutti numeri primi.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Cinque studenti ($A, B, C, D, E$) hanno sostenuto un esame con voti tutti diversi. Si sa che: (1) $A$ ha preso più di $C$; (2) $E$ ha preso più di $B$ ma meno di $C$; (3) $D$ ha preso più di $A$. Stabilisci la classifica completa dal voto più alto al più basso e indica chi ha il voto mediano.</p>`,
      answer: String.raw`Classifica: $D \succ A \succ C \succ E \succ B$. Il voto mediano (3°) è di $C$.`,
      solution: String.raw`
<p>Traducendo tutto nel verso $\succ$ («voto maggiore di»):</p>
<ol>
  <li>Da (1): $A \succ C$.</li>
  <li>Da (2): $C \succ E \succ B$.</li>
  <li>Da (3): $D \succ A$.</li>
  <li>Concatenando le tre catene otteniamo un <strong>ordine totale</strong> univoco:
  $$D \succ A \succ C \succ E \succ B.$$</li>
  <li>Il $3^\circ$ posto (mediano tra $5$ studenti) appartiene a <strong>$C$</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un grafo orientato di voli aerei esistono solo queste tratte dirette: $M \to R$, $R \to N$, $M \to B$, $B \to T$, $T \to R$, $N \to M$. Stabilisci:</p><ol><li>Quali città sono raggiungibili da $M$ con <strong>esattamente $2$ voli</strong>?</li><li>Esiste un percorso chiuso che parte da $M$, tocca $T$ e torna a $M$? Se sì, elenca il più breve.</li></ol>`,
      answer: String.raw`1) $N$ e $T$; 2) Sì: $M \to B \to T \to R \to N \to M$ (5 voli).`,
      solution: String.raw`
<ol>
  <li>Con $1$ volo da $M$ si raggiungono $\{R, B\}$. Con il $2^\circ$ volo: da $R$ si va solo a $N$; da $B$ si va solo a $T$. Dunque le città raggiungibili in esattamente $2$ voli sono <strong>$N$ e $T$</strong>.</li>
  <li>Per arrivare a $T$ da $M$ l'unica strada è $M \to B \to T$. Da $T$ l'unico volo uscente va a $R$; da $R$ solo a $N$; da $N$ si rientra a $M$. Percorso minimo: <strong>$M \to B \to T \to R \to N \to M$</strong> ($5$ voli).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Elena mostra una fotografia a un'amica e dice: <em>«Il figlio della sorella di mio padre è esattamente l'età che ha il marito di mia sorella, e ha un anno più di me»</em>. Indipendentemente dall'età, quale legame di parentela ha con Elena la persona chiamata <em>«il figlio della sorella di mio padre»</em>?</p>`,
      options: [
        { label: "A", text: "Suo fratello" },
        { label: "B", text: "Suo zio materno" },
        { label: "C", text: "Suo nipote" },
        { label: "D", text: "Suo cugino" },
        { label: "E", text: "Suo cognato" }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Risolviamo la catena «a gambero» partendo da Elena:</p>
<ol>
  <li>«mio padre» = livello generazionale $+1$.</li>
  <li>«la sorella di mio padre» = la <strong>zia paterna</strong> di Elena (livello $+1$).</li>
  <li>«il figlio della zia paterna» = il <strong>cugino</strong> di Elena (livello $0$).</li>
</ol>
<p>La risposta corretta è dunque <strong>D</strong>. (Il riferimento al marito della sorella confronta soltanto le <em>età</em>, non stabilisce che siano la stessa persona!)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (fratello):</strong> sarebbe il figlio del padre di Elena, non della sorella del padre.</li>
    <li><strong>B (zio):</strong> lo zio si trova al livello $+1$, mentre il figlio della zia torna al livello $0$.</li>
    <li><strong>C (nipote):</strong> si trova al livello $-1$ (o $+2$/$-2$ con i nonni), non figlio di una zia.</li>
    <li><strong>E (cognato):</strong> trappola! «ha esattamente l'età che ha il marito di mia sorella» confronta le età, non afferma l'identità delle persone.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Si sa che: (1) la torre $P$ non è più alta della torre $Q$; (2) la torre $R$ è più alta della torre $Q$; (3) la torre $S$ è più alta della torre $P$. Quale delle seguenti affermazioni è <strong>necessariamente vera</strong>?</p>`,
      options: [
        { label: "A", text: "La torre $R$ è più alta della torre $S$." },
        { label: "B", text: "La torre $S$ è più alta della torre $Q$." },
        { label: "C", text: "La torre $R$ è più alta della torre $P$." },
        { label: "D", text: "La torre $P$ è più alta della torre $Q$." },
        { label: "E", text: "La torre $Q$ e la torre $S$ hanno la stessa altezza." }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Traduciamo rigorosamente le tre premesse (senza dimenticare il caso di uguaglianza in «non è più alta»!):</p>
<ul>
  <li>(1) $P \le Q$ (cioè $Q \ge P$).</li>
  <li>(2) $R \gt Q$.</li>
  <li>(3) $S \gt P$.</li>
</ul>
<p>Combinando (2) e (1) per transitività mista ($R \gt Q$ e $Q \ge P$), otteniamo con assoluta certezza:</p>
$$R \gt Q \ge P \implies R \gt P.$$
<p>Dunque <strong>«La torre $R$ è più alta della torre $P$»</strong> (opzione <strong>C</strong>) è necessariamente vera.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A, B ed E:</strong> il ramo $S \gt P$ e il ramo $R \gt Q \ge P$ non contengono alcun legame tra $S$ e $Q$ o tra $S$ e $R$: i loro confronti restano tutti indeterminati.</li>
    <li><strong>D:</strong> contraddice direttamente la premessa (1) ($P \le Q$).</li>
  </ul>
</div>
`
    }
  ]
};
