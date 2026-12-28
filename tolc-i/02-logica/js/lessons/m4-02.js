window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-02"] = {
  id: "m4-02",
  sections: {
    intro: String.raw`
<p>Non sempre è possibile costruire direttamente la risposta di un quesito logico partendo dal nulla: in moltissimi casi del TOLC-I la via più rapida, pulita e sicura è la <strong>risoluzione per esclusione</strong>. Eliminare sistematicamente ciò che è impossibile restringe lo spazio delle ipotesi finché resta un unico superstite — che, se le premesse sono coerenti, deve necessariamente essere la risposta corretta.</p>
<p>Questa tecnica riunisce due strumenti straordinari: le <strong>griglie logiche di abbinamento</strong> ($\checkmark$ / $\times$) per associare persone a categorie diverse (città, mestieri, sport, colori) e il <strong>ragionamento per assurdo</strong> (<em>reductio ad absurdum</em>), oltre alla tattica d'esame di <strong>eliminazione strategica delle opzioni A–E</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Costruire e compilare senza errori <strong>griglie logiche di abbinamento</strong> a due o tre categorie applicando le regole automatiche di riga e colonna.</li>
  <li>Sfruttare la <strong>chiusura transitiva tra categorie</strong> (se $A = X$ e $X$ è legato a $Y$, allora $A$ è legato a $Y$; se $A \neq X$ e $X = Y$, allora $A \neq Y$).</li>
  <li>Impostare una <strong>dimostrazione per assurdo</strong> rigorosa (negare la tesi o testare un'ipotesi fino a produrre una contraddizione esplicita).</li>
  <li>Applicare l'<strong>eliminazione progressiva dei distrattori A–E</strong> controllando un vincolo alla volta per massimizzare la velocità nel TOLC-I.</li>
  <li>Riconoscere i casi in cui l'esclusione lascia più ipotesi valide (indeterminatezza) rispetto ai casi di <strong>unicità garantita</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Si utilizzano la negazione e le leggi di De Morgan (<a href="#lesson/m1-01">1.1</a>), i sillogismi disgiuntivi (<a href="#lesson/m1-02">1.2</a>), il controllo di coerenza (<a href="#lesson/m1-03">1.3</a>), le relazioni transitive (<a href="#lesson/m2-03">2.3</a>) e la propagazione dei vincoli (<a href="#lesson/m4-01">4.1</a>).</p>
`,
    theory: String.raw`
<h3>1. Il principio logico dell'esclusione</h3>
<p>Ogni problema risolto per esclusione poggia sul <strong>sillogismo disgiuntivo generalizzato</strong>: se sappiamo che la risposta appartiene a un insieme finito di candidati $\{H_1, H_2, \dots, H_k\}$ (almeno uno è vero!) e riusciamo a dimostrare che tutti tranne uno ($H_1, \dots, H_{j-1}, H_{j+1}, \dots, H_k$) violano almeno un vincolo o producono una contraddizione, allora $H_j$ è <strong>necessariamente vera</strong>.</p>
<p>Questo approccio ha un vantaggio pratico enorme: non serve costruire subito il modello completo del problema, basta avere la disciplina di <em>testare ciascuna ipotesi contro le regole più facili da smentire</em>.</p>

<h3>2. Griglie logiche di abbinamento ($\checkmark$ e $\times$)</h3>
<p>Quando il problema chiede di abbinare <em>corrispondenze biunivoche</em> (1-a-1) tra $n$ persone e $n$ attributi (es. $3$ studenti e $3$ corsi, oppure $3$ amici, $3$ città e $3$ sport), la rappresentazione ottimale è una <strong>griglia logica</strong> in cui segniamo:</p>
<ul>
  <li><span class="cell-ok">$\checkmark$</span> = abbinamento certamente <strong>vero</strong>.</li>
  <li><span class="cell-no">$\times$</span> = abbinamento certamente <strong>impossibile</strong>.</li>
</ul>
<p>Due regole automatiche trasformano la griglia in un motore deduttivo rapidissimo:</p>
<ol>
  <li><strong>Regola del $\checkmark$ (cancellazione istantanea):</strong> appena inserisci un $\checkmark$ in una cella, <em>riempi immediatamente con $\times$ tutte le altre celle della stessa riga e della stessa colonna</em> (all'interno di quella sotto-griglia).</li>
  <li><strong>Regola dell'ultimo superstite:</strong> appena una riga o una colonna di $n$ celle contiene già $n - 1$ simboli $\times$, l'unica cella rimasta vuota deve ricevere automaticamente un $\checkmark$!</li>
</ol>

<h3>3. Chiusura transitiva tra tre o più categorie</h3>
<p>Con $3$ categorie (es. Persona, Città, Sport) si disegna una <strong>griglia a L</strong> composta da tre sotto-griglie quadrate: Persona×Città, Persona×Sport e Città×Sport. Ogni volta che leghi due categorie, applica le due regole di trasferimento:</p>
<ul>
  <li><strong>Trasferimento positivo:</strong> se <code>(Alice = Torino)</code> e <code>(Torino ≠ Nuoto)</code>, allora immediatamente <code>(Alice ≠ Nuoto)</code>! Analogamente, se <code>(Elena = Roma)</code> e <code>(Roma = Tennis)</code>, allora <code>(Elena = Tennis)</code>.</li>
  <li><strong>Trasferimento per esclusione (negazione incrociata):</strong> se <code>(Davide = Milano)</code> e <code>(Davide ≠ Basket)</code>, allora <code>(Milano ≠ Basket)</code>! È proprio questa mossa a sbloccare i quesiti più intricati.</li>
</ul>

<h3>4. Il ragionamento per assurdo (reductio ad absurdum)</h3>
<p>La <strong>dimostrazione per assurdo</strong> è l'arma regina quando i vincoli diretti sembrano bloccati. Per dimostrare che un'ipotesi $H$ è falsa, la si assume <em>temporaneamente vera</em> e si deducono tutte le conseguenze forzate: se si raggiunge una contraddizione (ad esempio due persone allo stesso posto, oppure $p \land \neg p$, oppure una riga tutta di $\times$), allora l'ipotesi $H$ è <strong>impossibile</strong> e si può scrivere un $\times$ (oppure confermare $\neg H$).</p>

<h3>5. Eliminazione strategica delle opzioni A–E nel TOLC-I</h3>
<p>Nei quesiti a scelta multipla del TOLC-I, le $5$ opzioni A–E sono un regalo strategico: <strong>sfruttale come filtro!</strong> Non testare l'opzione A su tutti i vincoli e poi la B su tutti i vincoli (è lento!). Scegli invece il <strong>vincolo più semplice e tagliente</strong> (es. «$A$ non può stare vicino a $B$») e scorri rapidamente A, B, C, D, E cancellando in un colpo solo le $2$–$3$ opzioni che lo violano. Poi prendi il secondo vincolo più forte e applicalo solo alle $2$–$3$ superstiti. Spesso in $20$ secondi resta una sola opzione valida senza nemmeno aver ricostruito l'intero problema!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Corrispondenza biunivoca (biiezione)</div>
  <p>In una griglia logica $n \times n$ di abbinamento, la soluzione rappresenta una <strong>biiezione</strong> tra righe e colonne: ogni riga possiede <em>esattamente un</em> $\checkmark$ e ogni colonna possiede <em>esattamente un</em> $\checkmark$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Ragionamento per assurdo (<em>reductio ad absurdum</em>)</div>
  <p>Schema logico sempre valido: se assumendo vera una proposizione $H$ insieme alle premesse vere $\mathcal{P}$ si deduce una contraddizione $\bot$ (es. $q \land \neg q$), allora si conclude con certezza $\neg H$. Formalmente:</p>
  $$\big[(\mathcal{P} \land H) \Rightarrow \bot\big] \implies (\mathcal{P} \Rightarrow \neg H).$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Sillogismo disgiuntivo generalizzato (esclusione)</div>
  <p>Se vale la disgiunzione esaustiva $H_1 \lor H_2 \lor \dots \lor H_k$ e si dimostra $\neg H_i$ per ogni $i \neq j$, allora si deduce necessariamente $H_j$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Chiusura transitiva in una griglia multi-categoria</div>
  <p>Date tre categorie $P, C, S$ con abbinamenti biunivoci: se $p \in P$ è abbinato a $c \in C$ ($p = c$), allora per ogni $s \in S$ vale $(p = s \iff c = s)$ e $(p \neq s \iff c \neq s)$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Regole operative di compilazione e propagazione della griglia logica</div>
  <ol>
    <li><strong>Regola di biunivocità ($\checkmark \to \times$):</strong> un $\checkmark$ in $(r, c)$ implica $\times$ in tutte le altre celle della riga $r$ e della colonna $c$ della stessa sotto-griglia.</li>
    <li><strong>Regola dell'ultimo posto ($\times \to \checkmark$):</strong> se una riga o colonna contiene $n - 1$ simboli $\times$, la restante cella diventa $\checkmark$.</li>
    <li><strong>Copia delle righe/colonne identiche:</strong> quando $p = c$, copia ogni $\checkmark$ e $\times$ tra il profilo di $p$ e il profilo di $c$ rispetto alla terza categoria $S$.</li>
    <li><strong>Criterio di contraddizione:</strong> se una riga/colonna finisce con $n$ simboli $\times$ (nessuna cella disponibile), un'ipotesi fatta per tentativo va scartata subito!</li>
  </ol>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Situazione del problema</th>
        <th>Metodo di esclusione più rapido</th>
        <th>Attenzione critica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Abbinamento 1-a-1 di $n$ elementi con $2$–$3$ attributi</td>
        <td>Griglia logica ($\checkmark$ / $\times$) + chiusura transitiva</td>
        <td>Verificare che l'abbinamento sia davvero 1-a-1 (non «anche più di uno»)</td>
      </tr>
      <tr>
        <td>Domanda A–E con elenco di candidati/configurazioni</td>
        <td>Filtro per vincoli (un vincolo per volta su tutte le opzioni)</td>
        <td>Controllare almeno un secondo vincolo sull'ultima opzione se c'è fretta</td>
      </tr>
      <tr>
        <td>Poche ipotesi iniziali bloccate («$A$ oppure $B$»)</td>
        <td>Ragionamento per assurdo su ciascuna ipotesi</td>
        <td>Una contraddizione elimina <em>solo</em> l'ipotesi assunta per ultima</td>
      </tr>
      <tr>
        <td>Dimostrare «è impossibile che…»</td>
        <td>Assumi il contrario e deriva un urto contro le premesse</td>
        <td>Controlla se esiste davvero almeno una configurazione valida residua</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Validità logica del metodo per assurdo</div>
  <p>Vogliamo verificare che $\big[(H \Rightarrow (q \land \neg q))\big] \Rightarrow \neg H$ è una tautologia per qualsiasi coppia di valori di verità di $H$ e $q$:</p>
  <ol>
    <li>La contraddizione $q \land \neg q$ assume sempre il valore <strong>F</strong> (sia quando $q = V$ sia quando $q = F$).</li>
    <li>Pertanto la premessa $H \Rightarrow F$ è vera <strong>se e solo se $H$ è falsa</strong> (ricordiamo dalla lezione 1.1 che $V \Rightarrow F = F$ e $F \Rightarrow F = V$).</li>
    <li>Ogni volta che $H \Rightarrow F$ è vera, quindi, $\neg H$ è obbligatoriamente vera: è impossibile che la premessa sia vera e la conclusione falsa. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché l'eliminazione di $4$ opzioni A–E dimostra la $5^\text{a}$ (ipotesi di correttezza)</div>
  <p>In ogni quesito a scelta multipla ben posto del TOLC-I è garantita l'esistenza di una e una sola risposta corretta tra $\{A, B, C, D, E\}$, ossia vale la disgiunzione $A \lor B \lor C \lor D \lor E$. Se dimostriamo rigorosamente che quattro opzioni sono false (es. $\neg A, \neg B, \neg C, \neg E$), per applicazione ripetuta del <em>sillogismo disgiuntivo</em> segue inevitabilmente $D$. <strong>Cautela pratica:</strong> se il testo non dichiara il valore esatto, conviene sempre fare un controllo lampo sulla superstite $D$ per essere certi di non aver scartato per distrazione l'opzione giusta! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Griglia logica $3 \times 3$ di base</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Anna, Bruno e Clara scelgono tre maglie di colori diversi (Rosso, Verde, Blu): (1) Anna non sceglie il Rosso; (2) Bruno sceglie il Blu; (3) Clara non sceglie il Verde. Determina chi sceglie quale colore.</p>
    <ol class="step-list">
      <li>Segniamo nella griglia: <code>(Anna, Rosso) = ×</code>, <code>(Clara, Verde) = ×</code> e <code>(Bruno, Blu) = ✓</code>.</li>
      <li>Per la regola del $\checkmark$, tutta la colonna Blu (eccetto Bruno) e tutta la riga Bruno (eccetto Blu) ricevono <strong>$\times$</strong>: quindi <code>(Anna, Blu) = ×</code> e <code>(Clara, Blu) = ×</code>.</li>
      <li>Guardiamo la riga di <strong>Anna</strong>: Rosso = $\times$, Blu = $\times$ $\implies$ resta solo <strong>Verde = $\checkmark$</strong>!</li>
      <li>Per la regola del $\checkmark$, <code>(Clara, Verde)</code> è $\times$ (coerente con il vincolo 3!).</li>
      <li>Nella riga di <strong>Clara</strong> restano Verde = $\times$, Blu = $\times$ $\implies$ resta solo <strong>Rosso = $\checkmark$</strong>!</li>
      <li><strong>Soluzione unica:</strong> Anna = Verde, Bruno = Blu, Clara = Rosso.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Esclusione tramite ragionamento per assurdo</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Tre scatole chiuse ($1, 2, 3$) contengono esattamente una pallina d'oro in una sola scatola, e le altre due sono vuote. Ogni scatola reca una targhetta, ma <strong>una sola delle tre targhette è vera</strong>: Scatola $1$: «L'oro è qui»; Scatola $2$: «L'oro non è qui»; Scatola $3$: «L'oro non è nella scatola $1$». Dove si trova l'oro?</p>
    <ol class="step-list">
      <li>Essendoci solo $3$ posizioni possibili, testiamo ciascuna ipotesi contando quante targhette risultano vere:</li>
      <li><strong>Ipotesi «Oro in $1$»:</strong> Targhetta 1 = V («è qui»), Targhetta 2 = V («non è in 2»), Targhetta 3 = F («non è in 1»). Totale targhette vere = <strong>$2$</strong> $\neq 1$! <em>Assurdo — esclusa!</em></li>
      <li><strong>Ipotesi «Oro in $2$»:</strong> Targhetta 1 = F, Targhetta 2 = F, Targhetta 3 = V («non è in 1»). Totale targhette vere = <strong>$1$</strong>! <em>Coerente!</em></li>
      <li><strong>Ipotesi «Oro in $3$»:</strong> Targhetta 1 = F, Targhetta 2 = V, Targhetta 3 = V. Totale targhette vere = <strong>$2$</strong> $\neq 1$! <em>Assurdo — esclusa!</em></li>
      <li>Escluse $1$ e $3$, per unicità l'oro si trova necessariamente nella <strong>scatola $2$</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Eliminazione rapida per vincoli su opzioni A–E</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un codice di $4$ cifre distinte scelte tra $\{1, 2, 3, 4, 5\}$ rispetta: (1) la $1^\text{a}$ cifra è maggiore dell'ultima; (2) la somma delle due cifre centrali è $7$; (3) non contiene il $5$. Quale tra le seguenti opzioni può essere il codice: <code>A) 4251</code>, <code>B) 2341</code>, <code>C) 3251</code>, <code>D) 4523</code>, <code>E) 4132</code>? — Applichiamo il metodo filtro:</p>
    <ol class="step-list">
      <li><strong>Filtro 1 — Vincolo (3) «non contiene il 5» (il più veloce a occhio!):</strong> eliminiamo immediatamente <strong>A</strong> (<code>4251</code>), <strong>C</strong> (<code>3251</code>) e <strong>D</strong> (<code>4523</code>)!</li>
      <li>Restano solo <strong>B</strong> (<code>2341</code>) ed <strong>E</strong> (<code>4132</code>).</li>
      <li><strong>Filtro 2 — Vincolo (2) «somma delle due cifre centrali $= 7$»:</strong>
        <ul>
          <li>In <strong>B</strong> (<code>2 3 4 1</code>): centrali $3 + 4 = 7$ ✓!</li>
          <li>In <strong>E</strong> (<code>4 1 3 2</code>): centrali $1 + 3 = 4 \neq 7$ ✗! Eliminata <strong>E</strong>.</li>
        </ul>
      </li>
      <li><strong>Controllo finale sulla superstite B (<code>2341</code>):</strong> cifre distinte? Sì. $1^\text{a}$ ($2$) &gt; ultima ($1$)? Sì! Somma centrali $= 7$? Sì! Contiene $5$? No! Risposta certa in $10$ secondi: <strong>B</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Griglia logica 3x3 con propagazione automatica dei segni di spunta e di esclusione">
    <!-- Headers -->
    <g font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" text-anchor="middle">
      <rect x="64" y="28" width="110" height="40" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="119" y="53" fill="#9aa4b2">Amico \ Colore</text>

      <rect x="174" y="28" width="90" height="40" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="219" y="53" fill="#f78166">Rosso</text>

      <rect x="264" y="28" width="90" height="40" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="309" y="53" fill="#3fb950">Verde</text>

      <rect x="354" y="28" width="90" height="40" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="399" y="53" fill="#58a6ff">Blu</text>
    </g>

    <!-- Row 1: Anna -->
    <g text-anchor="middle">
      <rect x="64" y="68" width="110" height="44" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="119" y="95" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">Anna</text>

      <rect x="174" y="68" width="90" height="44" fill="rgba(247, 129, 102, 0.10)" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="219" y="96" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#f78166">×</text>

      <rect x="264" y="68" width="90" height="44" fill="rgba(63, 185, 80, 0.18)" stroke="#3fb950" stroke-width="2"></rect>
      <text x="309" y="96" font-family="ui-monospace, monospace" font-size="20" font-weight="700" fill="#3fb950">✓</text>

      <rect x="354" y="68" width="90" height="44" fill="rgba(247, 129, 102, 0.08)" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="399" y="96" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#f78166">×</text>
    </g>

    <!-- Row 2: Bruno -->
    <g text-anchor="middle">
      <rect x="64" y="112" width="110" height="44" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="119" y="139" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">Bruno</text>

      <rect x="174" y="112" width="90" height="44" fill="rgba(247, 129, 102, 0.08)" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="219" y="140" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#f78166">×</text>

      <rect x="264" y="112" width="90" height="44" fill="rgba(247, 129, 102, 0.08)" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="309" y="140" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#f78166">×</text>

      <rect x="354" y="112" width="90" height="44" fill="rgba(88, 166, 255, 0.22)" stroke="#58a6ff" stroke-width="2"></rect>
      <text x="399" y="140" font-family="ui-monospace, monospace" font-size="20" font-weight="700" fill="#58a6ff">✓</text>
    </g>

    <!-- Row 3: Clara -->
    <g text-anchor="middle">
      <rect x="64" y="156" width="110" height="44" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="119" y="183" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">Clara</text>

      <rect x="174" y="156" width="90" height="44" fill="rgba(63, 185, 80, 0.18)" stroke="#3fb950" stroke-width="2"></rect>
      <text x="219" y="184" font-family="ui-monospace, monospace" font-size="20" font-weight="700" fill="#3fb950">✓</text>

      <rect x="264" y="156" width="90" height="44" fill="rgba(247, 129, 102, 0.10)" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="309" y="184" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#f78166">×</text>

      <rect x="354" y="156" width="90" height="44" fill="rgba(247, 129, 102, 0.08)" stroke="#30363d" stroke-width="1.5"></rect>
      <text x="399" y="184" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#f78166">×</text>
    </g>

    <!-- Steps panel right -->
    <rect x="468" y="28" width="252" height="172" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="594" y="54" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Ordine di compilazione</text>
    <line x1="484" y1="64" x2="704" y2="64" stroke="#30363d" stroke-width="1"></line>
    <text x="486" y="88" font-family="system-ui, sans-serif" font-size="11.5" fill="#58a6ff">1. (Bruno, Blu) = ✓</text>
    <text x="486" y="108" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">→ × su riga Bruno e col. Blu</text>
    <text x="486" y="132" font-family="system-ui, sans-serif" font-size="11.5" fill="#f78166">2. (Anna, Rosso) = ×</text>
    <text x="486" y="152" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950">→ Anna ha 2 × ⇒ Verde = ✓!</text>
    <text x="486" y="176" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950">3. Ultima cella: Clara = Rosso ✓</text>
  </svg>
  <div class="visual-caption">Figura 1 — Griglia logica dell'Esempio 1: un singolo segno $\checkmark$ chiude immediatamente riga e colonna, innescando la deduzione a cascata per Anna e Clara.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 215" width="740" height="215" role="img" aria-label="Albero di eliminazione progressiva dei 4 distrattori nelle opzioni A-E">
    <!-- Top box: all 5 options -->
    <rect x="190" y="14" width="360" height="40" rx="8" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="370" y="39" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Spazio iniziale: { A, B, C, D, E }</text>

    <!-- Branch lines -->
    <line x1="250" y1="54" x2="90" y2="96" stroke="#f78166" stroke-width="1.6" stroke-dasharray="4,3"></line>
    <line x1="310" y1="54" x2="230" y2="96" stroke="#3fb950" stroke-width="2"></line>
    <line x1="370" y1="54" x2="370" y2="96" stroke="#f78166" stroke-width="1.6" stroke-dasharray="4,3"></line>
    <line x1="430" y1="54" x2="510" y2="96" stroke="#f78166" stroke-width="1.6" stroke-dasharray="4,3"></line>
    <line x1="490" y1="54" x2="650" y2="96" stroke="#e3b341" stroke-width="1.8"></line>

    <!-- Level 1 boxes -->
    <rect x="26" y="96" width="128" height="44" rx="6" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="1.6"></rect>
    <text x="90" y="115" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">A: 4251 ✗</text>
    <text x="90" y="131" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">contiene il 5</text>

    <rect x="166" y="96" width="128" height="44" rx="6" fill="rgba(63, 185, 80, 0.14)" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="230" y="115" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">B: 2341 (ok)</text>
    <text x="230" y="131" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">no 5 ✓</text>

    <rect x="306" y="96" width="128" height="44" rx="6" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="1.6"></rect>
    <text x="370" y="115" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">C: 3251 ✗</text>
    <text x="370" y="131" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">contiene il 5</text>

    <rect x="446" y="96" width="128" height="44" rx="6" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="1.6"></rect>
    <text x="510" y="115" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">D: 4523 ✗</text>
    <text x="510" y="131" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">contiene il 5</text>

    <rect x="586" y="96" width="128" height="44" rx="6" fill="rgba(227, 179, 65, 0.12)" stroke="#e3b341" stroke-width="1.6"></rect>
    <text x="650" y="115" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">E: 4132 (ok)</text>
    <text x="650" y="131" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">no 5 ✓</text>

    <!-- Level 2 filter -->
    <line x1="230" y1="140" x2="230" y2="164" stroke="#3fb950" stroke-width="2"></line>
    <line x1="650" y1="140" x2="650" y2="164" stroke="#f78166" stroke-width="1.6" stroke-dasharray="4,3"></line>

    <rect x="130" y="164" width="200" height="36" rx="6" fill="rgba(63, 185, 80, 0.24)" stroke="#3fb950" stroke-width="2.2"></rect>
    <text x="230" y="187" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">B: 3+4=7 ✓ — UNICA VALIDA!</text>

    <rect x="550" y="164" width="200" height="36" rx="6" fill="rgba(247, 129, 102, 0.14)" stroke="#f78166" stroke-width="1.6" transform="translate(-30,0)"></rect>
    <text x="620" y="187" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">E: 1+3=4 ≠ 7 ✗ (eliminata)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Strategia di eliminazione a filtri (Esempio 3): due soli passaggi tagliano istantaneamente $4$ distrattori lasciando l'unica risposta corretta (<strong>B</strong>).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare di barrare la colonna (o la riga) dopo un $\checkmark$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> segnare <code>(Anna, Fisica) = ✓</code> ma dimenticare di mettere $\times$ nelle altre celle della colonna «Fisica», assegnandola poi anche a Luca.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si viola la biunivocità e il problema diventa subito confuso e contraddittorio.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> fai diventare un riflesso automatico la sequenza «scrivo un $\checkmark$ $\to$ tiro immediatamente $\times$ su tutta la sua riga e colonna nella stessa sotto-griglia».</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Usare una griglia biunivoca su attributi non esclusivi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> riempire di $\times$ la riga di uno studente che «studia inglese», quando il testo <em>non</em> dice che ciascuno studia una sola lingua.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la regola $\checkmark \to \times$ vale solo se il testo garantisce una corrispondenza 1-a-1 («tre diversi», «ciascuno esattamente uno»).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> prima di disegnare la griglia, verifica sempre nel testo le parole «distinti», «differenti», «ciascuno uno», «ognuno un diverso…».</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scartare un'opzione per assurdo senza annullare gli effetti a cascata</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> fare un'ipotesi di prova dentro la griglia principale con la stessa penna, arrivare a un assurdo, ma dimenticare di cancellare un $\times$ dedotto durante il tentativo.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> i simboli «contaminati» dal ramo sbagliato distruggono anche la soluzione vera!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> segna le ipotesi provvisorie in un riquadro separato oppure usa un simbolo distinto (es. <code>?1</code>), cancellandole interamente in caso di assurdo.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Eliminare $4$ opzioni A–E senza verificare l'ultima superstite</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scartare distrattamente l'opzione giusta per una svista di lettura e cliccare senza controllo sull'ultima opzione rimasta.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> perdi una rete di sicurezza di appena $3$ secondi che cattura subito ogni eventuale svista.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> una volta rimasta una sola opzione, rileggi i vincoli controllandola direttamente prima di confermare.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Griglie logiche ($\checkmark$/$\times$):</strong> applica sempre le due regole automatiche ($\checkmark \to \times$ su riga e colonna; $n-1$ simboli $\times \to \checkmark$ sull'ultima cella).</li>
    <li><strong>Chiusura transitiva:</strong> con $3$ categorie usa la griglia a L; se $p = c$, copia ogni $\checkmark$ e $\times$ tra i loro profili verso la terza categoria.</li>
    <li><strong>Ragionamento per assurdo:</strong> assumi un'ipotesi in un riquadro separato; se produce una contraddizione, quell'ipotesi è certamente falsa ($\neg H$).</li>
    <li><strong>Eliminazione A–E:</strong> applica un vincolo alla volta (dal più tagliente al più debole) su tutte le opzioni rimaste, poi verifica l'ultima superstite.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Tre studenti (Marco, Sara, Luca) si iscrivono a tre laboratori diversi (Fisica, Chimica, Informatica): (1) Marco non sceglie Informatica; (2) Sara non sceglie né Chimica né Fisica; (3) Marco non sceglie Chimica. Ricostruisci la griglia e indica l'abbinamento completo.</p>`,
      answer: String.raw`Marco = Fisica, Sara = Informatica, Luca = Chimica.`,
      solution: String.raw`
<ol>
  <li>Da (2), Sara ha $\times$ su Chimica e $\times$ su Fisica $\implies$ per esclusione <strong>Sara = Informatica</strong> ($\checkmark$).</li>
  <li>Barrando la colonna Informatica (Marco e Luca = $\times$), restano liberi Fisica e Chimica per Marco e Luca.</li>
  <li>Da (3), Marco ha $\times$ su Chimica $\implies$ <strong>Marco = Fisica</strong> ($\checkmark$).</li>
  <li>L'ultima cella libera assegna <strong>Luca = Chimica</strong> ($\checkmark$).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Devi individuare l'unica opzione che soddisfa: (a) numero pari; (b) divisibile per $3$; (c) somma delle cifre maggiore di $10$. Elimina progressivamente le opzioni sbagliate tra: <code>A) 27</code>, <code>B) 44</code>, <code>C) 48</code>, <code>D) 63</code>, <code>E) 72</code>.</p>`,
      answer: String.raw`<strong>C ($48$)</strong>.`,
      solution: String.raw`
<p>Applichiamo i tre filtri in sequenza:</p>
<ol>
  <li><strong>Filtro (a) pari:</strong> elimina subito <strong>A</strong> ($27$) e <strong>D</strong> ($63$). Restano <code>B(44), C(48), E(72)</code>.</li>
  <li><strong>Filtro (b) divisibile per $3$:</strong> per $44$ la somma delle cifre è $4+4=8$ (non divisibile per $3$), quindi elimina <strong>B</strong> ($44$). Restano <code>C(48), E(72)</code>.</li>
  <li><strong>Filtro (c) somma delle cifre $\gt 10$:</strong> in <code>E(72)</code> la somma è $7+2=9 \le 10$ (eliminata!); in <code>C(48)</code> la somma è $4+8=12 \gt 10$ (valida!).</li>
  <li><strong>Verifica finale su C ($48$):</strong> pari ✓, $48 = 3 \cdot 16$ ✓, $4 + 8 = 12 \gt 10$ ✓. Unica risposta corretta: <strong>C ($48$)</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Tre amici (Alice, Davide, Elena) vivono in tre città diverse (Milano, Roma, Torino) e praticano tre sport diversi (Tennis, Nuoto, Basket). Si sa che: (1) Alice vive a Torino; (2) Davide non gioca a Basket e non vive a Roma; (3) chi vive a Roma gioca a Tennis; (4) Alice non fa Nuoto. Completa l'abbinamento completo usando la chiusura transitiva.</p>`,
      answer: String.raw`Alice: Torino, Basket; Davide: Milano, Nuoto; Elena: Roma, Tennis.`,
      solution: String.raw`
<ol>
  <li><strong>Città:</strong> Alice = Torino (1). Davide $\neq$ Torino (già di Alice) e Davide $\neq$ Roma (2) $\implies$ <strong>Davide = Milano</strong>. Quindi resta <strong>Elena = Roma</strong>.</li>
  <li><strong>Chiusura transitiva (3):</strong> poiché Elena = Roma e Roma = Tennis $\implies$ <strong>Elena = Tennis</strong>!</li>
  <li><strong>Sport residui per Alice e Davide:</strong> $\{ \text{Nuoto}, \text{Basket} \}$.</li>
  <li>Da (4), Alice $\neq$ Nuoto $\implies$ <strong>Alice = Basket</strong>, e di conseguenza <strong>Davide = Nuoto</strong>.</li>
  <li><em>Verifica:</em> (1) Alice Torino ✓; (2) Davide Nuoto ($\neq$ Basket) e Milano ($\neq$ Roma) ✓; (3) Elena Roma Tennis ✓; (4) Alice Basket ($\neq$ Nuoto) ✓.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Dimostra <strong>per assurdo</strong> la seguente affermazione: <em>«Non esiste alcun numero intero $n$ tale che $n^2$ sia pari e $n$ sia dispari»</em> (ossia, se $n^2$ è pari allora $n$ è pari).</p>`,
      answer: String.raw`Dimostrazione completata tramite contraddizione parità ($n = 2k+1 \implies n^2 = 2(2k^2+2k)+1$ dispari).`,
      solution: String.raw`
<ol>
  <li><strong>Ipotesi per assurdo ($H$):</strong> supponiamo esista un intero $n$ tale che $n^2$ sia pari <em>e</em> $n$ sia dispari.</li>
  <li>Poiché $n$ è dispari, esiste un intero $k$ tale che $n = 2k + 1$.</li>
  <li>Eleviamo al quadrato:
  $$n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1.$$</li>
  <li>Questa espressione ha la forma $2m + 1$ (con $m = 2k^2 + 2k \in \mathbb{Z}$), quindi $n^2$ è <strong>dispari</strong>.</li>
  <li><strong>Contraddizione:</strong> $n^2$ dovrebbe essere contemporaneamente pari (ipotesi) e dispari (conseguenza). Dunque l'ipotesi per assurdo è falsa: se $n^2$ è pari, necessariamente anche $n$ è pari. $\square$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quattro amiche (Giulia, Marta, Irene, Sara) scelgono quattro strumenti diversi (pianoforte, chitarra, violino, flauto): (1) Giulia non suona né la chitarra né il violino; (2) Marta suona il flauto oppure la chitarra; (3) Irene suona il pianoforte; (4) Sara non suona il flauto. Chi suona la <strong>chitarra</strong>?</p>`,
      options: [
        { label: "A", text: "Giulia" },
        { label: "B", text: "Marta" },
        { label: "C", text: "Irene" },
        { label: "D", text: "Sara" },
        { label: "E", text: "Non è determinabile" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Procediamo per esclusione riga per riga e colonna per colonna:</p>
<ol>
  <li>Da (3): <strong>Irene = pianoforte</strong> ($\checkmark$). Nessun'altra può suonare il pianoforte.</li>
  <li>Guardiamo <strong>Giulia</strong>: non chitarra (1), non violino (1), non pianoforte (assegnato a Irene) $\implies$ unica scelta rimasta: <strong>Giulia = flauto</strong> ($\checkmark$).</li>
  <li>Guardiamo <strong>Marta</strong> (vincolo 2: flauto oppure chitarra): poiché il flauto è già stato assegnato a Giulia, per esclusione <strong>Marta = chitarra</strong> ($\checkmark$).</li>
  <li>Ultima cella rimasta: <strong>Sara = violino</strong> ($\checkmark$).</li>
  <li><strong>Verifica finale di tutti i vincoli:</strong> (1) Giulia flauto ✓; (2) Marta chitarra ✓; (3) Irene pianoforte ✓; (4) Sara violino ($\neq$ flauto) ✓.</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (Giulia):</strong> esclusa direttamente dal vincolo (1).</li>
    <li><strong>C (Irene):</strong> suona certamente il pianoforte per il vincolo (3).</li>
    <li><strong>D (Sara):</strong> è forzata al violino una volta assegnati pianoforte, flauto e chitarra.</li>
    <li><strong>E:</strong> errata perché tutti e quattro gli abbinamenti risultano univocamente determinati.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una sola tra le seguenti cinque parole rispetta contemporaneamente tutte e tre le condizioni: (1) ha un numero <em>dispari</em> di lettere; (2) contiene esattamente <em>due</em> vocali distinte (non importa quante volte ripetute); (3) inizia e finisce con la <em>stessa</em> lettera. Quale?</p>`,
      options: [
        { label: "A", text: "<code>ANELLO</code>" },
        { label: "B", text: "<code>OPERA</code>" },
        { label: "C", text: "<code>ALABASTRO</code>" },
        { label: "D", text: "<code>ESAME</code>" },
        { label: "E", text: "<code>ARABA</code>" }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Applichiamo il metodo di <strong>eliminazione a filtri</strong> (un vincolo alla volta!):</p>
<ol>
  <li><strong>Filtro 1 — Inizia e finisce con la stessa lettera (il più veloce a occhio!):</strong>
    <ul>
      <li><code>A) ANELLO</code> (A ≠ O) $\to$ <strong>eliminata</strong>!</li>
      <li><code>B) OPERA</code> (O ≠ A) $\to$ <strong>eliminata</strong>!</li>
      <li><code>C) ALABASTRO</code> (A ≠ O) $\to$ <strong>eliminata</strong>!</li>
      <li>Restano solo <code>D) ESAME</code> (E = E ✓) ed <code>E) ARABA</code> (A = A ✓).</li>
    </ul>
  </li>
  <li><strong>Filtro 2 — Esattamente due vocali <em>distinte</em>:</strong>
    <ul>
      <li><code>E) ARABA</code>: vocali presenti $= \{\text{A}\}$ (una sola vocale distinta!) $\to$ <strong>eliminata</strong>!</li>
      <li><code>D) ESAME</code>: vocali presenti $= \{\text{E}, \text{A}\}$ (esattamente $2$ vocali distinte!) $\to$ ✓.</li>
    </ul>
  </li>
  <li><strong>Verifica finale su D (<code>ESAME</code>):</strong> lunghezza $= 5$ (dispari ✓), vocali distinte $= \{\text{E}, \text{A}\}$ ($2$ ✓), inizia e finisce con <code>E</code> (✓). Risposta corretta: <strong>D</strong>.</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A, B, C:</strong> falliscono immediatamente il filtro (3) (prima e ultima lettera diverse).</li>
    <li><strong>E (<code>ARABA</code>):</strong> ha lunghezza dispari ($5$) e stessa iniziale/finale (<code>A</code>), ma solo una vocale distinta (<code>A</code>) anziché due.</li>
  </ul>
</div>
`
    }
  ]
};
