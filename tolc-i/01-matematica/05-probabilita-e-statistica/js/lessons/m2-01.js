window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-01"] = {
  id: "m2-01",
  sections: {
    intro: String.raw`
<p>Questa lezione apre il <strong>Modulo 2 — Distribuzioni di frequenza e rappresentazioni grafiche</strong>, il punto di partenza della statistica descrittiva.</p>
<p>Quando raccogliamo decine o centinaia di osservazioni grezze — ad esempio i voti di una classe, i tempi di percorrenza o le altezze degli studenti — una lista disordinata di numeri dice pochissimo a occhio nudo. Il primo passo di qualsiasi analisi statistica è <strong>classificare e riassumere i dati in una tabella di frequenze</strong>. Nel TOLC-I questi concetti compaiono sia in quesiti diretti (completare una tabella con celle mancanti, convertire percentuali in unità assolute) sia come base indispensabile per leggere diagrammi, istogrammi e calcolare media, mediana e varianza.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere chiaramente popolazione, campione, unità statistica, carattere e modalità, classificando i caratteri in <strong>qualitativi</strong> e <strong>quantitativi</strong> (discreti e continui).</li>
  <li>Calcolare e mettere in relazione <strong>frequenze assolute</strong> ($n_i$), <strong>relative</strong> ($f_i$), <strong>percentuali</strong> ($p_i$) e <strong>cumulate</strong> ($N_i$, $F_i$, $P_i$).</li>
  <li>Risolvere problemi inversi: risalire alla numerosità totale $N$ o a una frequenza assoluta mancante nota la tabella parziale.</li>
  <li>Raggruppare dati quantitativi numerosi in <strong>classi di modalità</strong>, individuandone correttamente estremi, ampiezza $a_i$ e valore centrale $c_i$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Non ci sono prerequisiti interni al modulo. È sufficiente padroneggiare frazioni, rapporti, proporzioni e percentuali.</p>
`,
    theory: String.raw`
<h3>1. Popolazione, carattere e modalità</h3>
<p>In statistica descrittiva si osserva una determinata caratteristica — detta <strong>carattere</strong> (o variabile statistica) — su un insieme di elementi chiamati <strong>unità statistiche</strong>. L'insieme completo di tutte le unità oggetto di studio è la <strong>popolazione</strong> (o collettivo); se ne analizziamo solo un sottoinsieme rappresentativo, parliamo di <strong>campione</strong>. I possibili valori o attributi che il carattere può assumere si chiamano <strong>modalità</strong> ($x_1, x_2, \dots, x_k$).</p>
<p>Classificare correttamente il carattere non è un dettaglio teorico: stabilisce quali operazioni e quali grafici abbiano senso!</p>
<ul>
  <li><strong>Qualitativo sconnesso (nominale):</strong> le modalità sono parole o categorie senza ordine naturale (es. colore degli occhi, città di residenza, sport preferito).</li>
  <li><strong>Qualitativo ordinabile (ordinale):</strong> categorie con un ordine gerarchico chiaro, ma senza distanza numerica definita (es. titolo di studio, giudizio: sufficiente/buono/ottimo).</li>
  <li><strong>Quantitativo discreto:</strong> numeri che derivano da un conteggio, tipicamente interi isolati (es. numero di fratelli, numero di esami superati, voto intero da $1$ a $10$).</li>
  <li><strong>Quantitativo continuo:</strong> numeri che possono assumere qualsiasi valore reale in un intervallo e derivano da una misurazione (es. statura, massa, tempo, temperatura).</li>
</ul>

<h3>2. Frequenze assolute, relative e percentuali</h3>
<p>Data una raccolta di $N$ osservazioni complessive e individuate $k$ modalità distinte $x_1, \dots, x_k$, la <strong>frequenza assoluta</strong> $n_i$ è semplicemente il numero di volte in cui la modalità $x_i$ compare nei dati. La somma delle frequenze assolute deve sempre restituire la numerosità totale $N$.</p>
<p>La frequenza assoluta però non basta per <strong>confrontare due gruppi di dimensione diversa</strong>: sapere che $15$ studenti hanno preso $8$ nella classe A ($30$ alunni) e $18$ studenti hanno preso $8$ nella classe B ($45$ alunni) potrebbe indurre a pensare che B sia andata meglio. Dividendo per il totale $N$ otteniamo la <strong>frequenza relativa</strong> $f_i = \dfrac{n_i}{N}$: nella classe A è $\frac{15}{30} = 0{,}50$ ($50\%$), nella classe B è $\frac{18}{45} = 0{,}40$ ($40\%$). La classe A ha una quota maggiore di voti $8$!</p>
<p>Moltiplicando $f_i$ per $100$ si ottiene la <strong>frequenza percentuale</strong> $p_i = f_i \cdot 100\%$. Proprietà di controllo preziosa: $0 \le f_i \le 1$, $\sum f_i = 1$ e $\sum p_i = 100\%$ (a meno di piccolissime differenze di arrotondamento nell'ultima cifra decimale).</p>

<h3>3. Frequenze cumulate (solo quando esiste un ordine!)</h3>
<p>Se le modalità sono <strong>ordinabili</strong> (caratteri quantitativi o qualitativi ordinali) e vengono scritte in ordine crescente $x_1 \lt x_2 \lt \dots \lt x_k$, ha senso chiedersi: <em>«quante osservazioni hanno valore minore o uguale a $x_i$?»</em>. Questa somma progressiva è la <strong>frequenza cumulata assoluta</strong> $N_i = n_1 + n_2 + \dots + n_i$. Analogamente si definiscono la cumulata relativa $F_i = \dfrac{N_i}{N} = f_1 + \dots + f_i$ e la cumulata percentuale $P_i = F_i \cdot 100\%$.</p>
<p>Le frequenze cumulate permettono di rispondere all'istante a domande come «quanti candidati hanno ottenuto un punteggio $\le 6$?» oppure «che percentuale è stata strettamente superiore a $7$?» ($100\% - P(7)$), e costituiscono lo strumento chiave per trovare la mediana e i quartili. <strong>Attenzione:</strong> per un carattere qualitativo <em>sconnesso</em> (come «regione di nascita») le frequenze cumulate <em>non hanno alcun significato matematico</em>!</p>

<h3>4. Raggruppamento in classi</h3>
<p>Per caratteri quantitativi continui (o discreti con moltissimi valori distinti), costruire una riga per ogni singolo numero produrrebbe una tabella ingestibile fatta quasi solo di $1$. Si raggruppano allora i dati in <strong>classi</strong> (intervalli adiacenti e non sovrapposti), ad esempio $[150, 160)$, $[160, 170)$, $[170, 180)$. La convenzione $[a, b)$ — estremo sinistro incluso, destro escluso — garantisce che nessun dato cada in due classi contemporaneamente né resti escluso. Ogni classe ha un'<strong>ampiezza</strong> $a_i = b_i - a_i$ e un <strong>valore centrale</strong> $c_i = \dfrac{a_i + b_i}{2}$ che funge da rappresentante della classe nei calcoli successivi.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Terminologia statistica di base</div>
  <ul>
    <li><strong>Unità statistica:</strong> singolo elemento (persona, oggetto, evento) su cui viene rilevato il fenomeno.</li>
    <li><strong>Popolazione ($N$):</strong> insieme completo delle unità statistiche oggetto dell'indagine; <strong>campione ($n$):</strong> suo sottoinsieme osservato.</li>
    <li><strong>Carattere:</strong> proprietà misurata o classificata su ogni unità. Può essere <em>qualitativo</em> (nominale/ordinale) o <em>quantitativo</em> (discreto/continuo).</li>
    <li><strong>Modalità ($x_i$):</strong> ciascuno dei $k$ valori o categorie distinte che il carattere può assumere.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Frequenza assoluta, relativa e percentuale</div>
  <p>Data una distribuzione di $N$ unità suddivisa nelle $k$ modalità distinte $x_1, \dots, x_k$:</p>
  <ul>
    <li><strong>Frequenza assoluta ($n_i$):</strong> numero intero di unità che presentano la modalità $x_i$ ($n_i \in \mathbb{N}$).</li>
    <li><strong>Frequenza relativa ($f_i$):</strong> rapporto tra la frequenza assoluta e il totale delle unità, $f_i = \dfrac{n_i}{N}$ (numero puro adimensionale in $[0,1]$).</li>
    <li><strong>Frequenza percentuale ($p_i$):</strong> frequenza relativa espressa in centesimi, $p_i = \dfrac{n_i}{N} \cdot 100\% = f_i \cdot 100\%$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Frequenza cumulata e classe di modalità</div>
  <p>Per caratteri almeno ordinali con modalità ordinate $x_1 \lt x_2 \lt \dots \lt x_k$:</p>
  <ul>
    <li><strong>Frequenza assoluta cumulata:</strong> $N_i = \sum_{j=1}^{i} n_j$ (numero di unità con modalità $\le x_i$).</li>
    <li><strong>Frequenza relativa cumulata:</strong> $F_i = \sum_{j=1}^{i} f_j = \dfrac{N_i}{N}$.</li>
    <li><strong>Classe $[l_i, u_i)$:</strong> intervallo semiaperto con estremo inferiore $l_i$, estremo superiore $u_i$, <strong>ampiezza</strong> $a_i = u_i - l_i$ e <strong>valore centrale</strong> $c_i = \dfrac{l_i + u_i}{2}$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Relazioni fondamentali tra frequenze e formule inverse</div>
  $$f_i = \frac{n_i}{N}, \qquad p_i = 100 \cdot f_i, \qquad n_i = f_i \cdot N = \frac{p_i}{100} \cdot N, \qquad N = \frac{n_i}{f_i} = \frac{100 \cdot n_i}{p_i}$$
  <p><em>Condizione di validità:</em> $N \ge 1$; per invertire e trovare $N$ occorre una riga con $f_i \gt 0$ (o $p_i \gt 0$).</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Condizioni di normalizzazione e cumulate</div>
  $$\sum_{i=1}^{k} n_i = N, \qquad \sum_{i=1}^{k} f_i = 1, \qquad \sum_{i=1}^{k} p_i = 100\%$$
  $$N_1 = n_1, \quad N_i = N_{i-1} + n_i, \quad N_k = N \qquad \Longrightarrow \qquad n_i = N_i - N_{i-1} \quad (\text{con } N_0 = 0)$$
  $$0 \le f_i \le 1, \qquad 0 = F_0 \le F_1 \le F_2 \le \dots \le F_k = 1$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Tipo di carattere</th>
        <th>Esempio</th>
        <th>Frequenze $n_i, f_i, p_i$</th>
        <th>Cumulate $N_i, F_i$</th>
        <th>Classi $[l_i, u_i)$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Qualitativo sconnesso (nominale)</td>
        <td>Gruppo sanguigno, città</td>
        <td>Sì</td>
        <td><strong>No</strong> (manca ordine)</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Qualitativo ordinabile (ordinale)</td>
        <td>Giudizio (A, B, C, D)</td>
        <td>Sì</td>
        <td>Sì</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Quantitativo discreto</td>
        <td>N° errori in un test</td>
        <td>Sì</td>
        <td>Sì</td>
        <td>Opzionale (se molti valori)</td>
      </tr>
      <tr>
        <td>Quantitativo continuo</td>
        <td>Altezza in cm, tempo</td>
        <td>Sì</td>
        <td>Sì</td>
        <td><strong>Necessarie</strong></td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — La somma delle frequenze relative è sempre uguale a $1$</div>
  <p>Supponiamo che la popolazione di numerosità $N \ge 1$ sia ripartita in $k$ modalità mutuamente esclusive ed esaustive (cioè ogni unità statistica possiede <em>una e una sola</em> modalità). Allora la somma delle frequenze assolute coincide con $N$: $\sum_{i=1}^k n_i = N$.</p>
  <p>Applicando la definizione di frequenza relativa $f_i = \dfrac{n_i}{N}$ e raccogliendo il fattore comune $\dfrac{1}{N}$:</p>
  $$\sum_{i=1}^{k} f_i = \sum_{i=1}^{k} \frac{n_i}{N} = \frac{1}{N} \sum_{i=1}^{k} n_i = \frac{N}{N} = 1.$$
  <p>Moltiplicando entrambi i membri per $100$ segue immediatamente $\sum_{i=1}^k p_i = 100\%$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Recupero delle frequenze semplici e degli intervalli dalle cumulate</div>
  <p>Per definizione, per ogni $i \ge 2$:</p>
  $$N_i = (n_1 + n_2 + \dots + n_{i-1}) + n_i = N_{i-1} + n_i \implies n_i = N_i - N_{i-1}.$$
  <p>Di conseguenza, poiché le frequenze assolute sono non negative ($n_i \ge 0$), la successione delle frequenze cumulate è sempre <strong>debolmente crescente</strong> ($N_1 \le N_2 \le \dots \le N_k$). Inoltre, per contare quante osservazioni soddisfano $x_a \lt X \le x_b$ (con $a \lt b$), basta calcolare la differenza telescopica:</p>
  $$n_{a+1} + \dots + n_b = N_b - N_a.$$
  <p><em>Nota fondamentale sugli estremi:</em> $N_b - N_a$ <strong>esclude</strong> $x_a$ e <strong>include</strong> $x_b$. Se vogliamo includere anche $x_a$ (cioè $x_a \le X \le x_b$), dobbiamo sottrarre $N_{a-1}$: $N_b - N_{a-1}$! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Costruzione completa della tabella di frequenze</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Il numero di libri letti in un anno da $20$ studenti è risultato: $2, 0, 1, 2, 3, 1, 2, 4, 1, 0, 2, 3, 2, 1, 1, 2, 3, 4, 2, 2$. Costruisci la tabella con $x_i, n_i, f_i, p_i, N_i, F_i$.</p>
    <ol class="step-list">
      <li>Ordiniamo le modalità distinte: $0, 1, 2, 3, 4$ e contiamo quante volte compare ciascuna:
      $n_0 = 2$, $n_1 = 5$, $n_2 = 8$, $n_3 = 3$, $n_4 = 2$. Verifica somma: $2 + 5 + 8 + 3 + 2 = 20 = N$.</li>
      <li>Calcoliamo $f_i = \frac{n_i}{20}$ (che equivale a moltiplicare $n_i$ per $0{,}05$) e $p_i = 100 f_i$:
      $f_0 = 0{,}10$ ($10\%$), $f_1 = 0{,}25$ ($25\%$), $f_2 = 0{,}40$ ($40\%$), $f_3 = 0{,}15$ ($15\%$), $f_4 = 0{,}10$ ($10\%$).</li>
      <li>Calcoliamo le cumulate sommando riga per riga:
      $N_0 = 2$ ($F_0 = 0{,}10$), $N_1 = 2+5 = 7$ ($F_1 = 0{,}35$), $N_2 = 7+8 = 15$ ($F_2 = 0{,}75$), $N_3 = 15+3 = 18$ ($F_3 = 0{,}90$), $N_4 = 18+2 = 20$ ($F_4 = 1{,}00$).</li>
      <li><strong>Lettura rapida:</strong> il $75\%$ degli studenti ha letto <em>al più</em> $2$ libri ($F_2 = 0{,}75$), quindi il $25\%$ ne ha letti $3$ o più.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Tabella incompleta e ricostruzione inversa del totale $N$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un'indagine sul mezzo di trasporto usato per andare all'università si hanno questi dati parziali: Auto $n_1 = 36$, Treno $p_2 = 40\%$, Bici $f_3 = 0{,}20$, A piedi $n_4 = 24$. Completa la tabella trovando il totale $N$, la frequenza assoluta di chi usa il treno e di chi usa la bici, e le percentuali mancanti.</p>
    <ol class="step-list">
      <li>Troviamo la quota relativa (o percentuale) occupata insieme da Auto e A piedi, usando $\sum f_i = 1$:
      $$f_1 + f_4 = 1 - f_2 - f_3 = 1 - 0{,}40 - 0{,}20 = 0{,}40 \quad (\text{cioè } 40\%).$$</li>
      <li>La somma delle frequenze assolute di Auto e A piedi è $n_1 + n_4 = 36 + 24 = 60$.</li>
      <li>Applicando la formula inversa $N = \dfrac{n_{\text{gruppo}}}{f_{\text{gruppo}}}$:
      $$N = \frac{60}{0{,}40} = 150.$$
      (Controllo di coerenza: $N$ è un numero intero positivo!)</li>
      <li>Calcoliamo i valori mancanti: Treno $n_2 = 0{,}40 \cdot 150 = 60$; Bici $n_3 = 0{,}20 \cdot 150 = 30$; Auto $p_1 = \frac{36}{150}\cdot 100\% = 24\%$; A piedi $p_4 = \frac{24}{150}\cdot 100\% = 16\%$.</li>
      <li><strong>Verifica finale:</strong> $36 + 60 + 30 + 24 = 150$ e $24\% + 40\% + 20\% + 16\% = 100\%$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Classi semiaperte e lettura delle frequenze cumulate</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> I tempi (in minuti) impiegati da $80$ corridori in una gara sono raggruppati in classi: $[20, 25)$ ha $N_1 = 12$; $[25, 30)$ ha $N_2 = 34$; $[30, 40)$ ha $N_3 = 66$; $[40, 50)$ ha $N_4 = 80$. Determina: (a) le ampiezze e i valori centrali delle classi; (b) la frequenza assoluta e percentuale della classe $[30, 40)$; (c) quanti corridori hanno impiegato almeno $25$ minuti e meno di $40$ minuti.</p>
    <ol class="step-list">
      <li><strong>Ampiezze $a_i$ e valori centrali $c_i$:</strong>
      <ul>
        <li>$[20, 25)$: $a_1 = 5$, $c_1 = 22{,}5$.</li>
        <li>$[25, 30)$: $a_2 = 5$, $c_2 = 27{,}5$.</li>
        <li>$[30, 40)$: $a_3 = 10$ (attenzione: ampiezza doppia!), $c_3 = 35$.</li>
        <li>$[40, 50)$: $a_4 = 10$, $c_4 = 45$.</li>
      </ul></li>
      <li><strong>Classe $[30, 40)$:</strong> dalla formula telescopica $n_3 = N_3 - N_2 = 66 - 34 = 32$.
      Frequenza percentuale: $p_3 = \dfrac{32}{80} \cdot 100\% = 0{,}40 \cdot 100\% = 40\%$.</li>
      <li><strong>Intervallo $[25, 40)$:</strong> comprende esattamente le classi $2$ e $3$, quindi:
      $$n_2 + n_3 = N_3 - N_1 = 66 - 12 = 54 \text{ corridori} \quad \left(\frac{54}{80} = 67{,}5\%\right).$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 250" width="720" height="250" role="img" aria-label="Schema grafico a gradini delle frequenze relative cumulate per i libri letti">
    <text x="360" y="25" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Funzione di ripartizione empirica (frequenze cumulate relative Fᵢ) — Esempio 1</text>

    <!-- Horizontal grid lines -->
    <g stroke="#30363d" stroke-width="1" stroke-dasharray="4,4">
      <line x1="85" y1="54" x2="650" y2="54"></line>
      <line x1="85" y1="86" x2="650" y2="86"></line>
      <line x1="85" y1="118" x2="650" y2="118"></line>
      <line x1="85" y1="150" x2="650" y2="150"></line>
      <line x1="85" y1="182" x2="650" y2="182"></line>
    </g>

    <!-- Axes -->
    <line x1="85" y1="214" x2="660" y2="214" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="665,214 654,209 654,219" fill="#c9d1d9"></polygon>
    <line x1="85" y1="214" x2="85" y2="42" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="85,37 80,48 90,48" fill="#c9d1d9"></polygon>

    <!-- Y-axis labels (0 to 1.0, height = 160px -> y = 214 - 160*F) -->
    <g font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="end">
      <text x="76" y="218">0,00</text>
      <text x="76" y="186">0,20</text>
      <text x="76" y="154">0,40</text>
      <text x="76" y="122">0,60</text>
      <text x="76" y="90">0,80</text>
      <text x="76" y="58">1,00</text>
    </g>
    <text x="34" y="132" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle" transform="rotate(-90 34 132)">Cumulata Fᵢ</text>

    <!-- X-axis ticks (x = 140 + val*100) -->
    <g font-family="ui-monospace, monospace" font-size="12" fill="#9aa4b2" text-anchor="middle">
      <line x1="140" y1="214" x2="140" y2="220" stroke="#c9d1d9" stroke-width="1.5"></line><text x="140" y="234">0</text>
      <line x1="240" y1="214" x2="240" y2="220" stroke="#c9d1d9" stroke-width="1.5"></line><text x="240" y="234">1</text>
      <line x1="340" y1="214" x2="340" y2="220" stroke="#c9d1d9" stroke-width="1.5"></line><text x="340" y="234">2</text>
      <line x1="440" y1="214" x2="440" y2="220" stroke="#c9d1d9" stroke-width="1.5"></line><text x="440" y="234">3</text>
      <line x1="540" y1="214" x2="540" y2="220" stroke="#c9d1d9" stroke-width="1.5"></line><text x="540" y="234">4</text>
    </g>
    <text x="645" y="235" font-family="system-ui, sans-serif" font-size="12" fill="#c9d1d9" text-anchor="end">libri letti (x)</text>

    <!-- Dashed vertical jumps showing f_i -->
    <g stroke="#e3b341" stroke-width="1.5" stroke-dasharray="3,3">
      <line x1="140" y1="214" x2="140" y2="198"></line>
      <line x1="240" y1="198" x2="240" y2="158"></line>
      <line x1="340" y1="158" x2="340" y2="94"></line>
      <line x1="440" y1="94" x2="440" y2="70"></line>
      <line x1="540" y1="70" x2="540" y2="54"></line>
    </g>

    <!-- Step function segments -->
    <g stroke="#58a6ff" stroke-width="3">
      <line x1="85" y1="214" x2="140" y2="214"></line>
      <line x1="140" y1="198" x2="240" y2="198"></line>
      <line x1="240" y1="158" x2="340" y2="158"></line>
      <line x1="340" y1="94" x2="440" y2="94"></line>
      <line x1="440" y1="70" x2="540" y2="70"></line>
      <line x1="540" y1="54" x2="640" y2="54"></line>
    </g>

    <!-- Filled dots (left-closed) and hollow dots (right-open) -->
    <g>
      <circle cx="140" cy="214" r="4" fill="#161b22" stroke="#58a6ff" stroke-width="2"></circle>
      <circle cx="140" cy="198" r="4.5" fill="#58a6ff"></circle>
      <circle cx="240" cy="198" r="4" fill="#161b22" stroke="#58a6ff" stroke-width="2"></circle>
      <circle cx="240" cy="158" r="4.5" fill="#58a6ff"></circle>
      <circle cx="340" cy="158" r="4" fill="#161b22" stroke="#58a6ff" stroke-width="2"></circle>
      <circle cx="340" cy="94" r="4.5" fill="#58a6ff"></circle>
      <circle cx="440" cy="94" r="4" fill="#161b22" stroke="#58a6ff" stroke-width="2"></circle>
      <circle cx="440" cy="70" r="4.5" fill="#58a6ff"></circle>
      <circle cx="540" cy="70" r="4" fill="#161b22" stroke="#58a6ff" stroke-width="2"></circle>
      <circle cx="540" cy="54" r="4.5" fill="#58a6ff"></circle>
    </g>

    <!-- Step height labels -->
    <g font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341">
      <text x="148" y="209">+0,10</text>
      <text x="248" y="180">+0,25</text>
      <text x="348" y="130">+0,40</text>
      <text x="448" y="85">+0,15</text>
      <text x="548" y="65">+0,10</text>
    </g>
    <text x="340" y="82" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">F₂ = 0,75</text>
  </svg>
  <div class="visual-caption">Figura 1 — Grafico a gradini di $F_i$: il valore cresce solo in corrispondenza delle modalità osservate, con salti gialli pari alle frequenze relative $f_i$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 128" width="720" height="128" role="img" aria-label="Schema delle conversioni tra frequenza assoluta, relativa, percentuale e cumulata">
    <rect x="24" y="34" width="142" height="60" rx="8" fill="rgba(88, 166, 255, 0.14)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="95" y="59" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Assoluta (nᵢ)</text>
    <text x="95" y="79" font-family="ui-monospace, monospace" font-size="11" fill="#58a6ff" text-anchor="middle">Σ nᵢ = N</text>

    <line x1="168" y1="54" x2="226" y2="54" stroke="#3fb950" stroke-width="2"></line>
    <polygon points="231,54 222,49 222,59" fill="#3fb950"></polygon>
    <text x="199" y="47" font-family="ui-monospace, monospace" font-size="10.5" fill="#3fb950" text-anchor="middle">÷ N</text>

    <line x1="231" y1="74" x2="173" y2="74" stroke="#e3b341" stroke-width="2"></line>
    <polygon points="168,74 177,69 177,79" fill="#e3b341"></polygon>
    <text x="199" y="90" font-family="ui-monospace, monospace" font-size="10.5" fill="#e3b341" text-anchor="middle">× N</text>

    <rect x="234" y="34" width="142" height="60" rx="8" fill="rgba(57, 197, 207, 0.14)" stroke="#39c5cf" stroke-width="1.8"></rect>
    <text x="305" y="59" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Relativa (fᵢ)</text>
    <text x="305" y="79" font-family="ui-monospace, monospace" font-size="11" fill="#39c5cf" text-anchor="middle">Σ fᵢ = 1</text>

    <line x1="378" y1="54" x2="436" y2="54" stroke="#3fb950" stroke-width="2"></line>
    <polygon points="441,54 432,49 432,59" fill="#3fb950"></polygon>
    <text x="409" y="47" font-family="ui-monospace, monospace" font-size="10.5" fill="#3fb950" text-anchor="middle">× 100</text>

    <line x1="441" y1="74" x2="383" y2="74" stroke="#e3b341" stroke-width="2"></line>
    <polygon points="378,74 387,69 387,79" fill="#e3b341"></polygon>
    <text x="409" y="90" font-family="ui-monospace, monospace" font-size="10.5" fill="#e3b341" text-anchor="middle">÷ 100</text>

    <rect x="444" y="34" width="142" height="60" rx="8" fill="rgba(210, 168, 255, 0.14)" stroke="#d2a8ff" stroke-width="1.8"></rect>
    <text x="515" y="59" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Percentuale (pᵢ)</text>
    <text x="515" y="79" font-family="ui-monospace, monospace" font-size="11" fill="#d2a8ff" text-anchor="middle">Σ pᵢ = 100%</text>

    <rect x="606" y="34" width="94" height="60" rx="8" fill="#1c2128" stroke="#c9d1d9" stroke-width="1.6" stroke-dasharray="4,3"></rect>
    <text x="653" y="58" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Cumulate</text>
    <text x="653" y="77" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">Nᵢ, Fᵢ, Pᵢ</text>
  </svg>
  <div class="visual-caption">Figura 2 — Mappa rapida delle conversioni tra frequenze assolute, relative e percentuali. Le cumulate si ottengono sommando progressivamente in presenza di un ordinamento.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confrontare frequenze assolute su popolazioni di diversa ampiezza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Nella città A ci sono $120$ ritardi sui treni e nella città B ce ne sono $180$, quindi il servizio in A è migliore».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> senza conoscere il numero totale $N$ di corse in ciascuna città (es. $N_A = 400 \Rightarrow f_A = 30\%$, $N_B = 1200 \Rightarrow f_B = 15\%$), il confronto assoluto è fuorviante!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> converti sempre in <strong>frequenze relative o percentuali</strong> prima di confrontare due campioni o popolazioni con $N$ differenti.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Calcolare «la somma delle frequenze cumulate»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> sommare tutte le celle della colonna $N_i$ pensando di ottenere $N$ o la media.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ogni cella $N_i$ contiene già la somma delle precedenti; sommarle tra loro conta la prima modalità $k$ volte, la seconda $k-1$ volte, ecc.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per leggere il totale $N$ dalla colonna cumulata basta leggere l'<strong>ultima riga</strong> ($N_k = N$, $F_k = 1$, $P_k = 100\%$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere classi sovrapposte o calcolare male le differenze di cumulate</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> usare classi $[10, 20]$ e $[20, 30]$, oppure dire che il numero di dati in $\{x_2, x_3, x_4\}$ è $N_4 - N_2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il valore $20$ apparterrebbe a due classi; e $N_4 - N_2 = (n_1+n_2+n_3+n_4)-(n_1+n_2) = n_3+n_4$ <strong>esclude $n_2$</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> adotta classi semiaperte $[10, 20), [20, 30)$ e per includere $x_2$ calcola $N_4 - N_1 = n_2 + n_3 + n_4$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere variazione di frequenza relativa con differenza di punti percentuali</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La quota è passata dal $20\%$ al $25\%$, quindi è aumentata del $5\%$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la differenza $25\% - 20\% = 5$ è espressa in <strong>punti percentuali</strong>. La variazione percentuale relativa rispetto al valore iniziale è invece $\dfrac{25 - 20}{20} = +25\%$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> distingui rigorosamente <em>punti percentuali</em> (differenza assoluta tra due $p_i$) e <em>variazione percentuale</em> ($\frac{p_{\text{fin}} - p_{\text{in}}}{p_{\text{in}}}\cdot 100\%$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>I caratteri si dividono in <strong>qualitativi</strong> (nominali, ordinali) e <strong>quantitativi</strong> (discreti, continui).</li>
    <li><strong>Relazioni fondamentali:</strong> $f_i = \frac{n_i}{N}$, $p_i = 100 f_i$, con $\sum n_i = N$, $\sum f_i = 1$, $\sum p_i = 100\%$.</li>
    <li>Per confrontare gruppi di numerosità $N$ diversa occorrono sempre le <strong>frequenze relative o percentuali</strong>, mai quelle assolute.</li>
    <li>Le <strong>frequenze cumulate</strong> ($N_i, F_i, P_i$) esistono solo se il carattere è ordinabile; l'ultima riga vale $N$, $1$, $100\%$, e $n_i = N_i - N_{i-1}$.</li>
    <li>Le <strong>classi</strong> si scrivono semiaperte $[l_i, u_i)$, con ampiezza $a_i = u_i - l_i$ e valore centrale $c_i = \frac{l_i + u_i}{2}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Classifica ciascuno dei seguenti caratteri statistici in: <em>qualitativo nominale</em>, <em>qualitativo ordinale</em>, <em>quantitativo discreto</em> oppure <em>quantitativo continuo</em>: (a) voto di laurea in punti; (b) gruppo sanguigno; (c) durata di una chiamata in secondi esatti misurati con cronometro; (d) livello di soddisfazione (basso, medio, alto).</p>`,
      answer: String.raw`(a) quantitativo discreto; (b) qualitativo nominale; (c) quantitativo continuo; (d) qualitativo ordinale.`,
      solution: String.raw`
<ol>
  <li><strong>Voto di laurea:</strong> espresso da numeri interi (da $66$ a $110$): <em>quantitativo discreto</em>.</li>
  <li><strong>Gruppo sanguigno (A, B, AB, 0):</strong> etichette prive di ordinamento intrinseco: <em>qualitativo nominale (sconnesso)</em>.</li>
  <li><strong>Durata di una chiamata:</strong> grandezza fisica misurabile con continuità nel tempo: <em>quantitativo continuo</em>.</li>
  <li><strong>Livello di soddisfazione:</strong> categorie non numeriche ma dotate di ordine naturale (basso $\lt$ medio $\lt$ alto): <em>qualitativo ordinale</em>.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un questionario è stato compilato da $250$ persone. La modalità «Sì» ha frequenza relativa $f_1 = 0{,}64$, la modalità «No» ha frequenza assoluta $n_2 = 55$ e la restante parte ha risposto «Non so». Determina $n_1$, $f_2$, $n_3$ e $p_3$.</p>`,
      answer: String.raw`$n_1 = 160$, $f_2 = 0{,}22$, $n_3 = 35$, $p_3 = 14\%$.`,
      solution: String.raw`
<ol>
  <li>$n_1 = f_1 \cdot N = 0{,}64 \cdot 250 = 160$.</li>
  <li>$f_2 = \dfrac{n_2}{N} = \dfrac{55}{250} = \dfrac{22}{100} = 0{,}22$ (cioè $22\%$).</li>
  <li>$n_3 = N - n_1 - n_2 = 250 - 160 - 55 = 35$.</li>
  <li>$p_3 = \dfrac{35}{250} \cdot 100\% = 14\%$. Verifica: $64\% + 22\% + 14\% = 100\%$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un sondaggio su $120$ studenti relativo al numero di ore giornaliere di studio si sono ottenute le frequenze relative cumulate: $0$ ore $\to F_1 = 0{,}05$; $1$ ora $\to F_2 = 0{,}20$; $2$ ore $\to F_3 = 0{,}55$; $3$ ore $\to F_4 = 0{,}85$; $4$ ore $\to F_5 = 1{,}00$. Calcola: (a) quanti studenti studiano esattamente $2$ ore; (b) quanti studenti studiano <em>più di $2$ ore</em>.</p>`,
      answer: String.raw`(a) $42$ studenti; (b) $54$ studenti.`,
      solution: String.raw`
<ol>
  <li><strong>Esattamente $2$ ore:</strong> la frequenza relativa semplice è $f_3 = F_3 - F_2 = 0{,}55 - 0{,}20 = 0{,}35$.
  Quindi $n_3 = 0{,}35 \cdot 120 = 42$ studenti.</li>
  <li><strong>Strettamente più di $2$ ore ($3$ o $4$ ore):</strong> la quota complementare a $F_3$ è $1 - F_3 = 1 - 0{,}55 = 0{,}45$.
  Quindi $0{,}45 \cdot 120 = 54$ studenti. (Verifica: $n_4 = (0{,}85-0{,}55)\cdot 120 = 36$, $n_5 = (1{,}00-0{,}85)\cdot 120 = 18$; $36 + 18 = 54$.)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Nel corso di matematica $A$ ($40$ studenti) hanno superato l'esame $30$ studenti. Nel corso $B$ ($60$ studenti) lo hanno superato $42$ studenti. Quale corso ha avuto il tasso di promozione più alto e di quanti punti percentuali supera l'altro? Se i due corsi vengono fusi in un unico elenco, qual è la percentuale complessiva di promossi?</p>`,
      answer: String.raw`Corso $A$ ($75\%$ vs $70\%$, $+5$ punti percentuali); percentuale complessiva $72\%$.`,
      solution: String.raw`
<ol>
  <li>Corso $A$: $p_A = \dfrac{30}{40} \cdot 100\% = 75\%$.</li>
  <li>Corso $B$: $p_B = \dfrac{42}{60} \cdot 100\% = 70\%$.</li>
  <li>Il corso $A$ supera $B$ di $75 - 70 = 5$ punti percentuali (anche se $A$ ha meno promossi in valore assoluto!).</li>
  <li><strong>Unione dei due corsi:</strong> si sommano le <em>frequenze assolute</em>, mai fare la media semplice tra $75\%$ e $70\%$!
  $$p_{\text{tot}} = \frac{30 + 42}{40 + 60} \cdot 100\% = \frac{72}{100} \cdot 100\% = 72\%.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In una tabella di frequenze relativa a un campione di $N$ pezzi difettosi, la modalità «lieve» ha frequenza assoluta $n_1 = 42$ e frequenza percentuale $p_1 = 28\%$. La modalità «grave» ha frequenza relativa $f_3 = 0{,}22$. Quanti sono i pezzi con difetto «grave»?</p>`,
      options: [
        { label: "A", text: "$22$" },
        { label: "B", text: "$30$" },
        { label: "C", text: "$33$" },
        { label: "D", text: "$44$" },
        { label: "E", text: "$150$" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Prima determiniamo la numerosità totale $N$ usando la formula inversa dalla modalità «lieve»:</p>
$$N = \frac{n_1}{f_1} = \frac{42}{0{,}28} = \frac{4200}{28} = 150.$$
<p>Ora calcoliamo la frequenza assoluta della modalità «grave»:</p>
$$n_3 = f_3 \cdot N = 0{,}22 \cdot 150 = 33.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>E ($150$):</strong> si ferma al calcolo del totale $N$ senza trovare $n_3$.</li>
    <li><strong>A ($22$):</strong> confonde la frequenza percentuale $22\%$ con il conteggio assoluto (come se $N=100$).</li>
    <li><strong>B ($30$):</strong> approssima erroneamente $0{,}20 \cdot 150$ invece di $0{,}22 \cdot 150$.</li>
    <li><strong>D ($44$):</strong> errore di calcolo nel moltiplicare $0{,}22$ per $200$ anziché $150$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un test è composto da quesiti il cui punteggio $x$ va da $0$ a $5$. Per una classe si sa che $F(1) = 0{,}25$, $F(3) = 0{,}70$ e $p(4) = 18\%$. Qual è la percentuale di studenti che ha ottenuto <strong>esattamente $5$ punti</strong>?</p>`,
      options: [
        { label: "A", text: "$12\%$" },
        { label: "B", text: "$18\%$" },
        { label: "C", text: "$22\%$" },
        { label: "D", text: "$30\%$" },
        { label: "E", text: "$45\%$" }
      ],
      correctOption: "A",
      solution: String.raw`
<p>La frequenza cumulata $F(3) = 0{,}70$ significa che il $70\%$ degli studenti ha ottenuto un punteggio $\le 3$ (cioè $0, 1, 2$ o $3$).</p>
<p>Poiché la somma di tutte le frequenze percentuali vale $100\%$, i punteggi rimanenti ($4$ e $5$) coprono complessivamente:</p>
$$p(4) + p(5) = 100\% - 70\% = 30\%.$$
<p>Sapendo che $p(4) = 18\%$, ricaviamo subito:</p>
$$p(5) = 30\% - 18\% = 12\%.$$
<p>(Si noti che il dato $F(1) = 0{,}25$ è un <em>dato superfluo</em> tipico del TOLC-I, inserito per verificare se lo studente padroneggia davvero il significato delle cumulate.)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>D ($30\%$):</strong> calcola $1 - F(3)$ ma dimentica di sottrarre $p(4) = 18\%$.</li>
    <li><strong>E ($45\%$):</strong> calcola erroneamente $F(3) - F(1) = 0{,}45$, che è la quota con punteggio $2$ o $3$.</li>
    <li><strong>C ($22\%$):</strong> sbaglia la somma $70 + 18$ scambiandola con $78$.</li>
    <li><strong>B ($18\%$):</strong> ripete il valore dato per $x = 4$.</li>
  </ul>
</div>
`
    }
  ]
};
