window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-01"] = {
  id: "m2-01",
  sections: {
    intro: String.raw`
<p>Nei quesiti lessicali del TOLC-I («Nel brano, il termine X significa…», «Quale espressione può sostituire Y senza alterare il senso della frase?») quasi mai si misura la memorizzazione astratta del dizionario. Al contrario, la prova verifica la capacità di <strong>ricavare il significato esatto di una parola dall'uso che l'autore ne fa in quel preciso passaggio</strong>.</p>
<p>Molte trappole colpiscono proprio chi conosce il significato più comune di un termine polisemico (come <em>carattere, economia, critica, radice, sterile, acuto, saldo</em>) e lo sceglie in automatico, senza accorgersi che nel brano quel termine assume un'accezione tecnica, figurata o secondaria del tutto diversa.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Gestire la <strong>polisemia</strong> selezionando l'accezione attivata dal contesto anziché il significato prototipico più frequente.</li>
  <li>Riconoscere le cinque famiglie di <strong>indizi contestuali</strong> (definizione/riformulazione, sinonimia, contrasto/opposizione, esemplificazione, inferenza causale).</li>
  <li>Applicare il <strong>test di sostituzione</strong> verificando sia l'equivalenza semantica sia la compatibilità morfosintattica (categoria grammaticale, reggenza preposizionale, registro).</li>
  <li>Distinguere tra <strong>denotazione</strong> e <strong>connotazione</strong>, e interpretare correttamente <strong>metafore, usi figurati e termini tecnici</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiama <a href="#lesson/m1-01">1.1 Architettura del testo e coesione</a> (i connettivi di riformulazione e contrasto sono i migliori indicatori contestuali di un significato) e <a href="#lesson/m1-03">1.3 Individuazione delle informazioni esplicite</a> (verifica della coerenza della sostituzione con l'intera frase).</p>
`,
    theory: String.raw`
<h3>1. Polisemia e primato del contesto</h3>
<p>La quasi totalità delle parole ad alta frequenza della lingua italiana è <strong>polisemica</strong>: possiede cioè più accezioni correlate. Si consideri l'aggettivo <em>«acuto»</em>: riferito a un angolo indica un'ampiezza minore di $90^\circ$; riferito a un dolore indica intensità improvvisa; riferito a un suono indica alta frequenza; riferito a una diagnosi o a un'osservazione indica perspicacia analitica. La parola isolata è ambigua; il <strong>co-testo</strong> (le parole e le frasi circostanti) seleziona un'unica accezione valida.</p>

<h3>2. Le cinque famiglie di indizi contestuali</h3>
<p>Anche di fronte a un termine raro o mai incontrato, la prosa saggistica offre quasi sempre indizi locali sufficienti a circoscriverne il significato:</p>
<ul>
  <li><strong>Definizione o riformulazione esplicita:</strong> segnalata da virgole, incisi, due punti, lineette o connettivi come <em>«ossia», «cioè», «vale a dire», «ovvero»</em>.</li>
  <li><strong>Contrasto o antitesi:</strong> segnalata da <em>«a differenza di», «mentre», «ma», «non… bensì», «al contrario»</em>. Se il testo oppone $X$ a un termine noto $Y$, allora $X$ deve collocarsi sul polo semantico opposto a $Y$.</li>
  <li><strong>Sinonimia o parallelismo:</strong> il termine compare coordinato con parole vicine o ripreso nell'arco di due frasi da una sostituzione anaforica.</li>
  <li><strong>Esemplificazione:</strong> segnalata da <em>«come», «quale», «ad esempio», «tra cui»</em>; gli esempi concreti delimitano la classe di oggetti indicata dal termine.</li>
  <li><strong>Relazione causale o funzionale:</strong> il contesto chiarisce l'effetto prodotto da $X$ o il suo scopo, vincolandone la polarità (positiva/negativa) e il dominio d'azione.</li>
</ul>

<div class="passage-box">
  <span class="passage-label">Estratto annotato — Indizio di contrasto e riformulazione</span>
  <p>La risposta del comitato non fu affatto <span class="hl-cue">perentoria</span>: <span class="hl-warn">al contrario</span>, il documento utilizzò formule prudenti e lasciò ampio spazio a future revisioni operative.</p>
</div>
<p>Anche senza ricordare il significato esatto di «perentoria», il connettivo «al contrario» oppone il termine a «formule prudenti» e «ampio spazio a future revisioni»: dunque «perentoria» significa qui <em>categorica, definitiva, indiscutibile</em>.</p>

<h3>3. Il test di sostituzione e la coerenza morfosintattica</h3>
<p>Per verificare se l'opzione $O$ può sostituire il termine $T$, non basta una somiglianza vaga: bisogna inserire mentalmente $O$ al posto di $T$ nella frase originale e controllare quattro vincoli simultanei:</p>
<ol>
  <li><strong>Categoria grammaticale (POS):</strong> nome con nome, aggettivo con aggettivo, verbo con verbo, avverbio con avverbio.</li>
  <li><strong>Reggenza sintattica:</strong> se il testo ha «<em>resiliente</em> rispetto agli urti», il sostituto deve reggere il medesimo complemento senza spezzare la frase.</li>
  <li><strong>Equivalenza di significato:</strong> non deve aggiungere intensità estranea (es. «ridurre» $\neq$ «annientare») né invertire la polarità.</li>
  <li><strong>Coerenza con il registro e la connotazione:</strong> un termine neutro («modifica») non equivale a uno fortemente negativo («stravolgimento»).</li>
</ol>

<h3>4. Denotazione, connotazione, usi figurati e tecnicismi</h3>
<p>Ogni parola combina un nucleo oggettivo (<strong>denotazione</strong>) e una carica valutativa o emotiva associata (<strong>connotazione</strong>). Ad esempio, <em>«ostinato»</em>, <em>«tenace»</em> e <em>«testardo»</em> condividono la denotazione di «persistere in una scelta», ma hanno connotazioni molto diverse (positiva per «tenace», critica/negativa per «testardo» e spesso per «ostinato»).</p>
<p>Infine, nei testi saggistici abbondano gli <strong>usi figurati</strong> (metafore lessicalizzate come «<em>collo di bottiglia</em>» per un punto di rallentamento, «<em>radice del problema</em>» per causa profonda, «<em>terreno fertile</em>» per condizione favorevole) e i <strong>tecnicismi collaterali o specifici</strong> (come «<em>residuo</em>», «<em>inerzia</em>», «<em>satura</em>», «<em>rigore</em>»): vanno sempre tradotti nel registro astratto del discorso, mai presi alla lettera.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Polisemia</div>
  <p>La <strong>polisemia</strong> è la proprietà per cui uno stesso significante linguistico (una parola) raccoglie più significati distinti ma collegati storicamente o metaforicamente (es. <em>«piano»</em>: superficie liscia, livello di un edificio, progetto operativo, volume musicale).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Denotazione e connotazione</div>
  <p>La <strong>denotazione</strong> è il significato letterale, oggettivo e condiviso di un termine. La <strong>connotazione</strong> è l'insieme delle sfumature valutative, emotive, ironiche o di registro (positivo, neutro, negativo, formale, colloquiale) che la parola veicola in quel contesto.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Co-testo e indizio contestuale</div>
  <p>Il <strong>co-testo</strong> è la porzione di testo che precede e segue immediatamente un termine bersaglio. Un <strong>indizio contestuale</strong> è una parola, un connettivo o una costruzione sintattica nel co-testo che restringe in modo logico i significati ammissibili del termine.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Uso figurato (estensione metaforica)</div>
  <p>Si ha <strong>uso figurato</strong> quando un termine viene trasferito dal proprio dominio letterale a un dominio astratto in virtù di una somiglianza strutturale o funzionale (es. <em>«erosione della fiducia»</em>, <em>«frenare l'inflazione»</em>, <em>«spartiacque storico»</em>).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Polarità semantica</div>
  <p>La <strong>polarità semantica</strong> indica l'orientamento valutativo di un termine o di un'espressione rispetto al contesto: positiva ($+$), neutra ($0$) o negativa ($-$). In un quesito di sostituzione la polarità dell'opzione corretta deve coincidere con quella della parola originale.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Criterio formale del test di sostituzione</div>
  <p>Sia $S(T)$ la frase originale contenente il termine bersaglio $T$, e sia $O$ una delle cinque opzioni candidate. L'opzione $O$ è valida se e solo se soddisfa congiuntamente i quattro vincoli:</p>
  $$\text{Valida}(O) \iff \text{POS}(O) = \text{POS}(T) \;\land\; \text{Pol}(O) = \text{Pol}(T) \;\land\; \text{Int}(O) \approx \text{Int}(T) \;\land\; \big(S(O) \equiv S(T)\big),$$
  <p>dove $\text{POS}$ indica la categoria grammaticale, $\text{Pol} \in \{-, 0, +\}$ la polarità connotativa, $\text{Int}$ l'intensità semantica e $S(O) \equiv S(T)$ l'equivalenza complessiva della proposizione sostituita rispetto al co-testo.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regola di inversione sugli indizi di contrasto</div>
  <p>In presenza di un connettivo di opposizione $K \in \{\text{ma, tuttavia, mentre, al contrario, bensì, a differenza di}\}$ tra un termine noto $Y$ e il termine ignoto $T$:</p>
  $$\text{Pol}(T) = -\text{Pol}(Y) \quad \text{e il nucleo semantico di } T \text{ appartiene agli antonimi contestuali di } Y.$$
  <p><strong>Caso limite:</strong> verifica sempre la portata della negazione. In «<em>non</em> $T$, <em>bensì</em> $Y$», vale $\neg T$ in direzione di $Y$, quindi $T$ resta comunque opposto a $Y$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Tipo di indizio</th>
        <th>Marcatori testuali tipici</th>
        <th>Operazione per ricavare il senso di $T$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Definizione</strong></td>
        <td>ossia, cioè, vale a dire, due punti, incisi tra lineette</td>
        <td>Copia il nucleo della spiegazione adiacente.</td>
      </tr>
      <tr>
        <td><strong>Contrasto</strong></td>
        <td>al contrario, mentre, invece, non… bensì, sebbene</td>
        <td>Inverti senso e polarità rispetto al termine noto contrapposto.</td>
      </tr>
      <tr>
        <td><strong>Esemplificazione</strong></td>
        <td>come, ad esempio, tra cui, quali, in particolare</td>
        <td>Individua la proprietà comune che unisce tutti gli esempi.</td>
      </tr>
      <tr>
        <td><strong>Causa / effetto</strong></td>
        <td>poiché, quindi, provocare, impedire, consentire</td>
        <td>Deduci quale proprietà deve avere $T$ per produrre quell'effetto.</td>
      </tr>
      <tr>
        <td><strong>Coordinazione</strong></td>
        <td>e, nonché, o meglio, tanto… quanto</td>
        <td>Allinea $T$ alla polarità e al campo semantico del termine parallelo.</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione teorica 1 — Perché il significato «più famoso» inganna nei testi complessi</div>
  <p>Un vocabolo polisemico $w$ possiede un insieme di accezioni $\{m_1, m_2, \dots, m_k\}$, ordinate per frequenza d'uso nella lingua quotidiana ($m_1$ più comune). Nei quesiti di comprensione verbale, chi costruisce i distrattori sfrutta deliberatamente $m_1$ come esca (es. <em>«economia»</em> intesa come «scienza economica» quando nel testo significa «risparmio», oppure <em>«sterile»</em> inteso come «disinfettato» quando nel testo significa «improduttivo»). Poiché il significato effettivo in un enunciato è funzione del contesto ($m^* = f(w, \text{co-testo})$) e non della media statistica fuori contesto, affidarsi ad $m_1$ senza testare $S(O)$ nel brano viola la struttura semantica del testo. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione teorica 2 — Perché l'equivalenza di polarità elimina rapidamente 2–3 opzioni</div>
  <p>Quando un termine $T$ compare in un giudizio valutativo o in una sequenza causale orientata (es. «una riforma <em>miope</em> ha aggravato il deficit»), il predicato successivo («ha aggravato») fissa la polarità di $T$ al valore negativo ($-$). Ogni opzione con polarità positiva ($+$) o neutra incompatibile («lungimirante», «rigorosa», «tecnica») crea immediatamente una contraddizione pragmatica nella frase sostituita. Questa scrematura per polarità riduce in pochi secondi lo spazio decisionale ai soli candidati semanticamente affini, sui quali applicare il test fine di intensità e sfumatura. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Disambiguazione di un termine polisemico</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>La giunta ha varato un piano di manutenzione ordinaria per mettere in sicurezza le scuole più datate, ma la misura si è rivelata troppo blanda per risolvere le carenze strutturali accumulate in trent'anni.</p>
    </div>
    <p><strong>Richiesta:</strong> individua il significato contestuale di (1) «datate» e (2) «blanda».</p>
    <ol class="step-list">
      <li><strong>«datate»:</strong> non significa «munite di una data scritta» (accezione burocratica) né «scadute»; il contesto («manutenzione», «carenze accumulate in trent'anni») seleziona l'accezione di <em>vecchie, obsolete, costruite da molto tempo</em>.</li>
      <li><strong>«blanda»:</strong> fuori contesto può significare «dolce/mite» (es. luce blanda, dieta blanda). Qui il co-testo («ma… per risolvere le carenze strutturali») le conferisce polarità critica: significa <em>debole, poco incisiva, insufficientemente energica</em>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Ricavare il significato di un termine ricercato da indizi contestuali</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>A differenza dei suoi predecessori, inclini a prolisse digressioni teoriche, il fisico adottò nella relazione conclusiva uno stile lapidario, concentrando i risultati di cinque anni di esperimenti in poche pagine prive di orpelli.</p>
    </div>
    <p><strong>Richiesta:</strong> deduci dal contesto il significato di (1) «prolisse», (2) «lapidario» e (3) «orpelli».</p>
    <ol class="step-list">
      <li><strong>Indizio di contrasto («A differenza di…»):</strong> mette in opposizione diretta «prolisse digressioni teoriche» e «poche pagine». Ne consegue che <strong>«prolisse»</strong> significa <em>eccessivamente lunghe, verbose, ridondanti</em>.</li>
      <li><strong>Polo opposto + spiegazione adiacente:</strong> lo stile <strong>«lapidario»</strong> è l'opposto di prolisso e viene spiegato subito dopo («concentrando… in poche pagine»): dunque significa <em>estremamente conciso, essenziale, incisivo</em> (non «fatto di pietra»!).</li>
      <li><strong>Effetto di privazione («prive di»):</strong> se si possono concentrare i risultati di cinque anni in poche pagine eliminando gli <strong>«orpelli»</strong>, questi devono indicare <em>abbellimenti superflui, dettagli ornamentali non essenziali</em>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Test di sostituzione su un uso figurato (stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>L'eccessiva semplificazione dei dati scientifici nei titoli giornalistici finisce spesso per alimentare aspettative irrealistiche nei lettori. Quando poi le verifiche successive ridimensionano la portata della scoperta, il pubblico percepisce la ricerca come inaffidabile, innescando una progressiva erosione della fiducia nelle istituzioni scientifiche.</p>
    </div>
    <p><strong>Quesito:</strong> Con quale espressione è possibile sostituire «erosione» senza alterare il senso del brano?</p>
    <ol class="step-list">
      <li><strong>Analisi letterale vs figurata:</strong> in geologia «erosione» è la consumazione della roccia ad opera di acqua o vento. Qui è associata a un nome astratto («della fiducia») e all'aggettivo «progressiva»: è un <strong>uso figurato</strong>.</li>
      <li><strong>Definizione del nucleo semantico:</strong> indica un <em>logoramento graduale, una riduzione costante nel tempo</em> (polarità negativa, processo lento e progressivo).</li>
      <li><strong>Test di sostituzione e intensità:</strong> «indebolimento» o «logoramento» funzionano perfettamente con «progressiva… della fiducia». Al contrario, «cancellazione immediata» violerebbe l'aggettivo «progressiva», mentre «evoluzione» sarebbe troppo neutra e ambigua.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Mappa dei cinque indizi contestuali per decodificare un termine ignoto">
    <!-- Central target term -->
    <rect x="292" y="88" width="156" height="54" rx="10" fill="rgba(210,168,255,0.18)" stroke="#d2a8ff" stroke-width="2.2"></rect>
    <text x="370" y="112" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">TERMINE BERSAGLIO</text>
    <text x="370" y="130" font-family="ui-monospace, monospace" font-size="11" fill="#d2a8ff" text-anchor="middle">«T» nel co-testo</text>

    <!-- Connecting lines -->
    <line x1="292" y1="100" x2="210" y2="54" stroke="#58a6ff" stroke-width="1.6"></line>
    <line x1="448" y1="100" x2="530" y2="54" stroke="#f78166" stroke-width="1.6"></line>
    <line x1="292" y1="128" x2="210" y2="176" stroke="#39c5cf" stroke-width="1.6"></line>
    <line x1="448" y1="128" x2="530" y2="176" stroke="#3fb950" stroke-width="1.6"></line>
    <line x1="370" y1="142" x2="370" y2="178" stroke="#e3b341" stroke-width="1.6"></line>

    <!-- Top Left: Definizione -->
    <rect x="24" y="20" width="186" height="62" rx="7" fill="rgba(88,166,255,0.12)" stroke="#58a6ff" stroke-width="1.6"></rect>
    <text x="117" y="42" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">1. DEFINIZIONE</text>
    <text x="117" y="60" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">ossia, cioè, «:», lineette</text>
    <text x="117" y="74" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">spiega T direttamente</text>

    <!-- Top Right: Contrasto -->
    <rect x="530" y="20" width="186" height="62" rx="7" fill="rgba(247,129,102,0.12)" stroke="#f78166" stroke-width="1.6"></rect>
    <text x="623" y="42" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">2. CONTRASTO</text>
    <text x="623" y="60" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">ma, mentre, al contrario</text>
    <text x="623" y="74" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">T = opposto del polo noto</text>

    <!-- Bottom Left: Esempi -->
    <rect x="24" y="156" width="186" height="58" rx="7" fill="rgba(57,197,207,0.12)" stroke="#39c5cf" stroke-width="1.6"></rect>
    <text x="117" y="177" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#39c5cf" text-anchor="middle">3. ESEMPI</text>
    <text x="117" y="195" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">come, ad esempio, tra cui</text>
    <text x="117" y="208" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">delimitano la categoria</text>

    <!-- Bottom Center: Coordinazione -->
    <rect x="276" y="178" width="188" height="42" rx="7" fill="rgba(227,179,65,0.12)" stroke="#e3b341" stroke-width="1.6"></rect>
    <text x="370" y="197" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">5. SINONIMIA / PARALLELISMO</text>
    <text x="370" y="212" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">«e», «nonché», riprese anaforiche</text>

    <!-- Bottom Right: Causa/Effetto -->
    <rect x="530" y="156" width="186" height="58" rx="7" fill="rgba(63,185,80,0.12)" stroke="#3fb950" stroke-width="1.6"></rect>
    <text x="623" y="177" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">4. CAUSA / EFFETTO</text>
    <text x="623" y="195" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">provoca, impedisce, quindi</text>
    <text x="623" y="208" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">fissa funzione e polarità</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le cinque famiglie di indizi contestuali che consentono di inferire il significato di un termine anche senza ricordarne la voce da dizionario.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 160" width="740" height="160" role="img" aria-label="Scala di connotazione e intensità per verificare il sostituto esatto">
    <text x="370" y="28" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#c9d1d9" text-anchor="middle">Esempio di slittamento di intensità e connotazione</text>

    <line x1="60" y1="84" x2="680" y2="84" stroke="#444c56" stroke-width="3"></line>

    <circle cx="110" cy="84" r="9" fill="#58a6ff"></circle>
    <text x="110" y="62" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">DEBOLE</text>
    <text x="110" y="114" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">attenuare</text>
    <text x="110" y="130" font-family="system-ui, sans-serif" font-size="9.5" fill="#9aa4b2" text-anchor="middle">(riduzione lieve)</text>

    <circle cx="300" cy="84" r="10" fill="#3fb950"></circle>
    <text x="300" y="62" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">MEDIO</text>
    <text x="300" y="114" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">ridurre / contenere</text>
    <text x="300" y="130" font-family="system-ui, sans-serif" font-size="9.5" fill="#9aa4b2" text-anchor="middle">(riduzione parziale)</text>

    <circle cx="490" cy="84" r="9" fill="#e3b341"></circle>
    <text x="490" y="62" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">FORTE</text>
    <text x="490" y="114" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">abbattere</text>
    <text x="490" y="130" font-family="system-ui, sans-serif" font-size="9.5" fill="#9aa4b2" text-anchor="middle">(calo drastico)</text>

    <circle cx="640" cy="84" r="9" fill="#f78166"></circle>
    <text x="640" y="62" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">ESTREMO</text>
    <text x="640" y="114" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">annullare</text>
    <text x="640" y="130" font-family="system-ui, sans-serif" font-size="9.5" fill="#9aa4b2" text-anchor="middle">(porta a zero)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Anche verbi dello stesso campo semantico non sono intercambiabili se appartengono a gradi diversi di intensità sulla scala.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Scegliere la definizione più comune da dizionario ignorando il contesto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in «una politica fiscale <em>prudente</em> non garantisce automaticamente il rilancio economico, ma offre un <em>cuscinetto</em> in caso di crisi», intendere «cuscinetto» come oggetto meccanico a sfere.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si tratta di una metafora economica: il contesto («politica fiscale», «in caso di crisi») attiva l'accezione figurata di <em>margine di protezione, riserva ammortizzatrice</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre che l'opzione scelta abbia senso sostituita letteralmente all'interno della frase del brano.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere sinonimi approssimativi con polarità o intensità diversa</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> sostituire «mitigare il rischio» con «eliminare il rischio» oppure «atteggiamento critico» con «atteggiamento ostile».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> «mitigare» indica attenuazione parziale, non azzeramento; «critico» può essere analitico e costruttivo, mentre «ostile» è apertamente contrario.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> confronta polarità ($-, 0, +$) e grado di intensità prima di confermare un sinonimo.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Trascurare la forma grammaticale o la reggenza preposizionale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> di fronte a «un'ipotesi <em>suscettibile di</em> verifica», accettare una sostituzione che richieda «suscettibile che» o un sostantivo al posto di un aggettivo.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se l'inserimento dell'opzione rompe la grammatica della frase originale, l'opzione probabilmente altera anche il ruolo logico della parola.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> rileggi ad alta voce mentalmente l'intero periodo inserendo l'opzione nella posizione esatta del termine da sostituire.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare l'ironia o le virgolette di distanziamento</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere un termine tra virgolette come «soluzione» o «progresso» in un testo critico e dargli il suo valore puramente positivo.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in prosa argomentativa le virgolette ironiche (dette <em>virgolette metalinguistiche o di presa di distanza</em>) segnalano che l'autore mette in dubbio la correttezza o la bontà di quell'etichetta.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla il tono dell'intero paragrafo ogni volta che il termine bersaglio compare tra virgolette o in corsivo enfatico.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Primato del contesto:</strong> la polisemia rende ingannevole il significato più comune isolato; è il co-testo a selezionare l'unica accezione valida.</li>
    <li><strong>Cinque indizi chiave:</strong> definizione/riformulazione, contrasto/opposizione, esemplificazione, relazione causa-effetto e coordinazione/sinonimia.</li>
    <li><strong>Test di sostituzione:</strong> un'opzione è corretta solo se rispetta categoria grammaticale, reggenza sintattica, polarità connotativa ($-, 0, +$) e grado di intensità.</li>
    <li><strong>Usi figurati e tecnicismi:</strong> metafore e termini scientifici vanno decodificati nel registro astratto del passo, mai in senso strettamente letterale.</li>
    <li><strong>Segnali di distanza:</strong> virgolette e corsivi possono invertire o indebolire il significato valutativo ordinario di una parola.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Lo studioso ha mantenuto un atteggiamento <strong>sobrio</strong> durante l'intera intervista, evitando toni allarmistici e limitandosi a riportare i dati verificati dal laboratorio.</p></div><p>Quale dei seguenti significati corrisponde all'aggettivo <strong>«sobrio»</strong> in questo contesto? Motiva la risposta indicando gli indizi contestuali.</p><ul><li>(a) che non ha assunto bevande alcoliche</li><li>(b) misurato, equilibrato ed essenziale</li><li>(c) triste e rassegnato</li></ul>`,
      answer: String.raw`(b) misurato, equilibrato ed essenziale.`,
      solution: String.raw`
<p>La risposta corretta è <strong>(b) misurato, equilibrato ed essenziale</strong>. Il co-testo fornisce due chiari indizi convergenti: un indizio di contrasto («evitando toni allarmistici») e un indizio esplicativo («limitandosi a riportare i dati verificati»). L'accezione (a) è il senso letterale più comune ma del tutto estraneo al passo; l'accezione (c) introduce una connotazione negativa incompatibile con il rigore scientifico descritto.</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Spiega il diverso significato del verbo <strong>«incidere»</strong> nelle seguenti tre frasi:</p><ol><li>«L'artigiano ha inciso le iniziali sul metallo con un bulino.»</li><li>«Le variazioni del cambio possono incidere sensibilmente sui margini di esportazione.»</li><li>«Il chirurgo ha dovuto incidere il tessuto per rimuovere il corpo estraneo.»</li></ol>`,
      answer: String.raw`1) scolpire/intagliare; 2) influire/avere effetto/pesare; 3) tagliare/praticare un taglio.`,
      solution: String.raw`
<ol>
  <li><strong>Scolpire, intagliare, segnare in modo permanente</strong> (indizio: «iniziali», «metallo», «bulino»).</li>
  <li><strong>Influire, avere ripercussioni, pesare</strong> (indizio astratto-economico: «variazioni del cambio», «margini di esportazione», reggenza «su»).</li>
  <li><strong>Tagliare, praticare un'incisione</strong> (indizio medico-anatomico: «chirurgo», «tessuto», «rimuovere»).</li>
</ol>
<p>L'esempio mostra come la stessa voce verbale cambi radicalmente significato in funzione del dominio e delle reggenze preposizionali.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>L'accordo preliminare raggiunto tra i due ministeri presenta un carattere fortemente <strong>effimero</strong>: privo di coperture finanziarie vincolanti e legato all'approvazione di decreti ancora incerti, rischia di dissolversi nel giro di pochi mesi al primo cambio di priorità politiche.</p></div><p>Qual è il significato contestuale di <strong>«effimero»</strong>? Individua sia la polarità connotativa sia gli indizi che la confermano.</p>`,
      answer: String.raw`Significato: di breve durata, transitorio, destinato a svanire rapidamente. Polarità: negativa/critica (fragilità dell'accordo).`,
      solution: String.raw`
<p>Dopo i due punti segue un'ampia <strong>spiegazione/riformulazione</strong>: «privo di coperture… vincolanti», «ancora incerti» e soprattutto «rischia di dissolversi nel giro di pochi mesi». Questi indizi convergono sull'accezione <strong>«di breve durata, precario, destinato a svanire rapidamente»</strong>.</p>
<p>La <strong>polarità connotativa</strong> è nettamente <em>negativa</em> (critica sulla tenuta dell'accordo), distinta dall'uso neutro o poetico che lo stesso aggettivo può assumere descrivendo ad esempio la fioritura di un fiore.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Nei sistemi complessi di distribuzione idrica, la perdita non è mai un semplice incidente isolato, bensì una variabile <strong>endogenamente</strong> connessa all'invecchiamento delle tubature e alle oscillazioni di pressione.</p></div><p>Deduci il significato dell'avverbio <strong>«endogenamente»</strong> usando l'indizio di contrasto della frase e proponi un sostituto più comune.</p>`,
      answer: String.raw`Significato: dall'interno, in modo intrinseco al funzionamento stesso del sistema. Sostituto: «intrinsecamente» oppure «internamente».`,
      solution: String.raw`
<p>La costruzione <strong>«non…, bensì…»</strong> contrappone un «semplice incidente isolato» (casuale/esterno) a una variabile strutturalmente legata a componenti <em>interne</em> della rete («invecchiamento delle tubature e oscillazioni di pressione»).</p>
<p>Anche l'etimologia aiuta (prefisso <em>endo-</em> = «dentro»), ma è il co-testo a confermare con certezza che <strong>«endogenamente»</strong> significa <strong>«dall'interno / in modo intrinseco al sistema»</strong>. Un sostituto pienamente equivalente è <em>«intrinsecamente»</em> (non «accidentalmente» né «dall'esterno»).</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Durante la prima fase della sperimentazione, i ricercatori hanno evitato di trarre conclusioni affrettate dai risultati preliminari, consapevoli che l'entusiasmo iniziale può talvolta <strong>obnubilare</strong> il giudizio critico. Hanno preferito invece replicare la misura in tre laboratori indipendenti e sottoporre i dati grezzi a una revisione cieca prima di annunciare qualsiasi scoperta.</p></div><p>Quale dei seguenti verbi può sostituire correttamente <strong>«obnubilare»</strong> senza alterare il senso del brano?</p>`,
      options: [
        { label: "A", text: "rafforzare" },
        { label: "B", text: "offuscare" },
        { label: "C", text: "annullare definitivamente" },
        { label: "D", text: "accelerare" },
        { label: "E", text: "pubblicare" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Il testo contrappone la cautela metodologica (replicare le misure, revisione cieca) al rischio che l'entusiasmo iniziale comprometta la lucidità del «giudizio critico». Il verbo <strong>«offuscare»</strong> (rendere meno limpido, annebbiare) riproduce esattamente il significato, la categoria grammaticale (infinito transitivo), la polarità negativa e l'intensità moderata («talvolta») di «obnubilare». La risposta esatta è <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> <em>polarità opposta</em>; se l'entusiasmo rafforzasse il giudizio critico, non avrebbe senso evitarne l'effetto.</li>
    <li><strong>C:</strong> <em>slittamento di intensità</em>; indica soppressione totale e irreversibile, molto più forte di un annebbiamento temporaneo.</li>
    <li><strong>D:</strong> <em>fuori campo semantico</em>; accelerare riguarda la velocità, non la lucidità valutativa.</li>
    <li><strong>E:</strong> <em>associazione superficiale</em>; richiama il campo della ricerca scientifica («annunciare») ma è del tutto privo di senso se sostituito davanti a «il giudizio critico».</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>L'adozione di un unico formato aperto per l'archiviazione dei documenti amministrativi non è un capriccio tecnologico, ma un <strong>argine</strong> indispensabile contro l'obsolescenza digitale. Senza standard leggibili indipendentemente dal software proprietario con cui sono stati creati, interi archivi pubblici rischierebbero nel giro di vent'anni di diventare inaccessibili come pergamene sigillate.</p></div><p>Nel brano, il sostantivo <strong>«argine»</strong> è impiegato in senso figurato per indicare:</p>`,
      options: [
        { label: "A", text: "una barriera fisica in muratura destinata a contenere le piene fluviali" },
        { label: "B", text: "un ostacolo burocratico che rallenta la digitalizzazione degli archivi" },
        { label: "C", text: "uno strumento di protezione e contenimento rispetto a un rischio futuro" },
        { label: "D", text: "una copia di sicurezza cartacea conservata nei depositi comunali" },
        { label: "E", text: "un limite temporale di vent'anni oltre il quale i file vengono eliminati" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Qui «argine» è una metafora tratta dall'idraulica e applicata a «contro l'obsolescenza digitale». Poiché la frase lo qualifica come «indispensabile» e lo oppone a un «capriccio tecnologico», la sua polarità è positiva: designa un <strong>mezzo di difesa/contenimento</strong> che protegge gli archivi dal rischio di diventare illeggibili nel tempo. La risposta corretta è <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> <em>senso letterale</em>; incompatibile con il dominio astratto della conservazione digitale.</li>
    <li><strong>B:</strong> <em>polarità opposta</em>; «argine» ha qui funzione positiva e indispensabile, non di freno burocratico negativo.</li>
    <li><strong>D:</strong> <em>invenzione estranea</em>; il brano parla di formati digitali aperti, non di copie cartacee.</li>
    <li><strong>E:</strong> <em>confusione con un altro dettaglio</em>; «vent'anni» è il tempo stimato per la perdita di accessibilità, non la definizione di «argine».</li>
  </ul>
</div>
`
    }
  ]
};
