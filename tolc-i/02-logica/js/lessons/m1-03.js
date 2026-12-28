window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-03"] = {
  id: "m1-03",
  sections: {
    intro: String.raw`
<p>Saper <strong>valutare la correttezza di un'affermazione</strong> significa saper rispondere con rigore a tre domande tipiche del TOLC-I: <em>«Questa deduzione è logicamente valida?»</em>, <em>«Quale caso smentisce la regola enunciata?»</em> e <em>«Alla luce dei dati, l'affermazione è necessariamente vera, necessariamente falsa oppure indeterminata?»</em>.</p>
<p>Molti studenti perdono punti preziosi perché giudicano un'affermazione in base alla sua plausibilità nella vita reale (verità empirica) oppure perché confondono «non dimostrato vero» con «dimostrato falso». Questa lezione costruisce un protocollo di verifica infallibile basato sul <strong>controesempio</strong>, sul riconoscimento delle <strong>fallacie formali</strong> e sul controllo di <strong>coerenza</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere nettamente tra <strong>verità fattuale</strong> delle singole frasi e <strong>validità formale</strong> di un ragionamento (o fondatezza).</li>
  <li>Usare il <strong>metodo del controesempio</strong> per confutare rapidamente regole universali ($\forall$) e implicazioni ($p \Rightarrow q$).</li>
  <li>Riconoscere a colpo d'occhio le due grandi <strong>fallacie formali dell'implicazione</strong>: affermazione del conseguente e negazione dell'antecedente.</li>
  <li>Classificare correttamente un'affermazione come <strong>necessariamente vera</strong>, <strong>necessariamente falsa</strong> o <strong>indeterminata (possibile)</strong> rispetto alle premesse date.</li>
  <li>Verificare la <strong>coerenza</strong> di un insieme di affermazioni e individuare coppie contraddittorie.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Sono richiamati la negazione dell'implicazione $\neg(p \Rightarrow q) \equiv p \land \neg q$ da <a href="#lesson/m1-01">1.1</a> e le regole deduttive (<em>modus ponens</em>, <em>modus tollens</em>) insieme ai quantificatori da <a href="#lesson/m1-02">1.2</a>.</p>
`,
    theory: String.raw`
<h3>1. Validità logica vs verità fattuale</h3>
<p>In logica esistono due piani distinti che non vanno mai sovrapposti:</p>
<ul>
  <li>La <strong>verità (o falsità) fattuale</strong> riguarda il contenuto di una singola proposizione rispetto al mondo reale («Roma è in Francia» è fattualmente falsa; «$2 + 2 = 4$» è fattualmente vera).</li>
  <li>La <strong>validità logica</strong> riguarda la <em>struttura</em> del legame tra premesse e conclusione: un argomento è valido se, <em>qualora</em> le premesse fossero tutte vere, la conclusione dovrebbe <em>obbligatoriamente</em> essere vera.</li>
</ul>
<p>Un argomento può essere <strong>valido con premesse false e conclusione falsa</strong> (es. «Tutti i pesci volano; i tonni sono pesci; quindi i tonni volano»), oppure <strong>valido con premesse false e conclusione vera</strong>, oppure <strong>non valido con tutte le frasi fattualmente vere</strong> (es. «Parigi è in Europa; il Po è in Italia; quindi $3$ è dispari»). Un argomento si dice <strong>fondato</strong> (<em>sound</em>) solo quando è contemporaneamente <em>valido</em> e ha <em>tutte le premesse vere</em>.</p>

<h3>2. Il metodo del controesempio (e il test di Wason)</h3>
<p>Per <em>dimostrare</em> un'affermazione universale («Tutti i numeri primi maggiori di $2$ sono dispari») occorre un ragionamento generale che copra infiniti casi. Per <em>confutarla</em>, invece, basta esibire <strong>un unico controesempio</strong>: un singolo oggetto che soddisfa tutte le ipotesi della regola ma viola la tesi.</p>
<p>Una famosa applicazione psicologica e logica è il <strong>compito di selezione di Wason</strong>: davanti a $4$ carte che mostrano rispettivamente una vocale (es. <code>A</code>), una consonante (es. <code>K</code>), un numero pari (es. <code>4</code>) e un numero dispari (es. <code>7</code>), vogliamo verificare la regola <em>«Se una carta ha una vocale su un lato, allora ha un numero pari sull'altro lato»</em> ($V \Rightarrow P$). Quali carte occorre voltare <em>al minimo</em>? La risposta corretta è <strong>solo <code>A</code> e <code>7</code></strong>: su <code>A</code> ($V$) dobbiamo accertarci che non ci sia un dispari ($\neg P$); su <code>7</code> ($\neg P$) dobbiamo accertarci che non ci sia una vocale ($V$). Le carte <code>K</code> ($\neg V$) e <code>4</code> ($P$) sono irrilevanti perché l'implicazione è vera qualunque cosa ci sia dietro!</p>

<h3>3. Le fallacie formali dell'implicazione</h3>
<p>Una <strong>fallacia formale</strong> è uno schema di ragionamento che <em>sembra</em> convincente ma ammette controesempi, cioè permette di passare da premesse vere a una conclusione falsa. Sapendo che $p \Rightarrow q$ è vera, commettiamo due errori classici:</p>
<ul>
  <li><strong>Affermazione del conseguente:</strong> osservare $q$ vera e concludere $p$ vera. Esempio: «Se si rompe il fusibile, la luce è spenta. La luce è spenta, quindi si è rotto il fusibile» (falso: potrebbe esserci un blackout o l'interruttore abbassato).</li>
  <li><strong>Negazione dell'antecedente:</strong> osservare $\neg p$ e concludere $\neg q$. Esempio: «Se si rompe il fusibile, la luce è spenta. Il fusibile è integro, quindi la luce è accesa» (falso: per lo stesso motivo!).</li>
</ul>

<h3>4. La tricotomia: Necessariamente vero / Necessariamente falso / Indeterminato</h3>
<p>Uno dei formati più frequenti nel TOLC-I è valutare un'affermazione $H$ dato un insieme di premesse $\mathcal{P}$:</p>
<ul>
  <li><strong>Necessariamente vera</strong> (valida / certa): $H$ è vera in <em>tutti</em> i modelli che soddisfano $\mathcal{P}$ (cioè $\mathcal{P} \land \neg H$ è una contraddizione).</li>
  <li><strong>Necessariamente falsa</strong> (impossibile / contraddittoria con $\mathcal{P}$): $H$ è falsa in <em>tutti</em> i modelli che soddisfano $\mathcal{P}$ (cioè $\mathcal{P} \land H$ è una contraddizione).</li>
  <li><strong>Indeterminata</strong> (possibile ma non necessaria): esiste <em>almeno un</em> modello di $\mathcal{P}$ in cui $H$ è vera <em>e almeno un</em> modello di $\mathcal{P}$ in cui $H$ è falsa.</li>
</ul>
<p>Per evitare errori, ricordati sempre: esibire un solo caso in cui $H$ è vera dimostra solo che $H$ <em>non è necessariamente falsa</em>, non che sia necessariamente vera! Per classificarla come indeterminata servono due esempi: uno favorevole e uno contrario.</p>

<h3>5. Coerenza logica e contraddizione</h3>
<p>Un sistema di affermazioni $\mathcal{P} = \{P_1, P_2, \dots, P_k\}$ si dice <strong>coerente</strong> (o consistente) se esiste almeno uno scenario in cui tutte le affermazioni sono simultaneamente vere. Si dice <strong>incoerente</strong> se contiene una contraddizione (esplicita, come $p$ e $\neg p$, oppure nascosta dopo una catena deduttiva, come $p \Rightarrow q$, $p$ e $\neg q$). Se un sistema è incoerente, dal punto di vista classico non ammette alcuna realtà valida e occorre individuare quale affermazione scartare o modificare.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Argomento valido vs fondato</div>
  <p>Un argomento è <strong>deduttivamente valido</strong> se è impossibile che tutte le sue premesse siano vere e la sua conclusione sia falsa. Un argomento è <strong>fondato</strong> (<em>sound</em>) se è valido <em>e</em> tutte le sue premesse sono effettivamente vere nella realtà.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Controesempio</div>
  <p>Un <strong>controesempio</strong> rispetto a un'affermazione universale $\forall x\,(P(x) \Rightarrow Q(x))$ è un singolo elemento $x_0$ del dominio tale che $P(x_0)$ è <strong>vera</strong> e $Q(x_0)$ è <strong>falsa</strong>. Esso basta da solo a dimostrare la falsità dell'intera affermazione.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Affermazione necessaria, impossibile e indeterminata</div>
  <p>Dato un insieme coerente di premesse $\mathcal{P}$ e un'affermazione $H$:</p>
  <ul>
    <li>$H$ è <strong>necessariamente vera</strong> se in ogni scenario compatibile con $\mathcal{P}$, $H$ è vera.</li>
    <li>$H$ è <strong>necessariamente falsa</strong> se in ogni scenario compatibile con $\mathcal{P}$, $H$ è falsa.</li>
    <li>$H$ è <strong>indeterminata</strong> (o contingente rispetto a $\mathcal{P}$) se esistono sia uno scenario compatibile in cui $H$ è vera sia uno scenario compatibile in cui $H$ è falsa.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Coerenza di un insieme di affermazioni</div>
  <p>Un insieme di proposizioni $\{P_1, \dots, P_n\}$ è <strong>coerente</strong> (soddisfacibile) se esiste almeno un'assegnazione di valori di verità (o uno scenario) in cui tutte risultano vere simultaneamente; altrimenti è <strong>incoerente</strong> (contraddittorio).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Tavola di confronto: regole valide vs fallacie dell'implicazione</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Schema</th>
          <th>Premesse</th>
          <th>Conclusione pretesa</th>
          <th>Stato logico</th>
          <th>Controesempio (caso che invalida)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Modus ponens</strong></td>
          <td>$p \Rightarrow q$, $p$</td>
          <td>$q$</td>
          <td><span class="cell-ok">Valido</span></td>
          <td>Nessuno</td>
        </tr>
        <tr>
          <td><strong>Modus tollens</strong></td>
          <td>$p \Rightarrow q$, $\neg q$</td>
          <td>$\neg p$</td>
          <td><span class="cell-ok">Valido</span></td>
          <td>Nessuno</td>
        </tr>
        <tr>
          <td><strong>Affermazione del conseguente</strong></td>
          <td>$p \Rightarrow q$, $q$</td>
          <td>$p$</td>
          <td><span class="cell-no">Fallacia</span></td>
          <td>$p = F,\; q = V$</td>
        </tr>
        <tr>
          <td><strong>Negazione dell'antecedente</strong></td>
          <td>$p \Rightarrow q$, $\neg p$</td>
          <td>$\neg q$</td>
          <td><span class="cell-no">Fallacia</span></td>
          <td>$p = F,\; q = V$</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Criterio operativo di confutazione e verifica</div>
  <ul>
    <li><strong>Per confutare $\forall x\,(P(x) \Rightarrow Q(x))$:</strong> trova <em>un solo</em> $x_0$ con $P(x_0) = V$ e $Q(x_0) = F$.</li>
    <li><strong>Per confutare $p \Rightarrow q$ su casi (tipo Wason):</strong> controlla esclusivamente i casi in cui <strong>$p$ è vera</strong> e i casi in cui <strong>$q$ è falsa</strong>.</li>
    <li><strong>Per confutare un'affermazione disgiuntiva $A \lor B$:</strong> devi trovare un caso in cui sono false <em>entrambe</em> ($A = F$ e $B = F$).</li>
    <li><strong>Per confutare una congiunzione $A \land B$:</strong> basta trovare un caso in cui è falsa <em>almeno una</em> delle due ($A = F$ oppure $B = F$).</li>
  </ul>
</div>

<div class="note-box">
  <strong>Principio di asimmetria tra conferma e smentita:</strong> per gli enunciati universali («tutti», «sempre», «ogni», «se… allora») mille esempi favorevoli non dimostrano mai la verità, mentre un singolo controesempio dimostra definitivamente la falsità. Al contrario, per gli enunciati esistenziali («esiste almeno un», «qualche», «c'è») un singolo esempio favorevole dimostra la verità, mentre per smentirli occorre controllare tutti i casi.
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Invalidità formale di «Affermazione del conseguente» e «Negazione dell'antecedente»</div>
  <p>Consideriamo lo stesso singolo controesempio: assegniamo $p = F$ e $q = V$.</p>
  <ol>
    <li>Il valore dell'implicazione $p \Rightarrow q$ è $F \Rightarrow V =$ <strong>V</strong>.</li>
    <li><strong>Test su affermazione del conseguente:</strong> le premesse $p \Rightarrow q$ (V) e $q$ (V) sono entrambe vere, ma la conclusione $p$ (F) è falsa. Dunque lo schema è non valido.</li>
    <li><strong>Test su negazione dell'antecedente:</strong> le premesse $p \Rightarrow q$ (V) e $\neg p$ (V) sono entrambe vere, ma la conclusione $\neg q$ (F) è falsa. Dunque anche questo schema è non valido. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché nel test di Wason vanno controllate solo le carte $p$ e $\neg q$</div>
  <p>Sia $R \equiv (p \Rightarrow q)$ la regola da verificare su una carta che mostra un solo lato. Per ogni tipo di lato visibile controlliamo se il lato nascosto può rendere $R$ falsa:</p>
  <ul>
    <li><strong>Carta che mostra $p$ (V):</strong> se sul retro c'è $\neg q$ (F), allora $R$ diventa $V \Rightarrow F = F$ (violata!). Quindi va <strong>obbligatoriamente voltata</strong>.</li>
    <li><strong>Carta che mostra $\neg p$ (F):</strong> qualunque valore ci sia sul retro ($q$ o $\neg q$), $F \Rightarrow ?$ è sempre vera. Quindi è <strong>inutile voltarla</strong>.</li>
    <li><strong>Carta che mostra $q$ (V):</strong> qualunque valore ci sia sul retro ($p$ o $\neg p$), $? \Rightarrow V$ è sempre vera. Quindi è <strong>inutile voltarla</strong>.</li>
    <li><strong>Carta che mostra $\neg q$ (F):</strong> se sul retro c'è $p$ (V), allora $R$ diventa $V \Rightarrow F = F$ (violata!). Quindi va <strong>obbligatoriamente voltata</strong>.</li>
  </ul>
  <p>Ne segue che l'insieme minimo e sufficiente di carte da girare è esattamente $\{p, \neg q\}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Confutare un'affermazione matematica con un controesempio</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un compagno afferma: <em>«Per ogni numero reale $x \neq 0$, il numero $x^2$ è strettamente maggiore di $x$»</em>. L'affermazione è vera o falsa? Motiva con rigore.</p>
    <ol class="step-list">
      <li>L'affermazione è universale: $\forall x \in \mathbb{R} \setminus \{0\},\; x^2 \gt x$.</li>
      <li>Provare valori come $x = 2$ ($4 \gt 2$), $x = 5$ ($25 \gt 5$) o $x = -3$ ($9 \gt -3$) <em>non dimostra nulla</em>: sono solo esempi favorevoli.</li>
      <li>Cerchiamo un controesempio nell'intervallo tra $0$ e $1$, dove elevare al quadrato rimpicciolisce il numero! Poniamo $x = \dfrac{1}{2}$ (che soddisfa l'ipotesi $x \neq 0$).</li>
      <li>Calcoliamo: $x^2 = \dfrac{1}{4} = 0{,}25$, che <strong>non</strong> è maggiore di $x = 0{,}5$. (Anche $x = 1$ è un controesempio valido: $1^2 = 1 \not\gt 1$.)</li>
      <li>Conclusione: l'affermazione è <strong>falsa</strong>, confutata da $x = \frac{1}{2}$ (o $x = 1$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Classificare Vero / Falso / Indeterminato</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Si sa che: (1) «Tutti gli iscritti al torneo sanno giocare a scacchi»; (2) «Elena non sa giocare a scacchi»; (3) «Giorgio sa giocare a scacchi». Classifica ciascuna affermazione come <em>Necessariamente vera</em>, <em>Necessariamente falsa</em> o <em>Indeterminata</em>:</p>
    <ol>
      <li>$H_1$: «Elena è iscritta al torneo».</li>
      <li>$H_2$: «Giorgio è iscritto al torneo».</li>
      <li>$H_3$: «Giorgio non è iscritto al torneo oppure sa giocare a scacchi».</li>
    </ol>
    <ol class="step-list">
      <li>La regola (1) è $T \Rightarrow S$ (iscritto $\Rightarrow$ scacchi).</li>
      <li><strong>$H_1$ («Elena è iscritta»):</strong> da $T \Rightarrow S$ e $\neg S$ (Elena non sa giocare), per <em>modus tollens</em> segue $\neg T$. Quindi $H_1$ è <strong>necessariamente falsa</strong>.</li>
      <li><strong>$H_2$ («Giorgio è iscritto»):</strong> su Giorgio conosciamo $S$ (il conseguente). Affermare $T$ sarebbe la fallacia dell'affermazione del conseguente: Giorgio può saper giocare senza essere iscritto ($S = V, T = F$), oppure può essere iscritto ($S = V, T = V$). Entrambi gli scenari rispettano (1)-(3). Quindi $H_2$ è <strong>indeterminata</strong>.</li>
      <li><strong>$H_3$ («Giorgio non è iscritto oppure sa giocare»):</strong> è una disgiunzione $\neg T \lor S$. Poiché la seconda parte $S$ è vera per ipotesi (3), l'intera disgiunzione è vera indipendentemente dal fatto che Giorgio sia iscritto o meno. Quindi $H_3$ è <strong>necessariamente vera</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Verifica di una regola in stile Wason</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un ufficio vale il cartello: <em>«Ogni pratica contrassegnata come URGENTE deve avere il timbro ROSSO»</em>. Sul tavolo ci sono quattro fascicoli, di cui vedi un solo dettaglio: (1) fascicolo etichettato <code>URGENTE</code>; (2) fascicolo etichettato <code>ORDINARIA</code>; (3) fascicolo con timbro <code>ROSSO</code>; (4) fascicolo con timbro <code>BLU</code> (non rosso). Quale insieme <strong>minimo</strong> di fascicoli devi aprire/controllare per essere sicuro che la regola non sia stata violata?</p>
    <ol class="step-list">
      <li>Formalizziamo la regola come implicazione: $U \Rightarrow R$ («se urgente, allora timbro rosso»).</li>
      <li>La regola viene violata esclusivamente se esiste un fascicolo con $U = V$ <strong>e</strong> $R = F$ (urgente senza timbro rosso).</li>
      <li>Esaminiamo i $4$ fascicoli:
        <ul>
          <li>(1) <code>URGENTE</code> ($U = V$): <strong>da controllare</strong> per verificare che il timbro sia rosso.</li>
          <li>(2) <code>ORDINARIA</code> ($U = F$): inutile controllare; la regola non vieta alle pratiche ordinarie di avere il timbro rosso o blu.</li>
          <li>(3) Timbro <code>ROSSO</code> ($R = V$): inutile controllare; che sia urgente o ordinaria, la regola è rispettata.</li>
          <li>(4) Timbro <code>BLU</code> ($R = F$): <strong>da controllare</strong> per verificare che non sia etichettata <code>URGENTE</code>.</li>
        </ul>
      </li>
      <li>Conclusione: bisogna controllare esattamente i fascicoli <strong>(1) e (4)</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Mappa di confronto tra regole deduttive valide e fallacie formali dell'implicazione">
    <!-- Top Header Rule -->
    <rect x="245" y="14" width="250" height="44" rx="8" fill="#1c2128" stroke="#c9d1d9" stroke-width="1.8"></rect>
    <text x="370" y="34" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Premessa fissa (regola vera)</text>
    <text x="370" y="50" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">p ⇒ q</text>

    <!-- Branch lines -->
    <line x1="295" y1="58" x2="96" y2="96" stroke="#3fb950" stroke-width="1.8"></line>
    <line x1="345" y1="58" x2="278" y2="96" stroke="#3fb950" stroke-width="1.8"></line>
    <line x1="395" y1="58" x2="462" y2="96" stroke="#f78166" stroke-width="1.8" stroke-dasharray="5,3"></line>
    <line x1="445" y1="58" x2="644" y2="96" stroke="#f78166" stroke-width="1.8" stroke-dasharray="5,3"></line>

    <!-- Box 1: MP -->
    <rect x="14" y="96" width="166" height="114" rx="8" fill="rgba(63, 185, 80, 0.11)" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="97" y="118" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">MODUS PONENS ✓</text>
    <text x="97" y="142" font-family="ui-monospace, monospace" font-size="13" fill="#e6edf3" text-anchor="middle">osservo: p</text>
    <line x1="42" y1="154" x2="152" y2="154" stroke="#3fb950" stroke-width="1.2"></line>
    <text x="97" y="176" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">deduco: q</text>
    <text x="97" y="198" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Sempre valido</text>

    <!-- Box 2: MT -->
    <rect x="196" y="96" width="166" height="114" rx="8" fill="rgba(63, 185, 80, 0.11)" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="279" y="118" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">MODUS TOLLENS ✓</text>
    <text x="279" y="142" font-family="ui-monospace, monospace" font-size="13" fill="#e6edf3" text-anchor="middle">osservo: ¬q</text>
    <line x1="224" y1="154" x2="334" y2="154" stroke="#3fb950" stroke-width="1.2"></line>
    <text x="279" y="176" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">deduco: ¬p</text>
    <text x="279" y="198" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Sempre valido</text>

    <!-- Box 3: Affermazione conseguente -->
    <rect x="378" y="96" width="166" height="114" rx="8" fill="rgba(247, 129, 102, 0.11)" stroke="#f78166" stroke-width="1.8"></rect>
    <text x="461" y="118" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">AFFERM. CONSEGUENTE ✗</text>
    <text x="461" y="142" font-family="ui-monospace, monospace" font-size="13" fill="#e6edf3" text-anchor="middle">osservo: q</text>
    <line x1="406" y1="154" x2="516" y2="154" stroke="#f78166" stroke-width="1.2"></line>
    <text x="461" y="176" font-family="ui-monospace, monospace" font-size="13.5" font-weight="700" fill="#f78166" text-anchor="middle">p ? (FALLACIA)</text>
    <text x="461" y="198" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Controesempio: p=F, q=V</text>

    <!-- Box 4: Negazione antecedente -->
    <rect x="560" y="96" width="166" height="114" rx="8" fill="rgba(247, 129, 102, 0.11)" stroke="#f78166" stroke-width="1.8"></rect>
    <text x="643" y="118" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">NEGAZ. ANTECEDENTE ✗</text>
    <text x="643" y="142" font-family="ui-monospace, monospace" font-size="13" fill="#e6edf3" text-anchor="middle">osservo: ¬p</text>
    <line x1="588" y1="154" x2="698" y2="154" stroke="#f78166" stroke-width="1.2"></line>
    <text x="643" y="176" font-family="ui-monospace, monospace" font-size="13.5" font-weight="700" fill="#f78166" text-anchor="middle">¬q ? (FALLACIA)</text>
    <text x="643" y="198" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Controesempio: p=F, q=V</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le quattro possibili osservazioni su una regola $p \Rightarrow q$: solo $p$ e $\neg q$ producono deduzioni certe; $q$ e $\neg p$ generano fallacie formali.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Diagramma decisionale per classificare un'affermazione H come necessariamente vera, falsa o indeterminata">
    <!-- Start -->
    <rect x="200" y="14" width="340" height="44" rx="8" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="370" y="40" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Premesse coerenti P — Valutare H</text>

    <!-- Arrows down to 2 tests -->
    <line x1="285" y1="58" x2="185" y2="96" stroke="#c9d1d9" stroke-width="1.6"></line>
    <line x1="455" y1="58" x2="555" y2="96" stroke="#c9d1d9" stroke-width="1.6"></line>

    <!-- Test A -->
    <rect x="46" y="96" width="278" height="50" rx="7" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.6"></rect>
    <text x="185" y="118" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">Test 1: Esiste un caso con P vera e H FALSA?</text>
    <text x="185" y="136" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">(Ricerca di un controesempio per H)</text>

    <!-- Test B -->
    <rect x="416" y="96" width="278" height="50" rx="7" fill="rgba(57, 197, 207, 0.12)" stroke="#39c5cf" stroke-width="1.6"></rect>
    <text x="555" y="118" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">Test 2: Esiste un caso con P vera e H VERA?</text>
    <text x="555" y="136" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">(Ricerca di un esempio favorevole a H)</text>

    <!-- Outcomes -->
    <line x1="120" y1="146" x2="120" y2="180" stroke="#3fb950" stroke-width="1.8"></line>
    <text x="112" y="167" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#3fb950" text-anchor="end">NO</text>

    <line x1="255" y1="146" x2="340" y2="180" stroke="#e3b341" stroke-width="1.8"></line>
    <text x="278" y="167" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="end">SÌ</text>

    <line x1="485" y1="146" x2="400" y2="180" stroke="#e3b341" stroke-width="1.8"></line>
    <text x="462" y="167" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="start">SÌ</text>

    <line x1="620" y1="146" x2="620" y2="180" stroke="#f78166" stroke-width="1.8"></line>
    <text x="628" y="167" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="start">NO</text>

    <!-- Result boxes -->
    <rect x="24" y="180" width="196" height="48" rx="7" fill="rgba(63, 185, 80, 0.14)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="122" y="202" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">NECESSARIAMENTE VERA</text>
    <text x="122" y="218" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3" text-anchor="middle">Impossibile falsificarla</text>

    <rect x="256" y="180" width="228" height="48" rx="7" fill="rgba(227, 179, 65, 0.14)" stroke="#e3b341" stroke-width="2"></rect>
    <text x="370" y="202" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">INDETERMINATA</text>
    <text x="370" y="218" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3" text-anchor="middle">Vero in un caso, falso in un altro</text>

    <rect x="520" y="180" width="196" height="48" rx="7" fill="rgba(247, 129, 102, 0.14)" stroke="#f78166" stroke-width="2"></rect>
    <text x="618" y="202" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">NECESSARIAMENTE FALSA</text>
    <text x="618" y="218" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3" text-anchor="middle">Contraddice sempre le premesse</text>
  </svg>
  <div class="visual-caption">Figura 2 — Protocollo operativo a doppio test per distinguere le affermazioni necessariamente vere, necessariamente false e indeterminate rispetto alle premesse $\mathcal{P}$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere «non dimostrabile come vero» con «falso»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dato «Tutti gli studenti del corso $X$ studiano inglese», giudicare <em>falsa</em> l'affermazione «Qualche studente del corso $X$ studia spagnolo».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le premesse non vietano affatto di studiare due lingue contemporaneamente. Non poter dedurre un fatto non equivale a smentirlo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre se esiste un modello compatibile sia con $H$ sia con $\neg H$; in tal caso classifica l'affermazione come <em>indeterminata</em>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scegliere la carta che «conferma» ($q$) nel test di Wason</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per verificare «Se ha vocale, ha numero pari», girare le carte <code>A</code> e <code>4</code>.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> voltare la carta <code>4</code> è inutile perché anche trovandovi una consonante dietro la regola non verrebbe violata. Nel frattempo si lascia non controllata la carta <code>7</code> (dispari), che potrebbe nascondere una vocale e distruggere la regola!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> cerca sempre il potenziale <strong>controesempio</strong> $(p \land \neg q)$, voltando esattamente le carte $p$ e $\neg q$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare un controesempio invalido (che viola le ipotesi)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per smentire «Ogni numero pari maggiore di $2$ è somma di due numeri primi», proporre il numero $3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $3$ non è pari né maggiore di $2$, quindi non rispetta l'antecedente $P(x)$. Un controesempio deve <em>rispettare tutte le ipotesi</em> e violare solo la conclusione.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica in due passaggi che il candidato $x_0$ renda vera l'ipotesi $P(x_0)$ e falsa la tesi $Q(x_0)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Giudicare valida una deduzione perché la conclusione è vera nella realtà</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> accettare come logicamente valido il ragionamento «L'acqua bolle a $100\,^\circ\text{C}$; quindi la Terra è un pianeta».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la verità fattuale della conclusione non dimostra che essa segua necessariamente dalle premesse.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre la sola struttura formale: se sostituissi i fatti reali con simboli astratti $p, q$, la conclusione seguirebbe comunque?</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Validità ≠ Verità:</strong> un argomento è valido se non ammette controesempi (premesse vere e conclusione falsa); è fondato se è valido e ha premesse effettivamente vere.</li>
    <li><strong>Controesempio:</strong> un solo caso con ipotesi $V$ e tesi $F$ demolisce qualsiasi enunciato universale o implicazione.</li>
    <li><strong>Test di Wason:</strong> per controllare $p \Rightarrow q$ occorre ispezionare esclusivamente i casi che mostrano $p$ e quelli che mostrano $\neg q$.</li>
    <li><strong>Fallacie classiche:</strong> affermazione del conseguente ($p \Rightarrow q, q \vdash p$) e negazione dell'antecedente ($p \Rightarrow q, \neg p \vdash \neg q$) sono entrambe invalide.</li>
    <li><strong>Vero / Falso / Indeterminato:</strong> usa il doppio test: cerca sia un modello in cui $H$ è falsa sia uno in cui $H$ è vera.</li>
    <li><strong>Coerenza:</strong> un sistema è coerente se esiste almeno uno scenario che rende simultaneamente vere tutte le sue affermazioni.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Trova un <strong>controesempio esplicito</strong> per ciascuna delle seguenti affermazioni false (specificando perché rispetta l'ipotesi ma viola la tesi):</p><ol><li>«Tutti i numeri primi sono dispari».</li><li>«Se un quadrilatero ha tutti i lati congruenti, allora è un quadrato».</li><li>«Per ogni coppia di numeri interi $a, b$, se $a \lt b$ allora $a^2 \lt b^2$».</li></ol>`,
      answer: String.raw`1) $n = 2$; 2) un rombo non quadrato (angoli non retti); 3) es. $a = -3, b = 1$.`,
      solution: String.raw`
<ol>
  <li><strong>$n = 2$:</strong> rispetta l'ipotesi ($2$ è primo, avendo solo i divisori $1$ e $2$), ma viola la tesi ($2$ è pari, non dispari).</li>
  <li><strong>Un rombo con angoli di $60^\circ$ e $120^\circ$:</strong> rispetta l'ipotesi (tutti e $4$ i lati uguali), ma viola la tesi (non ha angoli di $90^\circ$, quindi non è un quadrato).</li>
  <li><strong>$a = -3$ e $b = 1$:</strong> rispettano l'ipotesi ($-3 \lt 1$), ma violano la tesi poiché $a^2 = 9$ e $b^2 = 1$, quindi $a^2 \not\lt b^2$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Identifica per ciascun ragionamento se è <strong>valido</strong> oppure contiene una <strong>fallacia</strong> (precisando quale):</p><ol><li>«Se il file è corrotto, il programma va in crash. Il programma è andato in crash, dunque il file è corrotto».</li><li>«Se il file è corrotto, il programma va in crash. Il programma non è andato in crash, dunque il file non è corrotto».</li></ol>`,
      answer: String.raw`1) Fallacia dell'affermazione del conseguente; 2) Valido (modus tollens).`,
      solution: String.raw`
<p>Poniamo $p =$ «il file è corrotto» e $q =$ «il programma va in crash». La regola è $p \Rightarrow q$.</p>
<ol>
  <li>Osserviamo $q$ e deduciamo $p$: è la <strong>fallacia dell'affermazione del conseguente</strong>. Il crash può avere altre cause (memoria piena, bug del software) anche con file sano ($p=F, q=V$).</li>
  <li>Osserviamo $\neg q$ e deduciamo $\neg p$: è il <strong>modus tollens</strong>, sempre logicamente <strong>valido</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Si esamini il seguente insieme di quattro affermazioni relative alla stessa persona, Andrea:</p><ol><li>«Andrea è sia musicista sia sportivo».</li><li>«Se Andrea è sportivo, allora non suona alcun strumento musicale».</li><li>«Se Andrea abita a Milano, è uno sportivo».</li><li>«Andrea non è uno sportivo oppure viaggia spesso».</li></ol><p>L'insieme è <strong>coerente</strong>? Se no, individua la coppia minima di affermazioni in contraddizione e spiega perché.</p>`,
      answer: String.raw`No, è incoerente: le affermazioni (1) e (2) si contraddicono.`,
      solution: String.raw`
<p>Formalizziamo: $M =$ «musicista», $S =$ «sportivo», $L =$ «abita a Milano», $V =$ «viaggia spesso».</p>
<ol>
  <li>Dalla (1) sappiamo che $M = V$ e $S = V$.</li>
  <li>Dalla (2) abbiamo $S \Rightarrow \neg M$ (qui interpretiamo «musicista» come persona che suona uno strumento).</li>
  <li>Poiché $S = V$ dalla (1), per <em>modus ponens</em> dalla (2) segue $\neg M$ ($M = F$).</li>
  <li>Ciò contraddice direttamente $M = V$ affermato in (1). Quindi l'insieme è <strong>incoerente</strong> e il sottoinsieme minimo contraddittorio è <strong>{(1), (2)}</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un regolamento afferma: <em>«Tutti i pacchi pesanti oltre $5\text{ kg}$ richiedono una spedizione assicurata»</em>. Ci sono quattro pacchi in magazzino con una sola etichetta visibile: $P_1$ (peso $7\text{ kg}$), $P_2$ (peso $3\text{ kg}$), $P_3$ (assicurato), $P_4$ (non assicurato). Quali pacchi vanno verificati al minimo per accertare il rispetto del regolamento?</p>`,
      answer: String.raw`$P_1$ e $P_4$.`,
      solution: String.raw`
<p>La regola ha la forma $p \Rightarrow q$, con $p =$ «peso $> 5\text{ kg}$» e $q =$ «spedizione assicurata». L'unica violazione possibile è $(p \land \neg q)$.</p>
<ul>
  <li><strong>$P_1$ ($7\text{ kg}$, quindi $p = V$):</strong> va verificato che sia assicurato ($q = V$).</li>
  <li><strong>$P_2$ ($3\text{ kg}$, quindi $p = F$):</strong> non va verificato (i pacchi leggeri possono essere assicurati o no).</li>
  <li><strong>$P_3$ (assicurato, quindi $q = V$):</strong> non va verificato (qualunque peso abbia, rispetta la regola).</li>
  <li><strong>$P_4$ (non assicurato, quindi $q = F$):</strong> va verificato che il suo peso non superi $5\text{ kg}$ ($p = F$).</li>
</ul>
<p>Insieme minimo di controllo: <strong>$P_1$ e $P_4$</strong>.</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In una libreria, un cartello riporta la regola: <em>«Ogni libro rilegato in pelle costa almeno $40\,\text{€}$»</em>. Quale singolo ritrovamento sugli scaffali è <strong>necessario e sufficiente</strong> per dimostrare che il cartello afferma il <strong>falso</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Un libro non rilegato in pelle che costa $50\,\text{€}$.` },
        { label: "B", text: String.raw`Un libro rilegato in pelle che costa esattamente $40\,\text{€}$.` },
        { label: "C", text: String.raw`Un libro rilegato in pelle che costa $35\,\text{€}$.` },
        { label: "D", text: String.raw`Un libro non rilegato in pelle che costa $25\,\text{€}$.` },
        { label: "E", text: String.raw`Tutti i libri che costano meno di $40\,\text{€}$ non sono rilegati in pelle.` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>La regola si traduce come: $\forall x\,(P(x) \Rightarrow C(x))$, dove $P(x) =$ «rilegato in pelle» e $C(x) =$ «prezzo $\ge 40\,\text{€}$».</p>
<p>La sua negazione esatta è $\exists x\,(P(x) \land \neg C(x))$, ovvero: <strong>esiste almeno un libro rilegato in pelle che costa strettamente meno di $40\,\text{€}$</strong>. Il ritrovamento in <strong>C</strong> ($P = V$ e prezzo $= 35\,\text{€} \lt 40\,\text{€}$) è esattamente il controesempio cercato.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> libro non in pelle ($\neg P$): fuori dall'ipotesi, non contraddice la regola.</li>
    <li><strong>B:</strong> «almeno $40\,\text{€}$» significa $\ge 40\,\text{€}$, quindi $40\,\text{€}$ rispetta la regola.</li>
    <li><strong>D:</strong> $\neg P \land \neg C$: coerente con la regola (è anzi conforme alla contronominale).</li>
    <li><strong>E:</strong> è esattamente la contronominale della regola data, quindi la <em>conferma</em> invece di smentirla.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un professore dichiara: <em>«Tutti gli studenti che hanno consegnato la tesina hanno superato lo scritto; inoltre, Chiara ha superato lo scritto»</em>. Si consideri l'affermazione: <em>«Chiara ha consegnato la tesina»</em>. Essa risulta:</p>`,
      options: [
        { label: "A", text: "Necessariamente vera, per modus ponens." },
        { label: "B", text: "Necessariamente falsa, perché lo scritto non basta." },
        { label: "C", text: "Indeterminata, perché le premesse non escludono che si possa superare lo scritto senza consegnare la tesina." },
        { label: "D", text: "Necessariamente vera, per sillogismo ipotetico." },
        { label: "E", text: "Contraddittoria con le premesse." }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Formalizziamo: $T =$ «ha consegnato la tesina», $S =$ «ha superato lo scritto». Le premesse sono:</p>
$$T \Rightarrow S \qquad \text{e} \qquad S \text{ (per Chiara)}.$$
<p>Testiamo i due scenari per l'affermazione $H =$ «Chiara ha consegnato la tesina» ($T$):</p>
<ul>
  <li><strong>Scenario 1 ($T = V, S = V$):</strong> la regola $V \Rightarrow V$ è vera e Chiara ha superato lo scritto. Qui $H$ è <em>vera</em>.</li>
  <li><strong>Scenario 2 ($T = F, S = V$):</strong> la regola $F \Rightarrow V$ è comunque vera e Chiara ha superato lo scritto. Qui $H$ è <em>falsa</em>.</li>
</ul>
<p>Poiché entrambi gli scenari rispettano le premesse, $H$ è <strong>indeterminata</strong> (opzione <strong>C</strong>). Dedurre $T$ da $T \Rightarrow S$ e $S$ sarebbe la fallacia dell'affermazione del conseguente.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> applica erroneamente il <em>modus ponens</em> al conseguente $S$ invece che all'antecedente $T$.</li>
    <li><strong>B ed E:</strong> trasformano erroneamente l'incertezza in impossibilità/falsità (Scenario 1 dimostra che è possibile).</li>
    <li><strong>D:</strong> non c'è alcuna catena di due implicazioni per applicare il sillogismo ipotetico.</li>
  </ul>
</div>
`
    }
  ]
};
