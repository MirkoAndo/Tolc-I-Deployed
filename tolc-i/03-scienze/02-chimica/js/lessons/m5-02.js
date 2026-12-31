window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-02"] = {
  id: "m5-02",
  sections: {
    intro: String.raw`
<p>Gli <strong>idrocarburi</strong> sono i composti organici più semplici: sono costituiti esclusivamente da due elementi, <strong>carbonio ($\text{C}$) e idrogeno ($\text{H}$)</strong>. Rappresentano i costituenti fondamentali del gas naturale, del petrolio, della benzina e delle materie plastiche, e fungono da scheletro di base per tutte le molecole organiche più complesse.</p>
<p>Nel TOLC-I è ricorrente saper riconoscere a colpo d'occhio la classe di un idrocarburo dalla sola <strong>formula generale</strong> (alcani, cicloalcani, alcheni, alchini, benzene), conoscere le basi della <strong>nomenclatura IUPAC</strong> (prefissi da $1$ a $10$ atomi di carbonio, radicali alchilici) e distinguere le reazioni caratteristiche di sostituzione, addizione e combustione.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Classificare gli idrocarburi in <strong>saturi</strong> (alcani, cicloalcani), <strong>insaturi</strong> (alcheni, alchini) e <strong>aromatici</strong> (benzene e derivati) mediante le loro formule generali.</li>
  <li>Ricavare correttamente il <strong>nome IUPAC</strong> di idrocarburi semplici lineari e ramificati usando prefissi (<em>met-, et-, prop-, but-, pent-, es-...</em>), desinenze (<em>-ano, -ene, -ino</em>) e numerazione minima.</li>
  <li>Collegare la natura <strong>apolare</strong> degli idrocarburi alle loro proprietà fisiche (insolubilità in acqua, punti di ebollizione crescenti con la lunghezza della catena).</li>
  <li>Distinguere le reazioni tipiche: <strong>sostituzione radicalica</strong> (alcani), <strong>addizione elettrofila</strong> (alcheni e alchini), <strong>sostituzione elettrofila aromatica</strong> (benzene) e <strong>combustione</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m2-03">2.3 — Forze intermolecolari</a> servono forze di London e solubilità; da <a href="#lesson/m4-04">4.4</a>–<a href="#lesson/m4-05">4.5</a> la combustione degli idrocarburi; da <a href="#lesson/m5-01">5.1 — Struttura del carbonio</a> ibridazione ($sp^3, sp^2, sp$), legami $\sigma/\pi$ e isomeria.</p>
`,
    theory: String.raw`
<h3>1. Classificazione generale degli idrocarburi</h3>
<p>Gli idrocarburi si dividono innanzitutto in <strong>alifatici</strong> (catena aperta o chiusa senza anello aromatico) e <strong>aromatici</strong> (contenenti almeno un anello benzenico). Tra gli alifatici distinguiamo:</p>
<ul>
  <li><strong>Alcani (idrocarburi saturi aciclici):</strong> contengono <em>soltanto legami singoli</em> $\text{C–C}$ ($sp^3$, $109{,}5^\circ$). Formula generale: <strong>$\text{C}_n\text{H}_{2n+2}$</strong> ($n \ge 1$). Esempi: metano ($\text{CH}_4$), etano ($\text{C}_2\text{H}_6$), propano ($\text{C}_3\text{H}_8$), butano ($\text{C}_4\text{H}_{10}$).</li>
  <li><strong>Cicloalcani (saturi ciclici):</strong> solo legami singoli ma chiusi ad anello. Chiudere una catena in un anello fa perdere esattamente $2$ atomi di $\text{H}$! Formula generale: <strong>$\text{C}_n\text{H}_{2n}$</strong> ($n \ge 3$). Esempi: ciclopropano ($\text{C}_3\text{H}_6$), cicloesano ($\text{C}_6\text{H}_{12}$).</li>
  <li><strong>Alcheni (insaturi con un doppio legame $\text{C=C}$):</strong> contengono almeno due carboni $sp^2$ ($120^\circ$). Formula generale (con un solo doppio legame): <strong>$\text{C}_n\text{H}_{2n}$</strong> ($n \ge 2$). <em>Nota: sono isomeri di formula dei cicloalcani!</em> Esempio più semplice: etene o etilene ($\text{C}_2\text{H}_4$).</li>
  <li><strong>Alchini (insaturi con un triplo legame $\text{C}\equiv\text{C}$):</strong> contengono due carboni $sp$ ($180^\circ$). Formula generale (con un solo triplo legame): <strong>$\text{C}_n\text{H}_{2n-2}$</strong> ($n \ge 2$). Esempio più semplice: etino o acetilene ($\text{C}_2\text{H}_2$).</li>
  <li><strong>Idrocarburi aromatici (areni):</strong> il capostipite è il <strong>benzene ($\text{C}_6\text{H}_6$)</strong>, un anello esagonale perfettamente <em>planare</em> di $6$ atomi di carbonio ibridati $sp^2$ con $6$ elettroni $\pi$ <strong>delocalizzati</strong> sull'intero anello (rappresentato spesso con un cerchio inscritto nell'esagono). Tutti i $6$ legami $\text{C–C}$ hanno lunghezza identica intermedia tra singolo e doppio ($139\text{ pm}$), conferendo al benzene una stabilità eccezionale (<em>energia di risonanza</em>).</li>
</ul>

<h3>2. Radici IUPAC e regole base di nomenclatura</h3>
<p>Il nome di ogni idrocarburo combina una <strong>radice</strong> che indica il numero di atomi di carbonio della catena principale più lunga e una <strong>desinenza</strong> che segnala il tipo di legame (<strong>-ano</strong> alcani, <strong>-ene</strong> alcheni, <strong>-ino</strong> alchini):</p>
<ul>
  <li>$1$: <strong>met-</strong> · $2$: <strong>et-</strong> · $3$: <strong>prop-</strong> · $4$: <strong>but-</strong> · $5$: <strong>pent-</strong></li>
  <li>$6$: <strong>es-</strong> · $7$: <strong>ept-</strong> · $8$: <strong>ott-</strong> · $9$: <strong>non-</strong> · $10$: <strong>dec-</strong></li>
</ul>
<p>Rimuovendo un $\text{H}$ da un alcano si ottiene un <strong>gruppo (radicale) alchilico</strong>, sostituendo <em>-ano</em> con <strong>-ile</strong>: metile ($\text{–CH}_3$), etile ($\text{–CH}_2\text{CH}_3$), propile ($\text{–C}_3\text{H}_7$). Per nominare un idrocarburo ramificato segui 4 passi: (1) individua la <strong>catena continua più lunga</strong> (contenente l'eventuale doppio/triplo legame); (2) numerala partendo dall'estremità che dà il <strong>numero più basso possibile</strong> prima al doppio/triplo legame, poi ai sostituenti; (3) elenca i sostituenti in <strong>ordine alfabetico</strong> con la loro posizione (prefissi <em>di-, tri-, tetra-</em> se ripetuti, non contati nell'ordine alfabetico); (4) unisci il tutto con trattini tra numeri e lettere, virgole tra numeri.</p>

<h3>3. Proprietà fisiche e serie omologa</h3>
<p>Poiché $\Delta\chi(\text{C–H}) = 0{,}3$ e $\Delta\chi(\text{C–C}) = 0$, tutti gli idrocarburi sono molecole <strong>essenzialmente apolari</strong>. Pertanto:</p>
<ul>
  <li>Sono <strong>insolubili in acqua</strong> (e meno densi dell'acqua, $\sim 0{,}6\text{–}0{,}8\text{ g/cm}^3$: galleggiano!) ma solubili in solventi apolari.</li>
  <li>Interagiscono solo tramite <strong>forze di London</strong>: i punti di fusione e di ebollizione <strong>crescono regolarmente con il numero di carboni $n$</strong> (<em>serie omologa</em>: ogni termine differisce dal precedente di un gruppo $\text{–CH}_2\text{–}$). Per gli alcani lineari: $\text{C}_1\text{–C}_4$ sono <strong>gas</strong>, $\text{C}_5\text{–C}_{17}$ sono <strong>liquidi</strong>, da $\text{C}_{18}$ in poi sono <strong>solidi</strong> cerosi (paraffine).</li>
  <li>A parità di carboni, un isomero <strong>ramificato</strong> bolle a temperatura più <em>bassa</em> di uno lineare (minore superficie di contatto).</li>
</ul>

<h3>4. Reattività caratteristica: sostituzione vs addizione</h3>
<ul>
  <li><strong>Alcani (molto stabili, detti anche «paraffine»):</strong> possiedono solo forti legami $\sigma$. Danno essenzialmente <strong>combustione</strong> e <strong>sostituzione radicalica</strong> (es. alogenazione in presenza di luce UV: $\text{CH}_4 + \text{Cl}_2 \xrightarrow{UV} \text{CH}_3\text{Cl} + \text{HCl}$).</li>
  <li><strong>Alcheni e alchini (molto più reattivi!):</strong> il legame $\pi$ è più debole e si rompe facilmente dando <strong>reazioni di addizione</strong> (due atomi si aggiungono ai carboni del legame multiplo, saturandolo): idrogenazione ($\text{+H}_2 \to$ alcano), alogenazione ($\text{+Br}_2$: decolora istantaneamente l'acqua di bromo, saggio di riconoscimento!), idratazione ($\text{+H}_2\text{O} \to$ alcol).</li>
  <li><strong>Benzene (aromatico):</strong> pur essendo insaturo, grazie alla grande stabilità dell'anello aromatico delocalizzato <strong>non dà facilmente addizione</strong> (romperebbe l'aromaticità!), ma preferisce reazioni di <strong>sostituzione elettrofila aromatica</strong> (mantenendo intatto l'anello $\text{C}_6$, es. nitrazione, alogenazione con catalizzatore).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Idrocarburi saturi e insaturi</div>
  <p>Un idrocarburo è <strong>saturo</strong> se contiene esclusivamente legami singoli $\text{C–C}$ (alcani e cicloalcani: ha il massimo numero di $\text{H}$ compatibile con la sua struttura). È <strong>insaturo</strong> se contiene almeno un legame multiplo $\text{C=C}$ o $\text{C}\equiv\text{C}$ (alcheni, alchini) oppure un anello aromatico.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Serie omologa</div>
  <p>Famiglia di composti organici con la stessa formula generale e proprietà chimiche analoghe, in cui ogni membro differisce dal successivo per una stessa unità strutturale <strong>$\text{–CH}_2\text{–}$</strong> ($\Delta M = 14\text{ g/mol}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Aromaticità del benzene</div>
  <p>Stabilità straordinaria di un anello planare ciclico coniugato (nel benzene: $6$ elettroni $\pi$ delocalizzati su $6$ atomi di $\text{C}$ $sp^2$). Spiega perché tutti i legami $\text{C–C}$ siano identici ($139\text{ pm}$) e perché il benzene reagisca per <em>sostituzione</em> anziché per addizione.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Grado di insaturazione (numero di anelli + legami $\pi$)</div>
  <p>Per un qualsiasi idrocarburo $\text{C}_x\text{H}_y$, il numero totale di <strong>insaturazioni</strong> (doppi legami o anelli; un triplo legame vale $2$) è:</p>
  $$I = \frac{2x + 2 - y}{2}.$$
  <ul>
    <li>$I = 0$: alcano aciclico ($\text{C}_n\text{H}_{2n+2}$).</li>
    <li>$I = 1$: alchene (1 doppio legame) <em>oppure</em> cicloalcano (1 anello).</li>
    <li>$I = 2$: alchino (1 triplo), oppure diene (2 doppi), oppure cicloalchene.</li>
    <li>$I = 4$: tipico di un anello benzenico ($1$ anello $+ 3$ doppi legami formali = $4$!).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Classe</th>
        <th>Formula generale</th>
        <th>Desinenza</th>
        <th>Ibridazione $\text{C}$</th>
        <th>Reazione tipica</th>
        <th>Capostipite</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Alcani</strong></td>
        <td>$\text{C}_n\text{H}_{2n+2}$</td>
        <td>-ano</td>
        <td>$sp^3$</td>
        <td>Sostituzione / combustione</td>
        <td>Metano ($\text{CH}_4$)</td>
      </tr>
      <tr>
        <td><strong>Cicloalcani</strong></td>
        <td>$\text{C}_n\text{H}_{2n}$</td>
        <td>ciclo-...-ano</td>
        <td>$sp^3$</td>
        <td>Sostituzione / combustione</td>
        <td>Ciclopropano ($\text{C}_3\text{H}_6$)</td>
      </tr>
      <tr>
        <td><strong>Alcheni</strong></td>
        <td>$\text{C}_n\text{H}_{2n}$</td>
        <td>-ene</td>
        <td>$sp^2$ (al $\text{C=C}$)</td>
        <td><strong>Addizione</strong> (es. $+\text{H}_2, +\text{Br}_2$)</td>
        <td>Etene ($\text{C}_2\text{H}_4$)</td>
      </tr>
      <tr>
        <td><strong>Alchini</strong></td>
        <td>$\text{C}_n\text{H}_{2n-2}$</td>
        <td>-ino</td>
        <td>$sp$ (al $\text{C}\equiv\text{C}$)</td>
        <td><strong>Addizione</strong> (fino a $2$ mol)</td>
        <td>Etino ($\text{C}_2\text{H}_2$)</td>
      </tr>
      <tr>
        <td><strong>Aromatici</strong></td>
        <td>$\text{C}_6\text{H}_6$ (benzene)</td>
        <td>-benzene</td>
        <td>$sp^2$ delocal.</td>
        <td><strong>Sostituzione elettrofila</strong></td>
        <td>Benzene ($\text{C}_6\text{H}_6$)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché la formula generale degli alcani è $\text{C}_n\text{H}_{2n+2}$ e ogni insaturazione toglie esattamente $2\ \text{H}$?</div>
  <p>Considera una catena lineare di $n$ atomi di carbonio uniti da $n - 1$ legami singoli $\text{C–C}$. In totale i $n$ carboni richiedono $4n$ legami (tetravalenza). I legami $\text{C–C}$ occupano complessivamente $2(n - 1)$ valenze (un legame impegna un'estremità di ciascuno dei due carboni vicini). Le valenze residue che devono essere saturate con atomi di idrogeno sono dunque:</p>
  $$N_{\text{H}} = 4n - 2(n - 1) = \mathbf{2n + 2}.$$
  <p>Ogni volta che aggiungiamo un <strong>legame $\pi$</strong> oppure chiudiamo la catena in un <strong>anello</strong>, creiamo un nuovo legame $\text{C–C}$ che impegna $2$ valenze, riducendo esattamente di <strong>$2$</strong> il numero di atomi di idrogeno: $\text{C}_n\text{H}_{2n}$ (alchene o cicloalcano) e $\text{C}_n\text{H}_{2n-2}$ (alchino o diene). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché il benzene è molto più stabile di un ipotetico «cicloesatriene» con 3 doppi legami fissi?</div>
  <p>L'idrogenazione di un doppio legame isolato nel cicloesene ($\text{C}_6\text{H}_{10} + \text{H}_2 \to \text{C}_6\text{H}_{12}$) libera circa $120\text{ kJ/mol}$. Un ipotetico anello con $3$ doppi legami indipendenti dovrebbe liberare $3 \times 120 = \mathbf{360\text{ kJ/mol}}$. Sperimentalmente l'idrogenazione completa del benzene libera invece solo $\mathbf{208\text{ kJ/mol}}$! Il benzene è dunque più stabile di ben <strong>$152\text{ kJ/mol}$</strong> (<em>energia di risonanza</em>) grazie alla delocalizzazione continua dei $6$ elettroni $\pi$ lungo tutto l'anello.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Classificazione rapida dalla sola formula molecolare</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Stabilisci a quale classe (alcano, alchene/cicloalcano, alchino/diene o aromatico) appartengono i seguenti idrocarburi: (a) $\text{C}_7\text{H}_{16}$; (b) $\text{C}_4\text{H}_6$; (c) $\text{C}_5\text{H}_{10}$; (d) $\text{C}_6\text{H}_6$; (e) $\text{C}_8\text{H}_{18}$.</p>
    <ol class="step-list">
      <li><strong>(a) $\text{C}_7\text{H}_{16}$:</strong> $2(7) + 2 = 16 \implies$ <strong>alcano</strong> (eptano).</li>
      <li><strong>(b) $\text{C}_4\text{H}_6$:</strong> $2(4) - 2 = 6 \implies$ $I = 2 \implies$ <strong>alchino</strong> (butino) o diene/cicloalchene.</li>
      <li><strong>(c) $\text{C}_5\text{H}_{10}$:</strong> $2(5) = 10 \implies$ $I = 1 \implies$ <strong>alchene</strong> (pentene) o <strong>cicloalcano</strong> (ciclopentano).</li>
      <li><strong>(d) $\text{C}_6\text{H}_6$:</strong> $I = (14-6)/2 = 4 \implies$ <strong>benzene</strong> (idrocarburo aromatico).</li>
      <li><strong>(e) $\text{C}_8\text{H}_{18}$:</strong> $2(8) + 2 = 18 \implies$ <strong>alcano</strong> (ottano, componente chiave della benzina).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Nomenclatura IUPAC di un alcano e di un alchene ramificato</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Assegna il nome IUPAC corretto a: (a) $\text{CH}_3\text{–CH(CH}_3)\text{–CH}_2\text{–CH(CH}_3)\text{–CH}_3$; (b) $\text{CH}_3\text{–CH}_2\text{–CH(CH}_3)\text{–CH=CH}_2$.</p>
    <ol class="step-list">
      <li><strong>(a) Alcano:</strong> la catena continua più lunga ha $5$ atomi di carbonio (<em>pentano</em>). Numerando da destra o da sinistra i due gruppi metili cadono sempre in posizione $2$ e $4$ $\implies$ <strong>2,4-dimetilpentano</strong>.</li>
      <li><strong>(b) Alchene:</strong> la catena più lunga contenente il doppio legame ha $5\ \text{C}$ (<em>pentene</em>). Il <strong>doppio legame ha priorità nella numerazione</strong> rispetto al metile! Numeriamo da destra: il doppio legame inizia in posizione $1$ e il gruppo metile cade in posizione $3$ $\implies$ <strong>3-metil-1-pentene</strong> (o 3-metilpent-1-ene).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Riconoscere sperimentalmente un alchene da un alcano</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un campione gassoso di idrocarburo a $4$ carboni viene fatto gorgogliare al buio in una soluzione rosso-arancione di bromo ($\text{Br}_2$) in acqua. Se la soluzione si decolora immediatamente, il gas è butano ($\text{C}_4\text{H}_{10}$) o butene ($\text{C}_4\text{H}_8$)? Scrivi la reazione che avviene.</p>
    <ol class="step-list">
      <li>Al buio un alcano saturo come il butano è praticamente <strong>inerte</strong> verso $\text{Br}_2$ (la sostituzione radicalica richiede luce UV o calore!).</li>
      <li>Un alchene insaturo come il <strong>butene</strong> possiede un doppio legame $\text{C=C}$ ricco di elettroni $\pi$: esso dà una rapidissima <strong>reazione di addizione</strong> con $\text{Br}_2$, formando un dibromoalcano incolore e decolorando la soluzione:
      $$\text{CH}_2\text{=CH–CH}_2\text{–CH}_3 + \text{Br}_2 \longrightarrow \text{CH}_2\text{Br–CHBr–CH}_2\text{–CH}_3.$$</li>
      <li>Pertanto il gas è sicuramente il <strong>butene ($\text{C}_4\text{H}_8$)</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 185" width="720" height="185" role="img" aria-label="Strutture scheletriche di alcano, alchene, alchino, cicloesano e anello aromatico del benzene">
    <!-- Panel 1: Pentane -->
    <g transform="translate(18, 20)">
      <rect x="0" y="0" width="128" height="145" rx="7" fill="#1c2128" stroke="#58a6ff" stroke-width="1.5"></rect>
      <text x="64" y="23" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">Pentano</text>
      <polyline points="20,84 42,64 64,84 86,64 108,84" fill="none" stroke="#e6edf3" stroke-width="2.4" stroke-linejoin="round"></polyline>
      <text x="64" y="116" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">C₅H₁₂</text>
      <text x="64" y="133" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Alcano (saturo)</text>
    </g>

    <!-- Panel 2: 2-Pentene -->
    <g transform="translate(157, 20)">
      <rect x="0" y="0" width="128" height="145" rx="7" fill="#1c2128" stroke="#3fb950" stroke-width="1.5"></rect>
      <text x="64" y="23" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">2-Pentene</text>
      <polyline points="20,84 42,64 64,84 86,64 108,84" fill="none" stroke="#e6edf3" stroke-width="2.4" stroke-linejoin="round"></polyline>
      <line x1="45" y1="60" x2="67" y2="80" stroke="#3fb950" stroke-width="2.4"></line>
      <text x="64" y="116" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">C₅H₁₀</text>
      <text x="64" y="133" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Alchene (1 C=C)</text>
    </g>

    <!-- Panel 3: 1-Butyne -->
    <g transform="translate(296, 20)">
      <rect x="0" y="0" width="128" height="145" rx="7" fill="#1c2128" stroke="#e3b341" stroke-width="1.5"></rect>
      <text x="64" y="23" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">1-Butino</text>
      <line x1="18" y1="74" x2="54" y2="74" stroke="#e3b341" stroke-width="2.2"></line>
      <line x1="18" y1="80" x2="54" y2="80" stroke="#e6edf3" stroke-width="2.2"></line>
      <line x1="18" y1="86" x2="54" y2="86" stroke="#e3b341" stroke-width="2.2"></line>
      <polyline points="54,80 86,80 108,62" fill="none" stroke="#e6edf3" stroke-width="2.4" stroke-linejoin="round"></polyline>
      <text x="64" y="116" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">C₄H₆</text>
      <text x="64" y="133" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Alchino (lineare)</text>
    </g>

    <!-- Panel 4: Cyclohexane -->
    <g transform="translate(435, 20)">
      <rect x="0" y="0" width="128" height="145" rx="7" fill="#1c2128" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="64" y="23" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">Cicloesano</text>
      <polygon points="64,44 92,60 92,90 64,106 36,90 36,60" fill="none" stroke="#e6edf3" stroke-width="2.4"></polygon>
      <text x="64" y="122" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">C₆H₁₂</text>
      <text x="64" y="136" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Cicloalcano</text>
    </g>

    <!-- Panel 5: Benzene -->
    <g transform="translate(574, 20)">
      <rect x="0" y="0" width="128" height="145" rx="7" fill="#1c2128" stroke="#d2a8ff" stroke-width="1.5"></rect>
      <text x="64" y="23" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="middle">Benzene</text>
      <polygon points="64,44 92,60 92,90 64,106 36,90 36,60" fill="none" stroke="#e6edf3" stroke-width="2.4"></polygon>
      <circle cx="64" cy="75" r="18" fill="rgba(210,168,255,0.14)" stroke="#d2a8ff" stroke-width="2"></circle>
      <text x="64" y="122" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">C₆H₆</text>
      <text x="64" y="136" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Aromatico (6 e⁻ π)</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Le cinque famiglie fondamentali degli idrocarburi rappresentate con notazione scheletrica. Nota l'angolo piatto ($180^\circ$) nella porzione $\text{–C}\equiv\text{C–C}$ dell'1-butino e l'anello delocalizzato del benzene.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Confronto tra reazione di sostituzione (alcani e benzene) e reazione di addizione (alcheni e alchini)">
    <rect x="20" y="16" width="328" height="123" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="184" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">SOSTITUZIONE (Alcani e Benzene)</text>
    <text x="184" y="69" font-family="ui-monospace, monospace" font-size="13" fill="#e6edf3" text-anchor="middle">R–H  +  X–X  →  R–X  +  H–X</text>
    <line x1="65" y1="84" x2="303" y2="84" stroke="#30363d" stroke-width="1"></line>
    <text x="184" y="105" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Un atomo H viene scambiato con un altro atomo</text>
    <text x="184" y="122" font-family="system-ui, sans-serif" font-size="10.5" fill="#58a6ff" text-anchor="middle">2 reagenti → 2 prodotti · mantiene l'anello/σ</text>

    <rect x="372" y="16" width="328" height="123" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="536" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">ADDIZIONE (Alcheni e Alchini)</text>
    <text x="536" y="69" font-family="ui-monospace, monospace" font-size="13" fill="#e6edf3" text-anchor="middle">C=C  +  X–Y  →  X–C–C–Y</text>
    <line x1="417" y1="84" x2="655" y2="84" stroke="#30363d" stroke-width="1"></line>
    <text x="536" y="105" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Si rompe il legame π e i due gruppi si uniscono</text>
    <text x="536" y="122" font-family="system-ui, sans-serif" font-size="10.5" fill="#3fb950" text-anchor="middle">2 reagenti → 1 SOLO prodotto (saturo)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Differenza operativa immediata tra sostituzione ($2 \to 2$, tipica di alcani e benzene) e addizione ($2 \to 1$, tipica di alcheni e alchini).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere la formula generale di cicloalcani e alcheni</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{C}_6\text{H}_{12}$ deve essere per forza un alchene (esene)».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> sia gli alcheni monoinsaturi sia i <strong>cicloalcani</strong> condividono esattamente la stessa formula generale $\text{C}_n\text{H}_{2n}$ ($I = 1$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda sempre entrambe le possibilità quando vedi $\text{C}_n\text{H}_{2n}$: es. $\text{C}_6\text{H}_{12}$ può essere sia <em>esene</em> sia <em>cicloesano</em>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che il benzene dia facilmente reazioni di addizione come un alchene</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il benzene ha tre doppi legami, quindi decolora subito l'acqua di bromo per addizione».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'anello benzenico è stabilizzato da risonanza ($\sim 152\text{ kJ/mol}$): un'addizione distruggerebbe l'aromaticità!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> al contrario di alcheni e alchini, il benzene subisce preferibilmente <strong>sostituzione elettrofila aromatica</strong> (conservando l'anello).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Sbagliare la scelta della catena principale o la numerazione negli alcani/alcheni</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> numerare la catena scritta in orizzontale ignorando che un gruppo terminale forma una catena più lunga, o dare la priorità numerica a un metile invece che al doppio legame.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la catena principale è la sequenza continua <em>più lunga</em> (anche se piegata nella formula!), e negli alcheni/alchini il legame multiplo vince sempre sui sostituenti alchilici.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> traccia sempre prima il percorso continuo più lungo con il legame multiplo e scegli il verso che assegna il numero più basso al doppio/triplo legame.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il cicloesano ($\text{C}_6\text{H}_{12}$) con il benzene ($\text{C}_6\text{H}_6$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> disegnare un esagono con un cerchio dentro e scrivere formula $\text{C}_6\text{H}_{12}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nel cicloesano ogni vertice è $\text{CH}_2$ ($12\ \text{H}$, saturo, conformazione tridimensionale a «sedia»); nel benzene ogni vertice è $\text{CH}$ ($6\ \text{H}$, anello rigido planare).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> esagono vuoto = <strong>cicloesano ($\text{C}_6\text{H}_{12}$)</strong>; esagono con cerchio (o 3 doppi alternati) = <strong>benzene ($\text{C}_6\text{H}_6$)</strong>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Formule generali:</strong> alcani $\text{C}_n\text{H}_{2n+2}$; cicloalcani e alcheni $\text{C}_n\text{H}_{2n}$; alchini $\text{C}_n\text{H}_{2n-2}$; benzene $\text{C}_6\text{H}_6$ (aromatico, $6\ e^-\ \pi$ delocalizzati).</li>
    <li><strong>Radici IUPAC:</strong> met-(1), et-(2), prop-(3), but-(4), pent-(5), es-(6), ept-(7), ott-(8), non-(9), dec-(10). Desinenze: <em>-ano, -ene, -ino</em>.</li>
    <li><strong>Proprietà fisiche:</strong> apolari, insolubili e meno densi dell'acqua; $T_{eb}$ aumenta con $n$ (forze di London) e diminuisce con le ramificazioni.</li>
    <li><strong>Reattività:</strong> alcani $\to$ combustione e <em>sostituzione</em>; alcheni/alchini $\to$ <em>addizione</em> (decolorano $\text{Br}_2$); benzene $\to$ <em>sostituzione elettrofila aromatica</em>.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Scrivi nome IUPAC e formula molecolare dei primi quattro alcani lineari e del più semplice alchene e alchino.</p>`,
      answer: String.raw`Metano ($\text{CH}_4$), etano ($\text{C}_2\text{H}_6$), propano ($\text{C}_3\text{H}_8$), butano ($\text{C}_4\text{H}_{10}$); etene ($\text{C}_2\text{H}_4$); etino ($\text{C}_2\text{H}_2$).`,
      solution: String.raw`
<ul>
  <li>Alcani ($n=1\text{–}4$): <strong>metano</strong> ($\text{CH}_4$), <strong>etano</strong> ($\text{C}_2\text{H}_6$), <strong>propano</strong> ($\text{C}_3\text{H}_8$), <strong>butano</strong> ($\text{C}_4\text{H}_{10}$).</li>
  <li>Alchene più semplice ($n=2$, non esiste un alchene con $1\ \text{C}$!): <strong>etene</strong> o etilene ($\text{CH}_2\text{=CH}_2$, $\text{C}_2\text{H}_4$).</li>
  <li>Alchino più semplice ($n=2$): <strong>etino</strong> o acetilene ($\text{HC}\equiv\text{CH}$, $\text{C}_2\text{H}_2$).</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina il grado di insaturazione $I$ e indica una possibile classe strutturale per: (a) $\text{C}_6\text{H}_{14}$; (b) $\text{C}_6\text{H}_{12}$; (c) $\text{C}_6\text{H}_{10}$; (d) $\text{C}_6\text{H}_6$.</p>`,
      answer: String.raw`(a) $I=0$ (alcano); (b) $I=1$ (alchene o cicloalcano); (c) $I=2$ (alchino o diene); (d) $I=4$ (benzene).`,
      solution: String.raw`
<p>Applichiamo $I = \dfrac{2x + 2 - y}{2}$ con $x = 6$ ($2x+2 = 14$):</p>
<ul>
  <li>(a) $(14 - 14)/2 = \mathbf{0}$ (esano, saturo).</li>
  <li>(b) $(14 - 12)/2 = \mathbf{1}$ (esene o cicloesano).</li>
  <li>(c) $(14 - 10)/2 = \mathbf{2}$ (esino, esadiene o cicloesene).</li>
  <li>(d) $(14 - 6)/2 = \mathbf{4}$ (benzene: $1$ anello $+ 3$ doppi formali).</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Assegna il nome IUPAC corretto ai seguenti idrocarburi:</p><ol><li>$\text{CH}_3\text{–CH(CH}_3)\text{–CH}_2\text{–CH}_2\text{–CH}_3$</li><li>$\text{CH}_3\text{–CH=CH–CH(CH}_3)\text{–CH}_3$</li><li>$\text{CH}_3\text{–C}\equiv\text{C–CH}_2\text{–CH}_3$</li></ol>`,
      answer: String.raw`1) 2-metilpentano; 2) 4-metil-2-pentene; 3) 2-pentino.`,
      solution: String.raw`
<ol>
  <li><strong>2-metilpentano:</strong> catena più lunga $5\ \text{C}$, numerata da sinistra per dare al metile la posizione $2$ (anziché $4$).</li>
  <li><strong>4-metil-2-pentene:</strong> catena $5\ \text{C}$, numerata da sinistra perché il doppio legame ($\text{C}_2$) ha priorità sul metile ($\text{C}_4$).</li>
  <li><strong>2-pentino:</strong> catena $5\ \text{C}$, triplo legame tra $\text{C}_2$ e $\text{C}_3$ numerando da sinistra.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Spiega quale prodotto si ottiene dall'<strong>idrogenazione catalitica completa</strong> ($+\text{H}_2$, catalizzatore $\text{Pt/Pd}$) di $1\text{ mol}$ di <strong>1-butino</strong> ($\text{C}_4\text{H}_6$) e quante moli di $\text{H}_2$ vengono consumate. Quante moli di $\text{H}_2$ servirebbero invece per 1-butene?</p>`,
      answer: String.raw`Si ottiene butano ($\text{C}_4\text{H}_{10}$) consumando $2\text{ mol}$ di $\text{H}_2$ (per 1-butene basta $1\text{ mol}$ di $\text{H}_2$).`,
      solution: String.raw`
<ol>
  <li>L'1-butino ha $1$ triplo legame ($2$ legami $\pi$): ciascun legame $\pi$ addiziona $1\text{ mol}$ di $\text{H}_2$:
  $$\text{HC}\equiv\text{C–CH}_2\text{–CH}_3 + \mathbf{2\,\text{H}_2} \xrightarrow{\text{Pt}} \text{CH}_3\text{–CH}_2\text{–CH}_2\text{–CH}_3 \ (\text{butano}).$$</li>
  <li>L'1-butene possiede un solo legame $\pi$ (doppio legame), quindi richiede soltanto <strong>$1\text{ mol}$ di $\text{H}_2$</strong> per trasformarsi anch'esso in butano.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti formule grezze <strong>NON</strong> può corrispondere a un idrocarburo ciclico saturo (cicloalcano) né a un alchene con un solo doppio legame?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{C}_3\text{H}_6$` },
        { label: "B", text: String.raw`$\text{C}_4\text{H}_8$` },
        { label: "C", text: String.raw`$\text{C}_5\text{H}_{10}$` },
        { label: "D", text: String.raw`$\text{C}_6\text{H}_{10}$` },
        { label: "E", text: String.raw`$\text{C}_7\text{H}_{14}$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Tanto i cicloalcani quanto gli alcheni monoinsaturi soddisfano la formula generale <strong>$\text{C}_n\text{H}_{2n}$</strong>. L'opzione <strong>D ($\text{C}_6\text{H}_{10}$)</strong> rispetta invece la formula $\text{C}_n\text{H}_{2n-2}$ ($I = 2$: alchino, diene o cicloalchene).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\text{C}_3\text{H}_6$):</strong> propene o ciclopropano ($2\cdot 3 = 6$).</li>
    <li><strong>B ($\text{C}_4\text{H}_8$):</strong> butene o ciclobutano ($2\cdot 4 = 8$).</li>
    <li><strong>C ($\text{C}_5\text{H}_{10}$):</strong> pentene o ciclopentano ($2\cdot 5 = 10$).</li>
    <li><strong>E ($\text{C}_7\text{H}_{14}$):</strong> eptene o cicloeptano ($2\cdot 7 = 14$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti affermazioni sul <strong>benzene ($\text{C}_6\text{H}_6$)</strong> è <strong>CORRETTA</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Contiene tre legami $\text{C–C}$ più lunghi e tre legami $\text{C=C}$ più corti che si alternano rigidamente` },
        { label: "B", text: String.raw`È una molecola polare molto solubile in acqua` },
        { label: "C", text: String.raw`Possiede $6$ atomi di carbonio ibridati $sp^3$ in geometria a sedia non planare` },
        { label: "D", text: String.raw`Tutti i sei legami carbonio-carbonio hanno la stessa lunghezza intermedia e reagisce tipicamente per sostituzione elettrofila` },
        { label: "E", text: String.raw`Appartiene alla classe degli alchini ciclici` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Nel benzene i $6$ atomi di carbonio sono ibridati <strong>$sp^2$</strong> in un anello perfettamente <strong>planare</strong>, con $6$ elettroni $\pi$ <strong>delocalizzati</strong> su tutto l'anello: per questo tutti i legami $\text{C–C}$ hanno identica lunghezza intermedia ($\approx 139\text{ pm}$) e la molecola privilegia la <strong>sostituzione elettrofila aromatica</strong> per non perdere la propria energia di risonanza.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> confonde il benzene reale con una singola formula limite di Kekulé.</li>
    <li><strong>B:</strong> il benzene è completamente <em>apolare</em> e insolubile in acqua.</li>
    <li><strong>C:</strong> descrive la conformazione del <em>cicloesano</em> ($\text{C}_6\text{H}_{12}$), non del benzene!</li>
    <li><strong>E:</strong> falso; è un idrocarburo <em>aromatico</em> (non contiene tripli legami).</li>
  </ul>
</div>
`
    }
  ]
};
