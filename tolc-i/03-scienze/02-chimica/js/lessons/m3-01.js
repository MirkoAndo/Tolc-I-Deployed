window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-01"] = {
  id: "m3-01",
  sections: {
    intro: String.raw`
<p>Il <strong>Modulo 3 — Simbologia chimica, reazioni e stechiometria</strong> costituisce il cuore quantitativo della chimica del TOLC-I. Questa prima lezione ti rende completamente autonomo nella lettura e nella scrittura del linguaggio universale della chimica: i <strong>simboli degli elementi</strong>, la decodifica esatta delle <strong>formule chimiche</strong>, i <strong>numeri di ossidazione</strong> di base e le grandi classi di <strong>composti inorganici</strong>.</p>
<p>Un singolo errore nella lettura di una formula — come confondere $\text{Co}$ (cobalto) con $\text{CO}$ (monossido di carbonio) o moltiplicare male le parentesi in $3\,\text{Ca}_3(\text{PO}_4)_2$ — compromette immediatamente il bilanciamento delle equazioni e ogni calcolo stechiometrico successivo.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere senza esitazione i <strong>simboli IUPAC</strong> degli elementi più comuni, inclusi quelli derivati dal latino o dal greco ($\text{Na, K, Fe, Cu, Ag, Au, Pb, Hg, Sn, W}$).</li>
  <li>Contare correttamente il numero di atomi di ogni elemento in una formula chimica contenente <strong>pedici</strong>, <strong>parentesi</strong> e <strong>coefficienti stechiometrici</strong>.</li>
  <li>Distinguere tra <strong>formula minima (empirica)</strong>, <strong>formula molecolare</strong> e <strong>formula di struttura</strong>.</li>
  <li>Determinare il <strong>numero di ossidazione</strong> negli elementi e nei composti più comuni e riconoscere le principali classi inorganiche (<strong>ossidi basici, anidridi, idrossidi, idracidi, ossiacidi, sali</strong>).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m1-01">1.1 — Sostanze pure</a> serve la distinzione elemento/composto; da <a href="#lesson/m1-04">1.4 — Tavola periodica</a> la divisione metalli/non metalli; da <a href="#lesson/m2-01">2.1 — Composti ionici</a> e <a href="#lesson/m2-02">2.2 — Composti molecolari</a> i concetti di unità formula, molecola e ioni poliatomici.</p>
`,
    theory: String.raw`
<h3>1. Simboli chimici IUPAC: regole tipografiche e origini latine</h3>
<p>Ogni elemento chimico è identificato universalmente da un <strong>simbolo chimico</strong> stabilito dalla IUPAC, composto da una sola lettera <strong>maiuscola</strong> (es. $\text{H}, \text{C}, \text{N}, \text{O}, \text{F}, \text{P}, \text{S}, \text{K}, \text{I}$) oppure da due lettere: la <strong>prima maiuscola e la seconda minuscola</strong> (es. $\text{He}, \text{Li}, \text{Na}, \text{Mg}, \text{Al}, \text{Cl}, \text{Fe}, \text{Cu}$). Questa convenzione tipografica ha valore chimico assoluto: $\text{CO}$ è una molecola formata da carbonio e ossigeno (monossido di carbonio), mentre $\text{Co}$ è un atomo di metallo (cobalto); $\text{HF}$ è acido fluoridrico, mentre $\text{Hf}$ è l'elemento afnio.</p>
<p>Diversi elementi noti fin dall'antichità traggono il simbolo dal loro nome <strong>latino</strong> (o talvolta tedesco/greco), ed è proprio qui che nascono le trappole più frequenti nei quiz:</p>
<ul>
  <li><strong>Sodio: $\text{Na}$</strong> (<em>natrium</em>) · <strong>Potassio: $\text{K}$</strong> (<em>kalium</em>) · <strong>Ferro: $\text{Fe}$</strong> (<em>ferrum</em>)</li>
  <li><strong>Rame: $\text{Cu}$</strong> (<em>cuprum</em>) · <strong>Argento: $\text{Ag}$</strong> (<em>argentum</em>) · <strong>Oro: $\text{Au}$</strong> (<em>aurum</em>)</li>
  <li><strong>Piombo: $\text{Pb}$</strong> (<em>plumbum</em>) · <strong>Stagno: $\text{Sn}$</strong> (<em>stannum</em>) · <strong>Mercurio: $\text{Hg}$</strong> (<em>hydrargyrum</em>)</li>
  <li><strong>Tungsteno: $\text{W}$</strong> (<em>wolframio</em>) · <strong>Antimonio: $\text{Sb}$</strong> (<em>stibium</em>)</li>
</ul>

<h3>2. Anatomia di una formula chimica: pedici, parentesi e coefficienti</h3>
<p>Una formula chimica condensa l'esatta composizione qualitativa (quali elementi) e quantitativa (in che rapporto o numero) di una sostanza. Bisogna distinguere rigorosamente tre elementi grafici:</p>
<ul>
  <li><strong>Pedice (numero in basso a destra di un simbolo):</strong> si riferisce esclusivamente al simbolo immediatamente precedente (o al gruppo racchiuso tra parentesi prima di esso). Se manca, vale $1$. Nel composto $\text{H}_2\text{SO}_4$ ci sono $2\ \text{H}$, $1\ \text{S}$ e $4\ \text{O}$. In $\text{Ca(OH)}_2$ il pedice $2$ moltiplica tutto il contenuto della parentesi: $1\ \text{Ca}$, $2\ \text{O}$ e $2\ \text{H}$.</li>
  <li><strong>Coefficiente stechiometrico (numero grande davanti alla formula):</strong> indica <em>quante molecole o unità formula</em> (o moli) si considerano, e <strong>moltiplica l'intera formula</strong>. Scrivere $3\,\text{Mg(NO}_3)_2$ significa considerare $3$ unità formula, contenenti complessivamente $3\ \text{Mg}$, $3 \cdot 2 = 6\ \text{N}$ e $3 \cdot 3 \cdot 2 = 18\ \text{O}$. <em>Regola d'oro:</em> il coefficiente non cambia mai l'identità chimica della sostanza, il pedice sì!</li>
  <li><strong>Apice destro (carica):</strong> presente solo negli ioni (es. $\text{SO}_4^{2-}$ indica $1\ \text{S}$, $4\ \text{O}$ e carica netta complessiva $-2$, <em>non</em> $-2$ solo sull'ossigeno).</li>
</ul>

<h3>3. Formula minima, formula molecolare e formula di struttura</h3>
<ul>
  <li><strong>Formula minima (o empirica):</strong> indica il <em>rapporto numerico intero più piccolo</em> tra gli atomi degli elementi nel composto (es. per il glucosio è $\text{CH}_2\text{O}$; per il perossido di idrogeno è $\text{HO}$; per tutti i solidi ionici come $\text{NaCl}$ si usa obbligatoriamente la formula minima).</li>
  <li><strong>Formula molecolare (o grezza):</strong> indica il <em>numero reale esatto</em> di atomi di ciascun elemento presenti in una singola molecola (es. glucosio $\text{C}_6\text{H}_{12}\text{O}_6 = 6 \times \text{CH}_2\text{O}$; perossido di idrogeno $\text{H}_2\text{O}_2 = 2 \times \text{HO}$; benzene $\text{C}_6\text{H}_6 = 6 \times \text{CH}$). Si noti che sostanze molto diverse possono condividere la stessa formula minima (es. acetilene $\text{C}_2\text{H}_2$ e benzene $\text{C}_6\text{H}_6$ hanno entrambi formula minima $\text{CH}$).</li>
  <li><strong>Formula di struttura:</strong> mostra anche come gli atomi sono <em>legati tra loro</em> nello spazio (es. $\text{H–O–O–H}$ per $\text{H}_2\text{O}_2$).</li>
</ul>

<h3>4. Numeri di ossidazione (n.o.) essenziali</h3>
<p>Il <strong>numero di ossidazione (n.o.)</strong> è la carica formale che un atomo assumerebbe se tutti gli elettroni di ogni legame fossero assegnati all'atomo più elettronegativo. È uno strumento indispensabile per prevedere le formule dei composti, assegnare i nomi e riconoscere le ossidoriduzioni (lezione 4.4). Le regole pratiche fondamentali sono:</p>
<ol>
  <li>Qualsiasi elemento allo stato libero (es. $\text{Fe, O}_2, \text{N}_2, \text{P}_4, \text{S}_8$) ha <strong>$\text{n.o.} = 0$</strong>.</li>
  <li>In uno ione monoatomico il $\text{n.o.}$ coincide con la <strong>carica dello ione</strong> ($\text{Na}^+: +1$; $\text{Al}^{3+}: +3$; $\text{Cl}^-: -1$).</li>
  <li>In un composto neutro la <strong>somma dei $\text{n.o.}$ di tutti gli atomi è $0$</strong>; in uno ione poliatomico è uguale alla <strong>carica dello ione</strong>.</li>
  <li><strong>Metalli alcalini (gr. 1):</strong> sempre $\mathbf{+1}$ nei composti. <strong>Alcalino-terrosi (gr. 2):</strong> sempre $\mathbf{+2}$. <strong>Fluoro ($\text{F}$):</strong> sempre $\mathbf{-1}$.</li>
  <li><strong>Idrogeno ($\text{H}$):</strong> normalmente $\mathbf{+1}$ (eccezione: $-1$ negli <em>idruri metallici</em> come $\text{NaH}$ o $\text{CaH}_2$).</li>
  <li><strong>Ossigeno ($\text{O}$):</strong> normalmente $\mathbf{-2}$ (eccezioni principali: $\mathbf{-1}$ nei <em>perossidi</em> come $\text{H}_2\text{O}_2$ e $\text{Na}_2\text{O}_2$; $\mathbf{+2}$ solo in $\text{OF}_2$).</li>
</ol>

<h3>5. Le sei grandi classi dei composti inorganici</h3>
<p>Saper riconoscere a colpo d'occhio la classe di un composto inorganico dalla sola formula è fondamentale sia in stechiometria sia nella lezione sugli acidi e le basi (4.2):</p>
<ul>
  <li><strong>Ossidi basici ($\text{Metallo} + \text{O}$):</strong> es. $\text{Na}_2\text{O}, \text{CaO}, \text{Fe}_2\text{O}_3$. Con l'acqua formano <em>idrossidi</em> (basi).</li>
  <li><strong>Ossidi acidi o anidridi ($\text{Non metallo} + \text{O}$):</strong> es. $\text{CO}_2, \text{SO}_3, \text{N}_2\text{O}_5$. Con l'acqua formano <em>ossiacidi</em>.</li>
  <li><strong>Idrossidi ($\text{Metallo} + (\text{OH})_n$):</strong> es. $\text{NaOH}, \text{Ca(OH)}_2, \text{Al(OH)}_3$. Contengono il gruppo ossidrile $\text{OH}^-$; sono basi.</li>
  <li><strong>Idracidi ($\text{H}_n + \text{Non metallo}$, senza ossigeno):</strong> es. $\text{HF}, \text{HCl}, \text{HBr}, \text{HI}, \text{H}_2\text{S}$.</li>
  <li><strong>Ossiacidi ($\text{H}_n + \text{Non metallo} + \text{O}_m$):</strong> es. $\text{HNO}_3$ (nitrico), $\text{H}_2\text{SO}_4$ (solforico), $\text{H}_2\text{CO}_3$ (carbonico), $\text{H}_3\text{PO}_4$ (fosforico), $\text{HClO}_4$ (perclorico).</li>
  <li><strong>Sali ($\text{Metallo o }\text{NH}_4^+ + \text{residuo acido}$):</strong> binari (senza $\text{O}$, es. $\text{NaCl, FeS}$) o ternari (con $\text{O}$, es. $\text{CaCO}_3, \text{Na}_2\text{SO}_4, \text{KNO}_3$).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Formula minima vs formula molecolare</div>
  <p>La <strong>formula minima</strong> esprime il rapporto intero più semplice tra gli atomi degli elementi presenti in un composto. La <strong>formula molecolare</strong> è un multiplo intero $k \ge 1$ della formula minima e riporta il numero effettivo di atomi presenti in una molecola discreta: $\text{Formula molecolare} = k \times (\text{Formula minima})$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Coefficiente stechiometrico e pedice</div>
  <p>Il <strong>pedice</strong> è interno alla formula chimica e definisce la <em>struttura/composizione</em> della specie (non si modifica mai per bilanciare!). Il <strong>coefficiente stechiometrico</strong> precede la formula e ne specifica la <em>quantità</em> (numero di molecole, unità formula o moli).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Numero di ossidazione (n.o.)</div>
  <p>Numero intero (raramente frazionario in medie formali come $\text{Fe}_3\text{O}_4$) dotato di segno che rappresenta la carica attribuita convenzionalmente a un atomo assegnando ciascun doppietto di legame all'atomo più elettronegativo. Si scrive sempre con il segno <em>davanti</em> al numero (es. $+6$, $-2$), a differenza della carica ionica ($2-$, $3+$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Regola di calcolo del numero totale di atomi in $c \cdot \text{A}_x(\text{B}_y\text{C}_z)_w$</div>
  <ul>
    <li>Atomi di $\text{A}$: $c \cdot x$</li>
    <li>Atomi di $\text{B}$: $c \cdot w \cdot y$</li>
    <li>Atomi di $\text{C}$: $c \cdot w \cdot z$</li>
    <li>Atomi totali: $c \cdot \big[x + w(y + z)\big]$</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Classe di composto</th>
        <th>Schema generale</th>
        <th>Esempio formula</th>
        <th>Nome tradizionale / IUPAC</th>
        <th>Comportamento in acqua</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Ossido basico</td>
        <td>$\text{M}_x\text{O}_y$ (metallo + O)</td>
        <td>$\text{CaO}$</td>
        <td>Ossido di calcio</td>
        <td>Forma idrossido ($\text{Ca(OH)}_2$)</td>
      </tr>
      <tr>
        <td>Ossido acido (anidride)</td>
        <td>$\text{NM}_x\text{O}_y$ (non met. + O)</td>
        <td>$\text{SO}_3$</td>
        <td>Anidride solforica / triossido di zolfo</td>
        <td>Forma ossiacido ($\text{H}_2\text{SO}_4$)</td>
      </tr>
      <tr>
        <td>Idrossido</td>
        <td>$\text{M(OH)}_n$</td>
        <td>$\text{Al(OH)}_3$</td>
        <td>Idrossido di alluminio</td>
        <td>Base (libera $\text{OH}^-$)</td>
      </tr>
      <tr>
        <td>Idracido</td>
        <td>$\text{H}_n\text{NM}$</td>
        <td>$\text{HCl}$</td>
        <td>Acido cloridrico / cloruro di idrogeno</td>
        <td>Acido (libera $\text{H}^+$)</td>
      </tr>
      <tr>
        <td>Ossiacido</td>
        <td>$\text{H}_n\text{NM}\text{O}_m$</td>
        <td>$\text{HNO}_3$</td>
        <td>Acido nitrico</td>
        <td>Acido (libera $\text{H}^+$)</td>
      </tr>
      <tr>
        <td>Sale binario / ternario</td>
        <td>$\text{M}_x(\text{anione})_y$</td>
        <td>$\text{NaCl}$, $\text{K}_2\text{SO}_4$</td>
        <td>Cloruro di sodio, solfato di potassio</td>
        <td>Si dissocia in ioni</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché nei sali ternari e negli ossiacidi gli stessi nomi usano i suffissi «-ico/-oso» e «-ato/-ito»?</div>
  <p>Il sistema di nomenclatura tradizionale è costruito come una mappa logica basata sul <strong>numero di ossidazione</strong> del non metallo centrale:</p>
  <ul>
    <li>Quando un elemento forma due ossiacidi principali (es. zolfo: $+4$ e $+6$; azoto: $+3$ e $+5$), l'acido con n.o. <em>minore</em> termina in <strong>-oso</strong> e genera il sale in <strong>-ito</strong> ($\text{H}_2\text{SO}_3$ solforoso $\to$ $\text{SO}_3^{2-}$ solfito; $\text{HNO}_2$ nitroso $\to$ $\text{NO}_2^-$ nitrito).</li>
    <li>L'acido con n.o. <em>maggiore</em> termina in <strong>-ico</strong> e genera il sale in <strong>-ato</strong> ($\text{H}_2\text{SO}_4$ solforico $\to$ $\text{SO}_4^{2-}$ solfato; $\text{HNO}_3$ nitrico $\to$ $\text{NO}_3^-$ nitrato).</li>
    <li>Con quattro n.o. possibili (come il cloro: $+1, +3, +5, +7$) si aggiungono i prefissi <strong>ipo-</strong> e <strong>per-</strong>: ipocloroso/ipoclorito ($+1$), cloroso/clorito ($+3$), clorico/clorato ($+5$), perclorico/perclorato ($+7$).</li>
  </ul>
  <p>Memorizzare una sola corrispondenza (<em>«-oso $\to$ -ito; -ico $\to$ -ato»</em>) permette di decodificare decine di composti nel TOLC-I senza impararli a memoria uno per uno.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché $\text{H}_2\text{O}$ e $\text{H}_2\text{O}_2$ non sono «quantità diverse di acqua»?</div>
  <p>La differenza tra i pedici in $\text{H}_2\text{O}$ (acqua) e $\text{H}_2\text{O}_2$ (perossido di idrogeno, acqua ossigenata) modifica radicalmente il legame chimico interno ($\text{H–O–H}$ vs $\text{H–O–O–H}$, con un debole legame singolo $\text{O–O}$ molto reattivo e $\text{n.o.}(\text{O}) = -1$). La prima è vitale e innocua; la seconda è un forte ossidante e disinfettante. Un pedice diverso definisce <em>sempre</em> una sostanza chimica totalmente diversa.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Conteggio atomico con parentesi e coefficiente stechiometrico</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Quanti atomi di ciascun elemento — e quanti atomi totali — sono rappresentati dalla scrittura $4\,\text{Al}_2(\text{SO}_4)_3$?</p>
    <ol class="step-list">
      <li><strong>In $1$ sola unità formula $\text{Al}_2(\text{SO}_4)_3$:</strong>
        <ul>
          <li>$\text{Al}$: $2$ atomi.</li>
          <li>$\text{S}$: $1 \cdot 3 = 3$ atomi.</li>
          <li>$\text{O}$: $4 \cdot 3 = 12$ atomi.</li>
          <li>Totale per unità formula: $2 + 3 + 12 = 17$ atomi.</li>
        </ul>
      </li>
      <li><strong>Moltiplichiamo per il coefficiente stechiometrico $4$:</strong>
        <ul>
          <li>$\text{Al}$: $4 \cdot 2 = \mathbf{8}$ atomi.</li>
          <li>$\text{S}$: $4 \cdot 3 = \mathbf{12}$ atomi.</li>
          <li>$\text{O}$: $4 \cdot 12 = \mathbf{48}$ atomi.</li>
          <li>Totale complessivo: $4 \cdot 17 = \mathbf{68}$ atomi.</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Calcolo del numero di ossidazione in composti e ioni poliatomici</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola il numero di ossidazione dell'elemento sottolineato: (a) $\text{K}_2\underline{\text{Cr}}_2\text{O}_7$ (bicromato di potassio); (b) $\underline{\text{N}}\text{O}_3^-$ (ione nitrato); (c) $\text{Na}_2\underline{\text{O}}_2$ (perossido di sodio).</p>
    <ol class="step-list">
      <li><strong>(a) $\text{K}_2\text{Cr}_2\text{O}_7$ (neutro, somma $= 0$):</strong> $\text{K}$ è alcalino ($+1$), $\text{O}$ è $-2$. Chiamando $x = \text{n.o.}(\text{Cr})$:
      $$2(+1) + 2x + 7(-2) = 0 \implies 2 + 2x - 14 = 0 \implies 2x = +12 \implies \mathbf{x = +6}.$$</li>
      <li><strong>(b) $\text{NO}_3^-$ (carica netta $-1$):</strong> $\text{O}$ è $-2$. Chiamando $x = \text{n.o.}(\text{N})$:
      $$x + 3(-2) = -1 \implies x - 6 = -1 \implies \mathbf{x = +5}.$$</li>
      <li><strong>(c) $\text{Na}_2\text{O}_2$ (neutro, somma $= 0$):</strong> il sodio è un metallo alcalino e ha <em>sempre</em> $\text{n.o.} = +1$ (priorità assoluta sull'ossigeno!):
      $$2(+1) + 2x = 0 \implies 2x = -2 \implies \mathbf{x = -1} \quad (\text{è un perossido!}).$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Riconoscimento rapido di formule minime, molecolari e classi inorganiche</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per ciascuna formula seguente determina la formula minima e la classe di appartenenza: (a) $\text{C}_6\text{H}_{12}\text{O}_6$; (b) $\text{N}_2\text{O}_4$; (c) $\text{Ca(OH)}_2$; (d) $\text{H}_2\text{S}$; (e) $\text{MgCO}_3$.</p>
    <ol class="step-list">
      <li><strong>(a) $\text{C}_6\text{H}_{12}\text{O}_6$:</strong> $\text{MCD}(6,12,6) = 6 \implies$ formula minima <strong>$\text{CH}_2\text{O}$</strong> (composto organico: glucosio).</li>
      <li><strong>(b) $\text{N}_2\text{O}_4$:</strong> $\text{MCD}(2,4) = 2 \implies$ formula minima <strong>$\text{NO}_2$</strong> (ossido acido / anidride).</li>
      <li><strong>(c) $\text{Ca(OH)}_2$:</strong> già minima (un $\text{Ca}$ e due gruppi $\text{OH}^-$) $\implies$ <strong>idrossido</strong> (base).</li>
      <li><strong>(d) $\text{H}_2\text{S}$:</strong> già minima ($\text{H}$ + non metallo senza $\text{O}$) $\implies$ <strong>idracido</strong> (acido solfidrico).</li>
      <li><strong>(e) $\text{MgCO}_3$:</strong> già minima (metallo $\text{Mg}^{2+}$ + anione poliatomico $\text{CO}_3^{2-}$) $\implies$ <strong>sale ternario</strong> (carbonato di magnesio).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 190" width="720" height="190" role="img" aria-label="Anatomia visiva della notazione chimica 3 Ca3(PO4)2 con coefficiente, simboli, pedici e parentesi">
    <rect x="20" y="16" width="680" height="158" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>

    <!-- Formula expression -->
    <text x="235" y="106" font-family="ui-monospace, monospace" font-size="44" font-weight="700" fill="#e3b341" text-anchor="middle">3</text>
    <text x="292" y="106" font-family="system-ui, sans-serif" font-size="44" font-weight="700" fill="#58a6ff" text-anchor="middle">Ca</text>
    <text x="328" y="118" font-family="ui-monospace, monospace" font-size="25" font-weight="700" fill="#39c5cf" text-anchor="middle">3</text>
    <text x="352" y="106" font-family="system-ui, sans-serif" font-size="44" font-weight="400" fill="#9aa4b2" text-anchor="middle">(</text>
    <text x="382" y="106" font-family="system-ui, sans-serif" font-size="44" font-weight="700" fill="#e6edf3" text-anchor="middle">P</text>
    <text x="424" y="106" font-family="system-ui, sans-serif" font-size="44" font-weight="700" fill="#f78166" text-anchor="middle">O</text>
    <text x="454" y="118" font-family="ui-monospace, monospace" font-size="25" font-weight="700" fill="#f78166" text-anchor="middle">4</text>
    <text x="476" y="106" font-family="system-ui, sans-serif" font-size="44" font-weight="400" fill="#9aa4b2" text-anchor="middle">)</text>
    <text x="498" y="118" font-family="ui-monospace, monospace" font-size="25" font-weight="700" fill="#d2a8ff" text-anchor="middle">2</text>

    <!-- Callouts -->
    <line x1="235" y1="62" x2="185" y2="42" stroke="#e3b341" stroke-width="1.6"></line>
    <text x="178" y="42" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="end">Coefficiente</text>
    <text x="178" y="57" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="end">Moltiplica TUTTA la formula</text>

    <line x1="328" y1="126" x2="275" y2="148" stroke="#39c5cf" stroke-width="1.6"></line>
    <text x="268" y="150" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#39c5cf" text-anchor="end">Pedice di Ca</text>
    <text x="268" y="164" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="end">Totale Ca: 3 × 3 = 9 atomi</text>

    <line x1="498" y1="62" x2="540" y2="42" stroke="#d2a8ff" stroke-width="1.6"></line>
    <text x="546" y="42" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="start">Pedice della parentesi</text>
    <text x="546" y="57" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="start">Moltiplica sia P sia O</text>

    <line x1="498" y1="126" x2="540" y2="148" stroke="#3fb950" stroke-width="1.6"></line>
    <text x="546" y="148" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="start">Conteggio finale:</text>
    <text x="546" y="164" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="start">9 Ca · 6 P · 24 O (tot: 39)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Lettura strutturata di una formula chimica con coefficiente stechiometrico, pedici interni e pedice esterno alla parentesi.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 225" width="720" height="225" role="img" aria-label="Schema ad albero di formazione e classificazione dei composti inorganici da metalli e non metalli">
    <defs>
      <marker id="arr-ino" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#9aa4b2"></path>
      </marker>
    </defs>

    <!-- Top Row: Metal vs Non-Metal -->
    <rect x="75" y="18" width="160" height="36" rx="6" fill="rgba(88,166,255,0.18)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="155" y="41" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">METALLO (M)</text>

    <rect x="485" y="18" width="160" height="36" rx="6" fill="rgba(247,129,102,0.18)" stroke="#f78166" stroke-width="1.8"></rect>
    <text x="565" y="41" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">NON METALLO (NM)</text>

    <!-- Arrows +O2 -->
    <line x1="155" y1="54" x2="155" y2="82" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#arr-ino)"></line>
    <text x="166" y="72" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2">+ O₂</text>
    <line x1="565" y1="54" x2="565" y2="82" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#arr-ino)"></line>
    <text x="576" y="72" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2">+ O₂</text>

    <!-- Middle Row: Oxides -->
    <rect x="60" y="84" width="190" height="38" rx="6" fill="#1c2128" stroke="#58a6ff" stroke-width="1.5"></rect>
    <text x="155" y="101" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Ossido basico (es. CaO)</text>
    <text x="155" y="116" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">+ H₂O ↓</text>

    <rect x="470" y="84" width="190" height="38" rx="6" fill="#1c2128" stroke="#f78166" stroke-width="1.5"></rect>
    <text x="565" y="101" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Ossido acido / Anidride (SO₃)</text>
    <text x="565" y="116" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">+ H₂O ↓</text>

    <!-- Arrows +H2O -->
    <line x1="155" y1="122" x2="155" y2="146" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#arr-ino)"></line>
    <line x1="565" y1="122" x2="565" y2="146" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#arr-ino)"></line>

    <!-- Bottom Row: Hydroxide, Salt, Oxyacid -->
    <rect x="45" y="149" width="210" height="44" rx="6" fill="rgba(57,197,207,0.16)" stroke="#39c5cf" stroke-width="1.8"></rect>
    <text x="150" y="168" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">IDROSSIDO (Base)</text>
    <text x="150" y="184" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">M(OH)ₙ · es. Ca(OH)₂</text>

    <rect x="465" y="149" width="210" height="44" rx="6" fill="rgba(227,179,65,0.16)" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="570" y="168" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e3b341" text-anchor="middle">OSSIACIDO (Acido)</text>
    <text x="570" y="184" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">HₙNMOₘ · es. H₂SO₄</text>

    <!-- Convergence to Salt -->
    <line x1="255" y1="171" x2="294" y2="171" stroke="#3fb950" stroke-width="2" marker-end="url(#arr-ino)"></line>
    <line x1="465" y1="171" x2="426" y2="171" stroke="#3fb950" stroke-width="2" marker-end="url(#arr-ino)"></line>
    <rect x="297" y="149" width="126" height="44" rx="6" fill="rgba(63,185,80,0.18)" stroke="#3fb950" stroke-width="2"></rect>
    <text x="360" y="168" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">SALE + H₂O</text>
    <text x="360" y="184" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">es. CaSO₄</text>

    <text x="360" y="212" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">(Nota: NM + H₂ → idracidi es. HCl; anche idracido + idrossido → sale binario + H₂O)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Mappa di classificazione dei composti inorganici: metalli e non metalli seguono due rami paralleli che convergono nella formazione dei sali (neutralizzazione).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere maiuscole e minuscole nei simboli chimici</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere «co» per il cobalto o «CO» per intendere cobalto, oppure «Na» come azoto/argo.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la seconda lettera di un simbolo di due lettere deve essere <em>sempre minuscola</em>; due maiuscole consecutive indicano sempre due elementi distinti legati tra loro ($\text{CO}$ = carbonio + ossigeno; $\text{NO}$ = azoto + ossigeno).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> presta estrema attenzione alla grafica: $\text{Co}$ (cobalto) $\neq$ $\text{CO}$ (monossido di carbonio); $\text{Na}$ = sodio, $\text{N}$ = azoto.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare i simboli latini (specialmente $\text{K}, \text{Na}, \text{Ag}, \text{Au}, \text{Cu}, \text{Fe}$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> associare $\text{P}$ al potassio, $\text{S}$ al sodio, $\text{Ag}$ all'argento o all'oro a caso.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\text{P}$ è il <em>fosforo</em> (<em>phosphorus</em>), $\text{S}$ è lo <em>zolfo</em> (<em>sulfur</em>). Il potassio è $\text{K}$ e il sodio è $\text{Na}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> fissa le 6 coppie più traditrici: $\text{K}$ potassio / $\text{P}$ fosforo; $\text{Na}$ sodio / $\text{S}$ zolfo; $\text{Ag}$ argento / $\text{Au}$ oro.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare che il pedice fuori dalla parentesi moltiplica TUTTO ciò che è dentro</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «In $\text{Mg(NO}_3)_2$ ci sono $1\ \text{Mg}$, $1\ \text{N}$ e $6\ \text{O}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il pedice $2$ fuori dalla parentesi raddoppia l'intero ione nitrato $\text{NO}_3^-$, quindi raddoppia anche l'azoto!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> distribuisci il pedice esterno su ogni elemento interno: $1\ \text{Mg}$, $2\ \text{N}$, $6\ \text{O}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere formula minima e formula molecolare</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il glucosio ha formula minima $\text{C}_6\text{H}_{12}\text{O}_6$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $6, 12$ e $6$ sono tutti divisibili per $6$, quindi quello non è il rapporto intero minimo!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dividi sempre tutti i pedici per il loro Massimo Comun Divisore: $\text{C}_6\text{H}_{12}\text{O}_6 \div 6 \implies$ formula minima <strong>$\text{CH}_2\text{O}$</strong>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Simboli IUPAC:</strong> prima lettera maiuscola, eventuale seconda minuscola ($\text{Co} \neq \text{CO}$). Ricorda i simboli latini: $\text{Na}, \text{K}, \text{Fe}, \text{Cu}, \text{Ag}, \text{Au}, \text{Pb}, \text{Sn}, \text{Hg}$.</li>
    <li><strong>Lettura formule:</strong> il pedice agisce sul simbolo o parentesi immediatamente precedente; il coefficiente davanti alla formula moltiplica <em>tutta</em> la formula.</li>
    <li><strong>Tipi di formule:</strong> minima (rapporto intero più piccolo), molecolare (atomi effettivi nella molecola), di struttura (disposizione dei legami).</li>
    <li><strong>Numeri di ossidazione base:</strong> elemento libero $= 0$; alcalini $= +1$; alcalino-terrosi $= +2$; $\text{F} = -1$; $\text{H} = +1$ (tranne idruri $-1$); $\text{O} = -2$ (tranne perossidi $-1$ e $\text{OF}_2\ +2$).</li>
    <li><strong>Classi inorganiche:</strong> ossidi basici ($\text{MO}$), anidridi ($\text{NMO}$), idrossidi ($\text{M(OH)}_n$), idracidi ($\text{HNM}$), ossiacidi ($\text{HNMO}$), sali. Suffissi: <em>-oso $\to$ -ito</em>, <em>-ico $\to$ -ato</em>.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Associa correttamente il nome italiano al simbolo chimico per i seguenti elementi: <em>potassio, fosforo, sodio, zolfo, rame, argento, oro, piombo, stagno, mercurio</em>.</p>`,
      answer: String.raw`$\text{K, P, Na, S, Cu, Ag, Au, Pb, Sn, Hg}$.`,
      solution: String.raw`
<ul>
  <li>Potassio = $\text{K}$ (<em>kalium</em>) · Fosforo = $\text{P}$ (<em>phosphorus</em>)</li>
  <li>Sodio = $\text{Na}$ (<em>natrium</em>) · Zolfo = $\text{S}$ (<em>sulfur</em>)</li>
  <li>Rame = $\text{Cu}$ (<em>cuprum</em>) · Argento = $\text{Ag}$ (<em>argentum</em>) · Oro = $\text{Au}$ (<em>aurum</em>)</li>
  <li>Piombo = $\text{Pb}$ (<em>plumbum</em>) · Stagno = $\text{Sn}$ (<em>stannum</em>) · Mercurio = $\text{Hg}$ (<em>hydrargyrum</em>)</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Calcola il numero di atomi di ciascun elemento e il numero totale di atomi presenti in: (a) $2\,\text{H}_2\text{SO}_4$; (b) $5\,\text{Fe(OH)}_3$; (c) $3\,(\text{NH}_4)_2\text{CO}_3$.</p>`,
      answer: String.raw`(a) $4\ \text{H}, 2\ \text{S}, 8\ \text{O}$ (tot. $14$); (b) $5\ \text{Fe}, 15\ \text{O}, 15\ \text{H}$ (tot. $35$); (c) $6\ \text{N}, 24\ \text{H}, 3\ \text{C}, 9\ \text{O}$ (tot. $42$).`,
      solution: String.raw`
<ol>
  <li><strong>(a) $2\,\text{H}_2\text{SO}_4$:</strong> $\text{H}=2\cdot2=4$; $\text{S}=2\cdot1=2$; $\text{O}=2\cdot4=8$. Totale $= 14$.</li>
  <li><strong>(b) $5\,\text{Fe(OH)}_3$:</strong> in $1$ unità ci sono $1\ \text{Fe}, 3\ \text{O}, 3\ \text{H}$ ($7$ atomi). Per $5$: $5\ \text{Fe}, 15\ \text{O}, 15\ \text{H}$. Totale $= 35$.</li>
  <li><strong>(c) $3\,(\text{NH}_4)_2\text{CO}_3$:</strong> in $1$ unità ci sono $2\ \text{N}, 8\ \text{H}, 1\ \text{C}, 3\ \text{O}$ ($14$ atomi). Per $3$: $6\ \text{N}, 24\ \text{H}, 3\ \text{C}, 9\ \text{O}$. Totale $= 42$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina il numero di ossidazione dell'elemento sottolineato in ciascuna delle seguenti specie: (a) $\text{H}_2\underline{\text{S}}\text{O}_3$; (b) $\underline{\text{Mn}}\text{O}_4^-$; (c) $\text{Na}\underline{\text{H}}$; (d) $\text{H}\underline{\text{Cl}}\text{O}_4$; (e) $\underline{\text{S}}\text{O}_4^{2-}$.</p>`,
      answer: String.raw`(a) $+4$; (b) $+7$; (c) $-1$; (d) $+7$; (e) $+6$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $\text{H}_2\text{SO}_3$:</strong> $2(+1) + x + 3(-2) = 0 \implies x = \mathbf{+4}$ (acido solforoso).</li>
  <li><strong>(b) $\text{MnO}_4^-$:</strong> $x + 4(-2) = -1 \implies x = \mathbf{+7}$ (ione permanganato).</li>
  <li><strong>(c) $\text{NaH}$ (idruro metallico):</strong> $\text{Na}$ è alcalino ($+1$), quindi $+1 + x = 0 \implies x = \mathbf{-1}$.</li>
  <li><strong>(d) $\text{HClO}_4$:</strong> $+1 + x + 4(-2) = 0 \implies x = \mathbf{+7}$ (acido perclorico).</li>
  <li><strong>(e) $\text{SO}_4^{2-}$:</strong> $x + 4(-2) = -2 \implies x = \mathbf{+6}$ (ione solfato).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Classifica i seguenti sei composti inorganici indicando per ciascuno la classe chimica precisa: $\text{SO}_2$, $\text{Ba(OH)}_2$, $\text{HBr}$, $\text{H}_3\text{PO}_4$, $\text{K}_2\text{O}$, $\text{NaNO}_2$.</p>`,
      answer: String.raw`$\text{SO}_2$ anidride; $\text{Ba(OH)}_2$ idrossido; $\text{HBr}$ idracido; $\text{H}_3\text{PO}_4$ ossiacido; $\text{K}_2\text{O}$ ossido basico; $\text{NaNO}_2$ sale ternario.`,
      solution: String.raw`
<ul>
  <li>$\text{SO}_2$: non metallo + $\text{O}$ $\to$ <strong>ossido acido (anidride solforosa)</strong>.</li>
  <li>$\text{Ba(OH)}_2$: metallo + gruppi $\text{OH}^-$ $\to$ <strong>idrossido (di bario)</strong>.</li>
  <li>$\text{HBr}$: $\text{H}$ + alogeno senza $\text{O}$ $\to$ <strong>idracido (acido bromidrico)</strong>.</li>
  <li>$\text{H}_3\text{PO}_4$: $\text{H}$ + non metallo + $\text{O}$ $\to$ <strong>ossiacido (acido fosforico)</strong>.</li>
  <li>$\text{K}_2\text{O}$: metallo + $\text{O}$ $\to$ <strong>ossido basico (di potassio)</strong>.</li>
  <li>$\text{NaNO}_2$: catione metallico $\text{Na}^+$ + anione $\text{NO}_2^-$ $\to$ <strong>sale ternario (nitrito di sodio)</strong>.</li>
</ul>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quanti atomi di <strong>ossigeno</strong> sono contenuti complessivamente nella scrittura $2\,\text{Ca(NO}_3)_2$?</p>`,
      options: [
        { label: "A", text: String.raw`$3$` },
        { label: "B", text: String.raw`$6$` },
        { label: "C", text: String.raw`$8$` },
        { label: "D", text: String.raw`$12$` },
        { label: "E", text: String.raw`$18$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>In ogni unità formula $\text{Ca(NO}_3)_2$ ci sono $2$ gruppi nitrato ($\text{NO}_3^-$), ciascuno contenente $3$ atomi di ossigeno, per un totale di $2 \cdot 3 = 6$ atomi di $\text{O}$. Moltiplicando per il coefficiente stechiometrico $2$ davanti alla formula si ottiene $2 \cdot 6 = \mathbf{12}$ atomi di ossigeno.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($3$):</strong> legge solo il pedice interno di $\text{O}$.</li>
    <li><strong>B ($6$):</strong> dimentica il coefficiente stechiometrico $2$ davanti alla formula.</li>
    <li><strong>C ($8$):</strong> somma $2 + 3 = 5$ o moltiplica in modo errato.</li>
    <li><strong>E ($18$):</strong> conteggia il numero totale di tutti gli atomi nella scrittura ($2 \cdot (1+2+6) = 18$), non solo quelli di ossigeno!</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In quale dei seguenti composti lo zolfo ($\text{S}$) presenta numero di ossidazione <strong>$+6$</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{H}_2\text{S}$` },
        { label: "B", text: String.raw`$\text{SO}_2$` },
        { label: "C", text: String.raw`$\text{Na}_2\text{SO}_3$` },
        { label: "D", text: String.raw`$\text{H}_2\text{SO}_4$` },
        { label: "E", text: String.raw`$\text{S}_8$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>In $\text{H}_2\text{SO}_4$ (acido solforico), ponendo $\text{H}=+1$ e $\text{O}=-2$, si ottiene:</p>
$$2(+1) + \text{n.o.}(\text{S}) + 4(-2) = 0 \implies \text{n.o.}(\text{S}) = 8 - 2 = \mathbf{+6}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\text{H}_2\text{S}$):</strong> $2(+1) + x = 0 \implies x = -2$.</li>
    <li><strong>B ($\text{SO}_2$):</strong> $x + 2(-2) = 0 \implies x = +4$.</li>
    <li><strong>C ($\text{Na}_2\text{SO}_3$):</strong> $2(+1) + x + 3(-2) = 0 \implies x = +4$ (solfito).</li>
    <li><strong>E ($\text{S}_8$):</strong> elemento allo stato elementare $\implies x = 0$.</li>
  </ul>
</div>
`
    }
  ]
};
