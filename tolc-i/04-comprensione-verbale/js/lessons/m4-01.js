window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-01"] = {
  id: "m4-01",
  sections: {
    intro: String.raw`
<p>Uno dei formati più selettivi del TOLC-I è la verifica di <strong>coerenza di un'affermazione rispetto al brano</strong>: «Quale affermazione è coerente con il testo?», «Quale affermazione contraddice quanto sostenuto dall'autore?», oppure — ancora più insidiosa — la formulazione a <strong>polarità negativa</strong>: «Quale tra le seguenti affermazioni <em>NON</em> è vera / <em>NON</em> si può dedurre dal brano?».</p>
<p>Per risolvere questi quesiti con sicurezza occorre superare il riflesso binario «vero/falso» e adottare la <strong>tripartizione logica</strong>: <em>coerente (sostenuta)</em>, <em>contraddittoria (smentita)</em> e <em>non deducibile (indeterminata)</em>. Questa lezione costruisce un metodo chirurgico basato sulla scomposizione in clausole e sulla prova per citazione di smentita.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere con rigore tra affermazione <strong>coerente / sostenuta</strong>, <strong>contraddittoria / smentita</strong> e <strong>non deducibile / indeterminata</strong>.</li>
  <li>Applicare la <strong>verifica per scomposizione in clausole atomiche</strong> ($C_1 \land C_2 \land C_3$) per individuare la minima alterazione nascosta.</li>
  <li>Gestire senza inversioni i <strong>quesiti a polarità negativa</strong> («NON è vero», «ECCETTO», «NON si deduce»).</li>
  <li>Individuare i quattro slittamenti più comuni: <strong>quantificatore</strong>, <strong>tempo verbale</strong>, <strong>soggetto/fonte</strong> e <strong>modalità</strong>.</li>
  <li>Applicare la <strong>prova per citazione di smentita</strong>: trovare la riga esatta che falsifica un'affermazione contraddittoria.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa lezione integra tutti i moduli precedenti: <a href="#lesson/m1-03">1.3 Informazioni esplicite</a>, <a href="#lesson/m2-01">2.1 Lessico in contesto</a>, <a href="#lesson/m2-02">2.2 Fatti e opinioni</a>, <a href="#lesson/m2-03">2.3 Informazioni implicite</a>, <a href="#lesson/m3-01">3.1 Tesi dell'autore</a>, <a href="#lesson/m3-02">3.2 Causa ed effetto</a> e <a href="#lesson/m3-03">3.3 Conclusioni</a>.</p>
`,
    theory: String.raw`
<h3>1. La tripartizione fondamentale: coerente, contraddittorio, non deducibile</h3>
<p>Di fronte a un brano $\Gamma$ e a una qualsiasi affermazione esaminata $A$, esistono esattamente <strong>tre stati logici</strong> mutualmente esclusivi:</p>
<ul>
  <li><strong>Coerente e sostenuta (vera rispetto al testo):</strong> il testo la afferma esplicitamente o la implica necessariamente ($\Gamma \models A$). Non esiste alcuno scenario compatibile col brano in cui $A$ sia falsa.</li>
  <li><strong>Contraddittoria (smentita dal testo):</strong> il testo afferma esplicitamente o implica la sua negazione ($\Gamma \models \neg A$). Si può citare una precisa <em>contro-evidenza testuale</em> che la demolisce.</li>
  <li><strong>Non deducibile (indeterminata):</strong> il testo non fornisce elementi sufficienti né per confermarla né per smentirla ($\Gamma \not\models A \land \Gamma \not\models \neg A$). È compatibile col brano, ma non è garantita da esso.</li>
</ul>
<p>La differenza tra «contraddittorio» e «non deducibile» è decisiva nei quesiti formulati con «Quale affermazione <em>contraddice</em> il brano?» vs «Quale affermazione <em>non è deducibile</em> dal brano?».</p>

<h3>2. Verifica per scomposizione in clausole atomiche</h3>
<p>Spesso le cinque opzioni A–E sono frasi lunghe, con due o tre informazioni concatenate. Il trucco usato per nascondere l'errore consiste nel rendere <em>verissime</em> le prime due clausole e falsare soltanto l'ultima (o un singolo aggettivo in mezzo).</p>
<div class="passage-box">
  <span class="passage-label">Esempio di scomposizione in clausole</span>
  <p><strong>Brano:</strong> «Nel 2022 il programma pilota ha coinvolto 14 biblioteche provinciali e ha incrementato del 18% i prestiti digitali, senza modificare significativamente gli accessi fisici.»</p>
  <p><strong>Affermazione da verificare:</strong> «[1] Nel 2022 il programma pilota [2] ha coinvolto 14 biblioteche provinciali, [3] aumentando sia i prestiti digitali sia [4] gli accessi fisici del 18%.»</p>
  <p>Esito: <span class="hl-ok">[1] V</span> · <span class="hl-ok">[2] V</span> · <span class="hl-ok">[3] V</span> · <span class="hl-no">[4] F (smentita da «senza modificare significativamente gli accessi fisici»)</span> $\implies$ l'intera affermazione è <strong>FALSA / CONTRADDITTORIA</strong>.</p>
</div>

<h3>3. Quesiti a polarità negativa («NON», «ECCETTO»)</h3>
<p>Sotto la pressione del cronometro, il cervello umano tende spontaneamente a cercare un'affermazione <em>vera</em>. Quando la consegna contiene parole come <strong>NON è coerente</strong>, <strong>NON risulta</strong>, <strong>contraddice</strong> o <strong>tranne</strong>, occorre attuare una procedura meccanica di etichettatura: scrivi accanto a ciascuna lettera <strong>V</strong> (sostenuta dal testo) oppure <strong>F/ND</strong> (falsa o non deducibile). Devi trovare l'unica lettera diversa dalle altre quattro (tipicamente 4 opzioni <strong>V</strong> e 1 sola <strong>F</strong> o <strong>ND</strong>).</p>

<h3>4. I quattro micro-slittamenti da controllare sempre</h3>
<ul>
  <li><strong>Quantificatore:</strong> <em>molti → tutti</em>; <em>alcuni → la maggior parte</em>; <em>non tutti → nessuno</em>; <em>spesso → sempre</em>.</li>
  <li><strong>Tempo verbale / arco cronologico:</strong> <em>in passato</em> vs <em>oggi</em> vs <em>in futuro</em>; <em>ha avviato</em> vs <em>ha completato</em>.</li>
  <li><strong>Soggetto / fonte:</strong> attribuire all'autore un'opinione di un oppositore citato, o scambiare una proprietà del gruppo $A$ con quella del gruppo $B$.</li>
  <li><strong>Modalità / forza:</strong> <em>potrebbe</em> vs <em>ha dimostrato</em>; <em>contribuisce a</em> vs <em>causa esclusivamente</em>; <em>tende a</em> vs <em>garantisce</em>.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Coerenza stretta (sostenibilità testuale)</div>
  <p>Un'affermazione $A$ è <strong>coerente e sostenuta</strong> dal brano $\Gamma$ quando è logicamente confermata dal contenuto esplicito o implicito del testo ($\Gamma \models A$). Non basta che $A$ «non contraddica» il brano: deve trovarvi fondamento effettivo.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Contraddizione (incoerenza testuale)</div>
  <p>Un'affermazione $A$ è <strong>contraddittoria</strong> rispetto a $\Gamma$ quando afferma l'opposto di una proposizione sostenuta dal brano ($\Gamma \models \neg A$): $\Gamma$ e $A$ non possono essere contemporaneamente vere.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Affermazione non deducibile (indeterminata)</div>
  <p>Un'affermazione $A$ è <strong>non deducibile</strong> (o <em>compatibile ma non provata</em>) quando né $A$ né $\neg A$ discendono dal testo. Di fronte a un quesito «cosa si può dedurre», essa va scartata esattamente come una contraddizione.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Prova per citazione di smentita</div>
  <p>È la verifica oggettiva con cui si giustifica che un'opzione è contraddittoria individuando la precisa <strong>proposizione del brano</strong> che la rende impossibile (es. l'opzione dice «tutti» ma la riga $k$ dice «solo una minoranza»).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Tabella logica della tripartizione rispetto alle premesse $\Gamma$</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Stato di $A$</th>
          <th>Condizione formale</th>
          <th>Esito in quesito «È vera/deducibile?»</th>
          <th>Esito in quesito «Contraddice il brano?»</th>
          <th>Esito in quesito «NON si deduce?»</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Sostenuta (V)</strong></td>
          <td>$\Gamma \models A$</td>
          <td><span class="cell-ok">CORRETTA</span></td>
          <td><span class="cell-no">Errata</span></td>
          <td><span class="cell-no">Errata</span></td>
        </tr>
        <tr>
          <td><strong>Contraddittoria (F)</strong></td>
          <td>$\Gamma \models \neg A$</td>
          <td><span class="cell-no">Errata</span></td>
          <td><span class="cell-ok">CORRETTA</span></td>
          <td><span class="cell-ok">CORRETTA</span></td>
        </tr>
        <tr>
          <td><strong>Indeterminata (ND)</strong></td>
          <td>$\Gamma \not\models A \land \Gamma \not\models \neg A$</td>
          <td><span class="cell-no">Errata</span></td>
          <td><span class="cell-no">Errata</span> (non smentisce!)</td>
          <td><span class="cell-ok">CORRETTA</span></td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Asimmetria tra verifica e smentita nelle frasi composte</div>
  <p>Sia $A = C_1 \land C_2 \land \dots \land C_m$ un'opzione composta da $m$ clausole elementari:</p>
  <ul>
    <li>Per dimostrare che $A$ è <strong>Sostenuta (V)</strong> bisogna verificare <em>tutte</em> le clausole: $\forall i,\, (\Gamma \models C_i)$.</li>
    <li>Per dimostrare che $A$ è <strong>Contraddittoria (F)</strong> basta trovare <em>anche una sola</em> clausola smentita: $\exists i,\, (\Gamma \models \neg C_i)$.</li>
    <li>Se nessuna clausola è smentita ma almeno una non è provata, $A$ è <strong>Indeterminata (ND)</strong>.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione teorica 1 — Perché la falsificazione è più rapida della verifica completa</div>
  <p>In virtù della legge di De Morgan, negare una congiunzione di clausole $\neg(C_1 \land C_2 \land \dots \land C_m)$ equivale alla disgiunzione $\neg C_1 \lor \neg C_2 \lor \dots \lor \neg C_m$. Pertanto, esaminando un'opzione composta, non serve rileggere tutto il testo per ogni elemento: appena trovi <em>una singola clausola</em> incompatibile con il brano (ad esempio una data errata, un quantificatore «sempre» smentito da un «talvolta», oppure il soggetto invertito), puoi scartare istantaneamente l'intera opzione con certezza matematica, risparmiando secondi preziosi nella prova. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione teorica 2 — Perché «NON contraddice» non equivale a «coerente/deducibile»</div>
  <p>Nella logica testuale esiste una regione intermedia (<strong>ND</strong>: indeterminata) popolata da infinite affermazioni estranee al testo: ad esempio, se un brano parla dell'efficienza di una pompa idraulica, la frase «La pompa è verniciata di blu» non contraddice il brano, ma non è nemmeno sostenuta dal brano. Perciò nei quesiti positivi («Quale affermazione è coerente/ricavabile?») non basta escludere le contraddizioni: occorre pretendere un effettivo ancoraggio probatorio ($\Gamma \models A$). $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Classificare tre affermazioni con la tripartizione V / F / ND</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>Il nuovo regolamento museale consente l'ingresso gratuito a tutti i cittadini sotto i 18 anni ogni prima domenica del mese. Per i visitatori adulti non residenti è invece previsto il pagamento della tariffa intera, salvo in presenza di specifiche convenzioni universitarie.</p>
    </div>
    <p><strong>Richiesta:</strong> classifica ciascuna affermazione come <strong>V (sostenuta)</strong>, <strong>F (contraddittoria)</strong> oppure <strong>ND (non deducibile)</strong>:</p>
    <ol class="step-list">
      <li><strong>«Gli studenti universitari esteri entrano sempre gratuitamente ogni domenica.»</strong> $\to$ <strong>F (contraddittoria)</strong>: gli adulti non residenti pagano tariffa intera, «salvo in presenza di specifiche convenzioni universitarie» (quindi non sempre e non automaticamente).</li>
      <li><strong>«I cittadini sotto i 18 anni possono entrare gratuitamente almeno dodici giorni all'anno.»</strong> $\to$ <strong>V (sostenuta)</strong>: ogni anno ha 12 prime domeniche del mese (1 passo aritmetico necessario).</li>
      <li><strong>«I visitatori adulti residenti pagano una tariffa ridotta del 50%.»</strong> $\to$ <strong>ND (non deducibile)</strong>: il testo disciplina gli adulti <em>non</em> residenti e i minori di 18 anni, ma non specifica l'importo per gli adulti residenti.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Scomposizione in clausole e slittamento temporale</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>Tra il 2010 e il 2020 il consorzio ferroviario aveva programmato il raddoppio dell'intera tratta costiera, ma i ritardi nelle valutazioni ambientali hanno consentito di completare soltanto il segmento settentrionale prima della fine del decennio. I lavori sul tratto meridionale sono stati invece avviati nel 2022 e la loro conclusione non è prevista prima del 2028.</p>
    </div>
    <p><strong>Richiesta:</strong> scomponi in clausole e verifica l'affermazione: <em>«[1] Entro il 2020 il consorzio ferroviario [2] ha completato il raddoppio del segmento settentrionale, [3] ma ha avviato i lavori sul tratto meridionale [4] soltanto grazie al superamento delle valutazioni ambientali nel 2020.»</em></p>
    <ol class="step-list">
      <li><strong>[1] + [2]:</strong> «Entro il 2020… ha completato… segmento settentrionale» $\to$ <strong>V</strong> (confermato da «prima della fine del decennio»).</li>
      <li><strong>[3]:</strong> «ha avviato i lavori sul tratto meridionale» (entro il 2020?!) $\to$ <strong>F</strong>! Il soggetto temporale ereditato da [1] è «Entro il 2020», ma il testo dichiara che i lavori sul tratto meridionale «sono stati invece avviati nel <strong>2022</strong>».</li>
      <li><strong>[4]:</strong> «soltanto grazie al superamento delle valutazioni ambientali nel 2020» $\to$ <strong>ND</strong> (il testo non dice quando siano state superate le valutazioni per il tratto meridionale).</li>
      <li><strong>Esito complessivo:</strong> affermazione <strong>contraddittoria (F)</strong> a causa dello slittamento temporale nella clausola [3].</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Quesito a polarità negativa (stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>La lettura su carta favorisce spesso una migliore memorizzazione della disposizione spaziale del testo rispetto agli schermi retroilluminati, aspetto che aiuta molti lettori a ricostruire l'ordine logico degli argomenti lunghi. Tuttavia, gli studi comparativi non mostrano differenze significative quando si tratta di testi brevi e informativi, come notizie o brevi avvisi, dove la velocità di consultazione digitale risulta talvolta vantaggiosa.</p>
    </div>
    <p><strong>Quesito:</strong> Quale affermazione <em>NON</em> è coerente con il brano?</p>
    <ol class="step-list">
      <li><strong>Ricorda il segno negativo della consegna:</strong> etichetta ogni opzione mentalmente come V (coerente) oppure F/ND (non coerente / smentita).</li>
      <li>«Per testi lunghi la carta può agevolare la ricostruzione logica degli argomenti» $\to$ <strong>V</strong>.</li>
      <li>«Su brevi avvisi gli studi non rilevano differenze significative di memorizzazione» $\to$ <strong>V</strong>.</li>
      <li>«Su testi brevi la lettura su schermo è <em>sempre</em> meno vantaggiosa della carta» $\to$ <strong>F (contro-evidenza esplicita!)</strong>: il brano dice l'opposto, cioè che nei testi brevi e informativi la velocità digitale «risulta talvolta vantaggiosa».</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 215" width="740" height="215" role="img" aria-label="Tripartizione logica V, F, ND e regola di decisione nei quesiti positivi e negativi">
    <!-- Three pillars -->
    <rect x="26" y="28" width="212" height="114" rx="8" fill="rgba(63,185,80,0.16)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="132" y="55" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">V · SOSTENUTA</text>
    <text x="132" y="76" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">Γ ⊨ A</text>
    <text x="132" y="98" font-family="system-ui, sans-serif" font-size="10.5" fill="#c9d1d9" text-anchor="middle">Esplicita o deducibile</text>
    <text x="132" y="114" font-family="system-ui, sans-serif" font-size="10.5" fill="#c9d1d9" text-anchor="middle">con passo minimo</text>
    <text x="132" y="132" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#3fb950" text-anchor="middle">Tutte le clausole = V</text>

    <rect x="264" y="28" width="212" height="114" rx="8" fill="rgba(227,179,65,0.14)" stroke="#e3b341" stroke-width="2"></rect>
    <text x="370" y="55" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">ND · NON DEDUCIBILE</text>
    <text x="370" y="76" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">Γ ⊭ A  e  Γ ⊭ ¬A</text>
    <text x="370" y="98" font-family="system-ui, sans-serif" font-size="10.5" fill="#c9d1d9" text-anchor="middle">Compatibile ma senza</text>
    <text x="370" y="114" font-family="system-ui, sans-serif" font-size="10.5" fill="#c9d1d9" text-anchor="middle">prove nel testo</text>
    <text x="370" y="132" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#e3b341" text-anchor="middle">NON è contraddizione!</text>

    <rect x="502" y="28" width="212" height="114" rx="8" fill="rgba(247,129,102,0.15)" stroke="#f78166" stroke-width="2"></rect>
    <text x="608" y="55" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">F · CONTRADDITTORIA</text>
    <text x="608" y="76" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">Γ ⊨ ¬A</text>
    <text x="608" y="98" font-family="system-ui, sans-serif" font-size="10.5" fill="#c9d1d9" text-anchor="middle">Smentita da almeno</text>
    <text x="608" y="114" font-family="system-ui, sans-serif" font-size="10.5" fill="#c9d1d9" text-anchor="middle">una riga del brano</text>
    <text x="608" y="132" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#f78166" text-anchor="middle">Basta 1 clausola = F</text>

    <!-- Bottom mapping bars -->
    <rect x="26" y="158" width="688" height="42" rx="7" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
    <text x="44" y="176" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3"><tspan font-weight="700" fill="#58a6ff">Domanda positiva («è coerente / si deduce»):</tspan> cerca solo V (scarta ND e F).</text>
    <text x="44" y="192" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3"><tspan font-weight="700" fill="#f78166">Domanda «contraddice»:</tspan> cerca solo F · <tspan font-weight="700" fill="#e3b341">Domanda «NON si deduce»:</tspan> cerca ND o F.</text>
  </svg>
  <div class="visual-caption">Figura 1 — La tripartizione V / ND / F è lo strumento definitivo per non confondere «mancanza di prove» con «smentita esplicita».</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 165" width="740" height="165" role="img" aria-label="Checklist dei quattro micro-slittamenti nella verifica di coerenza">
    <text x="370" y="28" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#c9d1d9" text-anchor="middle">Checklist rapida anti-slittamento su ogni opzione lunga</text>

    <rect x="22" y="48" width="166" height="92" rx="7" fill="rgba(88,166,255,0.12)" stroke="#58a6ff" stroke-width="1.6"></rect>
    <text x="105" y="72" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">1. QUANTIFICATORE</text>
    <text x="105" y="94" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">tutti · nessuno · molti</text>
    <text x="105" y="110" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">sempre · mai · solo</text>
    <text x="105" y="128" font-family="system-ui, sans-serif" font-size="9.5" fill="#9aa4b2" text-anchor="middle">Stessa ampiezza?</text>

    <rect x="200" y="48" width="166" height="92" rx="7" fill="rgba(57,197,207,0.12)" stroke="#39c5cf" stroke-width="1.6"></rect>
    <text x="283" y="72" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#39c5cf" text-anchor="middle">2. TEMPO / FASE</text>
    <text x="283" y="94" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">prima · ora · previsto</text>
    <text x="283" y="110" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">avviato vs concluso</text>
    <text x="283" y="128" font-family="system-ui, sans-serif" font-size="9.5" fill="#9aa4b2" text-anchor="middle">Stesso anno/stadio?</text>

    <rect x="378" y="48" width="166" height="92" rx="7" fill="rgba(210,168,255,0.12)" stroke="#d2a8ff" stroke-width="1.6"></rect>
    <text x="461" y="72" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">3. SOGGETTO / FONTE</text>
    <text x="461" y="94" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">autore vs terzi citati</text>
    <text x="461" y="110" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">gruppo A vs gruppo B</text>
    <text x="461" y="128" font-family="system-ui, sans-serif" font-size="9.5" fill="#9aa4b2" text-anchor="middle">Chi compie/dice?</text>

    <rect x="556" y="48" width="162" height="92" rx="7" fill="rgba(227,179,65,0.12)" stroke="#e3b341" stroke-width="1.6"></rect>
    <text x="637" y="72" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">4. MODALITÀ / FORZA</text>
    <text x="637" y="94" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">può vs deve · riduce</text>
    <text x="637" y="110" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">vs elimina · tende vs è</text>
    <text x="637" y="128" font-family="system-ui, sans-serif" font-size="9.5" fill="#9aa4b2" text-anchor="middle">Stessa certezza?</text>
  </svg>
  <div class="visual-caption">Figura 2 — I quattro controlli sistematici da eseguire su ciascuna opzione prima di contrassegnarla come coerente.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare la polarità negativa della domanda («NON» / «ECCETTO»)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere «Quale affermazione NON si ricava dal brano?» e cliccare d'istinto la prima opzione chiaramente vera (A).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la pressione del tempo attiva il bias di conferma: ci si rilassa appena si trova un match familiare col testo, ignorando il «NON» scritto nel quesito.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> cerchia mentalmente (o sul foglio) il «NON / ECCETTO / CONTRADDICE» e annota esplicitamente V/F/ND per tutte e cinque le lettere prima di decidere.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Approvare un'opzione solo perché i primi due terzi sono fedeli al testo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> verificare con cura l'inizio e il centro di una frase lunga, dando per scontato che anche il complemento finale sia esatto.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nei quesiti di coerenza la falsificazione è spesso collocata proprio nell'inciso finale («…in tutti i casi», «…dopo il 2020», «…senza costi aggiuntivi»).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scomponi ogni opzione candidata in clausole atomiche e leggila fino all'ultima parola.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare «non menzionato» (ND) per «contraddetto» (F)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> di fronte al quesito «Quale affermazione contraddice direttamente il brano?», scegliere un dettaglio completamente assente dal testo solo perché non vi compare.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un'affermazione non menzionata è <em>indeterminata</em> (potrebbe anche essere vera nella realtà); per contraddire il brano deve esistere una frase del testo che la nega esplicitamente.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> applica sempre la prova per citazione di smentita: se non sai indicare la riga che smentisce l'opzione, è ND e non F.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il punto di vista della fonte confutata con quello del testo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> giudicare coerente con la tesi dell'autore una frase effettivamente presente nel brano, ma inserita all'interno dell'opinione critica che il brano sta respingendo.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la presenza materiale delle parole nel testo non garantisce l'adesione dell'autore.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> distingui sempre tra «il testo menziona $X$» e «l'autore sostiene $X$» (controlla soggetto, verbo reggente e connettivi avversativi).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Tripartizione V / ND / F:</strong> ogni affermazione rispetto al brano è <em>sostenuta</em> ($\Gamma \models A$), <em>contraddittoria</em> ($\Gamma \models \neg A$) oppure <em>non deducibile</em> (indeterminata).</li>
    <li><strong>Scomposizione in clausole:</strong> per essere V un'opzione deve avere tutte le clausole vere; per essere F basta una sola clausola smentita.</li>
    <li><strong>Polarità negativa:</strong> davanti a «NON», «ECCETTO» o «CONTRADDICE», classifica tutte le 5 opzioni prima di scegliere.</li>
    <li><strong>Quattro micro-slittamenti:</strong> controlla sempre quantificatori, tempi/fasi, soggetto/fonte e modalità/forza.</li>
    <li><strong>Citazione di smentita:</strong> chiama «contraddittoria» solo un'affermazione contro la quale puoi indicare una precisa contro-evidenza testuale.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>L'istituto meteorologico ha confermato che l'estate scorsa la temperatura media regionale ha superato di 1,8 gradi la media del trentennio 1991–2020. Le precipitazioni complessive sono risultate invece inferiori del 12% rispetto al riferimento storico, pur con forti temporali concentrati nella seconda metà di agosto.</p></div><p>Classifica ciascuna affermazione come <strong>V (sostenuta)</strong>, <strong>F (contraddittoria)</strong> o <strong>ND (non deducibile)</strong>:</p><ol><li>«L'estate scorsa non si è verificato alcun temporale di forte intensità nella regione.»</li><li>«Rispetto al trentennio 1991–2020, l'estate scorsa è risultata più calda e meno piovosa nel complesso.»</li><li>«Anche l'estate prossima supererà la media storica di almeno 1,8 gradi.»</li></ol>`,
      answer: String.raw`1) F (contraddittoria); 2) V (sostenuta); 3) ND (non deducibile).`,
      solution: String.raw`
<ol>
  <li><strong>F (contraddittoria):</strong> citazione di smentita esplicita: «pur con forti temporali concentrati nella seconda metà di agosto».</li>
  <li><strong>V (sostenuta):</strong> parafrasi fedele di $+1{,}8$ gradi sulla media e $-12\%$ di precipitazioni complessive rispetto al riferimento storico.</li>
  <li><strong>ND (non deducibile):</strong> il brano riguarda solo l'estate scorsa; non formula alcuna previsione sull'estate prossima.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Individua quale tipo di slittamento (<em>quantificatore, tempo, soggetto/fonte, modalità</em>) rende incoerente ciascuna riformulazione:</p><ol><li>Originale: «Alcuni analisti ipotizzano un rallentamento nel secondo semestre.» → Riformulazione: «Tutti gli analisti ipotizzano un rallentamento nel secondo semestre.»</li><li>Originale: «Il comune sta progettando una nuova passerella pedonale.» → Riformulazione: «Il comune ha già inaugurato la nuova passerella pedonale.»</li><li>Originale: «Secondo la commissione, il farmaco potrebbe attenuare i sintomi.» → Riformulazione: «Il farmaco elimina certamente i sintomi.»</li></ol>`,
      answer: String.raw`1) Quantificatore («alcuni» → «tutti»); 2) Tempo/fase («sta progettando» → «ha già inaugurato»); 3) Fonte + Modalità («Secondo la commissione… potrebbe attenuare» → certezza assoluta «elimina certamente»).`,
      solution: String.raw`
<ol>
  <li><strong>Slittamento di quantificatore:</strong> «alcuni» ($\exists$) viene indebitamente rafforzato in «tutti» ($\forall$).</li>
  <li><strong>Slittamento di tempo/fase:</strong> un progetto in corso viene trasformato in un'opera già conclusa e inaugurata.</li>
  <li><strong>Slittamento di modalità e fonte:</strong> cade l'attribuzione «Secondo la commissione», il condizionale prudente «potrebbe» diventa «certamente» e «attenuare» diventa «eliminare».</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Nel corso del test sperimentale su 60 volontari, il nuovo display antiriflesso ha ridotto la percezione di affaticamento visivo durante la lettura prolungata rispetto ai pannelli standard. Non sono tuttavia emerse variazioni misurabili nella velocità media di lettura né nella comprensione dei testi somministrati. L'azienda produttrice prevede di avviare la commercializzazione solo dopo ulteriori verifiche in ambienti con luce naturale intensa.</p></div><p>Scomponi in clausole la seguente affermazione e indica quale singola clausola la rende falsa o non deducibile: <em>«[1] Su un campione di 60 volontari, [2] il display antiriflesso ha ridotto l'affaticamento visivo, [3] migliorando nettamente anche la comprensione dei testi, [4] prima di procedere a ulteriori verifiche alla luce naturale.»</em></p>`,
      answer: String.raw`Clausole [1], [2] e [4] coerenti/sostenute; la clausola [3] è F (contraddittoria), smentita da «Non sono tuttavia emerse variazioni misurabili… nella comprensione dei testi».`,
      solution: String.raw`
<ul>
  <li><strong>[1] V:</strong> «su 60 volontari» corrisponde al testo.</li>
  <li><strong>[2] V:</strong> «ha ridotto la percezione di affaticamento visivo» corrisponde (pur con lieve attenuazione dell'aggettivo «percezione»).</li>
  <li><strong>[3] F (contro-evidenza esplicita):</strong> il brano afferma chiaramente che «Non sono tuttavia emerse variazioni misurabili nella velocità media di lettura né nella <strong>comprensione dei testi</strong>».</li>
  <li><strong>[4] V:</strong> le verifiche in ambienti con luce naturale intensa sono programmate prima della commercializzazione, quindi dopo il test iniziale.</li>
</ul>
<p>Poiché basta una sola clausola falsa per falsificare l'intera congiunzione, l'affermazione è <strong>contraddittoria (F)</strong>.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Diversi storici economici sottolineano che l'introduzione del telegrafo nel XIX secolo non si limitò ad accelerare la trasmissione delle notizie: essa contribuì anche a uniformare i prezzi delle merci tra mercati distanti, riducendo i margini di arbitraggio legati alla lentezza dei trasporti postali. Rimane tuttavia dibattuto quanto tale uniformazione abbia avvantaggiato i piccoli produttori locali rispetto ai grandi intermediari commerciali.</p></div><p>Motiva perché l'affermazione <em>«Il telegrafo danneggiò sistematicamente i piccoli produttori locali»</em> è <strong>ND (non deducibile)</strong> e non <strong>F (contraddittoria)</strong>.</p>`,
      answer: String.raw`È ND perché il testo dichiara espressamente che la questione «rimane tuttavia dibattuto» (quindi non fornisce prove né a favore né contro il danno ai piccoli produttori locali).`,
      solution: String.raw`
<p>Il testo non nega che i piccoli produttori locali possano essere stati danneggiati (dunque non esiste una citazione di smentita per etichettarla come <strong>F</strong>), ma neppure lo afferma: dichiara esplicitamente che l'impatto relativo sui piccoli produttori rispetto ai grandi intermediari <strong>«rimane tuttavia dibattuto»</strong>. Di conseguenza l'affermazione cade nella categoria <strong>ND (non deducibile / indeterminata)</strong>.</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Nel settore della conservazione dei beni culturali, l'impiego di droni dotati di sensori multispettrali consente di mappare rapidamente lo stato di degrado di facciate e coperture storiche difficilmente raggiungibili. Questi rilievi a distanza riducono la necessità di installare costosi ponteggi nella fase preliminare di diagnosi. Quando però i sensori individuano distacchi profondi o infiltrazioni strutturali, l'intervento diretto di restauratori qualificati resta insostituibile per valutare la stabilità dei materiali e progettare il consolidamento.</p></div><p>Quale tra le seguenti affermazioni <strong>NON</strong> è coerente con il brano?</p>`,
      options: [
        { label: "A", text: "I droni con sensori multispettrali aiutano a monitorare aree esterne di edifici storici poco accessibili." },
        { label: "B", text: "L'uso preliminare dei droni consente di limitare il ricorso ai ponteggi nella fase iniziale di diagnosi." },
        { label: "C", text: "In presenza di danni strutturali profondi, i droni sostituiscono integralmente l'intervento diretto dei restauratori." },
        { label: "D", text: "La progettazione del consolidamento richiede l'opera diretta di personale qualificato quando emergono criticità interne." },
        { label: "E", text: "La mappatura a distanza svolge una funzione utile soprattutto nelle fasi esplorative e diagnostiche preliminari." }
      ],
      correctOption: "C",
      solution: String.raw`
<p>La domanda ha <strong>polarità negativa</strong> («NON è coerente»). L'ultima frase dichiara esplicitamente che «Quando però i sensori individuano distacchi profondi o infiltrazioni strutturali, l'intervento diretto di restauratori qualificati resta <strong>insostituibile</strong>». L'opzione <strong>C</strong> afferma l'esatto opposto («sostituiscono integralmente»), dunque è <strong>F (contraddittoria)</strong>. La risposta corretta è <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi delle altre opzioni (tutte coerenti / V):</strong>
  <ul>
    <li><strong>A:</strong> parafrasi fedele di «mappare rapidamente… facciate e coperture storiche difficilmente raggiungibili».</li>
    <li><strong>B:</strong> rispecchia «riducono la necessità di installare costosi ponteggi nella fase preliminare di diagnosi».</li>
    <li><strong>D:</strong> rispecchia fedelmente l'ultima frase del brano.</li>
    <li><strong>E:</strong> sintetizza correttamente la distinzione tra fase preliminare (droni) e intervento di consolidamento (restauratori).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Per migliorare la sicurezza informatica di una piccola impresa non è sufficiente aggiornare periodicamente il software antivirus sui computer aziendali. La maggior parte degli incidenti registrati nei report di settore sfrutta infatti errori umani — come credenziali troppo deboli o aperture frettolose di allegati sospetti — piuttosto che vulnerabilità tecniche inesplorate. Una difesa efficace richiede dunque di abbinare misure tecniche, come l'autenticazione a più fattori, a una formazione continua del personale.</p></div><p>Quale tra le seguenti affermazioni <strong>contraddice direttamente</strong> il contenuto del brano?</p>`,
      options: [
        { label: "A", text: "L'autenticazione a più fattori rientra tra le misure tecniche consigliate per una difesa efficace." },
        { label: "B", text: "Gli incidenti informatici di settore sono dovuti quasi esclusivamente a vulnerabilità tecniche sconosciute." },
        { label: "C", text: "La formazione continua dei dipendenti aiuta a contrastare rischi legati ai comportamenti umani." },
        { label: "D", text: "Le piccole imprese dovrebbero evitare di basare la propria sicurezza sul solo aggiornamento dell'antivirus." },
        { label: "E", text: "Il brano non riporta la percentuale esatta di aziende che subiscono attacchi ogni anno." }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Prova per citazione di smentita: la seconda frase afferma che «<strong>La maggior parte</strong> degli incidenti registrati nei report di settore sfrutta infatti <strong>errori umani</strong>… piuttosto che vulnerabilità tecniche inesplorate». L'opzione <strong>B</strong> rovescia frontalmente questo dato attribuendoli «quasi esclusivamente a vulnerabilità tecniche sconosciute». È l'unica vera contraddizione (F). La risposta corretta è <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> <em>coerente (V)</em>; citata letteralmente nell'ultima frase.</li>
    <li><strong>C:</strong> <em>coerente (V)</em>; collegando seconda e terza frase, la formazione risponde alla centralità dell'errore umano.</li>
    <li><strong>D:</strong> <em>coerente (V)</em>; parafrasa «non è sufficiente aggiornare periodicamente il software antivirus».</li>
    <li><strong>E:</strong> <em>coerente (V)</em>; osservazione metalinguistica vera (nessuna percentuale annua è riportata).</li>
  </ul>
</div>
`
    }
  ]
};
