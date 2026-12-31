window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-03"] = {
  id: "m5-03",
  sections: {
    intro: String.raw`
<p>Eccoci all'ultima lezione del percorso di Chimica per il TOLC-I! Quando a uno scheletro idrocarburico (lezione 5.2) si legano atomi diversi da carbonio e idrogeno — soprattutto <strong>ossigeno ($\text{O}$)</strong> e <strong>azoto ($\text{N}$)</strong> — si ottengono i <strong>gruppi funzionali</strong>, ovvero le «firme chimiche» che determinano polarità, solubilità in acqua, punti di ebollizione, acidità/basicità e reattività di una molecola organica.</p>
<p>Nel TOLC-I non occorre ricordare meccanismi di sintesi avanzati, ma è indispensabile saper riconoscere a colpo d'occhio <strong>alcoli, eteri, aldeidi, chetoni, acidi carbossilici, esteri, ammine e ammidi</strong>, distinguere le coppie di isomeri funzionali e conoscere l'identità chimica essenziale di biomolecole come <em>glucosio</em> e <em>amminoacidi</em>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere formula generale, gruppo caratteristico e suffisso IUPAC delle <strong>$8$ classi principali di composti organici funzionalizzati</strong>: alcoli, eteri, aldeidi, chetoni, acidi carbossilici, esteri, ammine e ammidi.</li>
  <li>Spiegare l'effetto dei gruppi funzionali su <strong>legame a idrogeno</strong>, <strong>punti di ebollizione</strong> e <strong>solubilità in acqua</strong> (inclusa la differenza tra catena corta e catena lunga).</li>
  <li>Riconoscere le coppie classiche di <strong>isomeria funzionale</strong> (alcol/etere, aldeide/chetone, acido carbossilico/estere) e il carattere <strong>acido</strong> degli acidi carbossilici vs <strong>basico</strong> delle ammine.</li>
  <li>Identificare i gruppi funzionali presenti in molecole biologiche fondamentali (<strong>glucosio, glicerolo, amminoacidi, urea, acido acetico, acetone</strong>).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m2-03">2.3 — Forze intermolecolari</a> il legame a idrogeno e la solubilità; da <a href="#lesson/m4-03">4.3 — Acidi, basi e pH</a> il concetto di acido debole e base debole; da <a href="#lesson/m5-01">5.1</a>–<a href="#lesson/m5-02">5.2</a> tetravalenza, isomeria di funzione e prefissi IUPAC degli idrocarburi.</p>
`,
    theory: String.raw`
<h3>1. Composti ossigenati con legame singolo $\text{C–O}$: alcoli ed eteri</h3>
<ul>
  <li><strong>Alcoli ($\mathbf{\text{R–OH}}$, gruppo ossidrile, suffisso <em>-olo</em>):</strong> es. metanolo ($\text{CH}_3\text{OH}$), etanolo ($\text{CH}_3\text{CH}_2\text{OH}$), glicerolo (un triolo con $3\ \text{–OH}$). A seconda di quanti carboni sono legati al carbonio che porta l'ossidrile si distinguono in <em>primari, secondari e terziari</em>. Formano <strong>legami a idrogeno</strong> tra molecole uguali $\implies$ punti di ebollizione molto più alti degli alcani e degli eteri di pari massa! Gli alcoli leggeri ($\text{C}_1\text{–C}_3$) sono completamente miscibili in acqua; all'aumentare della catena apolare la solubilità crolla.</li>
  <li><strong>Eteri ($\mathbf{\text{R–O–R'}}$, gruppo etereo, nome <em>alchil-alchil-etere</em>):</strong> es. dimetiletere ($\text{CH}_3\text{OCH}_3$), dietiletere ($\text{CH}_3\text{CH}_2\text{OCH}_2\text{CH}_3$). Non avendo alcun legame $\text{O–H}$, <strong>non formano legami a idrogeno tra loro</strong> $\implies$ punti di ebollizione bassi (molto volatili e infiammabili!). Sono <strong>isomeri di funzione</strong> degli alcoli ($\text{C}_n\text{H}_{2n+2}\text{O}$).</li>
</ul>

<h3>2. Composti carbonilici ($\text{C=O}$): aldeidi e chetoni</h3>
<p>Il gruppo <strong>carbonile ($\text{C=O}$)</strong> contiene un carbonio ibridato $sp^2$ fortemente polarizzato ($\text{C}^{\delta^+}\text{=O}^{\delta^-}$). A seconda della sua posizione nella catena otteniamo due famiglie isomere ($\text{C}_n\text{H}_{2n}\text{O}$):</p>
<ul>
  <li><strong>Aldeidi ($\mathbf{\text{R–CHO}}$, suffisso <em>-ale</em>):</strong> il gruppo carbonile si trova all'<strong>estremità</strong> della catena (legato ad almeno un $\text{H}$). Esempi fondamentali: metanale / <em>formaldeide</em> ($\text{H–CHO}$), etanale / <em>acetaldeide</em> ($\text{CH}_3\text{–CHO}$).</li>
  <li><strong>Chetoni ($\mathbf{\text{R–CO–R'}}$, suffisso <em>-one</em>):</strong> il gruppo carbonile si trova in posizione <strong>interna</strong> (legato a due atomi di carbonio). Esempio fondamentale: propanone / <strong>acetone</strong> ($\text{CH}_3\text{–CO–CH}_3$, minimo $3$ atomi di carbonio!).</li>
</ul>
<p>Né le aldeidi né i chetoni possiedono legami $\text{O–H}$, quindi <em>non</em> formano legami a idrogeno tra molecole uguali (solo interazioni dipolo–dipolo, punti di ebollizione intermedi tra alcani e alcoli). Possono però <em>accettare</em> legami a idrogeno dall'acqua grazie alle coppie solitarie dell'ossigeno, rendendo solubili in acqua i termini leggeri come formaldeide e acetone.</p>

<h3>3. Acidi carbossilici ed esteri ($\text{–COO–}$)</h3>
<ul>
  <li><strong>Acidi carbossilici ($\mathbf{\text{R–COOH}}$, gruppo carbossile, prefisso <em>acido</em> e suffisso <em>-oico</em>):</strong> combinano un carbonile ($\text{C=O}$) e un ossidrile ($\text{–OH}$) sullo stesso carbonio terminale! Esempi: acido metanoico / <em>formico</em> ($\text{HCOOH}$), acido etanoico / <strong>acetico</strong> ($\text{CH}_3\text{COOH}$, aceto). Sono <strong>acidi deboli</strong> (si ionizzano parzialmente in acqua cedendo l'$\text{H}^+$ dell'$\text{–OH}$: $\text{R–COOH} + \text{H}_2\text{O} \rightleftharpoons \text{R–COO}^- + \text{H}_3\text{O}^+$). Formano <strong>doppi legami a idrogeno (dimeri)</strong> $\implies$ punti di ebollizione ancora più alti degli alcoli!</li>
  <li><strong>Esteri ($\mathbf{\text{R–COO–R'}}$, suffisso <em>-ato di -ile</em>):</strong> derivano formalmente dalla reazione di <strong>esterificazione (condensazione)</strong> tra un acido carbossilico e un alcol, con eliminazione di una molecola d'acqua: $\text{R–COOH} + \text{R'–OH} \rightleftharpoons \text{R–COOR'} + \text{H}_2\text{O}$. Sono spesso responsabili degli <em>odori e aromi fruttati</em> naturali; anche i <strong>trigliceridi</strong> (grassi e oli) sono triesteri del glicerolo con acidi grassi! Non avendo gruppi $\text{O–H}$, hanno punti di ebollizione molto inferiori agli acidi carbossilici isomeri ($\text{C}_n\text{H}_{2n}\text{O}_2$).</li>
</ul>

<h3>4. Composti azotati: ammine e ammidi</h3>
<ul>
  <li><strong>Ammine ($\mathbf{\text{R–NH}_2}$, $\text{R}_2\text{NH}$, $\text{R}_3\text{N}$, suffisso <em>-ammina</em>):</strong> derivano formalmente dall'ammoniaca ($\text{NH}_3$) sostituendo uno, due o tre idrogeni con gruppi alchilici (ammine <em>primarie, secondarie, terziarie</em>). Grazie al doppietto solitario sull'azoto sono <strong>basi deboli</strong> (come $\text{NH}_3$, accettano $\text{H}^+$ formando sali d'ammonio!). Quelle primarie e secondarie formano legami a idrogeno ($\text{N–H}$).</li>
  <li><strong>Ammidi ($\mathbf{\text{R–CONH}_2}$, suffisso <em>-ammide</em>):</strong> il gruppo carbossile unito a un gruppo amminico genera il celebre <strong>legame ammidico</strong> (detto <strong>legame peptidico</strong> nelle proteine!). A differenza delle ammine, le ammidi sono sostanzialmente <strong>neutre</strong> (il doppietto dell'azoto è delocalizzato per risonanza sul gruppo $\text{C=O}$). Un esempio fondamentale è l'<strong>urea</strong> ($\text{H}_2\text{N–CO–NH}_2$).</li>
</ul>

<h3>5. Ponte verso la biologia: glucosio e amminoacidi</h3>
<p>Nel TOLC-I i gruppi funzionali compaiono spesso nascosti in due molecole biologiche cardine:</p>
<ul>
  <li><strong>Glucosio ($\text{C}_6\text{H}_{12}\text{O}_6$):</strong> in forma aperta è una <strong>poli-idrossi-aldeide</strong> (un gruppo aldeidico $\text{–CHO}$ e $5$ gruppi ossidrili $\text{–OH}$, molto solubile in acqua per i numerosi legami a idrogeno!).</li>
  <li><strong>Amminoacidi:</strong> molecole bifunzionali che contengono sullo stesso carbonio centrale ($\text{C}_\alpha$) sia un <strong>gruppo amminico ($\text{–NH}_2$, basico)</strong> sia un <strong>gruppo carbossilico ($\text{–COOH}$, acido)</strong>. Uniti tramite <em>legami peptidici (ammidici)</em> formano le proteine.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Gruppo funzionale</div>
  <p>Atomo o gruppo specifico di atomi legato a uno scheletro carbonioso che conferisce all'intera classe di composti organici <strong>proprietà fisiche e reattività chimica caratteristiche</strong>, indipendentemente dalla lunghezza della catena alchilica $\text{R}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Esterificazione di Fischer</div>
  <p>Reazione reversibile di condensazione (in catalisi acida) tra un <strong>acido carbossilico</strong> e un <strong>alcol</strong> che produce un <strong>estere</strong> e acqua: $\text{R–COOH} + \text{R'–OH} \rightleftharpoons \text{R–COOR'} + \text{H}_2\text{O}$. La reazione inversa è detta <em>idrolisi</em> (o <em>saponificazione</em> se condotta in ambiente basico forte con $\text{NaOH}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Legame peptidico</div>
  <p>Legame di tipo <strong>ammidico ($\text{–CO–NH–}$)</strong> che unisce il gruppo carbossilico di un amminoacido al gruppo amminico dell'amminoacido successivo con eliminazione di una molecola di $\text{H}_2\text{O}$.</p>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Classe organica</th>
        <th>Formula generale</th>
        <th>Desinenza IUPAC</th>
        <th>Legame a H tra uguali?</th>
        <th>Comportamento acido-base</th>
        <th>Esempio classico</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Alcol</strong></td>
        <td>$\text{R–OH}$</td>
        <td>-olo</td>
        <td><strong>Sì</strong> ($\text{O–H}$)</td>
        <td>Praticam. neutro</td>
        <td>Etanolo ($\text{CH}_3\text{CH}_2\text{OH}$)</td>
      </tr>
      <tr>
        <td><strong>Etere</strong></td>
        <td>$\text{R–O–R'}$</td>
        <td>-etere</td>
        <td>No</td>
        <td>Neutro</td>
        <td>Dimetiletere ($\text{CH}_3\text{OCH}_3$)</td>
      </tr>
      <tr>
        <td><strong>Aldeide</strong></td>
        <td>$\text{R–CHO}$</td>
        <td>-ale</td>
        <td>No (solo dipolo)</td>
        <td>Neutro</td>
        <td>Etanale ($\text{CH}_3\text{CHO}$)</td>
      </tr>
      <tr>
        <td><strong>Chetone</strong></td>
        <td>$\text{R–CO–R'}$</td>
        <td>-one</td>
        <td>No (solo dipolo)</td>
        <td>Neutro</td>
        <td>Acetone ($\text{CH}_3\text{COCH}_3$)</td>
      </tr>
      <tr>
        <td><strong>Acido carbossilico</strong></td>
        <td>$\text{R–COOH}$</td>
        <td>ac. ...-oico</td>
        <td><strong>Sì</strong> (dimeri forti!)</td>
        <td><strong>Acido debole</strong></td>
        <td>Ac. acetico ($\text{CH}_3\text{COOH}$)</td>
      </tr>
      <tr>
        <td><strong>Estere</strong></td>
        <td>$\text{R–COOR'}$</td>
        <td>...-ato di -ile</td>
        <td>No</td>
        <td>Neutro</td>
        <td>Acetato di etile</td>
      </tr>
      <tr>
        <td><strong>Ammina</strong></td>
        <td>$\text{R–NH}_2$ (1ª)</td>
        <td>-ammina</td>
        <td>Sì (1ª e 2ª)</td>
        <td><strong>Base debole</strong></td>
        <td>Metilammina ($\text{CH}_3\text{NH}_2$)</td>
      </tr>
      <tr>
        <td><strong>Ammide</strong></td>
        <td>$\text{R–CONH}_2$</td>
        <td>-ammide</td>
        <td>Sì (1ª e 2ª)</td>
        <td>Neutro</td>
        <td>Urea ($\text{CO(NH}_2)_2$)</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Le tre coppie classiche di isomeria di funzione nei composti ossigenati</div>
  <ul>
    <li>$\text{C}_n\text{H}_{2n+2}\text{O} \ (I = 0) \iff$ <strong>Alcoli $\leftrightarrow$ Eteri</strong> (es. etanolo / dimetiletere: $\text{C}_2\text{H}_6\text{O}$).</li>
    <li>$\text{C}_n\text{H}_{2n}\text{O} \ (I = 1) \iff$ <strong>Aldeidi $\leftrightarrow$ Chetoni</strong> (es. propanale / acetone: $\text{C}_3\text{H}_6\text{O}$).</li>
    <li>$\text{C}_n\text{H}_{2n}\text{O}_2 \ (I = 1) \iff$ <strong>Acidi carbossilici $\leftrightarrow$ Esteri</strong> (es. acido propanoico / acetato di metile: $\text{C}_3\text{H}_6\text{O}_2$).</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché l'acido acetico ($M=60$) bolle a $118\,^\circ\text{C}$, ben $40\,^\circ\text{C}$ sopra l'etanolo ($M=46$, $78\,^\circ\text{C}$)?</div>
  <p>Non è soltanto per la leggera differenza di massa molare: un alcol ($\text{R–OH}$) forma catene di singoli legami a idrogeno. Un <strong>acido carbossilico</strong> possiede invece sullo stesso gruppo sia un accettore forte ($\text{C=O}$) sia un donatore molto polarizzato ($\text{–OH}$): due molecole possono affiancarsi formando un <strong>dimero ciclico tenuto insieme da ben $2$ legami a idrogeno simultanei</strong>, che raddoppia di fatto la massa dell'unità che deve evaporare ($\sim 120\text{ g/mol}$)! Ecco perché gli acidi carbossilici hanno i punti di ebollizione più alti tra tutti i composti organici semplici.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché l'etanolo ($\text{CH}_3\text{CH}_2\text{OH}$) è infinitamente solubile in acqua mentre l'1-ottanolo ($\text{C}_8\text{H}_{17}\text{OH}$) è quasi insolubile?</div>
  <p>Ogni alcol possiede due porzioni in competizione: una <strong>testa polare idrofila</strong> ($\text{–OH}$, che forma legami a idrogeno con l'acqua) e una <strong>coda apolare idrofoba</strong> (la catena alchilica $\text{R}$, che disturba la rete dei legami a idrogeno dell'acqua). Finché la catena è corta ($\text{C}_1\text{–C}_3$), domina la testa $\text{–OH}$ e l'alcol è miscibile in ogni rapporto; quando la catena diventa lunga ($\ge \text{C}_5\text{–C}_6$), domina la parte idrocarburica idrofoba e la solubilità in acqua crolla rapidamente.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Riconoscimento di classi e gruppi funzionali</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Identifica la classe organica di ciascuna molecola e indica se forma legami a idrogeno tra molecole uguali: (a) $\text{CH}_3\text{–CO–CH}_2\text{CH}_3$; (b) $\text{H–COOH}$; (c) $\text{CH}_3\text{–O–CH}_2\text{CH}_3$; (d) $\text{CH}_3\text{–CH}_2\text{–NH}_2$; (e) $\text{CH}_3\text{–COO–CH}_3$.</p>
    <ol class="step-list">
      <li><strong>(a)</strong> Gruppo $\text{–CO–}$ interno: <strong>chetone</strong> (butanone) · <em>no</em> legami a H tra uguali.</li>
      <li><strong>(b)</strong> Gruppo $\text{–COOH}$: <strong>acido carbossilico</strong> (acido formico/metanoico) · <strong>sì</strong> (dimeri a 2 legami a H!).</li>
      <li><strong>(c)</strong> Gruppo $\text{–O–}$ tra due catene: <strong>etere</strong> (etilmetiletere) · <em>no</em> legami a H tra uguali.</li>
      <li><strong>(d)</strong> Gruppo $\text{–NH}_2$: <strong>ammina primaria</strong> (etilammina) · <strong>sì</strong> (e base debole!).</li>
      <li><strong>(e)</strong> Gruppo $\text{–COO–}$ tra $\text{C}$ e $\text{C}$: <strong>estere</strong> (acetato di metile) · <em>no</em> legami a H tra uguali.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Ordinamento per punto di ebollizione a massa molare simile</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Disponi in ordine <strong>crescente</strong> di punto di ebollizione i seguenti quattro composti (tutti con $M \approx 58\text{–}60\text{ g/mol}$): <em>butano</em> ($\text{C}_4\text{H}_{10}, 58$), <em>acetone</em> ($\text{CH}_3\text{COCH}_3, 58$), <em>1-propanolo</em> ($\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}, 60$), <em>acido acetico</em> ($\text{CH}_3\text{COOH}, 60$).</p>
    <ol class="step-list">
      <li><strong>Butano:</strong> idrocarburo apolare $\to$ solo forze di London ($T_{eb} \approx -0{,}5\,^\circ\text{C}$).</li>
      <li><strong>Acetone:</strong> chetone polare, ma senza $\text{H}$ su $\text{O}$ $\to$ dipolo-dipolo ($T_{eb} \approx 56\,^\circ\text{C}$).</li>
      <li><strong>1-Propanolo:</strong> alcol con gruppo $\text{–OH}$ $\to$ legami a idrogeno singoli ($T_{eb} \approx 97\,^\circ\text{C}$).</li>
      <li><strong>Acido acetico:</strong> acido carbossilico $\to$ <strong>dimeri</strong> con doppi legami a idrogeno ($T_{eb} \approx 118\,^\circ\text{C}$).</li>
      <li>Ordine crescente: <strong>butano $<$ acetone $<$ 1-propanolo $<$ acido acetico</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Reazione di esterificazione e riconoscimento dell'isomero funzionale</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> L'acido acetico ($\text{CH}_3\text{COOH}$) reagisce con l'etanolo ($\text{CH}_3\text{CH}_2\text{OH}$) in presenza di acido solforico catalitico. Quale prodotto organico si forma? A quale classe appartiene? Scrivi la formula di un acido carbossilico che sia suo isomero di funzione.</p>
    <ol class="step-list">
      <li>Avviene una <strong>esterificazione di Fischer</strong> con eliminazione di $1$ molecola di $\text{H}_2\text{O}$:
      $$\text{CH}_3\text{COOH} + \text{CH}_3\text{CH}_2\text{OH} \xrightleftharpoons{\text{H}^+} \mathbf{\text{CH}_3\text{COO–CH}_2\text{CH}_3} + \text{H}_2\text{O}.$$</li>
      <li>Il prodotto è l'<strong>acetato di etile</strong> (etanoato di etile), appartenente alla classe degli <strong>esteri</strong> ($\text{C}_4\text{H}_8\text{O}_2$).</li>
      <li>Un acido carbossilico isomero di formula $\text{C}_4\text{H}_8\text{O}_2$ deve avere una catena di $4$ carboni con gruppo $\text{–COOH}$: l'<strong>acido butanoico</strong> ($\text{CH}_3\text{CH}_2\text{CH}_2\text{COOH}$, o l'acido 2-metilpropanoico).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 220" width="720" height="220" role="img" aria-label="Griglia visuale dei principali 8 gruppi funzionali organici: alcol, etere, aldeide, chetone, acido carbossilico, estere, ammina e ammide">
    <g font-family="system-ui, sans-serif" text-anchor="middle">
      <!-- Row 1 -->
      <rect x="18" y="18" width="162" height="84" rx="7" fill="rgba(88,166,255,0.12)" stroke="#58a6ff" stroke-width="1.5"></rect>
      <text x="99" y="39" font-size="12" font-weight="700" fill="#58a6ff">ALCOL (-olo)</text>
      <text x="99" y="65" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#e6edf3">R — OH</text>
      <text x="99" y="88" font-size="10" fill="#9aa4b2">Legame a H · neutro</text>

      <rect x="192" y="18" width="162" height="84" rx="7" fill="rgba(57,197,207,0.12)" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="273" y="39" font-size="12" font-weight="700" fill="#39c5cf">ETERE</text>
      <text x="273" y="65" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#e6edf3">R — O — R'</text>
      <text x="273" y="88" font-size="10" fill="#9aa4b2">No H-bond · volatile</text>

      <rect x="366" y="18" width="162" height="84" rx="7" fill="rgba(227,179,65,0.12)" stroke="#e3b341" stroke-width="1.5"></rect>
      <text x="447" y="39" font-size="12" font-weight="700" fill="#e3b341">ALDEIDE (-ale)</text>
      <text x="447" y="65" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3">R — CH=O</text>
      <text x="447" y="88" font-size="10" fill="#9aa4b2">Carbonile terminale</text>

      <rect x="540" y="18" width="162" height="84" rx="7" fill="rgba(227,179,65,0.12)" stroke="#e3b341" stroke-width="1.5"></rect>
      <text x="621" y="39" font-size="12" font-weight="700" fill="#e3b341">CHETONE (-one)</text>
      <text x="621" y="65" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3">R — CO — R'</text>
      <text x="621" y="88" font-size="10" fill="#9aa4b2">Carbonile interno (≥3 C)</text>

      <!-- Row 2 -->
      <rect x="18" y="118" width="162" height="84" rx="7" fill="rgba(247,129,102,0.14)" stroke="#f78166" stroke-width="1.6"></rect>
      <text x="99" y="139" font-size="11.5" font-weight="700" fill="#f78166">ACIDO CARB. (-oico)</text>
      <text x="99" y="165" font-family="ui-monospace, monospace" font-size="14.5" font-weight="700" fill="#e6edf3">R — COOH</text>
      <text x="99" y="188" font-size="10" fill="#f78166">Acido debole · dimeri H</text>

      <rect x="192" y="118" width="162" height="84" rx="7" fill="rgba(210,168,255,0.12)" stroke="#d2a8ff" stroke-width="1.5"></rect>
      <text x="273" y="139" font-size="12" font-weight="700" fill="#d2a8ff">ESTERE (-ato di -ile)</text>
      <text x="273" y="165" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3">R — COO — R'</text>
      <text x="273" y="188" font-size="10" fill="#9aa4b2">Aromi · grassi/oli</text>

      <rect x="366" y="118" width="162" height="84" rx="7" fill="rgba(63,185,80,0.14)" stroke="#3fb950" stroke-width="1.6"></rect>
      <text x="447" y="139" font-size="12" font-weight="700" fill="#3fb950">AMMINA (-ammina)</text>
      <text x="447" y="165" font-family="ui-monospace, monospace" font-size="14.5" font-weight="700" fill="#e6edf3">R — NH₂</text>
      <text x="447" y="188" font-size="10" fill="#3fb950">Base debole (deriv. NH₃)</text>

      <rect x="540" y="118" width="162" height="84" rx="7" fill="rgba(154,164,178,0.14)" stroke="#9aa4b2" stroke-width="1.5"></rect>
      <text x="621" y="139" font-size="12" font-weight="700" fill="#e6edf3">AMMIDE (-ammide)</text>
      <text x="621" y="165" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3">R — CONH₂</text>
      <text x="621" y="188" font-size="10" fill="#9aa4b2">Neutra · leg. peptidico</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Mappa visiva di riconoscimento rapido delle otto classi di composti organici elementari richieste nel TOLC-I.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Schema del dimero a doppio legame a idrogeno formato da due molecole di acido carbossilico">
    <rect x="20" y="16" width="680" height="123" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="360" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">Dimero dell'acido acetico: 2 legami a idrogeno simultanei</text>

    <!-- Left molecule R-C(=O)-O-H -->
    <text x="155" y="90" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#e6edf3" text-anchor="end">CH₃ —</text>
    <text x="180" y="90" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="#9aa4b2" text-anchor="middle">C</text>
    <line x1="185" y1="81" x2="215" y2="62" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="190" y1="85" x2="220" y2="66" stroke="#f78166" stroke-width="2"></line>
    <text x="234" y="64" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#f78166" text-anchor="middle">O</text>

    <line x1="192" y1="92" x2="220" y2="110" stroke="#c9d1d9" stroke-width="2"></line>
    <text x="234" y="118" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#f78166" text-anchor="middle">O</text>
    <text x="262" y="118" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">–H</text>

    <!-- Dashed H-bonds -->
    <line x1="252" y1="59" x2="425" y2="59" stroke="#58a6ff" stroke-width="2.4" stroke-dasharray="5,4"></line>
    <text x="338" y="52" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#58a6ff" text-anchor="middle">legame a H (1)</text>
    <line x1="280" y1="113" x2="466" y2="113" stroke="#58a6ff" stroke-width="2.4" stroke-dasharray="5,4"></line>
    <text x="372" y="128" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#58a6ff" text-anchor="middle">legame a H (2)</text>

    <!-- Right molecule H-O-C(=O)-R -->
    <text x="454" y="64" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">H–</text>
    <text x="480" y="64" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#f78166" text-anchor="middle">O</text>
    <line x1="492" y1="66" x2="522" y2="83" stroke="#c9d1d9" stroke-width="2"></line>

    <text x="480" y="118" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#f78166" text-anchor="middle">O</text>
    <line x1="492" y1="108" x2="520" y2="90" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="496" y1="113" x2="524" y2="95" stroke="#f78166" stroke-width="2"></line>

    <text x="536" y="90" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="#9aa4b2" text-anchor="middle">C</text>
    <text x="560" y="90" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#e6edf3" text-anchor="start">— CH₃</text>
  </svg>
  <div class="visual-caption">Figura 2 — Formazione di un dimero ciclico tra due molecole di acido carbossilico: la coppia di legami a idrogeno spiega l'eccezionale innalzamento del punto di ebollizione rispetto agli alcoli e agli esteri.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere la formula condensata dell'aldeide ($\text{–CHO}$) con quella di un alcol ($\text{–COH}$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{CH}_3\text{CHO}$ è un alcol perché finisce con $\text{HO}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in un'aldeide l'ossigeno è legato con <em>doppio legame</em> al carbonio e l'idrogeno è legato al carbonio ($\text{–CH=O}$), non all'ossigeno!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> memorizza la convenzione chimica universale: <strong>$\text{–OH}$ = alcol</strong>; <strong>$\text{–CHO}$ = aldeide</strong>; <strong>$\text{–COOH}$ = acido carbossilico</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare un alcol per una base (come $\text{NaOH}$) a causa del gruppo $\text{OH}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «L'etanolo ($\text{CH}_3\text{CH}_2\text{OH}$) è una base forte in acqua perché contiene $\text{OH}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> negli idrossidi metallici ($\text{NaOH}$) il legame è <em>ionico</em> e rilascia ioni $\text{OH}^-$. Negli alcoli il legame $\text{C–OH}$ è fortemente <strong>covalente</strong>: in acqua l'etanolo non si dissocia e resta neutro ($\text{pH} = 7$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> distingui sempre $\text{Metallo}^+\text{OH}^-$ (base forte) da $\text{R–OH}$ (alcol, composto molecolare neutro).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere ammine (basiche) con ammidi (neutre)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{CH}_3\text{CONH}_2$ è una base debole perché contiene il gruppo $\text{NH}_2$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quando $\text{–NH}_2$ è legato direttamente al carbonile ($\text{C=O}$), il doppietto elettronico dell'azoto si delocalizza per risonanza verso l'ossigeno elettronegativo e non è più disponibile per legare $\text{H}^+$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> <strong>ammine ($\text{R–NH}_2$) = basi deboli</strong>; <strong>ammidi ($\text{R–CONH}_2$) = neutre</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere i nomi di aldeide e chetone minimi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «L'etanone esiste ed è un chetone a $2$ atomi di carbonio».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in un chetone il carbonile deve essere legato a <em>due atomi di carbonio</em> ($\text{R–CO–R'}$), quindi servono almeno <strong>$3$ atomi di carbonio</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il chetone più piccolo è il <strong>propanone (acetone, $\text{CH}_3\text{COCH}_3$)</strong>; a $1$ e $2\ \text{C}$ esistono solo aldeidi (metanale ed etanale).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Legame $\text{C–O}$ singolo:</strong> alcoli ($\text{R–OH}$, legami a H, neutri in acqua) isomeri degli eteri ($\text{R–O–R'}$, volatili, no legami a H).</li>
    <li><strong>Carbonile ($\text{C=O}$):</strong> aldeidi ($\text{R–CHO}$, terminale) isomere dei chetoni ($\text{R–CO–R'}$, interno, min. $3\ \text{C}$, acetone).</li>
    <li><strong>Carbossile ($\text{–COO–}$):</strong> acidi carbossilici ($\text{R–COOH}$, <strong>acidi deboli</strong>, dimeri a 2 legami a H) isomeri degli esteri ($\text{R–COOR'}$, aromi, trigliceridi).</li>
    <li><strong>Composti azotati:</strong> ammine ($\text{R–NH}_2$, <strong>basi deboli</strong>) vs ammidi ($\text{R–CONH}_2$, <strong>neutre</strong>, legame peptidico nelle proteine).</li>
    <li><strong>Biomolecole essenziali:</strong> glucosio (poli-idrossi-aldeide, $\text{C}_6\text{H}_{12}\text{O}_6$) e amminoacidi (contengono sia $\text{–NH}_2$ sia $\text{–COOH}$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Associa ciascuna delle seguenti formule condensate alla classe organica corretta: (a) $\text{CH}_3\text{CH}_2\text{CHO}$; (b) $\text{CH}_3\text{CH}_2\text{OCH}_3$; (c) $\text{CH}_3\text{CH}_2\text{COOH}$; (d) $\text{CH}_3\text{CONH}_2$; (e) $\text{CH}_3\text{NHCH}_3$; (f) $\text{HCOOCH}_3$.</p>`,
      answer: String.raw`(a) aldeide; (b) etere; (c) acido carbossilico; (d) ammide; (e) ammina (2ª); (f) estere.`,
      solution: String.raw`
<ul>
  <li>(a) $\text{–CHO}$: <strong>aldeide</strong> (propanale).</li>
  <li>(b) $\text{–O–}$: <strong>etere</strong> (etilmetiletere).</li>
  <li>(c) $\text{–COOH}$: <strong>acido carbossilico</strong> (acido propanoico).</li>
  <li>(d) $\text{–CONH}_2$: <strong>ammide</strong> (acetammide/etanammide).</li>
  <li>(e) $\text{–NH–}$ legato a due carboni: <strong>ammina secondaria</strong> (dimetilammina).</li>
  <li>(f) $\text{–COO–}$ legato a $\text{H}$ e $\text{CH}_3$: <strong>estere</strong> (formiato/metanoato di metile).</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Quali dei seguenti composti formano una soluzione <strong>acida ($\text{pH}<7$)</strong>, quale una <strong>basica ($\text{pH}>7$)</strong> e quali una <strong>neutra ($\text{pH}\approx 7$)</strong> se sciolti in acqua? (a) $\text{CH}_3\text{CH}_2\text{OH}$; (b) $\text{CH}_3\text{COOH}$; (c) $\text{CH}_3\text{NH}_2$; (d) $\text{CH}_3\text{COCH}_3$.</p>`,
      answer: String.raw`Acida: (b). Basica: (c). Neutre: (a) e (d).`,
      solution: String.raw`
<ul>
  <li><strong>(a) Etanolo:</strong> alcol covalente $\to$ <strong>neutra</strong>.</li>
  <li><strong>(b) Acido acetico:</strong> acido carbossilico debole $\to$ <strong>acida</strong> ($\text{pH}<7$).</li>
  <li><strong>(c) Metilammina:</strong> ammina (base debole) $\to$ <strong>basica</strong> ($\text{pH}>7$).</li>
  <li><strong>(d) Acetone:</strong> chetone $\to$ <strong>neutra</strong>.</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Scrivi il nome e la formula di struttura di un <strong>isomero di funzione</strong> per ciascuna delle seguenti molecole: (a) <em>etanolo</em> ($\text{CH}_3\text{CH}_2\text{OH}$); (b) <em>acetone</em> ($\text{CH}_3\text{COCH}_3$); (c) <em>acido propanoico</em> ($\text{CH}_3\text{CH}_2\text{COOH}$).</p>`,
      answer: String.raw`(a) dimetiletere ($\text{CH}_3\text{OCH}_3$); (b) propanale ($\text{CH}_3\text{CH}_2\text{CHO}$); (c) acetato di metile ($\text{CH}_3\text{COOCH}_3$) o formiato di etile ($\text{HCOOCH}_2\text{CH}_3$).`,
      solution: String.raw`
<ol>
  <li><strong>(a) $\text{C}_2\text{H}_6\text{O}$:</strong> l'isomero funzionale di un alcol è un etere $\implies$ <strong>dimetiletere</strong> ($\text{CH}_3\text{–O–CH}_3$).</li>
  <li><strong>(b) $\text{C}_3\text{H}_6\text{O}$:</strong> l'isomero funzionale di un chetone è un'aldeide $\implies$ <strong>propanale</strong> ($\text{CH}_3\text{–CH}_2\text{–CHO}$).</li>
  <li><strong>(c) $\text{C}_3\text{H}_6\text{O}_2$</strong>: l'isomero funzionale di un acido carbossilico è un estere $\implies$ <strong>acetato di metile</strong> ($\text{CH}_3\text{–COO–CH}_3$) oppure <strong>formiato di etile</strong> ($\text{H–COO–CH}_2\text{CH}_3$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Spiega perché una miscela di $1$-butanolo ($\text{C}_4\text{H}_9\text{OH}$) ha punto di ebollizione di $118\,^\circ\text{C}$, mentre il dietiletere ($\text{CH}_3\text{CH}_2\text{OCH}_2\text{CH}_3$, stessa identica formula molecolare $\text{C}_4\text{H}_{10}\text{O}$!) bolle a soli $34{,}6\,^\circ\text{C}$.</p>`,
      answer: String.raw`L'1-butanolo forma forti legami a idrogeno intermolecolari ($\text{O–H}$); il dietiletere non può formarli tra molecole uguali (solo dipolo-dipolo e London).`,
      solution: String.raw`
<p>I due isomeri hanno la stessa massa molare ($74\text{ g/mol}$), ma:</p>
<ul>
  <li>L'<strong>1-butanolo</strong> possiede un gruppo $\text{–OH}$, capace sia di donare sia di accettare <strong>legami a idrogeno</strong>: occorre molta energia termica per separare le molecole ($T_{eb} = 118\,^\circ\text{C}$).</li>
  <li>Il <strong>dietiletere</strong> non ha alcun idrogeno legato all'ossigeno: tra molecole uguali agiscono solo deboli forze dipolo-dipolo e di London, rendendolo estremamente volatile ($T_{eb} = 34{,}6\,^\circ\text{C}$).</li>
</ul>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti coppie di composti è costituita da una specie con carattere <strong>acido debole</strong> e una con carattere <strong>basico debole</strong> in soluzione acquosa?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{CH}_3\text{CH}_2\text{OH}$ e $\text{CH}_3\text{OCH}_3$` },
        { label: "B", text: String.raw`$\text{CH}_3\text{COOH}$ e $\text{CH}_3\text{NH}_2$` },
        { label: "C", text: String.raw`$\text{CH}_3\text{COOH}$ e $\text{CH}_3\text{CONH}_2$` },
        { label: "D", text: String.raw`$\text{CH}_3\text{CHO}$ e $\text{CH}_3\text{COCH}_3$` },
        { label: "E", text: String.raw`$\text{CH}_3\text{COOCH}_3$ e $\text{CH}_3\text{CH}_2\text{OH}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>L'acido acetico ($\text{CH}_3\text{COOH}$, <strong>acido carbossilico</strong>) è un classico acido debole; la metilammina ($\text{CH}_3\text{NH}_2$, <strong>ammina</strong>) possiede un doppietto solitario disponibile sull'azoto ed è una classica base debole.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C:</strong> trappola tipica! $\text{CH}_3\text{CONH}_2$ è un'<em>ammide</em> (neutra per risonanza), non un'ammina!</li>
    <li><strong>A, D ed E:</strong> alcoli, eteri, aldeidi, chetoni ed esteri sono tutti sostanzialmente neutri in acqua.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale gruppo funzionale si forma quando due <strong>amminoacidi</strong> si legano tra loro con eliminazione di una molecola d'acqua (legame peptidico)?</p>`,
      options: [
        { label: "A", text: String.raw`Gruppo estere ($\text{–COO–}$)` },
        { label: "B", text: String.raw`Gruppo etere ($\text{–O–}$)` },
        { label: "C", text: String.raw`Gruppo ammidico ($\text{–CONH–}$)` },
        { label: "D", text: String.raw`Gruppo chetonico ($\text{–CO–}$)` },
        { label: "E", text: String.raw`Gruppo aldeidico ($\text{–CHO}$)` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Nella condensazione tra due amminoacidi, il gruppo carbossilico ($\text{–COOH}$) del primo reagisce con il gruppo amminico ($\text{–NH}_2$) del secondo liberando $\text{H}_2\text{O}$ e generando il legame peptidico, che dal punto di vista della chimica organica è un <strong>legame ammidico ($\text{–CONH–}$)</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (Estere):</strong> si forma tra un acido carbossilico e un <em>alcol</em> (es. trigliceridi).</li>
    <li><strong>B (Etere):</strong> si forma tra due alcoli (es. legame glicosidico negli zuccheri, analogo a un acetale/etere).</li>
    <li><strong>D ed E:</strong> sono semplici gruppi carbonilici che non contengono azoto.</li>
  </ul>
</div>
`
    }
  ]
};
