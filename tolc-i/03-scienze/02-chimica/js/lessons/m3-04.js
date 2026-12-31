window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-04"] = {
  id: "m3-04",
  sections: {
    intro: String.raw`
<p>Questa lezione conclude il <strong>Modulo 3</strong> mettendo insieme tutti gli strumenti appresi finora: formule chimiche, equazioni bilanciate, mole e massa molare. I <strong>calcoli stechiometrici</strong> permettono di prevedere esattamente quanti grammi o litri di prodotto si ottengono da una data quantità di reagenti, oppure quale reagente si esaurisce per primo.</p>
<p>Nel TOLC-I i problemi stechiometrici seguono sempre la stessa struttura logica. Padroneggiare il metodo a 4 passi (<em>bilancia $\to$ moli $\to$ rapporto molare $\to$ grandezza richiesta</em>), insieme ai concetti di <strong>reagente limitante</strong> e <strong>resa percentuale</strong>, trasforma quesiti apparentemente lunghi in calcoli veloci e affidabili.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Ricavare i <strong>rapporti molari</strong> esatti da qualsiasi equazione chimica bilanciata.</li>
  <li>Risolvere problemi di tipo <strong>massa–moli–moli–massa</strong> e <strong>stechiometria volumetrica dei gas</strong> (a $T$ e $P$ costanti).</li>
  <li>Identificare rapidamente il <strong>reagente limitante</strong> e quello <strong>in eccesso</strong>, calcolando sia il prodotto formato sia il residuo non reagito.</li>
  <li>Calcolare <strong>resa teorica</strong>, <strong>resa effettiva</strong> e <strong>resa percentuale</strong> di una reazione chimica.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m3-02">3.2 — Bilanciamento delle equazioni</a> serve bilanciare con sicurezza una reazione; da <a href="#lesson/m3-03">3.3 — Mole e massa molare</a> servono $n = m/M$ e $n = V_{\text{STP}}/22{,}4$.</p>
`,
    theory: String.raw`
<h3>1. Il cuore della stechiometria: i rapporti molari</h3>
<p>Data una reazione chimica bilanciata $aA + bB \longrightarrow cC + dD$, i coefficienti stechiometrici $a, b, c, d$ esprimono il <strong>rapporto tra le moli che reagiscono e che si formano</strong>, <em>non</em> il rapporto tra i grammi! Infatti:</p>
$$\frac{\Delta n_A}{a} = \frac{\Delta n_B}{b} = \frac{\Delta n_C}{c} = \frac{\Delta n_D}{d}.$$
<p>Questa è la relazione universale che governa l'intera stechiometria. Ogni volta che devi passare dalla quantità di una sostanza $A$ alla quantità di una sostanza $B$ in una reazione, esiste un'unica strada sicura a <strong>4 passi</strong>:</p>
<ol>
  <li><strong>Scrivi e bilancia</strong> l'equazione chimica (controllando che non sia già bilanciata in modo incompleto nel testo!).</li>
  <li><strong>Converti il dato noto in moli</strong> ($n_A = m_A / M_A$, oppure $n_A = V_A / 22{,}4$ se gas in STP).</li>
  <li><strong>Applica il rapporto molare</strong> per trovare le moli della sostanza incognita: $n_B = n_A \cdot \dfrac{\text{coeff. } B}{\text{coeff. } A}$.</li>
  <li><strong>Converti le moli nella grandezza richiesta</strong> ($m_B = n_B \cdot M_B$, oppure $V_B = n_B \cdot 22{,}4$ se gas in STP, oppure $N_B = n_B \cdot N_A$).</li>
</ol>

<h3>2. Stechiometria volumetrica dei gas (scorciatoia d'oro TOLC-I)</h3>
<p>Se due o più specie nella reazione sono <strong>allo stato gassoso</strong> e si trovano alle <strong>stesse condizioni di temperatura e pressione</strong> (anche non STP!), per il principio di Avogadro il volume di ciascun gas è direttamente proporzionale al suo numero di moli ($V \propto n$). Di conseguenza, <strong>i coefficienti stechiometrici esprimono direttamente anche il rapporto tra i volumi dei gas!</strong></p>
<p>Esempio: in $\text{N}_2{}_{(g)} + 3\,\text{H}_2{}_{(g)} \longrightarrow 2\,\text{NH}_3{}_{(g)}$, $10\text{ L}$ di $\text{N}_2$ reagiscono esattamente con $30\text{ L}$ di $\text{H}_2$ producendo $20\text{ L}$ di $\text{NH}_3$, <em>senza bisogno di calcolare moli né usare $22{,}4\text{ L/mol}$</em>! Questa scorciatoia fa risparmiare tempo prezioso nel TOLC-I.</p>

<h3>3. Reagente limitante e reagente in eccesso</h3>
<p>Quando il testo del problema fornisce le quantità di <strong>due (o più) reagenti</strong> contemporaneamente, quasi mai essi sono mescolati nelle esatte proporzioni stechiometriche: uno si esaurisce per primo e blocca la reazione (<strong>reagente limitante</strong>, RL), mentre l'altro rimane parzialmente inutilizzato (<strong>reagente in eccesso</strong>).</p>
<p><strong>Attenzione alla trappola mortale:</strong> il reagente limitante <em>non</em> è necessariamente quello presente in massa minore, e nemmeno sempre quello con il minor numero di moli! Per individuarlo senza mai sbagliare si confronta il <strong>rapporto tra moli disponibili e coefficiente stechiometrico</strong>:</p>
$$Q_A = \frac{n_{A,\text{iniz}}}{a}, \qquad Q_B = \frac{n_{B,\text{iniz}}}{b}.$$
<p>Il reagente con il quoziente $Q$ <strong>più piccolo</strong> è il reagente limitante! È sempre e solo $Q_{\min}$ a determinare le moli massime di ciascun prodotto formate ($n_{C,\max} = c \cdot Q_{\min}$) e le moli consumate del reagente in eccesso ($\Delta n_{\text{ecc}} = b \cdot Q_{\min}$).</p>

<h3>4. Resa teorica, resa effettiva e resa percentuale</h3>
<p>Nella pratica di laboratorio quasi nessuna reazione trasforma il $100\%$ dei reagenti nel prodotto desiderato (a causa di reazioni secondarie, equilibri chimici, perdite meccaniche nei travasi o impurezze). Si definisce:</p>
<ul>
  <li><strong>Resa teorica ($R_t$):</strong> la quantità massima di prodotto calcolabile stechiometricamente dal reagente limitante assumendo conversione completa ($100\%$).</li>
  <li><strong>Resa effettiva ($R_e$):</strong> la quantità reale di prodotto effettivamente ottenuta e isolata nell'esperimento (sempre $R_e \le R_t$).</li>
  <li><strong>Resa percentuale ($R\%$):</strong> $R\% = \dfrac{R_e}{R_t} \times 100\%$ (calcolabile indifferentemente in moli o in grammi, purché numeratore e denominatore abbiano la stessa unità!).</li>
</ul>
<p>Quando il testo dichiara ad esempio «resa dell'$80\%$», ricorda due possibili domande: se cerchi il prodotto ottenuto moltiplichi la resa teorica per $0{,}80$; se conosci già il prodotto desiderato e cerchi quanto reagente iniziale serve, <em>dividi</em> per $0{,}80$ (ti serve più reagente!).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Rapporto stechiometrico (molare)</div>
  <p>Quoziente tra i coefficienti stechiometrici di due specie in un'equazione chimica bilanciata. Funge da fattore di conversione esatto tra le moli consumate o prodotte delle due specie.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Reagente limitante</div>
  <p>Il reagente che si consuma <strong>completamente per primo</strong> nel corso di una reazione chimica, determinandone l'arresto e fissando la quantità massima (resa teorica) di prodotto ottenibile. È quello che presenta il minimo valore del rapporto $n_{\text{iniz}} / \text{coeff.}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Reagente in eccesso</div>
  <p>Qualsiasi reagente presente in quantità stechiometrica superiore a quella necessaria per reagire completamente con il reagente limitante; una parte rimane inalterata al termine della reazione.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Resa percentuale ($R\%$)</div>
  <p>Rapporto percentuale tra la resa effettiva sperimentalmente ottenuta e la resa teorica massima prevista dalla stechiometria: $R\% = \dfrac{R_e}{R_t} \times 100\%$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Equazioni operative della stechiometria</div>
  <p>Per la reazione bilanciata $aA + bB \longrightarrow cC + dD$:</p>
  <ul>
    <li><strong>Estensione di reazione (avanzamento massimo $\xi_{\max}$):</strong>
      $$\xi_{\max} = \min\!\left(\frac{n_{A,0}}{a},\ \frac{n_{B,0}}{b}\right)$$</li>
    <li><strong>Tabella ICE (Inizio – Variazione – Fine) in moli:</strong>
      $$n_{A,\text{fin}} = n_{A,0} - a\,\xi_{\max}, \qquad n_{B,\text{fin}} = n_{B,0} - b\,\xi_{\max}, \qquad n_{C,\text{fin}} = n_{C,0} + c\,\xi_{\max}.$$</li>
    <li><strong>Resa percentuale:</strong> $R\% = \dfrac{n_{\text{eff}}}{n_{\text{teor}}} \times 100\% = \dfrac{m_{\text{eff}}}{m_{\text{teor}}} \times 100\%$.</li>
    <li><strong>Stechiometria tra gas a $T, P$ costanti:</strong> $\dfrac{V_A}{a} = \dfrac{V_B}{b} = \dfrac{V_C}{c}$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Tipo di problema</th>
        <th>Dati forniti</th>
        <th>Percorso consigliato</th>
        <th>Errore da evitare</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Stechiometria semplice</td>
        <td>Massa (o moli) di 1 solo reagente</td>
        <td>$m_A \xrightarrow{\div M_A} n_A \xrightarrow{\times c/a} n_C \xrightarrow{\times M_C} m_C$</td>
        <td>Fare la proporzione direttamente in grammi!</td>
      </tr>
      <tr>
        <td>Gas a $T, P$ costanti</td>
        <td>Volume di un gas $\to$ volume di un altro gas</td>
        <td>Proporzione diretta coi coefficienti: $V_C = V_A \cdot \frac{c}{a}$</td>
        <td>Applicarla a solidi o liquidi</td>
      </tr>
      <tr>
        <td>Reagente limitante</td>
        <td>Quantità di 2 o più reagenti</td>
        <td>Calcola $n_i / \text{coeff.}_i$; scegli il <strong>minimo</strong></td>
        <td>Scegliere il reagente con massa o moli minori</td>
      </tr>
      <tr>
        <td>Resa $< 100\%$</td>
        <td>Reagenti + $R\%$ (o $R_e$ e $R_t$)</td>
        <td>$m_{\text{eff}} = m_{\text{teor}} \cdot \frac{R\%}{100}$</td>
        <td>Applicare la resa alle masse dei reagenti sbagliando verso</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché la proporzione stechiometrica NON funziona direttamente in grammi?</div>
  <p>Consideriamo la sintesi dell'acqua: $2\,\text{H}_2 + \text{O}_2 \longrightarrow 2\,\text{H}_2\text{O}$. In termini di moli, $2$ moli di $\text{H}_2$ reagiscono con $1$ mole di $\text{O}_2$. Ma poiché $M(\text{H}_2) = 2\text{ g/mol}$ e $M(\text{O}_2) = 32\text{ g/mol}$, in grammi si ha:</p>
  $$m(\text{H}_2) = 2 \cdot 2 = 4\text{ g}, \qquad m(\text{O}_2) = 1 \cdot 32 = 32\text{ g}, \qquad m(\text{H}_2\text{O}) = 2 \cdot 18 = 36\text{ g}.$$
  <p>Il rapporto in massa è $4 : 32 = \mathbf{1 : 8}$, che è completamente diverso dal rapporto molare $2 : 1$! Ecco perché ogni calcolo deve <em>obbligatoriamente</em> passare attraverso le moli (tranne per i gas alla stessa $T$ e $P$, dove $V/n = RT/P$ è uguale per tutti e quindi si semplifica!).</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Verifica incrociata con Lavoisier nella tabella ICE</div>
  <p>In ogni tabella ICE correttamente risolta con avanzamento $\xi_{\max}$, la variazione totale di massa deve essere rigorosamente nulla:</p>
  $$-(a M_A + b M_B)\,\xi_{\max} + (c M_C + d M_D)\,\xi_{\max} = 0.$$
  <p>Questo fornisce un controllo aritmetico istantaneo alla fine di ogni esercizio complesso: <em>la massa totale iniziale (incluso il reagente in eccesso residuo!) deve sempre coincidere con la massa totale finale</em>.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Calcolo classico massa–moli–moli–massa</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quanti grammi di ossido di calcio ($\text{CaO}$) e quanti litri di $\text{CO}_2$ (in STP) si ottengono decomponendo termicamente $25{,}0\text{ g}$ di carbonato di calcio ($\text{CaCO}_3$)? ($A_r$: $\text{Ca}=40,\ \text{C}=12,\ \text{O}=16$.)</p>
    <ol class="step-list">
      <li><strong>Equazione bilanciata:</strong> $\text{CaCO}_3{}_{(s)} \xrightarrow{\Delta} \text{CaO}_{(s)} + \text{CO}_2{}_{(g)}$ (rapporti $1 : 1 : 1$).</li>
      <li><strong>Moli del reagente noto:</strong> $M(\text{CaCO}_3) = 40 + 12 + 48 = 100\text{ g/mol}$. Quindi:
      $$n(\text{CaCO}_3) = \frac{25{,}0}{100} = \mathbf{0{,}250\text{ mol}}.$$</li>
      <li><strong>Rapporti molari:</strong> $n(\text{CaO}) = 0{,}250\text{ mol}$ e $n(\text{CO}_2) = 0{,}250\text{ mol}$.</li>
      <li><strong>Conversione finale:</strong>
        <ul>
          <li>$M(\text{CaO}) = 40 + 16 = 56\text{ g/mol} \implies m(\text{CaO}) = 0{,}250 \cdot 56 = \mathbf{14{,}0\text{ g}}$.</li>
          <li>$V(\text{CO}_2\text{ in STP}) = 0{,}250 \cdot 22{,}4 = \mathbf{5{,}60\text{ L}}$.</li>
        </ul>
      </li>
      <li><em>Verifica Lavoisier:</em> $m(\text{CO}_2) = 0{,}250 \cdot 44 = 11{,}0\text{ g}$; infatti $14{,}0 + 11{,}0 = 25{,}0\text{ g}$. Esatto!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Reagente limitante, eccesso residuo e resa percentuale</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Si fanno reagire $14{,}0\text{ g}$ di $\text{N}_2$ ($M=28$) con $4{,}0\text{ g}$ di $\text{H}_2$ ($M=2$) secondo la reazione: $\text{N}_2 + 3\,\text{H}_2 \longrightarrow 2\,\text{NH}_3$ ($M=17$). Determina: (a) il reagente limitante; (b) la resa teorica di $\text{NH}_3$ in grammi; (c) i grammi di reagente in eccesso rimasti; (d) la resa effettiva se la resa percentuale è del $75\%$.</p>
    <ol class="step-list">
      <li><strong>Moli iniziali:</strong> $n(\text{N}_2) = 14{,}0 / 28 = 0{,}50\text{ mol}$; $n(\text{H}_2) = 4{,}0 / 2 = 2{,}00\text{ mol}$.</li>
      <li><strong>Quozienti per individuare il reagente limitante:</strong>
      $$Q_{\text{N}_2} = \frac{0{,}50}{1} = \mathbf{0{,}50}, \qquad Q_{\text{H}_2} = \frac{2{,}00}{3} \approx 0{,}667.$$
      Il minimo è $Q_{\text{N}_2} = 0{,}50$: dunque <strong>$\text{N}_2$ è il reagente limitante</strong> (anche se pesava molto di più dell'idrogeno!).</li>
      <li><strong>Resa teorica di $\text{NH}_3$:</strong> $n(\text{NH}_3) = 2 \cdot Q_{\min} = 2 \cdot 0{,}50 = 1{,}00\text{ mol} \implies m_{\text{teor}} = 1{,}00 \cdot 17 = \mathbf{17{,}0\text{ g}}$.</li>
      <li><strong>Eccesso di $\text{H}_2$ rimasto:</strong> $\text{H}_2$ consumato $= 3 \cdot 0{,}50 = 1{,}50\text{ mol}$. Rimangono $2{,}00 - 1{,}50 = 0{,}50\text{ mol}$, cioè $0{,}50 \cdot 2 = \mathbf{1{,}0\text{ g}}$ di $\text{H}_2$. (Verifica: $17{,}0 + 1{,}0 = 18{,}0\text{ g} = 14{,}0 + 4{,}0\text{ g}$!)</li>
      <li><strong>Resa effettiva al $75\%$:</strong> $m_{\text{eff}} = 17{,}0 \cdot 0{,}75 = \mathbf{12{,}75\text{ g}}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Stechiometria volumetrica dei gas con reagente limitante</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un reattore a $T$ e $P$ costanti si introducono $10\text{ L}$ di propano ($\text{C}_3\text{H}_8{}_{(g)}$) e $40\text{ L}$ di ossigeno ($\text{O}_2{}_{(g)}$). Avviene la combustione completa: $\text{C}_3\text{H}_8{}_{(g)} + 5\,\text{O}_2{}_{(g)} \longrightarrow 3\,\text{CO}_2{}_{(g)} + 4\,\text{H}_2\text{O}_{(g)}$. Quale volume di $\text{CO}_2$ si forma e quale volume totale di gas resta nel reattore a fine reazione?</p>
    <ol class="step-list">
      <li>Essendo tutti gas a $T, P$ costanti, possiamo applicare il criterio del reagente limitante <strong>direttamente ai volumi</strong>:
      $$Q_{\text{C}_3\text{H}_8} = \frac{10}{1} = 10, \qquad Q_{\text{O}_2} = \frac{40}{5} = \mathbf{8}.$$
      Quindi <strong>$\text{O}_2$ è il reagente limitante</strong> ($\xi_V = 8\text{ L}$)!</li>
      <li><strong>Volumi finali di ciascun gas:</strong>
        <ul>
          <li>$\text{O}_2$ residuo: $40 - 5(8) = \mathbf{0\text{ L}}$.</li>
          <li>$\text{C}_3\text{H}_8$ residuo: $10 - 1(8) = \mathbf{2\text{ L}}$.</li>
          <li>$\text{CO}_2$ formato: $3(8) = \mathbf{24\text{ L}}$.</li>
          <li>$\text{H}_2\text{O}_{(g)}$ formato: $4(8) = \mathbf{32\text{ L}}$.</li>
        </ul>
      </li>
      <li>Volume totale finale di gas: $2 + 24 + 32 = \mathbf{58\text{ L}}$ (salito da $50\text{ L}$ a $58\text{ L}$ perché $6\text{ mol}$ di gas reagenti diventano $7\text{ mol}$ di gas prodotti: $+8\text{ L}$!).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Pipeline a 4 passi della stechiometria: equazione bilanciata, moli note, rapporto molare e grandezza finale">
    <defs>
      <marker id="arr-st" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#c9d1d9"></path>
      </marker>
    </defs>

    <g font-family="system-ui, sans-serif" text-anchor="middle">
      <rect x="20" y="38" width="142" height="78" rx="8" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="1.8"></rect>
      <text x="91" y="62" font-size="11.5" font-weight="700" fill="#58a6ff">PASSO 1</text>
      <text x="91" y="81" font-size="13" font-weight="700" fill="#e6edf3">Bilancia</text>
      <text x="91" y="99" font-size="10.5" fill="#9aa4b2">aA + bB → cC + dD</text>

      <line x1="164" y1="77" x2="188" y2="77" stroke="#c9d1d9" stroke-width="2" marker-end="url(#arr-st)"></line>

      <rect x="192" y="38" width="142" height="78" rx="8" fill="rgba(57,197,207,0.16)" stroke="#39c5cf" stroke-width="1.8"></rect>
      <text x="263" y="62" font-size="11.5" font-weight="700" fill="#39c5cf">PASSO 2</text>
      <text x="263" y="81" font-size="13" font-weight="700" fill="#e6edf3">Converti in moli</text>
      <text x="263" y="99" font-size="10.5" fill="#9aa4b2">nA = m/M (o V/22,4)</text>

      <line x1="336" y1="77" x2="360" y2="77" stroke="#c9d1d9" stroke-width="2" marker-end="url(#arr-st)"></line>

      <rect x="364" y="38" width="148" height="78" rx="8" fill="rgba(227,179,65,0.16)" stroke="#e3b341" stroke-width="1.8"></rect>
      <text x="438" y="62" font-size="11.5" font-weight="700" fill="#e3b341">PASSO 3</text>
      <text x="438" y="81" font-size="13" font-weight="700" fill="#e6edf3">Rapporto molare</text>
      <text x="438" y="99" font-size="10.5" fill="#9aa4b2">nC = nA · (c / a)</text>

      <line x1="514" y1="77" x2="538" y2="77" stroke="#c9d1d9" stroke-width="2" marker-end="url(#arr-st)"></line>

      <rect x="542" y="38" width="156" height="78" rx="8" fill="rgba(63,185,80,0.18)" stroke="#3fb950" stroke-width="2"></rect>
      <text x="620" y="62" font-size="11.5" font-weight="700" fill="#3fb950">PASSO 4</text>
      <text x="620" y="81" font-size="13" font-weight="700" fill="#e6edf3">Converti + Resa</text>
      <text x="620" y="99" font-size="10.5" fill="#9aa4b2">mC = nC · MC (· R%/100)</text>
    </g>

    <text x="360" y="22" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Algoritmo universale per ogni problema stechiometrico</text>
    <text x="360" y="139" font-family="system-ui, sans-serif" font-size="11" fill="#f78166" text-anchor="middle">Se conosci 2 reagenti: prima del Passo 3 scegli il minimo di nᵢ / coeffᵢ (reagente limitante)!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Flusso operativo in 4 passi: passare sempre per le moli impedisce il classico errore di applicare i coefficienti stechiometrici direttamente ai grammi.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 185" width="720" height="185" role="img" aria-label="Diagramma a barre del reagente limitante per N2 + 3 H2 -> 2 NH3 con 0,5 mol N2 e 2,0 mol H2">
    <rect x="20" y="16" width="680" height="153" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="360" y="39" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Esempio visivo di Reagente Limitante: N₂ + 3 H₂ → 2 NH₃</text>

    <!-- N2 bar -->
    <text x="155" y="75" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="end">N₂ (0,50 mol)</text>
    <rect x="170" y="57" width="120" height="26" rx="4" fill="rgba(88,166,255,0.35)" stroke="#58a6ff" stroke-width="1.6"></rect>
    <text x="230" y="75" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">Consumato (100%)</text>
    <text x="304" y="75" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166">← LIMITANTE (0,50 / 1 = 0,50)</text>

    <!-- H2 bar -->
    <text x="155" y="114" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="end">H₂ (2,00 mol)</text>
    <rect x="170" y="96" width="300" height="26" rx="4" fill="rgba(57,197,207,0.32)" stroke="#39c5cf" stroke-width="1.6"></rect>
    <text x="320" y="114" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">Consumato: 1,50 mol (3 × 0,50)</text>
    <rect x="470" y="96" width="100" height="26" rx="4" fill="rgba(227,179,65,0.22)" stroke="#e3b341" stroke-width="1.6" stroke-dasharray="4,2"></rect>
    <text x="520" y="114" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#e3b341" text-anchor="middle">Eccesso: 0,50</text>

    <!-- NH3 bar -->
    <text x="155" y="150" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#3fb950" text-anchor="end">NH₃ prodotta</text>
    <rect x="170" y="132" width="200" height="26" rx="4" fill="rgba(63,185,80,0.32)" stroke="#3fb950" stroke-width="1.6"></rect>
    <text x="270" y="150" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">1,00 mol (17,0 g teorici)</text>
    <text x="385" y="150" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">(2 × 0,50 mol)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Bilancio molare dell'Esempio 2: pur essendoci quattro volte più moli di $\text{H}_2$ ($2{,}00$) rispetto a $\text{N}_2$ ($0{,}50$), il rapporto stechiometrico $1:3$ rende $\text{N}_2$ il reagente limitante e lascia $0{,}50\text{ mol}$ di $\text{H}_2$ non reagito.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare i coefficienti stechiometrici direttamente sui grammi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «In $2\,\text{H}_2 + \text{O}_2 \to 2\,\text{H}_2\text{O}$, da $10\text{ g}$ di $\text{H}_2$ si ottengono $10\text{ g}$ di $\text{H}_2\text{O}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le molecole hanno masse molari diversissime ($2\text{ g/mol}$ vs $18\text{ g/mol}$)! $10\text{ g}$ di $\text{H}_2$ sono $5\text{ mol}$, che producono $5\text{ mol}$ di acqua, cioè $5 \cdot 18 = \mathbf{90\text{ g}}$ di $\text{H}_2\text{O}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> converti <em>sempre</em> i grammi in moli prima di applicare il rapporto tra i coefficienti.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Identificare il reagente limitante come quello in quantità (moli o grammi) minore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se reagiscono $2\text{ mol}$ di $\text{A}$ e $3\text{ mol}$ di $\text{B}$ nella reazione $\text{A} + 2\,\text{B} \to \text{C}$, allora $\text{A}$ è il limitante perché $2 < 3$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ogni mole di $\text{A}$ consuma <em>due</em> moli di $\text{B}$! Per consumare $2\text{ mol}$ di $\text{A}$ servirebbero $4\text{ mol}$ di $\text{B}$, ma ne abbiamo solo $3$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dividi sempre le moli iniziali per il coefficiente stechiometrico: $2/1 = 2$ vs $3/2 = \mathbf{1{,}5} \implies$ il limitante è <strong>$\text{B}$</strong>!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare di verificare che l'equazione sia bilanciata prima dei calcoli</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> leggere un'equazione scritta nel testo come $\text{N}_2 + \text{H}_2 \to \text{NH}_3$ e assumere rapporti $1:1:1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nei quesiti TOLC-I le equazioni sono spesso fornite <em>da bilanciare</em> (esplicitamente o implicitamente).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> come Passo 1 conta sempre gli atomi su entrambi i lati della freccia.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Moltiplicare per la resa percentuale quando il problema chiede il reagente necessario</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Per produrre $80\text{ g}$ reali con resa $80\%$, mi bastano reagenti per $80 \cdot 0{,}80 = 64\text{ g}$ teorici».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se il processo perde il $20\%$, partendo da $64\text{ g}$ teorici ne otterresti solo $51{,}2\text{ g}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa la formula $R_e = R_t \cdot \dfrac{R\%}{100} \implies R_t = \dfrac{R_e}{R\%/100} = \dfrac{80}{0{,}80} = \mathbf{100\text{ g}}$ teorici.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Algoritmo in 4 passi:</strong> (1) bilancia l'equazione; (2) converti il dato in moli; (3) applica il rapporto molare $n_C = n_A \cdot (c/a)$; (4) riconverti nella grandezza richiesta.</li>
    <li><strong>Gas a $T, P$ costanti:</strong> i coefficienti stechiometrici valgono direttamente come rapporti di <strong>volume</strong> ($V \propto n$).</li>
    <li><strong>Reagente limitante:</strong> è quello con il valore minimo di $Q = \dfrac{n_{\text{iniz}}}{\text{coeff.}}$; controlla sempre sia le rese massime sia il residuo dell'eccesso.</li>
    <li><strong>Resa percentuale:</strong> $R\% = \dfrac{R_e}{R_t} \times 100\%$. Controlla sempre che $R_e \le R_t$!</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Data la reazione bilanciata $\text{CH}_4 + 2\,\text{O}_2 \longrightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}$, quante moli di $\text{O}_2$ servono per bruciare completamente $3{,}5\text{ mol}$ di $\text{CH}_4$, e quanti grammi di $\text{CO}_2$ ($M=44\text{ g/mol}$) si formano?</p>`,
      answer: String.raw`$7{,}0\text{ mol}$ di $\text{O}_2$ e $154\text{ g}$ di $\text{CO}_2$.`,
      solution: String.raw`
<ol>
  <li><strong>Moli di $\text{O}_2$:</strong> rapporto $\text{O}_2:\text{CH}_4 = 2:1 \implies n(\text{O}_2) = 2 \cdot 3{,}5 = \mathbf{7{,}0\text{ mol}}$.</li>
  <li><strong>Moli di $\text{CO}_2$:</strong> rapporto $\text{CO}_2:\text{CH}_4 = 1:1 \implies n(\text{CO}_2) = 3{,}5\text{ mol}$.</li>
  <li><strong>Massa di $\text{CO}_2$:</strong> $m(\text{CO}_2) = 3{,}5 \cdot 44 = \mathbf{154\text{ g}}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>In un processo chimico la resa teorica calcolata è $40{,}0\text{ g}$ di prodotto, ma in laboratorio se ne raccolgono effettivamente $34{,}0\text{ g}$. Qual è la resa percentuale della reazione?</p>`,
      answer: String.raw`$85{,}0\%$.`,
      solution: String.raw`
$$R\% = \frac{R_e}{R_t} \times 100\% = \frac{34{,}0}{40{,}0} \times 100\% = 0{,}85 \times 100\% = \mathbf{85{,}0\%}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Si fanno reagire $5{,}4\text{ g}$ di alluminio ($\text{Al}, M=27$) con $0{,}40\text{ mol}$ di $\text{HCl}$ secondo la reazione <em>da bilanciare</em>: $\text{Al}_{(s)} + \text{HCl}_{(aq)} \longrightarrow \text{AlCl}_3{}_{(aq)} + \text{H}_2{}_{(g)}$. Determina il reagente limitante, il volume di $\text{H}_2$ prodotto in condizioni STP e le moli di reagente in eccesso rimaste.</p>`,
      answer: String.raw`Limitante: $\text{HCl}$; $V(\text{H}_2) = 4{,}48\text{ L}$; eccesso: $0{,}067\text{ mol}$ di $\text{Al}$ ($\approx 1{,}8\text{ g}$).`,
      solution: String.raw`
<ol>
  <li><strong>Equazione bilanciata:</strong> $2\,\text{Al} + 6\,\text{HCl} \longrightarrow 2\,\text{AlCl}_3 + 3\,\text{H}_2$.</li>
  <li><strong>Moli iniziali:</strong> $n(\text{Al}) = 5{,}4 / 27 = 0{,}20\text{ mol}$; $n(\text{HCl}) = 0{,}40\text{ mol}$.</li>
  <li><strong>Confronto quozienti:</strong>
  $$Q_{\text{Al}} = \frac{0{,}20}{2} = 0{,}10, \qquad Q_{\text{HCl}} = \frac{0{,}40}{6} \approx \mathbf{0{,}0667}.$$
  Quindi <strong>$\text{HCl}$ è il reagente limitante</strong>!</li>
  <li><strong>Volume di $\text{H}_2$ in STP:</strong> $n(\text{H}_2) = 3 \cdot Q_{\min} = 3 \cdot \frac{0{,}40}{6} = 0{,}20\text{ mol} \implies V(\text{H}_2) = 0{,}20 \cdot 22{,}4 = \mathbf{4{,}48\text{ L}}$.</li>
  <li><strong>Eccesso di $\text{Al}$:</strong> consumato $= 2 \cdot \frac{0{,}40}{6} = \frac{2}{15} \approx 0{,}133\text{ mol}$. Rimangono $0{,}200 - 0{,}133 = \mathbf{0{,}067\text{ mol}}$ (circa $1{,}8\text{ g}$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una fabbrica desidera ottenere $170\text{ kg}$ effettivi di ammoniaca ($\text{NH}_3, M=17\text{ g/mol}$) tramite la sintesi $\text{N}_2 + 3\,\text{H}_2 \longrightarrow 2\,\text{NH}_3$, la cui resa percentuale effettiva è dell'$80\%$. Quanti chilogrammi di $\text{N}_2$ ($M=28$) sono necessari come minimo (supponendo $\text{H}_2$ in eccesso)?</p>`,
      answer: String.raw`$175\text{ kg}$ di $\text{N}_2$.`,
      solution: String.raw`
<ol>
  <li><strong>Resa teorica necessaria per ottenere $170\text{ kg}$ all'$80\%$:</strong>
  $$m_{\text{teor}}(\text{NH}_3) = \frac{170\text{ kg}}{0{,}80} = \mathbf{212{,}5\text{ kg}} = 212\,500\text{ g}.$$</li>
  <li><strong>Moli (o kmol) teoriche di $\text{NH}_3$:</strong> $n(\text{NH}_3) = \dfrac{212{,}5\text{ kg}}{17\text{ kg/kmol}} = 12{,}5\text{ kmol}$.</li>
  <li><strong>Moli di $\text{N}_2$ richieste:</strong> rapporto $\text{N}_2:\text{NH}_3 = 1:2 \implies n(\text{N}_2) = \dfrac{12{,}5}{2} = 6{,}25\text{ kmol}$.</li>
  <li><strong>Massa di $\text{N}_2$:</strong> $m(\text{N}_2) = 6{,}25 \cdot 28 = \mathbf{175\text{ kg}}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Considera la reazione bilanciata $2\,\text{CO}_{(g)} + \text{O}_2{}_{(g)} \longrightarrow 2\,\text{CO}_2{}_{(g)}$. Facendo reagire $6\text{ L}$ di $\text{CO}$ con $6\text{ L}$ di $\text{O}_2$ alle stesse condizioni di temperatura e pressione, quale composizione gassosa si trova nel recipiente a reazione completa?</p>`,
      options: [
        { label: "A", text: String.raw`$6\text{ L}$ di $\text{CO}_2$ e $3\text{ L}$ di $\text{O}_2$` },
        { label: "B", text: String.raw`$6\text{ L}$ di $\text{CO}_2$ e $0\text{ L}$ di altri gas` },
        { label: "C", text: String.raw`$12\text{ L}$ di $\text{CO}_2$ e $0\text{ L}$ di altri gas` },
        { label: "D", text: String.raw`$3\text{ L}$ di $\text{CO}_2$ e $3\text{ L}$ di $\text{CO}$` },
        { label: "E", text: String.raw`$6\text{ L}$ di $\text{CO}_2$ e $3\text{ L}$ di $\text{CO}$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Essendo tutti gas alle stesse $T$ e $P$, lavoriamo direttamente con i volumi:</p>
<ul>
  <li>$Q_{\text{CO}} = 6/2 = \mathbf{3}$; $Q_{\text{O}_2} = 6/1 = 6$. Il reagente limitante è <strong>$\text{CO}$</strong> ($\xi_V = 3\text{ L}$).</li>
  <li>$\text{CO}$ residuo $= 6 - 2(3) = 0\text{ L}$.</li>
  <li>$\text{O}_2$ consumato $= 1(3) = 3\text{ L} \implies$ residuo $= 6 - 3 = \mathbf{3\text{ L}}$.</li>
  <li>$\text{CO}_2$ prodotto $= 2(3) = \mathbf{6\text{ L}}$.</li>
</ul>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> dimentica i $3\text{ L}$ di $\text{O}_2$ non reagito rimasti nel recipiente.</li>
    <li><strong>C:</strong> somma erroneamente i volumi dei reagenti ($6+6=12\text{ L}$).</li>
    <li><strong>D ed E:</strong> scambiano $\text{O}_2$ per il reagente limitante o sbagliano il rapporto $2:1$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nella reazione $2\,\text{H}_2 + \text{O}_2 \longrightarrow 2\,\text{H}_2\text{O}$, si mescolano $8\text{ g}$ di $\text{H}_2$ ($M=2$) con $32\text{ g}$ di $\text{O}_2$ ($M=32$). Quanti grammi di acqua ($M=18$) si formano al massimo?</p>`,
      options: [
        { label: "A", text: String.raw`$18\text{ g}$` },
        { label: "B", text: String.raw`$36\text{ g}$` },
        { label: "C", text: String.raw`$40\text{ g}$` },
        { label: "D", text: String.raw`$54\text{ g}$` },
        { label: "E", text: String.raw`$72\text{ g}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<ol>
  <li><strong>Moli iniziali:</strong> $n(\text{H}_2) = 8 / 2 = 4{,}0\text{ mol}$; $n(\text{O}_2) = 32 / 32 = 1{,}0\text{ mol}$.</li>
  <li><strong>Reagente limitante:</strong> $Q_{\text{H}_2} = 4/2 = 2$; $Q_{\text{O}_2} = 1/1 = \mathbf{1}$. È <strong>$\text{O}_2$</strong> (anche se pesava $4$ volte più di $\text{H}_2$!).</li>
  <li><strong>Acqua prodotta:</strong> $n(\text{H}_2\text{O}) = 2 \cdot 1{,}0 = 2{,}0\text{ mol} \implies m(\text{H}_2\text{O}) = 2{,}0 \cdot 18 = \mathbf{36\text{ g}}$.</li>
  <li>Restano non reagiti $4\text{ g}$ di $\text{H}_2$ ($2\text{ mol}$).</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($40\text{ g}$):</strong> trappola di chi somma semplicemente $8 + 32 = 40\text{ g}$ assumendo che entrambi reagiscano del tutto.</li>
    <li><strong>E ($72\text{ g}$):</strong> usa $\text{H}_2$ come reagente limitante perché $8\text{ g} < 32\text{ g}$ ($4\text{ mol}\cdot 18 = 72\text{ g}$)!</li>
    <li><strong>A ($18\text{ g}$):</strong> dimentica il coefficiente $2$ davanti a $\text{H}_2\text{O}$.</li>
  </ul>
</div>
`
    }
  ]
};
