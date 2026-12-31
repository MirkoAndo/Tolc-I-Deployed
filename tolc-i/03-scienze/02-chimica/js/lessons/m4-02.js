window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-02"] = {
  id: "m4-02",
  sections: {
    intro: String.raw`
<p>Acidi e basi sono tra le specie chimiche più presenti sia nelle domande teoriche sia negli esercizi numerici del TOLC-I. Questa lezione costruisce una comprensione limpida dei <strong>sistemi acido-base</strong>, dalle definizioni storiche fino al concetto moderno di <strong>coppia coniugata</strong>, alla distinzione tra <strong>forza e concentrazione</strong> e alle reazioni di <strong>neutralizzazione</strong>.</p>
<p>Queste basi concettuali sono indispensabili per affrontare nella lezione successiva (4.3) la scala logaritmica del pH e i calcoli di pH e pOH.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Confrontare le tre teorie acido-base: <strong>Arrhenius</strong>, <strong>Brønsted–Lowry</strong> e cenni a <strong>Lewis</strong>, comprendendo perché ciascuna estende la precedente.</li>
  <li>Individuare rapidamente <strong>coppie acido–base coniugate</strong> e riconoscere le <strong>specie anfotere</strong> (come $\text{H}_2\text{O}$ e $\text{HCO}_3^-$).</li>
  <li>Distinguere gli <strong>acidi e le basi forti</strong> dai <strong>deboli</strong>, senza confondere mai la <em>forza</em> di un acido con la sua <em>concentrazione</em>.</li>
  <li>Scrivere e bilanciare reazioni di <strong>neutralizzazione</strong> e prevedere qualitativamente il carattere acido, basico o neutro di un sale in acqua (<strong>idrolisi salina</strong>), con cenni alle <strong>soluzioni tampone</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m2-01">2.1</a> e <a href="#lesson/m2-04">2.4</a> si richiamano gli elettroliti e la natura polare dell'acqua; da <a href="#lesson/m3-01">3.1</a> e <a href="#lesson/m3-02">3.2</a> le classi di composti (idracidi, ossiacidi, idrossidi, sali) e il bilanciamento; da <a href="#lesson/m4-01">4.1</a> il concetto di molarità e dissociazione completa vs parziale.</p>
`,
    theory: String.raw`
<h3>1. Le tre teorie acido-base in ordine di generalità</h3>
<ul>
  <li><strong>Teoria di Arrhenius (1887 — valida solo in soluzione acquosa):</strong>
    <ul>
      <li>Un <strong>acido</strong> è una sostanza che in acqua si dissocia/ionizza liberando ioni idrogeno <strong>$\text{H}^+$</strong> (es. $\text{HCl} \to \text{H}^+ + \text{Cl}^-$).</li>
      <li>Una <strong>base</strong> è una sostanza che in acqua si dissocia liberando ioni idrossido <strong>$\text{OH}^-$</strong> (es. $\text{NaOH} \to \text{Na}^+ + \text{OH}^-$).</li>
      <li><em>Limite importante:</em> non riesce a spiegare perché l'ammoniaca ($\text{NH}_3$), che non contiene gruppi $\text{OH}$, sia una base!</li>
    </ul>
  </li>
  <li><strong>Teoria di Brønsted–Lowry (1923 — la più usata nel TOLC-I):</strong>
    <ul>
      <li>Un <strong>acido</strong> è un <strong>donatore di protoni ($\text{H}^+$)</strong>.</li>
      <li>Una <strong>base</strong> è un <strong>accettore di protoni ($\text{H}^+$)</strong> (deve possedere almeno una coppia elettronica solitaria per legare $\text{H}^+$ tramite un legame dativo!).</li>
      <li>Così si spiega perfettamente il comportamento basico dell'ammoniaca in acqua: $\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$, dove $\text{NH}_3$ accetta un protone dall'acqua (che funge da acido!).</li>
      <li>In acqua lo ione $\text{H}^+$ nudo non esiste libero, ma si lega subito a una molecola di $\text{H}_2\text{O}$ formando lo <strong>ione idronio $\text{H}_3\text{O}^+$</strong>.</li>
    </ul>
  </li>
  <li><strong>Teoria di Lewis (1923 — la più generale):</strong>
    <ul>
      <li>Un <strong>acido di Lewis</strong> è un <strong>accettore di una coppia di elettroni</strong> (specie elettrofila con orbitale vuoto, es. $\text{H}^+$, $\text{BF}_3$, $\text{AlCl}_3$, cationi metallici $\text{Fe}^{3+}$).</li>
      <li>Una <strong>base di Lewis</strong> è un <strong>donatore di una coppia di elettroni</strong> (specie nucleofila con doppietto solitario, es. $\text{NH}_3, \text{OH}^-, \text{H}_2\text{O}, \text{Cl}^-$).</li>
    </ul>
  </li>
</ul>

<h3>2. Coppie acido-base coniugate e specie anfotere</h3>
<p>Secondo Brønsted–Lowry, ogni reazione acido-base è un <strong>trasferimento di protoni</strong> che coinvolge sempre <strong>due coppie coniugate</strong>. Quando un acido $\text{HA}$ cede un protone $\text{H}^+$, si trasforma nella sua <strong>base coniugata $\text{A}^-$</strong>; quando una base $\text{B}$ acquista un protone $\text{H}^+$, si trasforma nel suo <strong>acido coniugato $\text{BH}^+$</strong>:</p>
$$\underbrace{\text{HA}}_{\text{acido 1}} + \underbrace{\text{B}}_{\text{base 2}} \rightleftharpoons \underbrace{\text{A}^-}_{\text{base coniug. 1}} + \underbrace{\text{BH}^+}_{\text{acido coniug. 2}}.$$
<p><em>Regola istantanea per riconoscere una coppia coniugata:</em> le due formule devono differire di <strong>esattamente un solo protone ($\text{H}^+$)</strong>! Attenzione: $\text{H}_2\text{SO}_4$ e $\text{SO}_4^{2-}$ <em>non</em> sono una coppia coniugata (differiscono di $2\ \text{H}^+$!); le coppie corrette sono $\text{H}_2\text{SO}_4 / \text{HSO}_4^-$ e $\text{HSO}_4^- / \text{SO}_4^{2-}$.</p>
<p>Una specie chimica capace di comportarsi <strong>sia da acido sia da base</strong> a seconda dell'interlocutore si dice <strong>anfotera</strong> (o <em>anfiprotica</em> secondo Brønsted–Lowry). Gli esempi più importanti sono l'acqua ($\text{H}_2\text{O}$), lo ione bicarbonato ($\text{HCO}_3^-$), lo ione idrogenosolfato ($\text{HSO}_4^-$), gli ioni diidrogenofosfato e idrogenofosfato ($\text{H}_2\text{PO}_4^-, \text{HPO}_4^{2-}$) e alcuni idrossidi metallici come $\text{Al(OH)}_3$ e $\text{Zn(OH)}_2$.</p>

<h3>3. Forza degli acidi e delle basi vs concentrazione</h3>
<p>La <strong>forza</strong> di un acido o di una base dipende dalla sua tendenza a ionizzarsi in acqua (cioè dal valore della costante di equilibrio $K_a$ o $K_b$), <strong>non</strong> dalla sua molarità!</p>
<ul>
  <li><strong>Acidi forti ($K_a \gg 1$, ionizzazione completa $100\%$):</strong> memorizza i principali $6$: <strong>$\text{HCl}, \text{HBr}, \text{HI}, \text{HNO}_3, \text{HClO}_4$</strong> e la prima dissociazione di <strong>$\text{H}_2\text{SO}_4$</strong>.</li>
  <li><strong>Acidi deboli ($K_a \ll 1$, ionizzazione parziale):</strong> tutti gli altri! Tra i più comuni: $\text{HF}$, $\text{CH}_3\text{COOH}$ (acido acetico), $\text{H}_2\text{CO}_3$ (carbonico), $\text{H}_3\text{PO}_4$ (fosforico), $\text{H}_2\text{S}$, $\text{HCN}$.</li>
  <li><strong>Basi forti (dissociazione completa $100\%$):</strong> idrossidi dei metalli alcalini (<strong>$\text{LiOH}, \text{NaOH}, \text{KOH}$</strong>) e dei metalli alcalino-terrosi pesanti (<strong>$\text{Ca(OH)}_2, \text{Sr(OH)}_2, \text{Ba(OH)}_2$</strong>).</li>
  <li><strong>Basi deboli:</strong> ammoniaca ($\text{NH}_3$) e ammine organiche ($\text{R–NH}_2$).</li>
</ul>
<p><strong>Relazione inversa tra coniugati:</strong> più un acido è <em>forte</em>, più la sua base coniugata è <em>debole</em> (es. $\text{HCl}$ fortissimo $\implies \text{Cl}^-$ base coniugata del tutto trascurabile/neutra). Viceversa, un acido debole (es. $\text{CH}_3\text{COOH}$) ha una base coniugata apprezzabilmente basica ($\text{CH}_3\text{COO}^-$).</p>

<h3>4. Neutralizzazione, idrolisi salina e soluzioni tampone</h3>
<p>La reazione tra un acido e una base si chiama <strong>neutralizzazione</strong> e produce un sale e acqua (es. $\text{HCl} + \text{NaOH} \longrightarrow \text{NaCl} + \text{H}_2\text{O}$). L'equazione ionica netta tra qualsiasi acido forte e base forte è sempre: $\mathbf{\text{H}_3\text{O}^+ + \text{OH}^- \longrightarrow 2\,\text{H}_2\text{O}}$.</p>
<p>Attenzione però: la soluzione ottenuta sciogliendo un <strong>sale</strong> in acqua <em>non è sempre neutra</em> ($\text{pH} = 7$)! A causa dell'<strong>idrolisi salina</strong> (reazione degli ioni del sale con l'acqua), vale una regola immediata e preziosissima:</p>
<ul>
  <li>Sale da <strong>acido forte + base forte</strong> (es. $\text{NaCl}, \text{KNO}_3$) $\implies$ soluzione <strong>neutra</strong> ($\text{pH} = 7$).</li>
  <li>Sale da <strong>acido forte + base debole</strong> (es. $\text{NH}_4\text{Cl}$) $\implies$ soluzione <strong>acida</strong> ($\text{pH} < 7$, perché $\text{NH}_4^+$ cede $\text{H}^+$ all'acqua).</li>
  <li>Sale da <strong>acido debole + base forte</strong> (es. $\text{CH}_3\text{COONa}$, $\text{NaHCO}_3$, $\text{K}_2\text{CO}_3$) $\implies$ soluzione <strong>basica</strong> ($\text{pH} > 7$, perché l'anione strappa $\text{H}^+$ all'acqua).</li>
</ul>
<p>Infine, una <strong>soluzione tampone</strong> è una miscela contenente concentrazioni comparabili di un <strong>acido debole e della sua base coniugata</strong> (es. $\text{CH}_3\text{COOH} + \text{CH}_3\text{COONa}$, oppure nel sangue umano il tampone $\text{H}_2\text{CO}_3 / \text{HCO}_3^-$), capace di <em>opporsi a brusche variazioni di pH</em> in seguito a piccole aggiunte di acidi o basi forti.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Acido e base secondo Brønsted–Lowry</div>
  <p>Un <strong>acido</strong> è una specie chimica in grado di cedere uno ione $\text{H}^+$ (protone); una <strong>base</strong> è una specie chimica in grado di accettare uno ione $\text{H}^+$. Ogni trasferimento protonico collega due <strong>coppie coniugate</strong> che differiscono di un solo $\text{H}^+$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Specie anfotera (anfiprotica)</div>
  <p>Sostanza in grado di comportarsi sia come acido (cedendo $\text{H}^+$) sia come base (accettando $\text{H}^+$) a seconda della specie con cui reagisce. Esempio: $\text{HCO}_3^-$ può diventare $\text{CO}_3^{2-}$ (come acido) oppure $\text{H}_2\text{CO}_3$ (come base).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Acido / base poliprotico</div>
  <p>Acido capace di cedere più di un protone per molecola (es. $\text{H}_2\text{SO}_4$ diprotico, $\text{H}_3\text{PO}_4$ triprotico). Le costanti di dissociazione successive decrescono sempre rapidamente: $K_{a1} \gg K_{a2} \gg K_{a3}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Soluzione tampone</div>
  <p>Soluzione acquosa costituita da un acido debole e dal suo sale (base coniugata) — oppure da una base debole e dal suo acido coniugato — che mantiene il pH pressoché costante a seguito di modeste aggiunte di acido forte, base forte o diluizione.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Costante di dissociazione acida ($K_a$), basica ($K_b$) e relazione coniugata</div>
  <p>Per un acido debole generico $\text{HA} + \text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + \text{A}^-$ e per una base debole $\text{B} + \text{H}_2\text{O} \rightleftharpoons \text{BH}^+ + \text{OH}^-$:</p>
  $$K_a = \frac{[\text{H}_3\text{O}^+][\text{A}^-]}{[\text{HA}]} \qquad\quad K_b = \frac{[\text{BH}^+][\text{OH}^-]}{[\text{B}]} \qquad\quad K_a \cdot K_b = K_w = 10^{-14} \ (\text{a } 25\,^\circ\text{C})$$
  <p>Dalla relazione $K_a \cdot K_b = 10^{-14}$ segue matematicamente che <strong>più $K_a$ è grande, più $K_b$ della base coniugata è piccola</strong>!</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Teoria</th>
        <th>Definizione di Acido</th>
        <th>Definizione di Base</th>
        <th>Ambito di validità</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Arrhenius</strong></td>
        <td>Libera ioni $\text{H}^+$ in acqua</td>
        <td>Libera ioni $\text{OH}^-$ in acqua</td>
        <td>Solo soluzioni acquose (no $\text{NH}_3$)</td>
      </tr>
      <tr>
        <td><strong>Brønsted–Lowry</strong></td>
        <td>Dona protoni ($\text{H}^+$)</td>
        <td>Accetta protoni ($\text{H}^+$)</td>
        <td>Qualsiasi solvente (include $\text{NH}_3$ e anfoteri)</td>
      </tr>
      <tr>
        <td><strong>Lewis</strong></td>
        <td>Accetta una coppia di $e^-$</td>
        <td>Dona una coppia di $e^-$</td>
        <td>Più generale (anche senza $\text{H}$, es. $\text{BF}_3$)</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Origine del sale</th>
        <th>Ione che dà idrolisi</th>
        <th>pH atteso a $25\,^\circ\text{C}$</th>
        <th>Esempi tipici</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Acido forte + Base forte</td>
        <td>Nessuno</td>
        <td><strong>Neutro ($\text{pH} = 7$)</strong></td>
        <td>$\text{NaCl}$, $\text{KNO}_3$, $\text{BaCl}_2$</td>
      </tr>
      <tr>
        <td>Acido forte + Base debole</td>
        <td>Catione (acido coniugato)</td>
        <td><strong>Acido ($\text{pH} < 7$)</strong></td>
        <td>$\text{NH}_4\text{Cl}$, $\text{NH}_4\text{NO}_3$</td>
      </tr>
      <tr>
        <td>Acido debole + Base forte</td>
        <td>Anione (base coniugata)</td>
        <td><strong>Basico ($\text{pH} > 7$)</strong></td>
        <td>$\text{CH}_3\text{COONa}$, $\text{Na}_2\text{CO}_3$, $\text{KCN}$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché la soluzione di $\text{CH}_3\text{COONa}$ è basica?</div>
  <p>L'acetato di sodio è un sale solubile che in acqua si dissocia completamente: $\text{CH}_3\text{COONa} \to \text{Na}^+ + \text{CH}_3\text{COO}^-$. Lo ione $\text{Na}^+$ deriva da una base forte ($\text{NaOH}$), quindi è uno <em>spettatore</em> e non reagisce con l'acqua. Lo ione acetato $\text{CH}_3\text{COO}^-$ è invece la base coniugata di un acido <em>debole</em> ($\text{CH}_3\text{COOH}$), perciò subisce idrolisi strappando un protone all'acqua:</p>
  $$\text{CH}_3\text{COO}^- + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COOH} + \mathbf{\text{OH}^-}.$$
  <p>La produzione di ioni $\text{OH}^-$ rende la soluzione chiaramente <strong>basica ($\text{pH} > 7$)</strong>! È la forza del genitore «forte» ($\text{NaOH}$) a «vincere» sul genitore «debole» ($\text{CH}_3\text{COOH}$), regola mnemonica infallibile nel TOLC-I.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché $\text{NH}_3$ e $\text{BF}_3$ reagiscono pur senza scambiare $\text{H}^+$?</div>
  <p>L'ammoniaca possiede una coppia elettronica solitaria sull'azoto, mentre il trifluoruro di boro ($\text{BF}_3$) ha un ottetto incompleto (solo $6\ e^-$, un orbitale $p$ vuoto sul boro). Non ci sono protoni trasferibili: la reazione $\text{H}_3\text{N: } + \text{BF}_3 \longrightarrow \text{H}_3\text{N}\to\text{BF}_3$ forma un legame covalente dativo. È spiegabile solo con la <strong>teoria di Lewis</strong> ($\text{NH}_3$ = base di Lewis; $\text{BF}_3$ = acido di Lewis).</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Identificare le coppie acido–base coniugate</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Nelle seguenti reazioni individua acido, base, acido coniugato e base coniugata secondo Brønsted–Lowry: (a) $\text{HCO}_3^- + \text{H}_2\text{O} \rightleftharpoons \text{CO}_3^{2-} + \text{H}_3\text{O}^+$; (b) $\text{HCO}_3^- + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3 + \text{OH}^-$.</p>
    <ol class="step-list">
      <li><strong>(a):</strong> $\text{HCO}_3^-$ perde un $\text{H}^+$ diventando $\text{CO}_3^{2-}$ $\implies$ $\text{HCO}_3^-$ è l'<strong>acido</strong>, $\text{CO}_3^{2-}$ è la sua <strong>base coniugata</strong>. L'acqua accetta $\text{H}^+$ diventando $\text{H}_3\text{O}^+$ $\implies$ $\text{H}_2\text{O}$ è la <strong>base</strong>, $\text{H}_3\text{O}^+$ è l'<strong>acido coniugato</strong>.</li>
      <li><strong>(b):</strong> qui $\text{HCO}_3^-$ <em>acquista</em> un $\text{H}^+$ diventando $\text{H}_2\text{CO}_3$ $\implies$ $\text{HCO}_3^-$ è la <strong>base</strong>, $\text{H}_2\text{CO}_3$ è il suo <strong>acido coniugato</strong>. L'acqua cede $\text{H}^+$ diventando $\text{OH}^-$ $\implies$ $\text{H}_2\text{O}$ è l'<strong>acido</strong>, $\text{OH}^-$ è la <strong>base coniugata</strong>.</li>
      <li>Osservazione: sia $\text{HCO}_3^-$ sia $\text{H}_2\text{O}$ si comportano da acido nella prima reazione e da base nella seconda: sono entrambe <strong>specie anfotere</strong>!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Prevedere il carattere acido, basico o neutro di sali in acqua</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Indica se una soluzione acquosa $0{,}1\text{ M}$ di ciascuno dei seguenti sali risulta <em>acida</em>, <em>basica</em> o <em>neutra</em>: (a) $\text{KCl}$; (b) $\text{NH}_4\text{NO}_3$; (c) $\text{NaF}$; (d) $\text{Na}_2\text{CO}_3$.</p>
    <ol class="step-list">
      <li><strong>(a) $\text{KCl}$:</strong> deriva da $\text{KOH}$ (base forte) + $\text{HCl}$ (acido forte) $\implies$ nessuna idrolisi $\implies$ <strong>neutra</strong> ($\text{pH}=7$).</li>
      <li><strong>(b) $\text{NH}_4\text{NO}_3$:</strong> deriva da $\text{NH}_3$ (base debole) + $\text{HNO}_3$ (acido forte) $\implies$ idrolisi di $\text{NH}_4^+$ $\implies$ <strong>acida</strong> ($\text{pH}<7$).</li>
      <li><strong>(c) $\text{NaF}$:</strong> deriva da $\text{NaOH}$ (base forte) + $\text{HF}$ (acido <em>debole</em>!) $\implies$ idrolisi di $\text{F}^-$ $\implies$ <strong>basica</strong> ($\text{pH}>7$).</li>
      <li><strong>(d) $\text{Na}_2\text{CO}_3$:</strong> deriva da $\text{NaOH}$ (base forte) + $\text{H}_2\text{CO}_3$ (acido debole) $\implies$ idrolisi di $\text{CO}_3^{2-}$ $\implies$ <strong>basica</strong> ($\text{pH}>7$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Quali coppie formano una soluzione tampone?</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Valuta quali delle seguenti miscele acquose (in quantità molari confrontabili) costituiscono una <strong>soluzione tampone</strong>: (a) $\text{HCl} + \text{NaCl}$; (b) $\text{CH}_3\text{COOH} + \text{CH}_3\text{COONa}$; (c) $\text{NH}_3 + \text{NH}_4\text{Cl}$; (d) $\text{NaOH} + \text{HCl}$ (equimolari).</p>
    <ol class="step-list">
      <li><strong>(a) $\text{HCl} + \text{NaCl}$:</strong> <em>NO</em>! $\text{HCl}$ è un acido <strong>forte</strong> (non debole).</li>
      <li><strong>(b) $\text{CH}_3\text{COOH} + \text{CH}_3\text{COONa}$:</strong> <strong>SÌ</strong>! Acido acetico (debole) + la sua base coniugata acetato.</li>
      <li><strong>(c) $\text{NH}_3 + \text{NH}_4\text{Cl}$:</strong> <strong>SÌ</strong>! Ammoniaca (base debole) + il suo acido coniugato ammonio.</li>
      <li><strong>(d) $\text{NaOH} + \text{HCl}$ equimolari:</strong> <em>NO</em>! Reagiscono completamente dando una semplice soluzione neutra di $\text{NaCl}$ senza alcun tampone.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 190" width="720" height="190" role="img" aria-label="Schema del trasferimento protonico tra acido e base secondo Brønsted-Lowry con evidenziazione delle due coppie coniugate">
    <defs>
      <marker id="arr-hplus" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#f78166"></path>
      </marker>
    </defs>

    <rect x="20" y="16" width="680" height="158" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="360" y="39" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Coppie acido–base coniugate: differiscono di un solo H⁺</text>

    <!-- Species boxes -->
    <rect x="52" y="76" width="110" height="44" rx="6" fill="rgba(247,129,102,0.18)" stroke="#f78166" stroke-width="1.8"></rect>
    <text x="107" y="96" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">CH₃COOH</text>
    <text x="107" y="112" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">Acido 1</text>

    <text x="180" y="103" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#9aa4b2" text-anchor="middle">+</text>

    <rect x="198" y="76" width="102" height="44" rx="6" fill="rgba(88,166,255,0.18)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="249" y="96" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="middle">H₂O</text>
    <text x="249" y="112" font-family="system-ui, sans-serif" font-size="10" fill="#e6edf3" text-anchor="middle">Base 2</text>

    <!-- Proton transfer arc -->
    <path d="M 118 74 Q 178 46 238 72" fill="none" stroke="#f78166" stroke-width="2" marker-end="url(#arr-hplus)"></path>
    <text x="178" y="57" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">cede H⁺</text>

    <text x="348" y="103" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#9aa4b2" text-anchor="middle">⇌</text>

    <rect x="396" y="76" width="118" height="44" rx="6" fill="rgba(247,129,102,0.10)" stroke="#f78166" stroke-width="1.5" stroke-dasharray="4,2"></rect>
    <text x="455" y="96" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">CH₃COO⁻</text>
    <text x="455" y="112" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Base coniug. 1</text>

    <text x="532" y="103" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#9aa4b2" text-anchor="middle">+</text>

    <rect x="550" y="76" width="118" height="44" rx="6" fill="rgba(88,166,255,0.10)" stroke="#58a6ff" stroke-width="1.5" stroke-dasharray="4,2"></rect>
    <text x="609" y="96" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="middle">H₃O⁺</text>
    <text x="609" y="112" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Acido coniug. 2</text>

    <!-- Bracket connectors below -->
    <path d="M 107 123 L 107 148 L 455 148 L 455 123" fill="none" stroke="#f78166" stroke-width="1.6"></path>
    <rect x="235" y="139" width="90" height="18" rx="3" fill="#1c2128"></rect>
    <text x="280" y="152" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="middle">Coppia 1 (−H⁺)</text>

    <path d="M 249 123 L 249 162 L 609 162 L 609 123" fill="none" stroke="#58a6ff" stroke-width="1.6"></path>
    <rect x="385" y="153" width="90" height="18" rx="3" fill="#1c2128"></rect>
    <text x="430" y="166" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Coppia 2 (+H⁺)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Meccanismo di Brønsted–Lowry: lo scambio di un solo protone ($\text{H}^+$) genera simultaneamente due coppie acido-base coniugate.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 180" width="720" height="180" role="img" aria-label="Diagramma a cerchi concentrici delle tre teorie acido-base: Arrhenius dentro Brønsted-Lowry dentro Lewis">
    <rect x="20" y="16" width="330" height="148" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="185" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Inclusione tra le tre teorie</text>
    <ellipse cx="185" cy="100" rx="135" ry="52" fill="rgba(210,168,255,0.12)" stroke="#d2a8ff" stroke-width="1.8"></ellipse>
    <text x="185" y="64" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#d2a8ff" text-anchor="middle">Lewis (coppie di e⁻) · es. BF₃</text>

    <ellipse cx="185" cy="108" rx="98" ry="37" fill="rgba(88,166,255,0.14)" stroke="#58a6ff" stroke-width="1.8"></ellipse>
    <text x="185" y="88" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Brønsted–Lowry (H⁺) · es. NH₃</text>

    <ellipse cx="185" cy="119" rx="60" ry="20" fill="rgba(63,185,80,0.2)" stroke="#3fb950" stroke-width="1.8"></ellipse>
    <text x="185" y="123" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#3fb950" text-anchor="middle">Arrhenius (H⁺/OH⁻ aq)</text>

    <!-- Right panel: Strong vs weak -->
    <rect x="372" y="16" width="328" height="148" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="536" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Forza (ionizzazione) ≠ Concentrazione</text>

    <rect x="394" y="54" width="136" height="90" rx="6" fill="rgba(247,129,102,0.14)" stroke="#f78166" stroke-width="1.5"></rect>
    <text x="462" y="75" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">Acido FORTE</text>
    <text x="462" y="95" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">HA → H⁺ + A⁻</text>
    <text x="462" y="114" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Dissociato 100%</text>
    <text x="462" y="131" font-family="system-ui, sans-serif" font-size="9.5" fill="#e3b341" text-anchor="middle">es. HCl, HNO₃, H₂SO₄</text>

    <rect x="544" y="54" width="136" height="90" rx="6" fill="rgba(57,197,207,0.14)" stroke="#39c5cf" stroke-width="1.5"></rect>
    <text x="612" y="75" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#39c5cf" text-anchor="middle">Acido DEBOLE</text>
    <text x="612" y="95" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">HA ⇌ H⁺ + A⁻</text>
    <text x="612" y="114" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Dissociato solo &lt;5%</text>
    <text x="612" y="131" font-family="system-ui, sans-serif" font-size="9.5" fill="#e3b341" text-anchor="middle">es. CH₃COOH, HF</text>
  </svg>
  <div class="visual-caption">Figura 2 — Sinistra: rapporto di inclusione tra Arrhenius, Brønsted–Lowry e Lewis. Destra: differenza strutturale tra un acido forte (freccia singola, ionizzazione completa) e un acido debole (equilibrio parziale).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere acido «forte» con acido «concentrato»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{HCl}\ 0{,}001\text{ M}$ è un acido debole perché è molto diluito, mentre acido acetico $5\text{ M}$ è forte».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la <em>forza</em> è una proprietà intrinseca della molecola (percentuale di ionizzazione), la <em>concentrazione</em> è quante moli hai messo in un litro!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\text{HCl}\ 0{,}001\text{ M}$ è un <strong>acido forte diluito</strong> (100% ionizzato); $\text{CH}_3\text{COOH}\ 5\text{ M}$ è un <strong>acido debole concentrato</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che tutti i sali producano soluzioni neutre ($\text{pH}=7$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{NH}_4\text{Cl}$ e $\text{Na}_2\text{CO}_3$ sono sali, quindi in acqua hanno entrambi $\text{pH}=7$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> molti ioni derivati da acidi o basi deboli reagiscono con l'acqua (idrolisi salina) spostando il pH!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> risali sempre ad acido e base «genitori»: vince il componente forte ($\text{NH}_4\text{Cl} \to$ acido; $\text{Na}_2\text{CO}_3 \to$ basico; $\text{NaCl} \to$ neutro).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere coppie coniugate che differiscono di due protoni</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> indicare $\text{H}_2\text{CO}_3 / \text{CO}_3^{2-}$ come coppia acido-base coniugata.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> tra $\text{H}_2\text{CO}_3$ e $\text{CO}_3^{2-}$ la differenza è di <strong>due</strong> protoni ($2\ \text{H}^+$), non uno solo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> una coppia coniugata differisce <em>sempre di un solo $\text{H}^+$</em>: $\text{H}_2\text{CO}_3 / \text{HCO}_3^-$ e $\text{HCO}_3^- / \text{CO}_3^{2-}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere donatore/accettore tra Brønsted–Lowry e Lewis</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Una base dona protoni e accetta elettroni».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è l'esatto opposto! Una base possiede una coppia solitaria che <strong>dona</strong> (Lewis) per legare e <strong>accettare</strong> un protone $\text{H}^+$ (Brønsted–Lowry).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> fissa lo slogan: <strong>«l'Acido cede $\text{H}^+$ e accetta $e^-$; la Base accetta $\text{H}^+$ e cede $e^-$»</strong>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Teorie:</strong> Arrhenius ($\text{H}^+/\text{OH}^-$ in acqua) $\subset$ Brønsted–Lowry ($\text{H}^+$ donato/accettato) $\subset$ Lewis (coppia $e^-$ accettata/donata).</li>
    <li><strong>Coppie coniugate:</strong> differiscono esattamente di <strong>un solo $\text{H}^+$</strong>; più l'acido è forte, più la sua base coniugata è debole.</li>
    <li><strong>Acidi forti principali:</strong> $\text{HCl, HBr, HI, HNO}_3, \text{HClO}_4, \text{H}_2\text{SO}_4$ (1ª dissoc.). <strong>Basi forti:</strong> $\text{LiOH, NaOH, KOH, Ca(OH)}_2, \text{Sr(OH)}_2, \text{Ba(OH)}_2$.</li>
    <li><strong>Idrolisi dei sali:</strong> forte+forte $\to$ neutro; forte+debole $\to$ acido; debole+forte $\to$ basico.</li>
    <li><strong>Soluzioni tampone:</strong> coppia acido debole + base coniugata (o base debole + acido coniugato) in quantità confrontabili; stabilizzano il pH.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Scrivi la <strong>base coniugata</strong> di ciascuno dei seguenti acidi: (a) $\text{HBr}$; (b) $\text{H}_2\text{SO}_4$; (c) $\text{NH}_4^+$; (d) $\text{H}_2\text{PO}_4^-$.</p>`,
      answer: String.raw`(a) $\text{Br}^-$; (b) $\text{HSO}_4^-$; (c) $\text{NH}_3$; (d) $\text{HPO}_4^{2-}$.`,
      solution: String.raw`
<p>Per ottenere la base coniugata si <strong>rimuove un solo $\text{H}^+$</strong> (diminuendo la carica algebrica di $1$):</p>
<ul>
  <li>(a) $\text{HBr} - \text{H}^+ = \mathbf{\text{Br}^-}$</li>
  <li>(b) $\text{H}_2\text{SO}_4 - \text{H}^+ = \mathbf{\text{HSO}_4^-}$ (non $\text{SO}_4^{2-}$!)</li>
  <li>(c) $\text{NH}_4^+ - \text{H}^+ = \mathbf{\text{NH}_3}$</li>
  <li>(d) $\text{H}_2\text{PO}_4^- - \text{H}^+ = \mathbf{\text{HPO}_4^{2-}}$</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Completa e bilancia la reazione di neutralizzazione tra acido solforico e idrossido di potassio: $\text{H}_2\text{SO}_4 + \text{KOH} \longrightarrow \dots$</p>`,
      answer: String.raw`$\text{H}_2\text{SO}_4 + 2\,\text{KOH} \longrightarrow \text{K}_2\text{SO}_4 + 2\,\text{H}_2\text{O}$.`,
      solution: String.raw`
<p>Ogni molecola di $\text{H}_2\text{SO}_4$ fornisce $2\ \text{H}^+$, quindi occorrono $2\ \text{KOH}$ ($2\ \text{OH}^-$) per neutralizzarli completamente formando $2\ \text{H}_2\text{O}$ e il sale solfato di potassio ($\text{K}_2\text{SO}_4$):</p>
$$\mathbf{\text{H}_2\text{SO}_4 + 2\,\text{KOH} \longrightarrow \text{K}_2\text{SO}_4 + 2\,\text{H}_2\text{O}}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Sapendo che a $25\,^\circ\text{C}$ la costante acida dell'acido acetico è $K_a = 1{,}8 \times 10^{-5}$, calcola la costante di basicità $K_b$ della sua base coniugata (lo ione acetato $\text{CH}_3\text{COO}^-$) e spiega perché $\text{CH}_3\text{COONa}$ rende l'acqua basica.</p>`,
      answer: String.raw`$K_b \approx 5{,}6 \times 10^{-10}$.`,
      solution: String.raw`
<ol>
  <li>Usiamo la relazione $K_a \cdot K_b = K_w = 1{,}0 \times 10^{-14}$:
  $$K_b = \frac{1{,}0 \times 10^{-14}}{1{,}8 \times 10^{-5}} \approx \mathbf{5{,}6 \times 10^{-10}}.$$</li>
  <li>Pur essendo una base debole, $K_b \gg K_w / 1$: lo ione $\text{CH}_3\text{COO}^-$ accetta protoni dall'acqua ($\text{CH}_3\text{COO}^- + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COOH} + \text{OH}^-$) aumentando $[\text{OH}^-]$ e portando il $\text{pH} > 7$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Classifica i seguenti composti in acqua come <em>acido forte</em>, <em>acido debole</em>, <em>base forte</em>, <em>base debole</em> o <em>sale neutro</em>: $\text{HNO}_3$, $\text{Ba(OH)}_2$, $\text{HF}$, $\text{NH}_3$, $\text{KNO}_3$, $\text{H}_2\text{CO}_3$.</p>`,
      answer: String.raw`$\text{HNO}_3$ acido forte; $\text{Ba(OH)}_2$ base forte; $\text{HF}$ e $\text{H}_2\text{CO}_3$ acidi deboli; $\text{NH}_3$ base debole; $\text{KNO}_3$ sale neutro.`,
      solution: String.raw`
<ul>
  <li>$\text{HNO}_3$ (acido nitrico): <strong>acido forte</strong>.</li>
  <li>$\text{Ba(OH)}_2$ (idrossido di bario): <strong>base forte</strong> (rilascia $2\ \text{OH}^-$ per unità formula).</li>
  <li>$\text{HF}$ (acido fluoridrico): <strong>acido debole</strong> (unico idracido alogenidrico debole!).</li>
  <li>$\text{H}_2\text{CO}_3$ (acido carbonico): <strong>acido debole</strong>.</li>
  <li>$\text{NH}_3$ (ammoniaca): <strong>base debole</strong>.</li>
  <li>$\text{KNO}_3$: deriva da $\text{KOH} + \text{HNO}_3$ (forte + forte) $\implies$ <strong>sale neutro</strong>.</li>
</ul>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti coppie chimiche rappresenta una <strong>vera coppia acido–base coniugata</strong> secondo la teoria di Brønsted–Lowry?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{H}_2\text{SO}_4$ e $\text{SO}_4^{2-}$` },
        { label: "B", text: String.raw`$\text{H}_3\text{O}^+$ e $\text{OH}^-$` },
        { label: "C", text: String.raw`$\text{H}_2\text{CO}_3$ e $\text{HCO}_3^-$` },
        { label: "D", text: String.raw`$\text{HCl}$ e $\text{NaOH}$` },
        { label: "E", text: String.raw`$\text{NH}_4^+$ e $\text{NH}_2^-$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Una coppia coniugata deve differire esattamente di <strong>un solo protone ($\text{H}^+$)</strong>: rimuovendo un $\text{H}^+$ da $\text{H}_2\text{CO}_3$ si ottiene proprio <strong>$\text{HCO}_3^-$</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A, B ed E:</strong> differiscono tutte di <strong>$2$ protoni</strong> ($2\ \text{H}^+$)! Tra $\text{H}_3\text{O}^+$ e $\text{OH}^-$ c'è in mezzo $\text{H}_2\text{O}$ (le coppie reali sono $\text{H}_3\text{O}^+/\text{H}_2\text{O}$ e $\text{H}_2\text{O}/\text{OH}^-$).</li>
    <li><strong>D:</strong> sono un acido e una base indipendenti, non una coppia coniugata.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Sciogliendo in acqua distillata ciascuno dei seguenti sali, quale produce una soluzione con <strong>$\text{pH} < 7$</strong> (acida)?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{NaCl}$` },
        { label: "B", text: String.raw`$\text{KNO}_3$` },
        { label: "C", text: String.raw`$\text{CH}_3\text{COONa}$` },
        { label: "D", text: String.raw`$\text{NH}_4\text{Cl}$` },
        { label: "E", text: String.raw`$\text{Na}_2\text{CO}_3$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Il cloruro di ammonio ($\text{NH}_4\text{Cl}$) deriva dalla reazione tra un <strong>acido forte ($\text{HCl}$)</strong> e una <strong>base debole ($\text{NH}_3$)</strong>. In acqua lo ione ammonio cede un protone ($\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_3 + \text{H}_3\text{O}^+$), rendendo la soluzione <strong>acida ($\text{pH} < 7$)</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\text{NaCl}$) e B ($\text{KNO}_3$):</strong> da acido forte + base forte $\to$ soluzioni <em>neutre</em> ($\text{pH}=7$).</li>
    <li><strong>C ($\text{CH}_3\text{COONa}$) ed E ($\text{Na}_2\text{CO}_3$):</strong> da acido debole + base forte $\to$ soluzioni <em>basiche</em> ($\text{pH}>7$).</li>
  </ul>
</div>
`
    }
  ]
};
