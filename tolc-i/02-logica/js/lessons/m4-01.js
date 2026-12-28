window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-01"] = {
  id: "m4-01",
  sections: {
    intro: String.raw`
<p>I <strong>problemi con condizioni e vincoli</strong> (ordinamenti in fila, disposizioni circolari attorno a un tavolo, assegnazione di turni e orari, selezione di squadre) sono tra i quesiti più stimolanti — e più risolvibili con metodo! — dell'intera sezione Logica del TOLC-I. Il testo elenca una serie di persone o oggetti insieme a un pacchetto di regole da soddisfare <em>simultaneamente</em>.</p>
<p>La differenza tra chi risolve questi enigmi in un minuto e chi si blocca sta tutta nella <strong>scelta dell'ordine con cui applicare i vincoli</strong>: iniziare dai vincoli rigidi e accorpare i blocchi fissi riduce drasticamente lo spazio dei casi possibili, mentre provare combinazioni a caso brucia il tempo d'esame.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Classificare i vincoli in <strong>rigidi (ancore)</strong>, <strong>di blocco/adiacenza</strong>, <strong>di ordine relativo</strong>, <strong>negativi</strong> e <strong>condizionali</strong>.</li>
  <li>Risolvere <strong>ordinamenti lineari</strong> (file, scaffali, classifiche) e <strong>disposizioni circolari</strong> (tavoli rotondi, coppie opposte, destra/sinistra).</li>
  <li>Applicare il metodo della <strong>propagazione dei vincoli</strong>, della <strong>ramificazione per casi disgiunti</strong> e del <em>backtracking</em> quando un ramo conduce a un'impossibilità.</li>
  <li>Modellizzare problemi di <strong>schedulazione, turni e compatibilità</strong> verificando la presenza o assenza di una soluzione unica.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa lezione sintetizza implicazioni e contronominali (<a href="#lesson/m1-01">1.1</a>), quantificatori e deduzioni (<a href="#lesson/m1-02">1.2</a>), riconoscimento di condizioni implicite (<a href="#lesson/m2-02">2.2</a>), relazioni d'ordine (<a href="#lesson/m2-03">2.3</a>) e conteggio/parità (<a href="#lesson/m3-02">3.2</a>).</p>
`,
    theory: String.raw`
<h3>1. Gerarchia dei vincoli: da dove iniziare?</h3>
<p>Leggendo le regole di un problema, non affrontarle nell'ordine in cui sono scritte, ma <strong>classificale per forza restrittiva</strong>:</p>
<ol>
  <li><strong>Vincoli rigidi (ancore):</strong> fissano un elemento in una posizione precisa (es. «$C$ siede al $2^\circ$ posto», «la riunione di Fisica è mercoledì»). Vanno inseriti <em>subito</em> nello schema!</li>
  <li><strong>Vincoli di blocco (adiacenza fissa o mobile):</strong> legano due o più elementi in un pacchetto compatto: <code>[A–B]</code> (se l'ordine è fissato: «$A$ immediatamente prima di $B$») oppure <code>{A, B}</code> (se possono scambiarsi: «$A$ e $B$ vicini»). Più un blocco è lungo, meno posti liberi riesce a occupare!</li>
  <li><strong>Vincoli di distanza o posizione relativa:</strong> «tra $A$ e $D$ c'è esattamente un posto» (blocco <code>[A _ D]</code>), «$E$ è prima di $F$» ($E \prec F$).</li>
  <li><strong>Vincoli negativi (esclusioni):</strong> «$G$ non è agli estremi», «$A$ e $C$ non sono vicini». Servono soprattutto a <em>cancellare</em> le caselle rimaste.</li>
  <li><strong>Vincoli condizionali («se… allora»):</strong> «se $A$ partecipa, allora partecipa anche $B$» ($A \Rightarrow B$). Ricorda sempre la contronominale ($\neg B \Rightarrow \neg A$)!</li>
</ol>

<h3>2. Ordinamenti lineari e rappresentazione a caselle</h3>
<p>Per una fila, uno scaffale a piani o una classifica di arrivo disegna subito $n$ caselle numerate <code>1 | 2 | 3 | ... | n</code>. Scrivi dentro una casella un elemento <em>solo quando è certo</em>; sotto una casella annota le lettere vietate (es. <code>¬E</code>). Se resta una sola persona molto vincolata, prova i pochi posti compatibili disegnando <strong>due righe parallele (Caso 1, Caso 2)</strong>: quasi sempre una riga va subito in contraddizione.</p>

<h3>3. Ordinamenti circolari: destra, sinistra e posti opposti</h3>
<p>Attorno a un tavolo rotondo con $n$ posti numerati in senso orario (o antiorario) <strong>non esistono estremi</strong>! La prima regola è fissare arbitrariamente il primo elemento nel posto 1 (per eliminare tutte le rotazioni equivalenti). Presta attenzione a tre dettagli cruciali:</p>
<ul>
  <li><strong>Numero di posti pari ($n = 2k$):</strong> ogni posto $i$ ha un unico posto <strong>di fronte (opposto)</strong>, ovvero quello a distanza $k = n/2$ (es. per $n = 6$: 1↔4, 2↔5, 3↔6; per $n = 8$: 1↔5, 2↔6, 3↔7, 4↔8). Se $n$ è dispari, nessuno è esattamente di fronte a nessun altro.</li>
  <li><strong>Destra vs sinistra rispetto al centro:</strong> immagina sempre di essere <em>seduto sulla sedia rivolta verso il centro del tavolo</em>! In vista dall'alto, la tua <strong>destra</strong> punta in senso <em>antiorario</em> attorno al tavolo, mentre la tua <strong>sinistra</strong> punta in senso <em>orario</em>.</li>
  <li><strong>«Adiacente / vicino» vs «immediatamente alla destra»:</strong> «vicino a $A$» ammette due posti (destra o sinistra); «immediatamente alla destra di $A$» ne ammette uno solo.</li>
</ul>

<h3>4. Propagazione dei vincoli, ramificazione e backtracking</h3>
<p>Ogni volta che piazzi un elemento certo, <strong>rileggi tutti i vincoli che lo nominano</strong>: un singolo piazzamento spesso attiva a catena altre due o tre collocazioni (<em>propagazione dei vincoli</em>). Quando la propagazione si arresta ma restano più possibilità, scegli il vincolo che genera <strong>il minor numero di rami</strong> (tipicamente $2$ soli casi!) — è la regola dello <em>split minimo</em> — e esplora un ramo alla volta. Se un ramo viola anche un solo vincolo, scartalo immediatamente (<em>backtracking</em>) e passa all'altro ramo.</p>

<h3>5. Verifica finale e attenzione al «può» vs «deve»</h3>
<p>Una volta trovata una configurazione completa, <strong>ricontrolla tutti i vincoli del testo uno per uno</strong> (è la verifica che salva dal 90% degli errori di distrazione!). Infine rileggi bene la domanda: molti problemi non hanno una soluzione unica ma ammettono più varianti. Se il quesito chiede <em>«chi DEVE occupare il 3° posto?»</em> serve un fatto vero in <strong>tutte</strong> le configurazioni valide; se chiede <em>«chi PUÒ occupare il 3° posto?»</em> basta esibire <strong>una sola</strong> configurazione valida che rispetti tutti i vincoli.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Problema di soddisfacimento di vincoli (CSP)</div>
  <p>Un <strong>problema con condizioni e vincoli</strong> è definito da un insieme di variabili $X = \{x_1, \dots, x_n\}$ (es. persone o turni), un <strong>dominio</strong> finito $D_i$ di valori possibili per ciascuna variabile e un insieme di <strong>vincoli</strong> $\mathcal{C}$ che restringono le combinazioni ammissibili.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Vincolo di blocco (adiacenza) e di separazione</div>
  <ul>
    <li><strong>Blocco ordinato</strong> <code>[A–B]</code>: $B$ occupa la posizione $p(A) + 1$.</li>
    <li><strong>Adiacenza non ordinata</strong> <code>{A, B}</code>: $|p(A) - p(B)| = 1$ (in fila); su un tavolo circolare di $n$ posti la distanza minima lungo il cerchio è $1$ (quindi anche il posto $1$ e il posto $n$ sono adiacenti!).</li>
    <li><strong>Separazione esatta di $k$ posti:</strong> in fila, tra $A$ e $B$ ci sono esattamente $k$ elementi $\iff |p(A) - p(B)| = k + 1$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Vincolo condizionale e mutua esclusione</div>
  <ul>
    <li><strong>Implicazione / dipendenza:</strong> «se scegli $A$, devi scegliere $B$» ($A \Rightarrow B$, equivalente a $\neg B \Rightarrow \neg A$).</li>
    <li><strong>Incompatibilità:</strong> «$A$ e $B$ non possono stare insieme» ($\neg(A \land B) \equiv \neg A \lor \neg B$).</li>
    <li><strong>Almeno uno / esattamente uno:</strong> «tra $A$ e $B$ esattamente uno partecipa» ($A \dot{\lor} B$).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Relazioni numeriche utili per ordinamenti e tavoli circolari</div>
  <ul>
    <li><strong>Separazione in fila:</strong> se «tra $A$ e $B$ ci sono $k$ persone», la differenza tra i loro numeri di posto è $|p(B) - p(A)| = \mathbf{k + 1}$ (attenzione: non $k$!).</li>
    <li><strong>Posto opposto in un cerchio con $n$ pari:</strong> il posto di fronte a $i \in \{1, \dots, n\}$ è:
    $$i_{\text{opp}} = \begin{cases} i + n/2 & \text{se } i \le n/2, \\ i - n/2 & \text{se } i \gt n/2. \end{cases}$$</li>
    <li><strong>Numero di posizioni di un blocco rigido lungo $L$ in una fila di $n$ posti:</strong> $n - L + 1$ collocazioni possibili.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Tipo di vincolo</th>
        <th>Esempio verbale</th>
        <th>Rappresentazione compatta</th>
        <th>Priorità</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Ancora (rigido)</strong></td>
        <td>«$C$ è al $2^\circ$ posto»</td>
        <td><code>p(C) = 2</code></td>
        <td><strong>1ª (massima)</strong></td>
      </tr>
      <tr>
        <td><strong>Blocco ordinato</strong></td>
        <td>«$A$ subito prima di $B$»</td>
        <td><code>[A–B]</code> ($p(B) = p(A)+1$)</td>
        <td><strong>2ª</strong></td>
      </tr>
      <tr>
        <td><strong>Blocco con distanza</strong></td>
        <td>«Tra $A$ e $D$ c'è $1$ posto»</td>
        <td><code>[A _ D]</code> o <code>[D _ A]</code></td>
        <td><strong>2ª</strong></td>
      </tr>
      <tr>
        <td><strong>Ordine relativo</strong></td>
        <td>«$E$ precede $F$»</td>
        <td><code>E ≺ F</code> ($p(E) \lt p(F)$)</td>
        <td><strong>3ª</strong></td>
      </tr>
      <tr>
        <td><strong>Esclusione / negativo</strong></td>
        <td>«$E$ non è agli estremi»</td>
        <td><code>p(E) ∉ {1, n}</code></td>
        <td><strong>4ª</strong></td>
      </tr>
      <tr>
        <td><strong>Condizionale</strong></td>
        <td>«Se $A$ è lunedì, $B$ è venerdì»</td>
        <td><code>A=Lun ⇒ B=Ven</code> (e contron.)</td>
        <td><strong>5ª (trigger)</strong></td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché la distanza di indici per «$k$ elementi in mezzo» è $k + 1$</div>
  <p>Supponiamo che $A$ occupi il posto $i$ e che tra $A$ e $B$ (con $B$ dopo $A$) ci siano esattamente $k$ elementi. Essi occupano i posti $i+1, i+2, \dots, i+k$ (totale: $k$ posti). Dunque il primo posto disponibile immediatamente dopo questo gruppo è $i + k + 1$, che è il posto di $B$.</p>
  <p>Quindi $p(B) - p(A) = (i + k + 1) - i = k + 1$. Verifica immediata: se $A$ e $B$ sono adiacenti ($k = 0$ elementi in mezzo), $|p(B) - p(A)| = 0 + 1 = 1$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché su un tavolo rotondo si fissa il primo elemento senza perdere generalità</div>
  <p>In una disposizione circolare contano soltanto le <em>posizioni relative</em> tra commensali (chi è a destra, chi a sinistra, chi di fronte), non l'orientamento del tavolo nella stanza. Ruotare tutti i commensali di un numero qualsiasi di sedie lascia inalterate tutte le relazioni di adiacenza, destra/sinistra e opposizione. Esistono esattamente $n$ rotazioni equivalenti: fissare arbitrariamente l'elemento $A$ al posto $1$ sceglie un unico rappresentante per ogni classe di equivalenza e non esclude mai alcuna soluzione valida! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Ordinamento lineare con propagazione di vincoli</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Cinque relatori ($A, B, C, D, E$) intervengono uno dopo l'altro in ordine dal $1^\circ$ al $5^\circ$: (1) $C$ è il $2^\circ$; (2) $A$ parla immediatamente prima di $B$; (3) $E$ non parla né per $1^\circ$ né per $5^\circ$; (4) $D$ parla prima di $E$. Determina l'ordine esatto completo.</p>
    <ol class="step-list">
      <li><strong>Ancora (1):</strong> fissiamo <code>C</code> al posto 2: <code>[ _ | C | _ | _ | _ ]</code>.</li>
      <li><strong>Blocco (2) <code>[A–B]</code>:</strong> ha lunghezza $2$, quindi non può stare sul posto $1$ (a sinistra di $C$ c'è un solo posto libero). Restano solo due collocazioni: <code>(3,4)</code> oppure <code>(4,5)</code>.</li>
      <li><strong>Test Caso 1 (<code>[A–B] = (3,4)</code>):</strong> i posti liberi per $D$ ed $E$ sono $1$ e $5$. Poiché per (4) deve valere $D \prec E$, servirebbe $D = 1$ ed $E = 5$, ma questo <strong>viola (3)</strong> ($E \neq 5$)! Scartiamo il Caso 1 (<em>backtracking</em>).</li>
      <li><strong>Test Caso 2 (<code>[A–B] = (4,5)</code>):</strong> i posti liberi per $D$ ed $E$ sono $1$ e $3$. Per (4) ($D \prec E$) si fissa <strong>$D = 1$</strong> ed <strong>$E = 3$</strong>.</li>
      <li><strong>Verifica finale di tutte e $4$ le regole su <code>[ D | C | E | A | B ]</code>:</strong> (1) $C=2$ ✓; (2) $A=4$ subito prima di $B=5$ ✓; (3) $E=3 \notin \{1,5\}$ ✓; (4) $D=1 \prec E=3$ ✓. Soluzione unica!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Tavolo circolare a $6$ posti con posti opposti</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Sei amici ($A, B, C, D, E, F$) siedono attorno a un tavolo rotondo (posti $1$–$6$ in senso orario): (1) $A$ è seduto di fronte a $D$; (2) $B$ è immediatamente alla destra di $A$ (rivolti verso il centro); (3) $C$ non è vicino a $D$; (4) $E$ è seduto di fronte a $B$. Chi siede di fronte a $C$ e chi è alla sinistra di $D$?</p>
    <ol class="step-list">
      <li>Fissiamo $A$ al posto <strong>$1$</strong>. Per (1), $D$ siede di fronte ad $A$ $\implies$ posto <strong>$4$</strong>.</li>
      <li>Per (2), rivolgendo lo sguardo verso il centro dal posto $1$, la <strong>destra</strong> punta in senso <em>antiorario</em> $\implies$ posto <strong>$6$</strong> è occupato da $B$!</li>
      <li>Per (4), $E$ siede di fronte a $B$ (posto $6$): $6 - 3 = \mathbf{3}$ $\implies$ $E$ è al posto <strong>$3$</strong>.</li>
      <li>Rimangono liberi i posti <strong>$2$</strong> e <strong>$5$</strong> per $C$ e $F$.</li>
      <li>Per (3), $C$ <em>non</em> è vicino a $D$ (posto $4$, i cui vicini sono $3$ e $5$). Quindi $C \neq 5$ $\implies$ <strong>$C = 2$</strong> e <strong>$F = 5$</strong>!</li>
      <li><strong>Risposte:</strong> di fronte a $C$ (posto $2$) siede <strong>$F$</strong> (posto $5$). Guardando verso il centro dal posto $4$ ($D$), la <em>sinistra</em> punta in senso orario $\implies$ posto $5$, cioè <strong>$F$</strong>!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Schedulazione di turni con vincolo condizionale</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Occorre formare una commissione di esattamente $3$ persone scelte tra $5$ candidati ($P, Q, R, S, T$) rispettando le regole: (1) se c'è $P$, ci deve essere anche $Q$; (2) $R$ e $S$ non possono essere entrambi nella commissione; (3) se non c'è $T$, allora c'è $R$. Se si decide di <strong>escludere $Q$</strong>, quale commissione è l'<strong>unica</strong> possibile?</p>
    <ol class="step-list">
      <li>Ipotesi aggiuntiva: $\neg Q$ ($Q$ escluso).</li>
      <li><strong>Contronominale di (1):</strong> $P \Rightarrow Q \equiv \neg Q \Rightarrow \neg P$. Quindi anche <strong>$P$ è escluso</strong>!</li>
      <li>Restano solo $3$ candidati disponibili per $3$ posti: $\{R, S, T\}$.</li>
      <li>Verifichiamo i vincoli su $\{R, S, T\}$: poiché contiene sia $R$ sia $S$, <strong>viola (2)</strong>! Quindi non esiste alcuna commissione valida senza $Q$ (in particolare, ne segue che <strong>$Q$ deve necessariamente fare parte di ogni commissione valida</strong>!).</li>
      <li><em>Bonus:</em> controlliamo se almeno una commissione esiste <em>con</em> $Q$: ad esempio $\{Q, T, R\}$ soddisfa (1) ($\neg P \Rightarrow$ vera), (2) (manca $S$), (3) (c'è $T$ e c'è $R$)! Dunque la regola (1)+(2)+(3) implica necessariamente $Q$ presente in ogni commissione valida.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 195" width="740" height="195" role="img" aria-label="Schema lineare a 6 caselle che illustra la propagazione dei vincoli da un'ancora fissa">
    <!-- Step header -->
    <text x="370" y="26" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Propagazione su 6 caselle: (1) C=2, (2) blocco [A–B] dopo C, (3) E ≠ 1, 6, (4) D subito prima di F</text>

    <!-- 6 Slots -->
    <g font-family="ui-monospace, monospace" font-size="12" text-anchor="middle">
      <!-- Slot 1 -->
      <rect x="65" y="54" width="90" height="58" rx="6" fill="#1c2128" stroke="#30363d" stroke-width="1.6"></rect>
      <text x="110" y="47" fill="#9aa4b2" font-size="11">Posto 1</text>
      <text x="110" y="88" fill="#f78166" font-size="12">¬E</text>
      <text x="110" y="132" fill="#e3b341" font-size="11">1° scelta? D?</text>

      <!-- Slot 2: Anchor C -->
      <rect x="169" y="54" width="90" height="58" rx="6" fill="rgba(88, 166, 255, 0.22)" stroke="#58a6ff" stroke-width="2.2"></rect>
      <text x="214" y="47" fill="#58a6ff" font-size="11" font-weight="700">Posto 2</text>
      <text x="214" y="89" fill="#e6edf3" font-size="20" font-weight="700">C</text>
      <text x="214" y="132" fill="#58a6ff" font-size="11">1. ANCORA</text>

      <!-- Slot 3 -->
      <rect x="273" y="54" width="90" height="58" rx="6" fill="rgba(63, 185, 80, 0.14)" stroke="#3fb950" stroke-width="1.8" stroke-dasharray="4,3"></rect>
      <text x="318" y="47" fill="#9aa4b2" font-size="11">Posto 3</text>
      <text x="318" y="89" fill="#3fb950" font-size="17" font-weight="700">A</text>

      <!-- Slot 4 -->
      <rect x="377" y="54" width="90" height="58" rx="6" fill="rgba(63, 185, 80, 0.14)" stroke="#3fb950" stroke-width="1.8" stroke-dasharray="4,3"></rect>
      <text x="422" y="47" fill="#9aa4b2" font-size="11">Posto 4</text>
      <text x="422" y="89" fill="#3fb950" font-size="17" font-weight="700">B</text>

      <!-- Slot 5 -->
      <rect x="481" y="54" width="90" height="58" rx="6" fill="#1c2128" stroke="#30363d" stroke-width="1.6"></rect>
      <text x="526" y="47" fill="#9aa4b2" font-size="11">Posto 5</text>
      <text x="526" y="89" fill="#9aa4b2" font-size="16">?</text>

      <!-- Slot 6 -->
      <rect x="585" y="54" width="90" height="58" rx="6" fill="#1c2128" stroke="#30363d" stroke-width="1.6"></rect>
      <text x="630" y="47" fill="#9aa4b2" font-size="11">Posto 6</text>
      <text x="630" y="88" fill="#f78166" font-size="12">¬E</text>
    </g>

    <!-- Block bracket under A-B -->
    <path d="M 278 118 L 278 128 L 462 128 L 462 118" fill="none" stroke="#3fb950" stroke-width="2"></path>
    <text x="370" y="145" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">2. Blocco mobile [A–B] (2 posti)</text>

    <!-- Bottom summary note -->
    <rect x="92" y="156" width="556" height="28" rx="5" fill="#161b22" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="370" y="174" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Con <tspan fill="#e3b341" font-weight="700">[D–F]</tspan> che richiede 2 posti vicini: se <tspan fill="#3fb950">[A–B]=(3,4)</tspan> allora <tspan fill="#e3b341">[D–F]=(5,6)</tspan> e <tspan fill="#f78166">E finisce in 1 (VIETATO!)</tspan> → si scarta subito!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Schema a caselle: l'ancora rigida <code>C=2</code> isola il posto 1, facendo fallire istantaneamente la collocazione di due blocchi di lunghezza $2$ nei posti $3\text{–}6$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Tavolo circolare con 6 posti numerati in senso orario, coppie opposte e verso destra e sinistra">
    <!-- Table circle -->
    <circle cx="240" cy="124" r="72" fill="#1c2128" stroke="#444c56" stroke-width="2.2"></circle>
    <text x="240" y="128" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#9aa4b2" text-anchor="middle">TAVOLO</text>

    <!-- Opposite dashed diameters -->
    <line x1="240" y1="52" x2="240" y2="196" stroke="#58a6ff" stroke-width="1.3" stroke-dasharray="4,4"></line>
    <line x1="302" y1="88" x2="178" y2="160" stroke="#e3b341" stroke-width="1.3" stroke-dasharray="4,4"></line>
    <line x1="302" y1="160" x2="178" y2="88" stroke="#39c5cf" stroke-width="1.3" stroke-dasharray="4,4"></line>

    <!-- 6 Seats (clockwise from top: 1 top, 2 top-right, 3 bot-right, 4 bot, 5 bot-left, 6 top-left) -->
    <!-- Seat 1 (A) -->
    <circle cx="240" cy="34" r="20" fill="rgba(88, 166, 255, 0.24)" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="240" y="38" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">1: A</text>
    <!-- Seat 2 (C) -->
    <circle cx="318" cy="79" r="20" fill="rgba(57, 197, 207, 0.20)" stroke="#39c5cf" stroke-width="2"></circle>
    <text x="318" y="83" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">2: C</text>
    <!-- Seat 3 (E) -->
    <circle cx="318" cy="169" r="20" fill="rgba(227, 179, 65, 0.20)" stroke="#e3b341" stroke-width="2"></circle>
    <text x="318" y="173" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">3: E</text>
    <!-- Seat 4 (D) -->
    <circle cx="240" cy="214" r="20" fill="rgba(88, 166, 255, 0.24)" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="240" y="218" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">4: D</text>
    <!-- Seat 5 (F) -->
    <circle cx="162" cy="169" r="20" fill="rgba(57, 197, 207, 0.20)" stroke="#39c5cf" stroke-width="2"></circle>
    <text x="162" y="173" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">5: F</text>
    <!-- Seat 6 (B) -->
    <circle cx="162" cy="79" r="20" fill="rgba(227, 179, 65, 0.20)" stroke="#e3b341" stroke-width="2"></circle>
    <text x="162" y="83" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">6: B</text>

    <!-- Orientation labels around A -->
    <text x="180" y="32" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#3fb950" text-anchor="end">← DESTRA di A</text>
    <text x="300" y="32" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#d2a8ff" text-anchor="start">SINISTRA di A →</text>

    <!-- Legend box right -->
    <rect x="424" y="28" width="296" height="190" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="572" y="54" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Regole d'oro del tavolo circolare</text>
    <line x1="442" y1="64" x2="702" y2="64" stroke="#30363d" stroke-width="1"></line>
    <text x="444" y="90" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">• <tspan fill="#58a6ff" font-weight="700">Coppie opposte (n=6):</tspan> 1↔4, 2↔5, 3↔6.</text>
    <text x="444" y="116" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">• Guardando il <tspan font-weight="700">centro</tspan> del tavolo:</text>
    <text x="456" y="136" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950">DESTRA = senso antiorario (da 1 verso 6)</text>
    <text x="456" y="156" font-family="system-ui, sans-serif" font-size="11" fill="#d2a8ff">SINISTRA = senso orario (da 1 verso 2)</text>
    <text x="444" y="184" font-family="system-ui, sans-serif" font-size="11.5" fill="#e3b341">• Fissa il 1° amico al posto 1 per</text>
    <text x="456" y="200" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">eliminare le 6 rotazioni equivalenti.</text>
  </svg>
  <div class="visual-caption">Figura 2 — Soluzione visiva dell'Esempio 2 attorno a un tavolo rotondo da $6$ posti: ogni diametro tratteggiato collega una coppia di persone esattamente di fronte.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere la destra dell'osservatore con la destra della persona seduta</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> mettere «alla destra di $A$» al posto $2$ quando $A$ siede in cima al foglio (posto $1$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $A$ guarda verso il centro del tavolo (verso il basso del foglio!), quindi la sua destra si trova alla <em>tua sinistra</em> (posto $6$, senso antiorario)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ruota mentalmente te stesso sedendoti sulla sedia di $A$ rivolto verso il centro, oppure ricorda la regola: <em>destra = antiorario, sinistra = orario</em>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sbagliare di $1$ nella formula «tra $A$ e $B$ ci sono $k$ persone»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> mettere $A$ al posto $2$ e $B$ al posto $4$ quando il testo dice «tra $A$ e $B$ ci sono $2$ persone».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> tra il posto $2$ e il posto $4$ c'è solo il posto $3$ ($1$ persona, non $2$!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> disegna sempre le caselle vuote: <code>[A | _ | _ | B]</code> $\implies$ differenza $= k + 1 = 3$ (posti $2$ e $5$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere «$A$ e $B$ sono vicini» con «$A$ è subito prima di $B$»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> considerare solo il blocco <code>[A–B]</code> dimenticando il caso simmetrico <code>[B–A]</code>.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'adiacenza è simmetrica; scartare <code>[B–A]</code> può farti perdere l'unica soluzione valida!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa le parentesi quadre <code>[A–B]</code> solo se l'ordine è esplicito, e le graffe <code>{A, B}</code> se entrambi gli ordini sono ammessi.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Fermarsi alla prima configurazione valida in un quesito «DEVE essere vero»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> trovare una disposizione che rispetta tutte le regole in cui $E$ è al $3^\circ$ posto e segnare subito «$E$ è necessariamente al $3^\circ$ posto».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se esiste una seconda configurazione valida in cui $E$ è al $4^\circ$ posto, l'affermazione è solo <em>possibile</em>, non necessaria!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> quando leggi «deve», «necessariamente», «certamente», prova sempre a spostare gli elementi liberi per verificare se la proprietà resiste in <em>tutte</em> le soluzioni.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Priorità vincoli:</strong> ancore rigide $\to$ blocchi di adiacenza $\to$ ordine relativo $\to$ esclusioni negative $\to$ condizionali (ricorda la contronominale!).</li>
    <li><strong>Separazione in fila:</strong> «$k$ elementi tra $A$ e $B$» equivale a $|p(B) - p(A)| = k + 1$.</li>
    <li><strong>Tavolo circolare:</strong> fissa il 1° elemento al posto $1$; con $n$ pari l'opposto dista $n/2$; guardando il centro, destra = antiorario e sinistra = orario.</li>
    <li><strong>Propagazione e ramificazione:</strong> dopo ogni piazzamento rileggi i vincoli collegati; se devi ipotizzare, parti dal vincolo con meno rami ($2$ casi) e usa il <em>backtracking</em>.</li>
    <li><strong>Verifica finale:</strong> controlla ogni vincolo del testo sulla soluzione trovata e distingui con attenzione domande con «<em>può</em>» da domande con «<em>deve</em>».</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Quattro libri ($M, F, C, S$) sono disposti su uno scaffale da sinistra ($1$) a destra ($4$): (1) $F$ è subito a destra di $M$; (2) $S$ non è in posizione $1$ né in posizione $4$; (3) $C$ è in posizione $1$. Determina l'unico ordine possibile.</p>`,
      answer: String.raw`<code>C | S | M | F</code> (1: $C$, 2: $S$, 3: $M$, 4: $F$).`,
      solution: String.raw`
<ol>
  <li>Ancora (3): <code>[ C | _ | _ | _ ]</code>.</li>
  <li>Da (2), $S \notin \{1, 4\}$, quindi $S \in \{2, 3\}$.</li>
  <li>Da (1), il blocco rigido <code>[M–F]</code> occupa due posti adiacenti liberi tra $\{2, 3, 4\}$: o <code>(2,3)</code> oppure <code>(3,4)</code>.</li>
  <li>Se fosse <code>(2,3)</code>, $S$ sarebbe costretto al posto $4$, violando (2).</li>
  <li>Dunque <code>[M–F] = (3,4)</code> e $S = 2$. Ordine unico: <strong><code>C | S | M | F</code></strong>.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Sei persone ($1$–$6$ in senso orario) siedono attorno a un tavolo rotondo. Si sa che $A$ è al posto $2$ e $B$ è al posto $5$. Determina: (a) se $A$ e $B$ sono seduti di fronte; (b) quale posto è immediatamente alla <em>destra</em> di $A$ (rivolti verso il centro).</p>`,
      answer: String.raw`(a) Sì ($2$ e $5$ sono opposti); (b) il posto $1$.`,
      solution: String.raw`
<ol>
  <li>Con $n = 6$ (pari), il posto di fronte a $i = 2$ è $2 + 6/2 = 2 + 3 = \mathbf{5}$, esattamente dove siede $B$. Quindi <strong>sì</strong>, sono di fronte.</li>
  <li>Guardando verso il centro dal posto $2$, la <em>destra</em> punta in senso <em>antiorario</em>: scendendo da $2$ di $1$ posizione arriviamo al posto <strong>$1$</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Cinque corsi (Algebra, Basi di dati, Chimica, Disegno, Elettronica) si tengono da lunedì ($1$) a venerdì ($5$), uno al giorno: (1) Chimica è mercoledì ($3$); (2) Algebra precede immediatamente Disegno; (3) Elettronica è in un giorno precedente a Basi di dati; (4) Elettronica non è lunedì ($1$). Determina l'unico calendario possibile.</p>`,
      answer: String.raw`<code>A | D | C | E | B</code> (Lun: Algebra, Mar: Disegno, Mer: Chimica, Gio: Elettronica, Ven: Basi di dati).`,
      solution: String.raw`
<ol>
  <li>Ancora (1): <code>C = 3</code> $\implies$ <code>[ _ | _ | C | _ | _ ]</code>.</li>
  <li>Blocco (2) <code>[A–D]</code>: occupa due giorni adiacenti liberi tra $\{1,2,4,5\}$, quindi le uniche due opzioni sono <code>(1,2)</code> oppure <code>(4,5)</code>.</li>
  <li><strong>Caso 1 (<code>[A–D] = (4,5)</code>):</strong> restano i giorni $1$ e $2$ per $E$ e $B$. Per (3) ($E \prec B$) occorrerebbe $E = 1$ e $B = 2$, ma ciò <strong>viola (4)</strong> ($E \neq 1$). Scartato!</li>
  <li><strong>Caso 2 (<code>[A–D] = (1,2)</code>):</strong> restano i giorni $4$ e $5$ per $E$ e $B$. Per (3) ($E \prec B$) si fissa <strong>$E = 4$</strong> e <strong>$B = 5$</strong>.</li>
  <li><strong>Verifica finale su <code>[ A | D | C | E | B ]</code>:</strong> (1) $C=3$ ✓; (2) $A=1$ subito prima di $D=2$ ✓; (3) $E=4 \lt B=5$ ✓; (4) $E=4 \neq 1$ ✓.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un team deve scegliere $3$ persone tra $\{A, B, C, D, E\}$ per una missione: (1) se si sceglie $A$, non si può scegliere $B$; (2) se si sceglie $C$, si deve scegliere anche $D$; (3) almeno uno tra $A$ ed $E$ deve essere scelto. Se <strong>$C$ è scelto</strong>, quali sono tutte le possibili terne valide?</p>`,
      answer: String.raw`$\{C, D, A\}$ e $\{C, D, E\}$.`,
      solution: String.raw`
<ol>
  <li>Poiché $C$ è scelto, per il vincolo (2) ($C \Rightarrow D$) è obbligatorio scegliere anche <strong>$D$</strong>.</li>
  <li>Abbiamo già $2$ membri ($\{C, D\}$) e dobbiamo scegliere esattamente $1$ terzo membro tra $\{A, B, E\}$.</li>
  <li>Testiamo le $3$ opzioni:
    <ul>
      <li><strong>Aggiungere $B$ ($\{C, D, B\}$):</strong> non contiene né $A$ né $E$, quindi <strong>viola (3)</strong>! Scartata.</li>
      <li><strong>Aggiungere $A$ ($\{C, D, A\}$):</strong> verifica (1) (manca $B$), (2) ($C$ e $D$ presenti), (3) ($A$ presente). <strong>Valida!</strong></li>
      <li><strong>Aggiungere $E$ ($\{C, D, E\}$):</strong> verifica (1) (manca $A$), (2) ($C$ e $D$ presenti), (3) ($E$ presente). <strong>Valida!</strong></li>
    </ul>
  </li>
  <li>Le uniche terne valide sono dunque <strong>$\{C, D, A\}$ e $\{C, D, E\}$</strong>.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Cinque studenti ($A, B, C, D, E$) arrivano al traguardo in posizioni tutte diverse (da $1^\circ$ a $5^\circ$): (1) $B$ arriva immediatamente dopo $A$; (2) $D$ arriva prima di $E$; (3) $C$ non è né $1^\circ$ né $5^\circ$; (4) $A$ è $1^\circ$ oppure $2^\circ$. Quale delle seguenti affermazioni è <strong>certamente falsa</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$B$ arriva $2^\circ$.` },
        { label: "B", text: String.raw`$C$ arriva $4^\circ$.` },
        { label: "C", text: String.raw`$D$ arriva $1^\circ$.` },
        { label: "D", text: String.raw`$E$ arriva $2^\circ$.` },
        { label: "E", text: String.raw`$A$ arriva $2^\circ$.` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Esaminiamo i due soli casi permessi da (4) e (1) per il blocco <code>[A–B]</code>:</p>
<ul>
  <li><strong>Caso 1 ($A = 1^\circ, B = 2^\circ$):</strong> il $2^\circ$ posto è già occupato da <strong>$B$</strong>, quindi $E$ non può essere $2^\circ$.</li>
  <li><strong>Caso 2 ($A = 2^\circ, B = 3^\circ$):</strong> il $2^\circ$ posto è già occupato da <strong>$A$</strong>, quindi $E$ non può essere $2^\circ$!</li>
</ul>
<p>In <em>entrambi</em> i casi possibili, il $2^\circ$ posto è occupato da $A$ o da $B$! Quindi <strong>«$E$ arriva $2^\circ$»</strong> (opzione <strong>D</strong>) è <strong>certamente falsa</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori (esibendo una configurazione valida per ciascuno):</strong>
  <ul>
    <li><strong>A ($B=2$):</strong> possibile in <code>[A | B | D | C | E]</code>.</li>
    <li><strong>B ($C=4$):</strong> possibile in <code>[A | B | D | C | E]</code>.</li>
    <li><strong>C ($D=1$):</strong> possibile in <code>[D | A | B | C | E]</code>.</li>
    <li><strong>E ($A=2$):</strong> possibile in <code>[D | A | B | C | E]</code>.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quattro amici ($P, Q, R, S$) siedono ai quattro lati di un tavolo quadrato (Nord, Est, Sud, Ovest, rivolti verso il centro): (1) $P$ siede a Nord; (2) $R$ siede di fronte a $Q$; (3) $S$ non siede alla destra di $P$. Chi siede a <strong>Est</strong>?</p>`,
      options: [
        { label: "A", text: "$P$" },
        { label: "B", text: "$Q$" },
        { label: "C", text: "$R$" },
        { label: "D", text: "$S$" },
        { label: "E", text: "Non è determinabile in modo univoco" }
      ],
      correctOption: "E",
      solution: String.raw`
<ol>
  <li>Ancora (1): $P$ è a <strong>Nord</strong> (rivolto verso il centro del tavolo, cioè verso Sud).</li>
  <li>La <em>destra</em> di $P$ guardando verso Sud punta verso <strong>Ovest</strong>.</li>
  <li>Poiché $R$ e $Q$ devono sedersi di fronte (vincolo 2) e Nord è occupato da $P$, l'unica coppia di lati opposti ancora libera è <strong>Est ↔ Ovest</strong>. Pertanto $\{R, Q\} = \{\text{Est}, \text{Ovest}\}$.</li>
  <li>Di conseguenza, <strong>$S$ è obbligato a sedersi a Sud</strong> (rispettando automaticamente il vincolo 3, poiché Sud non è alla destra di $P$).</li>
  <li>Restano però <strong>due</strong> configurazioni perfettamente valide che rispettano tutte e tre le regole: <code>(N:P, S:S, E:Q, O:R)</code> e <code>(N:P, S:S, E:R, O:Q)</code>. Quindi chi siede a Est <strong>non è determinabile in modo univoco</strong> (opzione <strong>E</strong>).</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($P$):</strong> impossibile, $P$ è fissato a Nord.</li>
    <li><strong>D ($S$):</strong> impossibile, $S$ è forzato a Sud (se stesse a Est, $R$ e $Q$ non potrebbero sedersi di fronte).</li>
    <li><strong>B ($Q$) e C ($R$):</strong> ciascuno è solo <em>possibile</em>, non determinato univocamente dai vincoli dati.</li>
  </ul>
</div>
`
    }
  ]
};
