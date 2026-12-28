window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-02"] = {
  id: "m2-02",
  sections: {
    intro: String.raw`
<p>Una tabella numerica contiene tutte le informazioni esatte di un'indagine, ma il cervello umano coglie rapporti, trend, massimi e anomalie molto più velocemente quando quei numeri diventano <strong>grafici</strong>. Nel TOLC-I i quesiti di <strong>lettura e interpretazione di diagrammi di frequenza</strong> sono estremamente frequenti e premiano chi sa estrarre numeri esatti da barre, settori circolari, spezzate cartesiane e curve cumulate senza cadere in illusioni ottiche dovute a scale troncate o assi etichettati in percentuale.</p>
<p>In questa lezione impariamo a scegliere, costruire e soprattutto <strong>leggere in senso inverso</strong> tutti i principali diagrammi di frequenza (riservando alla prossima lezione gli <em>istogrammi</em> per caratteri raggruppati in classi).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere la funzione didattica di <strong>ortogrammi</strong> (diagrammi a barre e a bastoncini), <strong>areogrammi</strong> (diagrammi a torta), <strong>poligoni di frequenza</strong> e <strong>ogive</strong> (curve cumulate).</li>
  <li>Convertire esattamente tra frequenze assolute/relative/percentuali e <strong>angoli al centro</strong> ($\alpha_i = 360^\circ f_i$) di un diagramma a torta.</li>
  <li>Eseguire la <strong>lettura inversa</strong> di un grafico per rispondere a domande su totali, differenze, medie implicite e variazioni percentuali.</li>
  <li>Individuare le principali <strong>trappole visive</strong>: asse verticale troncato (che non parte da $0$), doppio asse con scale diverse, percentuali riferite a totali differenti e confronto improprio di due torte.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede la lezione <a href="#lesson/m2-01">2.1 — Frequenze assolute, relative, percentuali e cumulate</a>.</p>
`,
    theory: String.raw`
<h3>1. Diagramma a barre (ortogramma) e a bastoncini</h3>
<p>Il <strong>diagramma a barre</strong> (o ortogramma) è la rappresentazione naturale per <strong>caratteri qualitativi</strong> (nominali o ordinali). Sull'asse orizzontale (o verticale, se le barre sono orizzontali) si riportano le categorie <em>staccate tra loro</em> con spazi uguali — per segnalare che non c'è continuità numerica — e tutte le barre hanno la <strong>stessa larghezza</strong>. L'<strong>altezza</strong> (o lunghezza) di ciascuna barra è proporzionale alla frequenza ($n_i$, $f_i$ o $p_i$). Per i <strong>caratteri quantitativi discreti</strong> si usa spesso la variante a <strong>bastoncini</strong> (segmenti sottili verticali in corrispondenza dei valori interi $0, 1, 2, \dots$), per sottolineare che tra due interi consecutivi non esistono modalità possibili.</p>

<h3>2. Diagramma a torta (areogramma)</h3>
<p>Il <strong>diagramma a torta</strong> divide un cerchio in settori circolari le cui <strong>aree</strong> (e quindi i cui <strong>angoli al centro</strong> $\alpha_i$) sono proporzionali alle frequenze relative $f_i$. Funziona al meglio quando si vuole visualizzare come un <strong>intero unitario ($100\%$ o $360^\circ$)</strong> si ripartisce tra poche categorie mutuamente esclusive (tipicamente da $2$ a $6$). Se il grafico mostra solo percentuali o gradi senza indicare $N$, possiamo conoscere <em>rapporti e quote</em>, ma <strong>non</strong> i numeri assoluti! Viceversa, basta conoscere la frequenza assoluta di <em>un solo</em> settore e il suo angolo (o percentuale) per ricostruire l'intera popolazione $N$.</p>

<h3>3. Diagrammi cartesiani e poligoni di frequenza</h3>
<p>Un <strong>diagramma cartesiano</strong> (o spezzata) unisce con segmenti i punti $(x_i, n_i)$ oppure $(t_i, y_i)$ in una serie storica (andamento nel tempo). Quando si applica a una distribuzione di frequenza di caratteri quantitativi discreti (o ai valori centrali delle classi), prende il nome di <strong>poligono di frequenza</strong>. La pendenza di ogni segmento racconta la <em>velocità di variazione</em>: un tratto ripido segnala una crescita o un calo rapidi; un tratto orizzontale indica costanza. Attenzione però: nei caratteri nominali (es. «Italia, Francia, Germania») collegare i punti con una spezzata è <em>privo di significato</em> perché non esiste variazione continua tra le nazioni.</p>

<h3>4. Ogiva (diagramma delle frequenze cumulate)</h3>
<p>Collegando con segmenti le frequenze cumulate $N_i$ o $F_i$ (o $P_i$) si ottiene l'<strong>ogiva</strong>, una curva sempre <strong>monotona non decrescente</strong> (non può mai scendere!). Il tratto più ripido dell'ogiva rivela la zona con la <em>massima frequenza</em> (concentrazione dei dati); un tratto perfettamente piatto indica una modalità o classe con frequenza $0$. Per trovare quante unità cadono tra due valori $a$ e $b$, si leggono le altezze in $b$ e $a$ e se ne calcola la <strong>differenza verticale</strong> $N(b) - N(a)$.</p>

<h3>5. Trappole di lettura nei grafici del TOLC-I</h3>
<p>Un grafico può essere formalmente vero nei numeri ma <em>visivamente ingannevole</em>. Nei quiz d'esame controlla sempre in quest'ordine:</p>
<ol>
  <li><strong>Titolo e unità di misura:</strong> l'asse verticale indica unità, migliaia, milioni o percentuali?</li>
  <li><strong>Origine dell'asse verticale:</strong> parte da $0$? Se un grafico a barre parte da $90$ e due barre arrivano a $92$ e $94$, la seconda sembra «alta il doppio» ma in realtà è solo del $+2{,}2\%$ più grande!</li>
  <li><strong>Base delle percentuali:</strong> confrontare «$40\%$ di un cerchio piccolo» con «$30\%$ di un cerchio grande» senza sapere i rispettivi totali $N_1$ e $N_2$ impedisce di dire chi ha il valore assoluto maggiore.</li>
</ol>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Ortogramma (diagramma a barre) e diagramma a bastoncini</div>
  <p>Rappresentazione grafica di una distribuzione di frequenza mediante rettangoli separati di <strong>uguale base</strong> (ortogramma) o segmenti verticali (bastoncini), la cui altezza (o lunghezza) è direttamente proporzionale alla frequenza $n_i$, $f_i$ o $p_i$ della corrispondente modalità.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Areogramma (diagramma a torta)</div>
  <p>Rappresentazione circolare di una distribuzione di frequenza di modalità mutuamente esclusive ed esaustive in cui ogni modalità è associata a un settore circolare di angolo al centro $\alpha_i$ (e quindi di area $A_i$) proporzionale alla frequenza relativa $f_i$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Poligono di frequenza e ogiva</div>
  <ul>
    <li><strong>Poligono di frequenza:</strong> spezzata che congiunge i punti $(x_i, n_i)$ (o $(x_i, f_i)$) per un carattere quantitativo ordinato.</li>
    <li><strong>Ogiva (curva cumulata):</strong> spezzata (o curva a gradini per dati discreti) che riporta le frequenze cumulate $N_i$, $F_i$ o $P_i$; è sempre non decrescente e raggiunge il massimo $N$, $1$ o $100\%$ all'estremo destro.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Proporzione fondamentale del diagramma a torta (areogramma)</div>
  $$\frac{\alpha_i}{360^\circ} = \frac{n_i}{N} = f_i = \frac{p_i}{100\%}$$
  <p>Formule dirette e inverse (valide per $N \ge 1$ e $\sum \alpha_i = 360^\circ$):</p>
  $$\alpha_i = 360^\circ \cdot f_i = 3{,}6^\circ \cdot p_i, \qquad p_i = \frac{\alpha_i}{3{,}6^\circ}, \qquad n_i = \frac{\alpha_i}{360^\circ} \cdot N, \qquad N = \frac{360^\circ \cdot n_i}{\alpha_i}.$$
  <p><em>Regola d'oro mentale per il TOLC-I:</em> $1\% = 3{,}6^\circ$, $5\% = 18^\circ$, $10\% = 36^\circ$, $25\% = 90^\circ$, $50\% = 180^\circ$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Condizione di proporzionalità onesta per le barre (asse da $0$)</div>
  <p>In un ortogramma corretto con origine $y_0 = 0$, il rapporto tra le altezze $h_1, h_2$ di due barre coincide con il rapporto tra le frequenze:</p>
  $$\frac{h_2}{h_1} = \frac{n_2}{n_1} = \frac{p_2}{p_1}.$$
  <p>Se invece l'asse parte da un valore $y_0 \neq 0$, il rapporto visivo vale $\dfrac{n_2 - y_0}{n_1 - y_0} \neq \dfrac{n_2}{n_1}$: le altezze <strong>non sono più proporzionali</strong> ai dati!</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Tipo di grafico</th>
        <th>Caratteri ideali</th>
        <th>Cosa leggere prima</th>
        <th>Errore da evitare</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Barre / Ortogramma</td>
        <td>Qualitativi (nominali, ordinali) e confronti</td>
        <td>Origine asse $y$ (parte da $0$?) e unità</td>
        <td>Confrontare altezze su assi troncati</td>
      </tr>
      <tr>
        <td>Bastoncini</td>
        <td>Quantitativi discreti</td>
        <td>Valori interi sull'asse $x$ e altezza $n_i/f_i$</td>
        <td>Leggere valori intermedi inesistenti</td>
      </tr>
      <tr>
        <td>Torta / Areogramma</td>
        <td>Ripartizioni di un intero (2–6 categorie)</td>
        <td>Se c'è scritto $N$; somma $=100\%$ / $360^\circ$</td>
        <td>Confrontare due torte senza conoscere $N_1, N_2$</td>
      </tr>
      <tr>
        <td>Poligono / Spezzata</td>
        <td>Quantitativi e serie storiche nel tempo</td>
        <td>Pendenze dei tratti e scala sull'asse $x$</td>
        <td>Usarlo per categorie sconnesse senza ordine</td>
      </tr>
      <tr>
        <td>Ogiva (cumulata)</td>
        <td>Quantitativi ordinati (per soglie e mediana)</td>
        <td>Differenze verticali $F(b) - F(a)$</td>
        <td>Leggere l'altezza come frequenza semplice!</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Equivalenza tra area del settore e angolo al centro</div>
  <p>Consideriamo un cerchio di raggio $r$ e area totale $A_{\text{tot}} = \pi r^2$. Un settore circolare di angolo al centro $\alpha_i$ (misurato in gradi, con $0^\circ \le \alpha_i \le 360^\circ$) ha area:</p>
  $$A_i = \frac{\alpha_i}{360^\circ} \cdot \pi r^2.$$
  <p>Dividendo per l'area totale del cerchio, il raggio si semplifica:</p>
  $$\frac{A_i}{A_{\text{tot}}} = \frac{\alpha_i}{360^\circ}.$$
  <p>Imponendo che la frazione di area del settore sia uguale alla frequenza relativa $f_i = \dfrac{n_i}{N}$ otteniamo $\alpha_i = 360^\circ \cdot f_i$. Infine, la somma degli angoli vale $\sum_{i=1}^k \alpha_i = 360^\circ \sum_{i=1}^k f_i = 360^\circ \cdot 1 = 360^\circ$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché l'asse verticale troncato distorce i rapporti</div>
  <p>Siano $v_1 \lt v_2$ due valori positivi (es. $v_1 = 92$, $v_2 = 96$) e sia $y_0$ il punto di partenza dell'asse verticale con $0 \lt y_0 \lt v_1$ (es. $y_0 = 90$). Il rapporto visivo tra le barre è:</p>
  $$R_{\text{visivo}} = \frac{v_2 - y_0}{v_1 - y_0}, \qquad \text{mentre il rapporto reale è } R_{\text{reale}} = \frac{v_2}{v_1}.$$
  <p>Confrontiamoli calcolando la differenza:</p>
  $$\frac{v_2 - y_0}{v_1 - y_0} - \frac{v_2}{v_1} = \frac{v_1 v_2 - v_1 y_0 - v_1 v_2 + v_2 y_0}{v_1(v_1 - y_0)} = \frac{y_0 (v_2 - v_1)}{v_1(v_1 - y_0)} \gt 0.$$
  <p>Ogni volta che $y_0 \gt 0$, la differenza è <strong>strettamente positiva</strong>: la barra più alta appare <em>sempre</em> sproporzionatamente più grande rispetto alla realtà. Nell'esempio: $R_{\text{reale}} = \frac{96}{92} \approx 1{,}043$ ($+4{,}3\%$), mentre $R_{\text{visivo}} = \frac{6}{2} = 3$ (sembra il triplo!). $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Costruzione e calcolo degli angoli di un areogramma</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Su $N = 120$ studenti intervistati sull'attività extrascolastica preferita si ottengono: Sport $45$, Musica $30$, Cinema $27$, Lettura $18$. Calcola frequenze relative, percentuali e angoli al centro $\alpha_i$ per il diagramma a torta.</p>
    <ol class="step-list">
      <li>Ogni studente corrisponde a un angolo unitario di $\dfrac{360^\circ}{120} = 3^\circ$! (Scorciatoia potentissima quando $N$ divide $360$.)</li>
      <li><strong>Sport:</strong> $n_1 = 45 \implies f_1 = \frac{45}{120} = 0{,}375$ ($37{,}5\%$), $\alpha_1 = 45 \cdot 3^\circ = 135^\circ$.</li>
      <li><strong>Musica:</strong> $n_2 = 30 \implies f_2 = \frac{30}{120} = 0{,}25$ ($25\%$), $\alpha_2 = 30 \cdot 3^\circ = 90^\circ$.</li>
      <li><strong>Cinema:</strong> $n_3 = 27 \implies f_3 = \frac{27}{120} = 0{,}225$ ($22{,}5\%$), $\alpha_3 = 27 \cdot 3^\circ = 81^\circ$.</li>
      <li><strong>Lettura:</strong> $n_4 = 18 \implies f_4 = \frac{18}{120} = 0{,}15$ ($15\%$), $\alpha_4 = 18 \cdot 3^\circ = 54^\circ$.</li>
      <li><strong>Verifica:</strong> $45+30+27+18 = 120$; $37{,}5+25+22{,}5+15 = 100\%$; $135^\circ+90^\circ+81^\circ+54^\circ = 360^\circ$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Lettura inversa di un diagramma a barre e variazione percentuale</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Da un ortogramma sulle vendite trimestrali di un negozio (in migliaia di euro) si legge: Q1 $= 40$, Q2 $= 50$, Q3 $= 45$, Q4 $= 65$. Determina: (a) il fatturato annuo; (b) la variazione percentuale da Q1 a Q2 e da Q2 a Q3; (c) che percentuale del fatturato annuo è concentrata in Q4.</p>
    <ol class="step-list">
      <li><strong>Fatturato annuo:</strong> $40 + 50 + 45 + 65 = 200$ mila euro.</li>
      <li><strong>Variazione Q1 $\to$ Q2:</strong> $\dfrac{50 - 40}{40} \cdot 100\% = \dfrac{10}{40} \cdot 100\% = +25\%$.</li>
      <li><strong>Variazione Q2 $\to$ Q3:</strong> $\dfrac{45 - 50}{50} \cdot 100\% = \dfrac{-5}{50} \cdot 100\% = -10\%$. (Attenzione: il denominatore è sempre il valore di <em>partenza</em> Q2 $= 50$, non Q3 $= 45$!)</li>
      <li><strong>Quota percentuale di Q4:</strong> $\dfrac{65}{200} \cdot 100\% = 32{,}5\%$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto fra due areogrammi di popolazioni diverse</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due facoltà pubblicano i diagrammi a torta dei laureati in corso. Nella Facoltà A ($N_A = 400$ studenti) il settore «In corso» ha un angolo di $144^\circ$. Nella Facoltà B ($N_B = 250$ studenti) lo stesso settore ha una percentuale del $60\%$. In quale facoltà si sono laureati in corso <strong>più studenti in valore assoluto</strong>, e quanti in totale considerando A e B insieme?</p>
    <ol class="step-list">
      <li><strong>Facoltà A:</strong> convertiamo l'angolo in frequenza relativa:
      $$f_A = \frac{144^\circ}{360^\circ} = \frac{2}{5} = 0{,}40 \quad (40\%).$$
      Numero assoluto: $n_A = 0{,}40 \cdot 400 = 160$ studenti.</li>
      <li><strong>Facoltà B:</strong> la percentuale è già $60\%$ ($f_B = 0{,}60$).
      Numero assoluto: $n_B = 0{,}60 \cdot 250 = 150$ studenti.</li>
      <li><strong>Confronto:</strong> la Facoltà B ha una <em>percentuale</em> nettamente maggiore ($60\%$ contro $40\%$), ma la Facoltà A ha <strong>più laureati in valore assoluto</strong> ($160$ contro $150$)!</li>
      <li><strong>Percentuale aggregata (A + B):</strong>
      $$\frac{160 + 150}{400 + 250} \cdot 100\% = \frac{310}{650} \cdot 100\% \approx 47{,}7\%.$$
      (Nota: <em>non</em> è la media semplice $\frac{40\% + 60\%}{2} = 50\%$ perché A pesa più di B!)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 265" width="720" height="265" role="img" aria-label="Diagramma a torta e diagramma a barre equivalenti per gli stessi dati dell'Esempio 1">
    <!-- Left Panel: Pie chart (center 165, 145, r=84) -->
    <text x="165" y="25" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Areogramma (torta) — N = 120</text>
    <!-- Sport: -90° to +45° (135° = 37.5%) -->
    <path d="M 165 145 L 165 61 A 84 84 0 0 1 224.4 204.4 Z" fill="#58a6ff" stroke="#161b22" stroke-width="2"></path>
    <!-- Musica: +45° to +135° (90° = 25%) -->
    <path d="M 165 145 L 224.4 204.4 A 84 84 0 0 1 105.6 204.4 Z" fill="#3fb950" stroke="#161b22" stroke-width="2"></path>
    <!-- Cinema: +135° to +216° (81° = 22.5%) -->
    <path d="M 165 145 L 105.6 204.4 A 84 84 0 0 1 97.0 95.6 Z" fill="#e3b341" stroke="#161b22" stroke-width="2"></path>
    <!-- Lettura: +216° to +270° (54° = 15%) -->
    <path d="M 165 145 L 97.0 95.6 A 84 84 0 0 1 165 61 Z" fill="#f78166" stroke="#161b22" stroke-width="2"></path>

    <!-- Percentage labels inside slices -->
    <g font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#0d1117" text-anchor="middle">
      <text x="206" y="136">37,5%</text>
      <text x="165" y="198">25%</text>
      <text x="118" y="158">22,5%</text>
      <text x="142" y="101">15%</text>
    </g>

    <!-- Pie Legend -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#c9d1d9">
      <rect x="268" y="92" width="11" height="11" rx="2" fill="#58a6ff"></rect><text x="285" y="102">Sport (135°)</text>
      <rect x="268" y="118" width="11" height="11" rx="2" fill="#3fb950"></rect><text x="285" y="128">Musica (90°)</text>
      <rect x="268" y="144" width="11" height="11" rx="2" fill="#e3b341"></rect><text x="285" y="154">Cinema (81°)</text>
      <rect x="268" y="170" width="11" height="11" rx="2" fill="#f78166"></rect><text x="285" y="180">Lettura (54°)</text>
    </g>

    <!-- Divider -->
    <line x1="378" y1="30" x2="378" y2="245" stroke="#30363d" stroke-width="1" stroke-dasharray="4,4"></line>

    <!-- Right Panel: Bar Chart (ortogramma) -->
    <text x="550" y="25" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Ortogramma (barre separate) — nᵢ</text>
    <!-- Horizontal grid (0..50 -> y = 218 - 3.2*n) -->
    <g stroke="#30363d" stroke-width="1" stroke-dasharray="3,3">
      <line x1="428" y1="186" x2="682" y2="186"></line>
      <line x1="428" y1="154" x2="682" y2="154"></line>
      <line x1="428" y1="122" x2="682" y2="122"></line>
      <line x1="428" y1="90" x2="682" y2="90"></line>
      <line x1="428" y1="58" x2="682" y2="58"></line>
    </g>
    <!-- Axes -->
    <line x1="428" y1="218" x2="688" y2="218" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="428" y1="218" x2="428" y2="48" stroke="#c9d1d9" stroke-width="2"></line>
    <g font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="end">
      <text x="421" y="222">0</text>
      <text x="421" y="190">10</text>
      <text x="421" y="158">20</text>
      <text x="421" y="126">30</text>
      <text x="421" y="94">40</text>
      <text x="421" y="62">50</text>
    </g>

    <!-- Bars: width 40, gap 20 -->
    <rect x="448" y="74" width="40" height="144" rx="2" fill="#58a6ff"></rect>
    <text x="468" y="68" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#58a6ff" text-anchor="middle">45</text>

    <rect x="508" y="122" width="40" height="96" rx="2" fill="#3fb950"></rect>
    <text x="528" y="116" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">30</text>

    <rect x="568" y="131.6" width="40" height="86.4" rx="2" fill="#e3b341"></rect>
    <text x="588" y="125" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">27</text>

    <rect x="628" y="160.4" width="40" height="57.6" rx="2" fill="#f78166"></rect>
    <text x="648" y="154" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#f78166" text-anchor="middle">18</text>

    <g font-family="system-ui, sans-serif" font-size="11" fill="#c9d1d9" text-anchor="middle">
      <text x="468" y="236">Sport</text>
      <text x="528" y="236">Musica</text>
      <text x="588" y="236">Cinema</text>
      <text x="648" y="236">Lettura</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — La stessa distribuzione ($N=120$) rappresentata come areogramma (quote relative e angoli $\alpha_i$) e come ortogramma (barre separate di uguale larghezza con asse verticale che parte da $0$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 210" width="720" height="210" role="img" aria-label="Effetto visivo di un asse verticale troncato rispetto a un asse che parte da zero">
    <!-- Left: Honest axis from 0 -->
    <text x="180" y="24" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">✓ Asse corretto (parte da 0)</text>
    <line x1="80" y1="176" x2="290" y2="176" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="80" y1="176" x2="80" y2="46" stroke="#c9d1d9" stroke-width="2"></line>
    <g font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="end">
      <text x="72" y="180">0</text>
      <text x="72" y="118">50</text>
      <text x="72" y="56">100</text>
    </g>
    <!-- 92 and 96 -> height = 1.24*v -->
    <rect x="120" y="61.9" width="46" height="114.1" fill="#58a6ff"></rect>
    <text x="143" y="56" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">92</text>
    <rect x="204" y="57.0" width="46" height="119.0" fill="#39c5cf"></rect>
    <text x="227" y="51" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">96</text>
    <text x="143" y="194" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">2024</text>
    <text x="227" y="194" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">2025</text>

    <!-- Right: Truncated axis from 90 -->
    <text x="530" y="24" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">✗ Asse troncato (parte da 90 — ingannevole!)</text>
    <line x1="430" y1="176" x2="640" y2="176" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="430" y1="176" x2="430" y2="46" stroke="#c9d1d9" stroke-width="2"></line>
    <g font-family="ui-monospace, monospace" font-size="10.5" fill="#f78166" text-anchor="end">
      <text x="422" y="180">90</text>
      <text x="422" y="118">94</text>
      <text x="422" y="56">98</text>
    </g>
    <!-- 92 and 96 mapped on [90..98] -> height = 15.5*(v-90) -->
    <rect x="470" y="145" width="46" height="31" fill="#f78166" opacity="0.8"></rect>
    <text x="493" y="139" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">92</text>
    <rect x="554" y="83" width="46" height="93" fill="#f78166"></rect>
    <text x="577" y="77" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">96</text>
    <text x="493" y="194" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">2024</text>
    <text x="577" y="194" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">2025</text>
    <text x="642" y="118" font-family="system-ui, sans-serif" font-size="10.5" fill="#f78166">Sembra 3×</text>
    <text x="642" y="132" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2">(è +4,3%!)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Gli stessi dati ($92$ vs $96$): tagliare l'asse verticale a $90$ trasforma un modesto incremento del $+4{,}3\%$ nell'illusione visiva di una barra tripla.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Convertire gradi in percentuali dividendo per $100$ invece che per $3{,}6$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un settore di $90^\circ$ rappresenta il $90\%$ del totale».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il cerchio intero misura $360^\circ$, non $100^\circ$. Un angolo retto ($90^\circ$) è un quarto di cerchio, cioè il $25\%$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre la proporzione $\alpha_i : 360^\circ = p_i : 100\%$, ossia $p_i = \dfrac{\alpha_i}{3{,}6^\circ}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Leggere una fetta più ampia tra due torte diverse come valore assoluto maggiore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Nell'areogramma A il verde è al $45\%$, in B è al $30\%$, quindi ci sono più unità verdi in A».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> una percentuale è una frazione relativa al <em>proprio</em> totale $N$. Se $N_A = 100$ e $N_B = 500$, allora in A ci sono $45$ unità verdi e in B ce ne sono $150$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre i totali $N_A$ e $N_B$ prima di confrontare frequenze assolute provenienti da due grafici distinti.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare un'ogiva (cumulata) per un poligono di frequenza semplice</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> vedendo un'ogiva crescente fino a $100\%$, affermare che «l'ultima modalità è quella più frequente».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'ogiva sale sempre perché <em>somma</em> le frequenze precedenti; il picco di altezza alla fine vale sempre $N$ (o $100\%$) anche se l'ultima modalità ha frequenza $1$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per trovare la modalità più frequente in un'ogiva cerca il <strong>salto (pendenza) più ripido</strong>, non il punto più alto.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Giudicare «a occhio» le altezze ignorando scala o troncamento dell'asse $y$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La barra di destra è alta il doppio di quella di sinistra, quindi le vendite sono raddoppiate».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> molti quesiti del TOLC-I presentano assi verticali che partono da un valore $y_0 \gt 0$, oppure due grafici affiancati con scale diverse.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> leggi sempre il valore numerico esatto sulle tacche dell'asse (e l'eventuale moltiplicatore «in migliaia / milioni») e calcola il rapporto o la variazione percentuale sui numeri.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Ortogrammi e bastoncini:</strong> barre separate di uguale larghezza (qualitativi) o segmenti verticali (quantitativi discreti); altezze proporzionali a $n_i, f_i, p_i$ solo se l'asse verticale parte da $0$.</li>
    <li><strong>Areogrammi (torta):</strong> $\dfrac{\alpha_i}{360^\circ} = f_i = \dfrac{p_i}{100\%} = \dfrac{n_i}{N}$ ($1\% = 3{,}6^\circ$). Senza conoscere $N$ permettono confronti solo relativi, mai assoluti.</li>
    <li><strong>Poligoni di frequenza e serie storiche:</strong> la pendenza descrive la variazione tra modalità ordinate o tempi successivi.</li>
    <li><strong>Ogive (cumulate):</strong> sempre non decrescenti; la frequenza tra due punti è la <em>differenza verticale</em> e la concentrazione massima corrisponde al tratto più ripido.</li>
    <li><strong>Regola anti-trappola TOLC-I:</strong> controlla sempre titolo, unità di misura, partenza dell'asse $y$ e denominatore delle variazioni percentuali.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un'indagine su $180$ clienti di una libreria registra le preferenze di genere: Romanzi $72$, Saggistica $45$, Fumetti $36$, Gialli $27$. Calcola la frequenza percentuale e l'angolo al centro (in gradi) di ciascun settore nel diagramma a torta.</p>`,
      answer: String.raw`Romanzi $40\%$ ($144^\circ$); Saggistica $25\%$ ($90^\circ$); Fumetti $20\%$ ($72^\circ$); Gialli $15\%$ ($54^\circ$).`,
      solution: String.raw`
<p>Poiché $N = 180$ divide esattamente $360^\circ$, ogni cliente vale $\dfrac{360^\circ}{180} = 2^\circ$:</p>
<ul>
  <li><strong>Romanzi:</strong> $\frac{72}{180} = 0{,}40 = 40\%$; $\alpha_1 = 72 \cdot 2^\circ = 144^\circ$.</li>
  <li><strong>Saggistica:</strong> $\frac{45}{180} = 0{,}25 = 25\%$; $\alpha_2 = 45 \cdot 2^\circ = 90^\circ$.</li>
  <li><strong>Fumetti:</strong> $\frac{36}{180} = 0{,}20 = 20\%$; $\alpha_3 = 36 \cdot 2^\circ = 72^\circ$.</li>
  <li><strong>Gialli:</strong> $\frac{27}{180} = 0{,}15 = 15\%$; $\alpha_4 = 27 \cdot 2^\circ = 54^\circ$.</li>
</ul>
<p>Verifica: $40+25+20+15 = 100\%$ e $144^\circ+90^\circ+72^\circ+54^\circ = 360^\circ$.</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>In un diagramma a torta relativo a $N = 300$ voti validi, il candidato Bianchi occupa un settore di $108^\circ$. Quanti voti ha ottenuto il candidato Bianchi e quale percentuale dei voti rappresenta?</p>`,
      answer: String.raw`$90$ voti ($30\%$).`,
      solution: String.raw`
<ol>
  <li>Percentuale: $p = \dfrac{108^\circ}{360^\circ} \cdot 100\% = \dfrac{108}{3{,}6}\% = 30\%$.</li>
  <li>Numero assoluto di voti: $n = 0{,}30 \cdot 300 = 90$ voti.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un'ogiva relativa alle temperature minime giornaliere di un mese di $30$ giorni riporta i seguenti punti $(T, N(T))$: $(0^\circ\text{C}, 3)$, $(5^\circ\text{C}, 11)$, $(10^\circ\text{C}, 24)$, $(15^\circ\text{C}, 24)$, $(20^\circ\text{C}, 30)$. Rispondi: (a) quanti giorni hanno registrato una temperatura in $(5^\circ\text{C}, 10^\circ\text{C}]$? (b) qual è il significato del tratto orizzontale tra $10^\circ\text{C}$ e $15^\circ\text{C}$? (c) quale intervallo ha la pendenza maggiore (maggior addensamento)?</p>`,
      answer: String.raw`(a) $13$ giorni; (b) $0$ giorni con temperatura in $(10^\circ\text{C}, 15^\circ\text{C}]$; (c) intervallo $(5^\circ\text{C}, 10^\circ\text{C}]$.`,
      solution: String.raw`
<ol>
  <li><strong>Intervallo $(5^\circ\text{C}, 10^\circ\text{C}]$:</strong> calcoliamo la differenza verticale $N(10) - N(5) = 24 - 11 = 13$ giorni.</li>
  <li><strong>Tratto orizzontale:</strong> $N(15) - N(10) = 24 - 24 = 0$, quindi in nessun giorno del mese la temperatura minima è caduta nell'intervallo $(10^\circ\text{C}, 15^\circ\text{C}]$.</li>
  <li><strong>Pendenza maggiore:</strong> tutti gli intervalli hanno ampiezza $5^\circ\text{C}$. Gli incrementi sono $+8$ in $(0,5]$, $+13$ in $(5,10]$, $0$ in $(10,15]$, $+6$ in $(15,20]$. Il salto maggiore è $+13$ nell'intervallo $(5^\circ\text{C}, 10^\circ\text{C}]$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un diagramma a barre sugli iscritti a un torneo mostra: $2022 \to 200$, $2023 \to 250$, $2024 \to 200$. Spiega numericamente perché la frase «dal $2022$ al $2023$ gli iscritti sono aumentati del $25\%$ e dal $2023$ al $2024$ sono diminuiti del $25\%$, tornando al punto di partenza» contiene un errore concettuale.</p>`,
      answer: String.raw`Dal $2022$ al $2023$ la variazione è $+25\%$, ma dal $2023$ al $2024$ è $-20\%$ (non $-25\%$).`,
      solution: String.raw`
<ol>
  <li><strong>Dal $2022$ al $2023$:</strong> la base di partenza è $200$, quindi:
  $$\frac{250 - 200}{200} = \frac{+50}{200} = +25\%.$$</li>
  <li><strong>Dal $2023$ al $2024$:</strong> la base di partenza è diventata $250$ (non più $200$!), quindi:
  $$\frac{200 - 250}{250} = \frac{-50}{250} = -20\%.$$</li>
  <li>Se ci fosse stato davvero un calo del $-25\%$ su $250$, il valore del $2024$ sarebbe sceso a $250 \cdot 0{,}75 = 187{,}5 \neq 200$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In un diagramma a torta che rappresenta il bilancio di un'associazione, le spese per «Affitto» corrispondono a un angolo di $126^\circ$ e ammontano a $10\,500\text{ €}$. Le spese per «Attività» corrispondono a un angolo di $72^\circ$. Qual è il bilancio totale e quanto si spende per «Attività»?</p>`,
      options: [
        { label: "A", text: "Totale $25\,000\text{ €}$, Attività $5\,000\text{ €}$" },
        { label: "B", text: "Totale $30\,000\text{ €}$, Attività $6\,000\text{ €}$" },
        { label: "C", text: "Totale $30\,000\text{ €}$, Attività $7\,200\text{ €}$" },
        { label: "D", text: "Totale $36\,000\text{ €}$, Attività $7\,200\text{ €}$" },
        { label: "E", text: "Totale $30\,000\text{ €}$, Attività $5\,250\text{ €}$" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Calcoliamo prima la quota del totale rappresentata da «Affitto»:</p>
$$f_{\text{affitto}} = \frac{126^\circ}{360^\circ} = \frac{7}{20} = 0{,}35 \quad (35\%).$$
<p>Ricaviamo il bilancio totale $N$:</p>
$$N = \frac{10\,500}{0{,}35} = \frac{10\,500 \cdot 20}{7} = 1500 \cdot 20 = 30\,000\text{ €}.$$
<p>Per «Attività», l'angolo $72^\circ$ corrisponde a $\dfrac{72^\circ}{360^\circ} = \dfrac{1}{5} = 20\%$, quindi:</p>
$$\text{Attività} = \frac{1}{5} \cdot 30\,000 = 6\,000\text{ €}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($30\,000$, $7\,200$):</strong> confonde l'angolo $72^\circ$ con $24\%$ o applica $72 \cdot 100$.</li>
    <li><strong>A ($25\,000$, $5\,000$):</strong> divide $10\,500$ per $0{,}42$ (confondendo $126$ con $42\%$).</li>
    <li><strong>D ($36\,000$, $7\,200$):</strong> assume erroneamente un totale comodo di $36\,000$ ($100\text{ €}$ per grado).</li>
    <li><strong>E ($30\,000$, $5\,250$):</strong> dimezza erroneamente la spesa dell'affitto pensando che $72^\circ$ sia la metà di $126^\circ$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un grafico a barre confronta l'indice di gradimento di due prodotti su una scala verticale che va da $80$ a $100$: la barra del prodotto $X$ parte da $80$ e arriva a $85$, mentre quella del prodotto $Y$ parte da $80$ e arriva a $95$. Quale affermazione è <strong>corretta</strong>?</p>`,
      options: [
        { label: "A", text: "Il gradimento di $Y$ è esattamente il triplo di quello di $X$." },
        { label: "B", text: "La barra di $Y$ è alta il triplo di quella di $X$, ma l'aumento reale di $Y$ rispetto a $X$ è circa $+11{,}8\%$." },
        { label: "C", text: "Il gradimento di $Y$ supera quello di $X$ esattamente del $10\%$." },
        { label: "D", text: "Il gradimento di $Y$ supera quello di $X$ del $15\%$." },
        { label: "E", text: "Non è possibile confrontare $85$ e $95$ perché l'asse non parte da $0$." }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Analizziamo sia l'aspetto visivo sia i valori reali:</p>
<ul>
  <li><strong>Altezze visive delle barre (asse da $80$):</strong> $h_X = 85 - 80 = 5$ e $h_Y = 95 - 80 = 15$, quindi $\dfrac{h_Y}{h_X} = \dfrac{15}{5} = 3$ (visivamente è alta il triplo!).</li>
  <li><strong>Variazione percentuale reale:</strong> $\dfrac{95 - 85}{85} \cdot 100\% = \dfrac{10}{85} \cdot 100\% = \dfrac{200}{17}\% \approx +11{,}76\% \approx +11{,}8\%$.</li>
</ul>
<p>L'unica affermazione rigorosamente vera è la <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> cade nella trappola dell'asse troncato scambiando il rapporto tra barre ($3$) per il rapporto tra valori ($\frac{95}{85} \approx 1{,}12$).</li>
    <li><strong>C:</strong> confonde la differenza in <em>punti</em> ($95 - 85 = 10$) con una variazione percentuale del $10\%$.</li>
    <li><strong>E:</strong> i valori numerici sono leggibili ($85$ e $95$), quindi il confronto aritmetico è perfettamente possibile!</li>
    <li><strong>D:</strong> usa un denominatore o un calcolo errato.</li>
  </ul>
</div>
`
    }
  ]
};
