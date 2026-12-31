window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-01"] = {
  id: "m5-01",
  sections: {
    intro: String.raw`
<p>Benvenuto nel <strong>Modulo 5 — Chimica organica elementare</strong>, l'ultimo modulo del percorso. La chimica organica è la chimica dei <strong>composti del carbonio</strong> (con poche eccezioni inorganiche storiche come $\text{CO}, \text{CO}_2, \text{H}_2\text{CO}_3$, carbonati e cianuri).</p>
<p>Questa prima lezione risponde a una domanda affascinante: perché un solo elemento — il carbonio — riesce a formare milioni di molecole diverse, dai carburanti ai farmaci fino al DNA? Padroneggiare la <strong>tetravalenza</strong>, i tre stati di <strong>ibridazione ($sp^3, sp^2, sp$)</strong>, la distinzione tra <strong>legami $\sigma$ e $\pi$</strong>, la lettura delle <strong>formule scheletriche</strong> e il concetto di <strong>isomeria</strong> ti renderà immediati sia gli idrocarburi (5.2) sia i gruppi funzionali (5.3).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Spiegare la versatilità chimica del carbonio tramite <strong>tetravalenza</strong>, <strong>concatenazione</strong> e forza del legame $\text{C–C}$.</li>
  <li>Determinare istantaneamente <strong>ibridazione ($sp^3, sp^2, sp$)</strong>, geometria spaziale, angolo di legame e numero di <strong>legami $\sigma$ e $\pi$</strong> attorno a qualsiasi atomo di carbonio.</li>
  <li>Convertire fluidamente una molecola tra <strong>formula grezza</strong>, <strong>formula di struttura espansa</strong>, <strong>formula condensata</strong> e <strong>formula scheletrica (a segmenti)</strong>.</li>
  <li>Distinguere gli <strong>isomeri di struttura</strong> (catena, posizione, funzione) e riconoscere l'<strong>isomeria geometrica <em>cis/trans</em></strong> negli alcheni.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m1-03">1.3 — Configurazione elettronica</a> serve ricordare che $\text{C}$ ha configurazione $1s^2\,2s^2\,2p^2$ ($4$ elettroni di valenza); da <a href="#lesson/m2-02">2.2 — Struttura delle molecole</a> servono i legami covalenti singoli/doppi/tripli e la teoria VSEPR.</p>
`,
    theory: String.raw`
<h3>1. Perché il carbonio è unico: tetravalenza e concatenazione</h3>
<p>Il carbonio ($Z = 6$) occupa una posizione strategica al centro del $2^\circ$ periodo (gruppo 14): ha elettronegatività intermedia ($\chi = 2{,}5$), quindi non ama né cedere né acquistare $4$ elettroni per formare ioni, ma preferisce formare <strong>$4$ legami covalenti forti</strong> condividendo elettroni (<strong>tetravalenza</strong>). Inoltre, il suo piccolo raggio atomico gli permette di legarsi stabilmente con altri atomi di carbonio formando <strong>catene lineari, ramificate e anelli chiusi</strong> di lunghezza praticamente illimitata (<strong>concatenazione</strong>), con legami singoli, doppi o tripli.</p>

<h3>2. L'ibridazione del carbonio: $sp^3$, $sp^2$ e $sp$</h3>
<p>Nello stato fondamentale il carbonio ha configurazione $2s^2\,2p^2$: ha solo $2$ elettroni spaiati, quindi sembrerebbe dover formare solo $2$ legami! Per spiegare i suoi $4$ legami equivalenti, si ricorre al modello dell'<strong>ibridazione degli orbitali</strong>: un elettrone viene promosso da $2s$ al $2p$ vuoto ($2s^1\,2p^3$) e gli orbitali atomici si «mescolano» formando nuovi orbitali ibridi di energia intermedia:</p>
<ul>
  <li><strong>Ibridazione $sp^3$ ($1\ s + 3\ p \to 4$ orbitali $sp^3$):</strong> caratterizza i carboni con <strong>$4$ legami singoli</strong> (es. metano $\text{CH}_4$, alcani). Geometria <strong>tetraedrica</strong>, angolo <strong>$109{,}5^\circ$</strong>.</li>
  <li><strong>Ibridazione $sp^2$ ($1\ s + 2\ p \to 3$ orbitali $sp^2 + 1$ orbitale $p$ non ibrido):</strong> caratterizza i carboni impegnati in <strong>$1$ doppio legame e $2$ legami singoli</strong> (es. etene $\text{C}_2\text{H}_4$, benzene, gruppo carbonile $\text{C=O}$). Geometria <strong>trigonale planare</strong>, angolo <strong>$120^\circ$</strong>.</li>
  <li><strong>Ibridazione $sp$ ($1\ s + 1\ p \to 2$ orbitali $sp + 2$ orbitali $p$ non ibridi):</strong> caratterizza i carboni con <strong>$1$ triplo legame + $1$ singolo</strong> (oppure $2$ doppi legami consecutivi, come in $\text{CO}_2$!). Geometria <strong>lineare</strong>, angolo <strong>$180^\circ$</strong>.</li>
</ul>

<h3>3. Legami sigma ($\sigma$) e legami pi greco ($\pi$)</h3>
<ul>
  <li><strong>Legame $\sigma$ (sigma):</strong> nasce dalla sovrapposizione <em>frontale</em> (lungo l'asse internucleare) tra due orbitali. È forte e permette la <strong>libera rotazione</strong> attorno al legame. <em>Ogni legame covalente singolo è un legame $\sigma$.</em></li>
  <li><strong>Legame $\pi$ (pi greco):</strong> nasce dalla sovrapposizione <em>laterale</em> di due orbitali $p$ paralleli non ibridi. È più debole del legame $\sigma$ (e più esposto agli attacchi chimici!) e <strong>blocca la rotazione</strong> attorno all'asse del legame.</li>
</ul>
<p>Regola di conteggio istantaneo: <strong>singolo = $1\sigma$</strong>; <strong>doppio = $1\sigma + 1\pi$</strong>; <strong>triplo = $1\sigma + 2\pi$</strong>.</p>

<h3>4. Leggere le formule organiche (soprattutto le scheletriche!)</h3>
<p>Le molecole organiche possono diventare grandi, perciò si usano quattro livelli di rappresentazione: <strong>formula grezza</strong> ($\text{C}_4\text{H}_{10}$), <strong>formula di struttura espansa</strong> (tutti i legami esplicitati), <strong>formula condensata</strong> ($\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_3$) e <strong>formula topologica o scheletrica</strong> (a zig-zag). Nella formula scheletrica ogni <em>estremità</em> e ogni <em>vertice</em> rappresenta un atomo di carbonio, e si sottintendono tanti atomi di idrogeno quanti servono per arrivare esattamente a <strong>$4$ legami per ogni carbonio</strong>. Gli eteroatomi ($\text{O, N, Cl}$) e gli $\text{H}$ legati a essi si scrivono sempre esplicitamente.</p>

<h3>5. Isomeria: stessa formula grezza, molecole diverse</h3>
<p>Due o più composti si dicono <strong>isomeri</strong> se possiedono la <strong>stessa formula molecolare (grezza)</strong> ma diversa formula di struttura o disposizione spaziale, e quindi <strong>proprietà fisiche e/o chimiche diverse</strong>:</p>
<ul>
  <li><strong>Isomeria di struttura (costituzionale) — cambia la connettività:</strong>
    <ul>
      <li><em>Di catena:</em> cambia lo scheletro carbonioso (es. <em>butano</em> lineare vs <em>isobutano/metilpropano</em> ramificato, entrambi $\text{C}_4\text{H}_{10}$).</li>
      <li><em>Di posizione:</em> stesso scheletro ma cambia la posizione di un doppio legame o di un gruppo funzionale (es. <em>1-propanolo</em> vs <em>2-propanolo</em>, entrambi $\text{C}_3\text{H}_8\text{O}$).</li>
      <li><em>Di funzione (gruppo funzionale):</em> cambia proprio la classe chimica! Esempio celebre: <em>etanolo</em> ($\text{CH}_3\text{CH}_2\text{OH}$, alcol) vs <em>dimetiletere</em> ($\text{CH}_3\text{OCH}_3$, etere), entrambi $\text{C}_2\text{H}_6\text{O}$.</li>
    </ul>
  </li>
  <li><strong>Stereoisomeria geometrica (<em>cis/trans</em>):</strong> stessa connettività, diversa disposizione rigida nello spazio. Negli alcheni nasce dalla <em>rotazione impedita</em> del legame $\pi$: per esistere, <strong>ciascuno dei due carboni del doppio legame deve legare due gruppi diversi</strong>! Se i gruppi identici sono dallo stesso lato si ha l'isomero <strong><em>cis</em></strong>; se da lati opposti si ha l'isomero <strong><em>trans</em></strong>.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Tetravalenza del carbonio</div>
  <p>Proprietà fondamentale dell'atomo di carbonio in ogni molecola organica stabile neutra: il carbonio forma esattamente <strong>$4$ legami covalenti</strong> complessivi (contando un doppio come $2$ e un triplo come $3$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Ibridazione orbitalica ($sp^3, sp^2, sp$)</div>
  <p>Combinazione lineare matematica di orbitali atomici di valenza ($2s$ e $2p$) sullo stesso atomo per generare nuovi orbitali ibridi isoenergetici orientati secondo le geometrie reali osservate sperimentalmente (tetraedrica, trigonale planare, lineare).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Isomeri</div>
  <p>Molecole chimiche distinte che condividono la <strong>stessa formula molecolare</strong> ma differiscono per la sequenza di legami (<em>isomeri di struttura</em>) oppure per l'orientazione tridimensionale degli atomi nello spazio (<em>stereoisomeri</em>, tra cui <em>cis/trans</em>).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Regola rapida per determinare ibridazione, angolo e legami $\sigma/\pi$ del carbonio</div>
  <p>Conta il numero di <strong>domini elettronici</strong> (atomi legati) al carbonio (senza coppie solitarie!):</p>
  <ul>
    <li><strong>$4$ atomi legati</strong> ($4$ legami singoli) $\implies$ <strong>$sp^3$</strong> · tetraedrico · $109{,}5^\circ$ · $4\sigma, 0\pi$.</li>
    <li><strong>$3$ atomi legati</strong> ($1$ doppio + $2$ singoli) $\implies$ <strong>$sp^2$</strong> · trigonale planare · $120^\circ$ · $3\sigma, 1\pi$.</li>
    <li><strong>$2$ atomi legati</strong> ($1$ triplo + $1$ singolo, oppure $2$ doppi) $\implies$ <strong>$sp$</strong> · lineare · $180^\circ$ · $2\sigma, 2\pi$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Ibridazione</th>
        <th>Tipi di legami su $\text{C}$</th>
        <th>Legami $\sigma$ e $\pi$</th>
        <th>Geometria</th>
        <th>Angolo tipico</th>
        <th>Esempio</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>$sp^3$</strong></td>
        <td>$4$ singoli</td>
        <td>$4\sigma,\ 0\pi$</td>
        <td>Tetraedrica</td>
        <td>$109{,}5^\circ$</td>
        <td>Metano ($\text{CH}_4$), alcani</td>
      </tr>
      <tr>
        <td><strong>$sp^2$</strong></td>
        <td>$1$ doppio + $2$ singoli</td>
        <td>$3\sigma,\ 1\pi$</td>
        <td>Trigonale planare</td>
        <td>$120^\circ$</td>
        <td>Etene ($\text{C}_2\text{H}_4$), benzene</td>
      </tr>
      <tr>
        <td><strong>$sp$</strong></td>
        <td>$1$ triplo + $1$ singolo (o $2$ doppi)</td>
        <td>$2\sigma,\ 2\pi$</td>
        <td>Lineare</td>
        <td>$180^\circ$</td>
        <td>Etino ($\text{C}_2\text{H}_2$), $\text{CO}_2$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché gli alcani ruotano liberamente mentre gli alcheni generano isomeri <em>cis/trans</em>?</div>
  <p>In un legame singolo $\text{C–C}$ (legame <strong>$\sigma$</strong>), la sovrapposizione frontale degli orbitali ha <strong>simmetria cilindrica</strong> attorno all'asse internucleare: ruotare un carbonio rispetto all'altro non diminuisce minimamente la sovrapposizione elettronica! Perciò i sostituenti ruotano liberamente a temperatura ambiente.</p>
  <p>In un doppio legame $\text{C=C}$, invece, esiste anche un legame <strong>$\pi$</strong> formato da due orbitali $p$ paralleli sovrapposti sopra e sotto il piano. Ruotare di $90^\circ$ un'estremità rispetto all'altra annullerebbe la sovrapposizione laterale, <strong>rompendo fisicamente il legame $\pi$</strong> ($\sim 260\text{ kJ/mol}$ di energia richiesta!). Questa barriera enorme «congela» le due disposizioni <em>cis</em> e <em>trans</em> in due sostanze stabili e isolabili.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché $\text{C}$ forma legami $\text{C–C}$ stabili mentre il silicio ($\text{Si}$, subito sotto) non costruisce catene lunghe?</div>
  <p>Pur avendo entrambi $4$ elettroni di valenza (gruppo 14), il raggio atomico del silicio è nettamente maggiore di quello del carbonio. I suoi legami $\text{Si–Si}$ sono quindi più lunghi e molto più deboli ($\sim 226\text{ kJ/mol}$ contro $348\text{ kJ/mol}$ per $\text{C–C}$), e gli orbitali $3p$ si sovrappongono malissimo lateralmente (impedendo doppi legami $\text{Si=Si}$ stabili). Inoltre, il legame $\text{Si–O}$ è estremamente più forte di $\text{Si–Si}$, per cui il silicio preferisce formare silicati/quarzo ($\text{SiO}_2$) anziché catene organiche.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Conteggio di legami $\sigma$, $\pi$ e ibridazione in una molecola mista</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Considera il propino: $\text{CH}_3\text{–C}\equiv\text{C–H}$. Determina l'ibridazione di ciascuno dei tre atomi di carbonio (da sinistra a destra) e conta il numero totale di legami $\sigma$ e $\pi$ nella molecola.</p>
    <ol class="step-list">
      <li><strong>Ibridazioni:</strong>
        <ul>
          <li>$\text{C}_1$ ($\text{CH}_3\text{–}$): $4$ legami singoli $\implies$ <strong>$sp^3$</strong> ($109{,}5^\circ$).</li>
          <li>$\text{C}_2$ ($\text{–C}\equiv$): $1$ singolo + $1$ triplo ($2$ atomi legati) $\implies$ <strong>$sp$</strong> ($180^\circ$).</li>
          <li>$\text{C}_3$ ($\equiv\text{C–H}$): $1$ triplo + $1$ singolo ($2$ atomi legati) $\implies$ <strong>$sp$</strong> ($180^\circ$).</li>
        </ul>
      </li>
      <li><strong>Legami $\sigma$ (tutti i legami tra coppie di atomi valgono $1\sigma$):</strong> $3\ (\text{C}_1\text{–H}) + 1\ (\text{C}_1\text{–C}_2) + 1\ (\text{C}_2\text{–C}_3) + 1\ (\text{C}_3\text{–H}) = \mathbf{6\text{ legami }\sigma}$.</li>
      <li><strong>Legami $\pi$:</strong> presenti solo nel triplo legame $\implies \mathbf{2\text{ legami }\pi}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Scrivere tutti gli isomeri strutturali di $\text{C}_5\text{H}_{12}$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quanti e quali isomeri di catena possiede l'alcano di formula grezza $\text{C}_5\text{H}_{12}$? Descrivine la struttura condensata.</p>
    <ol class="step-list">
      <li><strong>Catena da $5\ \text{C}$ (lineare):</strong> $\text{CH}_3\text{–CH}_2\text{–CH}_2\text{–CH}_2\text{–CH}_3$ (<strong>pentano</strong>).</li>
      <li><strong>Catena da $4\ \text{C}$ (1 ramificazione metilica):</strong> sul carbonio 2 (mettere sul 3 è identico per simmetria!): $\text{CH}_3\text{–CH(CH}_3)\text{–CH}_2\text{–CH}_3$ (<strong>2-metilbutano</strong> o isopentano).</li>
      <li><strong>Catena da $3\ \text{C}$ (2 ramificazioni metiliche):</strong> entrambe sul carbonio centrale 2: $\text{C(CH}_3)_4$ (<strong>2,2-dimetilpropano</strong> o neopentano).</li>
      <li>Esistono esattamente <strong>$3$ isomeri strutturali</strong> per $\text{C}_5\text{H}_{12}$! (Nota: per $\text{C}_4\text{H}_{10}$ sono $2$; per $\text{C}_6\text{H}_{14}$ sono $5$.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Verificare se un alchene ammette isomeria geometrica <em>cis/trans</em></span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quali tra i seguenti alcheni presentano isomeria geometrica <em>cis/trans</em>? (a) $\text{CH}_2\text{=CH–CH}_2\text{–CH}_3$ (1-butene); (b) $\text{CH}_3\text{–CH=CH–CH}_3$ (2-butene); (c) $(\text{CH}_3)_2\text{C=CH–CH}_3$ (2-metil-2-butene).</p>
    <ol class="step-list">
      <li><strong>Regola di verifica:</strong> ciascuno dei due atomi di carbonio del doppio legame deve essere legato a <strong>due gruppi diversi</strong>.</li>
      <li><strong>(a) 1-butene:</strong> il carbonio 1 lega due idrogeni uguali ($\text{=CH}_2$) $\implies$ <strong>NO</strong> isomeria <em>cis/trans</em>.</li>
      <li><strong>(b) 2-butene:</strong> il carbonio 2 lega ($\text{–H}$ e $\text{–CH}_3$, diversi) e il carbonio 3 lega ($\text{–H}$ e $\text{–CH}_3$, diversi) $\implies$ <strong>SÌ!</strong> Esistono <em>cis-2-butene</em> e <em>trans-2-butene</em>.</li>
      <li><strong>(c) 2-metil-2-butene:</strong> il carbonio 2 lega due gruppi metili uguali ($\text{–CH}_3, \text{–CH}_3$) $\implies$ <strong>NO</strong> isomeria <em>cis/trans</em>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 195" width="720" height="195" role="img" aria-label="Confronto geometrico dei tre stati di ibridazione del carbonio: sp3 tetraedrico 109,5 gradi, sp2 trigonale planare 120 gradi e sp lineare 180 gradi">
    <!-- sp3 -->
    <g transform="translate(22, 18)">
      <rect x="0" y="0" width="210" height="159" rx="8" fill="#1c2128" stroke="#58a6ff" stroke-width="1.6"></rect>
      <text x="105" y="25" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="middle">Ibridazione sp³</text>
      <line x1="105" y1="82" x2="105" y2="45" stroke="#c9d1d9" stroke-width="2"></line>
      <line x1="105" y1="82" x2="68" y2="104" stroke="#c9d1d9" stroke-width="2"></line>
      <line x1="105" y1="82" x2="142" y2="104" stroke="#c9d1d9" stroke-width="3"></line>
      <line x1="105" y1="82" x2="132" y2="62" stroke="#9aa4b2" stroke-width="1.8" stroke-dasharray="3,2"></line>
      <circle cx="105" cy="82" r="12" fill="#58a6ff"></circle><text x="105" y="86" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">C</text>
      <text x="105" y="128" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">109,5° · Tetraedrica</text>
      <text x="105" y="146" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">4 legami σ · 0 π (singoli)</text>
    </g>

    <!-- sp2 -->
    <g transform="translate(255, 18)">
      <rect x="0" y="0" width="210" height="159" rx="8" fill="#1c2128" stroke="#3fb950" stroke-width="1.6"></rect>
      <text x="105" y="25" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#3fb950" text-anchor="middle">Ibridazione sp²</text>
      <!-- double bond -->
      <line x1="105" y1="78" x2="155" y2="78" stroke="#3fb950" stroke-width="2"></line>
      <line x1="105" y1="86" x2="155" y2="86" stroke="#c9d1d9" stroke-width="2"></line>
      <!-- single bonds -->
      <line x1="105" y1="82" x2="74" y2="50" stroke="#c9d1d9" stroke-width="2"></line>
      <line x1="105" y1="82" x2="74" y2="112" stroke="#c9d1d9" stroke-width="2"></line>
      <circle cx="105" cy="82" r="12" fill="#3fb950"></circle><text x="105" y="86" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">C</text>
      <text x="105" y="128" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">120° · Trigonale planare</text>
      <text x="105" y="146" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">3 legami σ · 1 π (doppio)</text>
    </g>

    <!-- sp -->
    <g transform="translate(488, 18)">
      <rect x="0" y="0" width="210" height="159" rx="8" fill="#1c2128" stroke="#e3b341" stroke-width="1.6"></rect>
      <text x="105" y="25" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e3b341" text-anchor="middle">Ibridazione sp</text>
      <!-- single bond left -->
      <line x1="52" y1="82" x2="105" y2="82" stroke="#c9d1d9" stroke-width="2"></line>
      <!-- triple bond right -->
      <line x1="105" y1="76" x2="162" y2="76" stroke="#e3b341" stroke-width="2"></line>
      <line x1="105" y1="82" x2="162" y2="82" stroke="#c9d1d9" stroke-width="2"></line>
      <line x1="105" y1="88" x2="162" y2="88" stroke="#e3b341" stroke-width="2"></line>
      <circle cx="105" cy="82" r="12" fill="#e3b341"></circle><text x="105" y="86" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">C</text>
      <text x="105" y="128" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">180° · Lineare</text>
      <text x="105" y="146" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">2 legami σ · 2 π (triplo)</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — I tre stati di ibridazione del carbonio. I tratti colorati paralleli nel doppio e nel triplo legame evidenziano i legami $\pi$ (più reattivi e rigidi).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 175" width="720" height="175" role="img" aria-label="Isomeria geometrica cis e trans nel 2-butene">
    <!-- Cis panel -->
    <rect x="20" y="16" width="328" height="143" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="184" y="39" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">cis-2-butene (stesso lato)</text>
    <line x1="150" y1="89" x2="218" y2="89" stroke="#c9d1d9" stroke-width="2.2"></line>
    <line x1="150" y1="95" x2="218" y2="95" stroke="#58a6ff" stroke-width="2.2"></line>
    <!-- CH3 same side (top) -->
    <line x1="150" y1="92" x2="112" y2="62" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="218" y1="92" x2="256" y2="62" stroke="#c9d1d9" stroke-width="2"></line>
    <text x="90" y="61" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">CH₃</text>
    <text x="278" y="61" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">CH₃</text>
    <!-- H bottom -->
    <line x1="150" y1="92" x2="116" y2="122" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="218" y1="92" x2="252" y2="122" stroke="#c9d1d9" stroke-width="2"></line>
    <text x="104" y="130" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">H</text>
    <text x="264" y="130" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">H</text>
    <circle cx="150" cy="92" r="9" fill="#9aa4b2"></circle><text x="150" y="96" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#0d1117" text-anchor="middle">C</text>
    <circle cx="218" cy="92" r="9" fill="#9aa4b2"></circle><text x="218" y="96" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#0d1117" text-anchor="middle">C</text>
    <text x="184" y="149" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Debolmente polare · T_eb = +3,7 °C</text>

    <!-- Trans panel -->
    <rect x="372" y="16" width="328" height="143" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="536" y="39" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">trans-2-butene (lati opposti)</text>
    <line x1="502" y1="89" x2="570" y2="89" stroke="#c9d1d9" stroke-width="2.2"></line>
    <line x1="502" y1="95" x2="570" y2="95" stroke="#3fb950" stroke-width="2.2"></line>
    <!-- CH3 opposite sides -->
    <line x1="502" y1="92" x2="464" y2="62" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="570" y1="92" x2="608" y2="122" stroke="#c9d1d9" stroke-width="2"></line>
    <text x="442" y="61" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">CH₃</text>
    <text x="630" y="128" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">CH₃</text>
    <!-- H opposite -->
    <line x1="502" y1="92" x2="468" y2="122" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="570" y1="92" x2="604" y2="62" stroke="#c9d1d9" stroke-width="2"></line>
    <text x="456" y="130" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">H</text>
    <text x="616" y="61" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">H</text>
    <circle cx="502" cy="92" r="9" fill="#9aa4b2"></circle><text x="502" y="96" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#0d1117" text-anchor="middle">C</text>
    <circle cx="570" cy="92" r="9" fill="#9aa4b2"></circle><text x="570" y="96" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#0d1117" text-anchor="middle">C</text>
    <text x="536" y="149" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Apolare (più stabile) · T_eb = +0,9 °C</text>
  </svg>
  <div class="visual-caption">Figura 2 — Isomeria geometrica nel 2-butene: la rotazione impedita attorno al doppio legame rende <em>cis</em> e <em>trans</em> due composti chimicamente distinti.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Disegnare un carbonio con $5$ legami (violazione della tetravalenza)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere formule come $\text{CH}_3\text{–CH}_3\text{–CH}_3$ o $\text{CH}_2\text{=CH}_3\text{–CH}_3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il carbonio appartiene al $2^\circ$ periodo e ha solo $4$ orbitali di valenza ($2s, 2p_x, 2p_y, 2p_z$): <strong>non può mai formare $5$ legami!</strong></div>
  <div class="error-right"><strong>Procedura corretta:</strong> dopo aver scritto qualsiasi formula organica, controlla che ogni $\text{C}$ abbia esattamente $4$ legami (es. $\text{CH}_3\text{–CH}_2\text{–CH}_3$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Contare un doppio legame come due legami $\pi$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «In $\text{CH}_2\text{=CH}_2$ (etene) ci sono $4$ legami $\sigma$ e $2$ legami $\pi$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> tra due atomi qualsiasi può esistere <em>al massimo un legame $\sigma$</em>! Un doppio legame è sempre formato da $1\sigma + 1\pi$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> in $\text{CH}_2\text{=CH}_2$ ci sono $4\ (\text{C–H}) + 1\ (\text{C–C}) = \mathbf{5\sigma}$ e $\mathbf{1\pi}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare due conformazioni (catena piegata) per due isomeri diversi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Scrivere $\text{CH}_3\text{–CH}_2\text{–CH}_2\text{–CH}_3$ piegato a L forma un isomero diverso dal butano diritto».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> grazie alla libera rotazione attorno ai legami singoli $\sigma$, piegare la catena non rompe alcun legame né cambia l'ordine degli atomi!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per verificare se due formule condensate/scheletriche sono isomeri reali, assegna sempre il nome IUPAC: se il nome coincide, è la <em>stessa molecola</em>!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Assegnare isomeria <em>cis/trans</em> a un alchene con due gruppi uguali sullo stesso carbonio</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il propene ($\text{CH}_2\text{=CH–CH}_3$) esiste in forma <em>cis</em> e <em>trans</em>».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> sul carbonio 1 ci sono due atomi di idrogeno identici: scambiarli tra sopra e sotto riproduce esattamente la stessa molecola!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla entrambi i carboni del doppio legame: se anche uno solo ha due sostituenti uguali, <strong>niente</strong> isomeria <em>cis/trans</em>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Carbonio:</strong> sempre <strong>tetravalente</strong> ($4$ legami covalenti totali) e capace di concatenazione in catene lineari, ramificate e anelli.</li>
    <li><strong>Ibridazioni:</strong> $sp^3$ ($4$ singoli, tetraedrica, $109{,}5^\circ$, $4\sigma$); $sp^2$ ($1$ doppio + $2$ singoli, trigonale planare, $120^\circ$, $3\sigma+1\pi$); $sp$ ($1$ triplo + $1$ singolo o $2$ doppi, lineare, $180^\circ$, $2\sigma+2\pi$).</li>
    <li><strong>Legami $\sigma$ vs $\pi$:</strong> singolo $= 1\sigma$; doppio $= 1\sigma + 1\pi$; triplo $= 1\sigma + 2\pi$. Il legame $\pi$ è più debole e blocca la rotazione.</li>
    <li><strong>Isomeria:</strong> stessa formula grezza, diversa struttura (catena, posizione, funzione) oppure diversa orientazione nello spazio (<em>cis/trans</em> se entrambi i $\text{C}$ del doppio legame hanno due gruppi diversi).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Indica l'ibridazione di ciascun atomo di carbonio (da sinistra a destra) nelle seguenti molecole: (a) $\text{CH}_3\text{–CH=CH}_2$; (b) $\text{HC}\equiv\text{CH}$; (c) $\text{CH}_2\text{=C=CH}_2$ (allene).</p>`,
      answer: String.raw`(a) $sp^3, sp^2, sp^2$; (b) $sp, sp$; (c) $sp^2, sp, sp^2$.`,
      solution: String.raw`
<ul>
  <li><strong>(a) $\text{CH}_3\text{–CH=CH}_2$:</strong> $\text{C}_1$ ($4$ singoli) = $sp^3$; $\text{C}_2$ ($1$ doppio + $2$ singoli) = $sp^2$; $\text{C}_3$ ($1$ doppio + $2$ singoli) = $sp^2$.</li>
  <li><strong>(b) $\text{HC}\equiv\text{CH}$:</strong> entrambi hanno $1$ triplo + $1$ singolo $\implies \mathbf{sp,\ sp}$.</li>
  <li><strong>(c) $\text{CH}_2\text{=C=CH}_2$:</strong> i carboni esterni hanno $1$ doppio + $2$ singoli ($sp^2$); il carbonio centrale ha <em>$2$ doppi legami</em> ($2$ atomi legati) $\implies \mathbf{sp}$ (lineare!).</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Conta il numero totale di legami <strong>$\sigma$</strong> e di legami <strong>$\pi$</strong> nelle molecole di: (a) etano ($\text{CH}_3\text{–CH}_3$); (b) acido formico ($\text{H–COOH}$, con gruppo $\text{C=O}$); (c) acetonitrile ($\text{CH}_3\text{–C}\equiv\text{N}$).</p>`,
      answer: String.raw`(a) $7\sigma, 0\pi$; (b) $4\sigma, 1\pi$; (c) $5\sigma, 2\pi$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) Etano:</strong> $6\ (\text{C–H}) + 1\ (\text{C–C}) = \mathbf{7\sigma,\ 0\pi}$.</li>
  <li><strong>(b) $\text{H–C(=O)–O–H}$:</strong> $1\ (\text{H–C}) + 1\ (\text{C=O}) + 1\ (\text{C–O}) + 1\ (\text{O–H}) = \mathbf{4\sigma}$ e $\mathbf{1\pi}$ (dal doppio $\text{C=O}$).</li>
  <li><strong>(c) $\text{CH}_3\text{–C}\equiv\text{N}$:</strong> $3\ (\text{C–H}) + 1\ (\text{C–C}) + 1\ (\text{C}\equiv\text{N}) = \mathbf{5\sigma}$ e $\mathbf{2\pi}$ (dal triplo $\text{C}\equiv\text{N}$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Classifica il tipo di isomeria (<em>di catena</em>, <em>di posizione</em>, <em>di funzione</em> oppure <em>geometrica cis/trans</em>) esistente tra ciascuna delle seguenti coppie:</p><ol><li>$\text{CH}_3\text{–CH}_2\text{–CH}_2\text{–OH}$ e $\text{CH}_3\text{–CH(OH)–CH}_3$</li><li>$\text{CH}_3\text{–CH}_2\text{–OH}$ e $\text{CH}_3\text{–O–CH}_3$</li><li>$\text{CH}_3\text{–CH}_2\text{–CH}_2\text{–CH}_3$ e $\text{CH}_3\text{–CH(CH}_3)_2$</li><li><em>cis</em>-1,2-dicloroetene e <em>trans</em>-1,2-dicloroetene</li></ol>`,
      answer: String.raw`1) posizione; 2) funzione; 3) catena; 4) geometrica (<em>cis/trans</em>).`,
      solution: String.raw`
<ol>
  <li><strong>Posizione:</strong> stesso scheletro da $3\ \text{C}$ e stesso gruppo $\text{–OH}$, ma spostato dal $\text{C}_1$ al $\text{C}_2$.</li>
  <li><strong>Funzione:</strong> stessa formula $\text{C}_2\text{H}_6\text{O}$, ma uno è un alcol ($\text{–OH}$) e l'altro è un etere ($\text{–O–}$).</li>
  <li><strong>Catena:</strong> stessa formula $\text{C}_4\text{H}_{10}$, ma catena lineare vs ramificata.</li>
  <li><strong>Geometrica (<em>cis/trans</em>):</strong> stessa connettività $\text{Cl–CH=CH–Cl}$, diversa disposizione rigida nello spazio.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Scrivi la formula condensata e la formula molecolare corrispondenti a una struttura scheletrica formata da un <strong>anello esagonale di $6$ vertici</strong> (senza doppi legami) con un segmento uscente (metile) legato a un vertice.</p>`,
      answer: String.raw`Metilcicloesano: formula molecolare $\text{C}_7\text{H}_{14}$.`,
      solution: String.raw`
<ol>
  <li>L'esagono contiene $6$ atomi di carbonio; il segmento esterno ne aggiunge $1 \implies$ totale <strong>$7\ \text{C}$</strong>.</li>
  <li>Contiamo gli idrogeni impliciti (completando a $4$ legami ogni $\text{C}$):
    <ul>
      <li>$5$ vertici dell'anello hanno $2$ legami $\text{C–C} \implies 2\ \text{H}$ ciascuno ($10\ \text{H}$).</li>
      <li>$1$ vertice ramificato ha $3$ legami $\text{C–C} \implies 1\ \text{H}$.</li>
      <li>Il carbonio terminale del segmento ha $1$ legame $\text{C–C} \implies 3\ \text{H}$ ($\text{–CH}_3$).</li>
    </ul>
  </li>
  <li>Totale idrogeni: $10 + 1 + 3 = \mathbf{14\ \text{H}}$. Formula grezza: <strong>$\text{C}_7\text{H}_{14}$</strong> (metilcicloesano).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quanti legami <strong>$\sigma$</strong> e quanti legami <strong>$\pi$</strong> sono presenti complessivamente nella molecola del <strong>butadiene</strong> ($\text{CH}_2\text{=CH–CH=CH}_2$)?</p>`,
      options: [
        { label: "A", text: String.raw`$7\sigma$ e $2\pi$` },
        { label: "B", text: String.raw`$9\sigma$ e $2\pi$` },
        { label: "C", text: String.raw`$9\sigma$ e $4\pi$` },
        { label: "D", text: String.raw`$11\sigma$ e $2\pi$` },
        { label: "E", text: String.raw`$3\sigma$ e $2\pi$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Contiamo prima <em>tutti</em> i collegamenti tra coppie di atomi (ognuno possiede esattamente $1$ legame $\sigma$):</p>
<ul>
  <li>Legami $\text{C–H}$: $2 + 1 + 1 + 2 = \mathbf{6\sigma}$.</li>
  <li>Legami $\text{C–C}$: $1\ (\text{C}_1\text{=C}_2) + 1\ (\text{C}_2\text{–C}_3) + 1\ (\text{C}_3\text{=C}_4) = \mathbf{3\sigma}$.</li>
  <li>Totale legami $\sigma$: $6 + 3 = \mathbf{9\sigma}$.</li>
</ul>
<p>Poiché ci sono $2$ doppi legami, ciascuno apporta $1$ legame $\pi \implies \mathbf{2\pi}$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($9\sigma, 4\pi$):</strong> conta erroneamente ogni doppio legame come due legami $\pi$.</li>
    <li><strong>E ($3\sigma, 2\pi$):</strong> dimentica di contare i $6$ legami singoli $\text{C–H}$!</li>
    <li><strong>A e D:</strong> errori nel conteggio degli atomi di idrogeno.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti affermazioni sull'<strong>ibridazione dell'atomo di carbonio</strong> è <strong>FALSA</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Un carbonio ibridato $sp^3$ ha geometria tetraedrica con angoli di circa $109{,}5^\circ$` },
        { label: "B", text: String.raw`Un carbonio ibridato $sp^2$ possiede un orbitale $p$ non ibridato per formare un legame $\pi$` },
        { label: "C", text: String.raw`Un carbonio ibridato $sp$ forma sempre un legame triplo, mai due doppi legami` },
        { label: "D", text: String.raw`Un carbonio ibridato $sp$ presenta geometria lineare con angolo di $180^\circ$` },
        { label: "E", text: String.raw`Il doppio legame $\text{C=C}$ è costituito da un legame $\sigma$ e da un legame $\pi$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>L'affermazione <strong>C è FALSA</strong>: un carbonio ibridato $sp$ possiede $2$ orbitali ibridi $sp$ (che formano $2$ legami $\sigma$ a $180^\circ$) e $2$ orbitali $p$ non ibridi (che formano $2$ legami $\pi$). Può quindi formare sia <em>un triplo legame + un singolo</em> (es. $\text{HC}\equiv\text{CH}$) sia <strong>due doppi legami consecutivi</strong> (come nell'anidride carbonica $\text{O=C=O}$ o nell'allene $\text{CH}_2\text{=C=CH}_2$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A, B, D ed E:</strong> sono tutte definizioni rigorosamente corrette della teoria dell'ibridazione.</li>
  </ul>
</div>
`
    }
  ]
};
