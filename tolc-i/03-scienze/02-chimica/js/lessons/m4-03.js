window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-03"] = {
  id: "m4-03",
  sections: {
    intro: String.raw`
<p>Questa lezione traduce la teoria acido-base (lezione 4.2) in una misura numerica immediata e universale: il <strong>pH</strong>. Nel TOLC-I i quesiti sulla <strong>scala del pH</strong>, sulle variazioni logaritmiche in fattori di $10$ e sui calcoli di pH di <strong>acidi forti, basi forti, diluizioni e neutralizzazioni</strong> sono un grande classico ad altissima frequenza.</p>
<p>Grazie alle proprietà di base del logaritmo in base $10$, potrai risolvere quasi tutti i problemi d'esame <em>a mente e in pochi secondi</em> senza mai usare la calcolatrice.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Comprendere l'<strong>autoionizzazione dell'acqua</strong> e il significato della costante $K_w = [\text{H}_3\text{O}^+][\text{OH}^-] = 1{,}0 \times 10^{-14}$ a $25\,^\circ\text{C}$.</li>
  <li>Usare con sicurezza le definizioni <strong>$\text{pH} = -\log_{10}[\text{H}_3\text{O}^+]$</strong>, <strong>$\text{pOH} = -\log_{10}[\text{OH}^-]$</strong> e la relazione <strong>$\text{pH} + \text{pOH} = 14$</strong>.</li>
  <li>Interpretare la natura <strong>logaritmica</strong> della scala del pH ($1$ unità di pH = fattore $10$ in $[\text{H}_3\text{O}^+]$; $2$ unità = fattore $100$).</li>
  <li>Calcolare il pH di soluzioni di <strong>acidi forti</strong> (anche diprotici come $\text{H}_2\text{SO}_4$), <strong>basi forti</strong> (anche $\text{Ca(OH)}_2$), <strong>diluizioni</strong> e miscele di <strong>neutralizzazione</strong>.</li>
  <li>Conoscere il comportamento dei principali <strong>indicatori acido-base</strong> (cartina tornasole, fenolftaleina, metilarancio).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m3-03">3.3</a> e <a href="#lesson/m4-01">4.1</a> occorrono molarità e diluizione ($C_1 V_1 = C_2 V_2$); da <a href="#lesson/m4-02">4.2</a> il riconoscimento di acidi e basi forti. Dalla matematica è essenziale ricordare che $\log_{10}(10^a) = a$ e $\log_{10}(a \cdot b) = \log_{10}a + \log_{10}b$.</p>
`,
    theory: String.raw`
<h3>1. L'autoionizzazione dell'acqua e il prodotto ionico $K_w$</h3>
<p>Anche l'acqua purissima (distillata) subisce in piccolissima misura una reazione spontanea chiamata <strong>autoionizzazione (autoprotolisi)</strong>: una molecola d'acqua cede un protone a una molecola vicina:</p>
$$\text{H}_2\text{O}_{(l)} + \text{H}_2\text{O}_{(l)} \rightleftharpoons \text{H}_3\text{O}^+_{(aq)} + \text{OH}^-_{(aq)}.$$
<p>Sperimentalmente, a <strong>$25\,^\circ\text{C}$</strong>, nell'acqua pura le concentrazioni dei due ioni risultano esattamente uguali e pari a $[\text{H}_3\text{O}^+] = [\text{OH}^-] = \mathbf{1{,}0 \times 10^{-7}\text{ M}}$. Il loro prodotto definisce la costante di equilibrio chiamata <strong>prodotto ionico dell'acqua ($K_w$)</strong>:</p>
$$K_w = [\text{H}_3\text{O}^+][\text{OH}^-] = 1{,}0 \times 10^{-14} \quad (\text{a } 25\,^\circ\text{C}).$$
<p>Questa uguaglianza vale in <strong>qualsiasi soluzione acquosa diluita a $25\,^\circ\text{C}$</strong> (acida, neutra o basica!): se aggiungiamo un acido, $[\text{H}_3\text{O}^+]$ cresce e, per mantenere costante il prodotto $K_w$, $[\text{OH}^-]$ <em>deve diminuire</em> in modo inversamente proporzionale. Si noti che $K_w$ aumenta leggermente al crescere della temperatura (perché l'autoionizzazione è endotermica), spostando leggermente il pH della neutralità sotto $7$ ad alte temperature (es. $\text{pH} \approx 6{,}1$ a $100\,^\circ\text{C}$, pur restando l'acqua rigorosamente <em>neutra</em> poiché $[\text{H}_3\text{O}^+] = [\text{OH}^-]$!).</p>

<h3>2. Definizione logaritmica di pH e pOH</h3>
<p>Lavorare con potenze negative scomode come $3{,}2 \times 10^{-9}\text{ M}$ è poco pratico. Nel 1909 Søren Sørensen introdusse l'operatore matematico $\text{p} = -\log_{10}(\cdot)$, definendo:</p>
<ul>
  <li><strong>$\text{pH} = -\log_{10}[\text{H}_3\text{O}^+]$</strong> (formula inversa: $[\text{H}_3\text{O}^+] = 10^{-\text{pH}}$).</li>
  <li><strong>$\text{pOH} = -\log_{10}[\text{OH}^-]$</strong> (formula inversa: $[\text{OH}^-] = 10^{-\text{pOH}}$).</li>
</ul>
<p>Applicando $-\log_{10}$ a entrambi i membri di $[\text{H}_3\text{O}^+][\text{OH}^-] = 10^{-14}$ si ottiene la celeberrima relazione additiva (a $25\,^\circ\text{C}$): <strong>$\text{pH} + \text{pOH} = 14$</strong>.</p>

<h3>3. La scala del pH ($0$–$14$) e il suo significato logaritmico</h3>
<p>A $25\,^\circ\text{C}$ la scala usuale va da $0$ a $14$ (anche se soluzioni ultraconcentrate di acidi/basi forti possono avere pH leggermente negativo o maggiore di $14$!):</p>
<ul>
  <li><strong>Soluzione acida:</strong> $[\text{H}_3\text{O}^+] > 10^{-7}\text{ M} \iff \mathbf{\text{pH} < 7}$ (e $\text{pOH} > 7$).</li>
  <li><strong>Soluzione neutra:</strong> $[\text{H}_3\text{O}^+] = [\text{OH}^-] = 10^{-7}\text{ M} \iff \mathbf{\text{pH} = 7}$ (e $\text{pOH} = 7$).</li>
  <li><strong>Soluzione basica (alcalina):</strong> $[\text{H}_3\text{O}^+] < 10^{-7}\text{ M} \iff \mathbf{\text{pH} > 7}$ (e $\text{pOH} < 7$).</li>
</ul>
<p><strong>Cruciale per il TOLC-I:</strong> la scala è <strong>logaritmica e decrescente</strong>! Più il pH è <em>basso</em>, più la soluzione è <em>acida</em>. Inoltre, una variazione di <strong>$\Delta\text{pH} = 1$</strong> corrisponde a un fattore <strong>$10$</strong> in $[\text{H}_3\text{O}^+]$; una variazione di <strong>$\Delta\text{pH} = n$</strong> corrisponde a un fattore <strong>$10^n$</strong> (es. $\text{pH}=2$ è $10^3 = 1000$ volte più acido di $\text{pH}=5$, non $2{,}5$ volte!).</p>

<h3>4. Calcoli rapidi di pH: acidi forti, basi forti, diluizioni e neutralizzazioni</h3>
<ul>
  <li><strong>Acido forte monoprotico ($\text{HCl, HNO}_3, \text{HBr, HI, HClO}_4$):</strong> dissociazione $100\% \implies [\text{H}_3\text{O}^+] = C_a$, quindi $\text{pH} = -\log_{10}(C_a)$.</li>
  <li><strong>Base forte monovalente ($\text{NaOH, KOH, LiOH}$):</strong> $[\text{OH}^-] = C_b \implies \text{pOH} = -\log_{10}(C_b) \implies \mathbf{\text{pH} = 14 - \text{pOH}}$.</li>
  <li><strong>Specie diprotiche/bivalenti forti (es. $\text{Ca(OH)}_2, \text{Ba(OH)}_2, \text{H}_2\text{SO}_4$ approssimato in test):</strong> attenzione al fattore $2$! Per $\text{Ca(OH)}_2$ vale sempre $[\text{OH}^-] = 2 C_b$. (Per $\text{H}_2\text{SO}_4$ la prima dissociazione è completa e la seconda è forte solo a bassa concentrazione, ma nei quesiti scolastici semplificati del TOLC-I si assume spesso $[\text{H}^+] \approx 2 C_a$ se indicato nel testo.)</li>
  <li><strong>Diluizione di un acido forte di un fattore $10^n$:</strong> il pH <em>aumenta</em> di $n$ unità (avvicinandosi a $7$!). <em>Trappola famosa:</em> diluendo $1000$ volte $\text{HCl}\ 10^{-6}\text{ M}$ il pH non diventa $9$, ma tende a $\mathbf{7}$ (appena sotto: $6{,}996$), perché un acido non può mai diventare basico aggiungendo acqua neutra!</li>
  <li><strong>Neutralizzazione acido forte + base forte:</strong> calcola sempre le <strong>moli</strong> di $\text{H}^+$ e le <strong>moli</strong> di $\text{OH}^-$; sottrai il minore dal maggiore; dividi le moli in eccesso per il <strong>volume totale finale</strong> ($V_1 + V_2$) e calcola poi il pH (o pOH).</li>
</ul>

<h3>5. Indicatori acido-base</h3>
<p>Un <strong>indicatore</strong> è un acido o base organica debole la cui forma protonata ($\text{HIn}$) e forma deprotonata ($\text{In}^-$) hanno colori diversi; cambia colore in un ristretto intervallo di pH (<em>intervallo di viraggio</em>). I tre indicatori più citati nel TOLC-I sono:</p>
<ul>
  <li><strong>Cartina tornasole:</strong> rossa in ambiente acido ($<5$), blu in ambiente basico ($>8$).</li>
  <li><strong>Fenolftaleina:</strong> <strong>incolore</strong> in ambiente acido e neutro ($<8{,}2$), <strong>rosa/fucsia</strong> in ambiente basico ($>10$).</li>
  <li><strong>Metilarancio:</strong> rosso in ambiente molto acido ($<3{,}1$), giallo in ambiente neutro/basico ($>4{,}4$).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Prodotto ionico dell'acqua ($K_w$)</div>
  <p>Costante di equilibrio dell'autoionizzazione dell'acqua: $K_w = [\text{H}_3\text{O}^+][\text{OH}^-]$. A $25\,^\circ\text{C}$ vale esattamente <strong>$1{,}0 \times 10^{-14}\text{ M}^2$</strong>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — pH e pOH</div>
  <p>Si definiscono $\text{pH} = -\log_{10}[\text{H}_3\text{O}^+]$ e $\text{pOH} = -\log_{10}[\text{OH}^-]$, dove le concentrazioni molari devono essere espresse in $\text{mol/L}$ ($\text{M}$). Sono grandezze adimensionali.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Punto di equivalenza</div>
  <p>Nella titolazione acido-base, il punto in cui il numero di moli di $\text{H}^+$ ceduti dall'acido uguaglia esattamente il numero di moli di $\text{OH}^-$ ceduti dalla base ($n_{\text{H}^+} = n_{\text{OH}^-}$). Tra acido forte e base forte cade esattamente a $\text{pH} = 7$ (a $25\,^\circ\text{C}$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Tutte le formule essenziali del pH (a $25\,^\circ\text{C}$)</div>
  $$\text{pH} = -\log_{10}[\text{H}_3\text{O}^+] \qquad\quad [\text{H}_3\text{O}^+] = 10^{-\text{pH}}$$
  $$\text{pOH} = -\log_{10}[\text{OH}^-] \qquad\quad [\text{OH}^-] = 10^{-\text{pOH}}$$
  $$[\text{H}_3\text{O}^+][\text{OH}^-] = 10^{-14} \qquad\quad \text{pH} + \text{pOH} = 14$$
  <p><strong>Stima rapida senza calcolatrice:</strong> se $[\text{H}_3\text{O}^+] = a \times 10^{-n}$ con $1 < a < 10$, allora:</p>
  $$\text{pH} = n - \log_{10}(a) \qquad \Longrightarrow \qquad \mathbf{n - 1 < \text{pH} < n}.$$
  <p><em>Valori utili:</em> $\log_{10}2 \approx 0{,}30$; $\log_{10}3 \approx 0{,}48$; $\log_{10}5 \approx 0{,}70$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>$\text{pH}$</th>
        <th>$[\text{H}_3\text{O}^+]\ (\text{M})$</th>
        <th>$[\text{OH}^-]\ (\text{M})$</th>
        <th>$\text{pOH}$</th>
        <th>Ambiente</th>
        <th>Esempio comune</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$0$</td>
        <td>$10^0 = 1$</td>
        <td>$10^{-14}$</td>
        <td>$14$</td>
        <td>Fortemente acido</td>
        <td>$\text{HCl}\ 1\text{ M}$</td>
      </tr>
      <tr>
        <td>$2$</td>
        <td>$10^{-2}$</td>
        <td>$10^{-12}$</td>
        <td>$12$</td>
        <td>Acido</td>
        <td>Succo gastrico / limone</td>
      </tr>
      <tr>
        <td>$5$</td>
        <td>$10^{-5}$</td>
        <td>$10^{-9}$</td>
        <td>$9$</td>
        <td>Debolmente acido</td>
        <td>Caffè / pioggia naturale ($5{,}6$)</td>
      </tr>
      <tr>
        <td><strong>$7$</strong></td>
        <td><strong>$10^{-7}$</strong></td>
        <td><strong>$10^{-7}$</strong></td>
        <td><strong>$7$</strong></td>
        <td><strong>Neutro</strong></td>
        <td><strong>Acqua pura a $25\,^\circ\text{C}$</strong></td>
      </tr>
      <tr>
        <td>$9$</td>
        <td>$10^{-9}$</td>
        <td>$10^{-5}$</td>
        <td>$5$</td>
        <td>Debolmente basico</td>
        <td>Soluzione di bicarbonato</td>
      </tr>
      <tr>
        <td>$12$</td>
        <td>$10^{-12}$</td>
        <td>$10^{-2}$</td>
        <td>$2$</td>
        <td>Basico</td>
        <td>Candeggina / ammoniaca</td>
      </tr>
      <tr>
        <td>$14$</td>
        <td>$10^{-14}$</td>
        <td>$10^0 = 1$</td>
        <td>$0$</td>
        <td>Fortemente basico</td>
        <td>$\text{NaOH}\ 1\text{ M}$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Derivazione di $\text{pH} + \text{pOH} = 14$ e della variazione di pH nella diluizione</div>
  <p>Partiamo dalla costante $K_w = [\text{H}_3\text{O}^+][\text{OH}^-] = 10^{-14}$ (a $25\,^\circ\text{C}$). Applichiamo $-\log_{10}$ a entrambi i membri usando la proprietà del logaritmo di un prodotto ($\log(ab) = \log a + \log b$):</p>
  $$-\log_{10}[\text{H}_3\text{O}^+] + \big(-\log_{10}[\text{OH}^-]\big) = -\log_{10}(10^{-14}) \implies \mathbf{\text{pH} + \text{pOH} = 14}.$$
  <p>Inoltre, se un acido forte viene diluito di un fattore $k$ ($[\text{H}^+]_2 = [\text{H}^+]_1 / k$), il nuovo pH (purché si resti ben al di sotto di $7$) è:</p>
  $$\text{pH}_2 = -\log_{10}\!\left(\frac{[\text{H}^+]_1}{k}\right) = -\log_{10}[\text{H}^+]_1 + \log_{10}k = \mathbf{\text{pH}_1 + \log_{10}k}.$$
  <p>In particolare, raddoppiare il volume ($k=2$) fa salire il pH di $\log_{10}2 \approx +0{,}30$; decuplicare il volume ($k=10$) lo fa salire di $+1{,}00$ unità; moltiplicare per $100$ lo fa salire di $+2{,}00$ unità.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché diluendo $\text{HCl}\ 10^{-6}\text{ M}$ di $1000$ volte il pH NON diventa $9$?</div>
  <p>Portando la concentrazione formale di $\text{HCl}$ da $10^{-6}\text{ M}$ a $10^{-9}\text{ M}$, il contributo dell'acido ($10^{-9}\text{ M}$) diventa $100$ volte <em>più piccolo</em> del contributo dell'autoionizzazione spontanea dell'acqua pura ($10^{-7}\text{ M}$)! La concentrazione reale degli ioni $\text{H}_3\text{O}^+$ si ottiene sommando i due contributi (risolvendo $[\text{H}^+]^2 - C_a[\text{H}^+] - K_w = 0$): risulta $[\text{H}^+] \approx 1{,}005 \times 10^{-7}\text{ M}$, quindi $\mathbf{\text{pH} \approx 6{,}998}$ (sempre appena acido, mai basico!).</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Calcolo diretto di pH, pOH, $[\text{H}_3\text{O}^+]$ e $[\text{OH}^-]$</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola $\text{pH}$, $\text{pOH}$, $[\text{H}_3\text{O}^+]$ e $[\text{OH}^-]$ a $25\,^\circ\text{C}$ per: (a) $\text{HNO}_3\ 0{,}001\text{ M}$; (b) $\text{Ba(OH)}_2\ 0{,}005\text{ M}$.</p>
    <ol class="step-list">
      <li><strong>(a) $\text{HNO}_3\ 10^{-3}\text{ M}$ (acido forte monoprotico):</strong>
        <ul>
          <li>$[\text{H}_3\text{O}^+] = 10^{-3}\text{ M} \implies \mathbf{\text{pH} = 3}$.</li>
          <li>$\text{pOH} = 14 - 3 = \mathbf{11} \implies [\text{OH}^-] = \mathbf{10^{-11}\text{ M}}$.</li>
        </ul>
      </li>
      <li><strong>(b) $\text{Ba(OH)}_2\ 0{,}005\text{ M}$ (base forte che libera $2\ \text{OH}^-$!):</strong>
        <ul>
          <li>$[\text{OH}^-] = 2 \cdot 0{,}005 = 0{,}010 = 10^{-2}\text{ M} \implies \mathbf{\text{pOH} = 2}$.</li>
          <li>$\text{pH} = 14 - 2 = \mathbf{12} \implies [\text{H}_3\text{O}^+] = \mathbf{10^{-12}\text{ M}}$.</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Stima del pH senza calcolatrice</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una soluzione di $\text{HCl}$ ha concentrazione $2{,}0 \times 10^{-4}\text{ M}$. Senza calcolatrice (sapendo che $\log_{10}2 \approx 0{,}30$), trova il pH e l'intervallo intero in cui cade.</p>
    <ol class="step-list">
      <li>Poiché $\text{HCl}$ è un acido forte monoprotico: $[\text{H}_3\text{O}^+] = 2{,}0 \times 10^{-4}\text{ M}$.</li>
      <li>Applichiamo le proprietà dei logaritmi:
      $$\text{pH} = -\log_{10}(2{,}0 \times 10^{-4}) = -\big(\log_{10}2 + \log_{10}10^{-4}\big) = 4 - \log_{10}2 \approx 4 - 0{,}30 = \mathbf{3{,}70}.$$</li>
      <li><em>Controllo immediato:</em> $10^{-4} < 2 \times 10^{-4} < 10^{-3} \implies 3 < \text{pH} < 4$. Essendo più vicino a $10^{-4}$ che a $10^{-3}$, il pH sta più vicino a $4$ ($3{,}70$). Perfetto!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — pH dopo miscelazione parziale tra acido forte e base forte</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Si mescolano $100\text{ mL}$ di $\text{HCl}\ 0{,}20\text{ M}$ con $100\text{ mL}$ di $\text{NaOH}\ 0{,}18\text{ M}$. Qual è il pH della soluzione risultante a $25\,^\circ\text{C}$?</p>
    <ol class="step-list">
      <li><strong>Moli (o millimoli) iniziali di $\text{H}^+$ e $\text{OH}^-$:</strong>
        <ul>
          <li>$n(\text{H}^+) = 0{,}20\text{ M} \cdot 0{,}100\text{ L} = 0{,}020\text{ mol}$ ($20\text{ mmol}$).</li>
          <li>$n(\text{OH}^-) = 0{,}18\text{ M} \cdot 0{,}100\text{ L} = 0{,}018\text{ mol}$ ($18\text{ mmol}$).</li>
        </ul>
      </li>
      <li><strong>Neutralizzazione $1:1$ e calcolo dell'eccesso:</strong> restano non neutralizzate $0{,}020 - 0{,}018 = \mathbf{0{,}002\text{ mol}}$ di $\text{H}^+$ ($2 \times 10^{-3}\text{ mol}$).</li>
      <li><strong>Divisione per il VOLUME TOTALE ($100 + 100 = 200\text{ mL} = 0{,}200\text{ L}$):</strong>
      $$[\text{H}_3\text{O}^+] = \frac{0{,}002\text{ mol}}{0{,}200\text{ L}} = 0{,}010\text{ M} = \mathbf{10^{-2}\text{ M}}.$$</li>
      <li><strong>Calcolo del pH:</strong> $\text{pH} = -\log_{10}(10^{-2}) = \mathbf{2{,}0}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 195" width="720" height="195" role="img" aria-label="Scala logaritmica del pH da 0 a 14 con colori semantici per zona acida, neutra e basica, indicatori ed esempi quotidiani">
    <defs>
      <linearGradient id="ph-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#f78166"></stop>
        <stop offset="35%" stop-color="#e3b341"></stop>
        <stop offset="50%" stop-color="#3fb950"></stop>
        <stop offset="68%" stop-color="#39c5cf"></stop>
        <stop offset="100%" stop-color="#58a6ff"></stop>
      </linearGradient>
    </defs>

    <text x="360" y="25" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Scala logaritmica del pH a 25 °C (ogni passo = fattore 10)</text>

    <!-- Gradient Bar -->
    <rect x="40" y="64" width="640" height="24" rx="12" fill="url(#ph-grad)" fill-opacity="0.72" stroke="#30363d" stroke-width="1.5"></rect>

    <!-- Zone labels above -->
    <text x="180" y="52" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">← ACIDA ([H₃O⁺] &gt; 10⁻⁷ M)</text>
    <text x="360" y="52" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">NEUTRA</text>
    <text x="540" y="52" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">BASICA ([OH⁻] &gt; 10⁻⁷ M) →</text>

    <!-- Ticks 0..14 (width 640 / 14 = 45.714 per unit) -->
    <g font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" text-anchor="middle">
      <line x1="40" y1="64" x2="40" y2="94" stroke="#e6edf3" stroke-width="1.5"></line><text x="40" y="109" fill="#f78166">0</text>
      <line x1="131" y1="64" x2="131" y2="94" stroke="#e6edf3" stroke-width="1.5"></line><text x="131" y="109" fill="#f78166">2</text>
      <line x1="223" y1="64" x2="223" y2="94" stroke="#e6edf3" stroke-width="1.5"></line><text x="223" y="109" fill="#e3b341">4</text>
      <line x1="314" y1="64" x2="314" y2="94" stroke="#e6edf3" stroke-width="1.5"></line><text x="314" y="109" fill="#e3b341">6</text>
      <line x1="360" y1="60" x2="360" y2="97" stroke="#e6edf3" stroke-width="2.5"></line><text x="360" y="111" fill="#3fb950" font-size="13">7</text>
      <line x1="406" y1="64" x2="406" y2="94" stroke="#e6edf3" stroke-width="1.5"></line><text x="406" y="109" fill="#39c5cf">8</text>
      <line x1="497" y1="64" x2="497" y2="94" stroke="#e6edf3" stroke-width="1.5"></line><text x="497" y="109" fill="#39c5cf">10</text>
      <line x1="589" y1="64" x2="589" y2="94" stroke="#e6edf3" stroke-width="1.5"></line><text x="589" y="109" fill="#58a6ff">12</text>
      <line x1="680" y1="64" x2="680" y2="94" stroke="#e6edf3" stroke-width="1.5"></line><text x="680" y="109" fill="#58a6ff">14</text>
    </g>

    <!-- Example markers -->
    <g font-family="system-ui, sans-serif" font-size="10.2" fill="#9aa4b2" text-anchor="middle">
      <text x="52" y="132">HCl 1M</text>
      <text x="131" y="132">Limone /</text><text x="131" y="144">stomaco</text>
      <text x="223" y="132">Aceto /</text><text x="223" y="144">pioggia ac.</text>
      <text x="360" y="132" fill="#3fb950" font-weight="700">H₂O pura</text><text x="360" y="144">Sangue 7,4</text>
      <text x="451" y="132">Bicarbonato</text><text x="451" y="144">(~8,5)</text>
      <text x="543" y="132">Ammoniaca</text><text x="543" y="144">(~11)</text>
      <text x="664" y="132">NaOH 1M</text>
    </g>

    <!-- pOH bar summary -->
    <rect x="40" y="159" width="640" height="24" rx="5" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="360" y="175" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">pOH = 14 − pH :   14  ···  12  ···  10  ···  8  ·  7  ·  6  ···  4  ···  2  ···  0</text>
  </svg>
  <div class="visual-caption">Figura 1 — La scala del pH e la scala complementare del pOH a $25\,^\circ\text{C}$. Sotto $7$ la soluzione è acida, a $7$ è neutra, sopra $7$ è basica.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Schema visivo dei viraggi di colore di metilarancio, tornasole e fenolftaleina lungo la scala del pH">
    <rect x="20" y="16" width="680" height="123" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="360" y="37" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Intervalli di viraggio dei principali indicatori acido-base</text>

    <!-- Metilarancio -->
    <text x="135" y="66" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="end">Metilarancio</text>
    <rect x="150" y="52" width="115" height="20" rx="3" fill="rgba(247,129,102,0.55)" stroke="#f78166" stroke-width="1"></rect>
    <text x="207" y="66" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#e6edf3" text-anchor="middle">Rosso (&lt;3,1)</text>
    <rect x="267" y="52" width="52" height="20" rx="2" fill="rgba(227,179,65,0.45)" stroke="#e3b341" stroke-width="1"></rect>
    <text x="293" y="66" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#e6edf3" text-anchor="middle">3,1–4,4</text>
    <rect x="321" y="52" width="355" height="20" rx="3" fill="rgba(227,179,65,0.22)" stroke="#e3b341" stroke-width="1"></rect>
    <text x="498" y="66" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#e3b341" text-anchor="middle">Giallo (&gt;4,4)</text>

    <!-- Tornasole -->
    <text x="135" y="94" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="end">Tornasole</text>
    <rect x="150" y="80" width="188" height="20" rx="3" fill="rgba(247,129,102,0.45)" stroke="#f78166" stroke-width="1"></rect>
    <text x="244" y="94" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#e6edf3" text-anchor="middle">Rosso (&lt;5)</text>
    <rect x="340" y="80" width="112" height="20" rx="2" fill="rgba(210,168,255,0.35)" stroke="#d2a8ff" stroke-width="1"></rect>
    <text x="396" y="94" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Viola (5–8)</text>
    <rect x="454" y="80" width="222" height="20" rx="3" fill="rgba(88,166,255,0.42)" stroke="#58a6ff" stroke-width="1"></rect>
    <text x="565" y="94" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#e6edf3" text-anchor="middle">Blu (&gt;8)</text>

    <!-- Fenolftaleina -->
    <text x="135" y="122" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="end">Fenolftaleina</text>
    <rect x="150" y="108" width="310" height="20" rx="3" fill="#0d1117" stroke="#444c56" stroke-width="1"></rect>
    <text x="305" y="122" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#9aa4b2" text-anchor="middle">Incolore (&lt;8,2)</text>
    <rect x="462" y="108" width="66" height="20" rx="2" fill="rgba(210,168,255,0.28)" stroke="#d2a8ff" stroke-width="1"></rect>
    <text x="495" y="122" font-family="system-ui, sans-serif" font-size="9" fill="#d2a8ff" text-anchor="middle">8,2–10</text>
    <rect x="530" y="108" width="146" height="20" rx="3" fill="rgba(210,168,255,0.52)" stroke="#d2a8ff" stroke-width="1"></rect>
    <text x="603" y="122" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#e6edf3" text-anchor="middle">Rosa / Fucsia (&gt;10)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Zone di viraggio dei tre indicatori acido-base più richiesti nel TOLC-I. Nota che la fenolftaleina resta <em>incolore</em> sia in ambiente acido sia a pH neutro ($7$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare $-\log_{10}[\text{OH}^-]$ direttamente come pH per una base forte</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{NaOH}\ 0{,}01\text{ M}$ ha $\text{pH} = -\log(10^{-2}) = 2$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $-\log[\text{OH}^-]$ calcola il <strong>pOH</strong>, non il pH! È impossibile che una base forte abbia un pH acido ($2$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola $\text{pOH} = 2$ e poi sottrai sempre da $14$: $\text{pH} = 14 - 2 = \mathbf{12}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Trattare il pH come una scala lineare anziché logaritmica</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Una soluzione a $\text{pH}=2$ è $2$ volte più acida di una a $\text{pH}=4$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ogni singola unità di pH corrisponde a un fattore $10$ nella concentrazione di $\text{H}_3\text{O}^+$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola $10^{\Delta\text{pH}} = 10^{4-2} = 10^2 = \mathbf{100}$ volte più acida.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Ottenere $\text{pH} > 7$ diluendo moltissimo un acido forte</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se diluisco $1000$ volte $\text{HCl}\ 10^{-6}\text{ M}$, la concentrazione diventa $10^{-9}\text{ M}$ e quindi il pH diventa $9$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> aggiungendo acqua neutra ($10^{-7}\text{ M}$ di $\text{H}^+$) non si può mai rendere una soluzione acida basica ($\text{pH}>7$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> tieni presente che a concentrazioni $\le 10^{-6}\text{ M}$ non si può trascurare l'autoionizzazione dell'acqua: il pH tende asintoticamente a <strong>$7$</strong> restando sempre leggermente $< 7$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare il coefficiente $2$ per basi bivalenti come $\text{Ca(OH)}_2$ o $\text{Ba(OH)}_2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{Ca(OH)}_2\ 0{,}005\text{ M}$ ha $[\text{OH}^-] = 0{,}005\text{ M}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ogni unità formula di $\text{Ca(OH)}_2$ si dissocia in $\text{Ca}^{2+} + \mathbf{2}\,\text{OH}^-$, raddoppiando la concentrazione degli ioni idrossido.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi sempre la dissociazione: $[\text{OH}^-] = 2 \cdot 0{,}005 = 0{,}010\text{ M} \implies \text{pOH} = 2 \implies \text{pH} = 12$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Autoionizzazione acqua ($25\,^\circ\text{C}$):</strong> $K_w = [\text{H}_3\text{O}^+][\text{OH}^-] = 10^{-14} \implies \text{pH} + \text{pOH} = 14$.</li>
    <li><strong>Definizioni:</strong> $\text{pH} = -\log_{10}[\text{H}_3\text{O}^+]$, $\text{pOH} = -\log_{10}[\text{OH}^-]$; acida ($\text{pH}<7$), neutra ($7$), basica ($>7$).</li>
    <li><strong>Scala logaritmica:</strong> $1$ unità di pH = fattore $10$ in $[\text{H}_3\text{O}^+]$; diluire di $10$ volte un acido forte fa salire il pH di $+1$ (senza mai superare $7$!).</li>
    <li><strong>Basi e acidi forti:</strong> attenzione al fattore stechiometrico ($2$ per $\text{Ba(OH)}_2$ e $\text{Ca(OH)}_2$); per le basi forti calcola prima il pOH e poi $\text{pH} = 14 - \text{pOH}$.</li>
    <li><strong>Indicatori:</strong> tornasole (rosso/blu), fenolftaleina (incolore $<8{,}2$, rosa $>10$), metilarancio (rosso $<3{,}1$, giallo $>4{,}4$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il $\text{pH}$ a $25\,^\circ\text{C}$ delle seguenti soluzioni acquose: (a) $\text{HCl}\ 1{,}0 \times 10^{-2}\text{ M}$; (b) $\text{KOH}\ 1{,}0 \times 10^{-3}\text{ M}$; (c) acqua pura; (d) una soluzione con $[\text{OH}^-] = 1{,}0 \times 10^{-9}\text{ M}$.</p>`,
      answer: String.raw`(a) $2$; (b) $11$; (c) $7$; (d) $5$.`,
      solution: String.raw`
<ol>
  <li><strong>(a):</strong> $[\text{H}_3\text{O}^+] = 10^{-2}\text{ M} \implies \mathbf{\text{pH} = 2}$.</li>
  <li><strong>(b):</strong> $[\text{OH}^-] = 10^{-3}\text{ M} \implies \text{pOH} = 3 \implies \mathbf{\text{pH} = 14 - 3 = 11}$.</li>
  <li><strong>(c):</strong> $[\text{H}_3\text{O}^+] = 10^{-7}\text{ M} \implies \mathbf{\text{pH} = 7}$.</li>
  <li><strong>(d):</strong> $[\text{OH}^-] = 10^{-9}\text{ M} \implies \text{pOH} = 9 \implies \mathbf{\text{pH} = 14 - 9 = 5}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Una soluzione $A$ ha $\text{pH} = 3$ e una soluzione $B$ ha $\text{pH} = 6$. Quante volte è più alta la concentrazione di ioni $\text{H}_3\text{O}^+$ nella soluzione $A$ rispetto alla $B$? Che colore assume la <strong>fenolftaleina</strong> aggiunta alla soluzione $A$?</p>`,
      answer: String.raw`$1000$ volte ($10^3$); la fenolftaleina resta incolore.`,
      solution: String.raw`
<ol>
  <li>$[\text{H}_3\text{O}^+]_A = 10^{-3}\text{ M}$ e $[\text{H}_3\text{O}^+]_B = 10^{-6}\text{ M}$. Il rapporto è $\dfrac{10^{-3}}{10^{-6}} = 10^3 = \mathbf{1000}$ volte.</li>
  <li>A $\text{pH} = 3$ ($< 8{,}2$) la fenolftaleina rimane completamente <strong>incolore</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Si prelevano $20\text{ mL}$ di $\text{HNO}_3\ 0{,}50\text{ M}$ e si aggiungono $980\text{ mL}$ di acqua distillata. Qual è il $\text{pH}$ finale della soluzione a $25\,^\circ\text{C}$?</p>`,
      answer: String.raw`$\text{pH} = 2{,}0$.`,
      solution: String.raw`
<ol>
  <li><strong>Volume totale finale:</strong> $V_2 = 20 + 980 = 1000\text{ mL}$ (fattore di diluizione $1000/20 = 50$).</li>
  <li><strong>Nuova molarità:</strong> $C_2 = \dfrac{C_1 V_1}{V_2} = \dfrac{0{,}50 \cdot 20}{1000} = \dfrac{10}{1000} = 0{,}010 = \mathbf{10^{-2}\text{ M}}$.</li>
  <li>Essendo $\text{HNO}_3$ acido forte monoprotico: $\text{pH} = -\log_{10}(10^{-2}) = \mathbf{2{,}0}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Quanti millilitri di $\text{NaOH}\ 0{,}20\text{ M}$ sono necessari per neutralizzare completamente $50\text{ mL}$ di $\text{H}_2\text{SO}_4\ 0{,}10\text{ M}$? Qual è il pH al punto di equivalenza?</p>`,
      answer: String.raw`$50\text{ mL}$ di $\text{NaOH}$; $\text{pH} = 7$.`,
      solution: String.raw`
<ol>
  <li>Reazione bilanciata: $\text{H}_2\text{SO}_4 + 2\,\text{NaOH} \longrightarrow \text{Na}_2\text{SO}_4 + 2\,\text{H}_2\text{O}$.</li>
  <li><strong>Moli di $\text{H}_2\text{SO}_4$:</strong> $0{,}10 \cdot 0{,}050 = 0{,}0050\text{ mol} \implies n(\text{H}^+) = 2 \cdot 0{,}0050 = \mathbf{0{,}010\text{ mol}}$.</li>
  <li>Servono esattamente $0{,}010\text{ mol}$ di $\text{OH}^-$ (cioè $0{,}010\text{ mol}$ di $\text{NaOH}$):
  $$V(\text{NaOH}) = \frac{0{,}010\text{ mol}}{0{,}20\text{ mol/L}} = 0{,}050\text{ L} = \mathbf{50\text{ mL}}.$$</li>
  <li>Al punto di equivalenza (acido forte + base forte a $25\,^\circ\text{C}$): <strong>$\text{pH} = 7$</strong>.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Se una soluzione acquosa di $\text{HCl}$ avente $\text{pH} = 6$ viene <strong>diluita $1000$ volte</strong> con acqua pura a $25\,^\circ\text{C}$, il suo nuovo $\text{pH}$ sarà:</p>`,
      options: [
        { label: "A", text: String.raw`Esattamente $9$` },
        { label: "B", text: String.raw`Esattamente $7$` },
        { label: "C", text: String.raw`Compreso tra $6$ e $7$ (molto vicino a $7$)` },
        { label: "D", text: String.raw`Esattamente $3$` },
        { label: "E", text: String.raw`Compreso tra $8$ e $9$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Diluire un acido con acqua neutra fa crescere il pH verso la neutralità, ma <strong>non può mai farlo superare $7$</strong>! Anche a concentrazione formale di $\text{HCl}$ pari a $10^{-9}\text{ M}$, l'autoionizzazione dell'acqua pura fornisce comunque $10^{-7}\text{ M}$ di $\text{H}_3\text{O}^+$, portando il pH appena sotto $7$ ($\approx 6{,}998$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($9$):</strong> trappola famosissima di chi fa meccanicamente $6 + 3 = 9$, trasformando un acido in una base per aggiunta di acqua!</li>
    <li><strong>B ($7$ esatto):</strong> quasi vero ma impreciso: una piccolissima frazione di acido è comunque presente, quindi è strettamente $< 7$.</li>
    <li><strong>D ($3$):</strong> sottrae $3$ invece di sommare (confonde diluizione con concentrazione).</li>
    <li><strong>E:</strong> soluzione basica, fisicamente impossibile.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il $\text{pH}$ a $25\,^\circ\text{C}$ di una soluzione acquosa $5{,}0 \times 10^{-3}\text{ M}$ di idrossido di calcio, $\text{Ca(OH)}_2$ (base forte completamente dissociata)?</p>`,
      options: [
        { label: "A", text: String.raw`$2{,}0$` },
        { label: "B", text: String.raw`$2{,}3$` },
        { label: "C", text: String.raw`$11{,}7$` },
        { label: "D", text: String.raw`$12{,}0$` },
        { label: "E", text: String.raw`$13{,}0$` }
      ],
      correctOption: "D",
      solution: String.raw`
<ol>
  <li>Dissociazione completa: $\text{Ca(OH)}_2 \longrightarrow \text{Ca}^{2+} + \mathbf{2}\,\text{OH}^-$.</li>
  <li>Concentrazione degli ioni idrossido:
  $$[\text{OH}^-] = 2 \cdot (5{,}0 \times 10^{-3}) = 10 \times 10^{-3} = \mathbf{1{,}0 \times 10^{-2}\text{ M}}.$$</li>
  <li>Calcolo del pOH: $\text{pOH} = -\log_{10}(10^{-2}) = 2{,}0$.</li>
  <li>Calcolo del pH: $\text{pH} = 14 - 2{,}0 = \mathbf{12{,}0}$.</li>
</ol>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($2{,}0$):</strong> riporta il $\text{pOH}$ invece del $\text{pH}$!</li>
    <li><strong>B ($2{,}3$):</strong> dimentica sia il fattore $2$ sia il complemento a $14$ ($-\log(5\times 10^{-3}) = 2{,}3$).</li>
    <li><strong>C ($11{,}7$):</strong> dimentica il fattore stechiometrico $2$ di $\text{Ca(OH)}_2$ ($14 - 2{,}3 = 11{,}7$).</li>
  </ul>
</div>
`
    }
  ]
};
