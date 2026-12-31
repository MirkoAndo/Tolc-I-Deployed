window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-02"] = {
  id: "m3-02",
  sections: {
    intro: String.raw`
<p>Comprendere un testo espositivo, scientifico o storico significa soprattutto ricostruire <em>che cosa produce che cosa</em>. I quesiti su <strong>causa ed effetto</strong> nel TOLC-I («Qual è la causa principale di…», «Quale conseguenza deriva da…», «Secondo il brano, $X$ determina $Y$ perché…») sfruttano spesso tre errori cognitivi molto rapidi: invertire la direzione del legame, confondere una semplice coincidenza temporale con una causalità reale, oppure scambiare un <em>fine</em> (obiettivo intenzionale) per una <em>causa</em> o un effetto già realizzato.</p>
<p>In questa lezione imparerai a mappare con chiarezza frecce causali, catene a più anelli, concause multiple e distinzioni logiche tra causa sufficiente, causa necessaria e condizione abilitante.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere e distinguere i <strong>marcatori causali, consecutivi e finali</strong>, verificando sempre quale membro precede e quale segue nel tempo e nella logica.</li>
  <li>Evitare l'<strong>inversione causa-effetto</strong> nelle frasi costruite in ordine inverso (effetto prima, causa dopo) o al passivo.</li>
  <li>Ricostruire <strong>catene causali</strong> ($A \to B \to C$), <strong>concause</strong> ($A_1 \land A_2 \to E$) e cause indirette senza saltare gli anelli intermedi.</li>
  <li>Distinguere tra <strong>correlazione/successione temporale</strong> e <strong>nesso causale effettivo</strong> (evitando la fallacia <em>post hoc</em>).</li>
  <li>Separare <strong>causa sufficiente</strong>, <strong>causa necessaria</strong> e <strong>condizione abilitante (fattore predisponente)</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiama <a href="#lesson/m1-01">1.1 Architettura del testo e coesione</a> (connettivi e progressione lineare tipica dei processi causali), <a href="#lesson/m2-03">2.3 Informazioni implicite</a> (non inferire cause da semplici correlazioni) e <a href="#lesson/m3-01">3.1 Riconoscimento della tesi dell'autore</a> (distinguere una causa effettiva da un argomento retorico).</p>
`,
    theory: String.raw`
<h3>1. Marcatori causali, consecutivi e finali</h3>
<p>L'ordine delle parole in una frase italiana <em>non</em> coincide sempre con l'ordine cronologico dei fatti. Sono i connettivi e i verbi a fissare la direzione della freccia $C \to E$:</p>
<ul>
  <li><strong>Marcatori causali (introducono la CAUSA $C$):</strong> <em>perché, poiché, giacché, in quanto, dal momento che, dato che, a causa di, grazie a, in seguito a, per effetto di</em>. Verbi tipici con soggetto-effetto: <em>deriva da, scaturisce da, è provocato da, dipende da, è dovuto a</em>.</li>
  <li><strong>Marcatori consecutivi (introducono l'EFFETTO $E$):</strong> <em>quindi, pertanto, dunque, perciò, di conseguenza, così da, sicché, ne consegue che</em>. Verbi tipici con soggetto-causa: <em>provoca, determina, genera, innesca, induce, causa, favorisce</em>.</li>
  <li><strong>Marcatori finali (introducono uno SCOPO intenzionale $S$):</strong> <em>affinché, allo scopo di, al fine di, per (+ infinito con valore finale), in modo da</em>. Attenzione: dire «il Comune ha aumentato i biglietti <em>per</em> ridurre il deficit» dichiara l'<em>obiettivo</em>, non dimostra che il deficit sia effettivamente diminuito!</li>
</ul>

<h3>2. Direzione causale e rischio di inversione</h3>
<div class="passage-box">
  <span class="passage-label">Confronto di direzione sintattica</span>
  <p><strong>Frase A (causa → effetto):</strong> «<span class="hl-cue">L'aumento della salinità</span> ha provocato <span class="hl-ok">la scomparsa delle specie d'acqua dolce</span>.» ($C \to E$)</p>
  <p><strong>Frase B (effetto ← causa):</strong> «<span class="hl-ok">La scomparsa delle specie d'acqua dolce</span> è dipesa da <span class="hl-cue">l'aumento della salinità</span>.» ($E \leftarrow C$, cioè ancora $C \to E$!)</p>
</div>
<p>Le frasi A e B esprimono la <strong>stessa identica direzione causale</strong>. Molti errori nei quesiti TOLC-I nascono dal leggere in fretta una frase di tipo B e invertire soggetto e complemento («la scomparsa delle specie ha causato l'aumento della salinità»).</p>

<h3>3. Catene causali, concause e cause indirette</h3>
<p>I fenomeni complessi raramente presentano un singolo rapporto $C \to E$. Nei brani saggistici e scientifici si incontrano soprattutto due configurazioni:</p>
<ul>
  <li><strong>Catena causale ($A \to B \to C$):</strong> $A$ provoca $B$, che a sua volta provoca $C$. Qui $A$ è la <em>causa remota/indiretta</em> di $C$, mentre $B$ è la <em>causa prossima/diretta</em> di $C$ (ed effetto di $A$).</li>
  <li><strong>Concause / multifattorialità ($A_1 + A_2 + A_3 \to E$):</strong> l'effetto $E$ nasce dalla somma o dall'interazione di più fattori. Attenzione ai distrattori che trasformano «uno dei fattori principali» in «l'unica causa»!</li>
  <li><strong>Causa comune ($Z \to X$ e $Z \to Y$):</strong> due eventi $X$ e $Y$ crescono o calano insieme non perché $X$ causi $Y$, ma perché entrambi dipendono da una terza variabile $Z$ (es. in estate aumentano sia le vendite di gelati sia gli annegamenti, ma la causa comune $Z$ è la temperatura estiva!).</li>
</ul>

<h3>4. Correlazione temporale vs nesso causale</h3>
<p>Che un evento $B$ avvenga <em>dopo</em> un evento $A$ (o insieme ad $A$) non dimostra automaticamente che $A$ sia la causa di $B$. Scambiare la successione temporale con una causazione si chiama fallacia <strong><em>post hoc ergo propter hoc</em></strong> («dopo questo, quindi a causa di questo»). Quando un testo segnala esplicitamente «correlazione», «associazione statistica», «concomitanza» o «simultaneità», occorre difendere questa cautela e scartare le opzioni che parlano di «causa dimostrata» o «determina direttamente».</p>

<h3>5. Causa sufficiente, necessaria e fattore predisponente</h3>
<p>Non tutte le cause hanno la stessa forza:</p>
<ul>
  <li><strong>Causa sufficiente:</strong> da sola basta a produrre l'effetto ($C \Rightarrow E$).</li>
  <li><strong>Causa necessaria:</strong> senza di essa l'effetto non può verificarsi ($E \Rightarrow C$), ma da sola può non bastare.</li>
  <li><strong>Condizione abilitante / fattore predisponente:</strong> aumenta la probabilità dell'effetto (es. <em>«favorisce», «agevola», «può contribuire a», «rende più probabile»</em>), senza essere né necessaria né sufficiente.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Nesso causale (causa ed effetto)</div>
  <p>Si ha <strong>nesso causale</strong> ($C \to E$) quando l'evento o condizione $C$ (causa) contribuisce effettivamente a produrre, modificare o impedire l'evento o stato $E$ (effetto), generando una dipendenza asimmetrica (di norma $C$ non precede mai temporalmente il proprio effetto).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Concausa e catena causale</div>
  <p>Una <strong>concausa</strong> è uno dei molteplici fattori che concorrono a produrre uno stesso effetto $E$. Una <strong>catena causale</strong> è una sequenza ordinata di transizioni ($A \to B \to C$) in cui ciascun anello intermedio è effetto di ciò che lo precede e causa di ciò che lo segue.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Correlazione (e variabile confondente)</div>
  <p>La <strong>correlazione</strong> descrive la tendenza di due fenomeni $X$ e $Y$ a variare insieme nel tempo o nello spazio, senza specificare se uno causi l'altro. Quando entrambi dipendono da un terzo fattore $Z$ nascosto, $Z$ prende il nome di <strong>causa comune</strong> o <strong>variabile confondente</strong>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Fallacia <em>post hoc ergo propter hoc</em></div>
  <p>È l'errore logico che consiste nel dedurre un rapporto di causa-effetto esclusivamente dal fatto che un evento $B$ si sia verificato temporalmente dopo un evento $A$ («$A$ è successo prima di $B$, dunque $A$ ha causato $B$»).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Causa vs fine (scopo intenzionale)</div>
  <p>La <strong>causa</strong> riguarda ciò che ha prodotto un evento (passato o meccanismo reale). Il <strong>fine</strong> (o scopo) esprime l'intenzione futura di un agente umano o istituzionale («al fine di…», «affinché…») e non prova di per sé che l'effetto desiderato si sia verificato.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formalizzazione delle configurazioni causali</div>
  <ul>
    <li><strong>Catena transitiva:</strong> $A \to B \land B \to C \;\implies\; A \to_{\text{indiretta}} C$ ($A$ causa remota, $B$ causa prossima).</li>
    <li><strong>Concause necessarie congiunte:</strong> $(A_1 \land A_2) \to E$ (togliere solo $A_1$ impedisce $E$, ma la sola presenza di $A_1$ non basta senza $A_2$).</li>
    <li><strong>Cause alternative sufficienti:</strong> $(A_1 \lor A_2) \to E$ (basta una qualsiasi delle due per generare $E$; se $E$ si verifica, non si può dedurre quale delle due sia intervenuta).</li>
    <li><strong>Causa comune (correlazione spuria):</strong> $(Z \to X) \land (Z \to Y) \;\not\!\!\implies\; (X \to Y)$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Categoria di marcatore</th>
        <th>Espressioni tipiche</th>
        <th>Direzione logica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Introduce la causa</strong></td>
        <td><em>poiché, perché, giacché, in quanto, dovuto a, causato da, a seguito di</em></td>
        <td>Effetto $\leftarrow$ <strong>Causa</strong> (cioè $C \to E$)</td>
      </tr>
      <tr>
        <td><strong>Introduce l'effetto</strong></td>
        <td><em>quindi, pertanto, dunque, di conseguenza, provoca, genera, innesca</em></td>
        <td>Causa $\to$ <strong>Effetto</strong></td>
      </tr>
      <tr>
        <td><strong>Fattore predisponente</strong></td>
        <td><em>favorisce, agevola, accresce il rischio di, contribuisce a, può indurre</em></td>
        <td>$C$ alza $P(E)$ (non è causa unica né certa)</td>
      </tr>
      <tr>
        <td><strong>Correlazione / tempo</strong></td>
        <td><em>è associato a, in concomitanza con, dopo che, parallelamente a</em></td>
        <td><span class="cell-warn">Non garantisce $C \to E$!</span></td>
      </tr>
      <tr>
        <td><strong>Fine intenzionale</strong></td>
        <td><em>affinché, allo scopo di, al fine di, per ottenere</em></td>
        <td><span class="cell-warn">Intenzione $\neq$ effetto realizzato</span></td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione teorica 1 — Perché la correlazione non implica causalità (tre ipotesi concorrenti)</div>
  <p>Supponiamo di osservare che due fenomeni $X$ e $Y$ variano nella stessa direzione (es. le città con più biblioteche registrano anche un reddito medio più alto). La sola osservazione correlativa è compatibile con almeno <strong>tre strutture causali distinte</strong>:</p>
  <ol>
    <li><strong>Causalità diretta:</strong> $X \to Y$ (le biblioteche fanno crescere il reddito);</li>
    <li><strong>Causalità inversa:</strong> $Y \to X$ (le città più ricche possono finanziare più biblioteche);</li>
    <li><strong>Causa comune ($Z$):</strong> $Z \to X$ e $Z \to Y$ (un tessuto economico-culturale storico o un'amministrazione efficiente favorisce entrambi).</li>
  </ol>
  <p>Finché il testo non fornisce un meccanismo causale o una prova di controllo che escluda le ipotesi (2) e (3), concludere $X \to Y$ è logicamente illecito. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione teorica 2 — Differenza logica tra concausa e causa unica</div>
  <p>Se un brano dichiara che l'effetto $E$ è prodotto dall'azione combinata di più concause ($C_1 \land C_2 \to E$), l'affermazione <em>«$C_1$ è da sola sufficiente a produrre $E$»</em> risulta falsa ogni volta che $C_2$ sia assente. Analogamente, l'affermazione <em>«$C_1$ è l'unica causa di $E$»</em> contraddice direttamente il testo che menziona $C_2$. Rispettare lo statuto di «concausa» o «fattore concorrente» preserva la validità del nesso causale descritto. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Non invertire causa ed effetto in frasi inverse o passive</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>Il netto calo delle fioriture primaverili nei frutteti di pianura è stato causato da una gelata tardiva verificatasi a fine aprile, la quale ha inoltre costretto i consorzi agricoli a rivedere al ribasso le stime di raccolto estivo.</p>
    </div>
    <p><strong>Richiesta:</strong> traccia lo schema direzionale esatto di causa ed effetti.</p>
    <ol class="step-list">
      <li><strong>Rilevamento del verbo passivo:</strong> «$A$ è stato causato da $B$» significa $B \to A$ (non $A \to B$). Qui $B =$ gelata tardiva di fine aprile, $A =$ netto calo delle fioriture primaverili.</li>
      <li><strong>Secondo effetto della stessa causa («la quale»):</strong> il pronome relativo femminile singolare riprende «una gelata tardiva», quindi la gelata è causa anche della revisione al ribasso delle stime di raccolto estivo.</li>
      <li><strong>Schema corretto:</strong> Gelata tardiva $\to$ (1) calo delle fioriture primaverili; (2) revisione al ribasso delle stime di raccolto estivo.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Ricostruire una catena causale con causa remota e causa prossima</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>L'eccessivo apporto di fertilizzanti azotati nei campi adiacenti al lago stimola la crescita incontrollata di alghe superficiali. Quando queste muoiono e si decompongono, i batteri aerobi consumano grandi quantità di ossigeno disciolto nell'acqua. Di conseguenza, gli strati profondi del bacino diventano ipossici, provocando la migrazione o la moria di diverse specie ittiche stanziali.</p>
    </div>
    <p><strong>Richiesta:</strong> costruisci la catena completa a 4 anelli e distingui tra causa remota e causa prossima della moria dei pesci.</p>
    <ol class="step-list">
      <li><strong>Anello 1 → Anello 2:</strong> eccessivo apporto di fertilizzanti azotati $\to$ proliferazione incontrollata di alghe superficiali.</li>
      <li><strong>Anello 2 → Anello 3:</strong> morte/decomposizione delle alghe + azione dei batteri aerobi $\to$ forte consumo di ossigeno disciolto (ipossia degli strati profondi).</li>
      <li><strong>Anello 3 → Anello 4:</strong> ipossia degli strati profondi $\to$ migrazione o moria di specie ittiche stanziali.</li>
      <li><strong>Distinzione:</strong> la <em>causa prossima (diretta)</em> della moria dei pesci è la carenza di ossigeno (ipossia); la <em>causa remota (indiretta)</em> che ha innescato l'intero processo è l'eccesso di fertilizzanti azotati.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Correlazione spuria, causa comune e fine (stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>Nei quartieri che negli ultimi cinque anni hanno registrato la maggiore apertura di nuove caffetterie e librerie indipendenti si osserva anche un forte aumento dei canoni di affitto. Sebbene alcuni commentatori attribuiscano il rincaro immobiliare a questi esercizi commerciali, gli urbanisti segnalano che entrambi i fenomeni tendono a concentrarsi in aree già interessate da importanti progetti di riqualificazione pubblica e dal potenziamento delle linee metropolitane. Per contenere l'espulsione dei residenti storici, il comune ha inoltre introdotto un fondo di sostegno agli affitti calmierati.</p>
    </div>
    <p><strong>Quesito:</strong> Quale lettura causale è realmente sostenuta dal brano?</p>
    <ol class="step-list">
      <li><strong>Correlazione osservata:</strong> aumento di caffetterie/librerie ($X$) e aumento degli affitti ($Y$) coesistono negli stessi quartieri.</li>
      <li><strong>Rifiuto del nesso diretto semplicistico:</strong> il testo presenta l'ipotesi $X \to Y$ con tono scettico («Sebbene alcuni commentatori attribuiscano…») e propone una <strong>causa comune ($Z$)</strong>: la riqualificazione pubblica e il potenziamento della metropolitana favoriscono sia $X$ sia $Y$.</li>
      <li><strong>Distinzione fine vs effetto:</strong> l'ultima frase introduce un <em>fine</em> («Per contenere l'espulsione…»): non dimostra affatto che il fondo abbia già bloccato l'aumento degli affitti.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Quattro schemi causali a confronto: catena, concause, causa comune e causalità inversa">
    <!-- Top Left: Catena -->
    <rect x="20" y="20" width="340" height="90" rx="8" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="190" y="42" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">1. Catena causale (remota → prossima)</text>
    <rect x="40" y="58" width="72" height="34" rx="5" fill="rgba(88,166,255,0.16)" stroke="#58a6ff"></rect>
    <text x="76" y="79" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">A</text>
    <path d="M112 75 L146 75" stroke="#58a6ff" stroke-width="2"></path>
    <polygon points="146,70 154,75 146,80" fill="#58a6ff"></polygon>
    <rect x="154" y="58" width="72" height="34" rx="5" fill="rgba(57,197,207,0.16)" stroke="#39c5cf"></rect>
    <text x="190" y="79" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">B</text>
    <path d="M226 75 L260 75" stroke="#39c5cf" stroke-width="2"></path>
    <polygon points="260,70 268,75 260,80" fill="#39c5cf"></polygon>
    <rect x="268" y="58" width="72" height="34" rx="5" fill="rgba(63,185,80,0.16)" stroke="#3fb950"></rect>
    <text x="304" y="79" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">C</text>

    <!-- Top Right: Concause -->
    <rect x="380" y="20" width="340" height="90" rx="8" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="550" y="42" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">2. Concause (multifattorialità)</text>
    <rect x="410" y="50" width="76" height="22" rx="4" fill="rgba(88,166,255,0.16)" stroke="#58a6ff"></rect>
    <text x="448" y="65" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">Fattore 1</text>
    <rect x="410" y="78" width="76" height="22" rx="4" fill="rgba(210,168,255,0.16)" stroke="#d2a8ff"></rect>
    <text x="448" y="93" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">Fattore 2</text>
    <path d="M486 61 L564 73" stroke="#9aa4b2" stroke-width="1.8"></path>
    <path d="M486 89 L564 77" stroke="#9aa4b2" stroke-width="1.8"></path>
    <polygon points="562,70 572,75 562,80" fill="#3fb950"></polygon>
    <rect x="574" y="58" width="110" height="34" rx="5" fill="rgba(63,185,80,0.18)" stroke="#3fb950"></rect>
    <text x="629" y="79" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Effetto E</text>

    <!-- Bottom Left: Causa comune -->
    <rect x="20" y="124" width="340" height="90" rx="8" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="190" y="146" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">3. Causa comune (correlazione tra X e Y)</text>
    <rect x="140" y="156" width="100" height="26" rx="5" fill="rgba(227,179,65,0.18)" stroke="#e3b341"></rect>
    <text x="190" y="173" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">Causa Z</text>
    <path d="M140 176 L106 188" stroke="#e3b341" stroke-width="1.8"></path>
    <path d="M240 176 L274 188" stroke="#e3b341" stroke-width="1.8"></path>
    <rect x="44" y="182" width="60" height="24" rx="4" fill="#1c2128" stroke="#444c56"></rect>
    <text x="74" y="198" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">X</text>
    <rect x="276" y="182" width="60" height="24" rx="4" fill="#1c2128" stroke="#444c56"></rect>
    <text x="306" y="198" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">Y</text>
    <line x1="108" y1="194" x2="272" y2="194" stroke="#f78166" stroke-width="1.3" stroke-dasharray="4,4"></line>
    <text x="190" y="207" font-family="system-ui, sans-serif" font-size="9.5" fill="#f78166" text-anchor="middle">X e Y correlati, ma X ↛ Y</text>

    <!-- Bottom Right: Inversione -->
    <rect x="380" y="124" width="340" height="90" rx="8" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="550" y="146" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">4. Trappola: inversione di direzione</text>
    <rect x="410" y="160" width="96" height="32" rx="5" fill="rgba(88,166,255,0.14)" stroke="#58a6ff"></rect>
    <text x="458" y="180" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Effetto E</text>
    <path d="M586 176 L516 176" stroke="#3fb950" stroke-width="2.2"></path>
    <polygon points="516,171 508,176 516,181" fill="#3fb950"></polygon>
    <text x="547" y="168" font-family="system-ui, sans-serif" font-size="9.5" fill="#3fb950" text-anchor="middle">«dovuto a»</text>
    <rect x="588" y="160" width="100" height="32" rx="5" fill="rgba(210,168,255,0.16)" stroke="#d2a8ff"></rect>
    <text x="638" y="180" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Causa C</text>
    <text x="550" y="206" font-family="system-ui, sans-serif" font-size="9.5" fill="#9aa4b2" text-anchor="middle">Ordine di lettura ≠ ordine causale (sempre C → E)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le quattro strutture causali ricorrenti nei testi del TOLC-I e il controllo della direzione effettiva della freccia.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 160" width="740" height="160" role="img" aria-label="Scala della forza causale: correlazione, condizione abilitante, concausa, causa sufficiente">
    <text x="370" y="28" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#c9d1d9" text-anchor="middle">Gradazione della forza causale nel linguaggio saggistico</text>

    <line x1="65" y1="84" x2="675" y2="84" stroke="#444c56" stroke-width="3"></line>

    <circle cx="105" cy="84" r="9" fill="#9aa4b2"></circle>
    <text x="105" y="61" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#9aa4b2" text-anchor="middle">CORRELAZIONE</text>
    <text x="105" y="114" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">coincide con,</text>
    <text x="105" y="129" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">si associa a</text>

    <circle cx="285" cy="84" r="9" fill="#58a6ff"></circle>
    <text x="285" y="61" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#58a6ff" text-anchor="middle">PREDISPONENTE</text>
    <text x="285" y="114" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">favorisce, facilita,</text>
    <text x="285" y="129" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">aumenta il rischio</text>

    <circle cx="465" cy="84" r="9" fill="#e3b341"></circle>
    <text x="465" y="61" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#e3b341" text-anchor="middle">CONCAUSA</text>
    <text x="465" y="114" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">contribuisce a,</text>
    <text x="465" y="129" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">uno dei fattori</text>

    <circle cx="635" cy="84" r="9" fill="#3fb950"></circle>
    <text x="635" y="61" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#3fb950" text-anchor="middle">CAUSA DIRETTA</text>
    <text x="635" y="114" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">determina, provoca,</text>
    <text x="635" y="129" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">genera direttamente</text>

    <text x="370" y="150" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Un'opzione che si sposta verso destra rispetto al testo altera indebitamente la forza del legame causale.</text>
  </svg>
  <div class="visual-caption">Figura 2 — Non confondere la semplice correlazione o un fattore predisponente con una causa diretta ed esclusiva.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Invertire causa ed effetto nelle costruzioni con «dovuto a» o «dipende da»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere «L'erosione della costa è dovuta alla costruzione della diga» e selezionare «l'erosione della costa ha provocato la costruzione della diga».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si scambia l'ordine di comparsa dei sostantivi per la direzione causale, ignorando la semantica passiva/inversa del verbo («è dovuta a», «deriva da», «dipende da»).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riscrivi mentalmente la frase nella forma attiva standard «$C$ ha causato $E$» verificando quale evento deve accadere prima dell'altro.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere una coincidenza temporale con una causa (<em>post hoc</em>)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere «Dopo l'introduzione del nuovo orario scolastico le assenze sono scese del 10%» e concludere che il nuovo orario ha dimostrato di ridurre le assenze.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la semplice successione temporale non esclude concause esterne (es. un inverno più mite o minori epidemie stagionali).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica se il testo fornisce un marcatore causale esplicito o solo una sequenza temporale/correlativa.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Trasformare una concausa nell'«unica causa»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> di fronte a «Il calo demografico, unito all'invecchiamento e alla scarsità di servizi, spiega la chiusura delle scuole rurali», scegliere «la chiusura delle scuole rurali dipende esclusivamente dal calo demografico».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> parole come «esclusivamente», «soltanto», «unicamente» cancellano le altre concause esplicitamente elencate dal testo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre che non compaiano altri fattori coordinati con «e», «inoltre», «nonché», «aggravato da» nello stesso paragrafo.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere lo scopo intenzionale con l'effetto realmente ottenuto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere «L'ente ha introdotto un incentivo <em>al fine di</em> favorire l'acquisto di biciclette elettriche» e concludere «l'incentivo ha già aumentato le vendite di biciclette elettriche».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la proposizione finale descrive la motivazione progettuale di chi ha agito, non il risultato empirico effettivo della misura.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> cerca nel testo verbi di esito effettivo (<em>ha prodotto, si è registrato, è emerso che</em>) prima di dare per raggiunto un obiettivo dichiarato.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Marcatori chiave:</strong> causali (<em>poiché, dovuto a, deriva da</em>) indicano $C$; consecutivi (<em>quindi, di conseguenza, provoca</em>) indicano $E$; finali (<em>affinché, per, al fine di</em>) indicano solo uno scopo.</li>
    <li><strong>Ordine ≠ direzione:</strong> riscrivi sempre il nesso nella forma canonica $C \to E$, specialmente in presenza di forme passive o verbi come <em>dipende da / scaturisce da</em>.</li>
    <li><strong>Catene e concause:</strong> distingui tra causa prossima e causa remota ($A \to B \to C$) e non trasformare mai una concausa in causa unica.</li>
    <li><strong>Correlazione ≠ causalità:</strong> vigila sulla fallacia <em>post hoc</em> e verifica l'eventuale presenza di una causa comune $Z$ ($Z \to X, Z \to Y$).</li>
    <li><strong>Forza causale:</strong> rispetta la differenza tra fattore predisponente (<em>favorisce</em>), concausa (<em>contribuisce a</em>) e causa sufficiente (<em>determina</em>).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Per ciascuna frase indica qual è la <strong>causa</strong>, qual è l'<strong>effetto</strong> (oppure se è presente uno <strong>scopo</strong> non ancora realizzato):</p><ol><li>«L'interruzione della linea elettrica è stata provocata dalla caduta di un albero sui cavi durante la tempesta.»</li><li>«L'azienda ha ridotto i turni notturni allo scopo di migliorare il benessere del personale.»</li><li>«La scarsa ventilazione dell'aula ha favorito l'accumulo di anidride carbonica, inducendo sonnolenza negli studenti.»</li></ol>`,
      answer: String.raw`1) Causa: caduta di un albero sui cavi; Effetto: interruzione della linea elettrica. 2) Azione: riduzione dei turni notturni; Scopo (non effetto accertato): migliorare il benessere del personale. 3) Catena causale: scarsa ventilazione → accumulo di CO2 → sonnolenza negli studenti.`,
      solution: String.raw`
<ol>
  <li><strong>Forma passiva inversa:</strong> «è stata provocata da» inverte l'ordine lineare. Causa = caduta dell'albero sui cavi; Effetto = interruzione della linea elettrica.</li>
  <li><strong>Proposizione finale:</strong> «allo scopo di» introduce l'intenzione gestionale (<em>fine</em>), non la prova empirica che il benessere sia effettivamente migliorato.</li>
  <li><strong>Catena a 3 anelli:</strong> scarsa ventilazione (causa remota) $\to$ accumulo di $\text{CO}_2$ (effetto intermedio / causa prossima) $\to$ sonnolenza negli studenti (effetto finale).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Individua quale delle seguenti frasi contiene un errore di <strong>inversione causa-effetto</strong> rispetto alla frase sorgente: <em>«Il miglioramento dell'isolamento termico ha ridotto sensibilmente i consumi di gas per il riscaldamento.»</em></p><ol><li>«La sensibile riduzione dei consumi di gas deriva dal miglioramento dell'isolamento termico.»</li><li>«Il miglioramento dell'isolamento termico è stato determinato dal calo dei consumi di gas.»</li><li>«Grazie a un migliore isolamento termico, i consumi di gas per il riscaldamento sono diminuiti nettamente.»</li></ol>`,
      answer: String.raw`La frase 2 contiene l'inversione causa-effetto errata.`,
      solution: String.raw`
<p>Nella frase sorgente la direzione è: <strong>isolamento termico migliorato $\to$ riduzione consumi di gas</strong>. Le frasi 1 («deriva dal») e 3 («Grazie a») preservano esattamente la stessa freccia logica. La <strong>frase 2</strong> («è stato determinato dal calo dei consumi di gas») inverte illegittimamente la freccia, trasformando l'effetto nella causa.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Negli ultimi tre anni i paesi che hanno registrato la più rapida diffusione delle bici elettriche hanno anche osservato una diminuzione degli infortuni gravi da caduta nei centri storici. Tuttavia, diversi studiosi di sicurezza stradale ricordano che negli stessi paesi sono stati contestualmente estesi i limiti di velocità a 30 km/h e raddoppiati i percorsi ciclabili protetti.</p></div><p>Spiega quale ipotesi di causalità semplice viene messa in discussione e quale modello causale alternativo suggerisce il brano.</p>`,
      answer: String.raw`Viene messa in discussione l'idea che la diffusione delle bici elettriche causi direttamente il calo degli infortuni. Il brano suggerisce la presenza di cause comuni/confondenti (estensione delle zone 30 km/h e raddoppio delle ciclabili protette), che spiegano meglio (o accompagnano) la riduzione degli infortuni gravi.`,
      solution: String.raw`
<p>La prima frase espone una semplice <strong>correlazione concomitante</strong>: diffusione di bici elettriche ($X$) e calo degli infortuni gravi ($Y$). Il connettivo «Tuttavia» avverte contro la conclusione frettolosa $X \to Y$ introducendo due <strong>variabili confondenti (possibili cause alternative/comuni)</strong>: l'estensione dei limiti a 30 km/h e il raddoppio delle piste ciclabili protette. Queste misure infrastrutturali e normative rendono più sicura la circolazione urbana e possono spiegare sia la minore gravità degli infortuni sia la maggiore diffusione delle bici elettriche.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>La crescente difficoltà delle piccole librerie indipendenti non è attribuibile soltanto alla concorrenza del commercio elettronico. Ad essa si sommano l'innalzamento dei canoni di locazione nei centri storici, la riduzione del tempo medio dedicato alla lettura e l'aumento dei costi logistici di distribuzione.</p></div><p>Costruisci lo schema causale del brano e valuta la frase: <em>«Eliminare il commercio elettronico riporterebbe tutte le piccole librerie alla piena prosperità»</em>.</p>`,
      answer: String.raw`Schema a concause (4 fattori convergenti verso la difficoltà delle librerie). La frase proposta è falsa/non sostenuta dal brano perché ignora le altre tre concause esplicitamente elencate.`,
      solution: String.raw`
<p>Il testo descrive un tipico modello a <strong>concause multiple</strong>: $C_1$ (commercio elettronico) + $C_2$ (canoni di locazione in crescita) + $C_3$ (meno tempo medio di lettura) + $C_4$ (maggiori costi logistici) $\to$ difficoltà delle piccole librerie indipendenti.</p>
<p>Di conseguenza, l'affermazione proposta è <strong>errata</strong> rispetto al testo: tratta $C_1$ come l'unica causa sufficiente e necessaria, ignorando che rimuovere il commercio elettronico lascerebbe attive le altre tre cause ($C_2, C_3, C_4$).</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>L'inquinamento da microplastiche nelle acque costiere non è un fenomeno limitato ai rifiuti abbandonati direttamente sulle spiagge. Gran parte delle particelle microscopiche deriva infatti dal lavaggio domestico di tessuti sintetici, le cui fibre attraversano i filtri degli impianti di depurazione convenzionali prima di raggiungere i fiumi e, tramite questi, il mare. Il degrado progressivo delle reti da pesca e l'usura degli pneumatici sull'asfalto contribuiscono ulteriormente ad alimentare il carico complessivo.</p></div><p>Secondo il brano, quale affermazione descrive <strong>correttamente</strong> un rapporto di causa-effetto?</p>`,
      options: [
        { label: "A", text: "I rifiuti abbandonati sulle spiagge costituiscono l'unica origine delle microplastiche costiere." },
        { label: "B", text: "Le fibre provenienti dal lavaggio di tessuti sintetici riescono a raggiungere il mare anche perché i filtri dei depuratori convenzionali non le trattengono integralmente." },
        { label: "C", text: "La presenza di microplastiche nei fiumi determina il degrado progressivo delle reti da pesca." },
        { label: "D", text: "L'usura degli pneumatici è la causa principale della produzione di tessuti sintetici domestici." },
        { label: "E", text: "Installare nuovi depuratori convenzionali annullerebbe del tutto l'inquinamento costiero da microplastiche." }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Il testo traccia una chiara catena causale: lavaggio di tessuti sintetici $\to$ rilascio di fibre $\to$ attraversamento dei filtri dei depuratori convenzionali $\to$ arrivo nei fiumi $\to$ arrivo in mare. L'opzione <strong>B</strong> riproduce fedelmente questo nesso senza esagerazioni né inversioni. La risposta corretta è <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> contraddice la prima frase («non è un fenomeno limitato ai rifiuti abbandonati direttamente sulle spiagge»).</li>
    <li><strong>C:</strong> <em>inversione causale</em>; è il degrado delle reti a contribuire alle microplastiche, non viceversa.</li>
    <li><strong>D:</strong> collega arbitrariamente due concause indipendenti tra loro.</li>
    <li><strong>E:</strong> contraddice il testo su due punti: i depuratori <em>convenzionali</em> si lasciano attraversare dalle fibre, e esistono comunque altre fonti (spiagge, reti, pneumatici).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>L'allungamento dei cicli di siccità estiva nel bacino mediterraneo riduce il livello idrico dei fiumi e innalza al contempo la temperatura media delle acque superficiali. Questi due mutamenti, agendo in sinergia, abbassano la concentrazione di ossigeno disponibile e costringono molte specie ittiche a migrare verso altitudini o latitudini più fresche. Per contrastare questo fenomeno, alcuni consorzi hanno avviato programmi di riforestazione delle sponde allo scopo di aumentare l'ombreggiamento dei corsi d'acqua.</p></div><p>In base al brano, quale tra le seguenti affermazioni è <strong>falsa o non sostenuta</strong>?</p>`,
      options: [
        { label: "A", text: "L'innalzamento della temperatura delle acque superficiali concorre, insieme al calo del livello idrico, a ridurre l'ossigeno disponibile." },
        { label: "B", text: "La migrazione di molte specie ittiche è una conseguenza indiretta dell'allungamento dei cicli di siccità." },
        { label: "C", text: "La riforestazione delle sponde è stata avviata con l'obiettivo di aumentare l'ombreggiamento dei corsi d'acqua." },
        { label: "D", text: "I programmi di riforestazione hanno già riportato la concentrazione di ossigeno dei fiumi ai livelli originari." },
        { label: "E", text: "La riduzione della concentrazione di ossigeno precede logicamente la migrazione delle specie ittiche menzionate." }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Si tratta di un quesito a polarità negativa («falsa o non sostenuta»). L'ultima frase dichiara che alcuni consorzi «hanno avviato programmi di riforestazione… <strong>allo scopo di</strong> aumentare l'ombreggiamento»: questo esprime un <strong>fine intenzionale</strong> e un'iniziativa appena avviata, non un risultato già conseguito. L'opzione <strong>D</strong> trasforma il fine in un effetto storico garantito, ed è pertanto non sostenuta. La risposta corretta è <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori (tutte affermazioni vere rispetto al brano):</strong>
  <ul>
    <li><strong>A:</strong> parafrasa fedelmente la sinergia tra i due mutamenti («Questi due mutamenti, agendo in sinergia, abbassano…»).</li>
    <li><strong>B:</strong> descrive correttamente la catena a 3 anelli: siccità $\to$ livello/temperatura $\to$ meno ossigeno $\to$ migrazione (causa remota/indiretta).</li>
    <li><strong>C:</strong> riporta fedelmente lo scopo dichiarato («allo scopo di aumentare l'ombreggiamento»).</li>
    <li><strong>E:</strong> rispetta l'ordine della catena causale esposta nella seconda frase.</li>
  </ul>
</div>
`
    }
  ]
};
