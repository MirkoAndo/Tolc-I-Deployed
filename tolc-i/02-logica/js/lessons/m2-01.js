window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-01"] = {
  id: "m2-01",
  sections: {
    intro: String.raw`
<p>Nel TOLC-I il <strong>ragionamento verbale</strong> non misura semplicemente la ricchezza del vocabolario: verifica la capacità di <strong>estrarre una struttura logica precisa da frasi in italiano</strong>. Le due forme classiche in cui si presenta sono le <em>proporzioni verbali</em> (analogie del tipo $A : B = C : D$) e la <em>traduzione rigorosa di connettivi del linguaggio naturale</em> (come «solo se», «purché», «a meno che», «senza che» e le doppie negazioni).</p>
<p>Molti candidati perdono tempo e punti perché leggono le frasi «a orecchio»: la nostra mente riempie spontaneamente le sfumature linguistiche e spesso scambia la direzione di un'implicazione o il verso di una relazione semantica. In questa lezione imparerai a trattare ogni parola chiave con la stessa esattezza di un simbolo algebrico.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Risolvere <strong>proporzioni verbali</strong> ($A : B = C : D$) costruendo una frase-ponte precisa e verificando verso, grado e categoria grammaticale.</li>
  <li>Classificare e distinguere le principali <strong>relazioni semantiche e gerarchiche</strong> (iperonimia/iponimia, meronimia, funzione, causa-effetto, intensità, antonimia).</li>
  <li>Tradurre senza errori le principali espressioni condizionali e negative del <strong>linguaggio naturale</strong> in formule logiche.</li>
  <li>Semplificare <strong>doppie negazioni e litoti</strong> senza perdere la differenza tra negazione totale e attenuazione.</li>
  <li>Analizzare la struttura logica di <strong>brevi argomentazioni</strong> individuando tesi, premesse e indicatori linguistici.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Si utilizzano i quantificatori, la negazione e le leggi di inferenza visti in <a href="#lesson/m1-02">1.2 — Deduzioni logiche, quantificatori e sillogismi</a> (oltre alle equivalenze logiche di base da <a href="#lesson/m1-01">1.1</a>).</p>
`,
    theory: String.raw`
<h3>1. Le proporzioni verbali ($A : B = C : D$) e la tecnica della «frase-ponte»</h3>
<p>Una proporzione verbale afferma che il <strong>legame semantico</strong> tra $A$ e $B$ è identico al legame tra $C$ e $D$. L'errore più diffuso è cercare una somiglianza tematica vaga tra le parole anziché definire in modo netto la <em>relazione</em>. La tecnica più sicura è costruire una <strong>frase-ponte</strong> minimale che contenga $A$ e $B$ nell'ordine dato:</p>
<ul>
  <li>Ad esempio, in <em>«bisturi : chirurgo = pennello : ?»</em>, la frase-ponte è: «il [$A$] è lo strumento tipico utilizzato dal [$B$]». Applicata a $C =$ «pennello», seleziona subito $D =$ «pittore» (e scarta «tela» o «colore», che hanno una relazione diversa).</li>
  <li><strong>Attenzione al verso (simmetria):</strong> in «cane : mammifero = ? : uccello» il verso è <em>specifico $\to$ generale</em> (iponimo $\to$ iperonimo). Scegliere «uccello : aquila» o «volo» rompe il verso della relazione.</li>
  <li><strong>Attenzione alla categoria grammaticale:</strong> se $A$ è un sostantivo e $B$ è un verbo (es. <em>«forbice : tagliare»</em>), anche $C : D$ dovrà rispettare la coppia nome–verbo, non nome–aggettivo.</li>
</ul>
<p>In alcune varianti compare la forma <strong>alternata</strong> ($A : C = B : D$): in tal caso la frase-ponte collega il primo al terzo termine e il secondo al quarto. Nei quesiti standard TOLC-I è invece sempre valida l'analogia adiacente ($A$ con $B$, $C$ con $D$), e se più opzioni sembrano plausibili occorre raffinare la frase-ponte rendendola più specifica.</p>

<h3>2. Tassonomia delle relazioni semantiche e gerarchie</h3>
<p>Per riconoscere in pochi secondi il legame tra due parole conviene avere presenti le sette famiglie ricorrenti nei test universitari:</p>
<ul>
  <li><strong>Iponimia / Iperonimia (inclusione):</strong> <em>rosa : fiore</em> (la rosa è un tipo di fiore).</li>
  <li><strong>Meronimia / Olonimia (parte–tutto):</strong> <em>petalo : fiore</em> (il petalo è una parte costitutiva del fiore).</li>
  <li><strong>Strumento–funzione o agente–strumento:</strong> <em>termometro : temperatura</em> oppure <em>arpia/violino : violinista</em>.</li>
  <li><strong>Causa–effetto:</strong> <em>siccità : carestia</em>.</li>
  <li><strong>Grado o intensità:</strong> <em>fresco : gelido</em> (stessa qualità, intensità crescente).</li>
  <li><strong>Antonimia (contrari) vs complementarietà:</strong> <em>caldo : freddo</em> ammette gradi intermedi, mentre <em>pari : dispari</em> divide il dominio senza vie di mezzo.</li>
  <li><strong>Etimologia, anagrammi o trasformazioni formali:</strong> nei quesiti puramente morfologici il legame può riguardare lettere (prefissi, suffissi, numero di sillabe), ma nel ragionamento verbale puro prevale il significato.</li>
</ul>

<h3>3. Tradurre i connettivi del linguaggio naturale</h3>
<p>In italiano esistono decine di modi per esprimere la stessa implicazione $p \Rightarrow q$. Per non cadere nelle trappole sintattiche occorre memorizzare il ruolo di ogni espressione: quali parole introducono l'<strong>antecedente</strong> (condizione sufficiente) e quali introducono il <strong>conseguente</strong> (condizione necessaria).</p>
<p>Un caso particolarmente insidioso è <strong>«a meno che»</strong>: nella frase <em>«Non uscirò, a meno che non smetta di piovere»</em>, la struttura è «$q$, a meno che $r$», che equivale a «se <em>non</em> $r$, allora $q$» ($\neg r \Rightarrow q$, oppure $q \lor r$). Così la frase significa: «Se <em>non</em> (non smette di piovere) [cioè se continua a piovere], allora non uscirò». È quasi sempre più chiaro riscrivere «$A$ a meno che $B$» come $\neg B \Rightarrow A$.</p>

<h3>4. Doppie negazioni e litoti</h3>
<p>In logica formale, due negazioni sullo stesso predicato si cancellano esattamente: <em>«Non è vero che Marco non ha studiato»</em> equivale a <em>«Marco ha studiato»</em> ($\neg(\neg p) \equiv p$). Occorre invece fare massima attenzione a due fenomeni della lingua italiana:</p>
<ul>
  <li><strong>Negazione espletiva (o pleonastica):</strong> in espressioni come <em>«Non è possibile che non piova»</em> si tratta di una <em>doppia negazione logica autentica</em> ($\neg\neg p \equiv p$, cioè «è certo che piove»). Invece in frasi come <em>«Non voglio che nessuno entri»</em> l'italiano usa una negazione concordata che logicamente corrisponde a un'unica negazione: «Nessuno deve entrare» ($\forall x\, \neg E(x)$)!</li>
  <li><strong>Litote (negazione del contrario):</strong> dire <em>«Il risultato non è negativo»</em> non significa necessariamente «è positivo», perché esiste lo zero! Analogamente, «non è promosso» vs «non è bocciato» (potrebbe essere sospeso/assente), oppure «non è alto» non equivale sempre a «è basso» (potrebbe essere di statura media).</li>
</ul>

<h3>5. Analisi logica di brevi argomentazioni</h3>
<p>Un'argomentazione breve è composta da una o più <strong>premesse</strong> (evidenze, fatti, regole) e da una <strong>tesi o conclusione</strong>. Per individuarle rapidamente conviene cercare gli <strong>indicatori di premessa</strong> (<em>poiché, siccome, dato che, infatti, in quanto</em>) e gli <strong>indicatori di conclusione</strong> (<em>quindi, pertanto, dunque, di conseguenza, ne segue che, perciò</em>). Isolare la conclusione prima di rileggere le opzioni evita di confondere un dettaglio di supporto con il punto centrale del discorso.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Proporzione verbale (analogia)</div>
  <p>Una <strong>proporzione verbale</strong> della forma $A : B = C : D$ esprime l'uguaglianza tra la relazione semantica (o formale) $R_1$ che lega $A$ a $B$ e la relazione $R_2$ che lega $C$ a $D$, nel medesimo verso ordinato: $(A, B) \in R \iff (C, D) \in R$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Iponimia, iperonimia e meronimia</div>
  <ul>
    <li>$A$ è <strong>iponimo</strong> di $B$ (e $B$ è <strong>iperonimo</strong> di $A$) se la categoria $A$ è un caso particolare della categoria $B$ (es. <em>violino</em> è iponimo di <em>strumento a corde</em>; $A \subseteq B$).</li>
    <li>$A$ è <strong>meronimo</strong> di $B$ (e $B$ è <strong>olonimo</strong> di $A$) se $A$ è una <em>parte costitutiva</em> di $B$ (es. <em>corda</em> è meronimo di <em>violino</em>).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Negazione contraddittoria vs contraria</div>
  <ul>
    <li>Due termini o enunciati sono <strong>contraddittori</strong> se dividono esattamente il dominio senza vie di mezzo (es. <em>pari / dispari</em> per gli interi; <em>presente / assente</em>): $\neg A \equiv B$.</li>
    <li>Due termini sono <strong>contrari (graduabili)</strong> se non possono essere entrambi veri ma possono essere entrambi falsi (es. <em>gelido / bollente</em>; <em>ottimo / pessimo</em>): $\neg A$ è più ampio di $B$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Struttura di un'argomentazione</div>
  <p>Un'<strong>argomentazione</strong> è un insieme di enunciati composto da almeno una <strong>premessa</strong> (motivo addotto a sostegno) e da una <strong>conclusione</strong> (tesi che si intende giustificare tramite le premesse).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Dizionario di traduzione rigorosa dei connettivi italiani</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Espressione in linguaggio naturale</th>
          <th>Traduzione logica</th>
          <th>Ruolo / note critiche</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Se $p$, allora $q$</td>
          <td>$p \Rightarrow q$</td>
          <td>$p$ sufficiente, $q$ necessaria</td>
        </tr>
        <tr>
          <td>$q$ purché $p$ / $q$ qualora $p$ / $q$ a patto che $p$</td>
          <td>$p \Rightarrow q$</td>
          <td>Attenzione all'ordine: $p$ è l'antecedente!</td>
        </tr>
        <tr>
          <td>$p$ solo se $q$ / $p$ soltanto se $q$</td>
          <td>$p \Rightarrow q$</td>
          <td>$q$ è condizione necessaria (non sufficiente)</td>
        </tr>
        <tr>
          <td>Non si dà $p$ senza $q$ / $p$ implica $q$</td>
          <td>$p \Rightarrow q$</td>
          <td>Equivale a $\neg q \Rightarrow \neg p$</td>
        </tr>
        <tr>
          <td>$p$ a meno che $q$</td>
          <td>$\neg q \Rightarrow p$ (cioè $p \lor q$)</td>
          <td>Se non si verifica $q$, allora accade $p$</td>
        </tr>
        <tr>
          <td>Né $p$ né $q$</td>
          <td>$\neg p \land \neg q \equiv \neg(p \lor q)$</td>
          <td>Entrambe false contemporaneamente</td>
        </tr>
        <tr>
          <td>$p$ se e solo se $q$</td>
          <td>$p \Leftrightarrow q$</td>
          <td>Entrambe le direzioni: $(p \Rightarrow q) \land (q \Rightarrow p)$</td>
        </tr>
        <tr>
          <td>Non tutti gli $A$ sono $B$</td>
          <td>$\exists x \in A : \neg B(x)$</td>
          <td>Almeno un $A$ non è $B$ (<em>non</em> «nessuno»)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Procedura in 4 passi per le proporzioni verbali</div>
  <ol>
    <li><strong>Definisci la frase-ponte</strong> tra $A$ e $B$ nel modo più preciso e conciso possibile.</li>
    <li><strong>Controlla direzione e categoria grammaticale</strong> (es. specifico $\to$ generale, nome $\to$ verbo).</li>
    <li><strong>Applica la frase-ponte a tutte le opzioni</strong> scartando quelle in cui il legame è invertito o generico.</li>
    <li><strong>Criterio di raffinamento:</strong> se restano due opzioni, restringi la frase-ponte aggiungendo un dettaglio distintivo (es. «strumento manuale», «tipico dell'ambito medico», «trasforma la materia»).</li>
  </ol>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché «$p$ a meno che $q$» equivale a $p \lor q$ (e a $\neg q \Rightarrow p$)</div>
  <p>Consideriamo la frase: <em>«Il volo parte ($p$), a meno che non ci sia nebbia ($q$)»</em> — cioè nel senso logico standard «parte, a meno che accada l'eccezione $q$». Verifichiamone il significato:</p>
  <ol>
    <li>La regola vieta la situazione in cui non c'è l'eccezione ($\neg q$) e il volo non parte ($\neg p$). In forma simbolica: $\neg(\neg q \land \neg p)$.</li>
    <li>Per la prima legge di De Morgan e doppia negazione: $\neg(\neg q \land \neg p) \equiv q \lor p \equiv p \lor q$.</li>
    <li>Ricordando l'equivalenza $(X \Rightarrow Y) \equiv (\neg X \lor Y)$, da $\neg q \lor p$ si passa immediatamente a $q$ negato che implica $p$: $\neg q \Rightarrow p$ (equivalente per contronominale a $\neg p \Rightarrow q$: «se il volo non parte, allora c'è stata l'eccezione $q$»). $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché «Non è vero che è non-positivo» non equivale a «è positivo»</div>
  <p>Sul dominio reale $\mathbb{R}$ valgono tre stati mutuamente esclusivi (<em>tricotomia</em>): negativo ($x \lt 0$), nullo ($x = 0$), positivo ($x \gt 0$). Indichiamo gli enunciati con $N, Z, P$.</p>
  <ol>
    <li>«$x$ non è positivo» significa $\neg P \equiv (N \lor Z)$, cioè $x \le 0$.</li>
    <li>Negando «non è positivo» si ottiene $\neg(\neg P) \equiv P$ ($x \gt 0$), che <strong>sì</strong> equivale a «è positivo».</li>
    <li>Attenzione invece a <strong>«$x$ non è negativo»</strong> ($\neg N$): esso equivale a $Z \lor P$ ($x \ge 0$), che <em>non</em> equivale a «è positivo» ($P$) perché include lo zero! L'uso disinvolto delle litoti sfrutta esattamente questo terzo stato intermedio tra contrari non contraddittori. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Proporzione verbale con controllo del verso e della classe</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Completa la proporzione verbale: <em>«sonetto : poesia = romanzo : ?»</em> scegliendo tra: <em>prosa, autore, capitolo, libro, verso</em>.</p>
    <ol class="step-list">
      <li><strong>Frase-ponte:</strong> «il <em>sonetto</em> è una forma specifica appartenente al genere/ambito espressivo della <em>poesia</em>» (iponimo $\to$ iperonimo di forma letteraria).</li>
      <li>Applichiamo la frase-ponte a «romanzo»: escludiamo <em>autore</em> (agente), <em>capitolo</em> (meronimo, parte del romanzo), <em>verso</em> (relativo alla poesia) e <em>libro</em> (supporto fisico, non genere letterario).</li>
      <li>La corrispondenza esatta è <strong>prosa</strong>: il romanzo è una forma specifica appartenente alla prosa.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Traduzione di «purché», «solo se» e «né… né…»</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Traduci in formula logica la frase: <em>«L'evento sarà confermato solo se non pioverà né tirerà vento forte»</em>, poi riscrivi la frase equivalente partendo da «se» (forma contronominale).</p>
    <ol class="step-list">
      <li>Atomiche: $C =$ «evento confermato», $P =$ «pioverà», $V =$ «tirerà vento forte».</li>
      <li>«Né $P$ né $V$» si traduce $\neg P \land \neg V$.</li>
      <li>«$C$ solo se $(\neg P \land \neg V)$» si traduce:
      $$C \Rightarrow (\neg P \land \neg V).$$</li>
      <li>Costruiamo la contronominale negando e scambiando, usando De Morgan:
      $$\neg(\neg P \land \neg V) \Rightarrow \neg C \equiv (P \lor V) \Rightarrow \neg C.$$</li>
      <li>Ritraduzione in italiano: <strong>«Se pioverà oppure tirerà vento forte, allora l'evento non sarà confermato»</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Riscrittura di una doppia negazione con litote</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Si consideri l'affermazione: <em>«Non si può negare che nessuno dei finalisti sia privo di esperienza internazionale»</em>. Che cosa afferma in modo diretto e senza negazioni?</p>
    <ol class="step-list">
      <li>Smontiamo la frase dall'esterno verso l'interno sostituendo un blocco alla volta:</li>
      <li>«sia privo di esperienza internazionale» $\equiv$ «non ha esperienza internazionale» ($\neg E(x)$).</li>
      <li>«nessuno dei finalisti [non ha esperienza]» $\equiv$ $\neg\exists x\,(\neg E(x)) \equiv \forall x\, E(x)$, cioè <strong>«tutti i finalisti hanno esperienza internazionale»</strong>.</li>
      <li>«Non si può negare che [tutti i finalisti hanno esperienza internazionale]» conferma l'affermazione precedente (l'espressione «non si può negare che» equivale a «è vero che»).</li>
      <li>Risultato finale: <strong>«Tutti i finalisti hanno esperienza internazionale»</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 265" width="740" height="265" role="img" aria-label="Mappa radiale delle principali relazioni semantiche nelle proporzioni verbali">
    <!-- Connecting lines -->
    <g stroke="#444c56" stroke-width="1.8">
      <line x1="370" y1="132" x2="128" y2="54"></line>
      <line x1="370" y1="132" x2="612" y2="54"></line>
      <line x1="370" y1="132" x2="112" y2="132"></line>
      <line x1="370" y1="132" x2="628" y2="132"></line>
      <line x1="370" y1="132" x2="138" y2="212"></line>
      <line x1="370" y1="132" x2="602" y2="212"></line>
    </g>

    <!-- Center node -->
    <rect x="282" y="102" width="176" height="60" rx="10" fill="rgba(88, 166, 255, 0.16)" stroke="#58a6ff" stroke-width="2.2"></rect>
    <text x="370" y="128" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">A : B = C : D</text>
    <text x="370" y="148" font-family="system-ui, sans-serif" font-size="11" fill="#58a6ff" text-anchor="middle">Frase-ponte univoca</text>

    <!-- Top Left: Iponimia -->
    <rect x="18" y="24" width="218" height="58" rx="7" fill="#1c2128" stroke="#39c5cf" stroke-width="1.6"></rect>
    <text x="127" y="47" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">Specie → Genere (Iponimia)</text>
    <text x="127" y="66" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">quercia : albero = violino : strumento</text>

    <!-- Top Right: Meronimia -->
    <rect x="504" y="24" width="218" height="58" rx="7" fill="#1c2128" stroke="#3fb950" stroke-width="1.6"></rect>
    <text x="613" y="47" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Parte → Tutto (Meronimia)</text>
    <text x="613" y="66" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">pagina : libro = raggio : ruota</text>

    <!-- Mid Left: Strumento-Funzione -->
    <rect x="12" y="103" width="206" height="58" rx="7" fill="#1c2128" stroke="#e3b341" stroke-width="1.6"></rect>
    <text x="115" y="126" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">Strumento → Funzione</text>
    <text x="115" y="145" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">bussola : orientare = bilancia : pesare</text>

    <!-- Mid Right: Causa-Effetto -->
    <rect x="522" y="103" width="206" height="58" rx="7" fill="#1c2128" stroke="#f78166" stroke-width="1.6"></rect>
    <text x="625" y="126" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">Causa → Effetto</text>
    <text x="625" y="145" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">attrito : calore = virus : infezione</text>

    <!-- Bot Left: Grado -->
    <rect x="28" y="184" width="218" height="58" rx="7" fill="#1c2128" stroke="#d2a8ff" stroke-width="1.6"></rect>
    <text x="137" y="207" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="middle">Grado / Intensità</text>
    <text x="137" y="226" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">tiepido : bollente = brezza : uragano</text>

    <!-- Bot Right: Antonimia -->
    <rect x="494" y="184" width="218" height="58" rx="7" fill="#1c2128" stroke="#58a6ff" stroke-width="1.6"></rect>
    <text x="603" y="207" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">Opposizione (Antonimia)</text>
    <text x="603" y="226" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">conciso : prolisso = opaco : trasparente</text>
  </svg>
  <div class="visual-caption">Figura 1 — Tassonomia delle sei relazioni semantiche più frequenti nelle analogie verbali TOLC-I: controlla sempre anche il verso della freccia!</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 205" width="740" height="205" role="img" aria-label="Schema grafico della direzione delle frecce per i connettivi del linguaggio naturale">
    <!-- Row 1: purché / qualora / se -->
    <rect x="22" y="18" width="212" height="44" rx="6" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.6"></rect>
    <text x="128" y="45" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">«q purché p» / «se p, q»</text>
    <line x1="234" y1="40" x2="294" y2="40" stroke="#58a6ff" stroke-width="2"></line>
    <polygon points="294,40 286,35 286,45" fill="#58a6ff"></polygon>
    <rect x="302" y="18" width="136" height="44" rx="6" fill="#1c2128" stroke="#58a6ff" stroke-width="1.6"></rect>
    <text x="370" y="45" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="middle">p ⇒ q</text>
    <rect x="456" y="18" width="262" height="44" rx="6" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="587" y="44" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">p è condizione SUFFICIENTE (sta prima)</text>

    <!-- Row 2: solo se -->
    <rect x="22" y="78" width="212" height="44" rx="6" fill="rgba(227, 179, 65, 0.12)" stroke="#e3b341" stroke-width="1.6"></rect>
    <text x="128" y="105" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">«p solo se q»</text>
    <line x1="234" y1="100" x2="294" y2="100" stroke="#e3b341" stroke-width="2"></line>
    <polygon points="294,100 286,95 286,105" fill="#e3b341"></polygon>
    <rect x="302" y="78" width="136" height="44" rx="6" fill="#1c2128" stroke="#e3b341" stroke-width="1.6"></rect>
    <text x="370" y="105" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e3b341" text-anchor="middle">p ⇒ q</text>
    <rect x="456" y="78" width="262" height="44" rx="6" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="587" y="104" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">q è condizione NECESSARIA (sta dopo)</text>

    <!-- Row 3: a meno che -->
    <rect x="22" y="138" width="212" height="44" rx="6" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="1.6"></rect>
    <text x="128" y="165" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">«p a meno che q»</text>
    <line x1="234" y1="160" x2="294" y2="160" stroke="#3fb950" stroke-width="2"></line>
    <polygon points="294,160 286,155 286,165" fill="#3fb950"></polygon>
    <rect x="302" y="138" width="136" height="44" rx="6" fill="#1c2128" stroke="#3fb950" stroke-width="1.6"></rect>
    <text x="370" y="165" font-family="ui-monospace, monospace" font-size="13.5" font-weight="700" fill="#3fb950" text-anchor="middle">¬q ⇒ p  (p ∨ q)</text>
    <rect x="456" y="138" width="262" height="44" rx="6" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="587" y="164" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">In assenza dell'eccezione q, avviene p</text>
  </svg>
  <div class="visual-caption">Figura 2 — Mappa rapida di traduzione dei tre connettivi naturali che causano più errori nel TOLC-I.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Invertire il verso in una proporzione verbale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> rispondere a <em>«mela : frutto = strumento : ?»</em> con «chitarra», oppure a <em>«stanza : casa = ?»</em> con «città : quartiere».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la seconda coppia ribalta il verso (generale $\to$ specifico o tutto $\to$ parte) rispetto alla prima.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi sempre la frase-ponte con segnaposto ordinati: «[1°] è parte di [2°]», e verifica che legga naturalmente anche su [3°] e [4°].</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere «parte–tutto» (meronimia) con «specie–genere» (iponimia)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> abbinare <em>«ruota : automobile»</em> a <em>«mela : frutto»</em>.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> una mela <em>è un</em> frutto (inclusione insiemistica), mentre una ruota <em>non è un'</em>automobile: fa <em>parte</em> di un'automobile.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> applica il test verbale: sostituisci i due punti con «è un tipo di» vs «è una parte di».</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare la negazione di termini contrari (graduabili) con l'antonimo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> tradurre «l'acqua non è fredda» come «l'acqua è calda».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> «freddo» e «caldo» sono contrari graduabili, non contraddittori: l'acqua può essere <em>tiepida</em> o a temperatura ambiente.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> mantieni la negazione letterale («non fredda») finché il contesto non dichiara un dominio rigorosamente binario.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere «purché» con «solo se»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> tradurre «ti presto gli appunti purché tu me li restituisca lunedì» come «se mi restituisci gli appunti lunedì, allora te li ho prestati».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> «purché» in italiano introduce la condizione che si assume <em>sufficiente</em> a far scattare la promessa ($R \Rightarrow P$), mentre «solo se» introduce la condizione necessaria ($P \Rightarrow R$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riscrivi mentalmente «purché» come «se» e sposta la subordinata all'inizio: «Se me li restituisci lunedì, te li presto» ($R \Rightarrow P$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Proporzioni verbali ($A : B = C : D$):</strong> usa sempre la <em>frase-ponte</em>, rispettando verso, categoria grammaticale e grado di specificità.</li>
    <li><strong>Relazioni semantiche chiave:</strong> iponimia («è un tipo di») $\neq$ meronimia («è una parte di»); inoltre strumento–funzione, causa–effetto, grado e opposizione.</li>
    <li><strong>Connettivi naturali:</strong> «$q$ purché $p$» $\equiv p \Rightarrow q$; «$p$ solo se $q$» $\equiv p \Rightarrow q$; «$p$ a meno che $q$» $\equiv \neg q \Rightarrow p \equiv p \lor q$; «né $p$ né $q$» $\equiv \neg p \land \neg q$.</li>
    <li><strong>Doppie negazioni e litoti:</strong> $\neg\neg p \equiv p$, ma attenzione ai termini contrari graduabili (es. «non negativo» = $\ge 0$, non «positivo»).</li>
    <li><strong>Argomentazioni brevi:</strong> individua subito indicatori di premessa (<em>poiché, dato che</em>) e di conclusione (<em>quindi, pertanto, dunque</em>).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Individua il tipo di relazione semantica e completa ciascuna proporzione verbale:</p><ol><li><code>arco : violino = plettro : ?</code> (chitarra / nota / orchestra)</li><li><code>istante : ora = goccia : ?</code> (pioggia / oceano / umido)</li><li><code>sussurro : urlo = gocciolamento : ?</code> (diluvio / acqua / rubinetto)</li></ol>`,
      answer: String.raw`1) chitarra; 2) oceano (o pioggia, ma oceano rispetta meglio la scala minima→grande); 3) diluvio.`,
      solution: String.raw`
<ol>
  <li><strong>Strumento accessorio $\to$ strumento musicale suonato:</strong> l'arco serve a suonare il violino come il plettro serve a suonare la <strong>chitarra</strong>.</li>
  <li><strong>Unità minima $\to$ grandezza vasta dello stesso tipo (parte–tutto scalare):</strong> l'istante è un'unità minima di tempo rispetto all'ora, come la goccia è un'unità minima liquida rispetto all'<strong>oceano</strong> (oppure alla raccolta di molte gocce; <em>umido</em> è un aggettivo e si scarta).</li>
  <li><strong>Intensità lieve $\to$ intensità massima (grado):</strong> sussurro e urlo sono entrambi suoni vocali a intensità crescente; così gocciolamento e <strong>diluvio</strong> sono entrambi precipitazioni/flussi d'acqua a intensità crescente.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Traduci in forma simbolica (specificando il significato di $p$ e $q$) ciascuna delle seguenti frasi:</p><ol><li>«Il concorso si svolgerà purché si raggiungano $20$ iscritti».</li><li>«Non supererai la prova a meno che tu non ripassi la teoria».</li></ol>`,
      answer: String.raw`1) $I \Rightarrow S$; 2) $\neg R \Rightarrow \neg S$ (equivalente a $S \Rightarrow R$).`,
      solution: String.raw`
<ol>
  <li>$I =$ «si raggiungono $20$ iscritti», $S =$ «il concorso si svolgerà». Poiché «purché» equivale a «se» (condizione sufficiente), si traduce: <strong>$I \Rightarrow S$</strong>.</li>
  <li>$S =$ «supererai la prova», $R =$ «ripassi la teoria». La frase ha la forma «$\neg S$, a meno che $R$», cioè «se <em>non</em> accade $R$, allora $\neg S$»: <strong>$\neg R \Rightarrow \neg S$</strong>, che per contronominale equivale esattamente a <strong>$S \Rightarrow R$</strong> («supererai la prova solo se ripassi la teoria»).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Riscrivi senza alcuna negazione inutile la seguente frase mantenendo il suo esatto valore di verità: <em>«Non è vero che il candidato non è né puntuale né preparato»</em>.</p>`,
      answer: String.raw`«Il candidato è puntuale oppure è preparato» (o entrambe le cose).`,
      solution: String.raw`
<p>Definiamo $P =$ «è puntuale» e $Q =$ «è preparato».</p>
<ol>
  <li>«né puntuale né preparato» si traduce $\neg P \land \neg Q$ (o $\neg(P \lor Q)$).</li>
  <li>«il candidato <em>non</em> è né puntuale né preparato» (in italiano una doppia negazione espletiva) significa comunque «né $P$ né $Q$» ($\neg(P \lor Q)$).</li>
  <li>Anteponendo la negazione esterna «Non è vero che…» otteniamo:
  $$\neg\big[\neg(P \lor Q)\big] \equiv P \lor Q.$$</li>
  <li>In italiano: <strong>«Il candidato è puntuale oppure è preparato»</strong> (in senso inclusivo: almeno una delle due qualità).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Nel seguente breve brano identifica la <strong>conclusione</strong> e le <strong>premesse</strong>: <em>«I treni della linea B subiscono ritardi ogni volta che nevica, poiché gli scambi vecchi si bloccano facilmente con il gelo. Dato che stanotte è prevista un'intensa nevicata, domani mattina conviene partire con anticipo»</em>.</p>`,
      answer: String.raw`Conclusione principale: «domani mattina conviene partire con anticipo». Premesse: regola sui ritardi con la neve, causa tecnica degli scambi e previsione di nevicata stanotte.`,
      solution: String.raw`
<p>Separiamo le proposizioni guidandoci con gli indicatori linguistici:</p>
<ul>
  <li><strong>Premessa esplicativa 1 (dopo «poiché»):</strong> «gli scambi vecchi si bloccano facilmente con il gelo».</li>
  <li><strong>Sotto-conclusione / Premessa 2:</strong> «i treni della linea B subiscono ritardi ogni volta che nevica».</li>
  <li><strong>Premessa 3 (dopo «dato che»):</strong> «stanotte è prevista un'intensa nevicata».</li>
  <li><strong>Conclusione principale:</strong> <em>«domani mattina conviene partire con anticipo»</em> (implicitamente presupponendo che il viaggiatore usi la linea B e voglia arrivare in orario).</li>
</ul>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Completa correttamente la seguente proporzione verbale:</p><p style="text-align:center;"><strong><code>termometro : temperatura = anemometro : ?</code></strong></p>`,
      options: [
        { label: "A", text: "pressione atmosferica" },
        { label: "B", text: "velocità del vento" },
        { label: "C", text: "umidità relativa" },
        { label: "D", text: "quantità di pioggia" },
        { label: "E", text: "altitudine" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Costruiamo la frase-ponte: «il <em>termometro</em> è lo strumento che misura la <em>temperatura</em>» (strumento di misura $\to$ grandezza fisica misurata).</p>
<p>Applicata ad <em>anemometro</em> (dal greco <em>ánemos</em> = vento): l'anemometro è lo strumento che misura la <strong>velocità del vento</strong> (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> la pressione atmosferica si misura con il <em>barometro</em>.</li>
    <li><strong>C:</strong> l'umidità relativa si misura con l'<em>igrometro</em>.</li>
    <li><strong>D:</strong> la quantità di pioggia si misura con il <em>pluviometro</em>.</li>
    <li><strong>E:</strong> l'altitudine si misura con l'<em>altimetro</em>.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Si assuma vera l'affermazione: <em>«Il concerto non verrà annullato, a meno che il direttore d'orchestra si ammali oppure manchi l'elettricità»</em>. Se il concerto <strong>è stato annullato</strong>, quale conclusione segue <strong>certamente</strong>?</p>`,
      options: [
        { label: "A", text: "Il direttore d'orchestra si è ammalato e manca l'elettricità." },
        { label: "B", text: "Il direttore d'orchestra si è ammalato oppure manca l'elettricità." },
        { label: "C", text: "Il direttore d'orchestra non si è ammalato." },
        { label: "D", text: "Non manca l'elettricità." },
        { label: "E", text: "Non si può dedurre nulla sulla causa dell'annullamento." }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Definiamo $A =$ «il concerto viene annullato», $M =$ «il direttore si ammala», $E =$ «manca l'elettricità».</p>
<p>La frase ha la forma «$\neg A$, a meno che $(M \lor E)$». Usando la regola «$p$ a meno che $q$» $\equiv (\neg q \Rightarrow p)$ otteniamo:</p>
$$\neg(M \lor E) \Rightarrow \neg A.$$
<p>La sua contronominale (sempre equivalente) è:</p>
$$A \Rightarrow (M \lor E).$$
<p>Sapendo che $A$ è vera («il concerto è stato annullato»), per <em>modus ponens</em> segue con certezza <strong>$M \lor E$</strong>: «il direttore si è ammalato <em>oppure</em> manca l'elettricità» (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> trasforma indebitamente la disgiunzione «oppure» in una congiunzione «e» (basta una sola delle due cause).</li>
    <li><strong>C e D:</strong> sono solo possibili ma non necessarie (non sappiamo quale delle due condizioni sia scattata).</li>
    <li><strong>E:</strong> sbagliata perché la contronominale consente esattamente di dedurre la disgiunzione $M \lor E$.</li>
  </ul>
</div>
`
    }
  ]
};
