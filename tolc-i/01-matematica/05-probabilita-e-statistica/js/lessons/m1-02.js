window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-02"] = {
  id: "m1-02",
  sections: {
    intro: String.raw`
<p>Le <strong>permutazioni</strong> sono il cuore operativo del calcolo combinatorio nel TOLC-I: rispondono alla domanda «in quanti modi posso <strong>riordinare tutti</strong> gli elementi di un insieme assegnato?». Compaiono in innumerevoli varianti d'esame: anagrammi di parole (anche prive di significato), persone in fila o sedute attorno a un tavolo rotondo, libri su uno scaffale con vincoli di vicinanza e ordinamenti di cifre.</p>
<p>La differenza rispetto alle disposizioni è concettualmente semplice ma cruciale: qui <strong>utilizziamo sempre tutti gli $n$ oggetti</strong> ($k = n$), quindi cambia unicamente l'ordine in cui li disponiamo.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Calcolare e riconoscere le <strong>permutazioni semplici</strong> $P_n = n!$ come caso particolare delle disposizioni semplici ($k = n$).</li>
  <li>Contare correttamente gli anagrammi e le sequenze con oggetti identici tramite le <strong>permutazioni con ripetizione</strong> $P_n^{(k_1, \dots, k_r)}$.</li>
  <li>Risolvere problemi di disposizione attorno a una circonferenza con le <strong>permutazioni circolari</strong> $(n-1)!$.</li>
  <li>Applicare il <strong>metodo del blocco</strong> per vincoli di adiacenza, il <strong>metodo del complementare</strong> per elementi «mai vicini» e il <strong>metodo degli spazi liberi</strong> per separazioni tra più elementi.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede la lezione <a href="#lesson/m1-01">1.1 — Principi fondamentali del conteggio, fattoriale e disposizioni</a> (in particolare fattoriale $n!$, semplificazione di rapporti di fattoriali e principio del prodotto).</p>
`,
    theory: String.raw`
<h3>1. Permutazioni semplici ($P_n$)</h3>
<p>Quando dobbiamo mettere in fila <strong>tutti</strong> gli $n$ elementi distinti di un insieme (per esempio $5$ persone in $5$ sedie numerate), riempiamo $n$ posizioni senza ripetizioni: per il primo posto abbiamo $n$ scelte, per il secondo $n-1$, per il terzo $n-2$, e così via fino all'ultima persona rimasta ($1$ scelta). In simboli, le permutazioni semplici coincidono con le disposizioni semplici di classe $k = n$:</p>
$$P_n = D_{n,n} = n \cdot (n-1) \cdots 2 \cdot 1 = n!.$$
<p>La parola chiave che segnala una permutazione semplice è <em>«in quanti modi si possono ordinare / mettere in fila / anagrammare (con tutte lettere diverse)»</em>.</p>

<h3>2. Permutazioni con ripetizione (anagrammi)</h3>
<p>Cosa succede se tra gli $n$ oggetti alcuni sono <strong>tra loro indistinguibili</strong>? Pensiamo alla parola <code>MAMMA</code>: ha $n = 5$ lettere, ma contiene tre <code>M</code> uguali e due <code>A</code> uguali. Se etichettassimo temporaneamente le lettere come <code>M₁ A₁ M₂ M₃ A₂</code>, otterremmo $5! = 120$ ordinamenti. Tuttavia, scambiando tra loro le tre <code>M</code> in uno qualsiasi dei $3! = 6$ modi possibili, la parola scritta <em>non cambia</em>; allo stesso modo, scambiare le due <code>A</code> ($2! = 2$ modi) lascia invariata la parola.</p>
<p>Ogni anagramma reale viene quindi contato $3! \cdot 2! = 12$ volte. Per eliminare le duplicazioni dobbiamo <strong>dividere</strong> $n!$ per il prodotto dei fattoriali delle molteplicità di ciascun elemento ripetuto: $\dfrac{5!}{3!\cdot 2!} = \dfrac{120}{12} = 10$ anagrammi distinti.</p>

<h3>3. Permutazioni circolari</h3>
<p>Quando $n$ persone si siedono attorno a un <strong>tavolo rotondo privo di posti numerati</strong>, non esiste un «primo» posto assoluto: conta soltanto l'<em>ordine relativo</em> (chi siede alla destra e alla sinistra di ciascuno). Ruotando tutti i commensali di una sedia in senso orario si ottiene la stessa identica configurazione circolare.</p>
<p>Poiché una stessa disposizione circolare genera esattamente $n$ diverse disposizioni in fila (una per ciascuna delle $n$ rotazioni possibili), dividiamo $n!$ per $n$ ottenendo:</p>
$$P_n^{\text{circ}} = \frac{n!}{n} = (n-1)!.$$
<p>Un modo intuitivo e rapidissimo per ricordarlo: <strong>fissa una persona a caso</strong> in un posto per «rompere la simmetria rotazionale»; le restanti $n-1$ persone si possono sistemare in $(n-1)!$ modi.</p>

<h3>4. Problemi con vincoli: tre tecniche d'oro</h3>
<p>Nei quesiti TOLC-I compaiono spesso condizioni aggiuntive. Le tre strategie standard sono:</p>
<ul>
  <li><strong>Elementi che devono stare sempre vicini (metodo del blocco):</strong> si «incollano» gli elementi vincolati in un unico super-oggetto. Si permutano poi i blocchi totali e si moltiplica per le permutazioni <em>interne</em> a ciascun blocco (se gli elementi del blocco possono scambiarsi tra loro).</li>
  <li><strong>Due elementi che non devono mai stare vicini (complementare):</strong> si calcolano tutte le permutazioni possibili e si sottraggono quelle in cui i due elementi sono adiacenti (trovate con il metodo del blocco). Attenzione: questa scorciatoia funziona direttamente per <em>due</em> elementi; con tre o più elementi «nessuno vicino a un altro» conviene invece il metodo degli spazi liberi.</li>
  <li><strong>Tre o più elementi mai adiacenti (metodo degli spazi liberi):</strong> si sistemano prima gli elementi <em>senza</em> vincoli (es. $m$ elementi in fila creano $m + 1$ spazi, inclusi i due estremi), poi si collocano gli elementi vincolati dentro questi spazi (massimo uno per spazio) usando disposizioni semplici (o combinazioni se indistinguibili).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Permutazioni semplici</div>
  <p>Dato un insieme di $n$ elementi distinti ($n \ge 1$), si chiama <strong>permutazione semplice</strong> ogni ordinamento (allineamento) di <strong>tutti</strong> gli $n$ elementi. Due permutazioni differiscono esclusivamente per l'ordine in cui compaiono gli elementi. Il loro numero è $P_n$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Permutazioni con ripetizione</div>
  <p>Dati $n$ elementi di cui $k_1$ sono uguali tra loro del primo tipo, $k_2$ uguali tra loro del secondo tipo, $\dots$, $k_r$ uguali tra loro dell'$r$-esimo tipo (con $k_1 + k_2 + \dots + k_r = n$), si chiama <strong>permutazione con ripetizione</strong> ogni sequenza ordinata che utilizza tutti gli $n$ elementi. Due permutazioni sono distinte se differiscono per la posizione di almeno due elementi <em>di tipo diverso</em>. Il loro numero è indicato con $P_n^{(k_1, k_2, \dots, k_r)}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Permutazioni circolari</div>
  <p>Dato un insieme di $n$ elementi distinti ($n \ge 1$), si chiama <strong>permutazione circolare</strong> ogni disposizione degli $n$ elementi lungo una circonferenza in cui due configurazioni ottenibili l'una dall'altra mediante una <strong>rotazione</strong> sono considerate identiche (il verso orario/antiorario resta invece distinto, salvo diversa indicazione del testo).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Nota terminologica — Braccialetti e collane (riflessioni)</div>
  <p>Attorno a un <em>tavolo rotondo</em>, scambiare destra e sinistra cambia i vicini di ogni persona (quindi verso orario e antiorario restano distinti: $(n-1)!$). In un <em>braccialetto</em> o una <em>collana</em> che si possono capovolgere nello spazio ($n \ge 3$), anche le configurazioni simmetriche per riflessione coincidono: il numero diventa $\dfrac{(n-1)!}{2}$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Permutazioni semplici</div>
  $$P_n = n! \qquad (n \in \mathbb{N}, \; P_0 = 0! = 1)$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Permutazioni con ripetizione (coefficiente multinomiale)</div>
  $$P_n^{(k_1, k_2, \dots, k_r)} = \frac{n!}{k_1! \cdot k_2! \cdots k_r!}$$
  <p><strong>Condizioni di validità:</strong> $k_1, k_2, \dots, k_r \in \mathbb{N}$ e $k_1 + k_2 + \dots + k_r = n$. (Gli elementi che compaiono $1$ sola volta danno fattore $1! = 1$ al denominatore, quindi possono essere omessi nella scrittura compatta.)</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Permutazioni circolari</div>
  $$P_n^{\text{circ}} = (n-1)! \quad \text{(solo rotazioni, } n \ge 1\text{)}, \qquad P_n^{\text{collana}} = \frac{(n-1)!}{2} \quad \text{(rotazioni + ribaltamento, } n \ge 3\text{)}.$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Situazione</th>
        <th>Modello</th>
        <th>Formula</th>
        <th>Esempio rapido</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$n$ oggetti distinti in fila</td>
        <td>Permutazioni semplici</td>
        <td>$n!$</td>
        <td>$4$ libri diversi su uno scaffale: $4! = 24$</td>
      </tr>
      <tr>
        <td>$n$ oggetti con ripetizioni $k_1, \dots, k_r$</td>
        <td>Permutazioni con ripetizione</td>
        <td>$\dfrac{n!}{k_1! \cdots k_r!}$</td>
        <td>Anagrammi di <code>PAPA</code>: $\dfrac{4!}{2!\,2!} = 6$</td>
      </tr>
      <tr>
        <td>$n$ oggetti distinti in cerchio</td>
        <td>Permutazioni circolari</td>
        <td>$(n-1)!$</td>
        <td>$5$ amici a un tavolo rotondo: $4! = 24$</td>
      </tr>
      <tr>
        <td>$k \lt n$ oggetti distinti in fila</td>
        <td>Disposizioni semplici (non permutazioni!)</td>
        <td>$\dfrac{n!}{(n-k)!}$</td>
        <td>$3$ libri scelti tra $5$ in fila: $D_{5,3} = 60$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula delle permutazioni con ripetizione</div>
  <p>Supponiamo di avere $n$ oggetti divisi in $r$ gruppi di oggetti identici, con numerosità $k_1, k_2, \dots, k_r$ tali che $\sum_{i=1}^r k_i = n$. Indichiamo con $X = P_n^{(k_1, \dots, k_r)}$ il numero incognito di permutazioni distinte.</p>
  <ol>
    <li>Immaginiamo di rendere provvisoriamente <strong>distinguibili</strong> tutti gli oggetti applicando un indice diverso agli elementi uguali (es. $A_1, A_2, \dots, A_{k_1}$). Così otteniamo $n$ oggetti tutti distinti, che generano esattamente $n!$ permutazioni semplici.</li>
    <li>Costruiamo queste stesse $n!$ permutazioni in due passi: prima scegliamo una delle $X$ disposizioni «cieche» (senza indici); poi assegniamo gli indici all'interno del gruppo $1$ (in $k_1!$ modi), all'interno del gruppo $2$ (in $k_2!$ modi), $\dots$, fino al gruppo $r$ (in $k_r!$ modi).</li>
    <li>Per il principio del prodotto, i due modi di contare devono dare lo stesso risultato:
    $$X \cdot k_1! \cdot k_2! \cdots k_r! = n!.$$</li>
    <li>Dividendo entrambi i membri per il prodotto positivo $k_1! \cdot k_2! \cdots k_r!$ si ricava:
    $$P_n^{(k_1, \dots, k_r)} = \frac{n!}{k_1! \cdot k_2! \cdots k_r!}. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula delle permutazioni circolari</div>
  <p>Consideriamo $n \ge 1$ oggetti distinti disposti in cerchio in $n$ posizioni ugualmente spaziate. Tagliamo idealmente la circonferenza in uno qualsiasi degli $n$ intervalli tra due oggetti adiacenti e «srotoliamola» in una fila lineare.</p>
  <ol>
    <li>Poiché ci sono $n$ punti di taglio possibili e tutti gli oggetti sono distinti, ogni configurazione circolare produce esattamente $n$ diverse permutazioni lineari (corrispondenti alle $n$ rotazioni cicliche).</li>
    <li>Due configurazioni circolari diverse non possono mai generare la stessa permutazione lineare (perché richiudendo la fila si ritrova in modo univoco il cerchio di partenza).</li>
    <li>Pertanto $P_n^{\text{circ}} \cdot n = n!$, da cui:
    $$P_n^{\text{circ}} = \frac{n!}{n} = (n-1)!. \quad \square$$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Anagrammi di una parola con lettere ripetute</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quanti anagrammi distinti (anche privi di significato) si possono formare con le lettere della parola <code>MATEMATICA</code>?</p>
    <ol class="step-list">
      <li>Contiamo il numero totale di lettere: <code>M-A-T-E-M-A-T-I-C-A</code> $\Rightarrow n = 10$.</li>
      <li>Contiamo le molteplicità di ciascuna lettera distinta:
      <code>M</code> $= 2$, <code>A</code> $= 3$, <code>T</code> $= 2$, <code>E</code> $= 1$, <code>I</code> $= 1$, <code>C</code> $= 1$.
      Controllo della somma: $2 + 3 + 2 + 1 + 1 + 1 = 10$.</li>
      <li>Applichiamo la formula delle permutazioni con ripetizione:
      $$P_{10}^{(2,3,2)} = \frac{10!}{2! \cdot 3! \cdot 2!} = \frac{10 \cdot 9 \cdot 8 \cdot 7 \cdot 6 \cdot 5 \cdot 4 \cdot 3!}{2 \cdot 3! \cdot 2}.$$</li>
      <li>Semplifichiamo $3!$ e dividiamo $4$ per $2 \cdot 2 = 4$:
      $$10 \cdot 9 \cdot 8 \cdot 7 \cdot 6 \cdot 5 = 151\,200.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Metodo del blocco e complementare in fila</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> $6$ studenti — tra cui Marco e Giulia — si mettono in fila per una fotografia. In quanti modi possono disporsi se: (a) Marco e Giulia vogliono stare <strong>vicini</strong>? (b) Marco e Giulia <strong>non</strong> vogliono stare vicini?</p>
    <ol class="step-list">
      <li><strong>Parte (a) — Sempre vicini (metodo del blocco):</strong> incolliamo Marco e Giulia in un unico blocco $[MG]$. Ora dobbiamo ordinare $5$ oggetti: il blocco e gli altri $4$ studenti. Ciò può essere fatto in $P_5 = 5! = 120$ modi.</li>
      <li>All'interno del blocco, Marco e Giulia possono stare come $MG$ oppure come $GM$ ($P_2 = 2! = 2$ modi). Per il principio del prodotto:
      $$5! \cdot 2! = 120 \cdot 2 = 240 \text{ modi}.$$</li>
      <li><strong>Parte (b) — Mai vicini (complementare):</strong> le permutazioni totali senza vincoli sono $P_6 = 6! = 720$. Sottraiamo quelle in cui stanno vicini:
      $$720 - 240 = 480 \text{ modi}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Metodo degli spazi liberi e percorsi su griglia</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In quanti modi $4$ ragazzi e $3$ ragazze possono sedersi in fila su $7$ sedie in modo che <strong>nessuna coppia di ragazze sia adiacente</strong>? Inoltre, mostra perché i percorsi minimi su una griglia $4 \times 3$ (passi destra/su) sono una permutazione con ripetizione.</p>
    <ol class="step-list">
      <li><strong>Ragazzi e ragazze separati:</strong> prima disponiamo i $4$ ragazzi in fila, senza vincoli: ci sono $4! = 24$ modi.</li>
      <li>Questi $4$ ragazzi creano esattamente $4 + 1 = 5$ spazi liberi in cui possiamo inserire le ragazze: $\_\, R_1 \,\_\, R_2 \,\_\, R_3 \,\_\, R_4 \,\_$.</li>
      <li>Per garantire che nessuna coppia di ragazze sia adiacente, ogni spazio può ospitare <em>al massimo una</em> ragazza. Dobbiamo quindi scegliere $3$ spazi ordinati tra i $5$ per le $3$ ragazze distinte:
      $$D_{5,3} = 5 \cdot 4 \cdot 3 = 60 \text{ modi}.$$</li>
      <li>Per il principio del prodotto, il totale è $24 \cdot 60 = 1440$ disposizioni.</li>
      <li><strong>Collegamento ai percorsi su griglia:</strong> andare dal vertice $(0,0)$ al vertice $(4,3)$ usando solo passi unitari verso Destra ($D$) e verso l'Alto ($S$) richiede sempre esattamente $4$ passi $D$ e $3$ passi $S$ (totale $7$ passi), in qualunque ordine. Ogni percorso minimo è quindi una permutazione con ripetizione della parola <code>DDDDSSS</code>:
      $$P_7^{(4,3)} = \frac{7!}{4!\,3!} = \frac{7 \cdot 6 \cdot 5}{6} = 35 \text{ percorsi}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 205" width="720" height="205" role="img" aria-label="Metodo del blocco per elementi adiacenti in fila">
    <text x="360" y="28" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Metodo del blocco: 6 persone con M e G sempre vicini</text>

    <!-- Block container -->
    <rect x="75" y="54" width="186" height="68" rx="8" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="2.2" stroke-dasharray="6,3"></rect>
    <text x="168" y="47" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Blocco unico (2! = 2 ordini interni)</text>

    <rect x="90" y="69" width="70" height="38" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="125" y="93" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">M</text>

    <rect x="176" y="69" width="70" height="38" rx="5" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="211" y="93" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">G</text>

    <!-- Double arrow between M and G -->
    <line x1="162" y1="88" x2="174" y2="88" stroke="#e3b341" stroke-width="2"></line>

    <!-- Other 4 people -->
    <g font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">
      <rect x="290" y="69" width="72" height="38" rx="5" fill="#1c2128" stroke="#39c5cf" stroke-width="1.8"></rect>
      <text x="326" y="93">A</text>
      <rect x="382" y="69" width="72" height="38" rx="5" fill="#1c2128" stroke="#39c5cf" stroke-width="1.8"></rect>
      <text x="418" y="93">B</text>
      <rect x="474" y="69" width="72" height="38" rx="5" fill="#1c2128" stroke="#39c5cf" stroke-width="1.8"></rect>
      <text x="510" y="93">C</text>
      <rect x="566" y="69" width="72" height="38" rx="5" fill="#1c2128" stroke="#39c5cf" stroke-width="1.8"></rect>
      <text x="602" y="93">D</text>
    </g>

    <!-- Bracket indicating 5 macro-objects -->
    <path d="M 75 138 L 75 148 L 638 148 L 638 138" fill="none" stroke="#9aa4b2" stroke-width="1.8"></path>
    <text x="356" y="170" font-family="system-ui, sans-serif" font-size="12.5" fill="#9aa4b2" text-anchor="middle">5 macro-oggetti da ordinare: [MG], A, B, C, D  →  5! = 120 modi</text>
    <text x="356" y="191" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">Totale = 5! × 2! = 120 × 2 = 240 permutazioni</text>
  </svg>
  <div class="visual-caption">Figura 1 — Tecnica del blocco: prima si contano gli ordinamenti dei macro-oggetti ($5!$), poi si moltiplica per le permutazioni interne al blocco ($2!$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 225" width="720" height="225" role="img" aria-label="Permutazioni circolari attorno a un tavolo rotondo con un elemento fissato">
    <!-- Left circle: 5 equivalent rotations concept -->
    <circle cx="195" cy="112" r="64" fill="#1c2128" stroke="#58a6ff" stroke-width="2"></circle>
    <text x="195" y="108" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">Tavolo rotondo</text>
    <text x="195" y="125" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">n = 5</text>

    <!-- Fixed seat A at top -->
    <circle cx="195" cy="48" r="16" fill="#e3b341" stroke="#e3b341" stroke-width="2"></circle>
    <text x="195" y="53" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#0d1117" text-anchor="middle">A</text>
    <text x="195" y="24" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">Fissata (1 scelta)</text>

    <!-- Other 4 seats around circle -->
    <circle cx="256" cy="92" r="15" fill="#161b22" stroke="#39c5cf" stroke-width="2"></circle>
    <text x="256" y="97" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">B</text>
    <circle cx="233" cy="164" r="15" fill="#161b22" stroke="#39c5cf" stroke-width="2"></circle>
    <text x="233" y="169" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">C</text>
    <circle cx="157" cy="164" r="15" fill="#161b22" stroke="#39c5cf" stroke-width="2"></circle>
    <text x="157" y="169" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">D</text>
    <circle cx="134" cy="92" r="15" fill="#161b22" stroke="#39c5cf" stroke-width="2"></circle>
    <text x="134" y="97" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">E</text>

    <!-- Rotation arrow -->
    <path d="M 278 65 A 90 90 0 0 1 285 135" fill="none" stroke="#9aa4b2" stroke-width="1.6" stroke-dasharray="4,3"></path>
    <polygon points="285,138 280,129 291,130" fill="#9aa4b2"></polygon>
    <text x="315" y="102" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">5 rotazioni</text>
    <text x="315" y="116" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">equivalenti</text>

    <!-- Right explanatory panel -->
    <rect x="405" y="34" width="290" height="156" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="425" y="64" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff">Perché (n − 1)! e non n! ?</text>
    <text x="425" y="90" font-family="system-ui, sans-serif" font-size="12" fill="#c9d1d9">• In fila: A-B-C-D-E ≠ B-C-D-E-A</text>
    <text x="425" y="114" font-family="system-ui, sans-serif" font-size="12" fill="#c9d1d9">• In cerchio: sono la stessa seduta</text>
    <text x="425" y="138" font-family="system-ui, sans-serif" font-size="12" fill="#c9d1d9">• Fissando A restano 4 sedie libere:</text>
    <text x="425" y="168" font-family="ui-monospace, monospace" font-size="13.5" font-weight="700" fill="#3fb950">P₅ᶜⁱʳᶜ = 5!/5 = 4! = 24 modi</text>
  </svg>
  <div class="visual-caption">Figura 2 — Nelle permutazioni circolari fissare un elemento elimina le $n$ rotazioni identiche e lascia $(n-1)!$ ordinamenti dei restanti oggetti.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare le permutazioni interne del blocco</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$5$ persone in fila con Elena e Sara vicine: $4! = 24$ modi».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> trattando Elena e Sara come un blocco rigido si conta solo <em>Elena-Sara</em>, trascurando tutti gli ordinamenti in cui compare <em>Sara-Elena</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> moltiplica sempre il numero di ordinamenti dei macro-oggetti per le permutazioni interne del blocco: $4! \cdot 2! = 24 \cdot 2 = 48$ modi.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Usare il complemento «blocco» per 3 elementi «nessuno vicino»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$3$ amici non vogliono stare vicini tra $6$: calcolo $6! - 4! \cdot 3!$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> sottrarre $4! \cdot 3!$ elimina solo i casi in cui <em>tutti e tre</em> sono insieme, ma lascia dentro i casi in cui <em>due</em> di loro sono vicini e il terzo è separato!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> quando $3$ o più elementi devono essere tutti separati tra loro, disponi prima gli altri ($3!$) e poi colloca i $3$ negli spazi liberi ($D_{4,3}$): $3! \cdot D_{4,3} = 6 \cdot 24 = 144$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare di dividere per $k_i!$ negli anagrammi (o dividere per $k_i$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> anagrammi di <code>BANANA</code> $= 6! = 720$ oppure $\dfrac{6!}{3 \cdot 2} = 120$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le $3$ lettere <code>A</code> si possono scambiare in $3! = 6$ modi (non $3$), e le $2$ lettere <code>N</code> in $2! = 2$ modi.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dividi sempre per il <strong>fattoriale</strong> di ogni molteplicità: $\dfrac{6!}{3!\,2!} = \dfrac{720}{6 \cdot 2} = 60$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Applicare $(n-1)!$ anche a tavoli con posti numerati o a file</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$6$ ospiti attorno a un tavolo rotondo con segnaposto nominativi si dispongono in $5!$ modi».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se le sedie sono <em>numerate o distinte</em> (es. sedia del capotavola vicino alla finestra), ruotare gli ospiti cambia la configurazione!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa $(n-1)!$ solo quando le posizioni circolari sono <em>indistinguibili</em> (nessun punto di riferimento fisso). Con sedie distinte vale $n!$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Permutazioni semplici:</strong> tutti gli $n$ elementi distinti in fila $\Rightarrow P_n = n! = D_{n,n}$.</li>
    <li><strong>Permutazioni con ripetizione:</strong> $n$ elementi con molteplicità $k_1, \dots, k_r$ (somma $n$) $\Rightarrow P_n^{(k_1,\dots,k_r)} = \dfrac{n!}{k_1! \cdots k_r!}$. Si applicano ad anagrammi, cifre ripetute e percorsi minimi su griglie rettangolari.</li>
    <li><strong>Permutazioni circolari:</strong> $n$ elementi distinti su circonferenza senza posizioni numerate $\Rightarrow (n-1)!$ (o $\frac{(n-1)!}{2}$ se conta anche il ribaltamento come in una collana con $n \ge 3$).</li>
    <li><strong>Tre strategie per i vincoli:</strong> (1) <em>metodo del blocco</em> per elementi sempre vicini (ricordando le permutazioni interne!); (2) <em>complementare</em> per esattamente due elementi mai vicini; (3) <em>spazi liberi</em> per tre o più elementi mai adiacenti.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Quanti anagrammi distinti (anche privi di senso) si possono ottenere riordinando tutte le lettere della parola <code>PALLONE</code>?</p>`,
      answer: String.raw`$2520$ anagrammi distinti.`,
      solution: String.raw`
<ol>
  <li>La parola <code>PALLONE</code> è formata da $n = 7$ lettere.</li>
  <li>L'unica lettera ripetuta è la <code>L</code>, che compare $2$ volte (tutte le altre — <code>P, A, O, N, E</code> — compaiono una sola volta).</li>
  <li>Applichiamo la formula delle permutazioni con ripetizione:
  $$P_7^{(2)} = \frac{7!}{2!} = \frac{5040}{2} = 2520.$$</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>In quanti modi $6$ persone possono sedersi attorno a un tavolo rotondo (considerando equivalenti le sedute ottenute per rotazione)? E in quanti modi se due sedute simmetriche rispetto a un diametro (oraria e antioraria) fossero considerate identiche?</p>`,
      answer: String.raw`$120$ modi (solo rotazioni); $60$ modi (anche simmetria/ribaltamento).`,
      solution: String.raw`
<ol>
  <li>Considerando equivalenti solo le rotazioni, applichiamo la formula delle permutazioni circolari:
  $$P_6^{\text{circ}} = (6 - 1)! = 5! = 120.$$</li>
  <li>Se anche la versione specchiata (oraria vs antioraria) viene considerata equivalente, ogni configurazione compare in coppia con la sua riflessa, quindi dividiamo per $2$:
  $$\frac{(6-1)!}{2} = \frac{120}{2} = 60.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Quanti numeri di $6$ cifre si possono formare usando esattamente le cifre $0, 1, 1, 2, 2, 2$? (Ricorda che un numero di $6$ cifre non può iniziare con $0$.)</p>`,
      answer: String.raw`$50$ numeri.`,
      solution: String.raw`
<p>Usiamo il metodo del complementare sulle permutazioni con ripetizione:</p>
<ol>
  <li><strong>Tutte le sequenze di $6$ cifre (anche con $0$ iniziale):</strong> ci sono $n = 6$ cifre con $k_1 = 2$ (due $1$) e $k_2 = 3$ (tre $2$):
  $$P_6^{(2,3)} = \frac{6!}{2!\,3!} = \frac{720}{2 \cdot 6} = 60.$$</li>
  <li><strong>Sequenze non valide che iniziano con $0$:</strong> fissiamo lo $0$ nella prima casella; restano $5$ cifre ($1, 1, 2, 2, 2$) da permutare:
  $$P_5^{(2,3)} = \frac{5!}{2!\,3!} = \frac{120}{12} = 10.$$</li>
  <li><strong>Differenza:</strong> $60 - 10 = 50$ numeri validi.</li>
</ol>
<p><em>Verifica diretta:</em> il primo posto può essere $1$ oppure $2$. Se inizia con $1$, restano $0,1,2,2,2$ ($\frac{5!}{3!}=20$); se inizia con $2$, restano $0,1,1,2,2$ ($\frac{5!}{2!\,2!}=30$). Somma: $20 + 30 = 50$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Su uno scaffale devono essere disposti $3$ libri di matematica (tutti diversi), $2$ di fisica (tutti diversi) e $2$ di informatica (tutti diversi). In quanti modi si possono ordinare se i libri della stessa materia devono stare <strong>tutti insieme</strong>?</p>`,
      answer: String.raw`$144$ modi.`,
      solution: String.raw`
<p>Applichiamo il metodo del blocco a due livelli:</p>
<ol>
  <li>Creiamo $3$ macro-blocchi: $[M]$, $[F]$ e $[I]$. I $3$ blocchi possono essere ordinati sullo scaffale in $P_3 = 3! = 6$ modi.</li>
  <li>Dentro il blocco di matematica, i $3$ libri diversi si permutano in $3! = 6$ modi.</li>
  <li>Dentro il blocco di fisica, i $2$ libri diversi si permutano in $2! = 2$ modi.</li>
  <li>Dentro il blocco di informatica, i $2$ libri diversi si permutano in $2! = 2$ modi.</li>
  <li>Per il principio del prodotto: $3! \cdot (3! \cdot 2! \cdot 2!) = 6 \cdot (6 \cdot 2 \cdot 2) = 6 \cdot 24 = 144$ modi.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In quanti modi $5$ studenti ($A, B, C, D, E$) possono sedersi attorno a un tavolo rotondo (senza posti numerati) in modo che $A$ e $B$ <strong>non</strong> siedano mai vicini?</p>`,
      options: [
        { label: "A", text: "$12$" },
        { label: "B", text: "$16$" },
        { label: "C", text: "$18$" },
        { label: "D", text: "$24$" },
        { label: "E", text: "$72$" }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Applichiamo la tecnica del complementare per permutazioni circolari:</p>
<ol>
  <li><strong>Totale sedute circolari di $5$ persone:</strong> $P_5^{\text{circ}} = (5-1)! = 4! = 24$.</li>
  <li><strong>Sedute circolari in cui $A$ e $B$ sono vicini:</strong> li uniamo in un blocco $[AB]$. Abbiamo ora $4$ macro-oggetti attorno al tavolo ($[AB], C, D, E$), che si dispongono circolarmente in $(4-1)! = 3! = 6$ modi. Moltiplicando per i $2! = 2$ ordini interni ($AB$ oppure $BA$) si ottengono $6 \cdot 2 = 12$ sedute con $A$ e $B$ vicini.</li>
  <li><strong>Differenza:</strong> $24 - 12 = 12$ sedute in cui $A$ e $B$ non sono vicini.</li>
</ol>
<p><em>Verifica rapida:</em> fissa $A$ al tavolo. Per $B$ restano $4$ sedie, ma le $2$ adiacenti ad $A$ sono vietate: restano $2$ scelte per $B$. Poi $C, D, E$ si siedono nelle $3$ sedie rimaste in $3! = 6$ modi. Totale: $2 \cdot 6 = 12$!</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($18$):</strong> dimentica i $2!$ ordini interni del blocco $[AB]$ e calcola $24 - 6 = 18$.</li>
    <li><strong>D ($24$):</strong> calcola il totale delle permutazioni circolari $(5-1)!$ senza togliere il vincolo.</li>
    <li><strong>E ($72$):</strong> tratta il tavolo come una fila lineare: $5! - 4!\cdot 2! = 120 - 48 = 72$.</li>
    <li><strong>B ($16$):</strong> errore tipico di chi fissa $A$ e sbaglia il conteggio delle sedie disponibili per $B$ o dei fattoriali.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quanti sono gli anagrammi distinti della parola <code>SOLARE</code> che hanno le <strong>vocali tutte insieme</strong>?</p>`,
      options: [
        { label: "A", text: "$24$" },
        { label: "B", text: "$72$" },
        { label: "C", text: "$120$" },
        { label: "D", text: "$144$" },
        { label: "E", text: "$720$" }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Analizziamo le lettere di <code>SOLARE</code>: sono $6$ lettere tutte distinte ($3$ vocali: <code>O, A, E</code>; $3$ consonanti: <code>S, L, R</code>).</p>
<ol>
  <li>Raggruppiamo le $3$ vocali in un unico blocco $[OAE]$.</li>
  <li>Dobbiamo permutare $4$ macro-oggetti: il blocco delle vocali e le $3$ consonanti $\Rightarrow 4! = 24$ modi.</li>
  <li>All'interno del blocco, le $3$ vocali distinte possono permutarsi in $3! = 6$ modi.</li>
  <li>Per il principio del prodotto: $4! \cdot 3! = 24 \cdot 6 = 144$.</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($24$):</strong> dimentica di permutare le vocali dentro il blocco (calcola solo $4!$).</li>
    <li><strong>B ($72$):</strong> confonde $3!$ con $3$, calcolando $24 \cdot 3 = 72$.</li>
    <li><strong>C ($120$):</strong> calcola erroneamente $5!$ invece di $4!\cdot 3!$.</li>
    <li><strong>E ($720$):</strong> calcola tutti gli anagrammi $6!$ senza il vincolo sulle vocali.</li>
  </ul>
</div>
`
    }
  ]
};
