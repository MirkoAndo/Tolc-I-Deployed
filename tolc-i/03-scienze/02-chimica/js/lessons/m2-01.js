window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-01"] = {
  id: "m2-01",
  sections: {
    intro: String.raw`
<p>Con il <strong>Modulo 2 — Legami chimici, composti, acqua e atmosfera</strong> passiamo dal singolo atomo isolato alle aggregazioni di atomi che formano le sostanze reali. Questa lezione è dedicata al <strong>legame ionico</strong> e ai <strong>composti ionici</strong> (oltre a un cenno comparativo essenziale al legame metallico).</p>
<p>Nel TOLC-I è frequente incontrare domande che chiedono di riconoscere la natura ionica di un composto dalla differenza di elettronegatività o dalla presenza metallo + non metallo, di scrivere la formula elettroneutra di un sale a partire dalle cariche degli ioni, e soprattutto di spiegare le proprietà macroscopiche dei sali (alti punti di fusione, fragilità, conducibilità elettrica allo stato fuso o in soluzione acquosa ma non allo stato solido).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Spiegare la formazione del <strong>legame ionico</strong> come trasferimento di elettroni guidato dalla differenza di elettronegatività ($\Delta\chi$) e dalla stabilizzazione elettrostatica nel <strong>reticolo cristallino</strong>.</li>
  <li>Comprendere la differenza tra <strong>formula empirica (unità formula)</strong> di un solido ionico e molecola discreta.</li>
  <li>Scrivere correttamente le formule di composti ionici binari e con <strong>ioni poliatomici</strong> applicando il principio di <strong>elettroneutralità</strong> (regola dell'incrocio con semplificazione).</li>
  <li>Collegare la struttura reticolare e il ruolo dell'<strong>energia reticolare</strong> (legge di Coulomb) alle proprietà fisiche dei sali, confrontandoli con i <strong>metalli</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalla lezione <a href="#lesson/m1-03">1.3 — Configurazione elettronica</a> occorrono gli elettroni di valenza, la regola dell'ottetto e i simboli di Lewis; dalla lezione <a href="#lesson/m1-04">1.4 — Tavola periodica</a> occorrono la distinzione metalli/non metalli, l'energia di ionizzazione e l'elettronegatività $\chi$.</p>
`,
    theory: String.raw`
<h3>1. Perché si forma un legame chimico e quando è ionico</h3>
<p>Gli atomi isolati (esclusi i gas nobili) non sono nella configurazione di energia minima. Un <strong>legame chimico</strong> si forma ogni volta che l'aggregazione di due o più atomi porta a un sistema con <strong>energia potenziale complessivamente inferiore</strong> rispetto agli atomi separati (liberando l'<em>energia di legame</em>).</p>
<p>Per classificare il tipo di legame tra due atomi $A$ e $B$, il primo criterio operativo è la <strong>differenza di elettronegatività</strong> $\Delta\chi = |\chi_A - \chi_B|$:</p>
<ul>
  <li>Quando un <strong>metallo</strong> (bassa $\chi$, bassa energia di ionizzazione) incontra un <strong>non metallo</strong> (alta $\chi$, elevata affinità elettronica), tipicamente si ha <strong>$\Delta\chi > 1{,}9$</strong> (soglia convenzionale; in alcuni testi $1{,}7$). Il non metallo strappa di fatto uno o più elettroni di valenza al metallo.</li>
  <li>Il metallo diventa un <strong>catione</strong> ($\text{M}^{m+}$) e il non metallo diventa un <strong>anione</strong> ($\text{X}^{n-}$), raggiungendo entrambi la configurazione esterna stabile del gas nobile più vicino.</li>
  <li>Il <strong>legame ionico</strong> non è il trasferimento elettronico in sé, bensì la potente <strong>attrazione elettrostatica coulombiana</strong> che si instaura tra ioni di carica opposta. Tale forza è <em>adirezionale</em>: ogni ione attrae ugualmente in tutte le direzioni gli ioni di segno contrario che lo circondano.</li>
</ul>
<p><em>Eccezioni importanti da non dimenticare:</em> anche composti formati da <strong>catione ammonio</strong> ($\text{NH}_4^+$) e un anione (come $\text{NH}_4\text{Cl}$) sono composti ionici pur contenendo solo non metalli! Inoltre, alcuni composti di metalli con elettronegatività relativamente alta (es. $\text{BeCl}_2$ o $\text{AlCl}_3$) presentano un forte carattere covalente.</p>

<h3>2. Non esistono «molecole» di $\text{NaCl}$: il reticolo cristallino ionico</h3>
<p>Poiché l'attrazione elettrostatica è adirezionale, uno ione $\text{Na}^+$ non si lega a un solo ione $\text{Cl}^-$, ma si circonda simmetricamente di più anioni $\text{Cl}^-$ (sei nel caso di $\text{NaCl}$), ciascuno dei quali a sua volta si circonda di sei cationi $\text{Na}^+$. Il risultato è una struttura tridimensionale regolare, elettricamente neutra e virtualmente infinita: il <strong>reticolo cristallino ionico</strong>.</p>
<p>Per questo motivo, parlare di «una molecola di cloruro di sodio» è concettualmente scorretto: la formula $\text{NaCl}$ (o $\text{MgCl}_2$, $\text{Al}_2\text{O}_3$) è una <strong>formula minima (o unità formula)</strong> che indica esclusivamente il <em>rapporto intero più piccolo</em> tra cationi e anioni presenti nel cristallo.</p>

<h3>3. Scrittura delle formule ioniche e ioni poliatomici</h3>
<p>Qualunque composto ionico nel suo complesso deve essere <strong>elettricamente neutro</strong>: la somma delle cariche positive dei cationi deve uguagliare in valore assoluto la somma delle cariche negative degli anioni. Per scrivere la formula a partire dagli ioni $\text{M}^{m+}$ e $\text{X}^{n-}$ si applica la regola dell'incrocio: gli esponenti numerici (senza segno) diventano i pedici incrociati ($\text{M}_n\text{X}_m$), avendo cura di <strong>semplificare sempre al rapporto intero minimo</strong> (es. $\text{Mg}^{2+} + \text{O}^{2-} \to \text{Mg}_2\text{O}_2 \to \mathbf{\text{MgO}}$).</p>
<p>Quando lo ione è <strong>poliatomico</strong> (cioè formato da più atomi legati covalentemente ma dotato di una carica netta complessiva), se serve prenderlo più di una volta occorre racchiuderlo tra <strong>parentesi tonde</strong>: ad esempio $\text{Ca(OH)}_2$ o $\text{Al}_2(\text{SO}_4)_3$. I principali ioni poliatomici da memorizzare per il TOLC-I sono:</p>
<ul>
  <li>Ammonio: $\text{NH}_4^+$ · Idrossido: $\text{OH}^-$ · Cianuro: $\text{CN}^-$</li>
  <li>Nitrato: $\text{NO}_3^-$ · Nitrito: $\text{NO}_2^-$ · Carbonato: $\text{CO}_3^{2-}$ · Bicarbonato: $\text{HCO}_3^-$</li>
  <li>Solfato: $\text{SO}_4^{2-}$ · Solfito: $\text{SO}_3^{2-}$ · Fosfato: $\text{PO}_4^{3-}$ · Permanganato: $\text{MnO}_4^-$</li>
</ul>

<h3>4. Proprietà fisiche dei composti ionici</h3>
<p>Tutte le proprietà macroscopiche dei sali discendono dalla forza del reticolo cristallino:</p>
<ul>
  <li><strong>Stato fisico e temperature di fusione/ebollizione molto elevate:</strong> tutti i composti ionici sono <em>solidi</em> a temperatura ambiente. Per fonderli occorre vincere fortissime attrazioni elettrostatiche (es. $T_f(\text{NaCl}) = 801\,^\circ\text{C}$, $T_f(\text{MgO}) = 2852\,^\circ\text{C}$).</li>
  <li><strong>Durezza ma fragilità:</strong> i cristalli ionici sono duri, ma se sottoposti a un urto o a uno scorrimento lungo un piano cristallino, ioni dello <em>stesso segno</em> finiscono affacciati tra loro: l'improvvisa repulsione elettrostatica spacca nettamente il cristallo (<em>sfaldatura</em>).</li>
  <li><strong>Conducibilità elettrica:</strong> allo <strong>stato solido NON conducono</strong> corrente elettrica perché gli ioni sono bloccati in posizioni fisse nel reticolo. Conducono invece ottimamente <strong>allo stato fuso</strong> o <strong>in soluzione acquosa</strong>, poiché gli ioni diventano liberi di migrare verso gli elettrodi.</li>
  <li><strong>Solubilità:</strong> tendono a essere solubili in solventi fortemente polari come l'acqua (le molecole polari di $\text{H}_2\text{O}$ solvatano gli ioni), mentre sono insolubili in solventi apolari (es. olio, esano, benzina).</li>
</ul>

<h3>5. Cenni comparativi al legame metallico</h3>
<p>Quando atomi metallici (bassa $\chi$, bassa $E_i$) si legano tra loro, mettono in comune i propri elettroni di valenza creando un <strong>«mare di elettroni» delocalizzati</strong> che avvolge un reticolo ordinato di cationi metallici fissi. Poiché gli elettroni mobili non appartengono a nessun atomo specifico, i metalli presentano caratteristiche inconfondibili: <strong>conducono elettricità e calore già allo stato solido</strong>, hanno lucentezza metallica e sono <strong>malleabili e duttili</strong> (uno scorrimento di piani ionici non provoca sfaldatura perché il mare di elettroni continua a fare da «collante» elettrostatico).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Legame ionico</div>
  <p>Legame chimico di natura puramente elettrostatica che si instaura tra <strong>cationi</strong> e <strong>anioni</strong> (formati per trasferimento di uno o più elettroni da un atomo a bassa elettronegatività a uno ad alta elettronegatività). È un legame <em>adirezionale</em> e molto intenso.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Reticolo cristallino e numero di coordinazione</div>
  <p>Il <strong>reticolo cristallino ionico</strong> è la disposizione geometrica tridimensionale, periodica e infinita di cationi e anioni che massimizza le attrazioni di segno opposto e minimizza le repulsioni dello stesso segno. Il <strong>numero di coordinazione</strong> è il numero di ioni di segno opposto che circondano direttamente un dato ione (es. $6$ per $\text{Na}^+$ e $\text{Cl}^-$ in $\text{NaCl}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Unità formula</div>
  <p>La combinazione elettroneutra di cationi e anioni espressa con i <strong>coefficienti interi minimi</strong> (es. $\text{NaCl}$, $\text{CaF}_2$, $\text{Al}_2\text{O}_3$). Rappresenta la stechiometria del cristallo ionico, non una singola molecola isolata.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Energia reticolare ($U_{\text{ret}}$)</div>
  <p>Energia liberata quando una mole di solido ionico cristallino si forma a partire dagli ioni gassosi infinitamente distanti (oppure energia richiesta per separare completamente il cristallo negli ioni gassosi). Maggiore è $|U_{\text{ret}}|$, più alto è il punto di fusione del sale.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Legge di Coulomb ed energia reticolare (criterio qualitativo TOLC-I)</div>
  <p>La forza di attrazione tra due ioni di cariche $q_+$ e $q_-$ separati da una distanza interionica $d = r_+ + r_-$ (somma dei raggi ionici) è proporzionale a:</p>
  $$|U_{\text{ret}}| \propto \frac{|q_+ \cdot q_-|}{r_+ + r_-}$$
  <ul>
    <li><strong>Effetto della carica (dominante!):</strong> raddoppiare le cariche (es. da $\text{Na}^+\text{Cl}^-$ a $\text{Mg}^{2+}\text{O}^{2-}$) quadruplica il numeratore $|q_+ q_-|$ e fa schizzare il punto di fusione (da $801\,^\circ\text{C}$ a $2852\,^\circ\text{C}$).</li>
    <li><strong>Effetto del raggio:</strong> a parità di cariche, ioni più <em>piccoli</em> si avvicinano di più ($r_+ + r_-$ minore) e generano un reticolo più forte (es. $T_f(\text{LiF}) > T_f(\text{NaCl}) > T_f(\text{KI})$).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Principio di elettroneutralità</div>
  <p>Per un composto formato da cationi $\text{A}^{m+}$ e anioni $\text{B}^{n-}$, la formula è $\text{A}_x\text{B}_y$ con $x, y \in \mathbb{N}^+$ minimi tali che:</p>
  $$x \cdot m = y \cdot n \qquad \Longleftrightarrow \qquad x \cdot (+m) + y \cdot (-n) = 0.$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Proprietà</th>
        <th>Composto ionico (es. $\text{NaCl}$)</th>
        <th>Solido metallico (es. $\text{Fe, Cu}$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Unità nel reticolo</td>
        <td>Cationi e anioni alternati</td>
        <td>Cationi fissi in un mare di $e^-$ mobili</td>
      </tr>
      <tr>
        <td>Conducibilità elettrica allo stato solido</td>
        <td><strong>No</strong> (isolante: ioni bloccati)</td>
        <td><strong>Sì</strong> (elettroni delocalizzati)</td>
      </tr>
      <tr>
        <td>Conducibilità allo stato fuso / in acqua</td>
        <td><strong>Sì</strong> (ioni liberi di muoversi)</td>
        <td><strong>Sì</strong> allo stato fuso (insolubile in acqua)</td>
      </tr>
      <tr>
        <td>Comportamento meccanico</td>
        <td>Duro ma <strong>fragile</strong> (si sfalda)</td>
        <td><strong>Malleabile e duttile</strong></td>
      </tr>
      <tr>
        <td>Punto di fusione</td>
        <td>Molto alto</td>
        <td>Da basso ($\text{Hg, Ga}$) ad altissimo ($\text{W}$)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché si forma $\text{NaCl}$ solido se strappare un elettrone al sodio costa più di quanto si guadagni dandolo al cloro?</div>
  <p>Questo è uno dei paradossi più illuminanti della chimica! Consideriamo i due passaggi in fase gassosa:</p>
  <ol>
    <li>Ionizzazione del sodio: $\text{Na}_{(g)} \to \text{Na}^+_{(g)} + e^-$ &nbsp; ($\Delta H = E_{i1} = \mathbf{+496\text{ kJ/mol}}$, costa energia).</li>
    <li>Affinità elettronica del cloro: $\text{Cl}_{(g)} + e^- \to \text{Cl}^-_{(g)}$ &nbsp; ($\Delta H = \mathbf{-349\text{ kJ/mol}}$, libera energia).</li>
  </ol>
  <p>Il bilancio di una singola coppia gassosa è <em>sfavorevole</em>: $+496 - 349 = \mathbf{+147\text{ kJ/mol}}$! Il trasferimento elettronico da solo <strong>non basta</strong> a giustificare la stabilità del sale. Ciò che rende il processo complessivamente fortemente esotermico è la formazione del <strong>reticolo cristallino tridimensionale</strong> ($\Delta H_{\text{ret}} = \mathbf{-787\text{ kJ/mol}}$): l'immensa energia elettrostatica liberata dall'impacchettamento di miliardi di cationi e anioni compensa ampiamente il costo iniziale ($+147 - 787 = -640\text{ kJ/mol}$).</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché i sali sono fragili mentre i metalli si possono deformare?</div>
  <p>Quando una forza meccanica fa scorrere di mezzo passo un piano cristallino rispetto al piano sottostante:</p>
  <ul>
    <li>In un <strong>cristallo ionico</strong>, ioni positivi si ritrovano improvvisamente davanti ad altri ioni positivi (e negativi davanti a negativi). La repulsione elettrostatica lungo l'intero piano è enorme e provoca la frattura netta del cristallo.</li>
    <li>In un <strong>metallo</strong>, gli ioni positivi scorrono, ma il «mare di elettroni» delocalizzati è fluido e si riadatta istantaneamente attorno alla nuova posizione, continuando a schermare la repulsione tra cationi. Perciò il metallo si piega senza spezzarsi (malleabilità e duttilità).</li>
  </ul>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Scrittura corretta di formule ioniche con semplificazione e parentesi</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Scrivi la formula elettroneutra dei composti ionici formati da: (a) $\text{K}^+$ e $\text{S}^{2-}$; (b) $\text{Ca}^{2+}$ e $\text{O}^{2-}$; (c) $\text{Al}^{3+}$ e $\text{SO}_4^{2-}$; (d) $\text{Mg}^{2+}$ e $\text{PO}_4^{3-}$.</p>
    <ol class="step-list">
      <li><strong>(a) $\text{K}^+$ e $\text{S}^{2-}$:</strong> incrociamo $1$ e $2 \implies$ <strong>$\text{K}_2\text{S}$</strong>. Verifica: $2(+1) + 1(-2) = 0$.</li>
      <li><strong>(b) $\text{Ca}^{2+}$ e $\text{O}^{2-}$:</strong> incrociando otterremmo $\text{Ca}_2\text{O}_2$, che va <em>semplificato</em> dividendo per $2 \implies$ <strong>$\text{CaO}$</strong>. Verifica: $(+2) + (-2) = 0$.</li>
      <li><strong>(c) $\text{Al}^{3+}$ e $\text{SO}_4^{2-}$:</strong> lo ione solfato è poliatomico e viene preso $3$ volte, quindi usiamo le parentesi: <strong>$\text{Al}_2(\text{SO}_4)_3$</strong>. Verifica: $2(+3) + 3(-2) = 0$.</li>
      <li><strong>(d) $\text{Mg}^{2+}$ e $\text{PO}_4^{3-}$:</strong> incrociamo $2$ e $3$ usando parentesi per il fosfato: <strong>$\text{Mg}_3(\text{PO}_4)_2$</strong>. Verifica: $3(+2) + 2(-3) = 0$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Confronto tra punti di fusione mediante energia reticolare</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Ordina i seguenti solidi ionici in ordine <strong>crescente</strong> di punto di fusione: $\text{KBr}$, $\text{NaF}$, $\text{MgO}$, $\text{NaCl}$.</p>
    <ol class="step-list">
      <li><strong>Valutiamo prima le cariche ioniche ($|q_+ \cdot q_-|$):</strong> in $\text{MgO}$ gli ioni sono $\text{Mg}^{2+}$ e $\text{O}^{2-}$ ($|q_+ q_-| = 4$). Negli altri tre sali le cariche sono $+1$ e $-1$ ($|q_+ q_-| = 1$). Dunque <strong>$\text{MgO}$ ha di gran lunga il punto di fusione più alto</strong> ($2852\,^\circ\text{C}$).</li>
      <li><strong>Confrontiamo i tre sali con cariche $\pm 1$ tramite i raggi ionici ($r_+ + r_-$):</strong>
        <ul>
          <li>$\text{Na}^+ < \text{K}^+$ (il potassio è nel $4^\circ$ periodo, il sodio nel $3^\circ$).</li>
          <li>$\text{F}^- < \text{Cl}^- < \text{Br}^-$ (gruppo 17 dall'alto verso il basso).</li>
        </ul>
      </li>
      <li>Quindi la distanza interionica cresce nell'ordine $\text{NaF} < \text{NaCl} < \text{KBr}$. A distanza minore corrisponde energia reticolare maggiore e punto di fusione più alto.</li>
      <li><strong>Ordine crescente di $T_f$:</strong> <strong>$\text{KBr} < \text{NaCl} < \text{NaF} < \text{MgO}$</strong> (valori reali: $734\,^\circ\text{C} < 801\,^\circ\text{C} < 993\,^\circ\text{C} < 2852\,^\circ\text{C}$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Classificare un legame usando $\Delta\chi$ e identificare il comportamento elettrico</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una sostanza incognita $S$ è un solido cristallino bianco a temperatura ambiente, fonde a $714\,^\circ\text{C}$, non conduce corrente allo stato solido, si scioglie facilmente in acqua formando una soluzione che conduce intensamente la corrente elettrica e non si scioglie in esano. Sapendo che è costituita da un elemento del gruppo 2 ($3^\circ$ periodo) e da un elemento del gruppo 17 ($3^\circ$ periodo), identifica $S$ e il numero di ioni liberati per ogni unità formula disciolta.</p>
    <ol class="step-list">
      <li>Le proprietà fisiche (solido altofondente, isolante da solido, conduttore in soluzione acquosa, solubile solo in solventi polari) identificano univocamente un <strong>composto ionico</strong>.</li>
      <li>Elemento del gruppo 2, $3^\circ$ periodo: <strong>magnesio ($\text{Mg}$)</strong> $\to$ catione $\text{Mg}^{2+}$.</li>
      <li>Elemento del gruppo 17, $3^\circ$ periodo: <strong>cloro ($\text{Cl}$)</strong> $\to$ anione $\text{Cl}^-$.</li>
      <li>Formula elettroneutra: <strong>$\text{MgCl}_2$</strong> (cloruro di magnesio).</li>
      <li>Dissociazione in acqua: $\text{MgCl}_2{}_{(s)} \longrightarrow \text{Mg}^{2+}_{(aq)} + 2\,\text{Cl}^-_{(aq)}$. Ogni unità formula libera complessivamente <strong>$3$ ioni</strong> ($1$ catione e $2$ anioni).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 230" width="720" height="230" role="img" aria-label="Rappresentazione del trasferimento elettronico da sodio a cloro e del reticolo cristallino ionico alternato">
    <defs>
      <marker id="arr-ion" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
        <path d="M0,1 L8,4.5 L0,8 Z" fill="#e3b341"></path>
      </marker>
    </defs>

    <!-- Left panel: electron transfer -->
    <rect x="18" y="18" width="380" height="194" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="208" y="42" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">1. Trasferimento di 1 e⁻ (Na → Cl)</text>

    <!-- Na neutral -->
    <circle cx="88" cy="112" r="32" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="88" y="117" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#e6edf3" text-anchor="middle">Na</text>
    <circle cx="120" cy="112" r="6" fill="#e3b341"></circle>
    <text x="120" y="115" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">e⁻</text>
    <text x="88" y="164" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">[Ne] 3s¹ · χ=0,9</text>

    <!-- Transfer arc -->
    <path d="M 126 104 Q 168 62 208 100" fill="none" stroke="#e3b341" stroke-width="2.2" marker-end="url(#arr-ion)"></path>
    <text x="168" y="72" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#e3b341" text-anchor="middle">Δχ = 2,1</text>

    <!-- Cl neutral -->
    <circle cx="238" cy="112" r="24" fill="rgba(63,185,80,0.16)" stroke="#3fb950" stroke-width="2"></circle>
    <text x="238" y="117" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#e6edf3" text-anchor="middle">Cl</text>
    <text x="238" y="164" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">[Ne] 3s²3p⁵ · χ=3,0</text>

    <!-- Result ions arrow -->
    <text x="285" y="117" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#9aa4b2" text-anchor="middle">→</text>

    <circle cx="322" cy="112" r="18" fill="rgba(88,166,255,0.28)" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="322" y="117" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">Na⁺</text>
    <circle cx="362" cy="112" r="25" fill="rgba(63,185,80,0.28)" stroke="#3fb950" stroke-width="2"></circle>
    <text x="362" y="117" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Cl⁻</text>

    <text x="208" y="194" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950" text-anchor="middle">Na⁺ si contrae · Cl⁻ si espande · Entrambi ottetto stabile</text>

    <!-- Right panel: crystal lattice slice -->
    <rect x="416" y="18" width="286" height="194" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="559" y="42" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">2. Reticolo cristallino (sezione 2D)</text>

    <!-- Connecting electrostatic lines -->
    <g stroke="#444c56" stroke-width="1.5">
      <line x1="479" y1="80" x2="639" y2="80"></line>
      <line x1="479" y1="125" x2="639" y2="125"></line>
      <line x1="479" y1="170" x2="639" y2="170"></line>
      <line x1="479" y1="80" x2="479" y2="170"></line>
      <line x1="532" y1="80" x2="532" y2="170"></line>
      <line x1="585" y1="80" x2="585" y2="170"></line>
      <line x1="639" y1="80" x2="639" y2="170"></line>
    </g>

    <!-- Alternating ions -->
    <g font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#0d1117" text-anchor="middle">
      <!-- Row 1 -->
      <circle cx="479" cy="80" r="14" fill="#3fb950"></circle><text x="479" y="84">Cl⁻</text>
      <circle cx="532" cy="80" r="10" fill="#58a6ff"></circle><text x="532" y="83" font-size="8.5">+</text>
      <circle cx="585" cy="80" r="14" fill="#3fb950"></circle><text x="585" y="84">Cl⁻</text>
      <circle cx="639" cy="80" r="10" fill="#58a6ff"></circle><text x="639" y="83" font-size="8.5">+</text>
      <!-- Row 2 -->
      <circle cx="479" cy="125" r="10" fill="#58a6ff"></circle><text x="479" y="128" font-size="8.5">+</text>
      <circle cx="532" cy="125" r="14" fill="#3fb950"></circle><text x="532" y="129">Cl⁻</text>
      <circle cx="585" cy="125" r="10" fill="#58a6ff"></circle><text x="585" y="128" font-size="8.5">+</text>
      <circle cx="639" cy="125" r="14" fill="#3fb950"></circle><text x="639" y="129">Cl⁻</text>
      <!-- Row 3 -->
      <circle cx="479" cy="170" r="14" fill="#3fb950"></circle><text x="479" y="174">Cl⁻</text>
      <circle cx="532" cy="170" r="10" fill="#58a6ff"></circle><text x="532" y="173" font-size="8.5">+</text>
      <circle cx="585" cy="170" r="14" fill="#3fb950"></circle><text x="585" y="174">Cl⁻</text>
      <circle cx="639" cy="170" r="10" fill="#58a6ff"></circle><text x="639" y="173" font-size="8.5">+</text>
    </g>

    <text x="559" y="199" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Ogni Na⁺ ha 6 Cl⁻ vicini (in 3D) e viceversa</text>
  </svg>
  <div class="visual-caption">Figura 1 — Formazione degli ioni $\text{Na}^+$ e $\text{Cl}^-$ (a sinistra) e sezione del reticolo cristallino tridimensionale elettricamente neutro (a destra). Non esistono molecole discrete di $\text{NaCl}$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 175" width="720" height="175" role="img" aria-label="Confronto meccanico tra fragilità del cristallo ionico e malleabilità del reticolo metallico sotto sforzo">
    <defs>
      <marker id="arr-push" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L8,4 L0,7 Z" fill="#e3b341"></path>
      </marker>
    </defs>

    <!-- Left: ionic fracture -->
    <rect x="20" y="16" width="328" height="142" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="184" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">Urto sul cristallo ionico → Sfaldatura</text>
    <!-- Push arrow -->
    <line x1="48" y1="68" x2="88" y2="68" stroke="#e3b341" stroke-width="2.2" marker-end="url(#arr-push)"></line>
    <!-- Top shifted row -->
    <circle cx="115" cy="68" r="12" fill="#58a6ff"></circle><text x="115" y="72" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <circle cx="160" cy="68" r="12" fill="#3fb950"></circle><text x="160" y="72" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">−</text>
    <circle cx="205" cy="68" r="12" fill="#58a6ff"></circle><text x="205" y="72" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <circle cx="250" cy="68" r="12" fill="#3fb950"></circle><text x="250" y="72" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">−</text>
    <!-- Repulsion indicators -->
    <text x="115" y="94" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#f78166" text-anchor="middle">↕</text>
    <text x="160" y="94" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#f78166" text-anchor="middle">↕</text>
    <text x="205" y="94" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#f78166" text-anchor="middle">↕</text>
    <text x="250" y="94" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#f78166" text-anchor="middle">↕</text>
    <!-- Bottom row (same sign facing!) -->
    <circle cx="115" cy="112" r="12" fill="#58a6ff"></circle><text x="115" y="116" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <circle cx="160" cy="112" r="12" fill="#3fb950"></circle><text x="160" y="116" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">−</text>
    <circle cx="205" cy="112" r="12" fill="#58a6ff"></circle><text x="205" y="116" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <circle cx="250" cy="112" r="12" fill="#3fb950"></circle><text x="250" y="116" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">−</text>
    <text x="184" y="143" font-family="system-ui, sans-serif" font-size="11" fill="#f78166" text-anchor="middle">Cariche uguali affacciate → repulsione e rottura</text>

    <!-- Right: metallic malleability -->
    <rect x="372" y="16" width="328" height="142" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="536" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">Urto sul metallo → Deformazione</text>
    <!-- Electron sea background -->
    <rect x="440" y="52" width="210" height="75" rx="10" fill="rgba(57,197,207,0.16)" stroke="#39c5cf" stroke-width="1" stroke-dasharray="4,3"></rect>
    <line x1="398" y1="68" x2="438" y2="68" stroke="#e3b341" stroke-width="2.2" marker-end="url(#arr-push)"></line>
    <!-- Top shifted cations -->
    <circle cx="485" cy="68" r="11" fill="#58a6ff"></circle><text x="485" y="72" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <circle cx="530" cy="68" r="11" fill="#58a6ff"></circle><text x="530" y="72" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <circle cx="575" cy="68" r="11" fill="#58a6ff"></circle><text x="575" y="72" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <circle cx="620" cy="68" r="11" fill="#58a6ff"></circle><text x="620" y="72" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <!-- Bottom cations -->
    <circle cx="465" cy="110" r="11" fill="#58a6ff"></circle><text x="465" y="114" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <circle cx="510" cy="110" r="11" fill="#58a6ff"></circle><text x="510" y="114" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <circle cx="555" cy="110" r="11" fill="#58a6ff"></circle><text x="555" y="114" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <circle cx="600" cy="110" r="11" fill="#58a6ff"></circle><text x="600" y="114" font-family="system-ui" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">+</text>
    <text x="536" y="143" font-family="system-ui, sans-serif" font-size="11" fill="#39c5cf" text-anchor="middle">Il «mare di e⁻» mobili mantiene coeso il reticolo</text>
  </svg>
  <div class="visual-caption">Figura 2 — Spiegazione microscopica della fragilità dei solidi ionici (sinistra) rispetto alla malleabilità e duttilità dei metalli (destra).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Affermare che i composti ionici conducono corrente elettrica allo stato solido</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il sale da cucina ($\text{NaCl}$) è fatto di ioni carichi, quindi conduce corrente anche se è un cristallo solido».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la conduzione elettrica richiede <em>cariche libere di muoversi</em>. Nel cristallo solido gli ioni sono saldamente ancorati ai nodi del reticolo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> i composti ionici conducono solo <strong>allo stato fuso</strong> o <strong>in soluzione acquosa</strong> (sono elettroliti). I metalli invece conducono già da solidi.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dimenticare le parentesi o la semplificazione nella formula di un sale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\text{CaOH}_2$ (idrossido di calcio) oppure $\text{Mg}_2\text{O}_2$ (ossido di magnesio).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\text{CaOH}_2$ indica $1$ atomo di ossigeno e $2$ di idrogeno invece di $2$ gruppi $\text{OH}^-$; $\text{Mg}_2\text{O}_2$ non esprime il rapporto intero minimo richiesto per l'unità formula di un cristallo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre le parentesi per gli ioni poliatomici presi più di una volta ($\mathbf{\text{Ca(OH)}_2}$) e semplifica i pedici quando hanno fattori comuni ($\mathbf{\text{MgO}}$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere i legami interni di uno ione poliatomico con un legame ionico</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Nel carbonato di calcio ($\text{CaCO}_3$) tutti i legami sono ionici».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> tra $\text{Ca}^{2+}$ e $\text{CO}_3^{2-}$ il legame è effettivamente ionico, ma all'interno dello ione carbonato ($\text{C}$ e $\text{O}$) gli atomi sono legati da forti <strong>legami covalenti</strong>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda che i sali contenenti ioni poliatomici (come $\text{NaNO}_3$, $\text{K}_2\text{SO}_4$, $\text{NH}_4\text{Cl}$) presentano <em>sia</em> legami ionici <em>sia</em> legami covalenti.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare l'effetto dominante della carica rispetto al raggio nell'energia reticolare</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{NaF}$ ha un punto di fusione più alto di $\text{CaO}$ perché $\text{Na}^+$ e $\text{F}^-$ sono ioni più piccoli».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nella legge di Coulomb la carica compare al numeratore come prodotto $|q_+ q_-|$: passando da $\pm 1$ a $\pm 2$ il numeratore si moltiplica per $4$, un effetto molto più potente della modesta variazione di raggio.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per confrontare due sali guarda <em>prima</em> il prodotto delle cariche $|q_+ q_-|$; solo a parità di cariche confronta la somma dei raggi $r_+ + r_-$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Legame ionico:</strong> attrazione elettrostatica adirezionale tra cationi e anioni, favorita da $\Delta\chi$ elevata (tipicamente metallo + non metallo, $\Delta\chi > 1{,}9$).</li>
    <li><strong>Reticolo e unità formula:</strong> non esistono molecole isolate nei sali; la formula indica il rapporto minimo elettroneutro ($\text{NaCl}$, $\text{MgO}$, $\text{Al}_2(\text{SO}_4)_3$).</li>
    <li><strong>Energia reticolare:</strong> $|U_{\text{ret}}| \propto \dfrac{|q_+ q_-|}{r_+ + r_-}$. Prima conta la carica, poi il raggio ionico.</li>
    <li><strong>Proprietà dei sali:</strong> solidi a $T$ ambiente, punti di fusione alti, duri ma fragili, <strong>non conducono da solidi</strong> ma conducono fusi o in soluzione acquosa.</li>
    <li><strong>Legame metallico:</strong> cationi immersi in un mare di elettroni mobili $\Rightarrow$ conduzione già allo stato solido, malleabilità, duttilità e lucentezza.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Scrivi la formula minima elettroneutra dei seguenti composti ionici: (a) cloruro di calcio ($\text{Ca}^{2+}, \text{Cl}^-$); (b) ossido di alluminio ($\text{Al}^{3+}, \text{O}^{2-}$); (c) nitrato di magnesio ($\text{Mg}^{2+}, \text{NO}_3^-$); (d) solfato di ammonio ($\text{NH}_4^+, \text{SO}_4^{2-}$).</p>`,
      answer: String.raw`(a) $\text{CaCl}_2$; (b) $\text{Al}_2\text{O}_3$; (c) $\text{Mg(NO}_3)_2$; (d) $(\text{NH}_4)_2\text{SO}_4$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $\text{CaCl}_2$:</strong> $(+2) + 2(-1) = 0$.</li>
  <li><strong>(b) $\text{Al}_2\text{O}_3$:</strong> $2(+3) + 3(-2) = 0$.</li>
  <li><strong>(c) $\text{Mg(NO}_3)_2$:</strong> lo ione nitrato è poliatomico e va preso $2$ volte $\implies$ parentesi obbligatorie: $(+2) + 2(-1) = 0$.</li>
  <li><strong>(d) $(\text{NH}_4)_2\text{SO}_4$:</strong> lo ione ammonio va preso $2$ volte per bilanciare la carica $-2$ del solfato: $2(+1) + (-2) = 0$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Indica quanti ioni totali (distinguendo cationi e anioni) sono contenuti in una unità formula di: (a) $\text{Na}_2\text{CO}_3$; (b) $\text{Fe}_2(\text{SO}_4)_3$; (c) $\text{K}_3\text{PO}_4$.</p>`,
      answer: String.raw`(a) $3$ ioni ($2\ \text{Na}^+ + 1\ \text{CO}_3^{2-}$); (b) $5$ ioni ($2\ \text{Fe}^{3+} + 3\ \text{SO}_4^{2-}$); (c) $4$ ioni ($3\ \text{K}^+ + 1\ \text{PO}_4^{3-}$).`,
      solution: String.raw`
<ul>
  <li><strong>(a) $\text{Na}_2\text{CO}_3$:</strong> si dissocia in $2\ \text{Na}^+ + \text{CO}_3^{2-} \implies$ <strong>$3$ ioni</strong> (attenzione: lo ione carbonato resta unito!).</li>
  <li><strong>(b) $\text{Fe}_2(\text{SO}_4)_3$:</strong> si dissocia in $2\ \text{Fe}^{3+} + 3\ \text{SO}_4^{2-} \implies$ <strong>$5$ ioni</strong>.</li>
  <li><strong>(c) $\text{K}_3\text{PO}_4$:</strong> si dissocia in $3\ \text{K}^+ + \text{PO}_4^{3-} \implies$ <strong>$4$ ioni</strong>.</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Disponi i seguenti composti ionici in ordine <strong>decrescente</strong> di energia reticolare (quindi dal punto di fusione più alto al più basso): $\text{CsI}$, $\text{LiF}$, $\text{CaO}$, $\text{NaCl}$.</p>`,
      answer: String.raw`$\text{CaO} > \text{LiF} > \text{NaCl} > \text{CsI}$.`,
      solution: String.raw`
<ol>
  <li><strong>Confronto delle cariche:</strong> in $\text{CaO}$ gli ioni sono $\text{Ca}^{2+}$ e $\text{O}^{2-}$ ($|q_+ q_-| = 4$), mentre in $\text{LiF}, \text{NaCl}, \text{CsI}$ sono $+1$ e $-1$ ($|q_+ q_-| = 1$). Pertanto <strong>$\text{CaO}$</strong> ha l'energia reticolare nettamente più alta.</li>
  <li><strong>Confronto dei raggi ionici (a parità di carica $\pm 1$):</strong> scendendo lungo i gruppi 1 e 17 i raggi aumentano: $r(\text{Li}^+) < r(\text{Na}^+) < r(\text{Cs}^+)$ e $r(\text{F}^-) < r(\text{Cl}^-) < r(\text{I}^-)$.</li>
  <li>Minore somma dei raggi $\Rightarrow$ maggiore energia reticolare: <strong>$\text{CaO} > \text{LiF} > \text{NaCl} > \text{CsI}$</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Tre provette anonime contengono tre solidi bianchi o grigi: (1) un metallo puro, (2) un composto ionico solubile in acqua, (3) uno zucchero (solido molecolare non elettrolita). Disponi solo di acqua distillata e di un semplice misuratore di conducibilità elettrica (lampadina con elettrodi). Spiega come identificare con certezza le tre provette.</p>`,
      answer: String.raw`Metallo: conduce da solido e non si scioglie. Ionico: isolante da solido, si scioglie e conduce in soluzione. Zucchero: isolante sia da solido sia in soluzione.`,
      solution: String.raw`
<ol>
  <li><strong>Test 1 — Conducibilità allo stato solido:</strong> l'unico solido che accende la lampadina è il <strong>metallo</strong> (elettroni delocalizzati mobili).</li>
  <li><strong>Test 2 — Sciogliere i due solidi restanti in acqua distillata e misurare la conducibilità:</strong> entrambi si sciolgono, ma solo la soluzione del <strong>composto ionico</strong> accende la lampadina (presenza di ioni liberi). La soluzione dello <strong>zucchero</strong> resta isolante perché libera molecole neutre.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra i seguenti composti presenta <strong>simultaneamente</strong> sia legami di tipo ionico sia legami di tipo covalente?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{NaCl}$` },
        { label: "B", text: String.raw`$\text{MgO}$` },
        { label: "C", text: String.raw`$\text{CO}_2$` },
        { label: "D", text: String.raw`$\text{KNO}_3$` },
        { label: "E", text: String.raw`$\text{H}_2\text{O}$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Il nitrato di potassio ($\text{KNO}_3$) è un sale formato dal catione $\text{K}^+$ e dall'anione poliatomico $\text{NO}_3^-$. Tra $\text{K}^+$ e $\text{NO}_3^-$ agisce un <strong>legame ionico</strong>, mentre all'interno dello ione nitrato tra l'atomo di azoto ($\text{N}$) e i tre atomi di ossigeno ($\text{O}$) vi sono <strong>legami covalenti</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\text{NaCl}$) e B ($\text{MgO}$):</strong> sono composti ionici binari formati da ioni monoatomici; contengono solo legami ionici.</li>
    <li><strong>C ($\text{CO}_2$) ed E ($\text{H}_2\text{O}$):</strong> sono composti puramente molecolari (solo legami covalenti).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Perché il cloruro di potassio ($\text{KCl}$) solido <strong>non</strong> conduce la corrente elettrica, mentre allo stato fuso diventa un ottimo conduttore?</p>`,
      options: [
        { label: "A", text: String.raw`Perché fondendo si formano atomi metallici di potassio con elettroni liberi` },
        { label: "B", text: String.raw`Perché allo stato solido $\text{KCl}$ è formato da molecole neutre che si spezzano solo ad alta temperatura` },
        { label: "C", text: String.raw`Perché allo stato solido gli ioni $\text{K}^+$ e $\text{Cl}^-$ sono vincolati in posizioni fisse nel reticolo, mentre allo stato fuso sono liberi di migrare` },
        { label: "D", text: String.raw`Perché la temperatura elevata annulla la carica elettrica dello ione cloruro` },
        { label: "E", text: String.raw`Perché allo stato solido gli elettroni di valenza del potassio non esistono` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>La corrente elettrica in un elettrolita è dovuta allo spostamento ordinato di ioni sotto l'azione di un campo elettrico. Nel cristallo solido gli ioni $\text{K}^+$ e $\text{Cl}^-$ sono presenti ma bloccati nel reticolo cristallino; la fusione fornisce energia sufficiente a vincere le forze reticolari rendendo gli ioni mobili.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> la fusione è un processo fisico; non riduce $\text{K}^+$ a potassio metallico (quello avviene solo per elettrolisi).</li>
    <li><strong>B:</strong> non esistono molecole neutre di $\text{KCl}$ nel solido ionico.</li>
    <li><strong>D:</strong> se le cariche si annullassero, non ci sarebbe più alcuna conduzione elettrica.</li>
    <li><strong>E:</strong> affermazione priva di senso chimico (il potassio ha ceduto il suo elettrone di valenza al cloro, ma gli elettroni esistono e sono localizzati sull'anione $\text{Cl}^-$).</li>
  </ul>
</div>
`
    }
  ]
};
