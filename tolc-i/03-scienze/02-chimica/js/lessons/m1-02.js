window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-02"] = {
  id: "m1-02",
  sections: {
    intro: String.raw`
<p>Questa lezione affronta uno dei pilastri più richiesti nella sezione Scienze del TOLC-I: la <strong>struttura dell'atomo</strong> e la descrizione quantitativa delle particelle subatomiche tramite il <strong>numero atomico $Z$</strong> e il <strong>numero di massa $A$</strong>.</p>
<p>Saper leggere istantaneamente una notazione nuclidica come $\text{}^{56}_{26}\text{Fe}^{3+}$, calcolare il numero di protoni, neutroni ed elettroni di un atomo neutro, di un isotopo o di uno ione, e determinare la massa atomica relativa media di un elemento a partire dalle abbondanze isotopiche sono competenze ad altissima frequenza d'esame che garantiscono punti rapidi e sicuri.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riassumere l'evoluzione dei <strong>modelli atomici</strong> essenziali (Dalton, Thomson, Rutherford, Bohr, cenni al modello quantomeccanico) comprendendo quale evidenza sperimentale ha imposto ogni superamento.</li>
  <li>Conoscere carica elettrica (assoluta e relativa) e massa (in $\text{kg}$ e in $\text{u}$) di <strong>protoni</strong>, <strong>neutroni</strong> ed <strong>elettroni</strong>.</li>
  <li>Usare correttamente <strong>numero atomico $Z$</strong> e <strong>numero di massa $A$</strong> per ricavare il conteggio completo di $p^+$, $n^0$ ed $e^-$ in atomi neutri, <strong>isotopi</strong>, <strong>cationi</strong> e <strong>anioni</strong>.</li>
  <li>Calcolare la <strong>massa atomica relativa media</strong> di un elemento a partire dalle masse e dalle abbondanze percentuali dei suoi isotopi naturali.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalla lezione <a href="#lesson/m1-01">1.1 — Stati di aggregazione, sostanze pure e miscele</a> si richiama la nozione di <em>elemento</em> come sostanza pura formata da atomi tutti dello stesso tipo (ora precisata come «stesso numero atomico $Z$»). Dall'aritmetica è sufficiente padroneggiare la media ponderata e la notazione scientifica.</p>
`,
    theory: String.raw`
<h3>1. Dai modelli atomici storici al nucleo</h3>
<p>L'idea che la materia sia costituita da unità indivisibili risale all'antica Grecia, ma diventa scienza quantitativa solo all'inizio dell'Ottocento con il <strong>modello atomico di Dalton</strong> (1803): la materia è fatta di atomi indivisibili e indistruttibili, tutti uguali tra loro per uno stesso elemento e diversi per elementi diversi; nelle reazioni chimiche gli atomi si riarrangiano senza crearsi né distruggersi.</p>
<p>Alla fine del XIX secolo e nei primi decenni del XX una serie di esperimenti decisivi demolì l'idea di un atomo indivisibile e privo di struttura interna:</p>
<ul>
  <li><strong>Scoperta dell'elettrone e modello di Thomson (1897–1904):</strong> studiando i raggi catodici, J. J. Thomson dimostrò l'esistenza di particelle subatomiche di carica negativa (gli <em>elettroni</em>). Propose il modello «a panettone»: una sfera omogenea carica positivamente in cui sono immersi gli elettroni negativi.</li>
  <li><strong>Esperimento di Rutherford e modello planetario (1911):</strong> bombardando una sottilissima lamina d'oro con particelle alfa ($\alpha$, nuclei di elio carichi $+2$), Ernest Rutherford osservò che la quasi totalità delle particelle attraversava la lamina indisturbata, ma una piccolissima frazione veniva deviata ad angoli molto grandi o addirittura respinta indietro. Ne dedusse che l'atomo è <strong>quasi completamente vuoto</strong> e che quasi tutta la sua massa e tutta la carica positiva sono concentrate in un <strong>nucleo centrale piccolissimo e densissimo</strong> (raggio $\sim 10^{-15}\text{ m}$, circa $10^5$ volte più piccolo del raggio atomico $\sim 10^{-10}\text{ m}$). Gli elettroni ruotano nello spazio circostante.</li>
  <li><strong>Modello di Bohr (1913) e cenni quantomeccanici:</strong> la fisica classica prevedeva che un elettrone in orbita circolare irraggiasse energia collassando sul nucleo. Niels Bohr postulò che gli elettroni possano occupare solo <strong>orbite stazionarie quantizzate</strong> (livelli energetici $n = 1, 2, 3, \dots$) senza emettere energia; assorbono o emettono un fotone ($\Delta E = h\nu$) solo quando saltano tra due livelli. Successivamente, la meccanica quantistica (de Broglie, Heisenberg, Schrödinger) sostituì il concetto di orbita deterministica con quello di <strong>orbitale</strong> (regione di massima probabilità di trovare l'elettrone), che approfondiremo nella lezione 1.3.</li>
</ul>

<h3>2. Le tre particelle subatomiche fondamentali</h3>
<p>La chimica generale e il TOLC-I descrivono l'atomo mediante tre particelle fondamentali:</p>
<ul>
  <li><strong>Protone ($p^+$):</strong> si trova nel nucleo, ha carica elettrica positiva $+1$ (cioè $+e = +1{,}602 \times 10^{-19}\text{ C}$) e massa circa pari a $1\text{ u}$ ($1{,}673 \times 10^{-27}\text{ kg}$).</li>
  <li><strong>Neutrone ($n^0$):</strong> si trova nel nucleo (scoperto da Chadwick nel 1932), è elettricamente neutro (carica $0$) e ha massa leggermente superiore a quella del protone, anch'essa $\approx 1\text{ u}$ ($1{,}675 \times 10^{-27}\text{ kg}$). Protoni e neutroni formano insieme i <strong>nucleoni</strong> e sono tenuti uniti dalla <em>forza nucleare forte</em>, che vince la repulsione elettrostatica tra protoni.</li>
  <li><strong>Elettrone ($e^-$):</strong> occupa lo spazio extranucleare, ha carica elettrica negativa $-1$ ($-e = -1{,}602 \times 10^{-19}\text{ C}$, esattamente opposta a quella del protone) e massa circa <strong>$1836$ volte più piccola</strong> di quella del protone ($\approx 9{,}109 \times 10^{-31}\text{ kg} \approx 0{,}00055\text{ u}$). Di conseguenza, oltre il $99{,}9\%$ della massa di un atomo è concentrata nel nucleo, mentre oltre il $99{,}99\%$ del volume è dovuto alla nube elettronica.</li>
</ul>

<h3>3. Numero atomico $Z$, numero di massa $A$ e isotopi</h3>
<p>La carta d'identità di un elemento chimico è il suo <strong>numero atomico $Z$</strong>, definito come il numero di protoni presenti nel nucleo. Tutti gli atomi con lo stesso $Z$ appartengono allo stesso elemento chimico, indipendentemente dal numero di neutroni o di elettroni. In un <strong>atomo elettricamente neutro</strong> il numero di elettroni è esattamente uguale al numero di protoni ($n_{e^-} = Z$).</p>
<p>Il <strong>numero di massa $A$</strong> è invece la somma del numero di protoni e di neutroni (cioè il numero totale di nucleoni): $A = Z + N$. Pertanto il numero di neutroni si ricava immediatamente per differenza: $N = A - Z$. Attenzione: $A$ è sempre un numero <em>intero positivo</em>, da non confondere con la massa atomica relativa riportata sulla tavola periodica, che è generalmente decimale.</p>
<p>Atomi che possiedono lo stesso numero atomico $Z$ (stesso elemento) ma diverso numero di neutroni $N$ — e quindi diverso numero di massa $A$ — si chiamano <strong>isotopi</strong>. Un esempio classico è l'idrogeno ($Z = 1$), che possiede tre isotopi naturali: <em>prozio</em> ($\text{}^{1}_{1}\text{H}$, $0$ neutroni), <em>deuterio</em> ($\text{}^{2}_{1}\text{H}$, $1$ neutrone) e <em>trizio</em> ($\text{}^{3}_{1}\text{H}$, $2$ neutroni, radioattivo). Poiché la reattività chimica dipende essenzialmente dagli elettroni (e quindi da $Z$), gli isotopi dello stesso elemento hanno <em>proprietà chimiche quasi identiche</em>, mentre differiscono per proprietà fisiche legate alla massa (densità, velocità di diffusione) e per stabilità nucleare.</p>

<h3>4. Unità di massa atomica e massa atomica relativa media</h3>
<p>Esprimere la massa di un atomo in chilogrammi produce numeri scomodissimi (es. $1{,}99 \times 10^{-26}\text{ kg}$ per un atomo di carbonio-12). La chimica introduce quindi una scala relativa comoda: l'<strong>unità di massa atomica unificata</strong> ($\text{u}$, o <em>dalton</em> $\text{Da}$), definita come esattamente <strong>un dodicesimo ($\dfrac{1}{12}$) della massa di un atomo neutro di $\text{}^{12}\text{C}$</strong>.</p>
<p>La <strong>massa atomica relativa media</strong> ($A_r$) riportata nella tavola periodica per ciascun elemento non è un numero intero perché la maggior parte degli elementi naturali è una miscela di isotopi in proporzioni fisse. Ad esempio, il cloro ($Z = 17$) è costituito circa per il $75\%$ da $\text{}^{35}\text{Cl}$ e per il $25\%$ da $\text{}^{37}\text{Cl}$: la sua massa atomica media risulta quindi $35{,}45\text{ u}$, che non corrisponde alla massa di nessun singolo atomo di cloro, ma alla <em>media ponderata</em> delle masse isotopiche.</p>

<h3>5. Formazione di ioni: cationi e anioni</h3>
<p>Nelle normali trasformazioni chimiche il nucleo resta invariato (cambiano solo gli elettroni periferici). Quando un atomo neutro acquista o cede uno o più elettroni si trasforma in uno <strong>ione</strong>:</p>
<ul>
  <li><strong>Catione (ione positivo, $\text{X}^{q+}$):</strong> si forma quando un atomo <em>perde</em> $q$ elettroni (i protoni prevalgono sugli elettroni). Quindi $n_{e^-} = Z - q$. Esempio: $\text{Mg}$ ($Z=12$) che perde $2$ elettroni diventa $\text{Mg}^{2+}$ con $12$ protoni e $10$ elettroni.</li>
  <li><strong>Anione (ione negativo, $\text{X}^{q-}$):</strong> si forma quando un atomo <em>acquista</em> $q$ elettroni (gli elettroni prevalgono sui protoni). Quindi $n_{e^-} = Z + q$. Esempio: $\text{O}$ ($Z=8$) che acquista $2$ elettroni diventa $\text{O}^{2-}$ con $8$ protoni e $10$ elettroni.</li>
</ul>
<p>Due specie chimiche diverse che possiedono lo stesso numero totale di elettroni (come $\text{O}^{2-}$, $\text{F}^-$, $\text{Ne}$, $\text{Na}^+$ e $\text{Mg}^{2+}$, tutte con $10\ e^-$) si dicono <strong>isoelettroniche</strong>.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Numero atomico ($Z$) e numero di massa ($A$)</div>
  <p>Il <strong>numero atomico $Z$</strong> indica il numero di protoni nel nucleo e identifica univocamente l'elemento chimico. Il <strong>numero di massa $A$</strong> indica il numero totale di nucleoni (protoni più neutroni) presenti nel nucleo. Nella notazione nuclidica si scrive $\text{}^{A}_{Z}\text{X}^{c}$, dove $\text{X}$ è il simbolo dell'elemento e $c$ è l'eventuale carica netta dello ione.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Isotopi, isobari e isotoni</div>
  <ul>
    <li><strong>Isotopi:</strong> nuclidi con lo <em>stesso $Z$</em> ma diverso $A$ (quindi diverso numero di neutroni $N$). Appartengono allo stesso elemento.</li>
    <li><strong>Isobaro:</strong> nuclidi con lo <em>stesso $A$</em> ma diverso $Z$ (es. $\text{}^{14}_{6}\text{C}$ e $\text{}^{14}_{7}\text{N}$). Sono elementi diversi.</li>
    <li><strong>Isotoni:</strong> nuclidi con lo <em>stesso numero di neutroni $N$</em> ma diverso $Z$ (es. $\text{}^{13}_{6}\text{C}$ e $\text{}^{14}_{7}\text{N}$, entrambi con $N = 7$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Unità di massa atomica ($\text{u}$ o $\text{Da}$)</div>
  <p>L'unità di massa atomica unificata è pari a $\dfrac{1}{12}$ della massa di un singolo atomo di carbonio-12 ($\text{}^{12}_{6}\text{C}$):</p>
  $$1\text{ u} = 1\text{ Da} \approx 1{,}6605 \times 10^{-27}\text{ kg} = 1{,}6605 \times 10^{-24}\text{ g}.$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Specie isoelettroniche</div>
  <p>Atomi o ioni che hanno lo stesso numero di elettroni (e la stessa configurazione elettronica) pur avendo diverso numero atomico $Z$. Attenzione: non hanno lo stesso raggio né la stessa carica nucleare!</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Relazioni di conteggio delle particelle subatomiche</div>
  <p>Per una generica specie monoatomica $\text{}^{A}_{Z}\text{X}^{c}$ (dove $c$ è la carica algebrica con segno, es. $c = +2$ per $\text{Ca}^{2+}$, $c = -1$ per $\text{Cl}^-$, $c = 0$ per atomo neutro):</p>
  <ul>
    <li><strong>Protoni:</strong> $n_p = Z$</li>
    <li><strong>Neutroni:</strong> $n_n = A - Z$</li>
    <li><strong>Elettroni:</strong> $n_e = Z - c$ &nbsp; (se $c = +2$, si tolgono $2\ e^-$; se $c = -1$, $Z - (-1) = Z + 1$, si aggiunge $1\ e^-$!)</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Massa atomica relativa media (media ponderata isotopica)</div>
  $$A_r = \sum_{i=1}^{k} m_i \cdot \frac{p_i}{100}$$
  <p>dove $m_i$ è la massa atomica dell'isotopo $i$-esimo (in $\text{u}$) e $p_i$ è la sua abbondanza naturale percentuale, con la condizione $\sum_{i=1}^{k} p_i = 100\%$.</p>
  <p><strong>Caso limite a due isotopi:</strong> se $p_1 = x$ e $p_2 = 100 - x$, l'equazione $m_1 x + m_2(100 - x) = 100 A_r$ consente di trovare rapidamente le abbondanze conoscendo $A_r$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Particella</th>
        <th>Simbolo</th>
        <th>Collocazione</th>
        <th>Carica relativa</th>
        <th>Carica assoluta (C)</th>
        <th>Massa (u)</th>
        <th>Massa (kg)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Protone</td>
        <td>$p^+$</td>
        <td>Nucleo</td>
        <td>$+1$</td>
        <td>$+1{,}602 \times 10^{-19}$</td>
        <td>$1{,}0073 \approx 1$</td>
        <td>$1{,}673 \times 10^{-27}$</td>
      </tr>
      <tr>
        <td>Neutrone</td>
        <td>$n^0$</td>
        <td>Nucleo</td>
        <td>$0$</td>
        <td>$0$</td>
        <td>$1{,}0087 \approx 1$</td>
        <td>$1{,}675 \times 10^{-27}$</td>
      </tr>
      <tr>
        <td>Elettrone</td>
        <td>$e^-$</td>
        <td>Extranucleare</td>
        <td>$-1$</td>
        <td>$-1{,}602 \times 10^{-19}$</td>
        <td>$0{,}00055 \approx \frac{1}{1836}$</td>
        <td>$9{,}109 \times 10^{-31}$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché la massa del nucleo determina quasi tutta la massa atomica e il volume è quasi tutto vuoto?</div>
  <p>Consideriamo un atomo di idrogeno $\text{}^{1}_{1}\text{H}$ ($1$ protone e $1$ elettrone). Il rapporto tra la massa dell'elettrone e la massa totale è:</p>
  $$\frac{m_e}{m_p + m_e} \approx \frac{1}{1836 + 1} \approx 0{,}00054 \ (0{,}054\%).$$
  <p>Per quanto riguarda il volume, il raggio tipico di un atomo è $R_{\text{atomo}} \approx 10^{-10}\text{ m}$, mentre quello del nucleo è $R_{\text{nucleo}} \approx 10^{-15}\text{ m}$. Poiché il volume di una sfera scala come il <em>cubo</em> del raggio ($V \propto R^3$):</p>
  $$\frac{V_{\text{nucleo}}}{V_{\text{atomo}}} = \left(\frac{10^{-15}}{10^{-10}}\right)^3 = (10^{-5})^3 = 10^{-15}.$$
  <p>Questo spiega in modo quantitativo il risultato dell'esperimento di Rutherford: se il nucleo fosse grande quanto una biglia al centro di uno stadio di calcio, gli elettroni si muoverebbero sugli spalti più esterni, rendendo la probabilità di urto diretto con una particella $\alpha$ estremamente piccola.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché un atomo non può formare un catione acquistando protoni?</div>
  <p>Sulla carta si potrebbe ottenere una carica netta $+1$ anche aggiungendo un protone al nucleo. Tuttavia, cambiare il numero di protoni ($Z$) non forma uno ione dello stesso elemento, ma compie una <strong>trasmutazione nucleare</strong> cambiando elemento chimico (es. $\text{}^{11}\text{B} + p^+ \to {}^{12}\text{C}$), che richiede energie milioni di volte superiori ($\text{MeV}$) rispetto a quelle delle reazioni chimiche ordinarie ($\text{eV}$). Per questo in chimica gli ioni si formano <em>esclusivamente</em> tramite acquisto o cessione di elettroni.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Conteggio di protoni, neutroni ed elettroni in atomi e ioni</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina il numero di protoni, neutroni ed elettroni per ciascuna delle seguenti specie: (a) $\text{}^{23}_{11}\text{Na}$; (b) $\text{}^{37}_{17}\text{Cl}^-$; (c) $\text{}^{56}_{26}\text{Fe}^{3+}$.</p>
    <ol class="step-list">
      <li><strong>(a) $\text{}^{23}_{11}\text{Na}$ (atomo neutro, $c = 0$):</strong> $n_p = Z = 11$; $n_n = A - Z = 23 - 11 = 12$; $n_e = Z - 0 = 11$.</li>
      <li><strong>(b) $\text{}^{37}_{17}\text{Cl}^-$ (anione monovalente, $c = -1$):</strong> $n_p = 17$; $n_n = 37 - 17 = 20$; $n_e = 17 - (-1) = 18$ (un elettrone acquistato).</li>
      <li><strong>(c) $\text{}^{56}_{26}\text{Fe}^{3+}$ (catione trivalente, $c = +3$):</strong> $n_p = 26$; $n_n = 56 - 26 = 30$; $n_e = 26 - 3 = 23$ (tre elettroni ceduti).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Calcolo della massa atomica relativa media del boro</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Il boro naturale ($\text{B}$, $Z = 5$) è costituito da due isotopi stabili: $\text{}^{10}\text{B}$ (massa $10{,}013\text{ u}$, abbondanza $19{,}9\%$) e $\text{}^{11}\text{B}$ (massa $11{,}009\text{ u}$, abbondanza $80{,}1\%$). Calcola la massa atomica relativa media del boro.</p>
    <ol class="step-list">
      <li>Applichiamo la formula della media ponderata con le abbondanze espresse in forma decimale ($0{,}199$ e $0{,}801$):
      $$A_r(\text{B}) = 10{,}013 \cdot 0{,}199 + 11{,}009 \cdot 0{,}801.$$</li>
      <li>Calcoliamo i due contributi:
      $$10{,}013 \cdot 0{,}199 \approx 1{,}993\text{ u}, \qquad 11{,}009 \cdot 0{,}801 \approx 8{,}818\text{ u}.$$</li>
      <li>Sommiamo:
      $$A_r(\text{B}) \approx 1{,}993 + 8{,}818 = 10{,}811\text{ u}.$$</li>
      <li><strong>Controllo di buon senso:</strong> poiché $\text{}^{11}\text{B}$ rappresenta circa l'$80\%$ (i $4/5$), la media deve cadere vicino a $11$ e precisamente a circa $4/5$ della distanza tra $10$ e $11$, cioè $\approx 10{,}8\text{ u}$. Esatto!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Problema inverso sulle abbondanze isotopiche</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Il cloro naturale ha massa atomica media $A_r = 35{,}5\text{ u}$ ed è formato sostanzialmente da due isotopi, $\text{}^{35}\text{Cl}$ ($35{,}0\text{ u}$) e $\text{}^{37}\text{Cl}$ ($37{,}0\text{ u}$). Quali sono le abbondanze percentuali approssimative dei due isotopi?</p>
    <ol class="step-list">
      <li>Indichiamo con $x$ la frazione decimale dell'isotopo $\text{}^{35}\text{Cl}$ ($0 \le x \le 1$). La frazione dell'isotopo $\text{}^{37}\text{Cl}$ sarà quindi $1 - x$.</li>
      <li>Impostiamo l'equazione della media ponderata:
      $$35\,x + 37\,(1 - x) = 35{,}5.$$</li>
      <li>Svolgiamo i passaggi algebrici:
      $$35\,x + 37 - 37\,x = 35{,}5 \implies -2\,x = -1{,}5 \implies x = \frac{1{,}5}{2} = 0{,}75 = 75\%.$$</li>
      <li>Quindi il cloro naturale è costituito per circa il <strong>$75\%$ da $\text{}^{35}\text{Cl}$</strong> e per il <strong>$25\%$ da $\text{}^{37}\text{Cl}$</strong>. <em>Trucco rapido TOLC-I:</em> la distanza totale tra $35$ e $37$ è $2$; $35{,}5$ dista $0{,}5$ da $35$ ($1/4$) e $1{,}5$ da $37$ ($3/4$). Quindi la frazione del più leggero è $3/4 = 75\%$ (effetto «leva» inverso alle distanze).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 250" width="720" height="250" role="img" aria-label="Evoluzione dei modelli atomici: Dalton, Thomson, Rutherford e Bohr">
    <!-- Panel 1: Dalton -->
    <g transform="translate(18, 22)">
      <rect x="0" y="0" width="160" height="205" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <circle cx="80" cy="86" r="46" fill="rgba(88, 166, 255, 0.18)" stroke="#58a6ff" stroke-width="2.2"></circle>
      <text x="80" y="90" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#e6edf3" text-anchor="middle">Sfera piena</text>
      <text x="80" y="156" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Dalton (1803)</text>
      <text x="80" y="176" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Atomo indivisibile</text>
      <text x="80" y="191" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">e senza struttura</text>
    </g>

    <!-- Panel 2: Thomson -->
    <g transform="translate(193, 22)">
      <rect x="0" y="0" width="160" height="205" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <circle cx="80" cy="86" r="46" fill="rgba(247, 129, 102, 0.16)" stroke="#f78166" stroke-width="2.2"></circle>
      <text x="80" y="57" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">+</text>
      <text x="48" y="88" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">+</text>
      <text x="112" y="88" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">+</text>
      <text x="80" y="122" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">+</text>
      <!-- Electrons -->
      <circle cx="64" cy="70" r="6" fill="#58a6ff"></circle>
      <text x="64" y="73" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">-</text>
      <circle cx="98" cy="72" r="6" fill="#58a6ff"></circle>
      <text x="98" y="75" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">-</text>
      <circle cx="80" cy="90" r="6" fill="#58a6ff"></circle>
      <text x="80" y="93" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">-</text>
      <circle cx="65" cy="106" r="6" fill="#58a6ff"></circle>
      <text x="65" y="109" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">-</text>
      <circle cx="97" cy="104" r="6" fill="#58a6ff"></circle>
      <text x="97" y="107" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">-</text>
      <text x="80" y="156" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#f78166" text-anchor="middle">Thomson (1904)</text>
      <text x="80" y="176" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">«A panettone»:</text>
      <text x="80" y="191" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">e⁻ in sfera positiva</text>
    </g>

    <!-- Panel 3: Rutherford -->
    <g transform="translate(368, 22)">
      <rect x="0" y="0" width="160" height="205" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <ellipse cx="80" cy="86" rx="48" ry="20" fill="none" stroke="#9aa4b2" stroke-width="1.4" transform="rotate(0 80 86)"></ellipse>
      <ellipse cx="80" cy="86" rx="48" ry="20" fill="none" stroke="#9aa4b2" stroke-width="1.4" transform="rotate(60 80 86)"></ellipse>
      <ellipse cx="80" cy="86" rx="48" ry="20" fill="none" stroke="#9aa4b2" stroke-width="1.4" transform="rotate(-60 80 86)"></ellipse>
      <circle cx="80" cy="86" r="10" fill="#f78166"></circle>
      <text x="80" y="90" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
      <circle cx="127" cy="86" r="5" fill="#58a6ff"></circle>
      <circle cx="56" cy="45" r="5" fill="#58a6ff"></circle>
      <circle cx="55" cy="126" r="5" fill="#58a6ff"></circle>
      <text x="80" y="156" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#39c5cf" text-anchor="middle">Rutherford (1911)</text>
      <text x="80" y="176" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Nucleo centrale denso</text>
      <text x="80" y="191" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">atomo quasi vuoto</text>
    </g>

    <!-- Panel 4: Bohr -->
    <g transform="translate(543, 22)">
      <rect x="0" y="0" width="160" height="205" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
      <circle cx="80" cy="86" r="24" fill="none" stroke="#3fb950" stroke-width="1.5" stroke-dasharray="4,2"></circle>
      <circle cx="80" cy="86" r="38" fill="none" stroke="#3fb950" stroke-width="1.5" stroke-dasharray="4,2"></circle>
      <circle cx="80" cy="86" r="50" fill="none" stroke="#d2a8ff" stroke-width="1.4" stroke-dasharray="4,2"></circle>
      <circle cx="80" cy="86" r="9" fill="#f78166"></circle>
      <text x="80" y="90" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
      <circle cx="104" cy="86" r="4.5" fill="#58a6ff"></circle>
      <circle cx="80" cy="48" r="4.5" fill="#58a6ff"></circle>
      <circle cx="38" cy="113" r="4.5" fill="#58a6ff"></circle>
      <text x="80" y="156" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#3fb950" text-anchor="middle">Bohr (1913)</text>
      <text x="80" y="176" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Livelli energetici</text>
      <text x="80" y="191" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">quantizzati (n = 1,2,3)</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Evoluzione storica dei modelli atomici fino alla quantizzazione dei livelli energetici di Bohr.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 195" width="720" height="195" role="img" aria-label="Decodifica visiva della notazione nuclidica usando lo ione ferro-56 3+ come esempio">
    <rect x="24" y="18" width="672" height="158" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>

    <!-- Central nuclide notation -->
    <text x="315" y="79" font-family="ui-monospace, monospace" font-size="30" font-weight="700" fill="#e3b341" text-anchor="end">56</text>
    <text x="315" y="128" font-family="ui-monospace, monospace" font-size="30" font-weight="700" fill="#58a6ff" text-anchor="end">26</text>
    <text x="366" y="114" font-family="system-ui, sans-serif" font-size="60" font-weight="700" fill="#e6edf3" text-anchor="middle">Fe</text>
    <text x="415" y="77" font-family="ui-monospace, monospace" font-size="28" font-weight="700" fill="#f78166" text-anchor="start">3+</text>

    <!-- Left callout A -->
    <line x1="274" y1="68" x2="215" y2="54" stroke="#e3b341" stroke-width="1.8"></line>
    <circle cx="274" cy="68" r="3" fill="#e3b341"></circle>
    <text x="208" y="48" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e3b341" text-anchor="end">A = Numero di massa (p⁺ + n⁰)</text>
    <text x="208" y="65" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="end">Neutroni: N = A − Z = 56 − 26 = 30</text>

    <!-- Left callout Z -->
    <line x1="274" y1="118" x2="215" y2="132" stroke="#58a6ff" stroke-width="1.8"></line>
    <circle cx="274" cy="118" r="3" fill="#58a6ff"></circle>
    <text x="208" y="129" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="end">Z = Numero atomico (protoni)</text>
    <text x="208" y="146" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="end">Identifica l'elemento (ferro: p⁺ = 26)</text>

    <!-- Right callout charge -->
    <line x1="452" y1="66" x2="505" y2="54" stroke="#f78166" stroke-width="1.8"></line>
    <circle cx="452" cy="66" r="3" fill="#f78166"></circle>
    <text x="513" y="48" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="start">c = Carica ionica (+3)</text>
    <text x="513" y="65" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="start">Catione: ceduti 3 elettroni</text>
    <text x="513" y="81" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950" text-anchor="start">Elettroni: nₑ = Z − c = 26 − 3 = 23</text>

    <!-- Right summary pill -->
    <rect x="498" y="106" width="176" height="48" rx="6" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="1.5"></rect>
    <text x="586" y="126" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">Bilancio particelle:</text>
    <text x="586" y="143" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">26 p⁺ · 30 n⁰ · 23 e⁻</text>
  </svg>
  <div class="visual-caption">Figura 2 — Guida visiva alla lettura della notazione nuclidica $\text{}^{A}_{Z}\text{X}^{c}$ applicata allo ione ferrico $\text{}^{56}_{26}\text{Fe}^{3+}$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Sommare la carica positiva agli elettroni invece di sottrarla</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Lo ione $\text{Ca}^{2+}$ ($Z = 20$) ha $20 + 2 = 22$ elettroni perché c'è il segno più».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> gli elettroni hanno carica <em>negativa</em>! Per avere una carica netta $+2$, l'atomo deve <strong>perdere</strong> $2$ cariche negative (elettroni), non acquistarle.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre $n_e = Z - c$: per $\text{Ca}^{2+}$ ($c = +2$) si ha $n_e = 20 - 2 = 18$; per $\text{S}^{2-}$ ($Z=16, c=-2$) si ha $n_e = 16 - (-2) = 18$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare $A$ per il numero di neutroni</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «L'isotopo $\text{}^{14}_{6}\text{C}$ ha $6$ protoni e $14$ neutroni».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $A = 14$ è il numero totale di nucleoni (protoni + neutroni), non i soli neutroni.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola sempre per sottrazione $N = A - Z = 14 - 6 = 8$ neutroni.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che la massa atomica decimale sulla tavola periodica indichi elettroni o frazioni di nucleone</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il rame ha massa atomica $63{,}55\text{ u}$, quindi contiene mezzo neutrone in più».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nessun atomo possiede frazioni di protone o neutrone. Il valore $63{,}55$ è la <em>media ponderata</em> degli isotopi naturali del rame ($\text{}^{63}\text{Cu}$ al $\sim 69\%$ e $\text{}^{65}\text{Cu}$ al $\sim 31\%$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> distingui il numero di massa $A$ (sempre intero, specifico di un singolo isotopo) dalla massa atomica relativa media $A_r$ (di solito decimale, riferita alla miscela isotopica naturale).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere isotopi con isobari</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{}^{14}_{6}\text{C}$ e $\text{}^{14}_{7}\text{N}$ sono isotopi perché hanno entrambi $14$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> hanno diverso numero atomico ($6 \neq 7$), quindi sono <em>due elementi chimici diversi</em> (carbonio e azoto).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per essere isotopi due atomi devono avere lo <strong>stesso $Z$</strong> (stesso simbolo chimico, come $\text{}^{12}\text{C}$ e $\text{}^{14}\text{C}$). Con stesso $A$ e diverso $Z$ sono <em>isobari</em>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Modelli atomici:</strong> Dalton (indivisibile) $\to$ Thomson (panettone, scoperta $e^-$) $\to$ Rutherford (nucleo piccolo e denso, atomo quasi vuoto) $\to$ Bohr (livelli energetici quantizzati).</li>
    <li><strong>Particelle subatomiche:</strong> $p^+$ ($+1$, $\approx 1\text{ u}$, nel nucleo), $n^0$ ($0$, $\approx 1\text{ u}$, nel nucleo), $e^-$ ($-1$, $\approx 1/1836\text{ u}$, fuori dal nucleo).</li>
    <li><strong>Notazione $\text{}^{A}_{Z}\text{X}^{c}$:</strong> $n_p = Z$, $n_n = A - Z$, $n_e = Z - c$.</li>
    <li><strong>Isotopi:</strong> stesso $Z$, diverso $A$ (stesso elemento, proprietà chimiche quasi identiche). Gli <em>isobari</em> hanno stesso $A$, gli <em>isotoni</em> stesso $N$.</li>
    <li><strong>Unità $\text{u}$ e media ponderata:</strong> $1\text{ u} = \frac{1}{12} m({}^{12}\text{C})$; la massa atomica sulla tavola è $A_r = \sum m_i \frac{p_i}{100}$.</li>
    <li><strong>Ioni:</strong> si formano solo variando gli elettroni (cationi: persi $e^-$, carica $+$; anioni: acquistati $e^-$, carica $-$). Specie con ugual numero di $e^-$ sono <em>isoelettroniche</em>.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Completa il conteggio di protoni ($p^+$), neutroni ($n^0$) ed elettroni ($e^-$) per le seguenti specie: (a) $\text{}^{16}_{8}\text{O}$; (b) $\text{}^{32}_{16}\text{S}^{2-}$; (c) $\text{}^{27}_{13}\text{Al}^{3+}$; (d) $\text{}^{238}_{92}\text{U}$.</p>`,
      answer: String.raw`(a) $8,8,8$; (b) $16,16,18$; (c) $13,14,10$; (d) $92,146,92$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $\text{}^{16}_{8}\text{O}$ (neutro):</strong> $p^+ = 8$, $n^0 = 16 - 8 = 8$, $e^- = 8$.</li>
  <li><strong>(b) $\text{}^{32}_{16}\text{S}^{2-}$ (anione, $c = -2$):</strong> $p^+ = 16$, $n^0 = 32 - 16 = 16$, $e^- = 16 - (-2) = 18$.</li>
  <li><strong>(c) $\text{}^{27}_{13}\text{Al}^{3+}$ (catione, $c = +3$):</strong> $p^+ = 13$, $n^0 = 27 - 13 = 14$, $e^- = 13 - 3 = 10$.</li>
  <li><strong>(d) $\text{}^{238}_{92}\text{U}$ (neutro):</strong> $p^+ = 92$, $n^0 = 238 - 92 = 146$, $e^- = 92$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Individua tra le seguenti specie tutte le coppie di <strong>isotopi</strong> e tutti i gruppi di specie <strong>isoelettroniche</strong>: $\text{}^{12}_{6}\text{C}$, $\text{}^{14}_{6}\text{C}$, $\text{}^{14}_{7}\text{N}$, $\text{}^{19}_{9}\text{F}^-$, $\text{}^{20}_{10}\text{Ne}$, $\text{}^{23}_{11}\text{Na}^+$.</p>`,
      answer: String.raw`Isotopi: $\text{}^{12}_{6}\text{C}$ e $\text{}^{14}_{6}\text{C}$. Isoelettroniche: $\text{}^{19}_{9}\text{F}^-$, $\text{}^{20}_{10}\text{Ne}$ e $\text{}^{23}_{11}\text{Na}^+$ ($10\ e^-$ ciascuna).`,
      solution: String.raw`
<ul>
  <li><strong>Isotopi (stesso $Z$, diverso $A$):</strong> $\text{}^{12}_{6}\text{C}$ e $\text{}^{14}_{6}\text{C}$ hanno entrambi $Z = 6$ (carbonio) ma $A$ pari a $12$ e $14$. (Nota: $\text{}^{14}_{6}\text{C}$ e $\text{}^{14}_{7}\text{N}$ sono invece <em>isobari</em> perché hanno stesso $A = 14$ ma diverso $Z$.)</li>
  <li><strong>Isoelettroniche (stesso numero di $e^-$):</strong>
    <ul>
      <li>$\text{}^{19}_{9}\text{F}^-$: $n_e = 9 + 1 = 10$.</li>
      <li>$\text{}^{20}_{10}\text{Ne}$: $n_e = 10$.</li>
      <li>$\text{}^{23}_{11}\text{Na}^+$: $n_e = 11 - 1 = 10$.</li>
    </ul>
    Tutte e tre possiedono esattamente $10$ elettroni.</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Il rame naturale è formato da due isotopi stabili: $\text{}^{63}\text{Cu}$ (massa $62{,}93\text{ u}$, abbondanza $69{,}2\%$) e $\text{}^{65}\text{Cu}$ (massa $64{,}93\text{ u}$, abbondanza $30{,}8\%$). Calcola la massa atomica relativa media del rame.</p>`,
      answer: String.raw`$A_r(\text{Cu}) \approx 63{,}55\text{ u}$.`,
      solution: String.raw`
<p>Applicando la media ponderata:</p>
$$A_r(\text{Cu}) = 62{,}93 \cdot 0{,}692 + 64{,}93 \cdot 0{,}308.$$
<ol>
  <li>$62{,}93 \cdot 0{,}692 = 43{,}548\text{ u}$.</li>
  <li>$64{,}93 \cdot 0{,}308 = 19{,}998\text{ u}$.</li>
  <li>Somma: $43{,}548 + 19{,}998 = 63{,}546 \approx 63{,}55\text{ u}$, che coincide con il valore tabulato sulla tavola periodica.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un catione bivalente $\text{X}^{2+}$ possiede $18$ elettroni e $20$ neutroni. Determina: (a) il numero atomico $Z$; (b) il numero di massa $A$; (c) l'identità chimica dell'elemento $\text{X}$.</p>`,
      answer: String.raw`$Z = 20$, $A = 40$, l'elemento è il calcio ($\text{Ca}$).`,
      solution: String.raw`
<ol>
  <li><strong>Numero atomico $Z$:</strong> per un catione bivalente ($c = +2$) vale $n_e = Z - 2$. Poiché $n_e = 18$, ricaviamo $Z = 18 + 2 = 20$.</li>
  <li><strong>Numero di massa $A$:</strong> $A = Z + N = 20 + 20 = 40$.</li>
  <li><strong>Identità chimica:</strong> sulla tavola periodica l'elemento con $Z = 20$ è il <strong>calcio</strong> ($\text{Ca}$). Lo ione è quindi $\text{}^{40}_{20}\text{Ca}^{2+}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Il bromo naturale ($\text{Br}$, $Z = 35$) ha massa atomica media molto prossima a $79{,}9\text{ u}$ ed è costituito da due soli isotopi stabili: $\text{}^{79}\text{Br}$ e $\text{}^{81}\text{Br}$. Quale affermazione descrive meglio la sua composizione isotopica naturale?</p>`,
      options: [
        { label: "A", text: String.raw`Circa $90\%$ di $\text{}^{79}\text{Br}$ e $10\%$ di $\text{}^{81}\text{Br}$` },
        { label: "B", text: String.raw`Circa $75\%$ di $\text{}^{79}\text{Br}$ e $25\%$ di $\text{}^{81}\text{Br}$` },
        { label: "C", text: String.raw`Circa $55\%$ di $\text{}^{79}\text{Br}$ e $45\%$ di $\text{}^{81}\text{Br}$` },
        { label: "D", text: String.raw`Circa $50\%$ di $\text{}^{79}\text{Br}$ e $50\%$ di $\text{}^{81}\text{Br}$ esatti, poiché la media è $80$` },
        { label: "E", text: String.raw`Circa $25\%$ di $\text{}^{79}\text{Br}$ e $75\%$ di $\text{}^{81}\text{Br}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Impostiamo la media ponderata indicando con $x$ la frazione di $\text{}^{79}\text{Br}$ (massa approssimata $79$) e $1 - x$ quella di $\text{}^{81}\text{Br}$ (massa approssimata $81$):</p>
$$79\,x + 81\,(1 - x) = 79{,}9 \implies 81 - 2\,x = 79{,}9 \implies 2\,x = 1{,}1 \implies x = 0{,}55 = 55\%.$$
<p>Pertanto $\text{}^{79}\text{Br} \approx 55\%$ e $\text{}^{81}\text{Br} \approx 45\%$ (i valori sperimentali esatti con le masse precise sono circa $50{,}7\%$ e $49{,}3\%$, ma in base al dato semplificato $79{,}9$ tra $79$ e $81$ l'isotopo più leggero è leggermente più abbondante, rendendo C la risposta corretta).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($90\%/10\%$):</strong> darebbe una media $\approx 79{,}2\text{ u}$, troppo bassa.</li>
    <li><strong>B ($75\%/25\%$):</strong> darebbe una media $\approx 79{,}5\text{ u}$ (confusione con il caso del cloro).</li>
    <li><strong>D ($50\%/50\%$ esatti):</strong> darebbe $80{,}0\text{ u}$, non $79{,}9\text{ u}$.</li>
    <li><strong>E ($25\%/75\%$):</strong> sbilanciata verso l'isotopo pesante, darebbe $80{,}5\text{ u}$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale fu la conclusione principale tratta da Ernest Rutherford dal celebre esperimento della lamina d'oro bombardata con particelle alfa ($\alpha$)?</p>`,
      options: [
        { label: "A", text: String.raw`Gli elettroni sono distribuiti uniformemente dentro una sfera positiva` },
        { label: "B", text: String.raw`Gli elettroni possono ruotare solo su orbite quantizzate senza perdere energia` },
        { label: "C", text: String.raw`L'atomo è costituito quasi interamente da spazio vuoto, con massa e carica positiva concentrate in un piccolo nucleo centrale` },
        { label: "D", text: String.raw`Il nucleo contiene sia protoni sia neutroni di massa pressoché uguale` },
        { label: "E", text: String.raw`Gli atomi di uno stesso elemento possono avere diverso numero di massa` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Il fatto che la stragrande maggioranza delle particelle $\alpha$ attraversasse la lamina d'oro senza deviazioni dimostra che l'atomo è <strong>quasi interamente vuoto</strong>. Le rarissime deviazioni a grandi angoli (fino al rimbalzo indietro) richiedono una concentrazione altissima di carica positiva e di massa in una regione minuscola e centrale: il <strong>nucleo atomico</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> è il modello di Thomson («a panettone»), proprio quello <em>confutato</em> dall'esperimento.</li>
    <li><strong>B:</strong> è il postulato del modello di Bohr (1913), successivo a Rutherford.</li>
    <li><strong>D:</strong> il neutrone fu scoperto solo vent'anni dopo da James Chadwick (1932).</li>
    <li><strong>E:</strong> riguarda la scoperta degli isotopi (spettrometria di massa / Soddy–Aston), non lo scattering $\alpha$.</li>
  </ul>
</div>
`
    }
  ]
};
