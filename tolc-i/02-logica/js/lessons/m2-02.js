window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-02"] = {
  id: "m2-02",
  sections: {
    intro: String.raw`
<p>In molti quesiti di ragionamento del TOLC-I l'informazione chiave <strong>non è scritta esplicitamente</strong> nel testo, ma è nascosta come <em>premessa sottintesa</em> o <em>presupposto necessario</em>. Tipicamente il testo presenta un breve argomento e ti chiede: «Quale delle seguenti assunzioni implicite rende valido il ragionamento?», oppure «Quale affermazione è presupposta dall'autore?», oppure «Quale fatto <em>indebolisce</em> (o <em>rafforza</em>) la conclusione?».</p>
<p>Saper separare con precisione chirurgica ciò che è <strong>implicitamente necessario</strong> da ciò che è soltanto <em>verosimile nella vita quotidiana</em> è il segreto per evitare le trappole delle opzioni «di buon senso» ma logicamente arbitrarie.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere un <strong>entimema</strong> (sillogismo incompleto) e ricostruire esattamente la <strong>premessa implicita</strong> mancante tramite il <em>test della negazione</em>.</li>
  <li>Distinguere con rigore tra <strong>conseguenza necessaria</strong>, <strong>inferenza solo plausibile</strong> ed <strong>extrapolazione arbitraria</strong>.</li>
  <li>Identificare le <strong>presupposizioni linguistiche</strong> nascoste in parole come <em>smettere, di nuovo, anche, finalmente, unico</em>.</li>
  <li>Valutare quali nuove informazioni <strong>rafforzano</strong> o <strong>indeboliscono</strong> un'argomentazione (attaccando il ponte tra premessa e tesi).</li>
  <li>Bilanciare il <strong>rigore formale del TOLC-I</strong> con il principio di carità interpretativa.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa lezione integra le equivalenze dell'implicazione (<a href="#lesson/m1-01">1.1</a>), i sillogismi categorici (<a href="#lesson/m1-02">1.2</a>), il test del controesempio (<a href="#lesson/m1-03">1.3</a>) e l'analisi linguistica delle argomentazioni (<a href="#lesson/m2-01">2.1</a>).</p>
`,
    theory: String.raw`
<h3>1. Premesse implicite: gli entimemi</h3>
<p>Nella comunicazione reale raramente enunciamo tutte le premesse necessarie per arrivare a una conclusione. Se qualcuno dice <em>«Il treno ha superato il limite di peso, quindi non può attraversare il ponte»</em>, sta omettendo la regola generale che collega il peso alla capacità del ponte: <em>«Nessun treno oltre il limite di peso può attraversare il ponte»</em>. Un ragionamento in cui una premessa (o la conclusione) è taciuta si chiama <strong>entimema</strong>.</p>
<p>Per individuare la premessa implicita corretta nel TOLC-I si applicano due regole complementari:</p>
<ol>
  <li><strong>Criterio del ponte concettuale:</strong> confronta i concetti presenti nella <em>conclusione</em> con quelli presenti nella <em>premessa esplicita</em>. La premessa implicita collega quasi sempre il termine nuovo della premessa con il termine nuovo della conclusione.</li>
  <li><strong>Test della negazione:</strong> prova a <em>negare</em> l'opzione candidata e reinseriscila nell'argomento. Se negandola l'argomento <strong>crolla del tutto</strong> (diventa impossibile arrivare alla conclusione), allora quell'opzione è una <em>assunzione necessaria</em>. Se invece l'argomento resta in piedi, non era davvero implicita.</li>
</ol>

<h3>2. Presupposizioni linguistiche vs implicazioni logiche</h3>
<p>Una <strong>presupposizione</strong> è un'informazione di sfondo che deve essere vera affinché la frase abbia senso (o rimanga coerente) sia quando viene affermata sia quando viene <em>negata</em>! È una proprietà formidabile chiamata <strong>test della costanza sotto negazione</strong>:</p>
<ul>
  <li>Frase: <em>«Luca ha smesso di fumare»</em> $\longrightarrow$ presupposto: «Luca prima fumava».</li>
  <li>Frase negata: <em>«Luca non ha smesso di fumare»</em> $\longrightarrow$ continua a presupporre che «Luca prima fumava»!</li>
</ul>
<p>I principali attivatori lessicali di presupposti sono: verbi di cambiamento di stato (<em>smettere, ricominciare, continuare, diventare</em>), avverbi iterativi o additivi (<em>di nuovo, ancora, anche, persino</em>), descrizioni definite (<em>«il fratello di Marco»</em> presuppone che Marco abbia un fratello) e parole restrittive (<em>solo, finalmente, riuscire a</em>).</p>

<h3>3. Deduzione necessaria vs inferenza plausibile vs extrapolazione</h3>
<p>Nel TOLC-I bisogna sempre classificare quanto sia «forte» il legame con il testo:</p>
<ul>
  <li><strong>Deduzione necessaria:</strong> segue logicamente dal solo testo (e dalle sue premesse necessarie). Impossibile che il testo sia vero e lei falsa.</li>
  <li><strong>Inferenza solo plausibile:</strong> appare ragionevole nella nostra esperienza quotidiana, ma non è garantita dal testo (es. dal testo «ha un camice bianco e uno stetoscopio» è plausibile che sia medico, ma non logicamente certo).</li>
  <li><strong>Extrapolazione arbitraria:</strong> introduce concetti estranei, generalizzazioni eccessive («tutti», «sempre», «mai», «solo») o salti temporali non autorizzati dal brano.</li>
</ul>

<h3>4. Rafforzare o indebolire una tesi</h3>
<p>Nei quesiti critici di argomentazione ti viene fornito un breve testo causale o decisionale (es. «Nelle città con più piste ciclabili ci sono meno infarti, quindi costruire piste ciclabili previene gli infarti») e devi trovare l'affermazione che lo <strong>indebolisce</strong> o lo <strong>rafforza</strong>.</p>
<ul>
  <li><strong>Per indebolire:</strong> non attaccare solo il fatto banale, ma colpisci l'<em>assunzione implicita</em>! Nei ragionamenti causali esistono tre attacchi classici: (1) <strong>causalità inversa</strong> (forse è vero il contrario), (2) <strong>fattore terzo / confondente</strong> (forse sia le piste ciclabili sia i minori infarti dipendono da reddito o cultura sportiva), (3) <strong>controesempio significativo</strong> (altre città con piste ciclabili non mostrano cali).</li>
  <li><strong>Per rafforzare:</strong> fornisci un dato che <em>esclude cause alternative</em>, conferma il meccanismo di collegamento o mostra che un campione di controllo conferma l'effetto.</li>
</ul>

<h3>5. Principio di carità logica vs rigore TOLC-I</h3>
<p>Nella conversazione ordinaria usiamo il <em>principio di carità</em>: interpretiamo il discorso altrui nel modo più ragionevole e collaborativo possibile per colmarne i vuoti. Nei test TOLC-I, però, si applica un <strong>rigore selettivo</strong>: si può colmare il vuoto esplicitando la premessa richiesta quando il quesito domanda esplicitamente l'<em>assunzione implicita</em>; al contrario, quando domanda <em>«cosa si può dedurre con certezza»</em>, non è mai permesso aggiungere ipotesi esterne di buon senso che il testo non dichiara.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Entimema (argomento ellittico)</div>
  <p>Un <strong>entimema</strong> è un argomento deduttivo espresso in forma abbreviata in cui almeno una premessa (o la conclusione stessa) rimane sottintesa. Ripristinare l'assunzione implicita $P_{\text{imp}}$ significa trovare la condizione minima tale che $(P_{\text{esp}} \land P_{\text{imp}}) \Rightarrow C$ diventi valido.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Assunzione necessaria (implicita)</div>
  <p>Un'affermazione $A$ è un'<strong>assunzione necessaria</strong> di un argomento se la sua falsità ($\neg A$) rende impossibile sostenere la conclusione $C$ a partire dalle premesse date (<em>test della negazione</em>).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Presupposizione</div>
  <p>Un enunciato $S$ <strong>presuppone</strong> $P$ se sia $S$ sia la sua negazione $\neg S$ implicano tacitamente la verità di $P$. Esempio: sia «Anna è tornata a Roma» sia «Anna non è tornata a Roma» presuppongono che Anna sia già stata a Roma in precedenza e se ne sia allontanata.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Rafforzamento e indebolimento di un'argomentazione</div>
  <p>Dato un argomento $P \to C$:</p>
  <ul>
    <li>Un fatto $F$ <strong>rafforza</strong> l'argomento se, aggiunto a $P$, aumenta la validità o la probabilità di verità di $C$ (spesso eliminando spiegazioni alternative).</li>
    <li>Un fatto $F$ <strong>indebolisce</strong> l'argomento se, aggiunto a $P$, riduce la forza del legame tra $P$ e $C$ (mostrando cause alternative, eccezioni o falle nell'assunzione implicita).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Protocollo formale per trovare l'assunzione implicita (Test della negazione)</div>
  <ol>
    <li>Isola la <strong>premessa esplicita</strong> ($P_{\text{esp}}$) e la <strong>conclusione</strong> ($C$).</li>
    <li>Sottolinea il concetto presente in $P_{\text{esp}}$ che sparisce in $C$ e il concetto nuovo che compare in $C$.</li>
    <li>Per ogni opzione candidata $A$: costruisci la sua negazione $\neg A$.</li>
    <li>Chiediti: <em>«Se $P_{\text{esp}}$ è vera e $\neg A$ è vera, la conclusione $C$ cade?»</em></li>
    <li>Se <strong>sì</strong> $\implies$ $A$ è l'assunzione necessaria cercata! Se <strong>no</strong> ($C$ sopravvive comunque) $\implies$ scarta $A$.</li>
  </ol>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Attivatore linguistico nel testo</th>
        <th>Esempio</th>
        <th>Informazione implicita / presupposto</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Smettere di / ricominciare a</strong></td>
        <td>«Marco ha smesso di correre la mattina»</td>
        <td>In precedenza Marco correva la mattina.</td>
      </tr>
      <tr>
        <td><strong>Di nuovo / ancora / tornare a</strong></td>
        <td>«Il server si è bloccato di nuovo»</td>
        <td>Il server si era già bloccato almeno una volta.</td>
      </tr>
      <tr>
        <td><strong>Anche / persino</strong></td>
        <td>«Anche Giulia ha consegnato in ritardo»</td>
        <td>Qualcun altro oltre a Giulia ha consegnato in ritardo.</td>
      </tr>
      <tr>
        <td><strong>Solo / soltanto / unico</strong></td>
        <td>«Solo i soci accedono alla sala»</td>
        <td>Chi non è socio non accede alla sala ($A \Rightarrow S$).</td>
      </tr>
      <tr>
        <td><strong>Nonostante / benché / sebbene</strong></td>
        <td>«Nonostante il vento, la regata è partita»</td>
        <td>Il vento di norma ostacola la partenza di una regata.</td>
      </tr>
      <tr>
        <td><strong>Descrizione definita («il», «la»)</strong></td>
        <td>«Il vincitore del bando riceverà un premio»</td>
        <td>Esiste (uno e uno solo) vincitore del bando.</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché funziona il «Test della negazione» per le assunzioni implicite</div>
  <p>Consideriamo un entimema con premessa esplicita $P$ e conclusione $C$. Dire che $A$ è una <strong>premessa necessaria</strong> per derivare $C$ da $P$ significa che, all'interno della struttura argomentativa scelta dall'autore, l'implicazione valida richiede $A$:</p>
  $$(P \land A) \Rightarrow C, \qquad \text{ma} \qquad (P \land \neg A) \not\Rightarrow C.$$
  <p>In altre parole, assumendo $\neg A$ insieme a $P$, diventa immediatamente possibile immaginare uno scenario in cui $C$ fallisce: l'argomento si spezza. Al contrario, un'affermazione semplicemente «vera in generale» ma non necessaria permette comunque di dedurre $C$ anche qualora fosse negata. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Struttura logica della correlazione spuria (per indebolire argomenti causali)</div>
  <p>Se due eventi $X$ e $Y$ si presentano insieme (correlazione statistica), un argomento che deduce «$X$ causa $Y$» ($X \to Y$) nasconde in realtà due assunzioni implicite:</p>
  <ol>
    <li><strong>Esclusione della causalità inversa:</strong> non è $Y$ a causare $X$ ($Y \not\to X$).</li>
    <li><strong>Esclusione della causa comune (variabile confondente):</strong> non esiste un terzo fattore $Z$ tale che $(Z \to X) \land (Z \to Y)$.</li>
  </ol>
  <p>Perciò, nel TOLC-I, esibire una variabile confondente $Z$ plausibile o un meccanismo inverso $Y \to X$ smonta immediatamente la conclusione causale senza nemmeno dover negare i dati osservati! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Ricostruire la premessa implicita in un entimema</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> <em>«Questa lampada consuma meno di $10\text{ W}$; quindi rientra nella fascia di massimo risparmio energetico»</em>. Qual è la premessa implicita necessaria?</p>
    <ol class="step-list">
      <li><strong>Premessa esplicita ($P$):</strong> «questa lampada consuma meno di $10\text{ W}$».</li>
      <li><strong>Conclusione ($C$):</strong> «questa lampada rientra nella fascia di massimo risparmio energetico».</li>
      <li><strong>Ponte mancante:</strong> dobbiamo collegare «consuma meno di $10\text{ W}$» con «rientra nella fascia di massimo risparmio».</li>
      <li><strong>Premessa implicita minima:</strong> <em>«Tutte le lampade che consumano meno di $10\text{ W}$ rientrano nella fascia di massimo risparmio energetico»</em>.</li>
      <li><strong>Verifica col test della negazione:</strong> se esistesse qualche lampada sotto i $10\text{ W}$ esclusa da quella fascia, la conclusione non seguirebbe più con certezza.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Riconoscere presupposti linguistici</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un portavoce dichiara: <em>«Il Comune ha deciso di sospendere nuovamente i lavori sulla tangenziale, perché anche il secondo lotto ha superato il budget previsto»</em>. Quali tre informazioni implicite sono certamente presupposte dalla frase?</p>
    <ol class="step-list">
      <li>Da <strong>«sospendere nuovamente»</strong>: (1) i lavori erano attualmente in corso (non puoi sospendere ciò che non è iniziato o già finito); (2) in passato erano già stati sospesi almeno una volta.</li>
      <li>Da <strong>«anche il secondo lotto ha superato il budget»</strong>: (3) almeno un altro lotto (es. il primo) aveva già superato il budget previsto (e implicitamente c'è una regola o pratica per cui superare il budget porta a sospendere i lavori).</li>
      <li><strong>Test della negazione:</strong> anche dicendo «Il Comune <em>non</em> ha deciso di sospendere nuovamente i lavori…», tutte e tre le presupposizioni restano vere!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Indebolire una conclusione causale (stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un rapporto aziendale osserva: <em>«I dipendenti che utilizzano il nuovo software di gestione completano le pratiche in metà tempo rispetto agli altri. Pertanto, l'adozione obbligatoria del software raddoppierà la produttività di tutta l'azienda»</em>. Individua quale ipotesi implicita è più vulnerabile e come si può indebolire la tesi.</p>
    <ol class="step-list">
      <li>Individuiamo il salto logico tra <strong>correlazione osservata</strong> (chi usa il software è più veloce) e <strong>previsione causale universale</strong> (se lo usano tutti, la produttività raddoppia).</li>
      <li><strong>Assunzione implicita vulnerabile 1 (autoselezione / confondente):</strong> forse al momento lo usano volontariamente solo i dipendenti più esperti e rapidi.</li>
      <li><strong>Assunzione implicita vulnerabile 2 (complessità delle pratiche):</strong> forse il software viene applicato solo alle pratiche più semplici e standardizzate.</li>
      <li><strong>Fatto che indebolisce al massimo la tesi:</strong> scoprire che <em>«il nuovo software è stato finora assegnato soltanto al reparto con le pratiche più semplici e al personale con più esperienza»</em> (fattore confondente + assenza di omogeneità del campione).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 200" width="740" height="200" role="img" aria-label="Struttura dell'entimema: premessa esplicita più ponte implicito conducono alla conclusione">
    <!-- Left Box: Premessa esplicita -->
    <rect x="20" y="34" width="200" height="92" rx="8" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="120" y="58" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">PREMESSA ESPLICITA</text>
    <text x="120" y="82" font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3" text-anchor="middle">«x ha la proprietà A»</text>
    <text x="120" y="106" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">(scritta nel testo)</text>

    <!-- Plus sign -->
    <text x="242" y="86" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#e3b341" text-anchor="middle">+</text>

    <!-- Center Box: Ponte implicito (dashed) -->
    <rect x="264" y="34" width="212" height="92" rx="8" fill="rgba(227, 179, 65, 0.12)" stroke="#e3b341" stroke-width="2" stroke-dasharray="6,4"></rect>
    <text x="370" y="58" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">ASSUNZIONE IMPLICITA</text>
    <text x="370" y="82" font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3" text-anchor="middle">«Se A, allora B» (A ⇒ B)</text>
    <text x="370" y="106" font-family="system-ui, sans-serif" font-size="10.5" fill="#e3b341" text-anchor="middle">(taciuta — ponte necessario)</text>

    <!-- Arrow -->
    <line x1="476" y1="80" x2="512" y2="80" stroke="#3fb950" stroke-width="2.4"></line>
    <polygon points="512,80 502,74 502,86" fill="#3fb950"></polygon>

    <!-- Right Box: Conclusione -->
    <rect x="520" y="34" width="200" height="92" rx="8" fill="rgba(63, 185, 80, 0.14)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="620" y="58" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">CONCLUSIONE (TESI)</text>
    <text x="620" y="82" font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3" text-anchor="middle">«Quindi x ha B»</text>
    <text x="620" y="106" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">(esplicita nel testo)</text>

    <!-- Bottom Test della negazione bar -->
    <rect x="170" y="148" width="400" height="36" rx="6" fill="#1c2128" stroke="#f78166" stroke-width="1.5"></rect>
    <text x="370" y="170" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle"><tspan fill="#f78166" font-weight="700">Test della negazione:</tspan> se neghi il ponte centrale, la freccia verso B si spezza!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Anatomia di un entimema: la premessa implicita è esattamente il ponte logico che trasforma un salto arbitrario in una deduzione valida.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Bersaglio concentrico che distingue deduzione necessaria, inferenza plausibile ed extrapolazione arbitraria">
    <!-- Outer Ring: Extrapolazione -->
    <ellipse cx="220" cy="115" rx="196" ry="96" fill="rgba(247, 129, 102, 0.08)" stroke="#f78166" stroke-width="1.8" stroke-dasharray="6,4"></ellipse>
    <text x="220" y="38" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">EXTRAPOLAZIONE ARBITRARIA</text>

    <!-- Middle Ring: Plausibile -->
    <ellipse cx="220" cy="122" rx="136" ry="68" fill="rgba(227, 179, 65, 0.11)" stroke="#e3b341" stroke-width="2"></ellipse>
    <text x="220" y="75" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">INFERENZA PLAUSIBILE</text>

    <!-- Inner Ring: Necessaria -->
    <ellipse cx="220" cy="130" rx="78" ry="38" fill="rgba(63, 185, 80, 0.20)" stroke="#3fb950" stroke-width="2.2"></ellipse>
    <text x="220" y="127" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">DEDUZIONE</text>
    <text x="220" y="143" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">NECESSARIA</text>

    <!-- Legend on the right -->
    <rect x="444" y="26" width="276" height="178" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="582" y="50" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Criterio di selezione TOLC-I</text>
    <line x1="460" y1="60" x2="704" y2="60" stroke="#30363d" stroke-width="1"></line>

    <circle cx="468" cy="84" r="5" fill="#3fb950"></circle>
    <text x="480" y="88" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">Necessaria (UNICA VALIDA):</text>
    <text x="480" y="104" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">100% garantita dal testo, zero ipotesi extra.</text>

    <circle cx="468" cy="128" r="5" fill="#e3b341"></circle>
    <text x="480" y="132" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">Plausibile (TRAPPOLA #1):</text>
    <text x="480" y="148" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">Suona vera nella vita reale, ma non è certa.</text>

    <circle cx="468" cy="172" r="5" fill="#f78166"></circle>
    <text x="480" y="176" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166">Extrapolazione (TRAPPOLA #2):</text>
    <text x="480" y="192" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">Usa estremi («sempre, tutti, mai») non dati.</text>
  </svg>
  <div class="visual-caption">Figura 2 — I tre livelli di forza inferenziale: nei quesiti «cosa si deduce con certezza?» è accettabile soltanto il nucleo verde centrale.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Scegliere l'opzione «più verosimile» anziché quella necessaria</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dal testo «Le vendite di gelati sono triplicate a luglio» dedurre «Fa molto più caldo dell'anno scorso».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è plausibile, ma non garantito! Le vendite potrebbero essere triplicate per un nuovo punto vendita, una promozione del 50% o l'apertura di un festival.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> chiediti sempre: «Esiste uno scenario bizzarro ma compatibile col testo in cui questa opzione è falsa?». Se sì, scartala.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere un'assunzione necessaria con un semplice esempio di supporto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in un quesito sull'assunzione implicita, scegliere un'opzione che aggiunge un dato statistico favorevole anziché la regola che sostiene l'argomento.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un dato favorevole può <em>rafforzare</em> la tesi, ma se lo neghi l'argomento spesso regge comunque. Un'assunzione implicita è indispensabile.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> applica sempre il <strong>test della negazione</strong>: se negando l'opzione la conclusione non crolla, non è l'assunzione implicita.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scartare come «non implicita» una presupposizione linguistica</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere «Anna non si è ancora pentita di aver cambiato lavoro» e pensare che non si sappia se abbia cambiato lavoro.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il verbo fattivo «pentirsi» e l'avverbio «ancora» presuppongono chiaramente l'evento («Anna ha cambiato lavoro»).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> fai attenzione alle parole-spia (<em>ancora, smettere, di nuovo, anche, tornare, pentirsi, finalmente</em>).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere correlazione con causalità</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da «Nelle scuole dotate di tablet gli studenti ottengono voti più alti» concludere «I tablet migliorano il rendimento scolastico».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> una correlazione può dipendere da un fattore terzo (scuole più finanziate, classi meno numerose, maggiore coinvolgimento familiare).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> davanti a ogni conclusione causale verifica sempre le alternative: causalità inversa ($Y \to X$) e causa comune ($Z \to X, Y$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Entimema:</strong> argomento con una premessa taciuta; trova il ponte tra i termini della premessa esplicita e quelli della conclusione.</li>
    <li><strong>Test della negazione:</strong> un'opzione è un'assunzione necessaria se e solo se negandola la conclusione crolla.</li>
    <li><strong>Presupposizioni linguistiche:</strong> restano vere anche negando la frase principale (attivatori: <em>smettere, di nuovo, ancora, anche, unico, solo</em>).</li>
    <li><strong>Necessario vs plausibile vs extrapolazione:</strong> nei quesiti deduttivi non aggiungere mai conoscenze esterne né generalizzazioni estreme («tutti, sempre, mai»).</li>
    <li><strong>Rafforzare/indebolire:</strong> per indebolire un nesso causale cerca una <em>causa comune</em>, una <em>causalità inversa</em> o un <em>campione distorto</em>; per rafforzarlo escludi queste alternative.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Individua la <strong>premessa implicita necessaria</strong> in ciascuno dei seguenti entimemi:</p><ol><li>«Questo materiale conduce bene il calore, quindi è adatto alla base della pentola».</li><li>«Oggi è mercoledì, dunque la biblioteca civica resterà aperta fino alle 20».</li></ol>`,
      answer: String.raw`1) I materiali che conducono bene il calore sono adatti alla base della pentola; 2) Di mercoledì la biblioteca civica resta aperta fino alle 20.`,
      solution: String.raw`
<ol>
  <li>Premessa: «buona conduzione termica». Conclusione: «adatto alla base della pentola». Ponte implicito necessario: <strong>«Un materiale che conduce bene il calore è adatto alla base della pentola»</strong> (altrimenti la qualità termica non giustifica l'uso).</li>
  <li>Premessa: «oggi è mercoledì». Conclusione: «apertura fino alle 20». Ponte implicito necessario: <strong>«Ogni mercoledì (o quantomeno questo mercoledì) la biblioteca civica resta aperta fino alle 20»</strong>.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Per ciascuna frase indica almeno <strong>una presupposizione linguistica</strong> e verificala con il <em>test della negazione</em>:</p><ol><li>«Lorenzo ha ricominciato a suonare il pianoforte».</li><li>«Il secondo fratello di Sara studia a Bologna».</li></ol>`,
      answer: String.raw`1) Lorenzo in passato suonava il pianoforte e aveva smesso; 2) Sara ha almeno due fratelli.`,
      solution: String.raw`
<ol>
  <li>Frase negata: «Lorenzo <em>non</em> ha ricominciato a suonare il pianoforte». Sia la frase affermativa sia quella negata presuppongono che <strong>Lorenzo avesse già suonato il pianoforte in passato e avesse poi interrotto</strong>.</li>
  <li>Frase negata: «Il secondo fratello di Sara <em>non</em> studia a Bologna». Entrambe presuppongono che <strong>Sara abbia almeno due fratelli</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Leggi il breve argomento: <em>«Il Comune ha ampliato i parcheggi gratuiti in centro per ridurre il traffico. Eppure, negli ultimi mesi il numero di auto bloccate in coda è aumentato. Quindi il progetto è fallito perché ha scoraggiato i mezzi pubblici»</em>. Individua <strong>due</strong> informazioni che indebolirebbero fortemente la spiegazione finale proposta.</p>`,
      answer: String.raw`Ad esempio: (a) negli ultimi mesi sono stati aperti cantieri o chiuse strade principali in centro; (b) il numero di biglietti/abbonamenti ai mezzi pubblici in realtà è rimasto invariato o aumentato.`,
      solution: String.raw`
<p>La conclusione sostiene che l'aumento delle code è causato dall'abbandono dei mezzi pubblici indotto dai parcheggi. Per indebolirla si può:</p>
<ol>
  <li><strong>Introdurre una causa alternativa (confondente):</strong> «Proprio negli stessi mesi la chiusura di due arterie stradali per lavori ha dimezzato la capacità di scorrimento del traffico».</li>
  <li><strong>Smentire il meccanismo intermedio:</strong> «I dati dell'azienda trasporti mostrano che l'utilizzo dei mezzi pubblici non è diminuito, ma è anzi cresciuto leggermente».</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Da una sola frase: <em>«Nell'ultima gara di atletica, solo i partecipanti che avevano completato il ritiro estivo sono riusciti a battere il proprio record personale»</em>, classifica ciascuna delle seguenti frasi come <strong>Deduzione necessaria</strong>, <strong>Inferenza solo plausibile</strong> oppure <strong>Non giustificata / falsa</strong>:</p><ol><li>«Chi non ha completato il ritiro estivo non ha battuto il proprio record personale».</li><li>«Tutti quelli che hanno completato il ritiro estivo hanno battuto il proprio record personale».</li><li>«Il ritiro estivo era ben organizzato e intenso».</li></ol>`,
      answer: String.raw`1) Deduzione necessaria; 2) Non giustificata; 3) Inferenza solo plausibile.`,
      solution: String.raw`
<p>La frase usa «solo»: «$B$ (batte il record) solo se $R$ (ha completato il ritiro)», quindi $B \Rightarrow R$.</p>
<ol>
  <li>Contronominale $\neg R \Rightarrow \neg B$: <strong>Deduzione necessaria</strong>.</li>
  <li>Inversa $R \Rightarrow B$: <strong>Non giustificata</strong> («solo» esprime condizione necessaria, non sufficiente!).</li>
  <li>«Ben organizzato e intenso»: <strong>Inferenza solo plausibile</strong> (non è dichiarata né deducibile formalmente dal testo).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Leggi il seguente ragionamento: <em>«La nuova linea di scarpe da corsa ha ricevuto ottime recensioni online dagli utenti. Pertanto, sarà certamente il prodotto più venduto dal negozio nella prossima stagione»</em>. Quale delle seguenti affermazioni è un'<strong>assunzione implicita necessaria</strong> affinché la conclusione possa reggere?</p>`,
      options: [
        { label: "A", text: "Tutti i clienti del negozio leggono le recensioni online ogni giorno." },
        { label: "B", text: "Le recensioni online positive riflettono un effettivo orientamento all'acquisto dei clienti del negozio, e nessun altro fattore (es. prezzo o scorte) impedirà le vendite." },
        { label: "C", text: "Le scarpe da corsa della vecchia linea non erano comode." },
        { label: "D", text: "Il negozio vende esclusivamente scarpe da corsa." },
        { label: "E", text: "Le recensioni negative sono meno frequenti delle positive su Internet." }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Il testo salta da «ottime recensioni online» a «prodotto più venduto dal negozio». Applichiamo il <strong>test della negazione</strong> a ciascuna opzione:</p>
<ul>
  <li>Negando <strong>B</strong> (se le recensioni online non guidassero gli acquisti dei clienti del negozio, o se il prezzo altissimo / la mancanza di scorte bloccasse le vendite), la conclusione crolla immediatamente!</li>
</ul>
<p>Quindi l'opzione corretta è <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> troppo estrema («tutti… ogni giorno»); basta che molti clienti siano influenzati dalle recensioni.</li>
    <li><strong>C:</strong> irrilevante; anche se le vecchie fossero comode, le nuove potrebbero vendere di più.</li>
    <li><strong>D:</strong> non necessaria e irragionevole (il negozio potrebbe vendere anche abbigliamento e accessori).</li>
    <li><strong>E:</strong> generalizzazione estranea al confronto con gli altri prodotti del negozio.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un articolo sostiene: <em>«Nei quartieri in cui è stato aperto un nuovo parco pubblico il numero di furti in appartamento è diminuito del $15\%$. Di conseguenza, gli alberi e le aree verdi scoraggiano la microcriminalità»</em>. Quale delle seguenti scoperte <strong>indebolirebbe maggiormente</strong> la tesi dell'articolo?</p>`,
      options: [
        { label: "A", text: "Nei parchi nuovi vengono piantati soprattutto alberi sempreverdi." },
        { label: "B", text: "Il progetto di apertura dei parchi includeva anche l'installazione di telecamere di sorveglianza e un maggiore pattugliamento notturno negli stessi quartieri." },
        { label: "C", text: "Gli abitanti dei quartieri con un parco apprezzano molto le aree verdi." },
        { label: "D", text: "In un quartiere vicino senza parco i furti sono rimasti stabili." },
        { label: "E", text: "La manutenzione del verde ha un costo annuo superiore a quello delle strade." }
      ],
      correctOption: "B",
      solution: String.raw`
<p>L'articolo attribuisce il calo del $15\%$ esclusivamente alla presenza di «alberi e aree verdi». L'opzione <strong>B</strong> introduce un classico <strong>fattore confondente (causa alternativa diretta)</strong>: telecamere e pattugliamenti notturni spiegerebbero benissimo il calo dei furti indipendentemente dagli alberi! Ciò smonta l'inferenza causale centrale.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> dettaglio botanico del tutto irrilevante rispetto alla causa del calo dei furti.</li>
    <li><strong>C:</strong> non contraddice né indebolisce il legame causale proposto.</li>
    <li><strong>D:</strong> funge addirittura da gruppo di controllo che <em>rafforzerebbe</em> l'idea che nel quartiere col parco sia successo qualcosa di diverso.</li>
    <li><strong>E:</strong> riguarda i costi di bilancio, non l'efficacia sulla criminalità.</li>
  </ul>
</div>
`
    }
  ]
};
