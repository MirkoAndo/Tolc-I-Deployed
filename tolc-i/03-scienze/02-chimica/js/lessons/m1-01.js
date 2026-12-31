window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-01"] = {
  id: "m1-01",
  sections: {
    intro: String.raw`
<p>Questa lezione introduttiva apre il <strong>Modulo 1 — Materia, struttura atomica e tavola periodica</strong> e fornisce il vocabolario fondamentale indispensabile per affrontare l'intera sezione di Chimica del TOLC-I.</p>
<p>Anche se i quesiti di chimica del TOLC-I si concentrano spesso su atomi, legami, stechiometria e soluzioni, molte domande trasversali valutano la capacità di classificare correttamente un campione di materia (sostanza pura o miscela? elemento o composto?), di scegliere il metodo fisico più adatto per separare i componenti di un miscuglio e di distinguere una trasformazione fisica da una reazione chimica. Inoltre, la comprensione dei passaggi di stato e delle curve di riscaldamento ritorna continuamente nello studio dei composti, dell'acqua e delle soluzioni.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Descrivere a livello macroscopico e microscopico i tre <strong>stati di aggregazione</strong> della materia (solido, liquido, aeriforme) e nominare correttamente tutti i <strong>passaggi di stato</strong>, distinguendo tra processi esotermici ed endotermici.</li>
  <li>Interpretare una <strong>curva di riscaldamento</strong> riconoscendo le soste termiche e il significato del calore latente.</li>
  <li>Classificare qualsiasi campione come <strong>sostanza pura</strong> (elemento o composto) oppure come <strong>miscela</strong> (omogenea o eterogenea).</li>
  <li>Associare a ciascun tipo di miscela la corretta <strong>tecnica fisica di separazione</strong> (filtrazione, decantazione, centrifugazione, distillazione, estrazione, cristallizzazione, cromatografia).</li>
  <li>Distinguere con rigore tra <strong>trasformazioni fisiche</strong> e <strong>trasformazioni chimiche</strong> (reazioni), applicando la legge di conservazione della massa.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa lezione è il punto di partenza del percorso e non ha prerequisiti interni. Sono sufficienti nozioni generali di fisica elementare (concetto di massa, volume, temperatura e densità $\rho = m/V$).</p>
`,
    theory: String.raw`
<h3>1. Che cos'è la materia e come si aggrega</h3>
<p>La chimica studia la composizione, la struttura, le proprietà e le trasformazioni della <strong>materia</strong>, cioè di tutto ciò che possiede una <strong>massa</strong> e occupa un <strong>volume</strong> (non sono quindi materia la luce, il calore o il suono, che sono forme di energia o fenomeni ondulatori).</p>
<p>Dal punto di vista microscopico, la materia è costituita da particelle in continuo movimento (<strong>modello particellare</strong> o cinetico-molecolare). L'equilibrio tra due forze antagoniste — l'<strong>energia cinetica termica</strong>, che tende a disperdere le particelle, e le <strong>forze di attrazione interparticellari</strong>, che tendono a tenerle unite — determina i tre stati di aggregazione classici:</p>
<ul>
  <li><strong>Stato solido:</strong> le forze attrattive prevalgono nettamente sull'agitazione termica. Le particelle occupano posizioni fisse e compiono solo piccole oscillazioni attorno a esse (spesso in un reticolo ordinato, nei solidi cristallini). Un solido ha <em>forma propria</em> e <em>volume proprio</em>, ed è praticamente incomprimibile.</li>
  <li><strong>Stato liquido:</strong> le forze attrattive e l'energia cinetica si bilanciano parzialmente. Le particelle restano vicine e a contatto, ma possono scivolare le une sulle altre. Un liquido ha <em>volume proprio</em>, ma assume la <em>forma del recipiente</em> che lo contiene; è quasi incomprimibile.</li>
  <li><strong>Stato aeriforme (gas e vapori):</strong> l'energia cinetica domina ampiamente sulle attrazioni interparticellari. Le particelle sono molto distanti, si muovono rapidamente in modo caotico e urtano elasticamente fra loro e contro le pareti. Un aeriforme non ha né <em>forma propria</em> né <em>volume proprio</em>, occupa tutto il recipiente disponibile ed è fortemente comprimibile.</li>
</ul>
<p>Nel linguaggio chimico-fisico è utile distinguere tra <strong>gas</strong> e <strong>vapore</strong>: entrambi sono aeriformi, ma una sostanza è un <em>vapore</em> quando si trova al di sotto della propria temperatura critica $T_c$ (può essere liquefatta per semplice compressione a temperatura costante), mentre è un <em>gas</em> quando si trova sopra $T_c$ (occorre prima raffreddarla sotto $T_c$ per liquefarla).</p>

<h3>2. I passaggi di stato e le curve di riscaldamento</h3>
<p>Variando la temperatura o la pressione si può modificare il rapporto tra agitazione termica e forze attrattive, inducendo un <strong>passaggio di stato</strong>. I passaggi che procedono verso uno stato più disordinato (solido $\to$ liquido $\to$ aeriforme) richiedono fornitura di energia per vincere le attrazioni e sono quindi <strong>endotermici</strong> (<em>fusione, vaporizzazione, sublimazione</em>). I passaggi inversi verso stati più ordinati liberano energia e sono <strong>esotermici</strong> (<em>solidificazione, condensazione/liquefazione, brinamento</em>).</p>
<p>All'interno della vaporizzazione distinguiamo due fenomeni spesso confusi: l'<strong>evaporazione</strong> riguarda solo le molecole sulla superficie libera del liquido e avviene a qualsiasi temperatura; l'<strong>ebollizione</strong> coinvolge l'intero volume del liquido (con formazione di bolle di vapore) e avviene solo quando la tensione di vapore del liquido uguaglia la pressione esterna.</p>
<p>Se si riscalda in modo uniforme una <strong>sostanza pura</strong> a pressione costante, il grafico della temperatura in funzione del tempo (<strong>curva di riscaldamento</strong>) presenta tratti inclinati — in cui il calore fornito aumenta l'energia cinetica media e quindi la temperatura — alternati a tratti orizzontali chiamati <strong>soste termiche</strong>. Durante una sosta termica coesistono due stati di aggregazione (es. solido + liquido durante la fusione) e tutto il calore fornito (<em>calore latente</em>) viene impiegato per rompere le attrazioni tra le particelle, non per aumentare la temperatura. Al contrario, un <strong>miscuglio</strong> non presenta in generale temperature di fusione o di ebollizione nette e costanti: il cambiamento di stato avviene lungo un intervallo di temperature.</p>

<h3>3. Sostanze pure: elementi e composti</h3>
<p>La classificazione operativa della materia si fonda sulla composizione chimica e sulle tecniche necessarie per separarla:</p>
<ul>
  <li>Una <strong>sostanza pura</strong> è costituita da un solo tipo di unità strutturale (atomi o molecole/unità formula identici), ha composizione chimica costante e definita, e possiede proprietà fisiche intensive caratteristiche (densità, punto di fusione, punto di ebollizione a pressione data).</li>
  <li>Un <strong>elemento</strong> è una sostanza pura non scomponibile in sostanze più semplici mediante reazioni chimiche ordinarie, perché formata da atomi tutti con lo stesso numero atomico $Z$ (es. ferro $\text{Fe}$, ossigeno $\text{O}_2$, ozono $\text{O}_3$, grafite e diamante costituiti solo da carbonio $\text{C}$). Le diverse forme cristalline o molecolari dello stesso elemento nello stesso stato fisico si chiamano <strong>allotropi</strong>.</li>
  <li>Un <strong>composto</strong> è una sostanza pura formata da atomi di due o più elementi diversi combinati chimicamente secondo rapporti ponderali fissi e costanti (<strong>legge delle proporzioni definite di Proust</strong>), come l'acqua ($\text{H}_2\text{O}$), il cloruro di sodio ($\text{NaCl}$) o il glucosio ($\text{C}_6\text{H}_{12}\text{O}_6$). Un composto può essere scomposto nei suoi elementi solo tramite <em>trasformazioni chimiche</em> (es. elettrolisi dell'acqua), e possiede proprietà chimico-fisiche completamente diverse da quelle degli elementi che lo costituiscono.</li>
</ul>

<h3>4. Miscele omogenee ed eterogenee</h3>
<p>Quando due o più sostanze pure si uniscono fisicamente senza reagire chimicamente si ottiene una <strong>miscela</strong> (o <strong>miscuglio</strong>). A differenza di un composto, in una miscela le proporzioni tra i componenti possono variare liberamente e ciascun componente conserva la propria identità chimica (da cui la possibilità di separarli con metodi <em>fisici</em>).</p>
<ul>
  <li><strong>Miscela omogenea (soluzione):</strong> presenta una sola <strong>fase</strong> (porzione di materia delimitata da superfici nette con proprietà intensive uniformi in ogni punto). I componenti non sono distinguibili neppure al microscopio ottico. Esempi: aria filtrata, acqua e sale completamente disciolto, acqua e alcol, leghe metalliche come l'acciaio ($\text{Fe} + \text{C}$), il bronzo ($\text{Cu} + \text{Sn}$) e l'ottone ($\text{Cu} + \text{Zn}$).</li>
  <li><strong>Miscela eterogenea:</strong> è costituita da due o più fasi distinguibili a occhio nudo o al microscopio. Esempi: acqua e olio (liquidi immiscibili), acqua e sabbia (sospensione solido-liquido), nebbia (goccioline liquide in gas), fumo (particelle solide in gas), granito. Un caso particolare intermedio sono i <strong>colloidi</strong> (es. latte, maionese, gel), eterogenei a livello submicroscopico ma stabili e apparentemente uniformi a occhio nudo; si riconoscono tramite l'<em>effetto Tyndall</em> (diffusione di un fascio luminoso).</li>
</ul>

<h3>5. Metodi fisici di separazione e trasformazioni fisiche vs chimiche</h3>
<p>Poiché in una miscela non si rompono né si formano legami chimici forti tra i componenti, questi si possono separare sfruttando differenze in una <strong>proprietà fisica</strong> (dimensione delle particelle, densità, volatilità/punto di ebollizione, solubilità, magnetismo, affinità per una fase stazionaria o mobile). La scelta della tecnica corretta è un grande classico del TOLC-I:</p>
<ul>
  <li><strong>Filtrazione:</strong> separa un solido insolubile da un liquido o da un gas usando un mezzo poroso (es. sabbia e acqua).</li>
  <li><strong>Decantazione:</strong> separa fasi eterogenee sfruttando la diversa densità e la forza di gravità (es. olio e acqua con imbuto separatore).</li>
  <li><strong>Centrifugazione:</strong> accelera la decantazione mediante rotazione ad alta velocità (es. separazione di plasma e globuli rossi nel sangue).</li>
  <li><strong>Distillazione (semplice o frazionata):</strong> separa componenti di una soluzione sfruttando i diversi punti di ebollizione (es. acqua e sale per distillazione semplice; acqua ed etanolo o frazioni del petrolio per distillazione frazionata).</li>
  <li><strong>Cristallizzazione / evaporazione:</strong> recupera un solido disciolto allontanando il solvente o abbassando la temperatura.</li>
  <li><strong>Cromatografia:</strong> separa soluti in base alla diversa affinità (ripartizione) tra una fase mobile e una fase stazionaria (es. pigmenti di un inchiostro su carta).</li>
  <li><strong>Estrazione con solvente:</strong> trasferisce un componente da una miscela a un solvente in cui è molto più solubile.</li>
</ul>
<p>Infine, una <strong>trasformazione fisica</strong> modifica lo stato di aggregazione, la forma o la suddivisione di una sostanza senza alterarne la formula chimica né la natura delle molecole (es. fusione del ghiaccio, dissoluzione dello zucchero in acqua, sublimazione dello iodio). Una <strong>trasformazione chimica (reazione)</strong> comporta la rottura di legami preesistenti e la formazione di nuovi legami, generando una o più sostanze nuove con proprietà differenti (es. combustione del legno, arrugginimento del ferro, cottura di un uovo, effervescenza di bicarbonato e aceto). Segnali macroscopici tipici — ma non assoluti da soli — di una reazione sono variazione di colore, sviluppo di gas, formazione di un precipitato, emissione o assorbimento marcato di calore o luce.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Fase e sistema</div>
  <p>Si definisce <strong>fase</strong> ogni porzione omogenea di un sistema materiale, delimitata da superfici di separazione fisicamente individuabili, nella quale tutte le proprietà intensive (densità, composizione, temperatura, indice di rifrazione) sono uniformi in ogni punto. Un sistema è <strong>monofasico</strong> se presenta una sola fase, <strong>polifasico</strong> se ne presenta due o più (es. ghiaccio e acqua liquida costituiscono un sistema chimicamente puro ma <em>eterogeneo</em> perché composto da due fasi).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Grandezze intensive ed estensive</div>
  <p>Una proprietà fisica si dice <strong>intensiva</strong> se <em>non dipende</em> dalla quantità di materia considerata (es. temperatura, densità $\rho$, punto di fusione, punto di ebollizione, concentrazione). Si dice <strong>estensiva</strong> se <em>dipende</em> dalla quantità di materia e risulta additiva (es. massa $m$, volume $V$, energia interna, numero di moli $n$). Le sostanze pure si identificano tramite proprietà intensive.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Sostanza pura, elemento e composto</div>
  <p>Una <strong>sostanza pura</strong> è un sistema monocomponente con composizione definita e costante. Se è formata da atomi di un solo tipo (stesso $Z$) è un <strong>elemento</strong>; se è formata da atomi di due o più elementi chimicamente legati in rapporti fissi è un <strong>composto</strong>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Miscela (omogenea ed eterogenea)</div>
  <p>Una <strong>miscela</strong> (o miscuglio) è un sistema formato da due o più sostanze pure mescolate in proporzioni variabili senza che avvenga una reazione chimica. È <strong>omogenea</strong> (soluzione) se è monofasica; è <strong>eterogenea</strong> se presenta due o più fasi distinte.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Trasformazione fisica e trasformazione chimica</div>
  <p>Una <strong>trasformazione fisica</strong> altera lo stato fisico o la forma di una sostanza senza cambiarne la composizione molecolare (non nascono nuove specie chimiche). Una <strong>trasformazione chimica</strong> (reazione) trasforma una o più sostanze di partenza (<em>reagenti</em>) in una o più sostanze diverse (<em>prodotti</em>), modificando la connettività atomica.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Relazioni quantitative di base per lo studio della materia</div>
  <ul>
    <li><strong>Densità:</strong> $\rho = \dfrac{m}{V}$ (unità SI: $\text{kg/m}^3$; in chimica si usano spesso $\text{g/cm}^3 = \text{g/mL}$ per solidi e liquidi, $\text{g/L}$ per i gas).</li>
    <li><strong>Conversione di temperatura:</strong> $T(\text{K}) = t(^\circ\text{C}) + 273{,}15$ (spesso arrotondato a $+273$ nei quesiti TOLC-I). Nota che le variazioni coincidono: $\Delta T(\text{K}) = \Delta t(^\circ\text{C})$.</li>
    <li><strong>Calore sensibile (tratti inclinati della curva di riscaldamento):</strong> $Q = m \cdot c \cdot \Delta T$, dove $c$ è il calore specifico della sostanza in quello stato fisico.</li>
    <li><strong>Calore latente (soste termiche della curva di riscaldamento):</strong> $Q = m \cdot \lambda$, dove $\lambda$ è il calore latente di fusione ($\lambda_f$) o di vaporizzazione ($\lambda_v$).</li>
  </ul>
  <p><strong>Ambito di validità:</strong> le formule di $Q$ valgono in assenza di reazioni chimiche e a pressione costante. Poiché per l'acqua $\lambda_v \approx 2260\text{ J/g} \gg \lambda_f \approx 334\text{ J/g}$, la sosta termica di ebollizione è molto più lunga di quella di fusione a parità di potenza termica fornita.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Proprietà</th>
        <th>Solido</th>
        <th>Liquido</th>
        <th>Aeriforme (Gas / Vapore)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Forma</td>
        <td>Propria</td>
        <td>Del recipiente</td>
        <td>Del recipiente</td>
      </tr>
      <tr>
        <td>Volume</td>
        <td>Proprio</td>
        <td>Proprio</td>
        <td>Occupa tutto il volume disponibile</td>
      </tr>
      <tr>
        <td>Comprimibilità</td>
        <td>Trascurabile</td>
        <td>Molto bassa</td>
        <td>Elevata</td>
      </tr>
      <tr>
        <td>Forze attrattive vs $E_c$</td>
        <td>Attrazioni $\gg E_c$</td>
        <td>Attrazioni $\approx E_c$</td>
        <td>$E_c \gg$ attrazioni</td>
      </tr>
      <tr>
        <td>Moto delle particelle</td>
        <td>Vibrazioni attorno a posizioni fisse</td>
        <td>Traslazioni brevi e scorrimento</td>
        <td>Moto rettilineo rapido e disordinato</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Caratteristica</th>
        <th>Elemento</th>
        <th>Composto</th>
        <th>Miscela omogenea</th>
        <th>Miscela eterogenea</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Numero di fasi (stato fissato)</td>
        <td>$1$</td>
        <td>$1$</td>
        <td>$1$</td>
        <td>$\ge 2$</td>
      </tr>
      <tr>
        <td>Composizione</td>
        <td>Un solo tipo di atomi</td>
        <td>Fissa e definita</td>
        <td>Variabile</td>
        <td>Variabile</td>
      </tr>
      <tr>
        <td>Separazione componenti</td>
        <td>Non scomponibile chimicamente</td>
        <td>Solo metodi chimici</td>
        <td>Metodi fisici (es. distillazione)</td>
        <td>Metodi fisici (es. filtrazione)</td>
      </tr>
      <tr>
        <td>Esempio tipico</td>
        <td>$\text{O}_2$, $\text{Fe}$, $\text{N}_2$, $\text{Au}$</td>
        <td>$\text{H}_2\text{O}$, $\text{CO}_2$, $\text{NaCl}$</td>
        <td>Aria, acciaio, acqua salata</td>
        <td>Acqua e olio, granito, nebbia</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché la temperatura resta costante durante una sosta termica?</div>
  <p>La temperatura assoluta $T$ è una misura macroscopica dell'<strong>energia cinetica media di traslazione</strong> delle particelle: $E_{c,\text{media}} = \dfrac{3}{2} k_B T$. L'energia interna totale $U$ di un sistema è però la somma di due contributi:</p>
  $$U = E_c + E_p$$
  <p>dove $E_p$ è l'<strong>energia potenziale interparticellare</strong> legata alle distanze e alle forze di attrazione tra le molecole. Quando il ghiaccio fonde a $0\,^\circ\text{C}$ (o l'acqua bolle a $100\,^\circ\text{C}$ a $1\text{ atm}$), il calore fornito dall'esterno ($Q > 0$) non incrementa $E_c$ — quindi $\Delta T = 0$ — ma viene interamente convertito in aumento di energia potenziale $\Delta E_p$ per allentare o rompere il reticolo di legami deboli tra le molecole. Solo quando l'ultima molecola ha cambiato stato, il calore fornito torna ad aumentare $E_c$ e la temperatura riprende a salire.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché la legge delle proporzioni definite distingue composti e miscele?</div>
  <p>In un composto come il monossido di carbonio ($\text{CO}$) o l'anidride carbonica ($\text{CO}_2$), gli atomi sono legati in rapporti interi piccoli (rispettivamente $1:1$ e $1:2$). Poiché ogni atomo di $\text{C}$ e di $\text{O}$ ha massa media ben definita ($12\text{ u}$ e $16\text{ u}$), il rapporto tra la massa di ossigeno e quella di carbonio in qualsiasi campione puro di $\text{CO}_2$ deve necessariamente valere:</p>
  $$\frac{m_{\text{O}}}{m_{\text{C}}} = \frac{2 \cdot 16}{12} = \frac{32}{12} = \frac{8}{3} \approx 2{,}67.$$
  <p>In una miscela (es. acqua e sale), invece, non esiste un legame chimico fisso che vincoli il numero di particelle di soluto rispetto a quelle di solvente: il rapporto $m_{\text{NaCl}}/m_{\text{H}_2\text{O}}$ può assumere qualsiasi valore continuo fino al limite di solubilità. Questo criterio matematico permette di verificare se un dato sperimentale appartiene a un composto puro o a un miscuglio.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Classificazione sistematica di campioni quotidiani</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Classifica ciascuno dei seguenti sistemi come <em>elemento</em>, <em>composto</em>, <em>miscela omogenea</em> o <em>miscela eterogenea</em>: (a) ozono puro ($\text{O}_3$); (b) aria secca e filtrata; (c) acqua distillata con cubetti di ghiaccio; (d) bronzo; (e) biossido di carbonio ($\text{CO}_2$) gassoso.</p>
    <ol class="step-list">
      <li><strong>(a) Ozono ($\text{O}_3$):</strong> contiene solo atomi di ossigeno ($Z = 8$). Anche se le molecole sono triatomiche, è costituito da un solo elemento $\Rightarrow$ <strong>elemento</strong> (forma allotropica dell'ossigeno).</li>
      <li><strong>(b) Aria secca e filtrata:</strong> contiene più sostanze gassose ($\text{N}_2, \text{O}_2, \text{Ar}, \text{CO}_2$) mescolate uniformemente in un'unica fase gassosa $\Rightarrow$ <strong>miscela omogenea</strong>.</li>
      <li><strong>(c) Acqua distillata con cubetti di ghiaccio:</strong> chimicamente è una sola sostanza pura ($\text{H}_2\text{O}$), quindi un <strong>composto</strong>; dal punto di vista delle fasi è però un sistema <em>eterogeneo</em> perché coesistono fase solida e fase liquida separate da superfici nette.</li>
      <li><strong>(d) Bronzo:</strong> è una lega metallica di rame ($\text{Cu}$) e stagno ($\text{Sn}$) in proporzioni variabili ma uniformi in un'unica fase solida $\Rightarrow$ <strong>miscela omogenea</strong>.</li>
      <li><strong>(e) $\text{CO}_2$ gassoso:</strong> un solo tipo di molecole formate da due elementi diversi ($\text{C}$ e $\text{O}$) in rapporto fisso $1:2$ $\Rightarrow$ <strong>composto</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Progettare una sequenza di separazione in laboratorio</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Disponi di una miscela contenente <em>limatura di ferro</em>, <em>sabbia quarzosa</em> ($\text{SiO}_2$), <em>cloruro di sodio</em> ($\text{NaCl}$) e <em>acqua distillata</em>. Descrivi la sequenza minima di operazioni fisiche per recuperare singolarmente e puri tutti e quattro i componenti.</p>
    <ol class="step-list">
      <li><strong>Separazione magnetica (calamita):</strong> la limatura di ferro è ferromagnetica, mentre sabbia, sale e acqua non lo sono. Avvicinando una calamita (protetta da pellicola) si recupera subito il ferro puro.</li>
      <li><strong>Filtrazione:</strong> ciò che resta è una sospensione eterogenea di sabbia insolubile in una soluzione acquosa di $\text{NaCl}$. Versando su carta da filtro, la sabbia resta come residuo sul filtro mentre passa il filtrato (acqua + sale disciolto).</li>
      <li><strong>Distillazione semplice:</strong> la soluzione acquosa di $\text{NaCl}$ è omogenea. Riscaldandola in un distillatore, l'acqua (basso punto di ebollizione, $100\,^\circ\text{C}$) vaporizza e poi condensa nel refrigerante venendo raccolta pura; nel pallone rimane il sale cristallino ($\text{NaCl}$). <em>Nota:</em> la semplice evaporazione all'aria permetterebbe di recuperare solo il sale, ma si perderebbe l'acqua.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Lettura di una curva di riscaldamento e calcolo del calore</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un campione solido puro di massa $m = 200\text{ g}$ viene riscaldato uniformemente da $20\,^\circ\text{C}$ fino a $110\,^\circ\text{C}$ a pressione atmosferica. La curva di riscaldamento mostra due soste termiche: una a $40\,^\circ\text{C}$ (durata $2\text{ min}$) e una a $90\,^\circ\text{C}$ (durata $8\text{ min}$). (a) In quale stato si trova la sostanza a $65\,^\circ\text{C}$? (b) Qual è il rapporto tra il calore latente di vaporizzazione e quello di fusione? (c) Se la potenza termica fornita è costante e pari a $50\text{ W}$, quanto vale $\lambda_f$?</p>
    <ol class="step-list">
      <li><strong>Interpretazione delle soste:</strong> la prima sosta ($40\,^\circ\text{C}$) è il punto di fusione $T_f$; la seconda sosta ($90\,^\circ\text{C}$) è il punto di ebollizione $T_{eb}$. Poiché $T_f < 65\,^\circ\text{C} < T_{eb}$, a $65\,^\circ\text{C}$ la sostanza si trova allo <strong>stato liquido</strong>.</li>
      <li><strong>Rapporto tra i calori latenti:</strong> a potenza costante $P$, il calore fornito in un intervallo $\Delta t$ è $Q = P \cdot \Delta t$. Quindi:
      $$\frac{\lambda_v}{\lambda_f} = \frac{Q_v / m}{Q_f / m} = \frac{P \cdot \Delta t_v}{P \cdot \Delta t_f} = \frac{8\text{ min}}{2\text{ min}} = 4.$$
      Il calore latente di vaporizzazione è esattamente $4$ volte quello di fusione.</li>
      <li><strong>Calcolo numerico di $\lambda_f$:</strong> in $2\text{ min} = 120\text{ s}$ il sistema riceve $Q_f = P \cdot \Delta t_f = 50\text{ W} \cdot 120\text{ s} = 6000\text{ J}$. Dividendo per la massa $m = 200\text{ g} = 0{,}2\text{ kg}$:
      $$\lambda_f = \frac{6000\text{ J}}{200\text{ g}} = 30\text{ J/g} = 30\text{ kJ/kg}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 280" width="720" height="280" role="img" aria-label="Schema dei passaggi di stato tra solido, liquido e aeriforme con processi endotermici ed esotermici">
    <!-- Legend -->
    <line x1="170" y1="26" x2="215" y2="26" stroke="#f78166" stroke-width="2.5"></line>
    <text x="225" y="30" font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3">Endotermico (assorbe calore, ΔH &gt; 0)</text>
    <line x1="455" y1="26" x2="500" y2="26" stroke="#58a6ff" stroke-width="2.5"></line>
    <text x="510" y="30" font-family="system-ui, sans-serif" font-size="12" fill="#e6edf3">Esotermico (cede calore, ΔH &lt; 0)</text>

    <!-- Arrow marker definitions -->
    <defs>
      <marker id="arr-endo" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
        <path d="M0,1 L8,4.5 L0,8 Z" fill="#f78166"></path>
      </marker>
      <marker id="arr-exo" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
        <path d="M0,1 L8,4.5 L0,8 Z" fill="#58a6ff"></path>
      </marker>
    </defs>

    <!-- State boxes -->
    <rect x="45" y="135" width="150" height="68" rx="8" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="120" y="164" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#e6edf3" text-anchor="middle">SOLIDO</text>
    <text x="120" y="185" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Ordine massimo · forma propria</text>

    <rect x="285" y="135" width="150" height="68" rx="8" fill="rgba(57, 197, 207, 0.14)" stroke="#39c5cf" stroke-width="2"></rect>
    <text x="360" y="164" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#e6edf3" text-anchor="middle">LIQUIDO</text>
    <text x="360" y="185" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Ordine medio · volume proprio</text>

    <rect x="525" y="135" width="150" height="68" rx="8" fill="rgba(247, 129, 102, 0.14)" stroke="#f78166" stroke-width="2"></rect>
    <text x="600" y="164" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#e6edf3" text-anchor="middle">AERIFORME</text>
    <text x="600" y="185" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Disordine alto · comprimibile</text>

    <!-- Solid <-> Liquid -->
    <line x1="200" y1="156" x2="278" y2="156" stroke="#f78166" stroke-width="2.2" marker-end="url(#arr-endo)"></line>
    <text x="240" y="147" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#f78166" text-anchor="middle">Fusione</text>

    <line x1="280" y1="184" x2="202" y2="184" stroke="#58a6ff" stroke-width="2.2" marker-end="url(#arr-exo)"></line>
    <text x="240" y="201" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#58a6ff" text-anchor="middle">Solidificazione</text>

    <!-- Liquid <-> Gas -->
    <line x1="440" y1="156" x2="518" y2="156" stroke="#f78166" stroke-width="2.2" marker-end="url(#arr-endo)"></line>
    <text x="480" y="147" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#f78166" text-anchor="middle">Vaporizzazione</text>

    <line x1="520" y1="184" x2="442" y2="184" stroke="#58a6ff" stroke-width="2.2" marker-end="url(#arr-exo)"></line>
    <text x="480" y="201" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#58a6ff" text-anchor="middle">Condensazione</text>

    <!-- Sublimation (top arc) -->
    <path d="M 120 130 Q 360 35 596 130" fill="none" stroke="#f78166" stroke-width="2.2" marker-end="url(#arr-endo)"></path>
    <rect x="305" y="64" width="110" height="22" rx="4" fill="#161b22" stroke="#f78166" stroke-width="1"></rect>
    <text x="360" y="79" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#f78166" text-anchor="middle">Sublimazione</text>

    <!-- Deposition / Brinamento (bottom arc) -->
    <path d="M 600 208 Q 360 288 124 208" fill="none" stroke="#58a6ff" stroke-width="2.2" marker-end="url(#arr-exo)"></path>
    <rect x="305" y="236" width="110" height="22" rx="4" fill="#161b22" stroke="#58a6ff" stroke-width="1"></rect>
    <text x="360" y="251" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#58a6ff" text-anchor="middle">Brinamento</text>
  </svg>
  <div class="visual-caption">Figura 1 — Mappa dei sei passaggi di stato fondamentali. Da sinistra a destra il disordine cresce (processi endotermici); da destra a sinistra il disordine diminuisce (processi esotermici).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 265" width="720" height="265" role="img" aria-label="Curva di riscaldamento di una sostanza pura (acqua a 1 atm) con soste termiche a 0 e 100 gradi Celsius">
    <!-- Grid lines -->
    <g stroke="#30363d" stroke-width="1" stroke-dasharray="4,4">
      <line x1="80" y1="75" x2="665" y2="75"></line>
      <line x1="80" y1="185" x2="665" y2="185"></line>
      <line x1="150" y1="30" x2="150" y2="220"></line>
      <line x1="255" y1="30" x2="255" y2="220"></line>
      <line x1="395" y1="30" x2="395" y2="220"></line>
      <line x1="590" y1="30" x2="590" y2="220"></line>
    </g>

    <!-- Axes -->
    <line x1="80" y1="220" x2="675" y2="220" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="80" y1="220" x2="80" y2="25" stroke="#c9d1d9" stroke-width="2"></line>

    <!-- Axis labels -->
    <text x="375" y="252" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="#e6edf3" text-anchor="middle">Tempo (calore fornito a potenza costante)</text>
    <text x="24" y="128" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="#e6edf3" text-anchor="middle" transform="rotate(-90 24 128)">Temperatura (°C)</text>

    <!-- Y tick labels -->
    <text x="72" y="189" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="end">0 °C</text>
    <text x="72" y="79" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="end">100 °C</text>
    <text x="72" y="218" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="end">-20</text>

    <!-- Heating curve -->
    <polyline points="85,212 150,185" fill="none" stroke="#58a6ff" stroke-width="3.2" stroke-linecap="round"></polyline>
    <polyline points="150,185 255,185" fill="none" stroke="#e3b341" stroke-width="3.5" stroke-linecap="round"></polyline>
    <polyline points="255,185 395,75" fill="none" stroke="#39c5cf" stroke-width="3.2" stroke-linecap="round"></polyline>
    <polyline points="395,75 590,75" fill="none" stroke="#f78166" stroke-width="3.5" stroke-linecap="round"></polyline>
    <polyline points="590,75 660,36" fill="none" stroke="#d2a8ff" stroke-width="3.2" stroke-linecap="round"></polyline>

    <!-- Phase transition points -->
    <circle cx="150" cy="185" r="4" fill="#e3b341"></circle>
    <circle cx="255" cy="185" r="4" fill="#e3b341"></circle>
    <circle cx="395" cy="75" r="4" fill="#f78166"></circle>
    <circle cx="590" cy="75" r="4" fill="#f78166"></circle>

    <!-- Annotations -->
    <text x="112" y="190" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Solido</text>
    <text x="202" y="171" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">Sosta: fusione</text>
    <text x="202" y="203" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">S + L (Q = m·λf)</text>

    <text x="310" y="122" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle" transform="rotate(-38 310 122)">Liquido</text>

    <text x="492" y="61" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">Sosta: ebollizione</text>
    <text x="492" y="94" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">L + V (Q = m·λv)</text>

    <text x="642" y="64" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">Vapore</text>
  </svg>
  <div class="visual-caption">Figura 2 — Curva di riscaldamento tipica dell'acqua pura a pressione atmosferica ($1\text{ atm}$). Nei tratti orizzontali ($\Delta T = 0$) l'energia fornita è assorbita come calore latente; la sosta di ebollizione è molto più estesa perché $\lambda_v \gg \lambda_f$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere la molecola poliatomica di un elemento con un composto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{O}_2$, $\text{N}_2$ e $\text{O}_3$ sono composti perché contengono più di un atomo».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un composto richiede almeno <em>due elementi diversi</em>. $\text{O}_2$ e $\text{O}_3$ contengono solo atomi di ossigeno: sono quindi sostanze semplici (elementi) in forma molecolare.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> conta quanti <em>simboli chimici distinti</em> compaiono nella formula: $1$ solo simbolo $\Rightarrow$ elemento; $\ge 2$ simboli diversi $\Rightarrow$ composto.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che la temperatura aumenti durante la fusione o l'ebollizione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se alzo al massimo la fiamma sotto la pentola, l'acqua che bolle supera i $100\,^\circ\text{C}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> a pressione costante ($1\text{ atm}$) l'acqua pura bolle sempre a $100\,^\circ\text{C}$. Una fiamma più alta aumenta solo la <em>velocità</em> di evaporazione (fornisce più $\text{J/s}$), senza alzare la temperatura della sosta termica.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per aumentare il punto di ebollizione dell'acqua bisogna aumentare la pressione esterna (es. pentola a pressione) oppure aggiungere un soluto non volatile (innalzamento ebullioscopico).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare una miscela omogenea per un composto (o la filtrazione per la distillazione)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Per separare il sale sciolto in acqua uso una filtrazione con carta da filtro molto fine».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in una soluzione gli ioni $\text{Na}^+$ e $\text{Cl}^-$ hanno dimensioni sub-nanometriche e attraversano liberamente qualsiasi filtro di carta insieme alle molecole d'acqua.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la filtrazione funziona solo per miscele eterogenee (solido sospeso). Per soluzioni omogenee si ricorre a distillazione, evaporazione/cristallizzazione o cromatografia.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Considerare reazione chimica la dissoluzione di zucchero o l'ebollizione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «L'ebollizione dell'acqua forma gas, quindi è una reazione chimica che produce idrogeno e ossigeno».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le bolle d'acqua in ebollizione contengono ancora molecole di $\text{H}_2\text{O}$ allo stato di vapore: i legami covalenti $\text{O–H}$ non si rompono. È quindi una trasformazione fisica reversibile.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> chiediti sempre se la formula chimica cambia ($\text{H}_2\text{O}_{(l)} \to \text{H}_2\text{O}_{(g)}$: fisica; $2\text{H}_2\text{O}_{(l)} \to 2\text{H}_2{}_{(g)} + \text{O}_2{}_{(g)}$: chimica).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Stati della materia:</strong> solido (forma e volume propri), liquido (volume proprio, forma del recipiente), aeriforme (né forma né volume propri, comprimibile). I gas sono sopra $T_c$, i vapori sotto $T_c$.</li>
    <li><strong>Passaggi di stato:</strong> fusione, vaporizzazione e sublimazione sono <em>endotermici</em>; solidificazione, condensazione e brinamento sono <em>esotermici</em>.</li>
    <li><strong>Curva di riscaldamento:</strong> per una sostanza pura a $P$ costante compaiono soste termiche orizzontali ($\Delta T = 0$, calore latente $Q = m\lambda$); nei miscugli il passaggio avviene in un intervallo di temperature.</li>
    <li><strong>Classificazione:</strong> le sostanze pure hanno composizione fissa (elementi: $1$ tipo di atomo; composti: $\ge 2$ elementi in rapporto costante). Le miscele hanno composizione variabile (omogenee = $1$ fase; eterogenee = $\ge 2$ fasi).</li>
    <li><strong>Separazione fisica:</strong> filtrazione/decantazione/centrifugazione per miscele eterogenee; distillazione/cristallizzazione/cromatografia per soluzioni omogenee.</li>
    <li><strong>Fisica vs chimica:</strong> una trasformazione fisica conserva la formula chimica delle sostanze; una reazione chimica genera nuove sostanze con proprietà differenti.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Indica per ciascuno dei seguenti passaggi di stato se è <strong>endotermico</strong> o <strong>esotermico</strong> e qual è lo stato iniziale e finale: (a) formazione della brina sui vetri; (b) sublimazione del ghiaccio secco ($\text{CO}_2$ solida); (c) condensazione del vapore su uno specchio freddo.</p>`,
      answer: String.raw`(a) aeriforme $\to$ solido, esotermico; (b) solido $\to$ aeriforme, endotermico; (c) aeriforme $\to$ liquido, esotermico.`,
      solution: String.raw`
<ol>
  <li><strong>(a) Brinamento:</strong> passaggio diretto dallo stato <em>aeriforme</em> (vapore acqueo) allo stato <em>solido</em> (cristalli di ghiaccio). Il sistema diventa più ordinato cedendo calore all'ambiente $\Rightarrow$ <strong>esotermico</strong>.</li>
  <li><strong>(b) Sublimazione:</strong> passaggio diretto dallo stato <em>solido</em> allo stato <em>aeriforme</em>. Occorre energia per vincere le forze intermolecolari del reticolo solido $\Rightarrow$ <strong>endotermico</strong>.</li>
  <li><strong>(c) Condensazione:</strong> passaggio dallo stato <em>aeriforme</em> allo stato <em>liquido</em>. Le particelle rallentano e liberano energia verso lo specchio freddo $\Rightarrow$ <strong>esotermico</strong>.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Classifica le seguenti trasformazioni come <strong>fisiche</strong> o <strong>chimiche</strong>: (a) taglio di un foglio di alluminio; (b) arrugginimento di un chiodo di ferro; (c) evaporazione dell'alcol etilico; (d) digestione del pane nello stomaco; (e) formazione di un cubetto di ghiaccio.</p>`,
      answer: String.raw`(a) fisica; (b) chimica; (c) fisica; (d) chimica; (e) fisica.`,
      solution: String.raw`
<ul>
  <li><strong>(a) Fisica:</strong> cambia solo forma e dimensione, la composizione resta alluminio ($\text{Al}$).</li>
  <li><strong>(b) Chimica:</strong> il ferro reagisce con ossigeno e umidità formando ossidi di ferro (ruggine), una sostanza nuova.</li>
  <li><strong>(c) Fisica:</strong> è un passaggio di stato ($\text{C}_2\text{H}_5\text{OH}_{(l)} \to \text{C}_2\text{H}_5\text{OH}_{(g)}$); la molecola non si trasforma.</li>
  <li><strong>(d) Chimica:</strong> gli enzimi idrolizzano l'amido in molecole più piccole (glucosio), rompendo e formando legami chimici.</li>
  <li><strong>(e) Fisica:</strong> solidificazione dell'acqua; la formula rimane $\text{H}_2\text{O}$.</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Si fornisce calore con potenza costante a $100\text{ g}$ di acqua inizialmente a $0\,^\circ\text{C}$ (già completamente liquida) fino a portarla a $100\,^\circ\text{C}$ (senza farla evaporare). Calcola la quantità di calore assorbita $Q_1$ e confrontala con il calore $Q_2$ necessario per trasformare completamente quei $100\text{ g}$ di acqua bollente in vapore a $100\,^\circ\text{C}$. (Usa $c_{\text{H}_2\text{O}} = 4{,}18\text{ J/(g}\cdot\text{K)}$ e $\lambda_v = 2260\text{ J/g}$.) </p>`,
      answer: String.raw`$Q_1 = 41{,}8\text{ kJ}$; $Q_2 = 226\text{ kJ}$ ($Q_2 \approx 5{,}4 \cdot Q_1$).`,
      solution: String.raw`
<ol>
  <li><strong>Riscaldamento del liquido da $0\,^\circ\text{C}$ a $100\,^\circ\text{C}$:</strong>
  $$Q_1 = m \cdot c \cdot \Delta T = 100\text{ g} \cdot 4{,}18\text{ J/(g}\cdot\text{K)} \cdot 100\text{ K} = 41\,800\text{ J} = 41{,}8\text{ kJ}.$$</li>
  <li><strong>Vaporizzazione completa a $100\,^\circ\text{C}$ (sosta termica):</strong>
  $$Q_2 = m \cdot \lambda_v = 100\text{ g} \cdot 2260\text{ J/g} = 226\,000\text{ J} = 226\text{ kJ}.$$</li>
  <li><strong>Confronto:</strong> $\dfrac{Q_2}{Q_1} = \dfrac{226}{41{,}8} \approx 5{,}4$. Far bollire via tutta l'acqua richiede più del quintuplo dell'energia usata per portarla da $0$ a $100\,^\circ\text{C}$!</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un chimico analizza due campioni gassosi puri formati solo da zolfo e ossigeno. Nel Campione 1 ci sono $16\text{ g}$ di zolfo e $16\text{ g}$ di ossigeno. Nel Campione 2 ci sono $20\text{ g}$ di zolfo e $30\text{ g}$ di ossigeno. I due campioni appartengono allo stesso composto? Giustifica la risposta.</p>`,
      answer: String.raw`No, sono due composti diversi (infatti i rapporti $m_{\text{O}}/m_{\text{S}}$ valgono $1{,}0$ e $1{,}5$).`,
      solution: String.raw`
<p>Applichiamo la legge delle proporzioni definite (Proust) confrontando il rapporto ponderale $m_{\text{O}}/m_{\text{S}}$:</p>
<ol>
  <li><strong>Campione 1:</strong> $\dfrac{m_{\text{O}}}{m_{\text{S}}} = \dfrac{16\text{ g}}{16\text{ g}} = 1{,}00$ (corrisponde al diossido di zolfo, $\text{SO}_2$: $32/32 = 1$).</li>
  <li><strong>Campione 2:</strong> $\dfrac{m_{\text{O}}}{m_{\text{S}}} = \dfrac{30\text{ g}}{20\text{ g}} = 1{,}50$ (corrisponde al triossido di zolfo, $\text{SO}_3$: $48/32 = 1{,}5$).</li>
  <li>Poiché il rapporto è diverso, i due campioni <strong>non</strong> possono essere lo stesso composto puro. Il rapporto tra le due masse di ossigeno combinate con la stessa massa di zolfo è $1{,}50 / 1{,}00 = 3/2$ (un rapporto di interi piccoli, come previsto dalla <em>legge di Dalton</em>).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti tecniche di laboratorio è la più idonea per separare <strong>acqua ed etanolo</strong> (due liquidi completamente miscibili con punti di ebollizione rispettivamente di $100\,^\circ\text{C}$ e $78{,}4\,^\circ\text{C}$) recuperando entrambi i componenti con elevata purezza?</p>`,
      options: [
        { label: "A", text: String.raw`Filtrazione sotto vuoto` },
        { label: "B", text: String.raw`Decantazione con imbuto separatore` },
        { label: "C", text: String.raw`Distillazione frazionata` },
        { label: "D", text: String.raw`Centrifugazione` },
        { label: "E", text: String.raw`Sublimazione` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Acqua ed etanolo formano una <strong>miscela omogenea</strong> (soluzione liquido-liquido). Poiché i loro punti di ebollizione differiscono di soli $21{,}6\,^\circ\text{C}$, la tecnica elettiva è la <strong>distillazione frazionata</strong> (con colonna di rettifica), che permette di ottenere successivi cicli di vaporizzazione e condensazione arricchendo il vapore nel componente più volatile (etanolo).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (Filtrazione):</strong> separa solo solidi insolubili da liquidi o gas; non agisce su due liquidi miscibili.</li>
    <li><strong>B (Decantazione con imbuto separatore):</strong> richiede due liquidi <em>immiscibili</em> di diversa densità (es. acqua e olio).</li>
    <li><strong>D (Centrifugazione):</strong> separa fasi eterogenee di diversa densità (es. sospensioni), non soluzioni molecolari.</li>
    <li><strong>E (Sublimazione):</strong> si applica a solidi che passano direttamente allo stato gassoso (es. iodio, naftalene).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti affermazioni descrive correttamente una differenza tra un <strong>composto puro</strong> e una <strong>miscela omogenea</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`La miscela omogenea è formata da due o più fasi visibili, il composto da una sola fase` },
        { label: "B", text: String.raw`Il composto ha composizione variabile a piacere, la miscela omogenea ha composizione fissa` },
        { label: "C", text: String.raw`I componenti di una miscela omogenea si separano con metodi chimici, quelli del composto con metodi fisici` },
        { label: "D", text: String.raw`Il composto presenta temperatura di ebollizione netta e costante a pressione data, la miscela omogenea generalmente no` },
        { label: "E", text: String.raw`Una miscela omogenea contiene sempre almeno un metallo` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Una sostanza pura (elemento o composto) bolle a una <strong>temperatura precisa e costante</strong> a pressione fissata (sosta termica netta nella curva di riscaldamento). Una miscela omogenea (es. acqua salata o miscela acqua-alcol) varia invece la propria composizione mentre un componente vaporizza più dell'altro, e pertanto passa di stato lungo un <em>intervallo di temperature</em>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> sia il composto puro sia la miscela omogenea (in un unico stato fisico) sono <em>monofasici</em>.</li>
    <li><strong>B:</strong> inverte esattamente le definizioni: è il composto ad avere composizione fissa (Proust), la miscela l'ha variabile.</li>
    <li><strong>C:</strong> inverte i metodi di separazione: le miscele si separano fisicamente, i composti chimicamente.</li>
    <li><strong>E:</strong> falso; esempi di miscele omogenee non metalliche sono aria, acqua e zucchero, acqua e alcol.</li>
  </ul>
</div>
`
    }
  ]
};
