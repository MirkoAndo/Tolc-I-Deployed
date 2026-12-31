window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-04"] = {
  id: "m1-04",
  sections: {
    intro: String.raw`
<p>Con questa lezione si chiude il <strong>Modulo 1</strong> e si impara a leggere la mappa più potente dell'intera chimica: la <strong>tavola periodica degli elementi</strong>.</p>
<p>Nel TOLC-I non si chiede mai di memorizzare tutti i 118 elementi, ma è fondamentale saper individuare rapidamente la posizione degli elementi più comuni, riconoscere le proprietà delle grandi famiglie chimiche (metalli alcalini, alcalino-terrosi, alogeni, gas nobili) e soprattutto prevedere l'andamento delle <strong>proprietà periodiche</strong> — raggio atomico, energia di ionizzazione, affinità elettronica ed elettronegatività — lungo un periodo e lungo un gruppo.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Comprendere il criterio ordinatore moderno (numero atomico $Z$ crescente) e la corrispondenza diretta tra configurazione elettronica, <strong>periodo</strong>, <strong>gruppo</strong> e <strong>blocco</strong> ($s, p, d, f$).</li>
  <li>Distinguere <strong>metalli</strong>, <strong>non metalli</strong> e <strong>semimetalli</strong> (metalloidi) e conoscere le proprietà tipiche delle principali famiglie chimiche.</li>
  <li>Spiegare e prevedere i trend periodici di <strong>raggio atomico</strong> (e ionico), <strong>energia di ionizzazione</strong>, <strong>affinità elettronica</strong> ed <strong>elettronegatività</strong> tramite il concetto di <em>carica nucleare efficace</em> e <em>effetto schermo</em>.</li>
  <li>Ordinare correttamente una serie di elementi o di specie isoelettroniche in ordine crescente o decrescente rispetto a una data proprietà periodica.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalla lezione <a href="#lesson/m1-02">1.2 — Struttura dell'atomo</a> occorre ricordare numero atomico $Z$ e formazione degli ioni; dalla lezione <a href="#lesson/m1-03">1.3 — Configurazione elettronica</a> serve padroneggiare i sottolivelli $s, p, d, f$, gli elettroni di valenza e la regola dell'ottetto.</p>
`,
    theory: String.raw`
<h3>1. Architettura della tavola periodica: periodi, gruppi e blocchi</h3>
<p>Nel 1869 Dmitrij Mendeleev ordinò gli elementi allora noti secondo la massa atomica crescente, osservando che le proprietà chimiche si ripetevano periodicamente e lasciando coraggiosamente caselle vuote per elementi non ancora scoperti. Nella tavola periodica moderna (H. Moseley, 1913), gli elementi sono ordinati per <strong>numero atomico $Z$ crescente</strong> (<strong>legge periodica moderna</strong>), eliminando le rare inversioni della massa atomica (come tra argon e potassio, o tellurio e iodio).</p>
<ul>
  <li><strong>Periodi (7 righe orizzontali):</strong> il numero del periodo indica il valore del numero quantico principale massimo ($n_{\max}$) occupato dagli elettroni nello stato fondamentale. Tutti gli elementi del $3^\circ$ periodo riempiono il guscio $n = 3$.</li>
  <li><strong>Gruppi (18 colonne verticali):</strong> gli elementi dello stesso gruppo possiedono la <em>stessa configurazione elettronica esterna</em> (stesso numero di elettroni di valenza) e mostrano quindi <strong>proprietà chimiche molto simili</strong>. La numerazione IUPAC va da $1$ a $18$ (la vecchia numerazione usa i numeri romani $\text{IA}$–$\text{VIIIA}$ per i gruppi principali).</li>
  <li><strong>Blocchi ($s, p, d, f$):</strong> la tavola è suddivisa in quattro blocchi corrispondenti al sottolivello che riceve l'ultimo elettrone secondo Aufbau: blocco $s$ (gruppi 1–2 più $\text{He}$), blocco $p$ (gruppi 13–18), blocco $d$ (gruppi 3–12, <em>metalli di transizione</em>), blocco $f$ (lantanoidi e attinoidi, generalmente disegnati in basso).</li>
</ul>

<h3>2. Metalli, non metalli, semimetalli e famiglie chimiche</h3>
<p>Osservando una linea spezzata («a scaletta») che scende dal boro ($\text{B}$) al polonio ($\text{Po}$), la tavola si divide in tre grandi regioni:</p>
<ul>
  <li><strong>Metalli</strong> (a sinistra e al centro, oltre il $75\%$ degli elementi): solidi a temperatura ambiente (tranne il mercurio $\text{Hg}$, liquido), lucenti, malleabili, duttili, ottimi conduttori di calore ed elettricità. Tendono a <em>cedere elettroni</em> formando <strong>cationi</strong>.</li>
  <li><strong>Non metalli</strong> (in alto a destra, più l'idrogeno $\text{H}$): cattivi conduttori (isolanti, tranne la grafite), fragili allo stato solido, spesso gassosi a temperatura ambiente ($\text{H}_2, \text{N}_2, \text{O}_2, \text{F}_2, \text{Cl}_2$ e i gas nobili) o liquidi ($\text{Br}_2$). Tendono ad <em>acquistare elettroni</em> formando <strong>anioni</strong> o a condividerli.</li>
  <li><strong>Semimetalli o metalloidi</strong> (lungo la scaletta: $\text{B, Si, Ge, As, Sb, Te}$): possiedono proprietà intermedie e comportamento elettrico di <em>semiconduttori</em> (fondamentali nell'elettronica, es. silicio e germanio).</li>
</ul>
<p>Le principali famiglie dei gruppi rappresentativi da conoscere assolutamente per il TOLC-I sono:</p>
<ul>
  <li><strong>Gruppo 1 — Metalli alcalini ($\text{Li, Na, K, Rb, Cs, Fr}$; escluso $\text{H}$):</strong> configurazione $ns^1$, molto reattivi (conservati sotto olio perché reagiscono violentemente con l'acqua liberando $\text{H}_2$ e formando idrossidi basici), formano sempre ioni $+1$.</li>
  <li><strong>Gruppo 2 — Metalli alcalino-terrosi ($\text{Be, Mg, Ca, Sr, Ba, Ra}$):</strong> configurazione $ns^2$, metalli reattivi (meno degli alcalini), formano sempre ioni $+2$.</li>
  <li><strong>Gruppo 17 — Alogeni ($\text{F, Cl, Br, I, At}$):</strong> configurazione $ns^2\,np^5$, non metalli molto reattivi, esistono come molecole biatomiche ($\text{F}_2, \text{Cl}_2, \text{Br}_2, \text{I}_2$), formano ioni alogenuro $-1$. Il fluoro è l'elemento più elettronegativo.</li>
  <li><strong>Gruppo 18 — Gas nobili ($\text{He, Ne, Ar, Kr, Xe, Rn}$):</strong> configurazione $ns^2\,np^6$ ($1s^2$ per $\text{He}$), guscio esterno saturo, monoatomici e chimicamente quasi inerti.</li>
</ul>

<h3>3. La chiave di lettura: carica nucleare efficace ($Z_{\text{eff}}$) ed effetto schermo</h3>
<p>Tutte le proprietà periodiche nascono dall'attrazione elettrostatica che il nucleo esercita sugli elettroni di valenza. Tale attrazione non è dovuta all'intera carica nucleare $Z$, bensì alla <strong>carica nucleare efficace $Z_{\text{eff}}$</strong>:</p>
<ul>
  <li><strong>Lungo un periodo (da sinistra a destra):</strong> il numero di gusci ($n$) resta costante, ma i protoni nel nucleo aumentano di $+1$ a ogni passo. Gli elettroni aggiunti nello stesso livello si schermano poco tra loro, per cui <strong>$Z_{\text{eff}}$ aumenta sensibilmente</strong>: il nucleo attira più forte il guscio esterno.</li>
  <li><strong>Lungo un gruppo (dall'alto verso il basso):</strong> aumenta il numero quantico principale $n$, cioè si aggiungono nuovi gusci elettronici interi. Gli elettroni interni creano un forte <em>effetto schermo</em> e la distanza media dal nucleo cresce nettamente: <strong>l'attrazione sugli elettroni di valenza diminuisce</strong>.</li>
</ul>

<h3>4. Le quattro proprietà periodiche fondamentali</h3>
<ul>
  <li><strong>Raggio atomico ($r$):</strong> è la metà della distanza tra i nuclei di due atomi uguali legati. <em>Diminuisce</em> lungo un periodo (da sinistra a destra, perché $Z_{\text{eff}}$ aumenta e «stringe» la nube elettronica) e <em>aumenta</em> scendendo lungo un gruppo (si aggiungono nuovi livelli $n$). <strong>Raggio ionico:</strong> un <em>catione</em> è sempre più piccolo dell'atomo neutro (meno repulsione tra $e^-$, spesso perde l'intero guscio esterno); un <em>anione</em> è sempre più grande dell'atomo neutro (più repulsione tra $e^-$). Nelle specie <em>isoelettroniche</em> il raggio diminuisce al crescere di $Z$.</li>
  <li><strong>Energia di ionizzazione ($E_i$):</strong> è l'energia minima richiesta per strappare un elettrone da un atomo neutro gassoso isolato ($\text{X}_{(g)} + E_i \to \text{X}^+_{(g)} + e^-$). È sempre positiva (processo endotermico). <em>Aumenta</em> da sinistra a destra lungo un periodo e <em>diminuisce</em> scendendo lungo un gruppo. I gas nobili hanno i valori più alti; i metalli alcalini i più bassi. Le energie di ionizzazione successive crescono sempre ($E_{i1} < E_{i2} < E_{i3} \dots$), con un enorme «salto» quando si intacca il guscio interno stabile.</li>
  <li><strong>Affinità elettronica ($E_a$):</strong> è la variazione di energia associata all'acquisto di un elettrone da parte di un atomo neutro gassoso ($\text{X}_{(g)} + e^- \to \text{X}^-_{(g)}$). In tendenza generale (in valore assoluto di energia liberata) <em>aumenta</em> da sinistra a destra (massima negli alogeni) e <em>diminuisce</em> scendendo lungo un gruppo; i gas nobili non hanno tendenza ad acquistare elettroni.</li>
  <li><strong>Elettronegatività ($\chi$):</strong> introdotta da Linus Pauling, misura la capacità di un atomo di <strong>attirare verso di sé gli elettroni condivisi in un legame chimico</strong> (scala adimensionale da $\sim 0{,}7$ del francio/cesio fino a $\mathbf{4{,}0}$ del fluoro; ai gas nobili leggeri normalmente non si assegna un valore perché non formano legami stabili). <em>Aumenta</em> da sinistra a destra lungo un periodo e <em>diminuisce</em> scendendo lungo un gruppo.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Legge periodica moderna</div>
  <p>Le proprietà fisiche e chimiche degli elementi sono funzioni periodiche del loro <strong>numero atomico $Z$</strong>: disponendo gli elementi in ordine crescente di $Z$, elementi con la stessa configurazione elettronica esterna ricompaiono periodicamente e appartengono allo stesso gruppo.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Prima energia di ionizzazione ($E_{i1}$)</div>
  <p>Energia minima necessaria per rimuovere l'elettrone legato più debolmente da una mole di atomi isolati allo stato gassoso nello stato fondamentale:</p>
  $$\text{X}_{(g)} \longrightarrow \text{X}^{+}_{(g)} + e^{-} \qquad (\Delta H = E_{i1} > 0).$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Affinità elettronica ($E_a$)</div>
  <p>Energia liberata (o assorbita, in casi particolari) quando un atomo neutro gassoso isolato acquista un elettrone per formare un anione monovalente:</p>
  $$\text{X}_{(g)} + e^{-} \longrightarrow \text{X}^{-}_{(g)}.$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Elettronegatività ($\chi$)</div>
  <p>Grandezza adimensionale (scala Pauling) che esprime la tendenza relativa di un atomo, <em>all'interno di un legame chimico</em>, ad attrarre gli elettroni condivisi. Non va confusa con l'affinità elettronica, che riguarda un atomo isolato.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Sintesi dei trend periodici e del carattere metallico</div>
  <ul>
    <li><strong>Da sinistra a destra lungo un periodo:</strong> raggio atomico $\downarrow$ · $E_i$ $\uparrow$ · $E_a$ $\uparrow$ · elettronegatività $\chi$ $\uparrow$ · carattere metallico $\downarrow$ (cresce il carattere non metallico).</li>
    <li><strong>Dall'alto verso il basso lungo un gruppo:</strong> raggio atomico $\uparrow$ · $E_i$ $\downarrow$ · $E_a$ $\downarrow$ · elettronegatività $\chi$ $\downarrow$ · carattere metallico $\uparrow$.</li>
    <li><strong>Valori chiave di elettronegatività (Pauling) da memorizzare per il TOLC-I:</strong>
      $$\text{F} = 4{,}0 \ > \ \text{O} = 3{,}4 \ > \ \text{N} \approx \text{Cl} = 3{,}0 \ > \ \text{C} \approx 2{,}5 \ > \ \text{H} = 2{,}2 \ > \ \text{Na} = 0{,}9 \ > \ \text{Cs} \approx 0{,}8.$$</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Proprietà</th>
        <th>Lungo il periodo ($\to$)</th>
        <th>Lungo il gruppo ($\downarrow$)</th>
        <th>Elemento massimo</th>
        <th>Elemento minimo</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Raggio atomico ($r$)</td>
        <td><strong>Diminuisce</strong></td>
        <td><strong>Aumenta</strong></td>
        <td>Francio ($\text{Fr}$ / $\text{Cs}$)</td>
        <td>Elio ($\text{He}$ / $\text{F}$)</td>
      </tr>
      <tr>
        <td>Energia di ionizzazione ($E_i$)</td>
        <td><strong>Aumenta</strong></td>
        <td><strong>Diminuisce</strong></td>
        <td>Elio ($\text{He}$)</td>
        <td>Francio ($\text{Fr}$ / $\text{Cs}$)</td>
      </tr>
      <tr>
        <td>Affinità elettronica ($E_a$, valore abs.)</td>
        <td><strong>Aumenta</strong> (esclusi gas nobili)</td>
        <td><strong>Diminuisce</strong></td>
        <td>Cloro ($\text{Cl}$)*</td>
        <td>Metalli alcalini</td>
      </tr>
      <tr>
        <td>Elettronegatività ($\chi$)</td>
        <td><strong>Aumenta</strong> (esclusi gas nobili)</td>
        <td><strong>Diminuisce</strong></td>
        <td>Fluoro ($\text{F} = 4{,}0$)</td>
        <td>Francio ($\text{Fr} \approx 0{,}7$)</td>
      </tr>
      <tr>
        <td>Carattere metallico</td>
        <td><strong>Diminuisce</strong></td>
        <td><strong>Aumenta</strong></td>
        <td>Francio ($\text{Fr}$ / $\text{Cs}$)</td>
        <td>Fluoro ($\text{F}$)</td>
      </tr>
    </tbody>
  </table>
</div>
<p><em>*Eccezione nota:</em> il cloro ha affinità elettronica leggermente maggiore del fluoro perché nel piccolo orbitale $2p$ del fluoro le repulsioni interelettroniche sono più intense.</p>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché il raggio atomico si contrae lungo un periodo anche se aggiungiamo elettroni?</div>
  <p>Si potrebbe pensare che aggiungendo un elettrone l'atomo diventi sempre più grande. In realtà, spostandosi da $\text{Li}$ ($Z=3$) a $\text{F}$ ($Z=9$) nel $2^\circ$ periodo, gli elettroni entrano tutti nello <em>stesso livello</em> $n = 2$. Poiché la forza elettrostatica di Coulomb tra nucleo e elettrone è proporzionale a $\dfrac{Z_{\text{eff}} \cdot e^2}{r^2}$ e gli elettroni nello stesso guscio si schermano reciprocamente in modo incompleto ($\sigma < 1$ per elettrone aggiunto), la carica efficace $Z_{\text{eff}} = Z - \sigma$ cresce in modo costante. Di conseguenza il nucleo «tira» l'intero guscio $n=2$ più vicino a sé, riducendo il raggio atomico da $\sim 152\text{ pm}$ ($\text{Li}$) a $\sim 64\text{ pm}$ ($\text{F}$).</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché le energie di ionizzazione successive presentano un brusco salto?</div>
  <p>Consideriamo il magnesio ($\text{Mg}, Z=12$): la sua configurazione è $[\text{Ne}]\,3s^2$. La prima energia di ionizzazione ($E_{i1} \approx 738\text{ kJ/mol}$) rimuove un elettrone $3s$ relativamente lontano e ben schermato. La seconda ($E_{i2} \approx 1451\text{ kJ/mol}$) rimuove l'altro elettrone $3s$ (circa il doppio, perché lo ione $\text{Mg}^+$ è già carico positivamente). Ma la <strong>terza</strong> ($E_{i3} \approx 7733\text{ kJ/mol}$, più di $5$ volte $E_{i2}$!) deve rompere il guscio interno completo $[\text{Ne}]$ ($n=2$), molto più vicino al nucleo e pochissimo schermato. Ecco perché in chimica il magnesio forma esclusivamente $\text{Mg}^{2+}$ e mai $\text{Mg}^{3+}$: il guadagno energetico nei legami non potrebbe mai compensare un costo così enorme.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Individuare gruppo, periodo e famiglia dalla configurazione</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un elemento neutro ha configurazione $[\text{Ar}]\,4s^2\,3d^{10}\,4p^5$. Senza consultare la tavola periodica, determina periodo, gruppo IUPAC, blocco, natura (metallo/non metallo) e ione stabile.</p>
    <ol class="step-list">
      <li><strong>Periodo:</strong> il numero quantico principale massimo è $n_{\max} = 4 \implies$ <strong>$4^\circ$ periodo</strong>.</li>
      <li><strong>Blocco:</strong> l'ultimo elettrone riempie il sottolivello $4p \implies$ <strong>blocco $p$</strong>.</li>
      <li><strong>Gruppo:</strong> nel guscio esterno $n=4$ ci sono $2 + 5 = 7$ elettroni di valenza ($4s^2\,4p^5$), quindi appartiene al <strong>gruppo 17 (alogeni)</strong>.</li>
      <li><strong>Identità e proprietà:</strong> è il <strong>bromo</strong> ($\text{Br}, Z=35$), un <strong>non metallo</strong> (unico non metallo liquido a temperatura ambiente). Per raggiungere l'ottetto acquista $1\ e^-$ formando lo ione bromuro <strong>$\text{Br}^-$</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Ordinamento di specie isoelettroniche per raggio ionico</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Disponi le seguenti specie isoelettroniche in ordine <strong>crescente</strong> di raggio ionico: $\text{Na}^+$ ($Z=11$), $\text{O}^{2-}$ ($Z=8$), $\text{Al}^{3+}$ ($Z=13$), $\text{F}^-$ ($Z=9$), $\text{Mg}^{2+}$ ($Z=12$).</p>
    <ol class="step-list">
      <li>Verifichiamo che abbiano tutte lo stesso numero di elettroni: $8+2 = 9+1 = 11-1 = 12-2 = 13-3 = \mathbf{10\ e^-}$ (configurazione $[\text{Ne}]$).</li>
      <li>A parità di elettroni (quindi stessa repulsione elettronica e stesso effetto schermo), la dimensione dipende esclusivamente dalla <strong>carica nucleare $Z$</strong>: più protoni ci sono nel nucleo, più fortemente la nube di $10$ elettroni viene contratta verso il centro.</li>
      <li>Ordine decrescente di $Z$ = ordine crescente di raggio:
      $$\text{Al}^{3+} \ < \ \text{Mg}^{2+} \ < \ \text{Na}^+ \ < \ \text{F}^- \ < \ \text{O}^{2-}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Dedurre il gruppo dai salti nelle energie di ionizzazione successive</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un elemento del $3^\circ$ periodo presenta le seguenti energie di ionizzazione successive (in $\text{kJ/mol}$): $E_{i1} = 578$, $E_{i2} = 1817$, $E_{i3} = 2745$, $E_{i4} = 11\,577$, $E_{i5} = 14\,842$. Qual è l'elemento?</p>
    <ol class="step-list">
      <li>Calcoliamo i rapporti tra energie successive per individuare il «salto» anomalo dovuto all'intacco del core di gas nobile:
        <ul>
          <li>$E_{i2}/E_{i1} \approx 3{,}1$ (normale).</li>
          <li>$E_{i3}/E_{i2} \approx 1{,}5$ (normale).</li>
          <li>$E_{i4}/E_{i3} \approx \mathbf{4{,}2}$, con un salto assoluto di quasi $9000\text{ kJ/mol}$!</li>
        </ul>
      </li>
      <li>Il salto si verifica dopo aver rimosso il <strong>$3^\circ$ elettrone</strong>: questo significa che l'atomo possiede esattamente <strong>$3$ elettroni di valenza</strong>.</li>
      <li>Nel $3^\circ$ periodo l'elemento con $3$ elettroni di valenza ($3s^2\,3p^1$, gruppo 13) è l'<strong>alluminio ($\text{Al}, Z=13$)</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 265" width="720" height="265" role="img" aria-label="Schema semplificato della tavola periodica con blocchi s, p, d, f e metalli, semimetalli, non metalli">
    <!-- Block s (groups 1-2) -->
    <rect x="35" y="45" width="44" height="30" rx="3" fill="rgba(247,129,102,0.18)" stroke="#f78166" stroke-width="1.5"></rect>
    <text x="57" y="64" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">H</text>

    <rect x="35" y="79" width="88" height="118" rx="4" fill="rgba(88,166,255,0.18)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="79" y="130" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="middle">Blocco s</text>
    <text x="79" y="148" font-family="system-ui, sans-serif" font-size="10.5" fill="#e6edf3" text-anchor="middle">Gr. 1–2</text>
    <text x="79" y="164" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Alcalini e</text>
    <text x="79" y="177" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">alc.-terrosi</text>

    <!-- Block d (groups 3-12) -->
    <rect x="129" y="119" width="275" height="78" rx="4" fill="rgba(57,197,207,0.15)" stroke="#39c5cf" stroke-width="1.8"></rect>
    <text x="266" y="153" font-family="system-ui, sans-serif" font-size="14.5" font-weight="700" fill="#39c5cf" text-anchor="middle">Blocco d — Metalli di transizione</text>
    <text x="266" y="172" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Gruppi 3–12 (riempimento sottolivelli (n−1)d)</text>

    <!-- Block p (groups 13-18) -->
    <rect x="410" y="79" width="240" height="118" rx="4" fill="rgba(63,185,80,0.14)" stroke="#3fb950" stroke-width="1.8"></rect>
    <!-- Staircase inside block p separating metals / metalloids / non-metals -->
    <path d="M 410 100 L 455 100 L 455 122 L 495 122 L 495 144 L 535 144 L 535 166 L 575 166 L 575 197" fill="none" stroke="#e3b341" stroke-width="2.5"></path>
    <text x="455" y="172" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#58a6ff" text-anchor="middle">Metalli</text>
    <text x="530" y="108" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Non metalli</text>
    <text x="530" y="124" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">(Blocco p, gr. 13–17)</text>
    <text x="498" y="153" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#e3b341" text-anchor="middle">Semimet.</text>

    <!-- Group 18 (Noble gases) -->
    <rect x="654" y="45" width="38" height="152" rx="4" fill="rgba(210,168,255,0.18)" stroke="#d2a8ff" stroke-width="1.8"></rect>
    <text x="673" y="64" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">He</text>
    <text x="673" y="132" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#d2a8ff" text-anchor="middle" transform="rotate(-90 673 132)">Gas nobili (18)</text>

    <!-- Block f -->
    <rect x="129" y="212" width="390" height="36" rx="4" fill="rgba(227,179,65,0.12)" stroke="#e3b341" stroke-width="1.5" stroke-dasharray="5,3"></rect>
    <text x="324" y="234" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#e3b341" text-anchor="middle">Blocco f — Lantanoidi e Attinoidi (transizione interna)</text>

    <!-- Labels -->
    <text x="360" y="26" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Struttura a blocchi (s, p, d, f) e grandi famiglie della Tavola Periodica</text>
    <text x="79" y="70" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">1–2</text>
    <text x="266" y="109" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">3 – 12</text>
    <text x="530" y="69" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Gruppi 13 – 17</text>
    <text x="19" y="138" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#9aa4b2" text-anchor="middle" transform="rotate(-90 19 138)">7 Periodi (n = 1 → 7)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Suddivisione della tavola periodica nei quattro blocchi orbitalici e linea di separazione («scaletta») tra metalli, semimetalli e non metalli.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 225" width="720" height="225" role="img" aria-label="Frecce riassuntive dei trend delle proprietà periodiche lungo il periodo e lungo il gruppo">
    <defs>
      <marker id="arr-blue" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
        <path d="M0,1 L8,4.5 L0,8 Z" fill="#58a6ff"></path>
      </marker>
      <marker id="arr-green" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
        <path d="M0,1 L8,4.5 L0,8 Z" fill="#3fb950"></path>
      </marker>
      <marker id="arr-amber" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
        <path d="M0,1 L8,4.5 L0,8 Z" fill="#e3b341"></path>
      </marker>
    </defs>

    <!-- Central schematic table -->
    <rect x="190" y="55" width="340" height="125" rx="8" fill="#1c2128" stroke="#444c56" stroke-width="1.8"></rect>
    <text x="360" y="96" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">TAVOLA PERIODICA</text>
    <text x="360" y="118" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">(esclusi i gas nobili per χ ed Eₐ)</text>

    <!-- Corner badges -->
    <circle cx="222" cy="154" r="14" fill="rgba(88,166,255,0.2)" stroke="#58a6ff" stroke-width="1.5"></circle>
    <text x="222" y="158" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#58a6ff" text-anchor="middle">Cs</text>
    <text x="242" y="158" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">Max raggio / metallo</text>

    <circle cx="498" cy="76" r="14" fill="rgba(63,185,80,0.2)" stroke="#3fb950" stroke-width="1.5"></circle>
    <text x="498" y="80" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">F</text>
    <text x="478" y="80" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="end">Max χ (4,0)</text>

    <!-- Top horizontal arrow (increasing Ei, Ea, χ) -->
    <line x1="190" y1="32" x2="525" y2="32" stroke="#3fb950" stroke-width="2.6" marker-end="url(#arr-green)"></line>
    <text x="360" y="21" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">AUMENTANO: Eᵢ · Eₐ · Elettronegatività χ (raggio diminuisce)</text>

    <!-- Bottom horizontal arrow (increasing radius, metallic character) -->
    <line x1="530" y1="198" x2="195" y2="198" stroke="#58a6ff" stroke-width="2.6" marker-end="url(#arr-blue)"></line>
    <text x="360" y="216" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">AUMENTANO: Raggio atomico · Carattere metallico</text>

    <!-- Left vertical arrow (down = increasing radius, metallic) -->
    <line x1="158" y1="55" x2="158" y2="176" stroke="#58a6ff" stroke-width="2.6" marker-end="url(#arr-blue)"></line>
    <text x="142" y="102" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="end">Raggio ↑</text>
    <text x="142" y="120" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="end">Metallo ↑</text>
    <text x="142" y="138" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="end">(più gusci n)</text>

    <!-- Right vertical arrow (up = increasing Ei, Ea, χ) -->
    <line x1="562" y1="180" x2="562" y2="59" stroke="#e3b341" stroke-width="2.6" marker-end="url(#arr-amber)"></line>
    <text x="578" y="102" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="start">Eᵢ ↑ · χ ↑</text>
    <text x="578" y="120" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="start">Eₐ ↑</text>
    <text x="578" y="138" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="start">(meno schermo)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Bussola dei trend periodici: energia di ionizzazione, affinità elettronica ed elettronegatività puntano verso l'alto a destra (fluoro/elio); raggio atomico e carattere metallico puntano verso il basso a sinistra (cesio/francio).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che il raggio atomico aumenti con $Z$ lungo un periodo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il fluoro ($Z=9$) ha più protoni ed elettroni del litio ($Z=3$), quindi è più grande».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nello stesso periodo il guscio esterno ($n=2$) è il medesimo; la maggiore carica nucleare efficace attrae la nube elettronica molto più vicino al nucleo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il raggio aumenta solo quando si aggiunge un <em>nuovo livello energetico</em> (scendendo lungo un gruppo); da sinistra a destra lungo un periodo il raggio <strong>diminuisce</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Assegnare l'elettronegatività massima ai gas nobili</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Poiché l'elettronegatività cresce a destra e in alto, l'elemento più elettronegativo è l'elio ($\text{He}$)».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'elio ha la massima <em>energia di ionizzazione</em>, ma non forma legami chimici stabili! L'elettronegatività riguarda gli elettroni condivisi in un legame.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> l'elemento più elettronegativo in assoluto è il <strong>fluoro ($\text{F}$, $\chi = 4{,}0$)</strong>, seguito da ossigeno ($\text{O}$, $3{,}4$) e azoto/cloro ($\text{N, Cl}$, $3{,}0$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Classificare l'idrogeno come metallo alcalino</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «L'idrogeno sta nella prima colonna in alto, quindi è un metallo alcalino».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'idrogeno viene collocato sopra il gruppo 1 solo perché possiede $1$ elettrone di valenza ($1s^1$), ma a temperatura ambiente è un gas biatomico ($\text{H}_2$) con comportamento chimico da <strong>non metallo</strong> ($\chi = 2{,}2$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> i metalli alcalini iniziano con il <strong>litio ($\text{Li}$)</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il raggio dei cationi con quello degli anioni</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Lo ione $\text{Na}^+$ è più grande di $\text{Na}$ e lo ione $\text{Cl}^-$ è più piccolo di $\text{Cl}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è l'esatto opposto. Cedendo un elettrone, il sodio perde addirittura l'intero terzo guscio ($3s^1$) e si contrae fortemente; acquistandone uno, il cloro aumenta la repulsione tra elettroni e si espande.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda sempre: <strong>$r(\text{catione}) < r(\text{atomo neutro}) < r(\text{anione})$</strong>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Organizzazione moderna:</strong> ordinamento per $Z$ crescente in $7$ periodi ($n_{\max}$), $18$ gruppi (stessi $e^-$ di valenza) e $4$ blocchi ($s, p, d, f$).</li>
    <li><strong>Famiglie essenziali:</strong> gruppo 1 metalli alcalini ($+1$), gruppo 2 alcalino-terrosi ($+2$), gruppo 17 alogeni ($-1$), gruppo 18 gas nobili (inerti, ottetto completo).</li>
    <li><strong>Motore dei trend:</strong> lungo un periodo cresce $Z_{\text{eff}}$; scendendo lungo un gruppo aumentano $n$ e l'effetto schermo.</li>
    <li><strong>Andamenti:</strong> raggio atomico e carattere metallico aumentano verso <strong>sinistra e in basso</strong>; $E_i$, $E_a$ ed elettronegatività $\chi$ aumentano verso <strong>destra e in alto</strong> (massima $\chi$: $\text{F} = 4{,}0$; massima $E_i$: $\text{He}$).</li>
    <li><strong>Raggio ionico:</strong> catione più piccolo e anione più grande dell'atomo neutro; tra isoelettroniche vince (è più piccola) la specie con $Z$ più alto.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Ordina i seguenti elementi del $2^\circ$ periodo in ordine <strong>crescente</strong> di raggio atomico: $\text{Li}$ ($Z=3$), $\text{O}$ ($Z=8$), $\text{C}$ ($Z=6$), $\text{F}$ ($Z=9$), $\text{Be}$ ($Z=4$).</p>`,
      answer: String.raw`$\text{F} < \text{O} < \text{C} < \text{Be} < \text{Li}$.`,
      solution: String.raw`
<p>Tutti gli elementi appartengono al $2^\circ$ periodo (stesso livello esterno $n=2$). Procedendo da sinistra a destra lungo il periodo, aumenta la carica nucleare efficace $Z_{\text{eff}}$ e il raggio atomico <strong>diminuisce</strong>.</p>
<p>Quindi l'atomo più piccolo è quello con $Z$ più alto ($\text{F}$) e il più grande è quello con $Z$ più basso ($\text{Li}$): $\mathbf{\text{F} < \text{O} < \text{C} < \text{Be} < \text{Li}}$.</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Associa ciascuna delle seguenti descrizioni al gruppo IUPAC corretto: (a) formano molecole biatomiche e ioni mononegativi; (b) sono gas monoatomici praticamente inerti; (c) reagiscono violentemente con l'acqua formando soluzioni basiche e ioni $+1$; (d) formano ioni $+2$.</p>`,
      answer: String.raw`(a) Gruppo 17 (alogeni); (b) Gruppo 18 (gas nobili); (c) Gruppo 1 (metalli alcalini); (d) Gruppo 2 (metalli alcalino-terrosi).`,
      solution: String.raw`
<ul>
  <li><strong>(a) Gruppo 17 — Alogeni:</strong> $ns^2\,np^5$, completano l'ottetto acquistando $1\ e^-$ ($\text{X}^-$) o formando un legame covalente singolo ($\text{X}_2$).</li>
  <li><strong>(b) Gruppo 18 — Gas nobili:</strong> $ns^2\,np^6$ ($1s^2$ per $\text{He}$), guscio completo.</li>
  <li><strong>(c) Gruppo 1 — Metalli alcalini:</strong> $ns^1$, cedono facilmente $1\ e^-$ formando $\text{M}^+$.</li>
  <li><strong>(d) Gruppo 2 — Metalli alcalino-terrosi:</strong> $ns^2$, cedono $2\ e^-$ formando $\text{M}^{2+}$.</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Confronta le seguenti coppie di specie indicando quale possiede <strong>raggio maggiore</strong> e motivando brevemente: (a) $\text{K}$ vs $\text{Na}$; (b) $\text{Fe}^{2+}$ vs $\text{Fe}^{3+}$; (c) $\text{S}^{2-}$ vs $\text{Ar}$.</p>`,
      answer: String.raw`(a) $\text{K}$; (b) $\text{Fe}^{2+}$; (c) $\text{S}^{2-}$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $\text{K}$ vs $\text{Na}$:</strong> entrambi nel gruppo 1; il potassio è nel $4^\circ$ periodo ($n=4$), il sodio nel $3^\circ$ ($n=3$). Quindi <strong>$\text{K}$ ha raggio maggiore</strong>.</li>
  <li><strong>(b) $\text{Fe}^{2+}$ vs $\text{Fe}^{3+}$:</strong> stesso nucleo ($Z=26$); $\text{Fe}^{2+}$ possiede $24\ e^-$, mentre $\text{Fe}^{3+}$ solo $23\ e^-$. La maggiore repulsione elettronica (e minore attrazione netta per elettrone) rende <strong>$\text{Fe}^{2+}$ più grande</strong> di $\text{Fe}^{3+}$.</li>
  <li><strong>(c) $\text{S}^{2-}$ vs $\text{Ar}$:</strong> sono specie isoelettroniche ($18\ e^-$ ciascuna). Lo zolfo ha $Z=16$, l'argon ha $Z=18$. A parità di elettroni, il nucleo meno carico trattiene meno la nube: <strong>$\text{S}^{2-}$ è nettamente più grande</strong> di $\text{Ar}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un elemento del blocco $p$ appartiene al $2^\circ$ periodo e presenta le seguenti energie di ionizzazione successive (in $\text{kJ/mol}$): $E_{i1}=1086$, $E_{i2}=2353$, $E_{i3}=4620$, $E_{i4}=6223$, $E_{i5}=37\,831$. Identifica l'elemento e scrivi la sua configurazione elettronica.</p>`,
      answer: String.raw`Carbonio ($\text{C}, Z=6$), configurazione $1s^2\,2s^2\,2p^2$.`,
      solution: String.raw`
<ol>
  <li>L'enorme salto energetico si verifica tra $E_{i4}$ ($6223$) ed $E_{i5}$ ($37\,831$, più di $6$ volte superiore!): rimuovere il $5^\circ$ elettrone significa intaccare il guscio interno $1s^2$.</li>
  <li>Dunque l'atomo ha esattamente <strong>$4$ elettroni di valenza</strong>.</li>
  <li>L'unico elemento del $2^\circ$ periodo con $4$ elettroni di valenza (gruppo 14) è il <strong>carbonio ($\text{C}, Z=6$)</strong>: $1s^2\,2s^2\,2p^2$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti sequenze dispone correttamente gli elementi $\text{F}$, $\text{O}$, $\text{S}$, $\text{Na}$ in ordine <strong>crescente di elettronegatività</strong> (dal meno elettronegativo al più elettronegativo)?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{Na} < \text{S} < \text{O} < \text{F}$` },
        { label: "B", text: String.raw`$\text{F} < \text{O} < \text{S} < \text{Na}$` },
        { label: "C", text: String.raw`$\text{Na} < \text{O} < \text{S} < \text{F}$` },
        { label: "D", text: String.raw`$\text{S} < \text{Na} < \text{O} < \text{F}$` },
        { label: "E", text: String.raw`$\text{Na} < \text{S} < \text{F} < \text{O}$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>L'elettronegatività aumenta da sinistra a destra lungo un periodo e dal basso verso l'alto lungo un gruppo:</p>
<ul>
  <li>$\text{Na}$ (gr. 1, $3^\circ$ per.): metallo alcalino, $\chi \approx 0{,}9$ (il più basso).</li>
  <li>$\text{S}$ (gr. 16, $3^\circ$ per.): molto più a destra di $\text{Na}$, ma sotto $\text{O}$, $\chi \approx 2{,}6$.</li>
  <li>$\text{O}$ (gr. 16, $2^\circ$ per.): sopra $\text{S}$, quindi più elettronegativo, $\chi \approx 3{,}4$.</li>
  <li>$\text{F}$ (gr. 17, $2^\circ$ per.): elemento più elettronegativo della tavola, $\chi \approx 4{,}0$.</li>
</ul>
<p>La sequenza crescente corretta è <strong>$\text{Na} < \text{S} < \text{O} < \text{F}$</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> ordine decrescente invece che crescente.</li>
    <li><strong>C:</strong> inverte $\text{O}$ e $\text{S}$ (dimentica che $\chi$ diminuisce scendendo nel gruppo 16).</li>
    <li><strong>D:</strong> pone un non metallo ($\text{S}$) come meno elettronegativo di un metallo alcalino ($\text{Na}$).</li>
    <li><strong>E:</strong> assegna all'ossigeno un'elettronegatività maggiore del fluoro.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti affermazioni sulla <strong>prima energia di ionizzazione</strong> ($E_{i1}$) è <strong>CORRETTA</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Scendendo lungo un gruppo aumenta perché il nucleo contiene più protoni` },
        { label: "B", text: String.raw`È sempre negativa perché l'atomo libera energia cedendo un elettrone` },
        { label: "C", text: String.raw`È massima nei metalli alcalini e minima nei gas nobili` },
        { label: "D", text: String.raw`Tende ad aumentare lungo un periodo da sinistra a destra a causa dell'aumento della carica nucleare efficace` },
        { label: "E", text: String.raw`Per uno stesso atomo, la seconda energia di ionizzazione è sempre inferiore alla prima` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Muovendosi da sinistra a destra lungo un periodo, il guscio esterno rimane lo stesso mentre il numero di protoni nel nucleo cresce; ciò aumenta la carica nucleare efficace $Z_{\text{eff}}$ e rende sempre più difficile strappare un elettrone, quindi $E_{i1}$ tende ad aumentare.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> scendendo nel gruppo prevalgono l'aumento del raggio (nuovi gusci) e l'effetto schermo, quindi $E_{i1}$ <em>diminuisce</em>.</li>
    <li><strong>B:</strong> strappare un elettrone contro l'attrazione nucleare richiede sempre energia ($E_{i1} > 0$, endotermica).</li>
    <li><strong>C:</strong> esatto opposto: è minima negli alcalini e massima nei gas nobili.</li>
    <li><strong>E:</strong> vale sempre $E_{i2} > E_{i1}$, perché il secondo elettrone viene rimosso da uno ione già carico positivamente.</li>
  </ul>
</div>
`
    }
  ]
};
