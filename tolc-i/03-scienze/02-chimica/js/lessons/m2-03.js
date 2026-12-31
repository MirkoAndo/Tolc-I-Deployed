window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-03"] = {
  id: "m2-03",
  sections: {
    intro: String.raw`
<p>Perché a temperatura ambiente il metano ($\text{CH}_4$) è un gas, l'acqua ($\text{H}_2\text{O}$) è un liquido, il sale ($\text{NaCl}$) è un solido che fonde a $801\,^\circ\text{C}$ e il diamante è la sostanza naturale più dura che esista? Per rispondere occorre distinguere tra <strong>legami intramolecolari</strong> (forti, dentro la molecola) e <strong>forze intermolecolari</strong> (deboli, tra una molecola e l'altra).</p>
<p>Questa lezione chiarisce integralmente le <strong>proprietà fisiche dei composti</strong> — punti di fusione e di ebollizione, stato fisico, viscosità, tensione superficiale, solubilità («il simile scioglie il simile») e conducibilità elettrica — rappresentando uno degli argomenti con il più alto rapporto resa/studio nel TOLC-I.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere chiaramente tra <strong>forze intramolecolari</strong> (legame ionico, covalente, metallico) e <strong>forze intermolecolari</strong> (forze di London, dipolo-dipolo, legame a idrogeno).</li>
  <li>Determinare quale forza intermolecolare prevale in una sostanza molecolare a partire dalla sua struttura e polarità.</li>
  <li>Confrontare le proprietà fisiche dei quattro grandi tipi di solidi: <strong>ionici</strong>, <strong>molecolari</strong>, <strong>covalenti reticolari</strong> (diamante, grafite, quarzo) e <strong>metallici</strong>.</li>
  <li>Prevedere l'ordine dei punti di ebollizione, lo stato di aggregazione e la <strong>solubilità reciproca</strong> secondo il principio «il simile scioglie il simile».</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m1-01">1.1 — Stati di aggregazione</a> servono i passaggi di stato e il calore latente; da <a href="#lesson/m2-01">2.1 — Composti ionici</a> il reticolo ionico e il legame metallico; da <a href="#lesson/m2-02">2.2 — Composti molecolari</a> la polarità molecolare ($\vec{\mu}_{\text{tot}}$).</p>
`,
    theory: String.raw`
<h3>1. Legami intramolecolari vs forze intermolecolari</h3>
<p>Quando si fa bollire l'acqua liquida per trasformarla in vapore acqueo, <strong>non</strong> si spezzano i forti legami covalenti $\text{O–H}$ interni alla molecola ($\sim 463\text{ kJ/mol}$): si vincono solo le più deboli attrazioni tra una molecola $\text{H}_2\text{O}$ e le molecole vicine ($\sim 20\text{–}40\text{ kJ/mol}$). Di conseguenza:</p>
<ul>
  <li>I <strong>legami chimici veri (forti)</strong> determinano la <em>reattività chimica</em> e la struttura molecolare.</li>
  <li>Le <strong>forze intermolecolari (deboli)</strong> determinano le <strong>proprietà fisiche</strong> dei composti molecolari: stato fisico, punti di fusione ed ebollizione, volatilità, tensione superficiale, viscosità e solubilità.</li>
</ul>

<h3>2. Le tre forze intermolecolari fondamentali (in ordine crescente di intensità)</h3>
<ol>
  <li><strong>Forze di dispersione di London (dipolo istantaneo – dipolo indotto):</strong> agiscono tra <em>tutte</em> le molecole e i gas nobili, e sono le <strong>uniche</strong> forze presenti nelle molecole <strong>apolari</strong> (es. $\text{He, O}_2, \text{N}_2, \text{CH}_4, \text{CO}_2, \text{I}_2$, idrocarburi). Nascono dalle fluttuazioni casuali della nube elettronica, che creano dipoli istantanei capaci di polarizzare le molecole vicine. La loro intensità cresce all'aumentare della <strong>polarizzabilità</strong> (cioè del numero di elettroni / massa molare) e della <strong>superficie di contatto</strong> (una molecola lineare ha forze di London più forti di un isomero ramificato e sferico). Ecco perché lungo gli alogeni $\text{F}_2$ e $\text{Cl}_2$ sono gas, $\text{Br}_2$ è liquido e $\text{I}_2$ è solido!</li>
  <li><strong>Interazioni dipolo–dipolo:</strong> si instaurano tra molecole <strong>polari permanenti</strong> ($\vec{\mu}_{\text{tot}} \neq \vec{0}$, es. $\text{HCl}, \text{SO}_2, \text{CH}_3\text{Cl}$, acetone). L'estremità $\delta^+$ di una molecola attrae l'estremità $\delta^-$ della molecola vicina. A parità di massa molare, una molecola polare ha punti di fusione ed ebollizione nettamente più alti di una apolare.</li>
  <li><strong>Legame a idrogeno (ponte a idrogeno):</strong> è un caso estremo e direzionale di interazione dipolo-dipolo (intensità circa $5\text{–}10$ volte superiore alle comuni forze dipolo-dipolo, pur restando $\sim 10$ volte più debole di un legame covalente). Si verifica <strong>esclusivamente</strong> quando un atomo di idrogeno è legato covalentemente a uno dei tre elementi più elettronegativi e piccoli: <strong>fluoro ($\text{F}$), ossigeno ($\text{O}$) o azoto ($\text{N}$)</strong>, e interagisce con una coppia solitaria di un altro atomo di $\text{F}$, $\text{O}$ o $\text{N}$ (della stessa o di un'altra molecola). Esempi classici: $\text{H}_2\text{O}$, $\text{HF}$, $\text{NH}_3$, alcoli ($\text{R–OH}$), acidi carbossilici, doppia elica del DNA.</li>
</ol>
<p>Un caso aggiuntivo fondamentale nelle soluzioni è l'interazione <strong>ione–dipolo</strong>, che si stabilisce tra ioni (es. $\text{Na}^+$, $\text{Cl}^-$) e solventi polari (es. $\text{H}_2\text{O}$): è ciò che rende solubili molti sali in acqua.</p>

<h3>3. I quattro grandi tipi di solidi cristallini</h3>
<p>Nel TOLC-I occorre saper distinguere nettamente le proprietà macroscopiche dei quattro tipi di solidi:</p>
<ul>
  <li><strong>Solidi molecolari</strong> (es. ghiaccio $\text{H}_2\text{O}$, zucchero $\text{C}_{12}\text{H}_{22}\text{O}_{11}$, iodio $\text{I}_2$, $\text{CO}_2$ solida): costituiti da molecole tenute insieme da deboli forze intermolecolari $\implies$ bassi punti di fusione, teneri, <strong>non conducono corrente</strong> in nessuno stato.</li>
  <li><strong>Solidi ionici</strong> (es. $\text{NaCl}, \text{CaCO}_3, \text{MgO}$): tenuti insieme da forti attrazioni elettrostatiche tra ioni $\implies$ alti punti di fusione, duri ma fragili, isolanti da solidi ma <strong>conduttori fusi o in soluzione acquosa</strong>.</li>
  <li><strong>Solidi covalenti reticolari (macromolecolari)</strong> (es. <strong>diamante $\text{C}$</strong>, <strong>grafite $\text{C}$</strong>, <strong>silice/quarzo $\text{SiO}_2$</strong>): tutti gli atomi sono uniti in un unico reticolo gigante di forti legami covalenti $\implies$ punti di fusione <strong>altissimi</strong> ($>1600\text{–}3500\,^\circ\text{C}$), durissimi, insolubili in acqua e isolanti elettrici (<em>eccezione celebre: la <strong>grafite</strong></em>, formata da strati planari di esagoni di carbonio con elettroni $\pi$ delocalizzati: è tenera/sfaldabile e <strong>conduce elettricità</strong>!).</li>
  <li><strong>Solidi metallici</strong> (es. $\text{Fe, Cu, Al, Au}$): cationi in mare di elettroni $\implies$ <strong>ottimi conduttori da solidi</strong>, malleabili, duttili, lucenti.</li>
</ul>

<h3>4. Solubilità e regola «il simile scioglie il simile»</h3>
<p>Perché un soluto si sciolga in un solvente, l'energia liberata dalle <strong>nuove interazioni soluto–solvente</strong> deve compensare l'energia spesa per rompere le interazioni soluto–soluto e solvente–solvente. Ciò si riassume nella celebre regola empirica <strong>«il simile scioglie il simile»</strong>:</p>
<ul>
  <li><strong>Solventi polari</strong> (es. acqua, etanolo, ammoniaca liquida) sciolgono bene <strong>soluti polari</strong> (che formano legami a idrogeno o dipolo-dipolo, es. zucchero, etanolo) e <strong>composti ionici</strong> (interazioni ione-dipolo).</li>
  <li><strong>Solventi apolari</strong> (es. esano, benzene, benzina, olio) sciolgono bene <strong>soluti apolari</strong> (grassi, cere, iodio $\text{I}_2$, paraffina).</li>
  <li>Soluti apolari e solventi polari (es. olio e acqua) risultano invece <strong>immiscibili</strong>: si separano in due fasi distinte.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Forze di van der Waals</div>
  <p>Termine ombrello che raggruppa le deboli attrazioni elettrostatiche tra molecole neutre: <strong>forze di London</strong> (dipolo istantaneo–dipolo indotto), interazioni <strong>dipolo–dipolo</strong> e dipolo–dipolo indotto. Spesso si distingue a parte il <strong>legame a idrogeno</strong> perché molto più intenso e direzionale.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Legame a idrogeno</div>
  <p>Interazione intermolecolare (o intramolecolare) fortemente direzionale tra un atomo di idrogeno ($\delta^+$) legato covalentemente a <strong>$\text{F}$, $\text{O}$ o $\text{N}$</strong> e una coppia solitaria presente su un altro atomo di <strong>$\text{F}$, $\text{O}$ o $\text{N}$</strong> ($\delta^-$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Solido covalente reticolare</div>
  <p>Solido cristallino in cui non esistono molecole discrete, ma una rete tridimensionale (o bidimensionale a strati, come nella grafite) di atomi uniti interamente da <strong>legami covalenti</strong>. Fondere un solido reticolare richiede la rottura di veri legami chimici forti.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Tensione superficiale e viscosità</div>
  <p>La <strong>tensione superficiale</strong> è l'energia richiesta per aumentare la superficie di un liquido (nasce dalla risultante verso l'interno delle forze attrattive sulle molecole superficiali). La <strong>viscosità</strong> è la resistenza di un liquido allo scorrimento. Entrambe aumentano al crescere della forza delle interazioni intermolecolari.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Gerarchia orientativa delle energie di interazione (kJ/mol)</div>
  <ul>
    <li><strong>Forze di London:</strong> $0{,}5 \text{ – } 20\text{ kJ/mol}$ (crescono con massa molare / superficie).</li>
    <li><strong>Dipolo–dipolo:</strong> $5 \text{ – } 25\text{ kJ/mol}$.</li>
    <li><strong>Legame a idrogeno:</strong> $10 \text{ – } 40\text{ kJ/mol}$ (massimo per $\text{F–H}\cdots\text{F}$ e $\text{O–H}\cdots\text{O}$).</li>
    <li><strong>Legame ionico / covalente / metallico (riferimento):</strong> $150 \text{ – } 1000\text{ kJ/mol}$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Tipo di solido</th>
        <th>Particelle ai nodi</th>
        <th>Forze da vincere per fondere</th>
        <th>$T_f$ tipica</th>
        <th>Conducibilità elettrica</th>
        <th>Esempi</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Molecolare</strong></td>
        <td>Molecole neutre</td>
        <td>London, dipolo-dipolo, ponte H</td>
        <td>Bassa ($-250$ a $300\,^\circ\text{C}$)</td>
        <td>Isolante (solido e liquido)</td>
        <td>$\text{H}_2\text{O}_{(s)}$, $\text{I}_2$, $\text{CO}_2$, glucosio</td>
      </tr>
      <tr>
        <td><strong>Ionico</strong></td>
        <td>Cationi e anioni</td>
        <td>Attrazioni coulombiane ioniche</td>
        <td>Alta ($400$ a $3000\,^\circ\text{C}$)</td>
        <td>Solo fuso o in soluzione acquosa</td>
        <td>$\text{NaCl}$, $\text{CaF}_2$, $\text{MgO}$</td>
      </tr>
      <tr>
        <td><strong>Covalente reticolare</strong></td>
        <td>Atomi</td>
        <td>Legami covalenti forti</td>
        <td>Altissima ($1600$ a $3800\,^\circ\text{C}$)</td>
        <td>Isolante (<em>eccez.: grafite!</em>)</td>
        <td>Diamante, grafite, $\text{SiO}_2$</td>
      </tr>
      <tr>
        <td><strong>Metallico</strong></td>
        <td>Cationi + mare di $e^-$</td>
        <td>Legame metallico</td>
        <td>Variabile (spesso alta)</td>
        <td>Ottima (solido e fuso)</td>
        <td>$\text{Fe}$, $\text{Cu}$, $\text{Al}$, $\text{Au}$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché l'acqua ($M=18$) bolle a $100\,^\circ\text{C}$ mentre $\text{H}_2\text{S}$ ($M=34$) bolle a $-60\,^\circ\text{C}$?</div>
  <p>Scendendo lungo il gruppo 16, la massa molare e la polarizzabilità degli idruri crescono: infatti $\text{H}_2\text{Te}$ ($-2\,^\circ\text{C}$) bolle a temperatura più alta di $\text{H}_2\text{Se}$ ($-41\,^\circ\text{C}$), che a sua volta bolle sopra $\text{H}_2\text{S}$ ($-60\,^\circ\text{C}$). Estrapolando questo trend delle forze di London, l'acqua dovrebbe bollire attorno a <strong>$-80\,^\circ\text{C}$</strong>! Lo straordinario scarto di circa $180\,^\circ\text{C}$ è dovuto interamente ai <strong>legami a idrogeno</strong>: l'ossigeno è piccolo ed elettronegativo ($3{,}4$), generando legami a idrogeno estesi fino a $4$ per molecola; lo zolfo ($\chi = 2{,}6$, molto più grande) non riesce invece a formare legami a idrogeno efficaci.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché l'olio non si scioglie in acqua (effetto idrofobico)?</div>
  <p>Contrariamente al mito scolastico «l'acqua e l'olio si respingono», tra una molecola apolare di olio e una molecola di acqua esiste comunque una piccola attrazione di London / dipolo-dipolo indotto. Tuttavia, per inserire una molecola apolare tra le molecole d'acqua bisognerebbe <strong>rompere i fortissimi legami a idrogeno</strong> $\text{H}_2\text{O}\cdots\text{H}_2\text{O}$ senza poterli rimpiazzare con interazioni di pari energia. Le molecole d'acqua si riaggregano dunque tra loro escludendo fisicamente quelle dell'olio: è la preferenza energetica dell'acqua per se stessa (e il guadagno entropico delle gabbie d'acqua ordinate) a causare la separazione di fase.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Identificare la forza intermolecolare prevalente</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Indica la forza intermolecolare più intensa che agisce tra molecole uguali di ciascuna delle seguenti sostanze: (a) $\text{CH}_4$; (b) $\text{HCl}$; (c) $\text{NH}_3$; (d) $\text{CO}_2$; (e) $\text{CH}_3\text{OH}$ (metanolo).</p>
    <ol class="step-list">
      <li><strong>(a) $\text{CH}_4$:</strong> molecola apolare $\implies$ solo <strong>forze di London</strong>.</li>
      <li><strong>(b) $\text{HCl}$:</strong> molecola polare, ma $\text{Cl}$ non è $\text{F, O, N}$ $\implies$ <strong>dipolo–dipolo</strong>.</li>
      <li><strong>(c) $\text{NH}_3$:</strong> contiene legami $\text{N–H}$ e coppia solitaria su $\text{N}$ $\implies$ <strong>legame a idrogeno</strong>.</li>
      <li><strong>(d) $\text{CO}_2$:</strong> lineare simmetrica, quindi apolare $\implies$ solo <strong>forze di London</strong>.</li>
      <li><strong>(e) $\text{CH}_3\text{OH}$:</strong> presenta un gruppo ossidrile $\text{–O–H}$ $\implies$ <strong>legame a idrogeno</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Confronto dei punti di ebollizione di molecole a massa molare simile</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Ordina i seguenti composti organici (tutti con massa molare vicina a $44\text{–}46\text{ g/mol}$) in ordine <strong>crescente</strong> di punto di ebollizione: <em>etanolo</em> ($\text{CH}_3\text{CH}_2\text{OH}$, $M=46$), <em>dimetiletere</em> ($\text{CH}_3\text{OCH}_3$, $M=46$), <em>propano</em> ($\text{CH}_3\text{CH}_2\text{CH}_3$, $M=44$).</p>
    <ol class="step-list">
      <li>A parità approssimativa di massa molare, le forze di London sono confrontabili: decidono le interazioni più forti.</li>
      <li><strong>Propano:</strong> idrocarburo apolare $\implies$ solo <em>forze di London</em> ($T_{eb} = -42\,^\circ\text{C}$).</li>
      <li><strong>Dimetiletere:</strong> molecola piegata attorno all'ossigeno, quindi leggermente polare, ma <em>nessun $\text{H}$ è legato a $\text{O}$</em> (niente legame a idrogeno tra molecole uguali!) $\implies$ <em>dipolo–dipolo</em> ($T_{eb} = -24\,^\circ\text{C}$).</li>
      <li><strong>Etanolo:</strong> contiene il gruppo $\text{–OH}$, quindi forma forti <em>legami a idrogeno</em> ($T_{eb} = +78\,^\circ\text{C}$).</li>
      <li>Ordine crescente: <strong>propano $<$ dimetiletere $<$ etanolo</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Prevedere lo stato fisico degli alogeni e l'effetto della massa molare</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> A temperatura e pressione ambiente ($25\,^\circ\text{C}$, $1\text{ atm}$), il fluoro ($\text{F}_2$) e il cloro ($\text{Cl}_2$) sono gas, il bromo ($\text{Br}_2$) è liquido e lo iodio ($\text{I}_2$) è solido. Perché si osserva questa variazione di stato fisico scendendo lungo il gruppo 17?</p>
    <ol class="step-list">
      <li>Tutte le molecole $\text{X}_2$ sono biatomiche omonucleari, quindi rigorosamente <strong>apolari</strong> ($\Delta\chi = 0$).</li>
      <li>Le uniche forze intermolecolari possibili sono le <strong>forze di dispersione di London</strong>.</li>
      <li>Scendendo lungo il gruppo 17 ($\text{F} \to \text{Cl} \to \text{Br} \to \text{I}$), il numero di elettroni, il raggio atomico e la massa molare crescono drasticamente ($38 \to 71 \to 160 \to 254\text{ g/mol}$). La nube elettronica diventa sempre più grande e deformabile (<strong>maggiore polarizzabilità</strong>).</li>
      <li>Di conseguenza le forze di London diventano progressivamente più intense, innalzando i punti di fusione ed ebollizione fino a rendere il bromo liquido e lo iodio solido a $25\,^\circ\text{C}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 220" width="720" height="220" role="img" aria-label="Scala comparativa delle intensità relative tra forze di London, dipolo-dipolo, legame a idrogeno e legami chimici forti">
    <!-- Title -->
    <text x="360" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Scala energetica approssimativa delle interazioni (kJ/mol)</text>

    <!-- Baseline -->
    <line x1="65" y1="180" x2="670" y2="180" stroke="#c9d1d9" stroke-width="1.8"></line>

    <!-- Bars (log-like visual scale for clarity) -->
    <!-- London -->
    <rect x="92" y="148" width="90" height="32" rx="4" fill="rgba(154,164,178,0.28)" stroke="#9aa4b2" stroke-width="1.8"></rect>
    <text x="137" y="140" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#9aa4b2" text-anchor="middle">~1–20</text>
    <text x="137" y="200" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#e6edf3" text-anchor="middle">London</text>
    <text x="137" y="213" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">(tutte / apolari)</text>

    <!-- Dipole-dipole -->
    <rect x="218" y="128" width="90" height="52" rx="4" fill="rgba(57,197,207,0.25)" stroke="#39c5cf" stroke-width="1.8"></rect>
    <text x="263" y="120" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#39c5cf" text-anchor="middle">~5–25</text>
    <text x="263" y="200" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#e6edf3" text-anchor="middle">Dipolo-dipolo</text>
    <text x="263" y="213" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">(molecole polari)</text>

    <!-- Hydrogen bond -->
    <rect x="344" y="102" width="90" height="78" rx="4" fill="rgba(88,166,255,0.26)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="389" y="94" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">~10–40</text>
    <text x="389" y="200" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#e6edf3" text-anchor="middle">Legame a H</text>
    <text x="389" y="213" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">(H con F, O, N)</text>

    <!-- Dividing line -->
    <line x1="464" y1="45" x2="464" y2="180" stroke="#e3b341" stroke-width="1.5" stroke-dasharray="5,4"></line>
    <text x="263" y="54" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#39c5cf" text-anchor="middle">← Intermolecolari (proprietà fisiche)</text>
    <text x="572" y="54" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">Intramolecolari (chimici) →</text>

    <!-- Covalent -->
    <rect x="492" y="70" width="76" height="110" rx="4" fill="rgba(227,179,65,0.25)" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="530" y="64" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#e3b341" text-anchor="middle">~150–1000</text>
    <text x="530" y="200" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#e6edf3" text-anchor="middle">Covalente</text>

    <!-- Ionic -->
    <rect x="582" y="62" width="76" height="118" rx="4" fill="rgba(247,129,102,0.25)" stroke="#f78166" stroke-width="1.8"></rect>
    <text x="620" y="130" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Ret.</text>
    <text x="620" y="200" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#e6edf3" text-anchor="middle">Ionico</text>
    <text x="620" y="213" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">(~400–4000)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Confronto visivo (scala non lineare) tra forze intermolecolari deboli e legami chimici forti. Il legame a idrogeno è la più intensa tra le forze intermolecolari, ma resta oltre $10$ volte più debole di un legame covalente $\text{O–H}$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 225" width="720" height="225" role="img" aria-label="Grafico dei punti di ebollizione degli idruri dei gruppi 14 e 16 per evidenziare l'anomalia di H2O dovuta al legame a idrogeno">
    <!-- Grid -->
    <g stroke="#30363d" stroke-width="1" stroke-dasharray="4,4">
      <line x1="90" y1="45" x2="660" y2="45"></line>
      <line x1="90" y1="95" x2="660" y2="95"></line>
      <line x1="90" y1="145" x2="660" y2="145"></line>
      <line x1="90" y1="190" x2="660" y2="190"></line>
    </g>

    <!-- Axes -->
    <line x1="90" y1="195" x2="665" y2="195" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="90" y1="195" x2="90" y2="28" stroke="#c9d1d9" stroke-width="2"></line>

    <!-- Y labels (temp from -160 to +100) -->
    <text x="80" y="49" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="end">+100 °C</text>
    <text x="80" y="99" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="end">0 °C</text>
    <text x="80" y="149" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="end">-100 °C</text>
    <text x="80" y="193" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="end">-180 °C</text>

    <!-- X period labels -->
    <g font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#e6edf3" text-anchor="middle">
      <text x="175" y="214">Periodo 2</text>
      <text x="330" y="214">Periodo 3</text>
      <text x="485" y="214">Periodo 4</text>
      <text x="625" y="214">Periodo 5</text>
    </g>

    <!-- Group 14 curve (CH4, SiH4, GeH4, SnH4) -->
    <polyline points="175,176 330,151 485,139 625,121" fill="none" stroke="#9aa4b2" stroke-width="2.4"></polyline>
    <g fill="#9aa4b2">
      <circle cx="175" cy="176" r="5"></circle>
      <circle cx="330" cy="151" r="5"></circle>
      <circle cx="485" cy="139" r="5"></circle>
      <circle cx="625" cy="121" r="5"></circle>
    </g>
    <g font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">
      <text x="175" y="190">CH₄ (-162°)</text>
      <text x="330" y="168">SiH₄</text>
      <text x="485" y="156">GeH₄</text>
      <text x="625" y="138">SnH₄</text>
    </g>

    <!-- Group 16 expected dashed line to H2O -->
    <line x1="175" y1="138" x2="330" y2="125" stroke="#58a6ff" stroke-width="1.8" stroke-dasharray="5,4"></line>
    <circle cx="175" cy="138" r="4.5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></circle>
    <text x="165" y="134" font-family="system-ui, sans-serif" font-size="9.5" fill="#58a6ff" text-anchor="end">atteso ~ -80°</text>

    <!-- Group 16 real curve (H2O, H2S, H2Se, H2Te) -->
    <polyline points="175,45 330,125 485,115 625,96" fill="none" stroke="#58a6ff" stroke-width="2.8"></polyline>
    <g fill="#58a6ff">
      <circle cx="175" cy="45" r="6" fill="#f78166"></circle>
      <circle cx="330" cy="125" r="5"></circle>
      <circle cx="485" cy="115" r="5"></circle>
      <circle cx="625" cy="96" r="5"></circle>
    </g>
    <text x="190" y="42" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166">H₂O (+100 °C)</text>
    <g font-family="ui-monospace, monospace" font-size="10.5" fill="#58a6ff" text-anchor="middle">
      <text x="330" y="116">H₂S (-60°)</text>
      <text x="485" y="106">H₂Se</text>
      <text x="625" y="87">H₂Te (-2°)</text>
    </g>

    <!-- Vertical jump arrow showing H-bond boost -->
    <line x1="175" y1="131" x2="175" y2="55" stroke="#f78166" stroke-width="1.8" stroke-dasharray="3,2"></line>
    <text x="183" y="96" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166">≈ +180 °C per legami a H!</text>

    <!-- Legend -->
    <text x="645" y="42" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#58a6ff" text-anchor="end">Gruppo 16 (H₂X)</text>
    <text x="645" y="58" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#9aa4b2" text-anchor="end">Gruppo 14 (XH₄, solo London)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Punti di ebollizione degli idruri dei gruppi 14 e 16: senza legami a idrogeno il punto di ebollizione cresce regolarmente con la massa (gruppo 14). L'anomalia enorme di $\text{H}_2\text{O}$ (analoga a $\text{HF}$ e $\text{NH}_3$) è il marchio di fabbrica del legame a idrogeno.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Credere che il legame a idrogeno si formi in ogni molecola contenente idrogeno</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il metano ($\text{CH}_4$) e l'acido cloridrico ($\text{HCl}$) formano legami a idrogeno».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il legame a idrogeno richiede che l'idrogeno sia legato a uno dei soli tre atomi molto piccoli ed elettronegativi: <strong>$\text{F}$, $\text{O}$ oppure $\text{N}$</strong>. Carbonio e cloro non soddisfano questo requisito.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla la presenza di legami diretti $\text{F–H}$, $\text{O–H}$ oppure $\text{N–H}$ (regola mnemonica «<strong>FON</strong>»).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere il legame covalente $\text{O–H}$ interno con il legame a idrogeno</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Nell'ebollizione dell'acqua si rompono i legami covalenti tra ossigeno e idrogeno».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il legame covalente $\text{O–H}$ è un legame intramolecolare fortissimo ($\sim 463\text{ kJ/mol}$). Romperlo significherebbe scindere chimicamente l'acqua in $\text{H}_2$ e $\text{O}_2$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> nei passaggi di stato di sostanze molecolari si vincono <em>solo</em> le forze intermolecolari (nell'acqua, i legami a idrogeno $\text{O–H}\cdots\text{O}$ tra molecole vicine).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare che la grafite è un eccezionale conduttore elettrico</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Diamante e grafite sono entrambi formati solo da carbonio covalente, quindi sono entrambi isolanti elettrici».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nel diamante ogni $\text{C}$ è ibridato $sp^3$ e tutti gli elettroni sono bloccati in legami $\sigma$. Nella grafite ogni $\text{C}$ è ibridato $sp^2$ formando fogli planari con elettroni $\pi$ <strong>delocalizzati</strong> liberi di scorrere lungo i piani.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la grafite è l'esempio classico di solido covalente reticolare <strong>conduttore di elettricità</strong> (usata infatti per elettrodi e spazzole).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare che le molecole apolari pesanti possono essere solide</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Le forze di London sono debolissime, quindi tutte le sostanze apolari sono gas a temperatura ambiente».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le forze di London sono additive e crescono molto con il numero di elettroni e la superficie molecolare. Molecole apolari grandi come $\text{I}_2$ o gli idrocarburi a lunga catena (paraffina, cere) hanno forze di London complessive molto elevate.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> valuta sempre sia il <em>tipo</em> di forza intermolecolare sia la <em>massa molare</em> (e la ramificazione) prima di decidere lo stato fisico.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Forze intermolecolari:</strong> determinano le proprietà fisiche dei composti molecolari senza alterare i legami chimici interni.</li>
    <li><strong>Scala di intensità (a parità di massa):</strong> London (tutte/apolari, crescono con massa e linearità) $<$ dipolo-dipolo (polari) $<$ legame a idrogeno ($\text{H}$ legato a <strong>$\text{F, O, N}$</strong>).</li>
    <li><strong>Quattro tipi di solidi:</strong> molecolari ($T_f$ bassa, isolanti); ionici ($T_f$ alta, fragili, conduttori fusi/in soluzione); covalenti reticolari ($T_f$ altissima, duri, isolanti tranne la <em>grafite</em>); metallici (conduttori da solidi, malleabili).</li>
    <li><strong>Solubilità:</strong> vale «il simile scioglie il simile»: solventi polari sciolgono soluti polari e ioni (interazione ione–dipolo); solventi apolari sciolgono soluti apolari.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Indica per ciascuna delle seguenti sostanze se tra le sue molecole allo stato liquido si formano <strong>legami a idrogeno</strong>: (a) $\text{HF}$; (b) $\text{H}_2\text{S}$; (c) $\text{NH}_3$; (d) $\text{CCl}_4$; (e) $\text{CH}_3\text{COOH}$ (acido acetico).</p>`,
      answer: String.raw`Sì: (a), (c), (e). No: (b), (d).`,
      solution: String.raw`
<ul>
  <li><strong>(a) $\text{HF}$:</strong> <strong>sì</strong> ($\text{H}$ legato a $\text{F}$).</li>
  <li><strong>(b) $\text{H}_2\text{S}$:</strong> <strong>no</strong> ($\text{S}$ non appartiene alla terna $\text{F, O, N}$; solo dipolo-dipolo).</li>
  <li><strong>(c) $\text{NH}_3$:</strong> <strong>sì</strong> ($\text{H}$ legato a $\text{N}$).</li>
  <li><strong>(d) $\text{CCl}_4$:</strong> <strong>no</strong> (non ha idrogeno ed è apolare; solo forze di London).</li>
  <li><strong>(e) $\text{CH}_3\text{COOH}$:</strong> <strong>sì</strong> (contiene il gruppo carbossilico $\text{–COOH}$ con legame $\text{O–H}$).</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Classifica i seguenti solidi come <strong>molecolari</strong>, <strong>ionici</strong>, <strong>covalenti reticolari</strong> o <strong>metallici</strong>: (a) quarzo ($\text{SiO}_2$); (b) rame ($\text{Cu}$); (c) ghiaccio secco ($\text{CO}_2$); (d) carbonato di calcio ($\text{CaCO}_3$); (e) saccarosio ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$).</p>`,
      answer: String.raw`(a) covalente reticolare; (b) metallico; (c) molecolare; (d) ionico; (e) molecolare.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $\text{SiO}_2$:</strong> reticolo tridimensionale continuo di legami covalenti $\text{Si–O}$ $\implies$ <strong>covalente reticolare</strong>.</li>
  <li><strong>(b) $\text{Cu}$:</strong> elemento metallico $\implies$ <strong>metallico</strong>.</li>
  <li><strong>(c) $\text{CO}_2$ solida:</strong> molecole apolari unite da forze di London $\implies$ <strong>molecolare</strong>.</li>
  <li><strong>(d) $\text{CaCO}_3$:</strong> ioni $\text{Ca}^{2+}$ e $\text{CO}_3^{2-}$ $\implies$ <strong>ionico</strong>.</li>
  <li><strong>(e) Saccarosio:</strong> molecole organiche unite da legami a idrogeno $\implies$ <strong>molecolare</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Spiega perché il <strong>pentano</strong> lineare ($\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{CH}_3$, $T_{eb}=36\,^\circ\text{C}$) ha un punto di ebollizione più alto del suo isomero ramificato <strong>neopentano</strong> ($\text{C(CH}_3)_4$, $T_{eb}=9{,}5\,^\circ\text{C}$), pur avendo esattamente la stessa formula molecolare $\text{C}_5\text{H}_{12}$.</p>`,
      answer: String.raw`Il pentano lineare ha maggiore superficie di contatto tra le molecole, quindi forze di London più intense.`,
      solution: String.raw`
<ol>
  <li>Entrambe le molecole sono idrocarburi apolari con la stessa massa molare ($72\text{ g/mol}$): agiscono solo <strong>forze di dispersione di London</strong>.</li>
  <li>Il <strong>pentano</strong> ha una forma allungata a catena che consente un'ampia <strong>superficie di contatto</strong> tra molecole adiacenti, massimizzando le attrazioni di London.</li>
  <li>Il <strong>neopentano</strong> ha una forma quasi sferica: la superficie esterna di contatto tra due sfere è minima, quindi le forze di London sono più deboli ed è sufficiente meno energia termica ($9{,}5\,^\circ\text{C}$ invece di $36\,^\circ\text{C}$) per farlo bollire.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Devi prevedere in quale solvente — <strong>acqua ($\text{H}_2\text{O}$)</strong> oppure <strong>esano ($\text{C}_6\text{H}_{14}$, apolare)</strong> — si scioglie meglio ciascuno dei seguenti soluti: (a) iodio ($\text{I}_2$); (b) nitrato di sodio ($\text{NaNO}_3$); (c) etanolo ($\text{C}_2\text{H}_5\text{OH}$); (d) cera di paraffina ($\text{C}_{25}\text{H}_{52}$). Motiva ogni scelta.</p>`,
      answer: String.raw`(a) esano; (b) acqua; (c) acqua (miscibile in ogni rapporto); (d) esano.`,
      solution: String.raw`
<p>Applichiamo il principio «il simile scioglie il simile»:</p>
<ul>
  <li><strong>(a) $\text{I}_2$ (apolare):</strong> si scioglie bene in <strong>esano</strong> (forze di London compatibili); pochissimo solubile in acqua.</li>
  <li><strong>(b) $\text{NaNO}_3$ (ionico):</strong> si scioglie in <strong>acqua</strong> grazie alle forti interazioni ione–dipolo.</li>
  <li><strong>(c) $\text{C}_2\text{H}_5\text{OH}$ (polare con gruppo $\text{–OH}$):</strong> forma legami a idrogeno con l'<strong>acqua</strong> (è miscibile in tutte le proporzioni).</li>
  <li><strong>(d) $\text{C}_{25}\text{H}_{52}$ (idrocarburo apolare):</strong> solubile in <strong>esano</strong>, completamente insolubile in acqua.</li>
</ul>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti sostanze solide presenta il <strong>punto di fusione più elevato</strong> a pressione atmosferica?</p>`,
      options: [
        { label: "A", text: String.raw`Ghiaccio ($\text{H}_2\text{O}$)` },
        { label: "B", text: String.raw`Iodio ($\text{I}_2$)` },
        { label: "C", text: String.raw`Biossido di silicio / quarzo ($\text{SiO}_2$)` },
        { label: "D", text: String.raw`Ghiaccio secco ($\text{CO}_2$)` },
        { label: "E", text: String.raw`Glucosio ($\text{C}_6\text{H}_{12}\text{O}_6$)` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Il quarzo ($\text{SiO}_2$) è un <strong>solido covalente reticolare</strong> in cui ogni atomo di silicio è legato covalentemente a quattro ossigeni in una rete tridimensionale continua: per fonderlo occorre rompere veri legami covalenti forti ($T_f \approx 1710\,^\circ\text{C}$). Tutte le altre quattro opzioni sono solidi molecolari che fondono (o sublimano) rompendo soltanto deboli forze intermolecolari.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\text{H}_2\text{O}$):</strong> fonde a $0\,^\circ\text{C}$ (legami a idrogeno).</li>
    <li><strong>B ($\text{I}_2$):</strong> fonde a $114\,^\circ\text{C}$ (forze di London).</li>
    <li><strong>D ($\text{CO}_2$):</strong> sublima a $-78{,}5\,^\circ\text{C}$ (forze di London).</li>
    <li><strong>E (Glucosio):</strong> fonde intorno a $146\,^\circ\text{C}$ (legami a idrogeno).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Perché il punto di ebollizione di $\text{HF}$ ($+19{,}5\,^\circ\text{C}$) è drasticamente superiore a quello di $\text{HCl}$ ($-85\,^\circ\text{C}$), pur avendo $\text{HCl}$ una massa molare quasi doppia rispetto a $\text{HF}$?</p>`,
      options: [
        { label: "A", text: String.raw`Perché $\text{HF}$ è un composto ionico mentre $\text{HCl}$ è molecolare` },
        { label: "B", text: String.raw`Perché tra le molecole di $\text{HF}$ si formano legami a idrogeno molto intensi, assenti tra le molecole di $\text{HCl}$` },
        { label: "C", text: String.raw`Perché $\text{HCl}$ è una molecola apolare mentre $\text{HF}$ è polare` },
        { label: "D", text: String.raw`Perché il legame covalente interno $\text{H–F}$ è più debole di $\text{H–Cl}$` },
        { label: "E", text: String.raw`Perché il cloro ha elettronegatività maggiore del fluoro` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Il fluoro ($\chi = 4{,}0$) è estremamente piccolo ed elettronegativo, quindi forma tra molecole vicine di $\text{HF}$ forti <strong>legami a idrogeno</strong> ($\text{F–H}\cdots\text{F}$). Il cloro ($\chi = 3{,}0$), oltre a essere meno elettronegativo, ha un raggio atomico molto più grande e forma solo normali interazioni dipolo-dipolo, molto più deboli nonostante la maggiore massa molare.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> entrambi $\text{HF}$ e $\text{HCl}$ sono gas/liquidi molecolari covalenti polari (non solidi ionici).</li>
    <li><strong>C:</strong> $\text{HCl}$ è polare ($\Delta\chi = 0{,}8$).</li>
    <li><strong>D:</strong> l'energia del legame interno $\text{H–F}$ è maggiore (non minore) di $\text{H–Cl}$, e comunque l'ebollizione non rompe legami covalenti.</li>
    <li><strong>E:</strong> falso; il fluoro è l'elemento più elettronegativo della tavola periodica.</li>
  </ul>
</div>
`
    }
  ]
};
