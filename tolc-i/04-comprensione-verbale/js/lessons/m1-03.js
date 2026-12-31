window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-03"] = {
  id: "m1-03",
  sections: {
    intro: String.raw`
<p>I quesiti sulle <strong>informazioni esplicite</strong> sono spesso i più rapidi e remunerativi del TOLC-I: la risposta è <em>letteralmente presente nel testo</em>, solo riformulata con parole diverse. Proprio questa apparente facilità, tuttavia, genera gli errori più evitabili quando si legge a memoria, si salta una negazione o si ignora un piccolo modificatore come «quasi», «alcuni», «solo» o «a condizione che».</p>
<p>In questa lezione costruirai una procedura disciplinata per individuare, verificare e confrontare con il brano qualsiasi dato esplicito, trasformando ogni quesito letterale in un punto certo senza cedere a suggestioni esterne o a parafrasi infedeli.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Applicare la <strong>scansione mirata (<em>scanning</em>)</strong> per localizzare rapidamente la porzione di testo pertinente tramite parole-ancora (nomi, date, numeri, concetti unici).</li>
  <li>Riconoscere una <strong>parafrasi fedele</strong> e distinguerla da uno slittamento semantico (generalizzazione, restringimento, inversione o aggiunta).</li>
  <li>Controllare con rigore <strong>quantificatori, modificatori di grado e condizioni limitative</strong> («tutti», «la maggior parte», «talvolta», «solo», «escluso», «tranne»).</li>
  <li>Decodificare <strong>negazioni esplicite, doppie negazioni e litoti</strong> («non è privo di…», «non raramente…», «senza impedire che…»).</li>
  <li>Applicare il <strong>principio di chiusura del testo</strong>: contano solo le informazioni affermate dal brano, mai quelle vere nel mondo reale ma assenti dal passo.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiama <a href="#lesson/m1-01">1.1 Architettura del testo e coesione</a> (per ricostruire correttamente il referente delle anafore vicine all'informazione cercata) e <a href="#lesson/m1-02">1.2 Individuazione dell'argomento principale</a> (per distinguere rapidamente la collocazione dei dettagli rispetto ai macro-blocchi del testo).</p>
`,
    theory: String.raw`
<h3>1. Scansione mirata (scanning) e ancoraggio testuale</h3>
<p>Quando un quesito chiede un'informazione esplicita («Secondo il brano, quando…», «Il testo afferma che…», «Quale condizione è necessaria affinché…»), non bisogna rileggere tutto il testo dall'inizio. Si individuano 1–2 <strong>parole-ancora</strong> nella domanda — preferibilmente termini rari, nomi propri, date, sigle, percentuali o espressioni tecniche — e si scorre visivamente il brano finché non si trova la frase corrispondente.</p>
<p>Trovata l'ancora, è obbligatorio leggere <strong>l'intera frase</strong> (spesso anche quella immediatamente precedente e successiva): un'anafora, una condizione limitativa («salvo nel caso in cui…») o un'eccezione potrebbero trovarsi qualche parola prima o dopo il termine cercato.</p>

<h3>2. Parafrasi fedele vs alterazione semantica</h3>
<p>Nel TOLC-I la risposta esatta quasi mai copia in modo identico la frase del testo (anzi, il copia-incolla parziale è spesso un'esca dei distrattori). La risposta corretta è una <strong>parafrasi equivalente</strong> che conserva esattamente il valore di verità originale usando sinonimi contestuali, cambi di diatesi (attivo/passivo) o nominalizzazioni.</p>
<div class="passage-box">
  <span class="passage-label">Confronto di parafrasi su una stessa frase sorgente</span>
  <p><strong>Testo originale:</strong> «<span class="hl-warn">Nella maggior parte</span> dei comuni costieri esaminati, la raccolta differenziata ha superato il 60% <span class="hl-cue">solo dopo</span> l'introduzione della tariffa puntuale.»</p>
  <p><span class="hl-ok">Parafrasi fedele:</span> «In oltre la metà dei comuni costieri analizzati, la soglia del 60% di raccolta differenziata è stata oltrepassata non prima che venisse introdotta la tariffa puntuale.»</p>
  <p><span class="hl-no">Slittamento semantico (falso):</span> «In tutti i comuni costieri la tariffa puntuale ha garantito il superamento del 60%.» (Doppia alterazione: «la maggior parte» → «tutti»; condizione necessaria «solo dopo» → causa sufficiente «ha garantito».)</p>
</div>

<h3>3. Quantificatori, modificatori e limitazioni</h3>
<p>Piccole parole decidono la verità di una proposizione. Bisogna trattarle come operatori matematici inviolabili:</p>
<ul>
  <li><strong>Quantificatori di estensione:</strong> <em>tutti / ogni / nessuno</em> (universali) vs <em>la maggior parte / quasi tutti / molti / alcuni / pochi / almeno uno</em> (parziali).</li>
  <li><strong>Avverbi di frequenza e grado:</strong> <em>sempre / mai / inevitabilmente</em> vs <em>spesso / talvolta / raramente / tendenzialmente / di norma</em>.</li>
  <li><strong>Clausole restrittive ed eccezioni:</strong> <em>solo / soltanto / unicamente / purché / a condizione che / salvo / eccetto / tranne / a meno che</em>.</li>
</ul>

<h3>4. Negazioni esplicite, doppie negazioni e litoti</h3>
<p>La prosa saggistica e giuridica italiana usa frequentemente <strong>litoti</strong> e doppie negazioni che possono invertire il senso se lette di fretta:</p>
<ul>
  <li>«<em>Non è privo</em> di effetti collaterali» $\equiv$ «ha (almeno alcuni) effetti collaterali».</li>
  <li>«<em>Non risulta raro</em> che il sensore si stari» $\equiv$ «capita abbastanza frequentemente / non è insolito che il sensore si stari».</li>
  <li>«Il decreto <em>non vieta</em> l'impiego di additivi naturali, <em>sebbene non lo incentivi</em>» $\equiv$ l'impiego è consentito (non vietato), ma non sostenuto economicamente o normativamente.</li>
</ul>
<p>Un trucco rapidissimo consiste nel riscrivere la frase eliminando mentalmente la coppia di negazioni prima di confrontarla con le opzioni A–E.</p>

<h3>5. Principio di chiusura del testo</h3>
<p>In sede d'esame il brano costituisce un <strong>universo chiuso</strong>. Un'affermazione può essere storicamente, scientificamente o notoriamente vera nella realtà, ma se il brano non la riporta esplicitamente, <em>non</em> è una risposta corretta a una domanda del tipo «Secondo il brano…». Al contrario, se il testo afferma un'ipotesi superata o fittizia, ai fini del quesito fa fede solo ciò che dichiara il testo.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Informazione esplicita</div>
  <p>Un'<strong>informazione esplicita</strong> è un contenuto proposizionale dichiarato direttamente sulla superficie linguistica del testo, recuperabile tramite localizzazione diretta e parafrasi equivalente, senza dover combinare premesse nascoste o compiere salti inferenziali.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Parafrasi fedele</div>
  <p>Una <strong>parafrasi fedele</strong> riformula un enunciato sorgente $S$ in un enunciato $S'$ con struttura lessicale o sintattica diversa ma identiche <em>condizioni di verità</em> ($S \iff S'$): preserva soggetti, relazioni, tempi verbali, quantificatori e grado di certezza.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Quantificatore e modificatore epistemico</div>
  <p>Un <strong>quantificatore</strong> specifica l'ampiezza dell'insieme cui si riferisce il predicato (es. «tutti», «la maggior parte», «alcuni», «nessuno»). Un <strong>modificatore epistemico o modale</strong> calibra la certezza o la frequenza dell'affermazione (es. «certamente», «probabilmente», «spesso», «può»).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Litote</div>
  <p>La <strong>litote</strong> è una figura retorica che consiste nell'affermare un concetto negando il suo contrario (es. «non trascurabile» per «rilevante», «non immune da errori» per «soggetto ad errori»). Va risolta con cautela: «non è grande» significa «piccolo o medio», non necessariamente «minuscolo».</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Principio di chiusura del testo</div>
  <p>Il <strong>principio di chiusura del testo</strong> stabilisce che la correttezza di una risposta si valuta esclusivamente rispetto al contenuto del brano fornito, sospendendo ogni conoscenza enciclopedica esterna non confermata dalla pagina.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Relazioni logiche tra quantificatori (attenzione agli slittamenti!)</div>
  <p>Indichiamo con $\forall x\, P(x)$ («tutti»), $\text{Magg}\, x\, P(x)$ («la maggior parte / più del 50%»), $\exists x\, P(x)$ («almeno uno / alcuni») e $\forall x\, \neg P(x)$ («nessuno»). Valgono solo le implicazioni verso il <em>basso</em> (indebolimento), mai verso l'alto:</p>
  $$\text{Tutti} \implies \text{La maggior parte} \implies \text{Molti / Alcuni (almeno uno)}.$$
  <p><strong>Asimmetria fondamentale:</strong> «alcuni $A$ sono $B$» <em>non</em> esclude che tutti gli $A$ siano $B$ in logica pura, ma nella lettura esplicita di dati empirici non autorizza mai a scrivere «tutti» o «la maggior parte». Analogamente, «<em>non tutti</em> gli $A$ sono $B$» equivale esattamente a $\exists x\,(A(x) \land \neg B(x))$ («almeno un $A$ non è $B$»), <strong>non</strong> a «nessun $A$ è $B$».</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Scomposizione di un enunciato complesso in clausole atomiche</div>
  <p>Una frase esplicita è spesso una congiunzione $C_1 \land C_2 \land C_3$ (Soggetto $\land$ Predicato/Relazione $\land$ Circostanza/Limite). Per dichiarare fedele una parafrasi $C'_1 \land C'_2 \land C'_3$, <strong>tutte</strong> le clausole devono corrispondere:</p>
  $$\text{Fedele}(S') \iff \big(C_1 \equiv C'_1\big) \land \big(C_2 \equiv C'_2\big) \land \big(C_3 \equiv C'_3\big).$$
  <p>Basta una sola clausola alterata (anche se le altre due sono identiche al testo) per rendere falsa l'intera opzione.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Espressione nel brano</th>
        <th>Riformulazione equivalente</th>
        <th>Alterazione illecita (distrattore)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>«non tutti i campioni hanno reagito»</td>
        <td>Almeno un campione non ha reagito</td>
        <td><span class="cell-no">Nessun campione ha reagito</span></td>
      </tr>
      <tr>
        <td>«solo se $B$, avviene $A$»</td>
        <td>Se avviene $A$, allora è avvenuto $B$ ($A \Rightarrow B$)</td>
        <td><span class="cell-no">Se avviene $B$, avviene certamente $A$ ($B \Rightarrow A$)</span></td>
      </tr>
      <tr>
        <td>«non è escluso che piova»</td>
        <td>È possibile che piova</td>
        <td><span class="cell-no">È certo / probabile che piova</span></td>
      </tr>
      <tr>
        <td>«in circa un terzo dei casi»</td>
        <td>Approssimativamente nel 33% dei casi</td>
        <td><span class="cell-no">Nella maggior parte dei casi</span></td>
      </tr>
      <tr>
        <td>«tutti tranne i residenti»</td>
        <td>Ogni non residente è soggetto alla regola</td>
        <td><span class="cell-no">Tutti i cittadini senza eccezioni</span></td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione teorica 1 — Perché «non tutti» non equivale a «nessuno»</div>
  <p>Formalizziamo «tutti gli $A$ sono $B$» con il quantificatore universale $\forall x\,(A(x) \Rightarrow B(x))$. Applicando le regole di negazione dei quantificatori e dell'implicazione otteniamo:</p>
  $$\neg\big[\forall x\,(A(x) \Rightarrow B(x))\big] \equiv \exists x\,\neg(A(x) \Rightarrow B(x)) \equiv \exists x\,(A(x) \land \neg B(x)).$$
  <p>La negazione richiede l'esistenza di <em>almeno un</em> elemento che sia $A$ e non $B$. Al contrario, «nessun $A$ è $B$» corrisponde a $\forall x\,(A(x) \Rightarrow \neg B(x))$, un'affermazione immensamente più forte. Perciò un testo che dice «non tutti i farmaci testati si sono rivelati efficaci» è pienamente compatibile con l'ipotesi che 9 farmaci su 10 funzionino, e smentisce radicalmente il distrattore «nessun farmaco ha funzionato». $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione teorica 2 — Perché la corrispondenza parziale di parole è un inganno</div>
  <p>Un distrattore ben costruito nel TOLC-I riutilizza spesso il 70–80% del lessico della frase sorgente (fenomeno del <em>word matching</em>), ma inverte due ruoli sintattici (soggetto/oggetto) o sostituisce un solo modificatore («spesso» → «sempre», «riduce» → «annulla»). Dal punto di vista logico, in una congiunzione $C_1 \land C_2 \land \dots \land C_k$, se anche una sola componente $C'_j$ è falsa, l'intero enunciato è falso ($V \land V \land F = F$). Ne consegue che controllare le parole in comune senza verificare le relazioni logiche tra di esse porta sistematicamente all'errore. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Parafrasi fedele con cambio di diatesi e sinonimi</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>Il protocollo di sicurezza prevede che l'accesso ai laboratori biologici di livello 3 sia consentito unicamente al personale autorizzato dotato di badge nominativo, fatta eccezione per i tecnici di manutenzione quando operano sotto la diretta supervisione del responsabile di struttura.</p>
    </div>
    <p><strong>Richiesta:</strong> stabilisci quali delle seguenti frasi riformulano fedelmente l'informazione esplicita: (a) «Solo il personale autorizzato può entrare, in qualsiasi circostanza»; (b) «I tecnici di manutenzione possono accedere senza badge nominativo, purché accompagnati direttamente dal responsabile di struttura»; (c) «I tecnici di manutenzione non possono mai entrare nei laboratori di livello 3».</p>
    <ol class="step-list">
      <li><strong>Scomposizione della frase sorgente:</strong> regola generale = accesso solo a personale autorizzato + badge nominativo; eccezione = tecnici di manutenzione <em>se</em> sotto diretta supervisione del responsabile.</li>
      <li><strong>Verifica di (a):</strong> <em>falsa</em>. Cancella l'eccezione esplicita («fatta eccezione per…») aggiungendo «in qualsiasi circostanza».</li>
      <li><strong>Verifica di (b):</strong> <em>fedele</em>. L'eccezione esenta proprio i tecnici dal vincolo precedente, imponendo la condizione «diretta supervisione del responsabile di struttura».</li>
      <li><strong>Verifica di (c):</strong> <em>falsa</em>. Contraddice direttamente la clausola eccettuativa.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Decodifica di doppie negazioni e quantificatori</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>Benché l'adozione dei sistemi di accumulo domestico non sia affatto priva di benefici per la stabilità della rete elettrica locale, una quota non trascurabile degli impianti installati negli ultimi tre anni non riesce ancora a garantire l'autosufficienza energetica durante i mesi invernali. Inoltre, non tutti i modelli attualmente in commercio supportano il funzionamento isolato in caso di blackout.</p>
    </div>
    <p><strong>Richiesta:</strong> riscrivi in forma affermativa e chiara le tre informazioni esplicite principali del brano.</p>
    <ol class="step-list">
      <li><strong>Prima litote («non sia affatto priva di benefici»):</strong> doppia negazione enfatica $\Rightarrow$ <em>l'adozione dei sistemi di accumulo domestico porta effettivamente benefici alla stabilità della rete locale</em>.</li>
      <li><strong>Seconda litote («una quota non trascurabile» + negazione «non riesce ancora»):</strong> $\Rightarrow$ <em>una parte significativa degli impianti installati negli ultimi tre anni non garantisce ancora l'autosufficienza energetica in inverno</em>. (Nota: «non trascurabile» non significa «tutti» né «la quasi totalità».)</li>
      <li><strong>Quantificatore negato («non tutti i modelli… supportano»):</strong> $\neg\forall \equiv \exists\neg$ $\Rightarrow$ <em>almeno alcuni modelli in commercio non supportano il funzionamento isolato in caso di blackout</em> (resta compatibile col fatto che altri modelli lo supportino).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Scanning mirato con eccezioni e date (stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>La biblioteca universitaria centrale resterà aperta dal lunedì al venerdì fino alle ore 22:00 per l'intera sessione estiva, dal 1° giugno al 31 luglio. Nelle giornate di sabato l'orario di chiusura è anticipato alle 18:00, mentre la domenica la struttura rimane chiusa al pubblico, ad eccezione della sala studio al piano terra, accessibile tramite tessera studentesca tra le 9:00 e le 17:00. I servizi di prestito e restituzione terminano ogni giorno feriale alle 19:30.</p>
    </div>
    <p><strong>Quesito:</strong> Secondo il brano, quale affermazione è certamente vera per una domenica di luglio?</p>
    <ol class="step-list">
      <li><strong>Parole-ancora:</strong> «domenica» e «luglio» (luglio rientra nell'intervallo 1° giugno – 31 luglio).</li>
      <li><strong>Lettura integrale della frase mirata:</strong> «mentre la domenica la struttura rimane chiusa al pubblico, ad eccezione della sala studio al piano terra, accessibile tramite tessera studentesca tra le 9:00 e le 17:00».</li>
      <li><strong>Controllo del dettaglio incrociato (prestito):</strong> la frase successiva limita il prestito a «ogni giorno feriale» (quindi non alla domenica).</li>
      <li><strong>Formulazione sicura:</strong> in una domenica di luglio l'unica parte aperta è la sala studio al piano terra, riservata a chi possiede la tessera studentesca, dalle 9:00 alle 17:00; non è previsto il servizio di prestito fino alle 19:30.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 215" width="740" height="215" role="img" aria-label="Scala dei quantificatori e direzione valida delle implicazioni logiche">
    <!-- Main arrow -->
    <rect x="28" y="66" width="122" height="58" rx="8" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="89" y="92" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">TUTTI</text>
    <text x="89" y="110" font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff" text-anchor="middle">100% (∀)</text>

    <path d="M150 95 L182 95" stroke="#3fb950" stroke-width="2.2"></path>
    <polygon points="182,90 190,95 182,100" fill="#3fb950"></polygon>
    <text x="170" y="84" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#3fb950" text-anchor="middle">⇒</text>

    <rect x="190" y="66" width="144" height="58" rx="8" fill="rgba(57,197,207,0.15)" stroke="#39c5cf" stroke-width="2"></rect>
    <text x="262" y="92" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">MAGGIOR PARTE</text>
    <text x="262" y="110" font-family="ui-monospace, monospace" font-size="10.5" fill="#39c5cf" text-anchor="middle">&gt; 50%</text>

    <path d="M334 95 L366 95" stroke="#3fb950" stroke-width="2.2"></path>
    <polygon points="366,90 374,95 366,100" fill="#3fb950"></polygon>
    <text x="354" y="84" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#3fb950" text-anchor="middle">⇒</text>

    <rect x="374" y="66" width="144" height="58" rx="8" fill="rgba(63,185,80,0.14)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="446" y="92" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">ALCUNI (≥ 1)</text>
    <text x="446" y="110" font-family="ui-monospace, monospace" font-size="10.5" fill="#3fb950" text-anchor="middle">∃ (esiste almeno uno)</text>

    <!-- Reverse forbidden arrow -->
    <path d="M446 132 Q270 176 89 132" stroke="#f78166" stroke-width="1.8" stroke-dasharray="5,4" fill="none"></path>
    <polygon points="94,129 85,131 92,138" fill="#f78166"></polygon>
    <rect x="200" y="149" width="180" height="24" rx="4" fill="#161b22" stroke="#f78166" stroke-width="1.2"></rect>
    <text x="290" y="165" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="middle">VIETATO risalire (slittamento!)</text>

    <!-- Separate box for NON TUTTI vs NESSUNO -->
    <rect x="546" y="42" width="172" height="128" rx="8" fill="#1c2128" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="632" y="66" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">Attenzione alle negazioni</text>
    <text x="632" y="92" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">NON TUTTI ≡ ∃ ¬P</text>
    <text x="632" y="110" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">(almeno uno escluso)</text>
    <line x1="564" y1="122" x2="700" y2="122" stroke="#30363d" stroke-width="1"></line>
    <text x="632" y="141" font-family="ui-monospace, monospace" font-size="11" fill="#f78166" text-anchor="middle">≠ NESSUNO (∀ ¬P)</text>
    <text x="632" y="158" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">(0 elementi inclusi)</text>

    <!-- Top title label -->
    <text x="273" y="40" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#c9d1d9" text-anchor="middle">Indebolimento logico lecito (sinistra → destra)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Gerarchia dei quantificatori: si può sempre passare da un quantificatore forte a uno più debole, ma non si può mai estendere un dato parziale verso «tutti» né confondere «non tutti» con «nessuno».</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 190" width="740" height="190" role="img" aria-label="Flusso operativo in 4 step per verificare un'informazione esplicita">
    <rect x="20" y="34" width="156" height="114" rx="8" fill="rgba(88,166,255,0.12)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="98" y="60" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#58a6ff" text-anchor="middle">1 · ANCORA</text>
    <text x="98" y="84" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">Individua parole rare</text>
    <text x="98" y="106" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Date, cifre, nomi,</text>
    <text x="98" y="122" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">termini tecnici</text>

    <path d="M176 91 L200 91" stroke="#9aa4b2" stroke-width="2"></path>
    <polygon points="200,86 208,91 200,96" fill="#9aa4b2"></polygon>

    <rect x="208" y="34" width="156" height="114" rx="8" fill="rgba(210,168,255,0.12)" stroke="#d2a8ff" stroke-width="1.8"></rect>
    <text x="286" y="60" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#d2a8ff" text-anchor="middle">2 · FINESTRA</text>
    <text x="286" y="84" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">Leggi l'intera frase</text>
    <text x="286" y="106" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Includi la frase prima</text>
    <text x="286" y="122" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">e quella dopo</text>

    <path d="M364 91 L388 91" stroke="#9aa4b2" stroke-width="2"></path>
    <polygon points="388,86 396,91 388,96" fill="#9aa4b2"></polygon>

    <rect x="396" y="34" width="156" height="114" rx="8" fill="rgba(227,179,65,0.12)" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="474" y="60" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">3 · SEGNALI</text>
    <text x="474" y="84" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">Controlla gli operatori</text>
    <text x="474" y="106" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Quantificatori, negazioni,</text>
    <text x="474" y="122" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">eccezioni («solo», «tranne»)</text>

    <path d="M552 91 L576 91" stroke="#9aa4b2" stroke-width="2"></path>
    <polygon points="576,86 584,91 576,96" fill="#9aa4b2"></polygon>

    <rect x="584" y="34" width="136" height="114" rx="8" fill="rgba(63,185,80,0.12)" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="652" y="60" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">4 · MATCH</text>
    <text x="652" y="84" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">Parafrasi totale</text>
    <text x="652" y="106" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Verifica tutte le clausole</text>
    <text x="652" y="122" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">C1 ∧ C2 ∧ C3</text>

    <text x="370" y="172" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Regola aurea: non fidarti mai della memoria di lettura per date, soglie numeriche o eccezioni.</text>
  </svg>
  <div class="visual-caption">Figura 2 — Protocollo operativo in 4 fasi per localizzare e validare un'informazione esplicita nei quesiti TOLC-I.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Cadere nello slittamento di quantificatore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere «in numerosi istituti sperimentali la misura ha ridotto gli abbandoni» e giudicare fedele «in tutti gli istituti la misura ha eliminato gli abbandoni».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> commette due alterazioni simultanee: trasforma un quantificatore parziale («numerosi») in universale («tutti») e un verbo attenuato («ha ridotto») in assoluto («ha eliminato»).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sottolinea quantificatori e verbi di intensità nelle opzioni (<em>sempre, mai, tutti, nessuno, esclusivamente, elimina</em>) e confrontali uno a uno con il testo.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Rispondere usando conoscenze esterne («ma io so che è vero!»)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> segnare un'opzione scientificamente corretta (es. «l'acqua bolle a 100 °C a pressione atmosferica») anche se il brano non cita mai la temperatura di ebollizione.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> viola il principio di chiusura del testo. La domanda chiede ciò che <em>il brano afferma esplicitamente</em>, non ciò che è vero nell'enciclopedia del lettore.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per ogni opzione che scegli, devi poter indicare con il dito la riga esatta del testo che la supporta.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Perdere la clausola eccettuativa in fondo al periodo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> fermare la lettura al punto in cui compare la parola-ancora («l'accesso è gratuito per tutti i visitatori»), saltando le ultime parole «salvo in occasione di mostre temporanee».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le eccezioni e le condizioni restrittive compaiono spessissimo in coda alla frase o nella frase successiva; ignorarle rende falsa l'informazione recuperata.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> leggi sempre fino al punto fermo (e dai un'occhiata alle prime parole del periodo successivo per individuare eventuali «tuttavia», «tranne», «eccetto»).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Leggere di corsa una doppia negazione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere «non è privo di controindicazioni» come se volesse dire «è privo di controindicazioni».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> due operatori negativi («non» + «privo di») si elidono logicamente generando un'affermazione positiva («presenta controindicazioni»).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> traduci immediatamente le litoti in forma positiva sul margine prima di valutare le cinque alternative A–E.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Scanning mirato:</strong> individua parole-ancora uniche nel quesito, localizzale nel brano e leggi sempre l'intera frase circostante per non perdere anafore o eccezioni.</li>
    <li><strong>Parafrasi fedele:</strong> la risposta corretta riformula lo stesso significato preservando soggetti, relazioni, tempi verbali, quantificatori e grado di certezza ($C_1 \equiv C'_1 \land C_2 \equiv C'_2 \land \dots$).</li>
    <li><strong>Quantificatori:</strong> si può scendere («tutti» → «maggior parte» → «alcuni»), ma mai risalire. Ricorda che «non tutti» $\equiv$ «almeno uno no» $\neq$ «nessuno».</li>
    <li><strong>Litoti e doppie negazioni:</strong> semplificale in forma affermativa prima di scegliere («non raramente» = abbastanza spesso; «non esente da rischi» = soggetto a rischi).</li>
    <li><strong>Chiusura del testo:</strong> vale unicamente ciò che è attestato nel brano; ogni nozione esterna non menzionata va scartata.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>L'iscrizione al corso avanzato di CAD è aperta agli studenti del secondo e del terzo anno che abbiano già superato l'esame di Disegno Tecnico, oppure agli studenti del primo anno in possesso di un attestato equivalente riconosciuto dal dipartimento. Il modulo si svolge in presenza ogni mercoledì pomeriggio e non è prevista la registrazione delle lezioni, tranne per i soli studenti lavoratori regolarmente certificati.</p></div><p>Indica se ciascuna affermazione è <strong>esplicitamente vera</strong> o <strong>falsa</strong> secondo il brano:</p><ol><li>Uno studente del primo anno privo di attestato equivalente può iscriversi al corso.</li><li>Uno studente lavoratore certificato può accedere alle registrazioni delle lezioni.</li><li>Tutti gli studenti del secondo anno possono iscriversi automaticamente al corso.</li></ol>`,
      answer: String.raw`1) Falsa; 2) Vera; 3) Falsa.`,
      solution: String.raw`
<ol>
  <li><strong>Falsa:</strong> per gli studenti del primo anno è esplicitamente richiesto «un attestato equivalente riconosciuto dal dipartimento».</li>
  <li><strong>Vera:</strong> l'eccezione finale («tranne per i soli studenti lavoratori regolarmente certificati») sottrae questa categoria al divieto di registrazione delle lezioni.</li>
  <li><strong>Falsa:</strong> manca la condizione obbligatoria di aver «già superato l'esame di Disegno Tecnico».</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Riscrivi senza doppie negazioni o litoti ciascuna delle seguenti frasi, mantenendo inalterato il grado di certezza:</p><ol><li>«Non è impossibile che la procedura subisca ritardi durante i mesi estivi.»</li><li>«La proposta non manca di coerenza interna, ma non è esente da criticità applicative.»</li><li>«Non tutti i delegati hanno espresso parere favorevole al bilancio.»</li></ol>`,
      answer: String.raw`1) È possibile che la procedura subisca ritardi durante i mesi estivi. 2) La proposta possiede coerenza interna, ma presenta criticità applicative. 3) Almeno un delegato (o alcuni delegati) non ha espresso parere favorevole al bilancio.`,
      solution: String.raw`
<ol>
  <li>«Non è impossibile» si semplifica in <strong>«è possibile»</strong> (non in «è probabile» o «è certo», che altererebbero il grado epistemico).</li>
  <li>«Non manca di» $\equiv$ <strong>«possiede»</strong>; «non è esente da» $\equiv$ <strong>«presenta»</strong>.</li>
  <li>«Non tutti… hanno espresso parere favorevole» $\equiv$ <strong>«almeno un delegato non ha espresso parere favorevole»</strong> (attenzione: potrebbe esserci anche chi si è astenuto, quindi non conviene scrivere «ha votato contro»).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>I sensori piezoelettrici installati sul viadotto consentono di rilevare variazioni minime di deformazione della struttura in tempo reale. Tuttavia, nella configurazione attuale, i dati vengono trasmessi alla centrale operativa soltanto una volta ogni sei ore per contenere il consumo energetico delle batterie solari, salvo nel caso in cui l'ampiezza della vibrazione superi una soglia critica prestabilita: in quella circostanza la trasmissione diventa immediata.</p></div><p>Spiega con precisione in quale caso i dati arrivano in tempo reale alla centrale operativa e individua lo slittamento semantico nella frase: <em>«Il sistema invia sempre le rilevazioni in tempo reale grazie ai sensori piezoelettrici»</em>.</p>`,
      answer: String.raw`I dati arrivano immediatamente alla centrale solo quando la vibrazione supera la soglia critica prestabilita. La frase contiene uno slittamento tra «rilevazione locale» (in tempo reale) e «trasmissione alla centrale» (di norma ogni sei ore, tranne in caso di superamento della soglia), oltre all'aggiunta indebita di «sempre».`,
      solution: String.raw`
<p>Bisogna separare due azioni distinte nel testo: la <strong>rilevazione</strong> da parte dei sensori (che avviene in tempo reale) e la <strong>trasmissione</strong> alla centrale operativa (che nella configurazione attuale avviene <em>solo ogni sei ore</em> per risparmiare energia). La trasmissione diventa immediata <strong>unicamente</strong> quando «l'ampiezza della vibrazione supera una soglia critica prestabilita».</p>
<p>La frase da analizzare compie un doppio errore: (1) confonde il verbo «rilevare» con «inviare»; (2) introduce l'avverbio universale <strong>«sempre»</strong> ignorando la trasmissione programmata ogni sei ore.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Nel 1928 un incendio distrusse la maggior parte dei cataloghi cartacei dell'archivio navale di Genova; soltanto una piccola parte dei registri ottocenteschi sopravvisse perché custodita in una cassaforte esterna all'ala orientale. La ricostruzione dell'inventario richiese quasi un decennio e fu completata solo grazie alla collaborazione di archivi stranieri che conservavano copie dei manifesti di carico.</p></div><p>Indica quali tra le seguenti informazioni sono <strong>esplicitamente presenti</strong> e quali <strong>non sono presenti / false</strong>: (a) La cassaforte esterna si trovava fuori dall'ala orientale; (b) Tutti i registri ottocenteschi andarono distrutti; (c) L'inventario fu ricostruito in meno di cinque anni; (d) Archivi stranieri possedevano copie dei manifesti di carico.</p>`,
      answer: String.raw`(a) Esplicitamente vera; (b) Falsa; (c) Falsa; (d) Esplicitamente vera.`,
      solution: String.raw`
<ul>
  <li><strong>(a) Esplicitamente vera:</strong> il testo dice letteralmente «una cassaforte esterna all'ala orientale».</li>
  <li><strong>(b) Falsa:</strong> il testo afferma che «soltanto una piccola parte dei registri ottocenteschi sopravvisse», dunque non andarono distrutti tutti.</li>
  <li><strong>(c) Falsa:</strong> il testo riporta «quasi un decennio» (poco meno di 10 anni, quindi non in meno di 5 anni).</li>
  <li><strong>(d) Esplicitamente vera:</strong> il testo cita «archivi stranieri che conservavano copie dei manifesti di carico».</li>
</ul>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Il rapporto annuale sull'editoria universitaria segnala che, rispetto all'anno precedente, la quota di studenti che acquista almeno un manuale in formato digitale è salita dal 34% al 47%. Tuttavia, quasi due terzi degli intervistati continuano a preferire la carta per lo studio intensivo in vista degli esami, dichiarando che la lettura su schermo affatica maggiormente la vista e rende più difficile orientarsi visivamente tra i capitoli. Solo una minoranza degli atenei analizzati include attualmente l'accesso gratuito agli e-book nel contributo annuale di iscrizione.</p></div><p>Quale delle seguenti affermazioni è <strong>esplicitamente sostenuta</strong> dal brano?</p>`,
      options: [
        { label: "A", text: "La maggior parte degli studenti acquista ormai esclusivamente manuali in formato digitale." },
        { label: "B", text: "La percentuale di studenti che acquista almeno un manuale digitale è aumentata di 13 punti percentuali rispetto all'anno precedente." },
        { label: "C", text: "Tutti gli atenei inclusi nel rapporto forniscono gratuitamente gli e-book agli iscritti." },
        { label: "D", text: "Oltre la metà degli studenti ritiene il formato digitale più comodo della carta durante il ripasso d'esame." },
        { label: "E", text: "Gli studenti che studiano su carta ottengono voti mediamente superiori agli altri." }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Il brano riporta che la quota di studenti che acquista almeno un manuale digitale è passata «dal 34% al 47%» rispetto all'anno precedente: la differenza esatta è $47\% - 34\% = 13$ punti percentuali. L'opzione <strong>B</strong> è una parafrasi aritmeticamente fedele di questo dato esplicito.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> doppio slittamento: 47% non è la maggior parte (&gt;50%) e «almeno un manuale digitale» viene alterato in «esclusivamente».</li>
    <li><strong>C:</strong> opposto del testo, che afferma «Solo una minoranza degli atenei analizzati» include gli e-book nel contributo.</li>
    <li><strong>D:</strong> contraddice il dato «quasi due terzi degli intervistati continuano a preferire la carta per lo studio intensivo».</li>
    <li><strong>E:</strong> informazione esterna assente dal brano (nessun riferimento ai voti degli esami).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>L'impiego di droni agricoli per il monitoraggio delle colture è consentito anche nelle zone rurali prossime a piccoli centri abitati, purché l'operatore disponga di apposita abilitazione, il volo non avvenga oltre i 120 metri dal suolo e sia mantenuta una distanza minima di sicurezza dalle abitazioni. Non è tuttavia autorizzato il sorvolo diretto di assembramenti di persone, neppure nel caso in cui l'apparecchio pesi meno di 250 grammi.</p></div><p>Secondo il brano, in quale delle seguenti situazioni il volo del drone è <strong>esplicitamente vietato</strong>?</p>`,
      options: [
        { label: "A", text: "In una zona rurale vicina a un piccolo centro abitato, a 90 metri di altezza." },
        { label: "B", text: "Sopra un campo disabitato, con un operatore abilitato e un drone da 400 grammi." },
        { label: "C", text: "Direttamente sopra un assembramento di persone, utilizzando un drone di peso inferiore a 250 grammi." },
        { label: "D", text: "A 120 metri esatti dal suolo, mantenendo la distanza minima di sicurezza dalle abitazioni." },
        { label: "E", text: "In presenza di condizioni meteorologiche ventose durante le ore diurne." }
      ],
      correctOption: "C",
      solution: String.raw`
<p>L'ultima frase vieta senza eccezioni il sorvolo diretto di assembramenti di persone: «Non è tuttavia autorizzato il sorvolo diretto di assembramenti di persone, <strong>neppure</strong> nel caso in cui l'apparecchio pesi meno di 250 grammi». Questo corrisponde direttamente all'opzione <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> 90 metri è al di sotto del limite massimo («non oltre i 120 metri») e la vicinanza a un piccolo centro abitato è consentita purché si rispettino le tre condizioni.</li>
    <li><strong>B:</strong> il testo non pone alcun divieto ai droni da 400 grammi sui campi disabitati.</li>
    <li><strong>D:</strong> «non oltre i 120 metri» include esattamente i 120 metri ($\le 120\text{ m}$), quindi non è esplicitamente vietato.</li>
    <li><strong>E:</strong> informazione esterna assente dal testo (non si menzionano vento né orari diurni/notturni).</li>
  </ul>
</div>
`
    }
  ]
};
