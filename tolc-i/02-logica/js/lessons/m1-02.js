window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-02"] = {
  id: "m1-02",
  sections: {
    intro: String.raw`
<p>Le <strong>deduzioni logiche</strong> costituiscono il cuore storico e più riconoscibile della sezione Logica del TOLC-I. In questa tipologia di quesiti ti vengono fornite due o più premesse da assumere come <em>assolutamente vere</em> — anche quando descrivono mondi fantastici o stravaganti — e ti viene chiesto di individuare l'unica conclusione che ne discende con certezza matematica.</p>
<p>La difficoltà non sta nel lessico, ma nell'evitare due errori istintivi: scambiare «qualche» con «solo qualche» e disegnare un unico diagramma di Eulero-Venn troppo particolare invece di considerare <em>tutte</em> le configurazioni compatibili con le premesse.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Tradurre e interpretare correttamente i <strong>quantificatori</strong> universali ($\forall$) ed esistenziali ($\exists$), inclusa la loro esatta accezione nei test universitari («qualche» = «almeno uno»).</li>
  <li>Negare senza errori frasi contenenti «tutti», «nessuno», «qualche», «ogni», «esiste almeno un».</li>
  <li>Applicare le principali <strong>regole di inferenza</strong>: <em>modus ponens</em>, <em>modus tollens</em>, sillogismo ipotetico e sillogismo disgiuntivo.</li>
  <li>Risolvere <strong>sillogismi categorici</strong> sia algebricamente (inclusioni insiemistiche) sia graficamente tramite <strong>diagrammi di Eulero-Venn</strong>, imparando a tracciare tutti i casi possibili.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa lezione utilizza la formalizzazione dell'implicazione ($p \Rightarrow q$), la contronominale ($\neg q \Rightarrow \neg p$) e le leggi di De Morgan introdotte in <a href="#lesson/m1-01">1.1 — Proposizioni, connettivi logici, implicazione e negazione</a>.</p>
`,
    theory: String.raw`
<h3>1. I quantificatori nel linguaggio logico e nel TOLC-I</h3>
<p>Una proposizione categorica mette in relazione due insiemi (o categorie), detti <strong>termine soggetto</strong> ($A$) e <strong>termine predicato</strong> ($B$), specificando <em>quanti</em> elementi di $A$ soddisfano $B$. Esistono due famiglie di quantificatori:</p>
<ul>
  <li><strong>Quantificatore universale ($\forall$, «per ogni», «tutti», «ciascuno», «nessuno»):</strong> esprime un'affermazione sull'intero insieme $A$ senza eccezioni. «Tutti gli $A$ sono $B$» equivale all'inclusione insiemistica $A \subseteq B$, oppure alla formula $\forall x\,(x \in A \Rightarrow x \in B)$. Analogamente, «Nessun $A$ è $B$» afferma che i due insiemi sono disgiunti ($A \cap B = \varnothing$), cioè $\forall x\,(x \in A \Rightarrow x \notin B)$.</li>
  <li><strong>Quantificatore esistenziale ($\exists$, «esiste almeno un», «qualche», «alcuni», «c'è»):</strong> nei test di logica TOLC-I, «qualche $A$ è $B$» significa rigorosamente <strong>«esiste almeno un $A$ che è anche $B$»</strong> ($A \cap B \neq \varnothing$). Non esclude affatto che <em>tutti</em> gli $A$ siano $B$! allo stesso modo, «qualche $A$ non è $B$» significa che esiste almeno un elemento in $A$ fuori da $B$ ($A \setminus B \neq \varnothing$).</li>
</ul>

<h3>2. La negazione dei quantificatori</h3>
<p>Negare una frase con un quantificatore significa invertire il tipo di quantificatore (universale $\leftrightarrow$ esistenziale) e negare il predicato. Le coppie di <strong>contraddittorie</strong> (una è vera se e solo se l'altra è falsa) sono due:</p>
<ul>
  <li>La negazione di <strong>«Tutti gli $A$ sono $B$»</strong> è <strong>«Almeno un $A$ non è $B$»</strong> (<em>non</em> «nessun $A$ è $B$»!). Basta un solo controesempio per smentire una regola universale.</li>
  <li>La negazione di <strong>«Nessun $A$ è $B$»</strong> è <strong>«Almeno un $A$ è $B$»</strong> (<em>non</em> «tutti gli $A$ sono $B$»!).</li>
</ul>
<p>Per lo stesso motivo, «Tutti gli $A$ sono $B$» e «Nessun $A$ è $B$» sono <em>contrarie</em> (non possono essere entrambe vere se $A \neq \varnothing$, ma possono essere entrambe false se alcuni $A$ sono $B$ e altri no).</p>

<h3>3. Regole fondamentali di inferenza deduttiva</h3>
<p>Le catene di deduzione nel TOLC-I si basano quasi sempre su quattro schemi elementari sempre validi (cioè che conservano la verità in qualunque contesto):</p>
<ul>
  <li><strong>Modus ponens (distacco):</strong> sapendo che $p \Rightarrow q$ è vera e che $p$ è vera, si deduce con certezza $q$.</li>
  <li><strong>Modus tollens:</strong> sapendo che $p \Rightarrow q$ è vera e che $q$ è <em>falsa</em> ($\neg q$), si deduce con certezza $\neg p$. È la diretta conseguenza della contronominale.</li>
  <li><strong>Sillogismo ipotetico (transitività dell'implicazione):</strong> da $p \Rightarrow q$ e $q \Rightarrow r$ si deduce $p \Rightarrow r$. Funziona per catene di qualunque lunghezza: se $p \Rightarrow q \Rightarrow r \Rightarrow s$, allora $p \Rightarrow s$ e (contronominale) $\neg s \Rightarrow \neg p$.</li>
  <li><strong>Sillogismo disgiuntivo:</strong> sapendo che $p \lor q$ è vera e che $p$ è falsa ($\neg p$), si deduce con certezza $q$.</li>
</ul>

<h3>4. Sillogismi categorici e metodo dei diagrammi di Eulero-Venn</h3>
<p>Un <strong>sillogismo categorico</strong> classico è formato da due premesse che collegano tre insiemi: un termine maggiore, un termine minore e un <strong>termine medio</strong> ($M$) che compare in entrambe le premesse ma scompare nella conclusione. Il modo più rapido e sicuro per valutare una conclusione è combinare due regole d'oro:</p>
<ol>
  <li><strong>Disegna la versione più generale possibile</strong>: non sovrapporre o separare due insiemi se le premesse non te lo impongono. Se sai solo che $A \subseteq C$ e $B \subseteq C$, i due cerchi $A$ e $B$ dentro $C$ potrebbero essere disgiunti, intersecarsi parzialmente, coincidere o essere l'uno dentro l'altro!</li>
  <li><strong>Regola del segno e del particolare:</strong> se entrambe le premesse sono particolari («qualche… e qualche…»), <em>non segue mai</em> alcuna conclusione valida che leghi i termini estremi. Inoltre, da due premesse affermative non può mai seguire una conclusione negativa; e se una premessa è negativa, l'eventuale conclusione deve essere negativa; se una premessa è particolare, l'eventuale conclusione deve essere particolare.</li>
</ol>
<p>Un'astuzia potentissima quando ti chiedono di valutare «Quale affermazione può essere dedotta?» è <strong>controllare sempre la conversione</strong>: mentre «Tutti gli $A$ sono $B$» <em>non</em> implica «Tutti i $B$ sono $A$», invece «Nessun $A$ è $B$» equivale sempre a «Nessun $B$ è $A$» e «Qualche $A$ è $B$» equivale sempre a «Qualche $B$ è $A$».</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Quantificatore universale ed esistenziale</div>
  <p>Dato un dominio $U$ e un predicato $P(x)$:</p>
  <ul>
    <li>$\forall x \in U,\, P(x)$ («per ogni $x$ vale $P(x)$») è vera se e solo se $P(x)$ è vera per <strong>tutti</strong> gli elementi del dominio.</li>
    <li>$\exists x \in U,\, P(x)$ («esiste almeno un $x$ tale che $P(x)$») è vera se e solo se $P(x)$ è vera per <strong>almeno un</strong> elemento del dominio.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Le quattro proposizioni categoriche (A, E, I, O)</div>
  <ul>
    <li><strong>Universale affermativa (A):</strong> «Tutti gli $A$ sono $B$» $\iff A \subseteq B$.</li>
    <li><strong>Universale negativa (E):</strong> «Nessun $A$ è $B$» $\iff A \cap B = \varnothing$.</li>
    <li><strong>Particolare affermativa (I):</strong> «Qualche $A$ è $B$» $\iff A \cap B \neq \varnothing$.</li>
    <li><strong>Particolare negativa (O):</strong> «Qualche $A$ non è $B$» $\iff A \setminus B \neq \varnothing$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Ragionamento (o inferenza) deduttivamente valido</div>
  <p>Una deduzione da premesse $P_1, P_2, \dots, P_n$ alla conclusione $C$ è <strong>valida</strong> se e solo se <em>non esiste alcuna configurazione</em> in cui tutte le premesse $P_1, \dots, P_n$ sono simultaneamente vere e la conclusione $C$ è falsa.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Sillogismo categorico</div>
  <p>Un <strong>sillogismo categorico</strong> è un'inferenza deduttiva composta da esattamente due premesse categoriche e una conclusione categorica, che coinvolgono complessivamente tre insiemi (estremo minore $S$, estremo maggiore $P$, termine medio $M$). Il termine medio $M$ compare una volta in ciascuna premessa e non compare nella conclusione.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Leggi di negazione dei quantificatori</div>
  $$\neg\big(\forall x,\, P(x)\big) \equiv \exists x,\, \neg P(x) \qquad \text{e} \qquad \neg\big(\exists x,\, P(x)\big) \equiv \forall x,\, \neg P(x)$$
  <p>In forma categorica (supponendo domini non vuoti):</p>
  <ul>
    <li>$\neg(\text{Tutti gli } A \text{ sono } B) \equiv \text{Qualche } A \text{ non è } B$.</li>
    <li>$\neg(\text{Nessun } A \text{ è } B) \equiv \text{Qualche } A \text{ è } B$.</li>
    <li><strong>Equivalenze per conversione:</strong> «Nessun $A$ è $B$» $\equiv$ «Nessun $B$ è $A$»; «Qualche $A$ è $B$» $\equiv$ «Qualche $B$ è $A$».</li>
    <li><strong>Conversione per limitazione (se $A \neq \varnothing$):</strong> «Tutti gli $A$ sono $B$» $\implies$ «Qualche $B$ è $A$» (ma <em>mai</em> «Tutti i $B$ sono $A$»!).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Schemi di inferenza validi (regole di calcolo deduttivo)</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Nome regola</th>
          <th>Premesse</th>
          <th>Conclusione certa</th>
          <th>Forma simbolica</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Modus ponens</strong></td>
          <td>$p \Rightarrow q$ e $p$</td>
          <td>$q$</td>
          <td>$((p \Rightarrow q) \land p) \Rightarrow q$</td>
        </tr>
        <tr>
          <td><strong>Modus tollens</strong></td>
          <td>$p \Rightarrow q$ e $\neg q$</td>
          <td>$\neg p$</td>
          <td>$((p \Rightarrow q) \land \neg q) \Rightarrow \neg p$</td>
        </tr>
        <tr>
          <td><strong>Sillogismo ipotetico</strong></td>
          <td>$p \Rightarrow q$ e $q \Rightarrow r$</td>
          <td>$p \Rightarrow r$</td>
          <td>$((p \Rightarrow q) \land (q \Rightarrow r)) \Rightarrow (p \Rightarrow r)$</td>
        </tr>
        <tr>
          <td><strong>Sillogismo disgiuntivo</strong></td>
          <td>$p \lor q$ e $\neg p$</td>
          <td>$q$</td>
          <td>$((p \lor q) \land \neg p) \Rightarrow q$</td>
        </tr>
        <tr>
          <td><strong>Barbara (sillogismo AAA)</strong></td>
          <td>$A \subseteq B$ e $B \subseteq C$</td>
          <td>$A \subseteq C$</td>
          <td>Tutti gli $A$ sono $C$</td>
        </tr>
        <tr>
          <td><strong>Celarent (sillogismo EAE)</strong></td>
          <td>$B \cap C = \varnothing$ e $A \subseteq B$</td>
          <td>$A \cap C = \varnothing$</td>
          <td>Nessun $A$ è $C$</td>
        </tr>
        <tr>
          <td><strong>Darii (sillogismo AII)</strong></td>
          <td>$B \subseteq C$ e $A \cap B \neq \varnothing$</td>
          <td>$A \cap C \neq \varnothing$</td>
          <td>Qualche $A$ è $C$</td>
        </tr>
        <tr>
          <td><strong>Ferio (sillogismo EIO)</strong></td>
          <td>$B \cap C = \varnothing$ e $A \cap B \neq \varnothing$</td>
          <td>$A \setminus C \neq \varnothing$</td>
          <td>Qualche $A$ non è $C$</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="note-box">
  <strong>Ambito di validità — Ipotesi di esistenza:</strong> nei sillogismi classici del TOLC-I le categorie nominate («studenti», «medici», «numeri pari»…) sono tacitamente assunte <em>non vuote</em>. In matematica formale pura, invece, un'inclusione $\forall x\,(x \in A \Rightarrow x \in B)$ vale anche quando $A = \varnothing$ (perché l'antecedente è sempre falso), e da sola non autorizzerebbe a concludere $\exists x \in A$.
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Negazione del quantificatore universale «Tutti gli $A$ sono $B$»</div>
  <p>Scriviamo la proposizione in forma simbolica e neghiamo utilizzando la definizione dell'implicazione e De Morgan:</p>
  <ol>
    <li>«Tutti gli $A$ sono $B$» significa $\forall x\,(x \in A \Rightarrow x \in B)$.</li>
    <li>Negando il quantificatore universale otteniamo un quantificatore esistenziale sul predicato negato:
    $$\neg\big[\forall x\,(x \in A \Rightarrow x \in B)\big] \equiv \exists x\,\neg(x \in A \Rightarrow x \in B).$$</li>
    <li>Dalla lezione 1.1 sappiamo che $\neg(p \Rightarrow q) \equiv p \land \neg q$, perciò:
    $$\exists x\,(x \in A \land x \notin B).$$</li>
    <li>In italiano questo si legge esattamente: «Esiste almeno un elemento di $A$ che non appartiene a $B$», ovvero «Qualche $A$ non è $B$». $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché il sillogismo «Tutti gli $A$ sono $C$» e «Tutti i $B$ sono $C$» è non valido</div>
  <p>Le premesse sono $A \subseteq C$ e $B \subseteq C$. Ci chiediamo se si possa dedurre «Qualche $A$ è $B$» oppure «Nessun $A$ è $B$».</p>
  <ul>
    <li><strong>Controesempio 1 (smentisce «Qualche $A$ è $B$»):</strong> poniamo $C = \{1,2,3,4\}$, $A = \{1\}$, $B = \{2\}$. Entrambe le premesse valgono ($A \subseteq C$ e $B \subseteq C$), ma $A \cap B = \varnothing$.</li>
    <li><strong>Controesempio 2 (smentisce «Nessun $A$ è $B$» e «Qualche $A$ non è $B$»):</strong> poniamo $C = \{1,2,3\}$, $A = \{1\}$, $B = \{1\}$. Entrambe le premesse valgono, ma $A = B$ (quindi tutti gli $A$ sono $B$).</li>
  </ul>
  <p>Poiché sia l'intersezione vuota sia la coincidenza totale sono compatibili con le premesse, non esiste alcuna relazione necessaria tra $A$ e $B$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Validità del sillogismo Ferio ($B \cap C = \varnothing$ e $A \cap B \neq \varnothing \implies A \setminus C \neq \varnothing$)</div>
  <ol>
    <li>Dalla seconda premessa ($A \cap B \neq \varnothing$), sappiamo che esiste almeno un elemento $x_0$ tale che $x_0 \in A$ e $x_0 \in B$.</li>
    <li>Dalla prima premessa ($B \cap C = \varnothing$), nessun elemento di $B$ può appartenere a $C$. Poiché $x_0 \in B$, segue necessariamente $x_0 \notin C$.</li>
    <li>Combinando $x_0 \in A$ e $x_0 \notin C$, concludiamo $x_0 \in A \setminus C$, cioè «almeno un $A$ non è $C$» («Qualche $A$ non è $C$»). $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Catena deduttiva con modus tollens</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Date le premesse vere: (1) «Tutti gli ingegneri amano la matematica»; (2) «Chi ama la matematica ama la logica»; (3) «Luca non ama la logica». Che cosa si deduce con certezza su Luca?</p>
    <ol class="step-list">
      <li>Traduciamo in simboli: $I =$ «è ingegnere», $M =$ «ama la matematica», $L =$ «ama la logica».</li>
      <li>Le premesse (1) e (2) sono $I \Rightarrow M$ e $M \Rightarrow L$.</li>
      <li>Per <strong>sillogismo ipotetico</strong> otteniamo $I \Rightarrow L$ («tutti gli ingegneri amano la logica»).</li>
      <li>La premessa (3) afferma $\neg L$ («Luca non ama la logica»).</li>
      <li>Applicando il <strong>modus tollens</strong> a $I \Rightarrow L$ e $\neg L$, deduciamo con certezza $\neg I$ (e anche $\neg M$): <strong>Luca non ama la matematica e non è un ingegnere</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Sillogismo con quantificatore particolare («qualche»)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Sono vere le due affermazioni: (1) «Tutti i biologi sono ricercatori»; (2) «Qualche musicista è un biologo». Determina quale conclusione tra «Qualche musicista è ricercatore», «Tutti i musicisti sono ricercatori» e «Qualche ricercatore non è musicista» è <em>necessariamente vera</em>.</p>
    <ol class="step-list">
      <li>Formalizziamo insiemisticamente: (1) $B \subseteq R$; (2) $M \cap B \neq \varnothing$.</li>
      <li>Sia $x_0$ un elemento garantito da (2): $x_0 \in M$ e $x_0 \in B$.</li>
      <li>Poiché $B \subseteq R$, dall'appartenenza $x_0 \in B$ segue $x_0 \in R$.</li>
      <li>Quindi $x_0 \in M \cap R$, ovvero <strong>«Qualche musicista è ricercatore»</strong> è <em>necessariamente vera</em> (schema <em>Darii</em>).</li>
      <li>Controlliamo le altre due: non possiamo sapere se tutti i musicisti siano ricercatori (possono esserci musicisti fuori da $R$), né se qualche ricercatore non sia musicista (l'intero insieme $R$ potrebbe essere contenuto in $M$!). Entrambe sono non necessarie.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Negazione di una frase con quantificatore e connettivo</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un'assemblea viene approvata la frase: <em>«Almeno uno studente del primo anno è pendolare e non ha l'abbonamento»</em>. Successivamente si scopre che questa frase è <strong>falsa</strong>. Che cosa è dunque certamente vero?</p>
    <ol class="step-list">
      <li>Scriviamo in logica dei predicati ($S =$ studenti del primo anno, $P(x) =$ «$x$ è pendolare», $A(x) =$ «$x$ ha l'abbonamento»):
      $$\exists x \in S : \big(P(x) \land \neg A(x)\big).$$</li>
      <li>Se la frase è falsa, è vera la sua negazione:
      $$\neg\big[\exists x \in S : (P(x) \land \neg A(x))\big] \equiv \forall x \in S : \neg(P(x) \land \neg A(x)).$$</li>
      <li>Applichiamo la prima legge di De Morgan e la doppia negazione dentro la parentesi:
      $$\forall x \in S : \big(\neg P(x) \lor A(x)\big).$$</li>
      <li>Ricordando l'equivalenza $(\neg P \lor A) \equiv (P \Rightarrow A)$, possiamo leggerla in due modi equivalenti:
        <ul>
          <li><em>«Ogni studente del primo anno o non è pendolare, oppure ha l'abbonamento»</em>.</li>
          <li><em>«Tutti gli studenti del primo anno che sono pendolari hanno l'abbonamento»</em>.</li>
        </ul>
      </li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 220" width="740" height="220" role="img" aria-label="Diagrammi di Eulero-Venn delle quattro proposizioni categoriche fondamentali">
    <!-- Panel 1: Tutti gli A sono B -->
    <rect x="12" y="16" width="168" height="186" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="96" y="40" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">Tutti gli A sono B</text>
    <text x="96" y="56" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">A ⊆ B (Univ. aff.)</text>
    <circle cx="96" cy="126" r="50" fill="rgba(57, 197, 207, 0.10)" stroke="#39c5cf" stroke-width="2"></circle>
    <circle cx="96" cy="134" r="27" fill="rgba(88, 166, 255, 0.22)" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="96" y="96" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">B</text>
    <text x="96" y="139" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">A</text>
    <text x="96" y="191" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Possibile anche A = B</text>

    <!-- Panel 2: Nessun A è B -->
    <rect x="194" y="16" width="168" height="186" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="278" y="40" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">Nessun A è B</text>
    <text x="278" y="56" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">A ∩ B = ∅ (Univ. neg.)</text>
    <circle cx="242" cy="126" r="32" fill="rgba(88, 166, 255, 0.18)" stroke="#58a6ff" stroke-width="2"></circle>
    <circle cx="314" cy="126" r="32" fill="rgba(247, 129, 102, 0.18)" stroke="#f78166" stroke-width="2"></circle>
    <text x="242" y="131" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">A</text>
    <text x="314" y="131" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">B</text>
    <text x="278" y="191" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Simmetrica: nessun B è A</text>

    <!-- Panel 3: Qualche A è B -->
    <rect x="376" y="16" width="168" height="186" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="460" y="40" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Qualche A è B</text>
    <text x="460" y="56" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">A ∩ B ≠ ∅ (Part. aff.)</text>
    <circle cx="438" cy="126" r="36" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></circle>
    <circle cx="482" cy="126" r="36" fill="rgba(57, 197, 207, 0.12)" stroke="#39c5cf" stroke-width="2"></circle>
    <circle cx="460" cy="126" r="6" fill="#3fb950"></circle>
    <text x="460" y="114" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#3fb950" text-anchor="middle">∃x</text>
    <text x="422" y="131" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">A</text>
    <text x="498" y="131" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">B</text>
    <text x="460" y="191" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Non esclude A ⊆ B!</text>

    <!-- Panel 4: Qualche A non è B -->
    <rect x="558" y="16" width="168" height="186" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="642" y="40" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">Qualche A non è B</text>
    <text x="642" y="56" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">A \ B ≠ ∅ (Part. neg.)</text>
    <circle cx="620" cy="126" r="36" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></circle>
    <circle cx="664" cy="126" r="36" fill="rgba(57, 197, 207, 0.12)" stroke="#39c5cf" stroke-width="2"></circle>
    <circle cx="604" cy="126" r="6" fill="#e3b341"></circle>
    <text x="604" y="114" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#e3b341" text-anchor="middle">∃x</text>
    <text x="604" y="148" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">A</text>
    <text x="680" y="131" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">B</text>
    <text x="642" y="191" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Non esclude A ∩ B = ∅!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le quattro proposizioni categoriche in Eulero-Venn: il pallino colorato ($\exists x$) indica una presenza garantita; le altre regioni restano <em>possibili</em>, mai obbligate.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 740 215" width="740" height="215" role="img" aria-label="Confronto tra sillogismo valido Barbara e sillogismo non valido con termine medio non distribuito">
    <!-- Left: VALID -->
    <rect x="18" y="16" width="342" height="184" rx="8" fill="#1c2128" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="189" y="40" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">VALIDO — Catena A ⊆ B ⊆ C</text>
    <circle cx="189" cy="118" r="62" fill="rgba(63, 185, 80, 0.08)" stroke="#3fb950" stroke-width="2"></circle>
    <circle cx="189" cy="126" r="42" fill="rgba(57, 197, 207, 0.12)" stroke="#39c5cf" stroke-width="2"></circle>
    <circle cx="189" cy="134" r="22" fill="rgba(88, 166, 255, 0.22)" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="189" y="72" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">C</text>
    <text x="189" y="100" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">B</text>
    <text x="189" y="139" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">A</text>
    <text x="189" y="191" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">Conclusione certa: Tutti gli A sono C</text>

    <!-- Right: INVALID -->
    <rect x="380" y="16" width="342" height="184" rx="8" fill="#1c2128" stroke="#f78166" stroke-width="1.8"></rect>
    <text x="551" y="40" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">NON VALIDO — A ⊆ C e B ⊆ C</text>
    <circle cx="551" cy="118" r="62" fill="rgba(247, 129, 102, 0.07)" stroke="#f78166" stroke-width="2"></circle>
    <text x="551" y="73" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">C</text>
    <!-- Case 1: disjoint A and B inside C -->
    <circle cx="517" cy="128" r="22" fill="rgba(88, 166, 255, 0.18)" stroke="#58a6ff" stroke-width="1.8"></circle>
    <text x="517" y="133" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">A</text>
    <circle cx="585" cy="128" r="22" fill="rgba(227, 179, 65, 0.18)" stroke="#e3b341" stroke-width="1.8"></circle>
    <text x="585" y="133" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">B</text>
    <!-- Dashed overlapping ghost B -->
    <circle cx="545" cy="128" r="20" fill="none" stroke="#e3b341" stroke-width="1.3" stroke-dasharray="4,3"></circle>
    <text x="551" y="191" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3" text-anchor="middle">A e B possono essere separati o sovrapposti: nessun legame certo!</text>
  </svg>
  <div class="visual-caption">Figura 2 — Differenza decisiva tra inclusione a catena (A ⊆ B ⊆ C, sempre valida) e doppia inclusione nello stesso insieme (A ⊆ C e B ⊆ C, inconcludente tra A e B).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Interpretare «Qualche $A$ è $B$» come «Solo qualche $A$ è $B$»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da «Qualche studente è lavoratore» dedurre automaticamente «Qualche studente non è lavoratore».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in logica formale «qualche» significa <em>almeno uno</em> ($A \cap B \neq \varnothing$). Non vieta che <em>tutti</em> gli studenti siano lavoratori.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa la sola informazione garantita: esiste almeno un elemento nell'intersezione ($A \cap B \neq \varnothing$). L'altra regione ($A \setminus B$) può essere vuota.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Negare «Tutti» con «Nessuno»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> ritenere che il contrario logico di «Tutti i gatti sono neri» sia «Nessun gatto è nero».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se esiste un gatto nero e un gatto bianco, sia «tutti sono neri» sia «nessuno è nero» risultano false. Non sono contraddittorie!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la negazione esatta di «tutti» è «almeno uno non…» («Esiste almeno un gatto non nero»).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Fallacia del termine medio (disegnare cerchi sovrapposti senza obbligo)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da «Tutti i cani sono mammiferi» e «Tutti i gatti sono mammiferi» (oppure con termini inventati: «Tutti gli $X$ sono $Z$» e «Tutti gli $Y$ sono $Z$») dedurre «Nessun $X$ è $Y$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> con termini reali ti fai ingannare dalla tua conoscenza biologica! In logica valgono solo le premesse date: se sostituisci $X=$«quadrati», $Y=$«rombi», $Z=$«quadrilateri», scopri subito che $X$ e $Y$ si intersecano.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sostituisci mentalmente i nomi con lettere astratte $A, B, C$ e cerca sempre un controesempio che separa o sovrappone $A$ e $B$ dentro $C$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il <em>modus tollens</em> con la negazione dell'antecedente</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da «Tutti gli iscritti al club sono maggiorenni» e «Marco non è iscritto al club» concludere «Marco non è maggiorenne».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> essere maggiorenni è condizione necessaria ma non sufficiente per iscriversi al club; molti maggiorenni semplicemente non sono iscritti.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il <em>modus tollens</em> funziona solo partendo dalla negazione del <em>predicato</em> («Marco non è maggiorenne» $\implies$ «Marco non è iscritto al club»).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Quantificatori TOLC-I:</strong> «tutti» $= \forall$ ($A \subseteq B$); «nessuno» ($A \cap B = \varnothing$); «qualche» $= \exists$ = «almeno uno» ($A \cap B \neq \varnothing$, non esclude «tutti»).</li>
    <li><strong>Negazione dei quantificatori:</strong> $\neg(\forall x\, P(x)) \equiv \exists x\, \neg P(x)$ («almeno uno non…») e $\neg(\exists x\, P(x)) \equiv \forall x\, \neg P(x)$ («nessuno…»).</li>
    <li><strong>Regole deduttive certe:</strong> <em>modus ponens</em> ($p \Rightarrow q, p \vdash q$), <em>modus tollens</em> ($p \Rightarrow q, \neg q \vdash \neg p$), sillogismo ipotetico ($p \Rightarrow q, q \Rightarrow r \vdash p \Rightarrow r$), sillogismo disgiuntivo ($p \lor q, \neg p \vdash q$).</li>
    <li><strong>Sillogismi categorici:</strong> non fidarti del significato reale delle parole; trasforma i nomi in insiemi $A, B, C$ e disegna tutte le configurazioni ammesse.</li>
    <li><strong>Conversioni valide:</strong> «Nessun $A$ è $B$» $\equiv$ «Nessun $B$ è $A$» e «Qualche $A$ è $B$» $\equiv$ «Qualche $B$ è $A$»; «Tutti gli $A$ sono $B$» <em>non</em> si inverte.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Scrivi la <strong>negazione logica esatta</strong> di ciascuna delle seguenti affermazioni:</p><ol><li>«Tutti i libri sullo scaffale sono in italiano».</li><li>«Nessun candidato ha consegnato in bianco».</li><li>«Qualche studente del corso ha superato entrambi gli esoneri».</li></ol>`,
      answer: String.raw`1) «Almeno un libro sullo scaffale non è in italiano»; 2) «Almeno un candidato ha consegnato in bianco»; 3) «Nessuno studente del corso ha superato entrambi gli esoneri».`,
      solution: String.raw`
<ol>
  <li>Si tratta di un'universale affermativa ($\forall x\, P(x)$). Negandola: $\exists x\, \neg P(x)$, cioè «Almeno un libro (qualche libro) sullo scaffale non è in italiano».</li>
  <li>Si tratta di un'universale negativa ($\forall x\, \neg P(x)$). Negandola: $\exists x\, P(x)$, cioè «Almeno un candidato (qualche candidato) ha consegnato in bianco».</li>
  <li>Si tratta di una particolare affermativa ($\exists x\, P(x)$). Negandola: $\forall x\, \neg P(x)$, cioè «Nessuno studente del corso ha superato entrambi gli esoneri». (Attenzione: anche «Ogni studente non ha superato almeno uno dei due esoneri» è equivalente per De Morgan!)</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Date le premesse vere: (1) «Se Anna prende l'aereo, arriva prima di cena»; (2) «Se Anna arriva prima di cena, partecipa alla riunione»; (3) «Anna non ha partecipato alla riunione». Cosa si deduce con certezza?</p>`,
      answer: String.raw`Anna non è arrivata prima di cena e non ha preso l'aereo.`,
      solution: String.raw`
<p>Formalizziamo: $A =$ «prende l'aereo», $C =$ «arriva prima di cena», $R =$ «partecipa alla riunione». Abbiamo $A \Rightarrow C$, $C \Rightarrow R$ e $\neg R$.</p>
<ol>
  <li>Da $C \Rightarrow R$ e $\neg R$, per <em>modus tollens</em> segue $\neg C$ («non è arrivata prima di cena»).</li>
  <li>Da $A \Rightarrow C$ e $\neg C$, di nuovo per <em>modus tollens</em> segue $\neg A$ («non ha preso l'aereo»).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Assumi come vere: (1) «Nessun rettile è a sangue caldo»; (2) «Qualche animale domestico è un rettile». Individua la conclusione categorica che lega «animali domestici» e «animali a sangue caldo» e giustifica formalmente la risposta.</p>`,
      answer: String.raw`«Qualche animale domestico non è a sangue caldo».`,
      solution: String.raw`
<p>Indichiamo gli insiemi: $R$ (rettili), $C$ (animali a sangue caldo), $D$ (animali domestici).</p>
<ol>
  <li>Le premesse dicono: (1) $R \cap C = \varnothing$; (2) $D \cap R \neq \varnothing$.</li>
  <li>Esiste dunque almeno un elemento $x_0$ tale che $x_0 \in D$ e $x_0 \in R$.</li>
  <li>Poiché $R$ e $C$ sono disgiunti ($R \cap C = \varnothing$), da $x_0 \in R$ segue $x_0 \notin C$.</li>
  <li>Pertanto $x_0 \in D \setminus C$, cioè <strong>«Qualche animale domestico non è a sangue caldo»</strong> (sillogismo <em>Ferio</em>). Non si può invece concludere che nessun animale domestico sia a sangue caldo (es. cani e gatti).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un'azienda valgono le seguenti regole vere: (1) «O si rinnova il server, oppure si perde il backup»; (2) «Se si perde il backup, la direzione sospende il progetto»; (3) «La direzione non ha sospeso il progetto». Che cosa è certamente accaduto?</p>`,
      answer: String.raw`Non si è perso il backup e si è rinnovato il server.`,
      solution: String.raw`
<p>Definiamo $R =$ «si rinnova il server», $B =$ «si perde il backup», $S =$ «la direzione sospende il progetto». Premesse: $R \lor B$, $B \Rightarrow S$, $\neg S$.</p>
<ol>
  <li>Da $B \Rightarrow S$ e $\neg S$, per <em>modus tollens</em> segue $\neg B$ («non si è perso il backup»).</li>
  <li>Da $R \lor B$ e $\neg B$, per <em>sillogismo disgiuntivo</em> segue $R$ («si è rinnovato il server»).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Si assumano vere le seguenti affermazioni: <em>«Tutti i fiori del giardino sono profumati»</em> e <em>«Nessuna pianta grassa è profumata»</em>. Quale delle seguenti affermazioni è <strong>necessariamente vera</strong>?</p>`,
      options: [
        { label: "A", text: "Tutte le piante profumate sono fiori del giardino." },
        { label: "B", text: "Nessun fiore del giardino è una pianta grassa." },
        { label: "C", text: "Qualche pianta profumata è una pianta grassa." },
        { label: "D", text: "Tutte le piante non profumate sono piante grasse." },
        { label: "E", text: "Nessun fiore è profumato fuori dal giardino." }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Indichiamo gli insiemi: $F$ (fiori del giardino), $P$ (profumati), $G$ (piante grasse).</p>
<ol>
  <li>Premessa 1: $F \subseteq P$.</li>
  <li>Premessa 2: $G \cap P = \varnothing$ (equivalente a $P \cap G = \varnothing$).</li>
  <li>Poiché $F$ è interamente contenuto in $P$ e $P$ non ha alcun elemento in comune con $G$, a maggior ragione $F$ non può avere alcun elemento in comune con $G$: $F \cap G = \varnothing$.</li>
  <li>Dunque <strong>«Nessun fiore del giardino è una pianta grassa»</strong> (opzione <strong>B</strong>, sillogismo <em>Celarent</em>).</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> inverte illegittimamente «Tutti gli $F$ sono $P$» in «Tutti i $P$ sono $F$».</li>
    <li><strong>C:</strong> contraddice direttamente la seconda premessa ($G \cap P = \varnothing$).</li>
    <li><strong>D:</strong> inverte la seconda premessa: «Se è pianta grassa, allora non è profumata» ($G \subseteq P^c$) non implica $P^c \subseteq G$.</li>
    <li><strong>E:</strong> parla di fiori fuori dal giardino, categoria su cui le premesse non danno alcuna informazione.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Date le premesse vere: (1) <em>«Tutti i velisti sanno nuotare»</em>; (2) <em>«Qualche nuotatore è anche ciclista»</em>; (3) <em>«Nessun ciclista teme l'acqua»</em>. Quale delle seguenti deduzioni è <strong>certamente corretta</strong>?</p>`,
      options: [
        { label: "A", text: "Qualche velista è anche ciclista." },
        { label: "B", text: "Tutti i ciclisti sanno nuotare." },
        { label: "C", text: "Nessun velista teme l'acqua." },
        { label: "D", text: "Qualche nuotatore non teme l'acqua." },
        { label: "E", text: "Qualche ciclista non sa nuotare." }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Formalizziamo: $V$ (velisti), $N$ (nuotatori), $C$ (ciclisti), $T$ (chi teme l'acqua).</p>
<ol>
  <li>Premesse: (1) $V \subseteq N$; (2) $N \cap C \neq \varnothing$; (3) $C \cap T = \varnothing$.</li>
  <li>Dalle premesse (2) e (3): esiste almeno una persona $x_0$ che appartiene sia a $N$ sia a $C$. Poiché $x_0 \in C$ e nessun elemento di $C$ sta in $T$, segue $x_0 \notin T$.</li>
  <li>Quindi $x_0 \in N \setminus T$, ovvero <strong>«Qualche nuotatore non teme l'acqua»</strong> (opzione <strong>D</strong>, sillogismo <em>Ferio</em>).</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> $V \subseteq N$ e $N \cap C \neq \varnothing$ non obbligano $C$ a intersecare $V$ (il nuotatore-ciclista può stare in $N \setminus V$).</li>
    <li><strong>B:</strong> dalla sola intersezione non vuota $N \cap C \neq \varnothing$ non si deduce l'inclusione $C \subseteq N$.</li>
    <li><strong>C:</strong> non c'è alcun collegamento garantito tra $V$ e $C$, quindi neppure tra $V$ e $T$.</li>
    <li><strong>E:</strong> è compatibile con le premesse, ma non necessaria (tutti i ciclisti potrebbero saper nuotare: $C \subseteq N$).</li>
  </ul>
</div>
`
    }
  ]
};
