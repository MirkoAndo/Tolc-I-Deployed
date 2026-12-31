window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-02"] = {
  id: "m3-02",
  sections: {
    intro: String.raw`
<p>Le formule chimiche sono le «parole» della chimica; le <strong>equazioni chimiche</strong> sono le sue «frasi». In questa lezione imparerai a leggere correttamente ogni simbolo presente in una reazione chimica e a <strong>bilanciarla in modo rapido, sicuro e privo di errori</strong>.</p>
<p>Nel TOLC-I il bilanciamento compare sia come quesito diretto («quale somma dei coefficienti bilancia la reazione...?») sia come prerequisito implicito in tutti gli esercizi di stechiometria, acidi-basi, redox e combustioni: una reazione bilanciata male rende automaticamente sbagliati tutti i calcoli successivi.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Interpretare ogni elemento di un'equazione chimica: <strong>reagenti, prodotti, stati di aggregazione, frecce di reazione ($\to, \rightleftharpoons$), condizioni e coefficienti stechiometrici</strong>.</li>
  <li>Applicare la <strong>legge di conservazione della massa di Lavoisier</strong> (e la conservazione della carica nelle equazioni ioniche).</li>
  <li>Riconoscere le principali <strong>tipologie di reazioni chimiche</strong> (sintesi, decomposizione, scambio semplice, doppio scambio, combustione).</li>
  <li>Bilanciare qualsiasi equazione chimica non-redox usando tre strategie efficaci: <strong>ispezione ordinata</strong>, <strong>metodo con coefficiente frazionario</strong> e <strong>metodo algebrico</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalla lezione <a href="#lesson/m3-01">3.1 — Simboli e formule chimiche</a> occorre padroneggiare perfettamente il conteggio degli atomi con pedici, parentesi e coefficienti stechiometrici.</p>
`,
    theory: String.raw`
<h3>1. Come leggere un'equazione chimica</h3>
<p>Un'equazione chimica rappresenta in modo simbolico una trasformazione chimica: a sinistra della freccia si scrivono i <strong>reagenti</strong> (sostanze di partenza), a destra i <strong>prodotti</strong> (sostanze formate). La freccia si legge «reagiscono per dare».</p>
<ul>
  <li><strong>Stati fisici (tra parentesi in pedice):</strong> $(s)$ solido, $(l)$ liquido, $(g)$ gas/vapore, $(aq)$ in soluzione acquosa.</li>
  <li><strong>Simboli di reazione:</strong> $\longrightarrow$ indica una reazione completa/irreversibile; $\rightleftharpoons$ indica una reazione reversibile all'equilibrio; $\uparrow$ segnala lo sviluppo di un gas; $\downarrow$ la formazione di un precipitato insolubile.</li>
  <li><strong>Condizioni sopra/sotto la freccia:</strong> $\Delta$ indica riscaldamento; simboli come $\text{Pt}$, $\text{Fe}$ o $\text{H}^+$ indicano un <strong>catalizzatore</strong> (sostanza che accelera la reazione senza consumarsi).</li>
</ul>
<p>I <strong>coefficienti stechiometrici</strong> hanno una doppia lettura fondamentale: a <em>livello microscopico</em> indicano il rapporto tra il numero di singole molecole/unità formula; a <em>livello macroscopico</em> indicano il rapporto tra il numero di <strong>moli</strong> (lezione 3.3). Esempio: $2\,\text{H}_2{}_{(g)} + \text{O}_2{}_{(g)} \longrightarrow 2\,\text{H}_2\text{O}_{(g)}$ significa che $2$ molecole (o $2$ moli) di idrogeno reagiscono con $1$ molecola (o $1$ mole) di ossigeno per dare $2$ molecole (o $2$ moli) di vapore acqueo.</p>

<h3>2. La legge di Lavoisier e il principio del bilanciamento</h3>
<p>Nel 1789 Antoine Lavoisier enunciò la <strong>legge di conservazione della massa</strong>: <em>in una reazione chimica in un sistema chiuso, la somma delle masse dei reagenti è esattamente uguale alla somma delle masse dei prodotti</em> («nulla si crea, nulla si distrugge, tutto si trasforma»). A livello atomico ciò significa che nelle reazioni chimiche ordinarie gli atomi non si creano, non si distruggono e non si trasformano in altri elementi: si <strong>riarrangiano</strong> soltanto.</p>
<p><strong>Bilanciare un'equazione chimica</strong> significa trovare i più piccoli numeri interi positivi (coefficienti stechiometrici) da anteporre alle formule affinché, per ogni elemento chimico, il numero di atomi a sinistra della freccia uguagli esattamente quello a destra. Nelle equazioni <em>ioniche</em> deve inoltre conservarsi la <strong>carica elettrica netta totale</strong>.</p>
<p><strong>Regola inviolabile:</strong> per bilanciare si possono modificare <em>esclusivamente i coefficienti stechiometrici</em>, <strong>mai i pedici delle formule</strong> (cambiare $\text{H}_2\text{O}$ in $\text{H}_2\text{O}_2$ non bilancia l'acqua, ma inventa una sostanza diversa!).</p>

<h3>3. Le cinque grandi tipologie di reazioni chimiche</h3>
<ul>
  <li><strong>Sintesi (combinazione):</strong> $A + B \longrightarrow AB$. Due o più sostanze si uniscono in un solo prodotto (es. $2\,\text{Mg} + \text{O}_2 \to 2\,\text{MgO}$; $\text{N}_2 + 3\,\text{H}_2 \rightleftharpoons 2\,\text{NH}_3$).</li>
  <li><strong>Decomposizione (analisi):</strong> $AB \longrightarrow A + B$. Un solo reagente si scinde in più prodotti, spesso per riscaldamento (es. $\text{CaCO}_3 \xrightarrow{\Delta} \text{CaO} + \text{CO}_2$).</li>
  <li><strong>Scambio semplice (spostamento):</strong> $A + BC \longrightarrow AC + B$. Un elemento più reattivo sostituisce un altro elemento in un composto (es. $\text{Zn} + 2\,\text{HCl} \to \text{ZnCl}_2 + \text{H}_2\uparrow$).</li>
  <li><strong>Doppio scambio (metatesi):</strong> $AB + CD \longrightarrow AD + CB$. Due composti ionici in soluzione scambiano i propri ioni formando un precipitato, un gas o acqua (neutralizzazione). Esempio: $\text{AgNO}_3{}_{(aq)} + \text{NaCl}_{(aq)} \to \text{AgCl}_{(s)}\downarrow + \text{NaNO}_3{}_{(aq)}$.</li>
  <li><strong>Combustione:</strong> un combustibile reagisce rapidamente con un comburente (solitamente $\text{O}_2$) liberando calore e luce (es. $\text{CH}_4 + 2\,\text{O}_2 \to \text{CO}_2 + 2\,\text{H}_2\text{O}$). Approfondita nella lezione 4.5.</li>
</ul>

<h3>4. Tre metodi operativi di bilanciamento</h3>
<ol>
  <li><strong>Ispezione ordinata (regola MIN–NM–H–O):</strong>
    <ol>
      <li>Bilancia prima i <strong>metalli</strong> ($\text{Fe, Ca, Na, Al}\dots$).</li>
      <li>Bilancia poi i <strong>non metalli</strong> diversi da $\text{H}$ e $\text{O}$ ($\text{C, S, N, P, Cl}\dots$).</li>
      <li>Bilancia eventuali <strong>ioni poliatomici intatti</strong> come un blocco unico (es. $\text{SO}_4^{2-}$ o $\text{NO}_3^-$ se compaiono identici sia a sinistra sia a destra!).</li>
      <li>Bilancia l'<strong>idrogeno ($\text{H}$)</strong>.</li>
      <li>Bilancia per ultimo l'<strong>ossigeno ($\text{O}$)</strong> (che spesso si trova già bilanciato come controllo finale!).</li>
    </ol>
  </li>
  <li><strong>Trucco dei coefficienti frazionari:</strong> utilissimo quando compare una molecola biatomica come $\text{O}_2$. Si bilancia momentaneamente con una frazione (es. $\frac{7}{2}\text{O}_2$), poi si moltiplica l'<em>intera</em> equazione per il denominatore ($2$) ottenendo solo interi minimi.</li>
  <li><strong>Metodo algebrico:</strong> per equazioni ostiche si assegnano incognite $a, b, c, d\dots$ come coefficienti, si imposta un sistema lineare (una equazione per ogni elemento), si pone arbitrariamente una variabile uguale a $1$ e si risolve moltiplicando alla fine per il minimo comune multiplo dei denominatori.</li>
</ol>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Equazione chimica bilanciata</div>
  <p>Rappresentazione simbolica di una reazione chimica che soddisfa contemporaneamente: (1) la correttezza chimica di tutte le formule di reagenti e prodotti; (2) la <strong>conservazione del numero di atomi</strong> di ogni elemento; (3) la <strong>conservazione della carica elettrica totale</strong> (se presenti ioni); (4) la riduzione dei coefficienti ai <em>minimi interi positivi</em>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Legge di Lavoisier (conservazione della massa)</div>
  <p>In ogni reazione chimica condotta in un sistema chiuso, la massa totale rimane costante: $m_{\text{reagenti}} = m_{\text{prodotti}}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Catalizzatore</div>
  <p>Sostanza che aumenta la velocità di una reazione chimica offrendo un percorso alternativo a minore energia di attivazione, ma che si ritrova chimicamente inalterata e nella stessa quantità alla fine della reazione (non altera il bilancio stechiometrico né le masse prodotte).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Condizioni matematiche di bilanciamento</div>
  <p>Data una generica reazione $a\,R_1 + b\,R_2 \longrightarrow c\,P_1 + d\,P_2$:</p>
  <ul>
    <li><strong>Bilancio atomico (per ogni elemento $E$):</strong> $\sum_{\text{reag}} (\text{coeff.}) \cdot (\text{n. atomi di } E) = \sum_{\text{prod}} (\text{coeff.}) \cdot (\text{n. atomi di } E)$.</li>
    <li><strong>Bilancio di carica:</strong> $\sum_{\text{reag}} (\text{coeff.}) \cdot q_i = \sum_{\text{prod}} (\text{coeff.}) \cdot q_j$.</li>
    <li><strong>Forma canonica:</strong> $a, b, c, d \in \mathbb{N}^+$ con $\text{MCD}(a, b, c, d) = 1$.</li>
    <li><strong>Verifica finale (Lavoisier):</strong> $m_{\text{tot, reag}} = m_{\text{tot, prod}}$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Tipo di reazione</th>
        <th>Schema generale</th>
        <th>Esempio bilanciato</th>
        <th>Nota tipica TOLC-I</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Sintesi</td>
        <td>$A + B \to AB$</td>
        <td>$\text{N}_2 + 3\,\text{H}_2 \rightleftharpoons 2\,\text{NH}_3$</td>
        <td>Un solo prodotto finale</td>
      </tr>
      <tr>
        <td>Decomposizione</td>
        <td>$AB \to A + B$</td>
        <td>$2\,\text{KClO}_3 \xrightarrow{\Delta} 2\,\text{KCl} + 3\,\text{O}_2$</td>
        <td>Un solo reagente iniziale</td>
      </tr>
      <tr>
        <td>Scambio semplice</td>
        <td>$A + BC \to AC + B$</td>
        <td>$\text{Fe} + \text{CuSO}_4 \to \text{FeSO}_4 + \text{Cu}$</td>
        <td>Spesso è anche redox</td>
      </tr>
      <tr>
        <td>Doppio scambio</td>
        <td>$AB + CD \to AD + CB$</td>
        <td>$\text{HCl} + \text{NaOH} \to \text{NaCl} + \text{H}_2\text{O}$</td>
        <td><em>Mai</em> redox (n.o. invariati)</td>
      </tr>
      <tr>
        <td>Combustione</td>
        <td>$\text{Comb.} + \text{O}_2 \to \text{ossidi}$</td>
        <td>$\text{CH}_4 + 2\,\text{O}_2 \to \text{CO}_2 + 2\,\text{H}_2\text{O}$</td>
        <td>Sempre esotermica e redox</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché il numero di molecole NON deve necessariamente conservarsi, mentre massa e atomi sì?</div>
  <p>Considera la sintesi dell'ammoniaca: $\text{N}_2{}_{(g)} + 3\,\text{H}_2{}_{(g)} \longrightarrow 2\,\text{NH}_3{}_{(g)}$. A sinistra ci sono $1 + 3 = \mathbf{4}$ molecole gassose; a destra ce ne sono soltanto $\mathbf{2}$! Eppure la reazione rispetta rigorosamente Lavoisier perché gli <em>atomi</em> sono conservati ($2\ \text{N}$ e $6\ \text{H}$ su entrambi i lati) e la massa di ciascun atomo resta invariata:</p>
  $$m_{\text{reag}} = 28 + 3(2) = 34\text{ g/mol-reazione}, \qquad m_{\text{prod}} = 2(14 + 3) = 34\text{ g/mol-reazione}.$$
  <p>Le molecole si possono rompere e riassemblare cambiando il loro numero totale (e di conseguenza, per i gas, può cambiare anche il volume totale a $T$ e $P$ costanti!), ma la somma degli atomi e la massa totale non cambiano mai.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché nella forma canonica i coefficienti stechiometrici hanno sempre $\text{MCD} = 1$?</div>
  <p>Un'equazione bilanciata è un sistema lineare omogeneo di conservazione degli atomi: se $(a, b, c, d)$ è una soluzione, lo è anche $(2a, 2b, 2c, 2d)$. Per evitare ambiguità nei quesiti (soprattutto quando si chiede la <em>somma dei coefficienti stechiometrici</em>!), la convenzione chimica universale fissa i <strong>coefficienti interi positivi più piccoli possibili</strong> ($\text{MCD} = 1$). Si noti che anche il coefficiente sottinteso $1$ va contato quando si calcola la somma dei coefficienti!</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Bilanciamento per ispezione con ioni poliatomici intatti</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Bilancia la reazione: $\text{Al(OH)}_3 + \text{H}_2\text{SO}_4 \longrightarrow \text{Al}_2(\text{SO}_4)_3 + \text{H}_2\text{O}$.</p>
    <ol class="step-list">
      <li><strong>Metallo ($\text{Al}$):</strong> a destra ce ne sono $2$, a sinistra $1 \implies$ mettiamo $2$ davanti a $\text{Al(OH)}_3$.</li>
      <li><strong>Gruppo solfato ($\text{SO}_4$) come blocco unico:</strong> compare intatto su entrambi i lati. A destra ce ne sono $3$, a sinistra $1 \implies$ mettiamo $3$ davanti a $\text{H}_2\text{SO}_4$.</li>
      <li><strong>Idrogeno ($\text{H}$):</strong> a sinistra abbiamo $2\cdot 3 = 6$ (da $\text{Al(OH)}_3$) più $3\cdot 2 = 6$ (da $\text{H}_2\text{SO}_4$), totale $12\ \text{H}$. A destra mettiamo <strong>$6$</strong> davanti a $\text{H}_2\text{O}$ ($6 \cdot 2 = 12$).</li>
      <li><strong>Verifica dell'ossigeno fuori da $\text{SO}_4$:</strong> a sinistra $2\cdot 3 = 6\ \text{O}$ (negli $\text{OH}$); a destra $6\cdot 1 = 6\ \text{O}$ (in $\text{H}_2\text{O}$). Perfetto!</li>
      <li>Equazione bilanciata: $\mathbf{2\,\text{Al(OH)}_3 + 3\,\text{H}_2\text{SO}_4 \longrightarrow \text{Al}_2(\text{SO}_4)_3 + 6\,\text{H}_2\text{O}}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Trucco del coefficiente frazionario (combustione del butano)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Bilancia la combustione completa del butano: $\text{C}_4\text{H}_{10} + \text{O}_2 \longrightarrow \text{CO}_2 + \text{H}_2\text{O}$.</p>
    <ol class="step-list">
      <li><strong>Carbonio:</strong> $4\ \text{C}$ a sinistra $\implies$ $4\,\text{CO}_2$ a destra.</li>
      <li><strong>Idrogeno:</strong> $10\ \text{H}$ a sinistra $\implies$ $5\,\text{H}_2\text{O}$ a destra.</li>
      <li><strong>Ossigeno:</strong> a destra ci sono $4\cdot 2 + 5\cdot 1 = 8 + 5 = \mathbf{13}$ atomi di $\text{O}$ (numero dispari!). Usiamo la frazione $\dfrac{13}{2}$ davanti a $\text{O}_2$:
      $$\text{C}_4\text{H}_{10} + \frac{13}{2}\,\text{O}_2 \longrightarrow 4\,\text{CO}_2 + 5\,\text{H}_2\text{O}.$$</li>
      <li><strong>Eliminiamo il denominatore moltiplicando tutto per $2$:</strong>
      $$\mathbf{2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \longrightarrow 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}}.$$</li>
      <li>Controllo: $\text{C}: 8=8$; $\text{H}: 20=20$; $\text{O}: 26 = 16 + 10 = 26$. $\text{MCD}(2,13,8,10)=1$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Metodo algebrico sistematico</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Bilancia la reazione $\text{FeS}_2 + \text{O}_2 \longrightarrow \text{Fe}_2\text{O}_3 + \text{SO}_2$ e calcola la somma di tutti i coefficienti stechiometrici interi minimi.</p>
    <ol class="step-list">
      <li>Assegniamo incognite: $a\,\text{FeS}_2 + b\,\text{O}_2 \longrightarrow c\,\text{Fe}_2\text{O}_3 + d\,\text{SO}_2$.</li>
      <li>Scriviamo le tre equazioni di conservazione atomica:
        <ul>
          <li>$\text{Fe}$: $a = 2c$</li>
          <li>$\text{S}$: $2a = d$</li>
          <li>$\text{O}$: $2b = 3c + 2d$</li>
        </ul>
      </li>
      <li>Fissiamo $c = 1$: otteniamo subito $a = 2$, $d = 2(2) = 4$, e dall'ossigeno $2b = 3(1) + 2(4) = 11 \implies b = \frac{11}{2}$.</li>
      <li>Moltiplichiamo tutti i valori per $2$: <strong>$a = 4,\ b = 11,\ c = 2,\ d = 8$</strong>.</li>
      <li>Equazione bilanciata: $\mathbf{4\,\text{FeS}_2 + 11\,\text{O}_2 \longrightarrow 2\,\text{Fe}_2\text{O}_3 + 8\,\text{SO}_2}$. Somma dei coefficienti: $4 + 11 + 2 + 8 = \mathbf{25}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 190" width="720" height="190" role="img" aria-label="Rappresentazione particellare del bilanciamento della sintesi dell'ammoniaca: 1 molecola N2 + 3 molecole H2 danno 2 molecole NH3">
    <rect x="20" y="16" width="680" height="158" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="360" y="39" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Conservazione degli atomi: N₂ + 3 H₂ → 2 NH₃</text>

    <!-- N2 molecule -->
    <g transform="translate(88, 92)">
      <circle cx="-13" cy="0" r="13" fill="#58a6ff"></circle>
      <circle cx="13" cy="0" r="13" fill="#58a6ff"></circle>
      <text x="-13" y="4" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0d1117" text-anchor="middle">N</text>
      <text x="13" y="4" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0d1117" text-anchor="middle">N</text>
      <text x="0" y="42" font-family="ui-monospace, monospace" font-size="11.5" fill="#58a6ff" text-anchor="middle">1 N₂ (2 atomi N)</text>
    </g>

    <text x="160" y="98" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#9aa4b2" text-anchor="middle">+</text>

    <!-- 3 H2 molecules -->
    <g transform="translate(245, 70)">
      <circle cx="-9" cy="0" r="8" fill="#e6edf3"></circle>
      <circle cx="9" cy="0" r="8" fill="#e6edf3"></circle>
      <text x="-9" y="3" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <text x="9" y="3" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
    </g>
    <g transform="translate(245, 96)">
      <circle cx="-9" cy="0" r="8" fill="#e6edf3"></circle>
      <circle cx="9" cy="0" r="8" fill="#e6edf3"></circle>
      <text x="-9" y="3" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <text x="9" y="3" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
    </g>
    <g transform="translate(245, 122)">
      <circle cx="-9" cy="0" r="8" fill="#e6edf3"></circle>
      <circle cx="9" cy="0" r="8" fill="#e6edf3"></circle>
      <text x="-9" y="3" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <text x="9" y="3" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
    </g>
    <text x="245" y="148" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3" text-anchor="middle">3 H₂ (6 atomi H)</text>

    <!-- Arrow -->
    <line x1="312" y1="92" x2="395" y2="92" stroke="#3fb950" stroke-width="2.8"></line>
    <polygon points="395,86 408,92 395,98" fill="#3fb950"></polygon>
    <text x="358" y="80" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#3fb950" text-anchor="middle">Lavoisier</text>
    <text x="358" y="112" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">4 mol → 2 mol</text>

    <!-- 2 NH3 molecules -->
    <g transform="translate(495, 92)">
      <circle cx="0" cy="-6" r="13" fill="#58a6ff"></circle>
      <circle cx="-18" cy="10" r="8" fill="#e6edf3"></circle>
      <circle cx="0" cy="15" r="8" fill="#e6edf3"></circle>
      <circle cx="18" cy="10" r="8" fill="#e6edf3"></circle>
      <text x="0" y="-2" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0d1117" text-anchor="middle">N</text>
      <text x="-18" y="13" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <text x="0" y="18" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <text x="18" y="13" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
    </g>
    <g transform="translate(595, 92)">
      <circle cx="0" cy="-6" r="13" fill="#58a6ff"></circle>
      <circle cx="-18" cy="10" r="8" fill="#e6edf3"></circle>
      <circle cx="0" cy="15" r="8" fill="#e6edf3"></circle>
      <circle cx="18" cy="10" r="8" fill="#e6edf3"></circle>
      <text x="0" y="-2" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0d1117" text-anchor="middle">N</text>
      <text x="-18" y="13" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <text x="0" y="18" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <text x="18" y="13" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
    </g>
    <text x="545" y="138" font-family="ui-monospace, monospace" font-size="11.5" fill="#3fb950" text-anchor="middle">2 NH₃ (2 N + 6 H)</text>
    <text x="545" y="156" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Massa invariata: 34 u = 34 u</text>
  </svg>
  <div class="visual-caption">Figura 1 — Visione microscopica della reazione $\text{N}_2 + 3\,\text{H}_2 \to 2\,\text{NH}_3$: cambiano i legami e il numero totale di molecole (da $4$ a $2$), ma atomi di ciascun elemento e massa totale si conservano esattamente.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 140" width="720" height="140" role="img" aria-label="Flusso operativo MIN-NM-H-O in 5 passi per bilanciare rapidamente una equazione chimica">
    <defs>
      <marker id="arr-bal" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#9aa4b2"></path>
      </marker>
    </defs>

    <g font-family="system-ui, sans-serif" text-anchor="middle">
      <rect x="18" y="34" width="118" height="72" rx="7" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="1.8"></rect>
      <text x="77" y="58" font-size="11.5" font-weight="700" fill="#58a6ff">1. METALLI</text>
      <text x="77" y="76" font-size="10.5" fill="#e6edf3">Fe, Ca, Na, Al...</text>
      <text x="77" y="92" font-size="10" fill="#9aa4b2">(spesso 1 solo lato)</text>

      <line x1="138" y1="70" x2="156" y2="70" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#arr-bal)"></line>

      <rect x="160" y="34" width="118" height="72" rx="7" fill="rgba(57,197,207,0.16)" stroke="#39c5cf" stroke-width="1.8"></rect>
      <text x="219" y="58" font-size="11.5" font-weight="700" fill="#39c5cf">2. NON METALLI</text>
      <text x="219" y="76" font-size="10.5" fill="#e6edf3">C, S, N, P, Cl...</text>
      <text x="219" y="92" font-size="10" fill="#9aa4b2">(esclusi H e O)</text>

      <line x1="280" y1="70" x2="298" y2="70" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#arr-bal)"></line>

      <rect x="302" y="34" width="118" height="72" rx="7" fill="rgba(210,168,255,0.16)" stroke="#d2a8ff" stroke-width="1.8"></rect>
      <text x="361" y="58" font-size="11.5" font-weight="700" fill="#d2a8ff">3. IONI INTATTI</text>
      <text x="361" y="76" font-size="10.5" fill="#e6edf3">SO₄²⁻, NO₃⁻, PO₄³⁻</text>
      <text x="361" y="92" font-size="10" fill="#9aa4b2">(se uguali ai 2 lati)</text>

      <line x1="422" y1="70" x2="440" y2="70" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#arr-bal)"></line>

      <rect x="444" y="34" width="118" height="72" rx="7" fill="rgba(227,179,65,0.16)" stroke="#e3b341" stroke-width="1.8"></rect>
      <text x="503" y="58" font-size="11.5" font-weight="700" fill="#e3b341">4. H → 5. O</text>
      <text x="503" y="76" font-size="10.5" fill="#e6edf3">Prima idrogeno,</text>
      <text x="503" y="92" font-size="10" fill="#9aa4b2">poi ossigeno</text>

      <line x1="564" y1="70" x2="582" y2="70" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#arr-bal)"></line>

      <rect x="586" y="34" width="116" height="72" rx="7" fill="rgba(63,185,80,0.18)" stroke="#3fb950" stroke-width="2"></rect>
      <text x="644" y="58" font-size="11.5" font-weight="700" fill="#3fb950">VERIFICA</text>
      <text x="644" y="76" font-size="10.5" fill="#e6edf3">Interi minimi</text>
      <text x="644" y="92" font-size="10" fill="#9aa4b2">e carica netta</text>
    </g>
    <text x="360" y="128" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Se compare una frazione (es. 7/2 O₂), moltiplica TUTTI i coefficienti per il denominatore.</text>
  </svg>
  <div class="visual-caption">Figura 2 — Sequenza decisionale standard per il bilanciamento rapido per ispezione nel TOLC-I.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Modificare i pedici invece dei coefficienti stechiometrici</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> bilanciare $\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}$ scrivendo $\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}_2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\text{H}_2\text{O}_2$ è acqua ossigenata, non acqua! Modificare i pedici cambia l'identità chimica delle sostanze coinvolte.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> tocca solo i numeri <em>davanti</em> alle formule: $2\,\text{H}_2 + \text{O}_2 \to 2\,\text{H}_2\text{O}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dimenticare di contare il coefficiente sottinteso «$1$» nella somma dei coefficienti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «In $\text{CH}_4 + 2\,\text{O}_2 \to \text{CO}_2 + 2\,\text{H}_2\text{O}$ la somma dei coefficienti è $2 + 2 = 4$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> davanti a $\text{CH}_4$ e a $\text{CO}_2$ il coefficiente non è zero, ma è <strong>$1$</strong> sottinteso!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> somma sempre tutti i coefficienti (inclusi gli $1$): $1 + 2 + 1 + 2 = \mathbf{6}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Lasciare coefficienti non semplificati (non minimi)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> lasciare $4\,\text{H}_2 + 2\,\text{O}_2 \to 4\,\text{H}_2\text{O}$ come risposta finale.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> sebbene gli atomi coincidano, tutti i coefficienti sono divisibili per $2$: il testo richiede sempre i coefficienti interi <em>più piccoli possibili</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre che $\text{MCD}$ di tutti i coefficienti sia uguale a $1$ ($2\,\text{H}_2 + \text{O}_2 \to 2\,\text{H}_2\text{O}$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare la conservazione della carica nelle reazioni ioniche</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\text{Fe}^{3+} + \text{Cu} \to \text{Fe}^{2+} + \text{Cu}^{2+}$ pensando che basti $1\ \text{Fe}$ e $1\ \text{Cu}$ su ogni lato.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> gli atomi sono bilanciati, ma la carica a sinistra è $+3$ mentre a destra è $+4$! Si sarebbe creato elettricamente uno ione dal nulla.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla anche la carica netta: $2\,\text{Fe}^{3+} + \text{Cu} \to 2\,\text{Fe}^{2+} + \text{Cu}^{2+}$ (carica $+6 = +6$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Lettura dell'equazione:</strong> reagenti $\to$ prodotti; stati fisici $(s, l, g, aq)$; $\rightleftharpoons$ equilibrio; $\Delta$ calore; catalizzatore sopra la freccia.</li>
    <li><strong>Legge di Lavoisier:</strong> massa totale, numero di atomi di ogni elemento e carica elettrica netta si conservano sempre. Il numero di <em>molecole</em> può invece cambiare!</li>
    <li><strong>Regola d'oro:</strong> si bilancia <em>solo</em> cambiando i coefficienti stechiometrici (mai i pedici!), riducendoli ai minimi interi ($\text{MCD}=1$).</li>
    <li><strong>Strategie rapide:</strong> ispezione ordinata (metalli $\to$ non metalli $\to$ ioni intatti $\to$ $\text{H}$ $\to$ $\text{O}$), coefficienti frazionari poi moltiplicati per il denominatore, oppure metodo algebrico.</li>
    <li><strong>Tipologie:</strong> sintesi, decomposizione, scambio semplice, doppio scambio (mai redox), combustione (sempre redox esotermica).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Bilancia le seguenti tre equazioni chimiche e indica la tipologia di ciascuna reazione:</p><ol><li>$\text{Fe} + \text{O}_2 \longrightarrow \text{Fe}_2\text{O}_3$</li><li>$\text{H}_2\text{O}_2 \longrightarrow \text{H}_2\text{O} + \text{O}_2$</li><li>$\text{Zn} + \text{HCl} \longrightarrow \text{ZnCl}_2 + \text{H}_2$</li></ol>`,
      answer: String.raw`1) $4, 3, 2$ (sintesi); 2) $2, 2, 1$ (decomposizione); 3) $1, 2, 1, 1$ (scambio semplice).`,
      solution: String.raw`
<ol>
  <li>$\mathbf{4\,\text{Fe} + 3\,\text{O}_2 \longrightarrow 2\,\text{Fe}_2\text{O}_3}$ (<strong>sintesi</strong>; controllo: $4\ \text{Fe}$, $6\ \text{O}$ per lato).</li>
  <li>$\mathbf{2\,\text{H}_2\text{O}_2 \longrightarrow 2\,\text{H}_2\text{O} + \text{O}_2}$ (<strong>decomposizione</strong>; controllo: $4\ \text{H}$, $4\ \text{O}$ per lato).</li>
  <li>$\mathbf{\text{Zn} + 2\,\text{HCl} \longrightarrow \text{ZnCl}_2 + \text{H}_2}$ (<strong>scambio semplice</strong>; controllo: $1\ \text{Zn}$, $2\ \text{H}$, $2\ \text{Cl}$ per lato).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Bilancia la reazione di doppio scambio: $\text{Ca(OH)}_2 + \text{H}_3\text{PO}_4 \longrightarrow \text{Ca}_3(\text{PO}_4)_2 + \text{H}_2\text{O}$.</p>`,
      answer: String.raw`$3\,\text{Ca(OH)}_2 + 2\,\text{H}_3\text{PO}_4 \longrightarrow \text{Ca}_3(\text{PO}_4)_2 + 6\,\text{H}_2\text{O}$.`,
      solution: String.raw`
<ol>
  <li><strong>Metallo ($\text{Ca}$):</strong> $3$ a destra $\implies$ $3\,\text{Ca(OH)}_2$ a sinistra.</li>
  <li><strong>Blocco fosfato ($\text{PO}_4$):</strong> $2$ a destra $\implies$ $2\,\text{H}_3\text{PO}_4$ a sinistra.</li>
  <li><strong>Idrogeno ($\text{H}$):</strong> $3\cdot 2 + 2\cdot 3 = 6 + 6 = 12\ \text{H}$ a sinistra $\implies$ $6\,\text{H}_2\text{O}$ a destra.</li>
  <li><strong>Controllo ossigeno fuori da $\text{PO}_4$:</strong> $3\cdot 2 = 6$ a sinistra; $6\cdot 1 = 6$ a destra. Perfetto!</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Bilancia la reazione di combustione completa del benzene: $\text{C}_6\text{H}_6 + \text{O}_2 \longrightarrow \text{CO}_2 + \text{H}_2\text{O}$, utilizzando prima il metodo della frazione e poi eliminando il denominatore.</p>`,
      answer: String.raw`$2\,\text{C}_6\text{H}_6 + 15\,\text{O}_2 \longrightarrow 12\,\text{CO}_2 + 6\,\text{H}_2\text{O}$.`,
      solution: String.raw`
<ol>
  <li>$\text{C}$: $6 \implies 6\,\text{CO}_2$. $\text{H}$: $6 \implies 3\,\text{H}_2\text{O}$.</li>
  <li>$\text{O}$ a destra: $6\cdot 2 + 3\cdot 1 = 15$ (dispari) $\implies \dfrac{15}{2}\,\text{O}_2$.</li>
  <li>Moltiplichiamo tutta l'equazione per $2$:
  $$\mathbf{2\,\text{C}_6\text{H}_6 + 15\,\text{O}_2 \longrightarrow 12\,\text{CO}_2 + 6\,\text{H}_2\text{O}}.$$</li>
  <li>Verifica: $\text{C}: 12=12$; $\text{H}: 12=12$; $\text{O}: 30 = 24+6 = 30$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un recipiente chiuso si fanno reagire completamente $12{,}0\text{ g}$ di carbonio con $32{,}0\text{ g}$ di ossigeno formando anidride carbonica ($\text{C} + \text{O}_2 \to \text{CO}_2$). Se in un secondo esperimento si pongono $12{,}0\text{ g}$ di carbonio con $50{,}0\text{ g}$ di ossigeno, quanti grammi di $\text{CO}_2$ si formano e cosa rimane nel recipiente?</p>`,
      answer: String.raw`Si formano sempre $44{,}0\text{ g}$ di $\text{CO}_2$ e rimangono $18{,}0\text{ g}$ di ossigeno non reagito.`,
      solution: String.raw`
<ol>
  <li>Nel primo esperimento, per la legge di Lavoisier: $m_{\text{CO}_2} = 12{,}0 + 32{,}0 = \mathbf{44{,}0\text{ g}}$.</li>
  <li>Per la legge delle proporzioni definite (Proust), $12{,}0\text{ g}$ di $\text{C}$ reagiscono sempre esattamente con $32{,}0\text{ g}$ di $\text{O}_2$.</li>
  <li>Nel secondo esperimento l'ossigeno è in eccesso: $50{,}0 - 32{,}0 = \mathbf{18{,}0\text{ g}}$ di $\text{O}_2$ non reagiscono. La massa finale totale resta $44{,}0 + 18{,}0 = 62{,}0\text{ g} = 12{,}0 + 50{,}0\text{ g}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una volta bilanciata con i più piccoli coefficienti interi possibili l'equazione:<br>$$\text{Fe}_2\text{O}_3 + \text{CO} \longrightarrow \text{Fe} + \text{CO}_2$$<br>qual è la <strong>somma di tutti i coefficienti stechiometrici</strong> (reagenti + prodotti)?</p>`,
      options: [
        { label: "A", text: String.raw`$7$` },
        { label: "B", text: String.raw`$8$` },
        { label: "C", text: String.raw`$9$` },
        { label: "D", text: String.raw`$10$` },
        { label: "E", text: String.raw`$12$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Imponiamo $a\,\text{Fe}_2\text{O}_3 + b\,\text{CO} \longrightarrow c\,\text{Fe} + d\,\text{CO}_2$:</p>
<ul>
  <li>$\text{Fe}$: $2a = c$. Con $a = 1 \implies c = 2$.</li>
  <li>$\text{C}$: $b = d$.</li>
  <li>$\text{O}$: $3a + b = 2d \implies 3 + b = 2b \implies b = 3$, quindi $d = 3$.</li>
</ul>
<p>Equazione bilanciata: $\mathbf{1\,\text{Fe}_2\text{O}_3 + 3\,\text{CO} \longrightarrow 2\,\text{Fe} + 3\,\text{CO}_2}$.</p>
<p>Somma dei coefficienti: $1 + 3 + 2 + 3 = \mathbf{9}$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($8$):</strong> errore classico di chi dimentica il coefficiente sottinteso $1$ davanti a $\text{Fe}_2\text{O}_3$ ($3+2+3=8$).</li>
    <li><strong>A ($7$):</strong> bilanciamento errato degli ossigeni (es. $1,2,2,2$).</li>
    <li><strong>D ($10$) ed E ($12$):</strong> somma scorretta o coefficienti non minimi.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti equazioni ioniche è correttamente bilanciata <strong>sia per gli atomi sia per la carica elettrica</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{Al} + \text{Cu}^{2+} \longrightarrow \text{Al}^{3+} + \text{Cu}$` },
        { label: "B", text: String.raw`$2\,\text{Al} + 3\,\text{Cu}^{2+} \longrightarrow 2\,\text{Al}^{3+} + 3\,\text{Cu}$` },
        { label: "C", text: String.raw`$3\,\text{Al} + 2\,\text{Cu}^{2+} \longrightarrow 3\,\text{Al}^{3+} + 2\,\text{Cu}$` },
        { label: "D", text: String.raw`$\text{Al} + 3\,\text{Cu}^{2+} \longrightarrow \text{Al}^{3+} + 3\,\text{Cu}$` },
        { label: "E", text: String.raw`$2\,\text{Al} + 2\,\text{Cu}^{2+} \longrightarrow 2\,\text{Al}^{3+} + 2\,\text{Cu}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Verifichiamo sia gli atomi sia la carica totale su entrambi i lati nell'opzione <strong>B</strong>:</p>
<ul>
  <li>Atomi: $2\ \text{Al}$ e $3\ \text{Cu}$ sia a sinistra sia a destra.</li>
  <li>Carica sinistra: $2(0) + 3(+2) = \mathbf{+6}$.</li>
  <li>Carica destra: $2(+3) + 3(0) = \mathbf{+6}$.</li>
</ul>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> atomi uguali, ma carica sinistra $+2 \neq +3$ destra.</li>
    <li><strong>C:</strong> carica sinistra $+4 \neq +9$ destra (coefficienti invertiti).</li>
    <li><strong>D:</strong> carica sinistra $+6 \neq +3$ destra (dimenticato il $2$ davanti ad $\text{Al}$).</li>
    <li><strong>E:</strong> carica sinistra $+4 \neq +6$ destra.</li>
  </ul>
</div>
`
    }
  ]
};
