window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-03"] = {
  id: "m2-03",
  sections: {
    intro: String.raw`
<p>I quesiti sulle <strong>informazioni implicite</strong> («Dal brano si può dedurre che…», «Quale affermazione è implicitamente presupposta dall'autore?», «Cosa si ricava dal testo pur non essendo detto esplicitamente?») rappresentano spesso lo spartiacque tra un punteggio medio e un punteggio eccellente nella Comprensione verbale del TOLC-I.</p>
<p>Un testo reale non enuncia ogni singolo passaggio logico: dà per scontate presupposizioni linguistiche, lascia collegare due frasi di paragrafi diversi e suggerisce conseguenze inevitabili. La vera difficoltà non sta nel «lavorare di fantasia», ma nel fare esattamente l'opposto: <strong>ricavare ciò che discende necessariamente dal testo senza aggiungere nemmeno un millimetro di speculazione esterna</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere con rigore tra <strong>presupposizione linguistica</strong>, <strong>implicatura contestuale</strong> e <strong>inferenza deduttiva</strong>.</li>
  <li>Separare un'<strong>inferenza necessariamente valida</strong> da una semplice <strong>congettura plausibile</strong> (che nel TOLC-I è un distrattore!).</li>
  <li><strong>Collegare indizi</strong> collocati in frasi o paragrafi diversi tramite passaggi logici elementari (catena $P_1 \land P_2 \implies Q$).</li>
  <li>Applicare il <strong>principio del passo minimo inferenziale</strong> per evitare sovra-interpretazioni e trappole legate alle conoscenze esterne.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiama <a href="#lesson/m1-03">1.3 Informazioni esplicite</a> (quantificatori e principio di chiusura del testo), <a href="#lesson/m2-01">2.1 Lessico in contesto</a> (verbi e sfumature di significato che attivano presupposizioni) e <a href="#lesson/m2-02">2.2 Fatti e opinioni</a> (distinzione tra ciò che presuppone l'autore e ciò che riporta da terzi).</p>
`,
    theory: String.raw`
<h3>1. I tre livelli del «non detto»: presupposizione, implicatura e inferenza</h3>
<p>In pragmatica e nell'analisi del testo le informazioni non esplicite appartengono a tre categorie diverse, tutte rilevanti nel TOLC-I:</p>
<ul>
  <li><strong>Presupposizione linguistica:</strong> è un'informazione data per scontata e resa obbligatoria da una parola specifica (detta <em>attivatore presupposizionale</em>). Ad esempio, dire «Il laboratorio ha <em>ripreso</em> a sintetizzare il composto» presuppone necessariamente due fatti: (1) lo sintetizzava già in passato, e (2) c'è stata un'interruzione intermedia.</li>
  <li><strong>Implicatura contestuale:</strong> è il senso ulteriore ricavato dall'interazione tra ciò che è scritto e il contesto discorsivo (es. se il bando dice «Per la prima volta da dieci anni la domanda supera l'offerta», si ricava che nei nove anni precedenti la domanda non aveva superato l'offerta).</li>
  <li><strong>Inferenza deduttiva (da più premesse):</strong> nasce combinando almeno due informazioni esplicite del testo (spesso in paragrafi separati) per trarre una conclusione nuova ma logicamente vincolata.</li>
</ul>

<h3>2. Inferenza necessariamente valida vs congettura plausibile</h3>
<p>Questo è il nodo più insidioso della prova. Nel quotidiano chiamiamo «inferenza» qualunque ipotesi ragionevole. Nel TOLC-I, invece, si distinguono nettamente:</p>
<div class="passage-box">
  <span class="passage-label">Confronto su una breve premessa</span>
  <p><strong>Testo:</strong> «Negli ultimi cinque anni il numero di studenti iscritti ai corsi serali è raddoppiato, ma il numero complessivo di aule disponibili nell'ateneo è rimasto invariato.»</p>
  <p><span class="hl-ok">Inferenza valida (necessaria):</span> «Il rapporto medio tra studenti dei corsi serali e aule complessive dell'ateneo è raddoppiato rispetto a cinque anni fa.» (Segue aritmeticamente: $2S / A = 2 \cdot (S/A)$.)</p>
  <p><span class="hl-no">Congettura plausibile (errata al TOLC-I):</span> «Le lezioni serali sono diventate sovraffollate e di qualità inferiore.» (Potrebbero esserci molte aule libere la sera, oppure parte delle lezioni potrebbe essere online!)</p>
</div>

<h3>3. Collegamento di indizi in paragrafi diversi</h3>
<p>Quando un quesito inferenziale sembra «impossibile da trovare in una sola riga», quasi certamente la risposta richiede di unire un'informazione del <em>paragrafo $i$</em> con una del <em>paragrafo $j$</em>. Esempio classico di ponte tra due frasi lontane:</p>
<ul>
  <li><em>P1:</em> «Tutti i materiali della serie Gamma perdono elasticità sotto i $-20^\circ\text{C}$.»</li>
  <li><em>P3:</em> «La sonda è destinata a operare sulla superficie lunare notturna, dove si registrano $-130^\circ\text{C}$.»</li>
  <li><em>Inferenza inevitabile:</em> «Un componente costruito con un materiale della serie Gamma perderebbe elasticità durante la notte lunare.»</li>
</ul>

<h3>4. Il principio del passo minimo inferenziale</h3>
<p>Una buona inferenza d'esame compie <strong>un solo passo logico inevitabile</strong> a partire dalle premesse scritte. Più una conclusione aggiunge aggettivi nuovi, intenzioni psicologiche non dichiarate, previsioni future o spiegazioni causali assenti («perché…», «sicuramente…», «con l'obiettivo di…»), più ci stiamo allontanando dal testo ed entrando nel territorio delle congetture personali o delle conoscenze esterne.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Informazione implicita (inferenza testuale)</div>
  <p>Un'<strong>informazione implicita</strong> è una proposizione $Q$ non formulata letteralmente nel testo, ma ricavabile con certezza (o con vincolo logico stringente) a partire dalle premesse esplicite del brano e dalle regole semantiche della lingua italiana.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Presupposizione linguistica</div>
  <p>La <strong>presupposizione</strong> è un'informazione di sfondo che resta vera sia quando la frase principale è affermata sia quando viene negata (es. «Marco ha <em>smesso</em> di fumare» e «Marco <em>non</em> ha smesso di fumare» presuppongono entrambe che in precedenza Marco fumasse).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Implicatura contestuale</div>
  <p>L'<strong>implicatura</strong> è un contenuto suggerito indirettamente dall'uso di specifiche espressioni linguistiche nel contesto (come «persino», «solo ora», «perfino», «già», «ancora», «almeno»), che può tuttavia essere esplicitamente cancellato da una precisazione successiva.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Congettura (extrapolazione illecita)</div>
  <p>Una <strong>congettura</strong> è un'ipotesi verosimile nel mondo reale ma <em>non garantita</em> dal testo: esistono scenari pienamente coerenti con tutte le frasi del brano in cui la congettura risulta falsa.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Test di negazione (per presupposizioni)</div>
  <p>Per verificare se $P$ è una presupposizione dell'enunciato $E$, nega l'enunciato principale ottenendo $\neg E$. Se anche $\neg E$ obbliga a considerare vera $P$, allora $P$ è una vera presupposizione linguistica attivata dalla frase.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Criterio semantico di validità inferenziale</div>
  <p>Sia $\Gamma = \{P_1, P_2, \dots, P_n\}$ l'insieme di tutte le proposizioni esplicite del brano. Un'affermazione $Q$ è un'<strong>inferenza necessariamente valida</strong> ($\Gamma \models Q$) se e solo se:</p>
  $$\text{Non esiste alcun mondo coerente con } \Gamma \text{ in cui } Q \text{ sia falsa.}$$
  <p>Se invece riesci a immaginare anche <em>un solo scenario alternativo</em> che rispetta ogni singola parola del testo ma rende falsa $Q$, allora $Q$ non è una deduzione necessaria bensì una semplice congettura.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Attivatori presupposizionali ad alta frequenza</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Attivatore nel testo</th>
          <th>Esempio</th>
          <th>Informazione presupposta (implicita)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Verbi di cambio di stato</strong></td>
          <td>«smettere di», «iniziare a», «riprendere», «ritornare»</td>
          <td>Stato precedente opposto o interruzione intermedia.</td>
        </tr>
        <tr>
          <td><strong>Avverbi iterativi</strong></td>
          <td>«ancora», «nuovamente», «di nuovo», «ulteriore»</td>
          <td>Esistenza di un evento o stato analogo già avvenuto prima.</td>
        </tr>
        <tr>
          <td><strong>Avverbi focalizzanti</strong></td>
          <td>«perfino», «persino», «soltanto», «nemmeno»</td>
          <td>Collocazione del caso su un estremo inatteso o esclusione degli altri casi.</td>
        </tr>
        <tr>
          <td><strong>Verbi fattivi</strong></td>
          <td>«sapere», «riconoscere», «ignorare», «rammaricarsi»</td>
          <td>La proposizione subordinata è data per vera dall'autore.</td>
        </tr>
        <tr>
          <td><strong>Comparativi e superlativi</strong></td>
          <td>«per la prima volta», «più stabile di», «meno caro»</td>
          <td>Confronto con un riferimento temporale o un termine già caratterizzato.</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione teorica 1 — Test di costanza sotto negazione per le presupposizioni</div>
  <p>Sia $E =$ «L'ateneo ha <em>nuovamente</em> rinviato il bando». La negazione diretta della frase è $\neg E =$ «L'ateneo <em>non</em> ha nuovamente rinviato il bando». Osserviamo che sia $E$ sia $\neg E$ condividono la stessa assunzione di sfondo $P =$ «L'ateneo aveva già rinviato il bando in passato». È proprio questa invarianza ($E \models P$ e $\neg E \models P$) a distinguere formalmente una presupposizione $P$ da una normale conseguenza logica (se $E$ implica $C$, la negazione $\neg E$ di norma non implica $C$). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione teorica 2 — Perché l'assenza di smentita non autorizza un'inferenza</div>
  <p>Un errore classico nei quesiti inferenziali consiste nel ragionare così: «Il brano non dice che sia falso, quindi si può dedurre che sia vero». Formalmente, questo equivale a confondere $\Gamma \not\models \neg Q$ (compatibilità) con $\Gamma \models Q$ (conseguenza necessaria). Se un testo dice soltanto «Elena abita a Milano», sono entrambe <em>compatibili</em> con il testo sia $Q_1 =$ «Elena usa la metropolitana» sia $\neg Q_1 =$ «Elena non usa la metropolitana». Nessuna delle due è deducibile! Nel TOLC-I va scelta solo l'affermazione $Q$ resa inevitabile da $\Gamma$ (e dunque tale che $\Gamma \cup \{\neg Q\}$ sia contraddittorio). $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Individuare presupposizioni linguistiche da attivatori</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>Dopo tre anni di sospensione dovuta alla carenza di fondi regionali, il museo civico ha finalmente ripreso i lavori di restauro degli affreschi seicenteschi, riuscendo per la prima volta a coinvolgere un team internazionale di diagnostica.</p>
    </div>
    <p><strong>Richiesta:</strong> elenca tre informazioni implicite (presupposizioni) ricavabili con certezza dalla frase.</p>
    <ol class="step-list">
      <li><strong>Attivatore «ripreso i lavori di restauro»:</strong> prima della sospensione triennale i lavori di restauro degli affreschi erano già iniziati (almeno in una fase precedente).</li>
      <li><strong>Attivatore «sospensione dovuta alla carenza di fondi»:</strong> il museo dispone oggi (almeno parzialmente) di risorse sufficienti o di condizioni nuove che hanno permesso di sbloccare l'intervento (inferenza pragmatica dal contesto «finalmente ripreso»).</li>
      <li><strong>Attivatore «per la prima volta»:</strong> in nessuna fase precedente del restauro era stato coinvolto un team internazionale di diagnostica.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Inferenza valida collegando due paragrafi distanti</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>P1. Tutti i dispositivi certificati secondo la nuova direttiva europea devono garantire la sostituibilità della batteria senza l'impiego di utensili speciali.</p>
      <p>P2. La maggior parte delle aziende produttrici ha richiesto una proroga di dodici mesi per adeguare le proprie linee di assemblaggio.</p>
      <p>P3. Il modello Solaris X3, appena lanciato sul mercato, è dotato di una batteria saldata direttamente alla scheda madre, rimovibile solo in centri tecnici autorizzati tramite apparecchiature termiche.</p>
    </div>
    <p><strong>Richiesta:</strong> qual è l'inferenza necessariamente valida combinando P1 e P3, e quale sarebbe invece una congettura non deducibile?</p>
    <ol class="step-list">
      <li><strong>Premessa da P1:</strong> certificazione europea $\implies$ batteria sostituibile senza utensili speciali.</li>
      <li><strong>Premessa da P3:</strong> il modello Solaris X3 richiede apparecchiature termiche presso centri autorizzati ($\neg$ sostituibile senza utensili speciali).</li>
      <li><strong>Inferenza necessaria (modus tollens):</strong> <em>il modello Solaris X3 non è certificato secondo la nuova direttiva europea</em>.</li>
      <li><strong>Congettura non deducibile:</strong> «La vendita del Solaris X3 verrà vietata tra dodici mesi» oppure «Il produttore del Solaris X3 ha chiesto la proroga di dodici mesi». (P2 parla de «la maggior parte», non di tutte le aziende!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Separare deduzione necessaria e congettura plausibile (stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <div class="passage-box">
      <span class="passage-label">Brano</span>
      <p>Quando gli archivi meteorologici di una regione mostrano una crescita della temperatura media accompagnata da precipitazioni concentrate in pochi eventi violenti, i bacini di raccolta pensati per piogge distribuite lungo tutto l'anno perdono parte della loro efficacia. Anche una quantità totale annua di pioggia invariata può così coesistere con periodi di siccità agricola più frequenti.</p>
    </div>
    <p><strong>Quesito:</strong> Quale inferenza discende con rigore dal brano, e perché sarebbe sbagliato dedurre che «in quella regione piove meno di un tempo»?</p>
    <ol class="step-list">
      <li><strong>Analisi delle due frasi:</strong> il brano mette in guardia contro un falso automatismo: siccità agricola più frequente $\not\!\!\implies$ minor pioggia totale annua. Ciò che conta è anche la <em>distribuzione temporale</em> delle precipitazioni e la capacità dei bacini.</li>
      <li><strong>Inferenza necessaria valida:</strong> <em>la sola misura del volume annuo totale di pioggia non è sufficiente, di per sé, a prevedere l'assenza o la frequenza di siccità agricola</em>.</li>
      <li><strong>Perché «piove meno» è errato:</strong> la seconda frase esplicita chiaramente che «una quantità totale annua di pioggia invariata» può comunque accompagnarsi a siccità più frequenti.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 220" width="740" height="220" role="img" aria-label="Confine tra informazione esplicita, inferenza necessaria, congettura plausibile ed elemento estraneo">
    <!-- Concentric / layered zones -->
    <rect x="20" y="24" width="700" height="172" rx="10" fill="rgba(247,129,102,0.06)" stroke="#f78166" stroke-width="1.5" stroke-dasharray="6,4"></rect>
    <text x="696" y="46" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="end">ESTRAPOLAZIONE / ESTERNO (Errato)</text>

    <rect x="44" y="54" width="510" height="122" rx="9" fill="rgba(227,179,65,0.08)" stroke="#e3b341" stroke-width="1.6" stroke-dasharray="5,3"></rect>
    <text x="536" y="75" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="end">CONGETTURA PLAUSIBILE (Distrattore TOLC-I)</text>

    <rect x="68" y="84" width="335" height="72" rx="8" fill="rgba(57,197,207,0.14)" stroke="#39c5cf" stroke-width="2"></rect>
    <text x="386" y="103" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#39c5cf" text-anchor="end">INFERENZA NECESSARIA (Passo minimo)</text>

    <rect x="88" y="108" width="166" height="36" rx="6" fill="rgba(63,185,80,0.22)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="171" y="131" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">TESTO ESPLICITO</text>

    <!-- Labels inside non-overlapping right edges -->
    <text x="328" y="130" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">Γ ⊨ Q (0 scenari contro)</text>
    <text x="479" y="130" font-family="system-ui, sans-serif" font-size="10" fill="#e3b341" text-anchor="middle">Verosimile,</text>
    <text x="479" y="144" font-family="system-ui, sans-serif" font-size="10" fill="#e3b341" text-anchor="middle">ma non obbligata</text>
    <text x="637" y="118" font-family="system-ui, sans-serif" font-size="10" fill="#f78166" text-anchor="middle">Opinioni esterne</text>
    <text x="637" y="132" font-family="system-ui, sans-serif" font-size="10" fill="#f78166" text-anchor="middle">o non supportate</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le quattro fasce di distanza dal testo: i quesiti inferenziali premiano esclusivamente la zona azzurra (<em>inferenza necessaria a passo minimo</em>), non la zona ambra delle congetture verosimili.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 195" width="740" height="195" role="img" aria-label="Schema del test di contro-scenario per verificare una presunta inferenza">
    <!-- Left premise box -->
    <rect x="26" y="34" width="190" height="110" rx="8" fill="rgba(88,166,255,0.14)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="121" y="60" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#58a6ff" text-anchor="middle">1 · PREMESSE Γ</text>
    <text x="121" y="84" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Unisci P(i) + P(j)</text>
    <text x="121" y="106" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">e attiva eventuali</text>
    <text x="121" y="122" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">presupposizioni certe</text>

    <path d="M216 89 L250 89" stroke="#9aa4b2" stroke-width="2"></path>
    <polygon points="250,84 258,89 250,94" fill="#9aa4b2"></polygon>

    <!-- Middle test box -->
    <rect x="258" y="34" width="210" height="110" rx="8" fill="rgba(227,179,65,0.13)" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="363" y="60" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">2 · TEST DI NEGAZIONE</text>
    <text x="363" y="84" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Prova a supporre NON-Q</text>
    <text x="363" y="106" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Resta compatibile con ogni</text>
    <text x="363" y="122" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">parola del brano?</text>

    <!-- Two outcomes -->
    <path d="M468 68 L516 54" stroke="#3fb950" stroke-width="2"></path>
    <polygon points="512,50 522,52 515,60" fill="#3fb950"></polygon>
    <rect x="524" y="24" width="192" height="58" rx="7" fill="rgba(63,185,80,0.18)" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="620" y="47" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">NO (Contraddizione!)</text>
    <text x="620" y="65" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3" text-anchor="middle">Q è deduzione NECESSARIA ✓</text>

    <path d="M468 110 L516 124" stroke="#f78166" stroke-width="2"></path>
    <polygon points="515,118 522,126 512,128" fill="#f78166"></polygon>
    <rect x="524" y="96" width="192" height="58" rx="7" fill="rgba(247,129,102,0.15)" stroke="#f78166" stroke-width="1.8"></rect>
    <text x="620" y="119" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">SÌ (Scenario possibile)</text>
    <text x="620" y="137" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3" text-anchor="middle">Q è solo congettura ✕</text>

    <text x="370" y="178" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Più il testo è prudente, più l'inferenza corretta evita termini assoluti come «sempre», «certamente», «tutti».</text>
  </svg>
  <div class="visual-caption">Figura 2 — Il test di contro-scenario: per confermare che $Q$ è davvero implicita, prova a negarla e verifica se il testo va in contraddizione.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Scegliere un'ipotesi «molto sensata» ma non obbligata dal testo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere «L'azienda ha ridotto i costi pubblicitari e nello stesso trimestre ha perso il 5% delle vendite» e dedurre «il calo delle vendite è stato causato dal taglio alla pubblicità».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la concomitanza temporale è compatibile anche con cause esterne (nuovo concorrente, recessione, stagione sfavorevole). Il testo non dichiara alcun legame causale.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> applica il test di contro-scenario: prova a immaginare una causa alternativa che salvi entrambe le frasi scritte nel brano.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Saltare il passo intermedio sfruttando conoscenze esterne</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> di fronte a un brano sulla rivoluzione industriale in Inghilterra che nomina carbone e macchine a vapore, dedurre che «i sindacati ottennero la giornata di otto ore», perché è un fatto storico noto.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> anche nelle inferenze vige il principio di chiusura del testo; la deduzione deve poggiare su indizi presenti nel brano, non su nozioni memorizzate altrove.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> chiediti sempre: «Quali <em>due parole o frasi esatte</em> del brano mi costringono a credere questo?».</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Ignorare gli attivatori presupposizionali brevi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> sorvolare su parole minuscole come «<em>solo ora</em>», «<em>persino</em>», «<em>ancora</em>», «<em>di nuovo</em>» o «<em>tornare a</em>».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> proprio questi piccoli avverbi o verbi codificano informazioni temporali o di confronto decisive per rispondere ai quesiti sull'implicito.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> durante la lettura attiva evidenzia subito avverbi di tempo/contrasto e verbi di cambio di stato (<em>smettere, riprendere, iniziare, mantenere</em>).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Fare il salto inverso su un'implicazione («se $A$ allora $B$» → «se $B$ allora $A$»)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere «Quando la rete è sovraccarica, la velocità di trasmissione cala» e dedurre «la velocità è calata, quindi la rete è certamente sovraccarica».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è la fallacia dell'affermazione del conseguente. Il calo di velocità potrebbe dipendere da un guasto al modem, da interferenze o dalla distanza.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> da $A \Rightarrow B$ puoi dedurre soltanto la contronominale $\neg B \Rightarrow \neg A$ («la velocità non è calata, quindi la rete non è sovraccarica»).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Tre forme di implicito:</strong> presupposizioni (invarianti sotto negazione, attivate da <em>riprendere, ancora, per la prima volta, sapere</em>), implicature contestuali e inferenze deduttive (da più frasi).</li>
    <li><strong>Validità vs plausibilità:</strong> un'inferenza valida ($\Gamma \models Q$) non ammette contro-scenari coerenti col testo; una congettura plausibile sì, e nel TOLC-I va scartata.</li>
    <li><strong>Passo minimo:</strong> collega gli indizi del testo (anche tra paragrafi diversi) senza aggiungere intenzioni, cause o giudizi non supportati.</li>
    <li><strong>Test di negazione:</strong> prova ad assumere $\neg Q$; se coesiste senza contraddizioni con tutte le frasi del brano, $Q$ non è deducibile.</li>
    <li><strong>Attenzione alla direzione logica:</strong> da $A \Rightarrow B$ segue $\neg B \Rightarrow \neg A$, mai l'inversa $B \Rightarrow A$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Individua la <strong>presupposizione linguistica</strong> implicita in ciascuna delle seguenti frasi e indica quale parola la attiva:</p><ol><li>«Anche quest'anno la facoltà ha mantenuto il numero programmato per il corso di Bioingegneria.»</li><li>«L'ufficio tecnico ha smesso di utilizzare quel software di simulazione a partire da ottobre.»</li><li>«Perfino i modelli più semplici riescono a riprodurre l'andamento stagionale osservato.»</li></ol>`,
      answer: String.raw`1) Anche l'anno scorso (o in anni precedenti) era previsto il numero programmato (attivatore: «Anche quest'anno» / «mantenuto»); 2) Prima di ottobre l'ufficio tecnico utilizzava quel software (attivatore: «ha smesso di»); 3) Si riteneva meno scontato che i modelli semplici vi riuscissero (e altri più complessi vi riescono) (attivatore: «Perfino»).`,
      solution: String.raw`
<ol>
  <li>Gli attivatori <strong>«Anche quest'anno»</strong> e <strong>«ha mantenuto»</strong> presuppongono che il numero programmato fosse già in vigore negli anni precedenti (almeno l'anno scorso).</li>
  <li>Il verbo di cambio di stato <strong>«ha smesso di»</strong> presuppone che prima di ottobre l'ufficio utilizzasse effettivamente quel software (vero anche se negassimo: «non ha smesso di usarlo»).</li>
  <li>L'avverbio focalizzante <strong>«Perfino»</strong> colloca i modelli semplici su un estremo inatteso, presupponendo che fosse meno ovvio attendersi quel risultato da essi rispetto a modelli più complessi.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Per accedere alla fase finale della selezione è necessario ottenere almeno 70 punti nella prova scritta e completare il colloquio orale. Giulio ha completato il colloquio orale ma non è stato ammesso alla fase finale.</p></div><p>Quale informazione implicita si deduce con certezza su Giulio?</p>`,
      answer: String.raw`Giulio ha ottenuto meno di 70 punti nella prova scritta (oppure non ha sostenuto la prova scritta).`,
      solution: String.raw`
<p>Formalizziamo la regola: $\text{Ammesso} \implies (\text{Punti} \ge 70 \land \text{Orale})$. Per contronominale, $\neg\text{Ammesso} \dots$ attenzione! Non basta non essere ammessi per concludere il fallimento dei requisiti se la condizione è solo <em>necessaria</em>, ma leggiamo la logica d'uso tipica della regola selettiva («Per accedere è necessario…», cioè se non avesse fallito uno dei requisiti non si spiegherebbe l'esclusione <em>solo</em> nell'interpretazione bicondizionale). Qui conviene essere rigorosissimi: se la norma elenca <em>tutte</em> le condizioni sufficienti per passare, allora sapendo che Giulio ha completato l'orale, si deduce che non ha raggiunto i 70 punti; se invece esistono altri criteri non menzionati, la mancata ammissione potrebbe dipendere anche da quelli.</p>
<p><strong>Nota didattica preziosa:</strong> questo esercizio chiarisce proprio perché in sede TOLC-I devi distinguere tra «è <em>necessario</em> $A$» ($\text{Ammesso} \Rightarrow A$) e «è <em>necessario e sufficiente</em> $A$» ($\text{Ammesso} \iff A$): senza la sufficienza, $\neg\text{Ammesso}$ <em>da sola</em> non permette di escludere che Giulio abbia comunque preso $\ge 70$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>P1. Tutti i mammiferi marini che effettuano immersioni profonde possiedono riserve elevate di mioglobina nei muscoli per immagazzinare ossigeno.</p><p>P2. Lo zifio è un mammifero marino capace di superare i duemila metri di profondità in apnea.</p><p>P3. La specie marina <em>X</em> analizzata dal team biologico presenta livelli trascurabili di mioglobina muscolare.</p></div><p>Formula due inferenze necessariamente valide che connettono P1 con P2 e P1 con P3.</p>`,
      answer: String.raw`Da P1+P2: lo zifio possiede riserve elevate di mioglobina nei muscoli. Da P1+P3: la specie X non è un mammifero marino che effettua immersioni profonde (o non è un mammifero marino, o non effettua immersioni profonde).`,
      solution: String.raw`
<ul>
  <li><strong>Combinando P1 + P2 (<em>modus ponens</em>):</strong> poiché lo zifio è un mammifero marino capace di immersioni profonde (oltre 2000 m), deve necessariamente soddisfare la conseguenza di P1: <strong>lo zifio possiede riserve elevate di mioglobina nei muscoli</strong>.</li>
  <li><strong>Combinando P1 + P3 (<em>modus tollens</em>):</strong> la specie $X$ non possiede riserve elevate di mioglobina; dunque, per contronominale, <strong>la specie $X$ non rientra tra i mammiferi marini che effettuano immersioni profonde</strong> (potrebbe essere un pesce oppure un mammifero marino che non compie immersioni profonde).</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Nei primi sei mesi dall'apertura della nuova stazione metropolitana periferica, il numero di abbonamenti annuali venduti nel quartiere è salito del 22%. Nello stesso periodo il comune non ha modificato il prezzo degli abbonamenti né ha attivato nuove linee di autobus nella zona.</p></div><p>Valuta se ciascuna delle seguenti affermazioni è un'<strong>inferenza valida</strong> o una <strong>congettura non deducibile</strong>: (a) La crescita del numero di abbonamenti non è dovuta a uno sconto sul loro prezzo; (b) Tutti gli abitanti del quartiere usano ora la metropolitana per andare al lavoro; (c) In quei sei mesi non c'è stato un aumento del prezzo dell'abbonamento che abbia accompagnato la crescita del 22%.</p>`,
      answer: String.raw`(a) Inferenza valida (se lo sconto implica modifica del prezzo, qui assente); (b) Congettura/esagerazione non deducibile; (c) Esplicita/immediatamente deducibile («non ha modificato il prezzo»).`,
      solution: String.raw`
<ul>
  <li><strong>(a) Inferenza valida:</strong> se il comune «non ha modificato il prezzo degli abbonamenti», non può aver applicato una riduzione di prezzo (sconto), quindi la crescita del 22% non può essere spiegata da una modifica tariffaria. (Nota: resta prudente non attribuirla <em>al 100%</em> alla sola stazione senza escludere altri fattori esterni come il costo della benzina.)</li>
  <li><strong>(b) Congettura non deducibile:</strong> un aumento del 22% degli abbonamenti non implica affatto che «tutti gli abitanti» utilizzino la metropolitana (né che la usino «per andare al lavoro»).</li>
  <li><strong>(c) Valida (diretta riformulazione):</strong> discende immediatamente dal fatto che il prezzo non sia stato modificato nei sei mesi considerati.</li>
</ul>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>La maggior parte delle specie di coralli costruttori di barriera sopravvive grazie a una simbiosi con alghe microscopiche che vivono nei loro tessuti e forniscono loro gran parte del nutrimento tramite fotosintesi. Proprio perché dipendono dalla luce solare per questo processo, tali coralli prosperano di norma soltanto in acque basse e limpide. Un aumento prolungato della temperatura marina può tuttavia indurre il corallo a espellere le alghe simbiotiche, fenomeno noto come sbiancamento, che lo priva progressivamente della principale fonte energetica.</p></div><p>Dal brano si può <strong>correttamente dedurre</strong> che:</p>`,
      options: [
        { label: "A", text: "Tutte le specie di coralli esistenti si nutrono esclusivamente grazie alla fotosintesi." },
        { label: "B", text: "Le alghe simbiotiche sopravvivono anche negli abissi privi di luce grazie ai tessuti del corallo." },
        { label: "C", text: "Una forte torbidità persistente delle acque può ostacolare la sopravvivenza dei coralli descritti nel brano." },
        { label: "D", text: "Lo sbiancamento provoca in ogni caso la morte immediata dell'intera barriera corallina nel giro di poche ore." },
        { label: "E", text: "L'aumento della temperatura marina favorisce la riproduzione delle alghe microscopiche simbiotiche." }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Uniamo due passaggi espliciti del brano: (1) le alghe simbiotiche forniscono al corallo gran parte del nutrimento tramite <strong>fotosintesi</strong>; (2) proprio perché dipendono dalla <strong>luce solare</strong>, i coralli prosperano di norma in acque basse e <strong>limpide</strong>. Ne segue logicamente (un solo passo minimo!) che acque persistentemente torbide, riducendo la luce solare disponibile per la fotosintesi, possono ostacolare la sopravvivenza di tali coralli. La risposta corretta è <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> doppio slittamento di quantificatore («La maggior parte» → «Tutte» e «gran parte» → «esclusivamente»).</li>
    <li><strong>B:</strong> contraddice il testo, che afferma che la fotosintesi dipende dalla luce solare e perciò i coralli prosperano in acque basse e limpide.</li>
    <li><strong>D:</strong> esagerazione non supportata; il brano dice che lo sbiancamento priva «progressivamente» il corallo della principale fonte energetica, non che lo uccida immediatamente in poche ore.</li>
    <li><strong>E:</strong> opposto del fenomeno descritto (il riscaldamento induce l'espulsione delle alghe).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<div class="passage-box"><span class="passage-label">Brano</span><p>Per valutare la reale affidabilità di un algoritmo di diagnosi medica, non basta misurarne la percentuale di risposte esatte sullo stesso archivio di immagini su cui è stato addestrato. Un modello può infatti ottenere risultati eccellenti memorizzando caratteristiche accidentali di quel singolo archivio — come il tipo di illuminazione o l'etichetta dello strumento ospedaliero — e crollare drasticamente quando viene applicato ai pazienti di un altro ospedale mai visto in fase di addestramento.</p></div><p>Quale affermazione è <strong>implicitamente presupposta o deducibile</strong> dal brano?</p>`,
      options: [
        { label: "A", text: "Un algoritmo con un'altissima accuratezza sui dati di addestramento potrebbe comunque risultare inaffidabile nella pratica clinica esterna." },
        { label: "B", text: "Tutti gli algoritmi medici attualmente in uso negli ospedali commettono errori sistematici di illuminazione." },
        { label: "C", text: "La diagnosi umana è sempre più precisa di qualsiasi algoritmo basato su immagini." },
        { label: "D", text: "Aumentare la luminosità delle radiografie elimina automaticamente il rischio di errori diagnostici." },
        { label: "E", text: "L'addestramento di un algoritmo medico richiede necessariamente immagini provenienti da almeno cento ospedali." }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Il testo dichiara esplicitamente che «non basta» misurare l'accuratezza sull'archivio di addestramento perché un modello può ottenere «risultati eccellenti» memorizzando dettagli accidentali e poi «crollare drasticamente» sui dati di un altro ospedale. Da ciò discende in un unico passo logico che un'alta accuratezza sul set di addestramento <strong>non garantisce</strong> (può coesistere con) l'inaffidabilità su pazienti esterni. L'opzione <strong>A</strong> rispetta fedelmente anche la modalità prudente («potrebbe comunque»). La risposta corretta è <strong>A</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> generalizzazione universale («Tutti») e confusione tra rischio potenziale («può») ed evento universale effettivo.</li>
    <li><strong>C:</strong> confronto esterno del tutto assente dal testo (la «diagnosi umana» non è mai nominata).</li>
    <li><strong>D:</strong> assurda e non supportata; l'illuminazione è citata come caratteristica accidentale memorizzabile, non come rimedio agli errori.</li>
    <li><strong>E:</strong> numero arbitrario («almeno cento ospedali») totalmente inventato rispetto al brano.</li>
  </ul>
</div>
`
    }
  ]
};
