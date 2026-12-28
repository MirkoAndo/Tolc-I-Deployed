window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-03"] = {
  id: "m4-03",
  sections: {
    intro: String.raw`
<p>Questa lezione conclusiva — contrassegnata come <strong>integrazione TOLC-I</strong> — chiude il percorso della macroarea <em>Ragionamento logico</em> riunendo gli strumenti dei quattro moduli. Da un lato affrontiamo gli <strong>enigmi di verità e menzogna</strong> (cavalieri e furfanti, conteggio fisso di dichiarazioni vere o false) e i <strong>quesiti ibridi</strong> logico-numerici; dall'altro costruiamo un <strong>albero decisionale rapido</strong> per riconoscere in $10$ secondi la strategia giusta in sede d'esame e gestire al meglio il tempo e il punteggio ufficiale.</p>
<p>Ricorda la struttura tipica della sezione <em>Logica</em> del TOLC-I: <strong>$10$ quesiti in $20$ minuti</strong> ($2$ minuti medi a quesito), con punteggio $+1$ per risposta esatta, $-0{,}25$ per risposta errata e $0$ per risposta non data.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Formalizzare e risolvere gli enigmi di <strong>cavalieri (sinceri) e furfanti (bugiardi)</strong> tramite la legge fondamentale $X \Leftrightarrow S_X$.</li>
  <li>Risolvere problemi a <strong>conteggio fisso di enunciati veri o falsi</strong> individuando subito coppie contraddittorie ed esaustive.</li>
  <li>Affrontare <strong>quesiti ibridi</strong> che fondono vincoli logici, proprietà numeriche (parità, primalità, somme) e tabelle.</li>
  <li>Scegliere istantaneamente il <strong>metodo ottimale</strong> tramite l'albero decisionale completo della macroarea.</li>
  <li>Applicare il calcolo del <strong>valore atteso</strong> del punteggio TOLC-I per decidere razionalmente quando rispondere, tirare a indovinare dopo eliminazione oppure saltare.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa lezione integra le equivalenze bivalenti (<a href="#lesson/m1-01">1.1</a>), la valutazione di coerenza (<a href="#lesson/m1-03">1.3</a>), gli impliciti (<a href="#lesson/m2-02">2.2</a>), il ragionamento numerico (<a href="#lesson/m3-02">3.2</a>), l'interpretazione dei dati (<a href="#lesson/m3-03">3.3</a>), i vincoli (<a href="#lesson/m4-01">4.1</a>) e la risoluzione per esclusione (<a href="#lesson/m4-02">4.2</a>).</p>
`,
    theory: String.raw`
<h3>1. Cavalieri e furfanti: l'equivalenza fondamentale</h3>
<p>Sull'isola dei <strong>cavalieri</strong> (che dicono <em>sempre</em> la verità) e dei <strong>furfanti</strong> (che dicono <em>sempre</em> il falso), ogni abitante $X$ che pronuncia un enunciato $S_X$ impone al sistema la doppia implicazione:</p>
$$X \Leftrightarrow S_X$$
<p>(dove identifichiamo $X = V$ con «$X$ è cavaliere» e $X = F$ con «$X$ è furfante»). Questa singola formula risolve meccanicamente qualunque enigma:</p>
<ul>
  <li><strong>Test per ipotesi e verifica:</strong> con $2$ abitanti esistono solo $4$ casi ($VV, VF, FV, FF$); spesso basta ipotizzare $A = V$ e poi $A = F$ per propagare immediatamente $B$ e verificare la coerenza!</li>
  <li><strong>Frase impossibile:</strong> nessun abitante può mai dire <em>«Io sono un furfante»</em> ($X \Leftrightarrow \neg X$ è una contraddizione assoluta!).</li>
  <li><strong>Frase tautologica:</strong> dire <em>«Io sono un cavaliere»</em> ($X \Leftrightarrow X$) non fornisce alcuna informazione (la dicono sia i cavalieri sia i furfanti!).</li>
  <li><strong>Riconoscimento rapido dell'accusatore:</strong> se $X$ dice «$Y$ è un furfante» ($X \Leftrightarrow \neg Y$), allora $X$ e $Y$ sono <em>sicuramente di tipo opposto</em> (uno cavaliere e uno furfante)!</li>
</ul>

<h3>2. Problemi con conteggio fisso di verità e menzogne</h3>
<p>Una variante frequentissima del TOLC-I mette in scena $3, 4$ o $5$ sospettati e precisa: <em>«Solo uno ha rotto il vetro»</em> e <em>«Esattamente uno dice la verità»</em> (oppure <em>«esattamente uno mente»</em>). Esistono due metodi risolutivi velocissimi:</p>
<ol>
  <li><strong>Ricerca di coppie contraddittorie:</strong> se $A$ dice «È stato $C$» e $B$ dice «Non è stato $C$», allora <em>esattamente uno tra $A$ e $B$ dice la verità</em>! Se il problema afferma che <em>in tutto</em> una sola persona dice la verità, allora tutti gli altri ($D, E\dots$) devono necessariamente <strong>mentire</strong>!</li>
  <li><strong>Tabella dei casi (colpevole = A, B, C…):</strong> quando i sospettati sono solo $3$ o $4$, costruisci una mini-tabella con una colonna per ciascun possibile colpevole, segna <code>V</code>/<code>F</code> per ogni frase e conta le verità per colonna: sopravvive solo la colonna col conteggio richiesto!</li>
</ol>

<h3>3. Quesiti ibridi logico-numerici</h3>
<p>Nelle prove recenti del TOLC-I compaiono spesso quesiti che combinano una parte <strong>strutturale/vincolare</strong> (ordinamenti, abbinamenti, condizioni) con una parte <strong>numerica</strong> (parità, numeri primi, divisibilità, somme fisse o percentuali). La strategia vincente è applicare prima i <strong>vincoli aritmetici che tagliano il dominio</strong> (es. «$y$ è un multiplo di $3$ e numero primo» fissa subito $y = 3$!), e solo dopo passare all'ordine o alla tabella.</p>

<h3>4. Albero decisionale dei metodi (riconoscere il quesito in $10$ secondi)</h3>
<p>Davanti a un quesito di Logica nel TOLC-I, prima di scrivere qualsiasi formula fai una rapida scansione della <em>struttura della consegna</em>: parole come «se… allora / solo se / tutti / qualche» chiamano formalizzazione ed Eulero-Venn; elenchi di posti/turni chiamano caselle e blocchi; abbinamenti 1-a-1 tra categorie chiamano griglie $\checkmark$/$\times$; frasi autoreferenziali di sinceri/bugiardi chiamano la tabella $X \Leftrightarrow S_X$; sequenze o tabelle chiamano differenze finite o marginali.</p>

<h3>5. Gestione del tempo e strategia di punteggio TOLC-I</h3>
<p>Con $10$ quesiti in $20$ minuti, il ritmo obiettivo è <strong>$90\text{–}120$ secondi per quesito</strong>, usando la tecnica dei <strong>due giri</strong>: nel primo giro risolvi subito tutti i quesiti rapidi (deduzioni dirette, tabelle facili, eliminazione A–E) e salta quelli più lunghi (griglie $4 \times 4$, calcoli articolati); nel secondo giro affronti con calma i quesiti saltati.</p>
<p>Quanto alla <strong>convenienza statistica di rispondere</strong> con il sistema $+1$ / $-0{,}25$ / $0$: rispondere completamente a caso ($p = 1/5$) ha valore atteso esattamente pari a <strong>$0$</strong>. Ma appena riesci a eliminare <em>anche un solo distrattore</em> con certezza (portando la scelta a $4$ opzioni, $p = 1/4$), il valore atteso diventa <strong>positivo</strong> ($+0{,}0625$ punti)! Eliminandone $2$ ($p = 1/3$), sale a $+0{,}167$ punti; eliminandone $3$ ($p = 1/2$), sale a $+0{,}375$ punti.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Modello Cavalieri e Furfanti</div>
  <p>In un enigma bivalente di verità e menzogna, a ogni individuo $X$ è associata una variabile proposizionale ($X = V$: cavaliere/sincero; $X = F$: furfante/bugiardo). Se $X$ pronuncia l'enunciato $S_X$, l'enigma impone il vincolo:</p>
  $$X \Leftrightarrow S_X.$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Coppia contraddittoria e coppia contraria</div>
  <ul>
    <li>Due dichiarazioni $S_1, S_2$ formano una <strong>coppia contraddittoria</strong> se $S_2 \equiv \neg S_1$: in qualunque scenario, <em>esattamente una</em> è vera e l'altra è falsa.</li>
    <li>Due dichiarazioni sono <strong>contrarie</strong> se non possono essere entrambe vere, ma possono essere entrambe false (es. «È stato $A$» e «È stato $B$» quando c'è un unico colpevole).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Valore atteso del punteggio TOLC-I</div>
  <p>Se un candidato conosce la risposta corretta con probabilità $p \in [0, 1]$ (ad esempio $p = 1/k$ scegliendo a caso tra $k$ opzioni residue), il punteggio medio atteso per quesito con regola $(+1,\; -0{,}25,\; 0)$ è:</p>
  $$E = p \cdot (+1) + (1 - p) \cdot (-0{,}25) = 1{,}25\,p - 0{,}25.$$
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Tabella del valore atteso nel TOLC-I ($+1$ esatta, $-0{,}25$ errata, $0$ omessa)</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Opzioni rimaste dopo eliminazione ($k$)</th>
          <th class="center">Probabilità $p = 1/k$</th>
          <th class="center">Valore atteso $E$</th>
          <th>Decisione razionale</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>$5$ (scelta del tutto casuale)</td>
          <td class="center">$20{,}0\%$</td>
          <td class="center">$0{,}000$</td>
          <td>Neutro (non conviene rischiare varianza inutile)</td>
        </tr>
        <tr>
          <td>$4$ ($1$ distrattore eliminato)</td>
          <td class="center">$25{,}0\%$</td>
          <td class="center"><span class="cell-ok">$+0{,}0625$</span></td>
          <td>Lievemente favorevole</td>
        </tr>
        <tr>
          <td>$3$ ($2$ distrattori eliminati)</td>
          <td class="center">$33{,}3\%$</td>
          <td class="center"><span class="cell-ok">$+0{,}1667$</span></td>
          <td>Chiaramente favorevole</td>
        </tr>
        <tr>
          <td>$2$ ($3$ distrattori eliminati)</td>
          <td class="center">$50{,}0\%$</td>
          <td class="center"><span class="cell-ok">$+0{,}3750$</span></td>
          <td>Fortemente favorevole: rispondi sempre!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Scorciatoie ricorrenti per Cavalieri e Furfanti</div>
  <ul>
    <li><strong>«Io sono un furfante»</strong> ($X \Leftrightarrow \neg X$): <strong>impossibile</strong> in logica classica (smentisce l'ipotesi stessa dell'enigma).</li>
    <li><strong>«Io sono un cavaliere»</strong> ($X \Leftrightarrow X$): <strong>sempre valida</strong> (non distingue cavaliere da furfante).</li>
    <li><strong>«$Y$ è un furfante»</strong> ($X \Leftrightarrow \neg Y$): $X$ e $Y$ sono sempre di <strong>tipo opposto</strong>.</li>
    <li><strong>«$Y$ è un cavaliere»</strong> ($X \Leftrightarrow Y$): $X$ e $Y$ sono sempre dello <strong>stesso tipo</strong>.</li>
    <li><strong>«$X$ e $Y$ siamo dello stesso tipo»</strong> pronunciato da $X$: forza sempre <strong>$Y$ = cavaliere</strong>! (Verifica nella Figura 1!)</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Se $A$ afferma «$B$ e io siamo dello stesso tipo», allora $B$ è certamente cavaliere</div>
  <p>Formalizziamo l'enunciato di $A$ come $S_A \equiv (A \Leftrightarrow B)$. Dobbiamo imporre il vincolo $A \Leftrightarrow (A \Leftrightarrow B)$. Verifichiamo entrambi i casi per $A$:</p>
  <ul>
    <li><strong>Se $A$ è cavaliere ($V$):</strong> $A$ dice la verità, quindi $A$ e $B$ sono davvero dello stesso tipo $\implies$ <strong>$B$ è cavaliere ($V$)</strong>.</li>
    <li><strong>Se $A$ è furfante ($F$):</strong> $A$ mente, quindi $A$ e $B$ sono di tipo <em>diverso</em>; poiché $A$ è furfante, necessariamente <strong>$B$ è cavaliere ($V$)</strong>!</li>
  </ul>
  <p>In tutti i casi compatibili $B$ risulta sempre cavaliere, mentre il tipo di $A$ resta indeterminato senza ulteriori indizi. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Soglia di pareggio del punteggio TOLC-I</div>
  <p>Affinché rispondere sia statisticamente non svantaggioso rispetto a lasciare in bianco ($0$), occorre $E \ge 0$:</p>
  $$p \cdot 1 + (1 - p)\cdot\left(-\frac{1}{4}\right) \ge 0 \iff p - \frac{1}{4} + \frac{1}{4}p \ge 0 \iff \frac{5}{4}p \ge \frac{1}{4} \iff p \ge \frac{1}{5} = 0{,}20.$$
  <p>Di conseguenza, la penale $-0{,}25$ è calibrata esattamente per annullare il vantaggio del caso puro ($1/5$), ma premia ogni singola eliminazione fondata di uno o più distrattori. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Enigma classico di Cavalieri e Furfanti</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Incontri due abitanti, $A$ e $B$. $A$ dice: <em>«$B$ è un cavaliere»</em>. $B$ dice: <em>«Io e $A$ siamo di tipo diverso»</em>. Stabilisci chi è cavaliere e chi è furfante.</p>
    <ol class="step-list">
      <li>Ricordiamo: dire «$B$ è cavaliere» equivale a $A \Leftrightarrow B$ ($A$ e $B$ hanno lo stesso tipo).</li>
      <li><strong>Ipotesi 1 — $B$ è cavaliere ($V$):</strong> allora la frase di $B$ è vera, cioè $A$ e $B$ hanno tipo <em>diverso</em> $\implies A$ è furfante ($F$). Controlliamo la frase di $A$: «$B$ è cavaliere» è <em>vera</em>, ma un furfante non può dire la verità! <strong>Contraddizione — scartata.</strong></li>
      <li><strong>Ipotesi 2 — $B$ è furfante ($F$):</strong> allora la frase di $B$ è falsa, quindi $A$ e $B$ hanno lo <em>stesso</em> tipo $\implies A$ è furfante ($F$). Controlliamo la frase di $A$: «$B$ è cavaliere» è <em>falsa</em>, coerente con $A$ furfante!</li>
      <li><strong>Soluzione unica:</strong> sia <strong>$A$ sia $B$ sono furfanti</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Conteggio fisso di verità (metodo delle ipotesi)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Uno solo tra tre amici ($A, B, C$) ha rotto un vaso, ed <strong>esattamente uno dei tre dice la verità</strong>: $A$ dice «Non sono stato io»; $B$ dice «È stato $C$»; $C$ dice «Non sono stato io». Chi ha rotto il vaso?</p>
    <ol class="step-list">
      <li>Costruiamo mentalmente i tre scenari possibili per il colpevole e contiamo quante frasi risultano vere:
        <ul>
          <li><strong>Se è stato $A$:</strong> $A$ mente (F), $B$ mente (F), $C$ dice il vero (V) $\implies$ totale vere $= \mathbf{1}$! ✓</li>
          <li><strong>Se è stato $B$:</strong> $A$ dice il vero (V), $B$ mente (F), $C$ dice il vero (V) $\implies$ totale vere $= 2 \neq 1$. ✗</li>
          <li><strong>Se è stato $C$:</strong> $A$ dice il vero (V), $B$ dice il vero (V), $C$ mente (F) $\implies$ totale vere $= 2 \neq 1$. ✗</li>
        </ul>
      </li>
      <li>Sopravvive un solo scenario: <strong>$A$ ha rotto il vaso</strong> (e l'unico sincero è $C$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Quesito ibrido (vincoli + proprietà numeriche)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Tre numeri interi positivi distinti $x, y, z$ soddisfano tutte le seguenti condizioni: (1) $x + y + z = 14$; (2) $x \gt y \gt z$; (3) $x = 2z$; (4) $y$ è un numero primo. Determina l'unica terna $(x, y, z)$.</p>
    <ol class="step-list">
      <li>Sostituiamo subito il vincolo rigido (3) ($x = 2z$) dentro la somma (1):
      $$2z + y + z = 14 \implies y = 14 - 3z.$$</li>
      <li>Sostituiamo anche nella catena d'ordine (2) ($2z \gt y \gt z$):
        <ul>
          <li>Da $y \gt z$: $14 - 3z \gt z \implies 14 \gt 4z \implies z \lt 3{,}5 \implies z \in \{1, 2, 3\}$.</li>
          <li>Da $2z \gt y$: $2z \gt 14 - 3z \implies 5z \gt 14 \implies z \gt 2{,}8 \implies z \ge 3$.</li>
        </ul>
      </li>
      <li>L'unico intero compreso tra $2{,}8$ e $3{,}5$ è <strong>$z = 3$</strong>!</li>
      <li>Calcoliamo subito $x = 2 \cdot 3 = \mathbf{6}$ e $y = 14 - 9 = \mathbf{5}$.</li>
      <li><strong>Verifica finale:</strong> somma $6+5+3 = 14$ ✓; ordine $6 \gt 5 \gt 3$ ✓; $x = 2z$ ✓; $y = 5$ è primo ✓. Unica terna: <strong>$(6, 5, 3)$</strong>!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 220" width="740" height="220" role="img" aria-label="Matrice di coerenza per due abitanti Cavalieri e Furfanti quando A dice 'Siamo dello stesso tipo'">
    <!-- Title -->
    <text x="278" y="26" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Verifica dei 4 mondi possibili — Frase di A: «Io e B siamo dello stesso tipo»</text>

    <!-- Table Headers -->
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" text-anchor="middle">
      <rect x="28" y="42" width="110" height="34" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
      <text x="83" y="63" fill="#9aa4b2">Ipotesi (A, B)</text>
      <rect x="138" y="42" width="130" height="34" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
      <text x="203" y="63" fill="#58a6ff">Valore frase Sₐ</text>
      <rect x="268" y="42" width="130" height="34" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
      <text x="333" y="63" fill="#39c5cf">Coerente con A?</text>
      <rect x="398" y="42" width="130" height="34" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
      <text x="463" y="63" fill="#e3b341">Esito su B</text>
    </g>

    <!-- Row 1: V, V -->
    <g font-family="ui-monospace, monospace" font-size="12" text-anchor="middle">
      <rect x="28" y="76" width="110" height="32" fill="rgba(63, 185, 80, 0.12)" stroke="#30363d"></rect>
      <text x="83" y="96" fill="#e6edf3">Cav, Cav (V,V)</text>
      <rect x="138" y="76" width="130" height="32" fill="#161b22" stroke="#30363d"></rect>
      <text x="203" y="96" fill="#3fb950">VERA (uguali)</text>
      <rect x="268" y="76" width="130" height="32" fill="rgba(63, 185, 80, 0.16)" stroke="#3fb950"></rect>
      <text x="333" y="96" fill="#3fb950" font-weight="700">SÌ (V ⇔ V) ✓</text>
      <rect x="398" y="76" width="130" height="32" fill="rgba(63, 185, 80, 0.12)" stroke="#30363d"></rect>
      <text x="463" y="96" fill="#3fb950" font-weight="700">B = Cavaliere</text>
    </g>

    <!-- Row 2: V, F -->
    <g font-family="ui-monospace, monospace" font-size="12" text-anchor="middle">
      <rect x="28" y="108" width="110" height="32" fill="#161b22" stroke="#30363d"></rect>
      <text x="83" y="128" fill="#9aa4b2">Cav, Fur (V,F)</text>
      <rect x="138" y="108" width="130" height="32" fill="#161b22" stroke="#30363d"></rect>
      <text x="203" y="128" fill="#f78166">FALSA (diversi)</text>
      <rect x="268" y="108" width="130" height="32" fill="rgba(247, 129, 102, 0.12)" stroke="#30363d"></rect>
      <text x="333" y="128" fill="#f78166">NO (V ≠ F) ✗</text>
      <rect x="398" y="108" width="130" height="32" fill="#161b22" stroke="#30363d"></rect>
      <text x="463" y="128" fill="#9aa4b2">scartato</text>
    </g>

    <!-- Row 3: F, V -->
    <g font-family="ui-monospace, monospace" font-size="12" text-anchor="middle">
      <rect x="28" y="140" width="110" height="32" fill="rgba(63, 185, 80, 0.12)" stroke="#30363d"></rect>
      <text x="83" y="160" fill="#e6edf3">Fur, Cav (F,V)</text>
      <rect x="138" y="140" width="130" height="32" fill="#161b22" stroke="#30363d"></rect>
      <text x="203" y="160" fill="#f78166">FALSA (diversi)</text>
      <rect x="268" y="140" width="130" height="32" fill="rgba(63, 185, 80, 0.16)" stroke="#3fb950"></rect>
      <text x="333" y="160" fill="#3fb950" font-weight="700">SÌ (F ⇔ F) ✓</text>
      <rect x="398" y="140" width="130" height="32" fill="rgba(63, 185, 80, 0.12)" stroke="#30363d"></rect>
      <text x="463" y="160" fill="#3fb950" font-weight="700">B = Cavaliere</text>
    </g>

    <!-- Row 4: F, F -->
    <g font-family="ui-monospace, monospace" font-size="12" text-anchor="middle">
      <rect x="28" y="172" width="110" height="32" fill="#161b22" stroke="#30363d"></rect>
      <text x="83" y="192" fill="#9aa4b2">Fur, Fur (F,F)</text>
      <rect x="138" y="172" width="130" height="32" fill="#161b22" stroke="#30363d"></rect>
      <text x="203" y="192" fill="#3fb950">VERA (uguali)</text>
      <rect x="268" y="172" width="130" height="32" fill="rgba(247, 129, 102, 0.12)" stroke="#30363d"></rect>
      <text x="333" y="192" fill="#f78166">NO (F ≠ V) ✗</text>
      <rect x="398" y="172" width="130" height="32" fill="#161b22" stroke="#30363d"></rect>
      <text x="463" y="192" fill="#9aa4b2">scartato</text>
    </g>

    <!-- Side summary -->
    <rect x="546" y="42" width="176" height="162" rx="8" fill="#1c2128" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="634" y="68" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">Conclusione certa!</text>
    <line x1="562" y1="80" x2="706" y2="80" stroke="#30363d" stroke-width="1"></line>
    <text x="634" y="106" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">Nei soli due mondi</text>
    <text x="634" y="122" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">coerenti (righe 1 e 3)</text>
    <text x="634" y="150" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">B = Cavaliere</text>
    <text x="634" y="176" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">(A resta indeterminato)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Matrice completa dei $4$ scenari possibili per la frase autoreferenziale «Io e $B$ siamo dello stesso tipo»: sopravvivono solo le righe in cui il tipo di $A$ coincide col valore di verità della frase ($A \Leftrightarrow S_A$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Albero decisionale rapido per scegliere il metodo risolutivo di qualsiasi quesito di logica TOLC-I in 10 secondi">
    <!-- Top Root -->
    <rect x="210" y="12" width="320" height="38" rx="8" fill="rgba(88, 166, 255, 0.16)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="370" y="36" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Nuovo quesito TOLC-I (Scansione 10s)</text>

    <!-- Main connectors -->
    <line x1="250" y1="50" x2="96" y2="86" stroke="#c9d1d9" stroke-width="1.4"></line>
    <line x1="310" y1="50" x2="278" y2="86" stroke="#c9d1d9" stroke-width="1.4"></line>
    <line x1="430" y1="50" x2="462" y2="86" stroke="#c9d1d9" stroke-width="1.4"></line>
    <line x1="490" y1="50" x2="644" y2="86" stroke="#c9d1d9" stroke-width="1.4"></line>

    <!-- Row 1 Cards -->
    <rect x="14" y="86" width="164" height="66" rx="7" fill="#1c2128" stroke="#58a6ff" stroke-width="1.6"></rect>
    <text x="96" y="106" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Frasi / Quantificatori</text>
    <text x="96" y="124" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">«se…», «tutti», «qualche»</text>
    <text x="96" y="141" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3" text-anchor="middle">Contronom. + Venn (M1–M2)</text>

    <rect x="196" y="86" width="164" height="66" rx="7" fill="#1c2128" stroke="#39c5cf" stroke-width="1.6"></rect>
    <text x="278" y="106" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#39c5cf" text-anchor="middle">Numeri / Serie / Dati</text>
    <text x="278" y="124" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">sequenze, %, tabelle</text>
    <text x="278" y="141" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3" text-anchor="middle">Δ₁/Δ₂ + fattori + incroci (M3)</text>

    <rect x="380" y="86" width="164" height="66" rx="7" fill="#1c2128" stroke="#e3b341" stroke-width="1.6"></rect>
    <text x="462" y="106" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">Posti / Abbinamenti</text>
    <text x="462" y="124" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">file, tavoli, categorie</text>
    <text x="462" y="141" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3" text-anchor="middle">Caselle + Griglia ✓/× (4.1–4.2)</text>

    <rect x="562" y="86" width="164" height="66" rx="7" fill="#1c2128" stroke="#d2a8ff" stroke-width="1.6"></rect>
    <text x="644" y="106" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">Sinceri / Bugiardi</text>
    <text x="644" y="124" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">«dice il vero / mente»</text>
    <text x="644" y="141" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3" text-anchor="middle">Tabella X ⇔ Sₓ (4.3)</text>

    <!-- Bottom transversal filter bar -->
    <line x1="96" y1="152" x2="96" y2="178" stroke="#3fb950" stroke-width="1.4"></line>
    <line x1="278" y1="152" x2="278" y2="178" stroke="#3fb950" stroke-width="1.4"></line>
    <line x1="462" y1="152" x2="462" y2="178" stroke="#3fb950" stroke-width="1.4"></line>
    <line x1="644" y1="152" x2="644" y2="178" stroke="#3fb950" stroke-width="1.4"></line>

    <rect x="34" y="178" width="672" height="50" rx="8" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="370" y="200" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Tattica trasversale d'esame: Eliminazione A–E + Regola dei 2 giri</text>
    <text x="370" y="218" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Supera i 100s? Salta e torna nel 2° giro • Elimini ≥ 1 opzione con certezza? Valore atteso E &gt; 0 (rispondi!)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Mappa decisionale finale della macroarea <em>Ragionamento logico</em>: abbina subito ogni tipologia di quesito al suo strumento più veloce ed efficace.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Non controllare la coerenza di <em>tutte</em> le frasi negli enigmi di verità/menzogna</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> verificare che la frase di $A$ torni con la propria ipotesi e fermarsi senza controllare la frase di $B$ e di $C$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un'ipotesi è valida solo se <em>ogni</em> singolo parlante rispetta il vincolo $X \Leftrightarrow S_X$ contemporaneamente.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa una mini-tabella e spunta ogni dichiarazione una per una fino all'ultima.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che «due dichiarazioni opposte» si smentiscano sempre senza contare</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> vedere «$A$: È stato $B$» e «$B$: È stato $C$» e dedurre che una delle due deve essere vera.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quelle sono affermazioni <em>contrarie</em>, non contraddittorie: se è stato $A$, sono false <em>entrambe</em>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riconosci come «una vera e una falsa» solo una coppia della forma $p$ e $\neg p$ (es. «È stato $C$» e «Non è stato $C$»).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Accanirsi su un quesito lungo perdendo gli ultimi quesiti facili</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> spendere $6$ minuti su un unico enigma a griglia $4 \times 4$ restando senza tempo per gli ultimi $3$ quesiti elementari.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nel TOLC-I <em>ogni quesito vale esattamente $1$ punto</em>, indipendentemente dalla difficoltà!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> applica la regola dei due giri: se dopo $45$ secondi non hai ancora uno schema impostato, passa avanti e torna nel secondo giro.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Non rispondere per paura della penale quando hai eliminato $2$ o $3$ opzioni</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> lasciare in bianco un quesito su cui sei incerto al $50\%$ tra sole due opzioni rimaste (A oppure D).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> con $p = 0{,}5$, lasciare in bianco rende $0$, mentre scegliere tra le due superstiti ha valore atteso $+0{,}375$ punti (guadagno enorme sul medio periodo!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> evita il caso puro su $5$ opzioni ($E = 0$), ma rispondi sempre razionalmente quando elimini con certezza almeno $2$ distrattori ($E \ge +0{,}167$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Cavalieri e Furfanti:</strong> ogni parlante $X$ impone $X \Leftrightarrow S_X$. Nessuno può dire «sono un furfante»; «$Y$ è furfante» implica tipi opposti; «io e $Y$ siamo dello stesso tipo» forza $Y =$ cavaliere.</li>
    <li><strong>Conteggio fisso di verità:</strong> isola eventuali coppie contraddittorie ($p$ vs $\neg p$) oppure costruisci una rapida tabella dei casi e conta le V per colonna.</li>
    <li><strong>Quesiti ibridi:</strong> usa prima i vincoli aritmetici più stretti (somme, rapporti, primalità, parità) per ridurre drasticamente il dominio delle incognite.</li>
    <li><strong>Albero decisionale:</strong> scegli lo strumento nei primi $10$ secondi (Venn/contronominale, differenze $\Delta$, fattori %, tabelle marginali, caselle, griglie $\checkmark$/$\times$, tabella $X \Leftrightarrow S_X$).</li>
    <li><strong>Gestione TOLC-I ($10$ quesiti / $20$ min):</strong> strategia dei due giri e valore atteso $E = 1{,}25\,p - 0{,}25$ (pareggio esatto a $p = 20\%$; chiaramente positivo da $k \le 3$ opzioni residue).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Sull'isola dei cavalieri (dicono sempre il vero) e dei furfanti (dicono sempre il falso), $A$ afferma: <em>«Almeno uno di noi due è un furfante»</em>. Che cosa sono $A$ e $B$?</p>`,
      answer: String.raw`$A$ è un cavaliere e $B$ è un furfante.`,
      solution: String.raw`
<ol>
  <li><strong>Ipotesi $A$ = furfante ($F$):</strong> allora la frase di $A$ è falsa, cioè «nessuno dei due è un furfante» (entrambi cavalieri). Ciò contraddice $A = F$! Scartata.</li>
  <li><strong>Ipotesi $A$ = cavaliere ($V$):</strong> allora la frase di $A$ è vera («almeno uno è furfante»). Poiché $A$ è cavaliere, l'altro abitante — <strong>$B$</strong> — deve necessariamente essere un <strong>furfante</strong>!</li>
  <li>Verifica: con $(A=V, B=F)$, «almeno uno è furfante» è vera, coerente con $A$ cavaliere.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Calcola il <strong>valore atteso del punteggio</strong> nel TOLC-I ($+1$ esatta, $-0{,}25$ errata, $0$ omessa) se un candidato è riuscito a eliminare con assoluta certezza <strong>$3$ opzioni sbagliate</strong> e sceglie a caso tra le $2$ rimaste.</p>`,
      answer: String.raw`$E = +0{,}375$ punti.`,
      solution: String.raw`
<p>Scegliendo a caso tra $2$ opzioni rimaste, $p = \dfrac{1}{2} = 0{,}5$ e $1 - p = 0{,}5$:</p>
$$E = 0{,}5 \cdot (+1) + 0{,}5 \cdot (-0{,}25) = 0{,}5 - 0{,}125 = \mathbf{+0{,}375} \text{ punti}.$$
<p>È nettamente superiore allo $0$ dell'omissione: su $8$ quesiti simili il guadagno medio atteso è $+3$ punti!</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Uno solo tra tre fratelli ($A, B, C$) ha rotto un bicchiere, ed <strong>esattamente uno mente</strong> (gli altri due dicono la verità): $A$ dice «È stato $B$»; $B$ dice «È stato $C$»; $C$ dice «$B$ sta mentendo». Chi ha rotto il bicchiere e chi è il bugiardo?</p>`,
      answer: String.raw`Ha rotto il bicchiere $B$, e il bugiardo è $B$.`,
      solution: String.raw`
<p>Testiamo i tre possibili colpevoli contando le menzogne (F):</p>
<ul>
  <li><strong>Colpevole = $A$:</strong> $A$ dice F, $B$ dice F, $C$ dice V (perché davvero $B$ sta mentendo!) $\implies$ $2$ bugiardi ($\neq 1$). Scartato.</li>
  <li><strong>Colpevole = $B$:</strong> $A$ dice V, $B$ dice F, $C$ dice V ($B$ sta infatti mentendo!) $\implies$ <strong>$1$ solo bugiardo!</strong> ✓</li>
  <li><strong>Colpevole = $C$:</strong> $A$ dice F, $B$ dice V, $C$ dice F ($B$ diceva il vero!) $\implies$ $2$ bugiardi ($\neq 1$). Scartato.</li>
</ul>
<p>Conclusione unica: <strong>ha rotto il bicchiere $B$</strong> e l'unico a mentire è <strong>$B$</strong>.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due abitanti $A$ e $B$ parlano così: $A$ dice <em>«Siamo entrambi cavalieri»</em>; $B$ dice <em>«$A$ è un furfante»</em>. Determina con rigore il tipo di ciascuno.</p>`,
      answer: String.raw`$A$ è un furfante e $B$ è un cavaliere.`,
      solution: String.raw`
<ol>
  <li>La frase di $B$ («$A$ è un furfante») impone $B \Leftrightarrow \neg A$, quindi $A$ e $B$ sono certamente di <strong>tipo opposto</strong>.</li>
  <li>Esaminiamo i due soli casi rimasti:
    <ul>
      <li><strong>$(A = V, B = F)$:</strong> $A$ dice «siamo entrambi cavalieri», che è <em>falsa</em> (perché $B$ è furfante). Contraddizione con $A = V$!</li>
      <li><strong>$(A = F, B = V)$:</strong> $A$ dice «siamo entrambi cavalieri» (<em>falsa</em>, coerente con $A = F$!); $B$ dice «$A$ è un furfante» (<em>vera</em>, coerente con $B = V$!).</li>
    </ul>
  </li>
  <li>Soluzione unica: <strong>$A$ = furfante, $B$ = cavaliere</strong>.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Sull'isola dei cavalieri e furfanti, incontri $A$ e $B$. $A$ dichiara: <em>«Io e $B$ siamo dello stesso tipo»</em>. $B$ dichiara: <em>«Io e $A$ siamo di tipo diverso»</em>. Cosa si deduce con <strong>certezza</strong>?</p>`,
      options: [
        { label: "A", text: "Entrambi sono cavalieri." },
        { label: "B", text: "Entrambi sono furfanti." },
        { label: "C", text: "$A$ è cavaliere e $B$ è furfante." },
        { label: "D", text: "$A$ è furfante e $B$ è cavaliere." },
        { label: "E", text: "Le due dichiarazioni sono impossibili/contraddittorie." }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Le due frasi sono esattamente l'una la <strong>negazione</strong> dell'altra («stesso tipo» vs «tipo diverso»): perciò <em>esattamente uno</em> dei due deve dire il vero (cavaliere) e l'altro deve mentire (furfante)!</p>
<p>Questo prova già che $A$ e $B$ sono effettivamente di <strong>tipo diverso</strong> — quindi la frase di $B$ è <strong>vera</strong> (<strong>$B$ = cavaliere</strong>) e la frase di $A$ è <strong>falsa</strong> (<strong>$A$ = furfante</strong>). Opzione corretta: <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A e B:</strong> impossibili perché le due frasi sono contraddittorie (non possono essere entrambe vere né entrambe false).</li>
    <li><strong>C:</strong> rende vera la frase di $B$ («tipo diverso») mentre $B$ sarebbe furfante (contraddizione!).</li>
    <li><strong>E:</strong> sbagliata perché il caso $(A = F, B = V)$ è perfettamente coerente.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una chiave è nascosta in esattamente una tra tre scatole (Rossa, Verde, Blu). Ogni scatola riporta una scritta, ma <strong>una sola delle tre scritte è vera</strong>:</p>
<ul>
  <li>Scatola <strong>Rossa</strong>: «La chiave non è nella scatola Rossa».</li>
  <li>Scatola <strong>Verde</strong>: «La chiave è nella scatola Verde».</li>
  <li>Scatola <strong>Blu</strong>: «La chiave non è nella scatola Verde».</li>
</ul>
<p>In quale scatola si trova la chiave?</p>`,
      options: [
        { label: "A", text: "Nella scatola Rossa" },
        { label: "B", text: "Nella scatola Verde" },
        { label: "C", text: "Nella scatola Blu" },
        { label: "D", text: "I dati sono contraddittori" },
        { label: "E", text: "Non è determinabile in modo univoco" }
      ],
      correctOption: "A",
      solution: String.raw`
<p><strong>Scorciatoia delle contraddittorie!</strong> Le scritte su <em>Verde</em> («è in Verde») e <em>Blu</em> («non è in Verde») sono esattamente <strong>contraddittorie</strong>: quindi una delle due è certamente V e l'altra F!</p>
<p>Poiché in tutto c'è <strong>una sola scritta vera</strong>, la scritta sulla scatola <em>Rossa</em> («non è nella Rossa») deve necessariamente essere <strong>falsa</strong>! Dunque la chiave si trova proprio nella <strong>scatola Rossa</strong> (opzione <strong>A</strong>).</p>
<p><em>Verifica esplicita:</em> se la chiave è nella Rossa: Rossa = F, Verde = F, Blu = V $\implies$ esattamente $1$ scritta vera!</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B (Verde):</strong> produce $2$ scritte vere (Rossa e Verde), violando «una sola vera».</li>
    <li><strong>C (Blu):</strong> produce $2$ scritte vere (Rossa e Blu), violando «una sola vera».</li>
    <li><strong>D ed E:</strong> errate perché la soluzione <em>Rossa</em> è sia coerente sia unica.</li>
  </ul>
</div>
`
    }
  ]
};
