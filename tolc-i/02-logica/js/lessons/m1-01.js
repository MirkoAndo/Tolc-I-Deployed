window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-01"] = {
  id: "m1-01",
  sections: {
    intro: String.raw`
<p>Questa prima lezione costituisce una <strong>integrazione fondamentale TOLC-I</strong> che introduce la cassetta degli attrezzi della logica proposizionale. Quasi tutti i quesiti della sezione <em>Logica</em> del TOLC-I — dai sillogismi alle implicazioni in linguaggio naturale, fino agli enigmi di verità e menzogna — si risolvono in pochi secondi se si sa tradurre una frase in forma simbolica, negarla senza errori e riconoscere le sue forme equivalenti.</p>
<p>Nel linguaggio quotidiano tendiamo a confondere frasi come «se piove, prendo l'ombrello», «prendo l'ombrello solo se piove» e «se non piove, non prendo l'ombrello». La logica formale elimina ogni ambiguità: fissa regole esatte sui valori di verità e trasforma l'intuizione incerta in un calcolo verificabile.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere che cosa è una <strong>proposizione logica</strong> e distinguere enunciati apofantici da domande, comandi o frasi prive di valore di verità determinato.</li>
  <li>Padroneggiare le <strong>tavole di verità</strong> dei cinque connettivi principali: negazione ($\neg$), congiunzione ($\land$), disgiunzione inclusiva ($\lor$) ed esclusiva ($\dot{\lor}$), implicazione materiale ($\Rightarrow$) e doppia implicazione ($\Leftrightarrow$).</li>
  <li>Distinguere con precisione <strong>condizione sufficiente</strong>, <strong>condizione necessaria</strong> e <strong>condizione necessaria e sufficiente</strong>.</li>
  <li>Costruire e riconoscere la <strong>contronominale</strong> ($\neg q \Rightarrow \neg p$) come unica forma sempre equivalente all'implicazione diretta ($p \Rightarrow q$).</li>
  <li>Applicare correttamente le <strong>leggi di De Morgan</strong> e negare un'implicazione ($\neg(p \Rightarrow q) \equiv p \land \neg q$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa lezione non ha prerequisiti interni al modulo. È sufficiente una normale dimestichezza con la lettura di frasi italiane e con i simboli elementari della teoria degli insiemi ($\subseteq$, $\cap$, $\cup$).</p>
`,
    theory: String.raw`
<h3>1. Che cos'è una proposizione logica?</h3>
<p>In logica classica si lavora esclusivamente con enunciati ai quali si può attribuire in modo univoco uno tra due soli <strong>valori di verità</strong>: <em>Vero</em> ($V$, oppure $1$) o <em>Falso</em> ($F$, oppure $0$). Vale il <strong>principio del terzo escluso</strong> (una proposizione o è vera o è falsa, senza una terza opzione) e il <strong>principio di non contraddizione</strong> (una proposizione non può essere contemporaneamente vera e falsa).</p>
<p>Non sono proposizioni logiche le domande («Che ore sono?»), gli ordini («Chiudi la porta!»), le esclamazioni («Che bella giornata!») né le frasi soggettive o con variabili non quantificate («$x + 2 = 5$» diventa proposizione solo quando fissiamo il valore di $x$, ad esempio «$3 + 2 = 5$» è vera e «$4 + 2 = 5$» è falsa).</p>

<h3>2. Connettivi logici e composizione di enunciati</h3>
<p>Una proposizione <strong>atomica</strong> (o semplice) non contiene al suo interno altri connettivi: per esempio $p =$ «$6$ è pari». Combinando proposizioni atomiche tramite <strong>connettivi logici</strong> si ottengono proposizioni <strong>composte</strong>, il cui valore di verità dipende interamente dai valori di verità delle componenti:</p>
<ul>
  <li><strong>Negazione ($\neg p$, «non $p$»):</strong> inverte il valore di verità. Se $p$ è vera, $\neg p$ è falsa; se $p$ è falsa, $\neg p$ è vera. Una doppia negazione si annulla: $\neg(\neg p) \equiv p$.</li>
  <li><strong>Congiunzione ($p \land q$, «$p$ e $q$»):</strong> è vera <em>soltanto</em> quando entrambe $p$ e $q$ sono vere. Basta una sola componente falsa per rendere falsa l'intera congiunzione.</li>
  <li><strong>Disgiunzione inclusiva ($p \lor q$, «$p$ o $q$»):</strong> in logica matematica e nel TOLC-I la «o» è, salvo avviso esplicito, <strong>inclusiva</strong> (il <em>vel</em> latino): è vera se è vera $p$, se è vera $q$ oppure se sono vere <em>entrambe</em>. È falsa solo quando sono false entrambe.</li>
  <li><strong>Disgiunzione esclusiva ($p \dot{\lor} q$, «o $p$ o $q$, ma non entrambe»):</strong> corrisponde all'<em>aut</em> latino. È vera esattamente quando $p$ e $q$ hanno valori di verità <em>diversi</em> (una vera e una falsa).</li>
</ul>

<h3>3. L'implicazione materiale ($p \Rightarrow q$)</h3>
<p>L'implicazione «se $p$, allora $q$» collega un <strong>antecedente</strong> (ipotesi) $p$ a un <strong>conseguente</strong> (tesi) $q$. L'unico modo in cui una promessa del tipo «se prendi $30$ all'esame, ti regalo un libro» viene infranta è il caso in cui tu prendi $30$ ($p$ è vera) <strong>e</strong> io non ti regalo il libro ($q$ è falsa).</p>
<p>Se invece non prendi $30$ ($p$ è falsa), la promessa <em>non è violata</em> né se ti regalo comunque il libro ($q$ vera) né se non te lo regalo ($q$ falsa): in entrambi i casi l'implicazione $p \Rightarrow q$ risulta <strong>vera</strong> (si parla di verità <em>a vuoto</em> o <em>ex falso quodlibet</em>). Proprio questo aspetto sorprende molti studenti: nella logica formale, un'implicazione $p \Rightarrow q$ non afferma un legame di causa-effetto, ma esclude soltanto la coppia $(V, F)$.</p>

<h3>4. Condizione sufficiente, necessaria e doppia implicazione</h3>
<p>Quando l'implicazione $p \Rightarrow q$ è vera, la possiamo leggere in due prospettive perfettamente equivalenti:</p>
<ul>
  <li><strong>$p$ è condizione sufficiente per $q$:</strong> basta sapere che $p$ è vera per essere certi che $q$ sia vera. Esempio: «essere un quadrato» è sufficiente per «essere un rettangolo».</li>
  <li><strong>$q$ è condizione necessaria per $p$:</strong> senza $q$, $p$ non può realizzarsi. Se non si è un rettangolo, non si può essere un quadrato.</li>
</ul>
<p>Se valgono <em>entrambe</em> le direzioni — cioè sia $p \Rightarrow q$ sia $q \Rightarrow p$ — si scrive la <strong>doppia implicazione</strong> (o equivalenza materiale) $p \Leftrightarrow q$, che si legge «$p$ se e solo se $q$» e significa che $p$ e $q$ hanno sempre lo stesso valore di verità.</p>

<h3>5. Negazione di frasi composte: leggi di De Morgan e contronominale</h3>
<p>Nel TOLC-I è frequentissima la domanda: «Quale affermazione è la negazione di…?» oppure «Quale affermazione è logicamente equivalente a…?». Due regole risolvono quasi tutti i casi:</p>
<ul>
  <li><strong>Contronominale:</strong> l'enunciato $p \Rightarrow q$ è sempre logicamente equivalente a $\neg q \Rightarrow \neg p$. Se «se studio passo», allora in modo del tutto identico «se non passo non ho studiato». Al contrario, l'inversa ($q \Rightarrow p$) e la contraria ($\neg p \Rightarrow \neg q$) <em>non</em> equivalgono all'originale.</li>
  <li><strong>Leggi di De Morgan:</strong> negando una «e» si ottiene una «o» delle negazioni; negando una «o» si ottiene una «e» delle negazioni. Ad esempio, la negazione di «marco è alto <em>e</em> biondo» non è «marco è basso e moro», ma «marco non è alto <em>o</em> non è biondo».</li>
  <li><strong>Negazione dell'implicazione:</strong> negare «se $p$, allora $q$» non produce un altro «se… allora», ma un caso concreto che smentisce la regola: $p \land \neg q$ («$p$ è vera <em>e</em> $q$ è falsa»).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Proposizione logica</div>
  <p>Una <strong>proposizione logica</strong> (o enunciato chiuso) è una frase dichiarativa di senso compiuto alla quale è possibile associare in modo oggettivo esattamente uno dei due valori di verità: $V$ (vero) oppure $F$ (falso).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Implicazione materiale ($p \Rightarrow q$)</div>
  <p>Date due proposizioni $p$ (antecedente) e $q$ (conseguente), l'implicazione $p \Rightarrow q$ è la proposizione composta che è <strong>falsa solo nel caso in cui $p$ sia vera e $q$ sia falsa</strong>, ed è vera in tutti gli altri tre casi. Essa è logicamente equivalente a $\neg p \lor q$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Condizione sufficiente e condizione necessaria</div>
  <p>Se vale $p \Rightarrow q$:</p>
  <ul>
    <li>$p$ si dice <strong>condizione sufficiente</strong> per $q$ (in italiano: «basta $p$ per avere $q$», «$p$ implica $q$», «se $p$ allora $q$», «$q$ purché $p$»);</li>
    <li>$q$ si dice <strong>condizione necessaria</strong> per $p$ (in italiano: «$p$ solo se $q$», «senza $q$ non può esserci $p$», «perché valga $p$ occorre $q$»).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Forme derivate di un'implicazione</div>
  <p>Data l'implicazione <strong>diretta</strong> $p \Rightarrow q$, si definiscono:</p>
  <ul>
    <li><strong>Inversa (o reciproca):</strong> $q \Rightarrow p$ (scambia antecedente e conseguente).</li>
    <li><strong>Contraria (o opposta):</strong> $\neg p \Rightarrow \neg q$ (nega entrambi senza scambiarli).</li>
    <li><strong>Contronominale (o contrapposta):</strong> $\neg q \Rightarrow \neg p$ (scambia e nega entrambi).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Tautologia, contraddizione ed equivalenza logica</div>
  <p>Una formula composta è una <strong>tautologia</strong> se è sempre vera per ogni combinazione dei valori di verità delle sue variabili (es. $p \lor \neg p$). È una <strong>contraddizione</strong> se è sempre falsa (es. $p \land \neg p$). Due formule $A$ e $B$ sono <strong>logicamente equivalenti</strong> ($A \equiv B$) se hanno la stessa colonna nella tavola di verità, cioè se $A \Leftrightarrow B$ è una tautologia.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Tavola di verità dei connettivi fondamentali</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th class="center">$p$</th>
          <th class="center">$q$</th>
          <th class="center">$\neg p$</th>
          <th class="center">$p \land q$</th>
          <th class="center">$p \lor q$</th>
          <th class="center">$p \dot{\lor} q$</th>
          <th class="center">$p \Rightarrow q$</th>
          <th class="center">$p \Leftrightarrow q$</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
        </tr>
        <tr>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-no">F</span></td>
        </tr>
        <tr>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-no">F</span></td>
        </tr>
        <tr>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-no">F</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
          <td class="center"><span class="cell-ok">V</span></td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Equivalenze fondamentali da padroneggiare nel TOLC-I</div>
  <ul>
    <li><strong>Doppia negazione:</strong> $\neg(\neg p) \equiv p$.</li>
    <li><strong>Prima legge di De Morgan:</strong> $\neg(p \land q) \equiv (\neg p) \lor (\neg q)$.</li>
    <li><strong>Seconda legge di De Morgan:</strong> $\neg(p \lor q) \equiv (\neg p) \land (\neg q)$.</li>
    <li><strong>Definizione disgiuntiva dell'implicazione:</strong> $(p \Rightarrow q) \equiv (\neg p \lor q)$.</li>
    <li><strong>Legge di contrapposizione (contronominale):</strong> $(p \Rightarrow q) \equiv (\neg q \Rightarrow \neg p)$.</li>
    <li><strong>Negazione dell'implicazione:</strong> $\neg(p \Rightarrow q) \equiv (p \land \neg q)$.</li>
    <li><strong>Scomposizione della doppia implicazione:</strong> $(p \Leftrightarrow q) \equiv (p \Rightarrow q) \land (q \Rightarrow p)$.</li>
    <li><strong>Distributività:</strong> $p \land (q \lor r) \equiv (p \land q) \lor (p \land r)$ e $p \lor (q \land r) \equiv (p \lor q) \land (p \lor r)$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Forma proposizionale</th>
        <th>Formula</th>
        <th>Equivalente a $p \Rightarrow q$?</th>
        <th>Equivalente a $q \Rightarrow p$?</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Diretta</strong></td>
        <td>$p \Rightarrow q$</td>
        <td><span class="cell-ok">Sì (stessa)</span></td>
        <td><span class="cell-no">No</span></td>
      </tr>
      <tr>
        <td><strong>Contronominale</strong></td>
        <td>$\neg q \Rightarrow \neg p$</td>
        <td><span class="cell-ok">Sì (sempre)</span></td>
        <td><span class="cell-no">No</span></td>
      </tr>
      <tr>
        <td><strong>Inversa</strong></td>
        <td>$q \Rightarrow p$</td>
        <td><span class="cell-no">No</span></td>
        <td><span class="cell-ok">Sì (stessa)</span></td>
      </tr>
      <tr>
        <td><strong>Contraria</strong></td>
        <td>$\neg p \Rightarrow \neg q$</td>
        <td><span class="cell-no">No</span></td>
        <td><span class="cell-ok">Sì (è la sua contronominale!)</span></td>
      </tr>
    </tbody>
  </table>
</div>
<p><strong>Nota sull'ambito di validità:</strong> tutte le equivalenze sopra elencate valgono nella <em>logica bivalente classica</em> (ogni proposizione è solo $V$ o $F$). L'ordine di precedenza standard dei connettivi, in assenza di parentesi, è: $\neg$ (massima), poi $\land$, poi $\lor$, poi $\Rightarrow$, poi $\Leftrightarrow$ (minima).</p>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Equivalenza della contronominale: $(p \Rightarrow q) \equiv (\neg q \Rightarrow \neg p)$</div>
  <p>Verifichiamo che le due formule assumono lo stesso valore di verità in tutte le $4$ righe possibili della tavola di verità:</p>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th class="center">$p$</th>
          <th class="center">$q$</th>
          <th class="center">$\neg q$</th>
          <th class="center">$\neg p$</th>
          <th class="center">$p \Rightarrow q$</th>
          <th class="center">$\neg q \Rightarrow \neg p$</th>
          <th class="center">$q \Rightarrow p$</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="center">V</td><td class="center">V</td><td class="center">F</td><td class="center">F</td>
          <td class="center"><span class="cell-ok">V</span></td><td class="center"><span class="cell-ok">V</span></td><td class="center">V</td>
        </tr>
        <tr>
          <td class="center">V</td><td class="center">F</td><td class="center">V</td><td class="center">F</td>
          <td class="center"><span class="cell-no">F</span></td><td class="center"><span class="cell-no">F</span></td><td class="center">V</td>
        </tr>
        <tr>
          <td class="center">F</td><td class="center">V</td><td class="center">F</td><td class="center">V</td>
          <td class="center"><span class="cell-ok">V</span></td><td class="center"><span class="cell-ok">V</span></td><td class="center">F</td>
        </tr>
        <tr>
          <td class="center">F</td><td class="center">F</td><td class="center">V</td><td class="center">V</td>
          <td class="center"><span class="cell-ok">V</span></td><td class="center"><span class="cell-ok">V</span></td><td class="center">V</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>Le colonne di $p \Rightarrow q$ e $\neg q \Rightarrow \neg p$ coincidono riga per riga ($V, F, V, V$). Invece la colonna dell'inversa $q \Rightarrow p$ è diversa ($V, V, F, V$) nelle righe 2 e 3: perciò l'inversa <em>non</em> è equivalente alla diretta. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Negazione dell'implicazione tramite De Morgan</div>
  <p>Dimostriamo algebricamente che $\neg(p \Rightarrow q) \equiv p \land \neg q$ usando solo equivalenze già note:</p>
  <ol>
    <li>Sostituiamo l'implicazione con la sua forma disgiuntiva $(p \Rightarrow q) \equiv (\neg p \lor q)$:
    $$\neg(p \Rightarrow q) \equiv \neg(\neg p \lor q).$$</li>
    <li>Applichiamo la seconda legge di De Morgan ($\neg(A \lor B) \equiv \neg A \land \neg B$):
    $$\neg(\neg p \lor q) \equiv \neg(\neg p) \land \neg q.$$</li>
    <li>Applichiamo la doppia negazione ($\neg(\neg p) \equiv p$):
    $$\neg(p \Rightarrow q) \equiv p \land \neg q.$$</li>
  </ol>
  <p>Il risultato rispecchia perfettamente l'intuizione: per smentire la promessa «se $p$, allora $q$» bisogna mostrare un caso in cui la premessa $p$ accade <em>e</em> la conseguenza $q$ non accade. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Verifica delle leggi di De Morgan</div>
  <p>Per mostrare $\neg(p \land q) \equiv \neg p \lor \neg q$, osserviamo quando ciascuna formula è falsa:</p>
  <ul>
    <li>$\neg(p \land q)$ è falsa $\iff$ $p \land q$ è vera $\iff$ sia $p$ sia $q$ sono vere.</li>
    <li>$\neg p \lor \neg q$ è falsa $\iff$ sia $\neg p$ sia $\neg q$ sono false $\iff$ sia $p$ sia $q$ sono vere.</li>
  </ul>
  <p>Poiché le due formule sono false esattamente nello stesso caso $(V, V)$ e vere negli altri tre casi $(V, F), (F, V), (F, F)$, sono logicamente equivalenti. In modo duale, $\neg(p \lor q)$ e $\neg p \land \neg q$ sono entrambe vere solo nel caso $(F, F)$ e false negli altri tre casi. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Traduzione simbolica e contronominale</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Sia data l'affermazione: <em>«Se il laboratorio è aperto, allora il server è attivo»</em>. Scrivi in forma simbolica e in italiano la contronominale, l'inversa e la negazione dell'enunciato.</p>
    <ol class="step-list">
      <li>Definiamo le due proposizioni atomiche: $p =$ «il laboratorio è aperto», $q =$ «il server è attivo». L'enunciato è $p \Rightarrow q$.</li>
      <li><strong>Contronominale ($\neg q \Rightarrow \neg p$):</strong> «Se il server <em>non</em> è attivo, allora il laboratorio <em>non</em> è aperto». È sempre equivalente all'enunciato dato.</li>
      <li><strong>Inversa ($q \Rightarrow p$):</strong> «Se il server è attivo, allora il laboratorio è aperto». <em>Non</em> è equivalente all'originale (il server potrebbe essere attivo da remoto a laboratorio chiuso).</li>
      <li><strong>Negazione ($p \land \neg q$):</strong> «Il laboratorio è aperto <em>e</em> il server <em>non</em> è attivo». Non è un «se… allora», ma la situazione che rende falsa la regola iniziale.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Negazione di un enunciato composto con De Morgan</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina la negazione logica esatta della frase: <em>«Il numero $n$ è pari e non è multiplo di $5$, oppure è negativo»</em>.</p>
    <ol class="step-list">
      <li>Scomponiamo in atomiche: $p =$ «$n$ è pari», $q =$ «$n$ è multiplo di $5$», $r =$ «$n$ è negativo».</li>
      <li>La frase ha struttura $(p \land \neg q) \lor r$. Dobbiamo calcolare $\neg\big[(p \land \neg q) \lor r\big]$.</li>
      <li>Applichiamo la seconda legge di De Morgan rispetto al connettivo principale $\lor$:
      $$\neg(p \land \neg q) \land \neg r.$$</li>
      <li>Applichiamo la prima legge di De Morgan alla parentesi $\neg(p \land \neg q)$:
      $$(\neg p \lor \neg(\neg q)) \land \neg r \equiv (\neg p \lor q) \land \neg r.$$</li>
      <li>Ritraduciamo in italiano: <em>«$n$ non è pari oppure è multiplo di $5$, e (in ogni caso) non è negativo»</em>. Controllo con un esempio: $n = 4$ rende vera la frase iniziale (pari e non multiplo di $5$) e falsa la negazione ($\neg p \lor q$ è falsa). $n = 10$ rende falsa la frase iniziale (è pari ma multiplo di $5$, e non è negativo) e vera la negazione ($q$ vera e $\neg r$ vera).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Condizione necessaria e sufficiente con «solo se»</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un regolamento universitario stabilisce: <em>«Uno studente ottiene la borsa di studio solo se ha superato almeno $4$ esami e ha la media superiore a $27$»</em>. Supponendo vera la norma, cosa si può dedurre con certezza?</p>
    <ol class="step-list">
      <li>Attenzione alla locuzione <strong>«solo se»</strong>: «$A$ solo se $B$» si traduce $A \Rightarrow B$ (cioè $B$ è <em>condizione necessaria</em> per $A$, non sufficiente!).</li>
      <li>Qui: $A =$ «ottiene la borsa», $B = (e \land m)$ dove $e =$ «almeno $4$ esami» e $m =$ «media $> 27$». Dunque la regola è $A \Rightarrow (e \land m)$.</li>
      <li>Calcoliamo la <strong>contronominale</strong> usando De Morgan:
      $$\neg(e \land m) \Rightarrow \neg A \equiv (\neg e \lor \neg m) \Rightarrow \neg A.$$</li>
      <li><strong>Deduzione certa:</strong> se uno studente ha superato meno di $4$ esami <em>oppure</em> ha media $\le 27$, allora certamente <strong>non</strong> ottiene la borsa di studio. Al contrario, avere $4$ esami e media $29$ non garantisce la borsa (la norma fissa un requisito necessario, non sufficiente).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 270" width="740" height="270" role="img" aria-label="Schema delle quattro forme di un'implicazione logica e delle loro equivalenze">
    <!-- Top Left: Diretta -->
    <rect x="28" y="24" width="250" height="82" rx="8" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="153" y="50" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">DIRETTA</text>
    <text x="153" y="76" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#e6edf3" text-anchor="middle">p ⇒ q</text>
    <text x="153" y="96" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Valori di verità: V, F, V, V</text>

    <!-- Bottom Right: Contronominale -->
    <rect x="462" y="164" width="250" height="82" rx="8" fill="rgba(63, 185, 80, 0.14)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="587" y="190" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">CONTRONOMINALE</text>
    <text x="587" y="216" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#e6edf3" text-anchor="middle">¬q ⇒ ¬p</text>
    <text x="587" y="236" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Valori di verità: V, F, V, V</text>

    <!-- Top Right: Inversa -->
    <rect x="462" y="24" width="250" height="82" rx="8" fill="rgba(227, 179, 65, 0.12)" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="587" y="50" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">INVERSA (Reciproca)</text>
    <text x="587" y="76" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#e6edf3" text-anchor="middle">q ⇒ p</text>
    <text x="587" y="96" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Valori di verità: V, V, F, V</text>

    <!-- Bottom Left: Contraria -->
    <rect x="28" y="164" width="250" height="82" rx="8" fill="rgba(210, 168, 255, 0.12)" stroke="#d2a8ff" stroke-width="1.8"></rect>
    <text x="153" y="190" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="middle">CONTRARIA (Opposta)</text>
    <text x="153" y="216" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#e6edf3" text-anchor="middle">¬p ⇒ ¬q</text>
    <text x="153" y="236" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Valori di verità: V, V, F, V</text>

    <!-- Diagonal Equivalence lines -->
    <line x1="278" y1="88" x2="462" y2="182" stroke="#3fb950" stroke-width="2.5"></line>
    <line x1="462" y1="88" x2="278" y2="182" stroke="#d2a8ff" stroke-width="2" stroke-dasharray="6,4"></line>

    <!-- Center badge -->
    <rect x="308" y="114" width="124" height="42" rx="6" fill="#161b22" stroke="#444c56" stroke-width="1.5"></rect>
    <text x="370" y="132" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#3fb950" text-anchor="middle">DIAGONALI =</text>
    <text x="370" y="147" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#e6edf3" text-anchor="middle">EQUIVALENTI</text>

    <!-- Horizontal / Vertical NON-equivalence labels -->
    <line x1="278" y1="65" x2="462" y2="65" stroke="#f78166" stroke-width="1.5" stroke-dasharray="4,4"></line>
    <text x="370" y="57" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">≠ NON equivalenti</text>

    <line x1="278" y1="205" x2="462" y2="205" stroke="#f78166" stroke-width="1.5" stroke-dasharray="4,4"></line>
    <text x="370" y="222" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">≠ NON equivalenti</text>

    <line x1="153" y1="106" x2="153" y2="164" stroke="#f78166" stroke-width="1.5" stroke-dasharray="4,4"></line>
    <text x="145" y="139" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="end">≠</text>

    <line x1="587" y1="106" x2="587" y2="164" stroke="#f78166" stroke-width="1.5" stroke-dasharray="4,4"></line>
    <text x="595" y="139" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="start">≠</text>
  </svg>
  <div class="visual-caption">Figura 1 — Quadrato delle implicazioni: sono sempre logicamente equivalenti solo le coppie sulle diagonali (diretta ≡ contronominale; inversa ≡ contraria).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 230" width="720" height="230" role="img" aria-label="Diagramma di Eulero-Venn per condizione sufficiente e condizione necessaria">
    <!-- Outer circle: B (condizione necessaria) -->
    <ellipse cx="265" cy="118" rx="195" ry="92" fill="rgba(57, 197, 207, 0.10)" stroke="#39c5cf" stroke-width="2.2"></ellipse>
    <text x="348" y="64" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#39c5cf" text-anchor="middle">q (B: Necessaria per p)</text>
    <text x="348" y="82" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">es. Essere un rettangolo</text>

    <!-- Inner circle: A (condizione sufficiente) -->
    <ellipse cx="195" cy="128" rx="95" ry="54" fill="rgba(88, 166, 255, 0.18)" stroke="#58a6ff" stroke-width="2.2"></ellipse>
    <text x="195" y="122" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">p (A: Sufficiente per q)</text>
    <text x="195" y="142" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">es. Essere un quadrato</text>

    <!-- Arrow outside: if not q then not p -->
    <circle cx="420" cy="170" r="5" fill="#f78166"></circle>
    <text x="410" y="174" font-family="system-ui, sans-serif" font-size="11" fill="#f78166" text-anchor="end">x ∉ q ⇒ x ∉ p</text>

    <!-- Summary box on the right -->
    <rect x="488" y="34" width="210" height="162" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="593" y="60" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Lettura insiemistica</text>
    <text x="504" y="88" font-family="ui-monospace, monospace" font-size="12" fill="#58a6ff">p ⇒ q   ⟺   A ⊆ B</text>
    <line x1="504" y1="100" x2="682" y2="100" stroke="#30363d" stroke-width="1"></line>
    <text x="504" y="122" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">• Dentro A → sempre in B</text>
    <text x="504" y="142" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2">• Dentro B → non è detto in A</text>
    <text x="504" y="162" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950">• Fuori da B → certo fuori da A</text>
    <text x="504" y="182" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341">A = B ⟺ cond. nec. e suff.</text>
  </svg>
  <div class="visual-caption">Figura 2 — Interpretazione insiemistica di $p \Rightarrow q$: il sottoinsieme interno ($A$) è la condizione sufficiente; il sovrainsieme esterno ($B$) è la condizione necessaria.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere la negazione di «e» con «non… e non…»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> negare «è rosso <em>e</em> grande» dicendo «non è rosso <em>e</em> non è grande».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un oggetto rosso e piccolo falsifica la frase iniziale, ma non soddisfa «non è rosso e non è grande». Per rendere falsa una congiunzione basta che venga meno <em>almeno una</em> delle due proprietà.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> applica De Morgan scambiando «e» con «o»: «non è rosso <em>oppure</em> non è grande» ($\neg p \lor \neg q$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che «se $p$, allora $q$» equivalga a «se non $p$, allora non $q$»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da «se piove prendo il bus» dedurre «se non piove non prendo il bus».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quella è la forma <em>contraria</em> ($\neg p \Rightarrow \neg q$), che equivale all'inversa ($q \Rightarrow p$) e non all'originale. Potrei prendere il bus anche in una giornata di sole (per esempio perché sono in ritardo).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scambia e nega entrambe le parti (contronominale): «se non prendo il bus, allora non piove» ($\neg q \Rightarrow \neg p$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare «solo se» con «se»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> tradurre «superi l'esame solo se consegni il progetto» come «se consegni il progetto, superi l'esame» ($C \Rightarrow S$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> «solo se» introduce una condizione <em>necessaria</em>, non sufficiente. Consegnare il progetto non basta a superare l'esame (potresti comunque fallire lo scritto).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> traduci sempre «$A$ solo se $B$» come $A \Rightarrow B$: «se superi l'esame, allora hai consegnato il progetto» ($S \Rightarrow C$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Negare un'implicazione con un'altra implicazione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che la negazione di «se $x$ è multiplo di $4$, allora è pari» è «se $x$ è multiplo di $4$, allora è dispari».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> «se $x$ è multiplo di $4$, allora è dispari» pretende che <em>nessun</em> multiplo di $4$ sia pari. Per smentire un «se… allora» basta esibire un singolo caso in cui vale l'ipotesi ma non la tesi.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> trasforma l'implicazione in congiunzione: $\neg(p \Rightarrow q) \equiv p \land \neg q$, cioè «$p$ è vera <em>e</em> $q$ è falsa».</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Proposizione logica:</strong> frase dichiarativa con valore di verità univoco ($V$ o $F$).</li>
    <li><strong>Connettivi di base:</strong> $p \land q$ vera solo per $(V,V)$; $p \lor q$ (inclusiva) falsa solo per $(F,F)$; $p \dot{\lor} q$ (esclusiva) vera quando $p$ e $q$ differiscono.</li>
    <li><strong>Implicazione $p \Rightarrow q$:</strong> falsa <em>unicamente</em> nel caso $(V, F)$; equivale a $\neg p \lor q$.</li>
    <li><strong>Condizioni:</strong> in $p \Rightarrow q$, $p$ è <em>sufficiente</em> per $q$ («se $p$, allora $q$») e $q$ è <em>necessaria</em> per $p$ («$p$ solo se $q$»).</li>
    <li><strong>Contronominale:</strong> l'unica forma derivata sempre equivalente a $p \Rightarrow q$ è $\neg q \Rightarrow \neg p$. Inversa ($q \Rightarrow p$) e contraria ($\neg p \Rightarrow \neg q$) sono equivalenti tra loro, ma non alla diretta.</li>
    <li><strong>Negazioni essenziali:</strong> $\neg(p \land q) \equiv \neg p \lor \neg q$, $\neg(p \lor q) \equiv \neg p \land \neg q$, $\neg(p \Rightarrow q) \equiv p \land \neg q$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Siano $p$ = «$12$ è divisibile per $3$» e $q$ = «$12$ è un numero primo». Determina il valore di verità di ciascuna delle seguenti proposizioni composte:</p><ol><li>$p \land q$</li><li>$p \lor q$</li><li>$p \Rightarrow q$</li><li>$q \Rightarrow p$</li><li>$\neg q \Rightarrow \neg p$</li></ol>`,
      answer: String.raw`1) F; 2) V; 3) F; 4) V; 5) F.`,
      solution: String.raw`
<p>Prima stabiliamo i valori atomici: $p$ è <strong>V</strong> ($12 = 3 \cdot 4$) e $q$ è <strong>F</strong> ($12$ non è primo).</p>
<ol>
  <li>$p \land q = V \land F =$ <strong>F</strong> (perché non sono entrambe vere).</li>
  <li>$p \lor q = V \lor F =$ <strong>V</strong> (basta che almeno una sia vera).</li>
  <li>$p \Rightarrow q = V \Rightarrow F =$ <strong>F</strong> (è l'unico caso in cui l'implicazione è falsa).</li>
  <li>$q \Rightarrow p = F \Rightarrow V =$ <strong>V</strong> (con antecedente falso, l'implicazione materiale è sempre vera).</li>
  <li>$\neg q \Rightarrow \neg p = V \Rightarrow F =$ <strong>F</strong> (coincide con $p \Rightarrow q$, poiché è la sua contronominale).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Applicando le leggi di De Morgan, scrivi la negazione logica più semplice delle seguenti frasi:</p><ol><li>«Il triangolo è isoscele e rettangolo».</li><li>«Non pioverà oppure prenderò la bicicletta».</li></ol>`,
      answer: String.raw`1) «Il triangolo non è isoscele oppure non è rettangolo»; 2) «Pioverà e non prenderò la bicicletta».`,
      solution: String.raw`
<ol>
  <li>Siano $p =$ «è isoscele» e $q =$ «è rettangolo». La frase è $p \land q$. Negandola con De Morgan:
  $$\neg(p \land q) \equiv \neg p \lor \neg q.$$
  In italiano: «Il triangolo non è isoscele oppure non è rettangolo» (basta che manchi almeno una delle due proprietà).</li>
  <li>Siano $r =$ «pioverà» e $s =$ «prenderò la bicicletta». La frase è $\neg r \lor s$. Negandola con De Morgan e doppia negazione:
  $$\neg(\neg r \lor s) \equiv \neg(\neg r) \land \neg s \equiv r \land \neg s.$$
  In italiano: «Pioverà e non prenderò la bicicletta».</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Per ciascuna coppia di affermazioni $A$ e $B$ (riferite a un numero intero $n$ qualsiasi), stabilisci se $A$ è condizione <strong>sufficiente ma non necessaria</strong>, <strong>necessaria ma non sufficiente</strong>, <strong>necessaria e sufficiente</strong>, oppure <strong>nessuna delle precedenti</strong> per $B$:</p><ol><li>$A$: «$n$ è multiplo di $6$»; $B$: «$n$ è multiplo di $3$».</li><li>$A$: «$n^2 = 9$»; $B$: «$n = 3$».</li><li>$A$: «$n$ è pari»; $B$: «$n$ termina con una cifra pari».</li></ol>`,
      answer: String.raw`1) Sufficiente ma non necessaria; 2) Necessaria ma non sufficiente; 3) Necessaria e sufficiente.`,
      solution: String.raw`
<ol>
  <li>Se $n$ è multiplo di $6$, è anche multiplo di $3$ ($A \Rightarrow B$ vera). Il viceversa è falso: controesempio $n = 9$ (multiplo di $3$, ma non di $6$). Quindi $A$ è <strong>sufficiente ma non necessaria</strong> per $B$.</li>
  <li>Se $n^2 = 9$, $n$ può valere $3$ oppure $-3$, quindi $A \Rightarrow B$ è falsa (controesempio $n = -3$). Se invece $n = 3$, certamente $n^2 = 9$ ($B \Rightarrow A$ vera). Quindi $A$ è <strong>necessaria ma non sufficiente</strong> per $B$.</li>
  <li>Nel sistema decimale un intero è pari se e solo se la sua cifra delle unità è in $\{0,2,4,6,8\}$. Valgono sia $A \Rightarrow B$ sia $B \Rightarrow A$, dunque $A$ è <strong>necessaria e sufficiente</strong> per $B$ ($A \Leftrightarrow B$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Dimostra usando una tavola di verità completa se la proposizione composta $F \equiv \big[(p \Rightarrow q) \land p\big] \Rightarrow q$ è una tautologia, una contraddizione o una contingenza.</p>`,
      answer: String.raw`È una tautologia (sempre vera in tutte e 4 le righe).`,
      solution: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th class="center">$p$</th>
        <th class="center">$q$</th>
        <th class="center">$p \Rightarrow q$</th>
        <th class="center">$(p \Rightarrow q) \land p$</th>
        <th class="center">$\big[(p \Rightarrow q) \land p\big] \Rightarrow q$</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="center">V</td><td class="center">V</td><td class="center">V</td><td class="center">V</td><td class="center"><span class="cell-ok">V</span></td></tr>
      <tr><td class="center">V</td><td class="center">F</td><td class="center">F</td><td class="center">F</td><td class="center"><span class="cell-ok">V</span></td></tr>
      <tr><td class="center">F</td><td class="center">V</td><td class="center">V</td><td class="center">F</td><td class="center"><span class="cell-ok">V</span></td></tr>
      <tr><td class="center">F</td><td class="center">F</td><td class="center">V</td><td class="center">F</td><td class="center"><span class="cell-ok">V</span></td></tr>
    </tbody>
  </table>
</div>
<p>Poiché l'ultima colonna contiene esclusivamente il valore $V$, la formula $F$ è una <strong>tautologia</strong> (questa legge è esattamente la giustificazione formale del <em>modus ponens</em> che approfondiremo nella lezione 1.2).</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Si assuma vera l'affermazione: <em>«Se Matteo supera il test di ingresso e trova un alloggio, allora si iscrive al corso di Ingegneria»</em>. Quale delle seguenti affermazioni è <strong>certamente vera</strong>?</p>`,
      options: [
        { label: "A", text: "Se Matteo si iscrive a Ingegneria, allora ha superato il test e trovato un alloggio." },
        { label: "B", text: "Se Matteo non supera il test o non trova un alloggio, allora non si iscrive a Ingegneria." },
        { label: "C", text: "Se Matteo non si iscrive a Ingegneria, allora non ha superato il test e non ha trovato un alloggio." },
        { label: "D", text: "Se Matteo non si iscrive a Ingegneria, allora non ha superato il test oppure non ha trovato un alloggio." },
        { label: "E", text: "Se Matteo supera il test ma non trova un alloggio, allora non si iscrive a Ingegneria." }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Formalizziamo l'enunciato dato: $T =$ «supera il test», $A =$ «trova un alloggio», $I =$ «si iscrive a Ingegneria». La regola è:</p>
$$(T \land A) \Rightarrow I.$$
<p>La sua contronominale (sempre logicamente equivalente) è:</p>
$$\neg I \Rightarrow \neg(T \land A).$$
<p>Applicando la prima legge di De Morgan a $\neg(T \land A)$ otteniamo:</p>
$$\neg I \Rightarrow (\neg T \lor \neg A).$$
<p>In italiano: «Se Matteo non si iscrive a Ingegneria, allora non ha superato il test <em>oppure</em> non ha trovato un alloggio». Questo corrisponde esattamente all'opzione <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> è l'<em>inversa</em> $I \Rightarrow (T \land A)$, non equivalente alla diretta.</li>
    <li><strong>B:</strong> è la <em>contraria</em> $(\neg T \lor \neg A) \Rightarrow \neg I$, equivalente all'inversa ma non alla diretta.</li>
    <li><strong>C:</strong> sbaglia l'applicazione di De Morgan negando $(T \land A)$ come $(\neg T \land \neg A)$ anziché $(\neg T \lor \neg A)$.</li>
    <li><strong>E:</strong> afferma $(T \land \neg A) \Rightarrow \neg I$, che è solo un caso particolare della contraria (non valida senza la condizione inversa).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti affermazioni è la <strong>negazione logica esatta</strong> di: <em>«Se il treno è puntuale, allora arrivo in orario oppure prendo il taxi»</em>?</p>`,
      options: [
        { label: "A", text: "Se il treno non è puntuale, allora non arrivo in orario e non prendo il taxi." },
        { label: "B", text: "Il treno è puntuale, ma non arrivo in orario e non prendo il taxi." },
        { label: "C", text: "Il treno è puntuale, e non arrivo in orario oppure non prendo il taxi." },
        { label: "D", text: "Se il treno è puntuale, allora non arrivo in orario e non prendo il taxi." },
        { label: "E", text: "Il treno non è puntuale e arrivo in orario oppure prendo il taxi." }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Definiamo $p =$ «il treno è puntuale», $q =$ «arrivo in orario», $r =$ «prendo il taxi». La frase è:</p>
$$p \Rightarrow (q \lor r).$$
<p>Usiamo la formula della negazione dell'implicazione $\neg(X \Rightarrow Y) \equiv X \land \neg Y$:</p>
$$\neg\big(p \Rightarrow (q \lor r)\big) \equiv p \land \neg(q \lor r).$$
<p>Applichiamo ora la seconda legge di De Morgan a $\neg(q \lor r)$:</p>
$$p \land (\neg q \land \neg r).$$
<p>In italiano: «Il treno è puntuale, e non arrivo in orario e non prendo il taxi» (opzione <strong>B</strong>, dove «ma» ha lo stesso valore logico di «e»).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> tenta di negare mantenendo un «se… allora» e nega erroneamente anche l'antecedente.</li>
    <li><strong>C:</strong> nega correttamente l'implicazione come «e», ma sbaglia De Morgan mantenendo «oppure» al posto di «e».</li>
    <li><strong>D:</strong> sbaglia perché mantiene la struttura «se… allora» invece di trasformarla in una congiunzione $p \land \neg q \land \neg r$.</li>
    <li><strong>E:</strong> nega l'antecedente invece del conseguente.</li>
  </ul>
</div>
`
    }
  ]
};
