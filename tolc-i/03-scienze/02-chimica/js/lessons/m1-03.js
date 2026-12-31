window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-03"] = {
  id: "m1-03",
  sections: {
    intro: String.raw`
<p>Questa lezione integra il percorso del Modulo 1 collegando il numero di elettroni dell'atomo (lezione 1.2) alla <strong>tavola periodica</strong> (lezione 1.4) e ai <strong>legami chimici</strong> (Modulo 2).</p>
<p>La posizione di ogni elemento nella tavola periodica, la sua tendenza a formare cationi o anioni, il numero di legami covalenti che può instaurare e l'ibridazione del carbonio in chimica organica discendono direttamente da un'unica informazione: come si distribuiscono gli elettroni nei livelli energetici e negli <strong>orbitali</strong>, e quanti sono gli <strong>elettroni di valenza</strong> nel guscio esterno.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere tra orbita classica e <strong>orbitale atomico</strong>, comprendendo il ruolo dei numeri quantici $n, l, m, m_s$ e la capienza massima dei sottolivelli $s, p, d, f$.</li>
  <li>Scrivere correttamente la <strong>configurazione elettronica</strong> completa e compatta (con gas nobile) degli elementi principali e degli ioni più comuni, applicando il <strong>principio di Aufbau</strong>, il <strong>principio di esclusione di Pauli</strong> e la <strong>regola di Hund</strong>.</li>
  <li>Identificare gli <strong>elettroni di valenza</strong> e rappresentarli con i <strong>simboli di Lewis</strong>.</li>
  <li>Applicare la <strong>regola dell'ottetto</strong> per prevedere la stabilità dei gas nobili e la carica degli ioni monoatomici principali.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalla lezione <a href="#lesson/m1-02">1.2 — Struttura dell'atomo</a> occorre saper determinare il numero totale di elettroni ($n_e = Z - c$) di un atomo neutro o di uno ione e ricordare il concetto di livelli energetici quantizzati introdotto da Bohr.</p>
`,
    theory: String.raw`
<h3>1. Dall'orbita di Bohr all'orbitale atomico</h3>
<p>Nel 1927 il <strong>principio di indeterminazione di Heisenberg</strong> stabilì che per un elettrone è fisicamente impossibile conoscere simultaneamente e con precisione arbitraria sia la posizione sia la velocità (quantità di moto). Di conseguenza, il concetto di «orbita» circolare netta del modello di Bohr fu sostituito nella meccanica quantistica da quello di <strong>orbitale atomico</strong>: una funzione d'onda matematica ($\psi$) che descrive la regione tridimensionale attorno al nucleo in cui esiste un'elevata probabilità (convenzionalmente circa il $90\%$) di trovare l'elettrone.</p>
<p>Ciascun orbitale e ciascun elettrone sono individuati univocamente da una quaterna di <strong>numeri quantici</strong>:</p>
<ul>
  <li><strong>Numero quantico principale ($n = 1, 2, 3, \dots$):</strong> determina essenzialmente l'energia e la dimensione del livello (guscio) elettronico. Al crescere di $n$ aumentano distanza media dal nucleo ed energia.</li>
  <li><strong>Numero quantico secondario o angolare ($l = 0, 1, \dots, n-1$):</strong> individua il <em>sottolivello</em> e la <strong>forma geometrica</strong> dell'orbitale. I valori $l = 0, 1, 2, 3$ corrispondono alle lettere storiche <strong>$s, p, d, f$</strong>. Gli orbitali $s$ sono sferici; gli orbitali $p$ sono bilobati (a «manubrio») orientati lungo gli assi $x, y, z$.</li>
  <li><strong>Numero quantico magnetico ($m = -l, \dots, 0, \dots, +l$):</strong> indica l'<strong>orientazione spaziale</strong> dell'orbitale. Per ogni sottolivello ci sono quindi $2l + 1$ orbitali degeneri (cioè alla stessa energia): $1$ orbitale $s$, $3$ orbitali $p$, $5$ orbitali $d$, $7$ orbitali $f$.</li>
  <li><strong>Numero quantico di spin ($m_s = +\frac{1}{2}$ oppure $-\frac{1}{2}$):</strong> descrive una proprietà magnetica intrinseca dell'elettrone (rappresentata schematicamente con freccia in su $\uparrow$ o in giù $\downarrow$).</li>
</ul>

<h3>2. Le tre regole di riempimento degli orbitali</h3>
<p>La distribuzione degli elettroni negli orbitali nello <strong>stato fondamentale</strong> (energia minima) obbedisce a tre regole rigorose:</p>
<ol>
  <li><strong>Principio di Aufbau (costruzione progressiva):</strong> gli elettroni occupano per primi gli orbitali a energia minore e via via quelli a energia crescente. L'ordine di riempimento dipende dal valore crescente di $n + l$ (e, a parità di $n + l$, cresce con $n$). Questo produce la celebre sequenza della regola diagonale:
  $$1s \to 2s \to 2p \to 3s \to 3p \to 4s \to 3d \to 4p \to 5s \to 4d \to 5p \to 6s \dots$$
  Si noti che il sottolivello $4s$ ha energia leggermente inferiore al $3d$ e viene riempito prima.</li>
  <li><strong>Principio di esclusione di Pauli:</strong> in un atomo non possono esistere due elettroni con tutti e quattro i numeri quantici uguali. Quindi <strong>ogni orbitale può ospitare al massimo $2$ elettroni</strong>, e se sono due devono avere <em>spin antiparallelo</em> ($\uparrow\downarrow$). Da qui derivano le capienze massime: $s^2$, $p^6$, $d^{10}$, $f^{14}$.</li>
  <li><strong>Regola di Hund (massima molteplicità):</strong> quando si riempiono orbitali <em>degeneri</em> (della stessa energia, come i tre orbitali $2p$), gli elettroni tendono a occuparne il massimo numero possibile con <strong>spin parallelo</strong> (spaiati), prima di iniziare ad appaiarsi. Ciò minimizza la repulsione elettrostatica tra cariche negative.</li>
</ol>

<h3>3. Configurazione elettronica compatta ed eccezioni notevoli</h3>
<p>Per evitare scritture lunghe, si usa spesso la <strong>configurazione compatta (o abbreviata)</strong>, racchiudendo tra parentesi quadre il simbolo del gas nobile che precede l'elemento e indicando solo gli elettroni successivi. Ad esempio, il sodio ($\text{Na}, Z=11$) si scrive $[\text{Ne}]\,3s^1$ invece di $1s^2\,2s^2\,2p^6\,3s^1$.</p>
<p>Per quanto riguarda gli <strong>ioni dei metalli di transizione</strong>, occorre ricordare una regola fondamentale: nella ionizzazione gli elettroni vengono rimossi per primi dal livello con <strong>$n$ più alto</strong> (quindi prima dal $4s$ e poi dal $3d$!). Per esempio, $\text{Fe}$ ($Z=26$) è $[\text{Ar}]\,4s^2\,3d^6$, ma $\text{Fe}^{2+}$ è $[\text{Ar}]\,3d^6$ (non $4s^2\,3d^4$).</p>

<h3>4. Elettroni di valenza, simboli di Lewis e regola dell'ottetto</h3>
<p>Gli elettroni situati nel livello energetico più esterno (massimo $n$ per gli elementi dei gruppi principali) sono gli <strong>elettroni di valenza</strong>. Sono gli unici a partecipare effettivamente alla formazione dei legami chimici, perché gli elettroni interni (<em>di core</em>) sono fortemente trattenuti dal nucleo e schermati.</p>
<p>La <strong>notazione di Lewis</strong> rappresenta il simbolo dell'elemento circondato da tanti punti quanti sono gli elettroni di valenza (disposti prima uno per lato sui quattro lati immaginari del simbolo e poi appaiati dal quinto in poi). Per gli elementi dei gruppi principali (1, 2 e 13–18), il numero di elettroni di valenza coincide con la cifra delle unità del numero di gruppo IUPAC (es. gruppo 1 $\to 1$, gruppo 2 $\to 2$, gruppo 14 $\to 4$, gruppo 17 $\to 7$, gruppo 18 $\to 8$, con l'unica eccezione dell'elio $\text{He}$ che ne ha $2$).</p>
<p>I gas nobili possiedono il guscio esterno completamente pieno ($ns^2\,np^6$, cioè <strong>$8$ elettroni di valenza</strong>, o $2$ nel caso dell'elio: <em>duetto</em>), condizione associata a straordinaria stabilità chimica. La <strong>regola dell'ottetto</strong> afferma che gli atomi degli elementi principali tendono a cedere, acquistare o condividere elettroni per raggiungere la configurazione elettronica stabile del gas nobile più vicino.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Orbitale atomico</div>
  <p>Si definisce <strong>orbitale atomico</strong> la regione di spazio intorno al nucleo, descritta dalla funzione d'onda $\psi_{n,l,m}$, in cui è massima la probabilità (convenzionalmente $90\%$) di trovare l'elettrone. Non è una traiettoria rigida, bensì una distribuzione di probabilità.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Configurazione elettronica</div>
  <p>La <strong>configurazione elettronica</strong> di un atomo (o ione) nello stato fondamentale indica come sono distribuiti i suoi elettroni nei diversi livelli e sottolivelli energetici in ordine crescente di energia (es. $\text{O}$: $1s^2\,2s^2\,2p^4$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Elettroni di valenza ed elettroni spaiati</div>
  <p>Gli <strong>elettroni di valenza</strong> sono gli elettroni del guscio energetico più esterno, responsabili del comportamento chimico e dei legami. Un elettrone si dice <strong>spaiato</strong> se occupa da solo un orbitale (specie <em>paramagnetiche</em>, attratte da un campo magnetico); se tutti gli elettroni sono appaiati la specie è <em>diamagnetica</em>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Regola dell'ottetto</div>
  <p>Tendenza empirica degli atomi degli elementi dei gruppi principali a raggiungere una configurazione elettronica esterna completa di $8$ elettroni ($ns^2\,np^6$, o $2$ per il primo livello), cedendo, acquistando o condividendo elettroni con altri atomi.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Regole matematiche dei numeri quantici e capacità dei livelli</div>
  <ul>
    <li><strong>Livello principale $n$:</strong> $n \in \{1, 2, 3, 4, \dots\}$.</li>
    <li><strong>Sottolivello $l$:</strong> interi con $0 \le l \le n - 1$ ($l=0:s,\ l=1:p,\ l=2:d,\ l=3:f$).</li>
    <li><strong>Orientazione $m$:</strong> interi con $-l \le m \le +l$. Numero di orbitali nel sottolivello: $2l + 1$.</li>
    <li><strong>Spin $m_s$:</strong> solo $+\frac{1}{2}$ o $-\frac{1}{2}$.</li>
    <li><strong>Numero totale di orbitali nel livello $n$:</strong> $n^2$.</li>
    <li><strong>Numero massimo di elettroni nel livello $n$:</strong> $2n^2$ (quindi: $n=1 \to 2$; $n=2 \to 8$; $n=3 \to 18$; $n=4 \to 32$).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Sottolivello</th>
        <th>Valore di $l$</th>
        <th>Valori possibili di $m$</th>
        <th>N. di orbitali ($2l+1$)</th>
        <th>Elettroni massimi ($2(2l+1)$)</th>
        <th>Forma caratteristica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$s$</td>
        <td>$0$</td>
        <td>$0$</td>
        <td>$1$</td>
        <td>$2$</td>
        <td>Sferica</td>
      </tr>
      <tr>
        <td>$p$</td>
        <td>$1$</td>
        <td>$-1, 0, +1$</td>
        <td>$3$</td>
        <td>$6$</td>
        <td>Bilobata (lungo $x, y, z$)</td>
      </tr>
      <tr>
        <td>$d$</td>
        <td>$2$</td>
        <td>$-2, -1, 0, +1, +2$</td>
        <td>$5$</td>
        <td>$10$</td>
        <td>Tetralobata (4 orbitali) + toroide</td>
      </tr>
      <tr>
        <td>$f$</td>
        <td>$3$</td>
        <td>$-3, -2, -1, 0, +1, +2, +3$</td>
        <td>$7$</td>
        <td>$14$</td>
        <td>Multilobata complessa</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Gas nobili di riferimento per la notazione compatta</div>
  $$[\text{He}]: Z = 2 \quad|\quad [\text{Ne}]: Z = 10 \quad|\quad [\text{Ar}]: Z = 18 \quad|\quad [\text{Kr}]: Z = 36 \quad|\quad [\text{Xe}]: Z = 54$$
  <p><strong>Nota:</strong> memorizzare questa sequenza ($2, 10, 18, 36, 54$) permette di ricavare in pochi secondi periodo, gruppo e configurazione di valenza di qualunque elemento del TOLC-I senza nemmeno guardare la tavola periodica.</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché il livello $n$-esimo contiene esattamente $n^2$ orbitali e $2n^2$ elettroni?</div>
  <p>Nel livello $n$ il numero quantico $l$ varia da $0$ a $n - 1$, e per ciascun valore di $l$ vi sono esattamente $2l + 1$ orbitali. Il numero totale di orbitali del livello $n$ è dunque la somma dei primi $n$ numeri dispari:</p>
  $$N_{\text{orb}}(n) = \sum_{l=0}^{n-1} (2l + 1) = 1 + 3 + 5 + \dots + (2n - 1) = n^2.$$
  <p>Poiché per il principio di esclusione di Pauli ciascun orbitale può contenere al massimo $2$ elettroni (con spin $+\frac{1}{2}$ e $-\frac{1}{2}$), la capienza massima del livello $n$ risulta:</p>
  $$N_{e,\max}(n) = 2 \cdot N_{\text{orb}}(n) = 2n^2. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché l'orbitale $4s$ si riempie prima del $3d$?</div>
  <p>Nell'atomo di idrogeno (un solo elettrone, nessuna schermatura) l'energia dipende solo da $n$, quindi $3d$ e $4s$ sarebbero degeneri. Negli <strong>atomi polielettronici</strong> gli elettroni più interni schermano la carica nucleare. L'orbitale $4s$ (sferico) possiede una piccola ma significativa probabilità di trovarsi molto vicino al nucleo (<em>effetto di penetrazione</em>), risentendo di una carica nucleare efficace più alta rispetto all'orbitale $3d$, che rimane più schermato dagli elettroni $n=1,2,3$. Per questo il livello $4s$ risulta energeticamente più basso del $3d$ al momento del riempimento (regola empirica $n + l$: per $4s$ vale $4 + 0 = 4$; per $3d$ vale $3 + 2 = 5$).</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Configurazione completa, compatta ed elettroni spaiati</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Scrivi la configurazione elettronica completa e compatta del <strong>fosforo</strong> ($\text{P}$, $Z = 15$), indica quanti elettroni di valenza possiede e quanti elettroni spaiati presenta nello stato fondamentale.</p>
    <ol class="step-list">
      <li>Dobbiamo sistemare $15$ elettroni seguendo l'ordine di Aufbau:
      $$1s^2\,(2) \to 2s^2\,(4) \to 2p^6\,(10) \to 3s^2\,(12) \to 3p^3\,(15).$$</li>
      <li>Notazione compatta: poiché $1s^2\,2s^2\,2p^6$ corrisponde al neon ($Z = 10$), scriviamo <strong>$[\text{Ne}]\,3s^2\,3p^3$</strong>.</li>
      <li><strong>Elettroni di valenza:</strong> il livello esterno è $n = 3$, che ospita $2 + 3 = \mathbf{5}$ elettroni di valenza.</li>
      <li><strong>Elettroni spaiati (regola di Hund):</strong> nel sottolivello $3p$ vi sono $3$ orbitali degeneri e $3$ elettroni; ciascuno occupa un orbitale distinto con spin parallelo ($\uparrow\ \uparrow\ \uparrow$). Quindi il fosforo ha <strong>$3$ elettroni spaiati</strong> (è paramagnetico).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Configurazione di un metallo di transizione e del suo catione</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Scrivi la configurazione elettronica compatta del <strong>ferro</strong> ($\text{Fe}$, $Z = 26$) e dello ione $\text{Fe}^{2+}$.</p>
    <ol class="step-list">
      <li>Partiamo dal gas nobile precedente, l'argon ($[\text{Ar}]$, $Z = 18$). Restano $26 - 18 = 8$ elettroni da distribuire.</li>
      <li>Secondo l'ordine di Aufbau, dopo $3p^6$ si riempie il $4s$ ($2\ e^-$) e poi il $3d$ (i restanti $6\ e^-$):
      $$\text{Fe}: \ [\text{Ar}]\,4s^2\,3d^6.$$</li>
      <li>Per ottenere $\text{Fe}^{2+}$ dobbiamo togliere $2$ elettroni. Nei metalli di transizione si tolgono <strong>sempre prima gli elettroni dal livello con $n$ maggiore</strong>, cioè il $4s$:
      $$\text{Fe}^{2+}: \ [\text{Ar}]\,3d^6.$$</li>
      <li>Nota extra: per formare $\text{Fe}^{3+}$ si toglie un ulteriore elettrone dal $3d$, ottenendo $[\text{Ar}]\,3d^5$ (sottolivello $d$ <em>semipieno</em>, particolarmente stabile: ecco perché $\text{Fe}^{3+}$ è così comune in natura!).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Verifica di quaterne di numeri quantici valide e identità chimica</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina quali delle seguenti quaterne $(n, l, m, m_s)$ sono ammissibili per un elettrone in un atomo e spiega perché le altre sono vietate: (a) $(2, 2, 0, +\frac{1}{2})$; (b) $(3, 1, -1, -\frac{1}{2})$; (c) $(3, 0, +1, +\frac{1}{2})$; (d) $(1, 0, 0, +1)$.</p>
    <ol class="step-list">
      <li><strong>(a) $(2, 2, 0, +\frac{1}{2})$:</strong> <em>vietata</em>, perché deve valere $l \le n - 1$; per $n = 2$ non può esistere $l = 2$ (non esiste l'orbitale $2d$).</li>
      <li><strong>(b) $(3, 1, -1, -\frac{1}{2})$:</strong> <em>valida</em>! $n = 3 \ge 1$; $l = 1 \le 2$ (sottolivello $3p$); $m = -1 \in \{-1, 0, +1\}$; $m_s = -\frac{1}{2}$. Descrive un elettrone in un orbitale $3p$.</li>
      <li><strong>(c) $(3, 0, +1, +\frac{1}{2})$:</strong> <em>vietata</em>, perché se $l = 0$ (orbitale $s$) l'unico valore permesso per $m$ è $0$, non $+1$.</li>
      <li><strong>(d) $(1, 0, 0, +1)$:</strong> <em>vietata</em>, perché il numero quantico di spin $m_s$ può assumere solo i valori $+\frac{1}{2}$ o $-\frac{1}{2}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 260" width="720" height="260" role="img" aria-label="Schema diagonale del principio di Aufbau per l'ordine di riempimento degli orbitali">
    <defs>
      <marker id="arr-auf" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#f78166"></path>
      </marker>
    </defs>

    <!-- Title -->
    <text x="195" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Regola diagonale (Aufbau)</text>

    <!-- Rows n = 1..5 -->
    <g font-family="ui-monospace, monospace" font-size="14" font-weight="700" text-anchor="middle">
      <!-- Column headers -->
      <text x="90" y="48" font-size="11" fill="#9aa4b2">l=0</text>
      <text x="165" y="48" font-size="11" fill="#9aa4b2">l=1</text>
      <text x="240" y="48" font-size="11" fill="#9aa4b2">l=2</text>
      <text x="315" y="48" font-size="11" fill="#9aa4b2">l=3</text>

      <!-- n labels -->
      <text x="38" y="79" font-size="11.5" fill="#9aa4b2">n=1</text>
      <text x="38" y="119" font-size="11.5" fill="#9aa4b2">n=2</text>
      <text x="38" y="159" font-size="11.5" fill="#9aa4b2">n=3</text>
      <text x="38" y="199" font-size="11.5" fill="#9aa4b2">n=4</text>
      <text x="38" y="239" font-size="11.5" fill="#9aa4b2">n=5</text>

      <!-- Subshell boxes -->
      <rect x="65" y="59" width="50" height="28" rx="5" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="1.5"></rect>
      <text x="90" y="78" fill="#e6edf3">1s</text>

      <rect x="65" y="99" width="50" height="28" rx="5" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="1.5"></rect>
      <text x="90" y="118" fill="#e6edf3">2s</text>
      <rect x="140" y="99" width="50" height="28" rx="5" fill="rgba(57,197,207,0.16)" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="165" y="118" fill="#e6edf3">2p</text>

      <rect x="65" y="139" width="50" height="28" rx="5" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="1.5"></rect>
      <text x="90" y="158" fill="#e6edf3">3s</text>
      <rect x="140" y="139" width="50" height="28" rx="5" fill="rgba(57,197,207,0.16)" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="165" y="158" fill="#e6edf3">3p</text>
      <rect x="215" y="139" width="50" height="28" rx="5" fill="rgba(63,185,80,0.16)" stroke="#3fb950" stroke-width="1.5"></rect>
      <text x="240" y="158" fill="#e6edf3">3d</text>

      <rect x="65" y="179" width="50" height="28" rx="5" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="1.5"></rect>
      <text x="90" y="198" fill="#e6edf3">4s</text>
      <rect x="140" y="179" width="50" height="28" rx="5" fill="rgba(57,197,207,0.16)" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="165" y="198" fill="#e6edf3">4p</text>
      <rect x="215" y="179" width="50" height="28" rx="5" fill="rgba(63,185,80,0.16)" stroke="#3fb950" stroke-width="1.5"></rect>
      <text x="240" y="198" fill="#e6edf3">4d</text>
      <rect x="290" y="179" width="50" height="28" rx="5" fill="rgba(210,168,255,0.16)" stroke="#d2a8ff" stroke-width="1.5"></rect>
      <text x="315" y="198" fill="#e6edf3">4f</text>

      <rect x="65" y="219" width="50" height="28" rx="5" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="1.5"></rect>
      <text x="90" y="238" fill="#e6edf3">5s</text>
      <rect x="140" y="219" width="50" height="28" rx="5" fill="rgba(57,197,207,0.16)" stroke="#39c5cf" stroke-width="1.5"></rect>
      <text x="165" y="238" fill="#e6edf3">5p</text>
      <rect x="215" y="219" width="50" height="28" rx="5" fill="rgba(63,185,80,0.16)" stroke="#3fb950" stroke-width="1.5"></rect>
      <text x="240" y="238" fill="#e6edf3">5d</text>
    </g>

    <!-- Diagonal arrows -->
    <g stroke="#f78166" stroke-width="1.7" stroke-opacity="0.9" marker-end="url(#arr-auf)">
      <line x1="120" y1="58" x2="64" y2="91"></line>
      <line x1="120" y1="98" x2="64" y2="131"></line>
      <line x1="194" y1="98" x2="64" y2="169"></line>
      <line x1="194" y1="138" x2="64" y2="209"></line>
      <line x1="270" y1="138" x2="112" y2="225"></line>
    </g>

    <!-- Right panel: sequence -->
    <rect x="385" y="34" width="315" height="210" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="542" y="60" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">Ordine crescente di energia (n + l)</text>

    <g font-family="ui-monospace, monospace" font-size="12.5" fill="#e6edf3" text-anchor="middle">
      <text x="542" y="92">1s² → 2s² → 2p⁶ → 3s² → 3p⁶</text>
      <text x="542" y="118" fill="#3fb950" font-weight="700">→ 4s² → 3d¹⁰ → 4p⁶ → 5s²</text>
      <text x="542" y="144">→ 4d¹⁰ → 5p⁶ → 6s² → 4f¹⁴ …</text>
    </g>

    <line x1="415" y1="164" x2="670" y2="164" stroke="#30363d" stroke-width="1"></line>
    <text x="542" y="187" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">Ricorda le 3 regole d'oro:</text>
    <text x="542" y="207" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">1. Aufbau: energia minima prima</text>
    <text x="542" y="224" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">2. Pauli: max 2 e⁻ opposti per orbitale</text>
    <text x="542" y="239" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">3. Hund: prima tutti spaiati (↑ ↑ ↑)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Schema diagonale di Aufbau: leggendo le frecce oblique dall'alto a destra verso il basso a sinistra si ottiene l'esatta sequenza di riempimento degli orbitali (inclusa l'inversione $4s$ prima di $3d$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 190" width="720" height="190" role="img" aria-label="Diagramma a caselle degli orbitali dell'ossigeno e dell'azoto secondo la regola di Hund">
    <!-- Left panel: Nitrogen -->
    <rect x="20" y="16" width="328" height="158" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="184" y="42" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Azoto — N (Z = 7): 1s² 2s² 2p³</text>

    <!-- 1s box -->
    <rect x="52" y="76" width="38" height="38" rx="4" fill="rgba(88,166,255,0.12)" stroke="#58a6ff" stroke-width="1.5"></rect>
    <text x="71" y="102" font-family="ui-monospace, monospace" font-size="18" fill="#e6edf3" text-anchor="middle">↑↓</text>
    <text x="71" y="132" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="middle">1s</text>

    <!-- 2s box -->
    <rect x="114" y="76" width="38" height="38" rx="4" fill="rgba(57,197,207,0.12)" stroke="#39c5cf" stroke-width="1.5"></rect>
    <text x="133" y="102" font-family="ui-monospace, monospace" font-size="18" fill="#e6edf3" text-anchor="middle">↑↓</text>
    <text x="133" y="132" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="middle">2s</text>

    <!-- 2p boxes -->
    <rect x="182" y="76" width="38" height="38" rx="4" fill="rgba(63,185,80,0.12)" stroke="#3fb950" stroke-width="1.5"></rect>
    <text x="201" y="102" font-family="ui-monospace, monospace" font-size="18" fill="#3fb950" text-anchor="middle">↑</text>
    <rect x="224" y="76" width="38" height="38" rx="4" fill="rgba(63,185,80,0.12)" stroke="#3fb950" stroke-width="1.5"></rect>
    <text x="243" y="102" font-family="ui-monospace, monospace" font-size="18" fill="#3fb950" text-anchor="middle">↑</text>
    <rect x="266" y="76" width="38" height="38" rx="4" fill="rgba(63,185,80,0.12)" stroke="#3fb950" stroke-width="1.5"></rect>
    <text x="285" y="102" font-family="ui-monospace, monospace" font-size="18" fill="#3fb950" text-anchor="middle">↑</text>
    <text x="243" y="132" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="middle">2p (3 spaiati)</text>

    <text x="184" y="158" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950" text-anchor="middle">5 e⁻ di valenza · Simbolo Lewis: ·N· con 1 coppia + 3 singoli</text>

    <!-- Right panel: Oxygen -->
    <rect x="372" y="16" width="328" height="158" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="536" y="42" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e3b341" text-anchor="middle">Ossigeno — O (Z = 8): 1s² 2s² 2p⁴</text>

    <rect x="404" y="76" width="38" height="38" rx="4" fill="rgba(88,166,255,0.12)" stroke="#58a6ff" stroke-width="1.5"></rect>
    <text x="423" y="102" font-family="ui-monospace, monospace" font-size="18" fill="#e6edf3" text-anchor="middle">↑↓</text>
    <text x="423" y="132" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="middle">1s</text>

    <rect x="466" y="76" width="38" height="38" rx="4" fill="rgba(57,197,207,0.12)" stroke="#39c5cf" stroke-width="1.5"></rect>
    <text x="485" y="102" font-family="ui-monospace, monospace" font-size="18" fill="#e6edf3" text-anchor="middle">↑↓</text>
    <text x="485" y="132" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="middle">2s</text>

    <rect x="534" y="76" width="38" height="38" rx="4" fill="rgba(227,179,65,0.14)" stroke="#e3b341" stroke-width="1.5"></rect>
    <text x="553" y="102" font-family="ui-monospace, monospace" font-size="18" fill="#e6edf3" text-anchor="middle">↑↓</text>
    <rect x="576" y="76" width="38" height="38" rx="4" fill="rgba(63,185,80,0.12)" stroke="#3fb950" stroke-width="1.5"></rect>
    <text x="595" y="102" font-family="ui-monospace, monospace" font-size="18" fill="#3fb950" text-anchor="middle">↑</text>
    <rect x="618" y="76" width="38" height="38" rx="4" fill="rgba(63,185,80,0.12)" stroke="#3fb950" stroke-width="1.5"></rect>
    <text x="637" y="102" font-family="ui-monospace, monospace" font-size="18" fill="#3fb950" text-anchor="middle">↑</text>
    <text x="595" y="132" font-family="ui-monospace, monospace" font-size="11.5" fill="#9aa4b2" text-anchor="middle">2p (2 spaiati)</text>

    <text x="536" y="158" font-family="system-ui, sans-serif" font-size="11.5" fill="#e3b341" text-anchor="middle">6 e⁻ di valenza · 2 coppie solitarie + 2 singoli (2 legami)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Riempimento degli orbitali secondo la regola di Hund: in $\text{N}$ i tre elettroni $2p$ restano spaiati; in $\text{O}$ solo il quarto elettrone $2p$ si appaia con spin antiparallelo, lasciando $2$ elettroni spaiati.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Appaiare subito gli elettroni nei sottolivelli $p$ o $d$ violando Hund</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il carbonio ($1s^2\,2s^2\,2p^2$) riempie il primo orbitale $2p_x$ con due elettroni ($\uparrow\downarrow$) e quindi non ha elettroni spaiati».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> violerebbe la regola di Hund. Due elettroni nello stesso orbitale subiscono una forte repulsione elettrostatica rispetto a due elettroni in orbitali degeneri distinti.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> posiziona sempre un elettrone in ciascun orbitale degenere con spin parallelo prima di iniziare gli appaiamenti: $\text{C}$ ha $2p_x^1\,2p_y^1$ ($2$ elettroni spaiati nello stato fondamentale).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Riempire $3d$ prima di $4s$ negli atomi neutri</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il potassio ($Z = 19$) termina in $3d^1$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per la regola di Aufbau l'orbitale $4s$ ($n+l=4$) ha energia minore di $3d$ ($n+l=5$), quindi il 19° elettrone entra in $4s^1$ (e il potassio è infatti nel $4^\circ$ periodo, gruppo 1).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> segui la sequenza $\dots 3p^6 \to 4s^2 \to 3d^{10} \to 4p^6$. Il $3d$ inizia a riempirsi solo con lo scandio ($Z = 21$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Rimuovere gli elettroni da $3d$ invece che da $4s$ quando si formano cationi di transizione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{Zn}$ è $[\text{Ar}]\,4s^2\,3d^{10}$, quindi $\text{Zn}^{2+}$ è $[\text{Ar}]\,4s^2\,3d^8$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quando gli orbitali sono occupati, gli elettroni più esterni (a $n$ più elevato, qui $n = 4$) sono i primi a essere strappati durante la ionizzazione.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> rimuovi prima gli elettroni dal livello con $n$ maggiore: $\text{Zn}^{2+}$ è $[\text{Ar}]\,3d^{10}$ (configurazione molto stabile a guscio $d$ completo).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il numero di elettroni totali con gli elettroni di valenza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Lo zolfo ($Z = 16$) ha $16$ elettroni di valenza, o $4$ perché finisce in $3p^4$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> gli elettroni di valenza sono <em>tutti</em> quelli del livello esterno $n_{\max}$, sommando sia il sottolivello $s$ sia il sottolivello $p$ di quel livello!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per $\text{S}$ ($[\text{Ne}]\,3s^2\,3p^4$), $n_{\max} = 3$: gli elettroni di valenza sono $2 + 4 = 6$ (infatti lo zolfo appartiene al gruppo 16).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Numeri quantici:</strong> $n \ge 1$ (livello/energia), $0 \le l \le n-1$ (forma: $s, p, d, f$), $-l \le m \le +l$ (orientazione, $2l+1$ orbitali), $m_s = \pm \frac{1}{2}$ (spin).</li>
    <li><strong>Capacità:</strong> livello $n$ ospita $n^2$ orbitali e massimo $2n^2$ elettroni. Sottolivelli: $s^2, p^6, d^{10}, f^{14}$.</li>
    <li><strong>Regole di riempimento:</strong> Aufbau ($1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p\dots$), Pauli (max $2\ e^-$ opposti per orbitale), Hund (prima tutti spaiati a spin parallelo).</li>
    <li><strong>Ionizzazione dei metalli $d$:</strong> si rimuovono per primi gli elettroni dal livello con $n$ maggiore (prima $4s$, poi $3d$).</li>
    <li><strong>Valenza e ottetto:</strong> gli elettroni del guscio esterno (sommando $ns$ e $np$) determinano la reattività, il simbolo di Lewis e la tendenza a raggiungere l'ottetto stabile ($8\ e^-$, o $2\ e^-$ per $\text{H}/\text{He}$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Scrivi la configurazione elettronica completa e quella compatta (con gas nobile) per: (a) <strong>alluminio</strong> ($\text{Al}, Z=13$); (b) <strong>calcio</strong> ($\text{Ca}, Z=20$); (c) <strong>cloro</strong> ($\text{Cl}, Z=17$). Indica per ciascuno il numero di elettroni di valenza.</p>`,
      answer: String.raw`(a) $[\text{Ne}]\,3s^2\,3p^1$ ($3\ e^-$); (b) $[\text{Ar}]\,4s^2$ ($2\ e^-$); (c) $[\text{Ne}]\,3s^2\,3p^5$ ($7\ e^-$).`,
      solution: String.raw`
<ol>
  <li><strong>$\text{Al}$ ($Z = 13$):</strong> $1s^2\,2s^2\,2p^6\,3s^2\,3p^1 = [\text{Ne}]\,3s^2\,3p^1$. Guscio esterno $n=3$: $2 + 1 = \mathbf{3}$ elettroni di valenza.</li>
  <li><strong>$\text{Ca}$ ($Z = 20$):</strong> $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2 = [\text{Ar}]\,4s^2$. Guscio esterno $n=4$: $\mathbf{2}$ elettroni di valenza.</li>
  <li><strong>$\text{Cl}$ ($Z = 17$):</strong> $1s^2\,2s^2\,2p^6\,3s^2\,3p^5 = [\text{Ne}]\,3s^2\,3p^5$. Guscio esterno $n=3$: $2 + 5 = \mathbf{7}$ elettroni di valenza.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Quanti orbitali sono presenti complessivamente nel livello energetico $n = 3$, e qual è il numero massimo di elettroni che tale livello può contenere?</p>`,
      answer: String.raw`$9$ orbitali e $18$ elettroni al massimo.`,
      solution: String.raw`
<p>Nel livello $n = 3$ i valori ammessi di $l$ sono $0, 1, 2$ (sottolivelli $3s, 3p, 3d$):</p>
<ul>
  <li>$3s$ ($l=0$): $1$ orbitale ($2\ e^-$).</li>
  <li>$3p$ ($l=1$): $3$ orbitali ($6\ e^-$).</li>
  <li>$3d$ ($l=2$): $5$ orbitali ($10\ e^-$).</li>
</ul>
<p>Totale orbitali: $1 + 3 + 5 = 9 = 3^2$. Totale massimo elettroni: $2 \cdot 9 = 18 = 2 \cdot 3^2$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un elemento neutro ha configurazione elettronica compatta $[\text{Ar}]\,4s^2\,3d^5$. Determina: (a) il suo numero atomico $Z$ e il nome dell'elemento; (b) il numero di elettroni spaiati nello stato fondamentale; (c) la configurazione del catione bivalente.</p>`,
      answer: String.raw`(a) $Z = 25$, manganese ($\text{Mn}$); (b) $5$ elettroni spaiati; (c) $[\text{Ar}]\,3d^5$.`,
      solution: String.raw`
<ol>
  <li><strong>Numero atomico:</strong> $[\text{Ar}]$ corrisponde a $18$ elettroni; aggiungendo $2 + 5 = 7$ elettroni si ottiene $Z = 25$, cioè il <strong>manganese ($\text{Mn}$)</strong>.</li>
  <li><strong>Elettroni spaiati:</strong> gli elettroni in $4s^2$ sono appaiati; nel sottolivello $3d$ ci sono $5$ orbitali degeneri e $5$ elettroni, quindi per la regola di Hund ciascuno occupa un orbitale distinto: <strong>$5$ elettroni spaiati</strong>.</li>
  <li><strong>Catione $\text{Mn}^{2+}$:</strong> rimuovendo i $2$ elettroni dal livello esterno $4s$ si ottiene <strong>$[\text{Ar}]\,3d^5$</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Considera gli elementi $\text{}_{6}\text{C}$, $\text{}_{7}\text{N}$, $\text{}_{8}\text{O}$ e $\text{}_{9}\text{F}$. Quale ha il maggior numero di elettroni spaiati? Quale raggiunge l'ottetto acquistando un solo elettrone?</p>`,
      answer: String.raw`Maggior numero di spaiati: azoto ($\text{}_{7}\text{N}$, $3$ spaiati). Ottetto con $1\ e^-$: fluoro ($\text{}_{9}\text{F} \to \text{F}^-$).`,
      solution: String.raw`
<p>Scriviamo le configurazioni del sottolivello $2p$ (3 orbitali):</p>
<ul>
  <li>$\text{C}$ ($2s^2\,2p^2$): $\uparrow\ \uparrow\ \_\ \to 2$ elettroni spaiati ($4$ di valenza).</li>
  <li>$\text{N}$ ($2s^2\,2p^3$): $\uparrow\ \uparrow\ \uparrow\ \to \mathbf{3}$ elettroni spaiati ($5$ di valenza).</li>
  <li>$\text{O}$ ($2s^2\,2p^4$): $\uparrow\downarrow\ \uparrow\ \uparrow\ \to 2$ elettroni spaiati ($6$ di valenza).</li>
  <li>$\text{F}$ ($2s^2\,2p^5$): $\uparrow\downarrow\ \uparrow\downarrow\ \uparrow\ \to 1$ elettrone spaiato ($7$ di valenza): acquistandone $1$ raggiunge l'ottetto $[\text{Ne}]$ ($2s^2\,2p^6$).</li>
</ul>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti configurazioni elettroniche rappresenta uno <strong>stato fondamentale impossibile</strong> (viola il principio di esclusione di Pauli o il numero massimo di elettroni nei sottolivelli)?</p>`,
      options: [
        { label: "A", text: String.raw`$1s^2\,2s^2\,2p^4$` },
        { label: "B", text: String.raw`$1s^2\,2s^2\,2p^6\,3s^1$` },
        { label: "C", text: String.raw`$1s^2\,2s^2\,2p^7$` },
        { label: "D", text: String.raw`$[\text{Ar}]\,4s^2\,3d^3$` },
        { label: "E", text: String.raw`$[\text{Ne}]\,3s^2\,3p^6$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Un sottolivello $p$ ($l = 1$) possiede esattamente $2l + 1 = 3$ orbitali. Per il principio di esclusione di Pauli ciascun orbitale può contenere al massimo $2$ elettroni, quindi la capienza massima del sottolivello $2p$ è $3 \cdot 2 = 6$ elettroni. Scrivere $2p^7$ è fisicamente impossibile.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> ossigeno ($Z = 8$), configurazione corretta.</li>
    <li><strong>B:</strong> sodio ($Z = 11$), configurazione corretta.</li>
    <li><strong>D:</strong> vanadio ($Z = 23$), riempimento corretto ($4s$ prima di $3d$).</li>
    <li><strong>E:</strong> argon ($Z = 18$, oppure ioni isoelettronici $\text{Cl}^-, \text{K}^+$), configurazione corretta.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>L'atomo neutro di un elemento $\text{X}$ ha configurazione elettronica $1s^2\,2s^2\,2p^6\,3s^2\,3p^4$. Quale ione stabile tenderà a formare con maggiore facilità per rispettare la regola dell'ottetto?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{X}^{2+}$` },
        { label: "B", text: String.raw`$\text{X}^{4+}$` },
        { label: "C", text: String.raw`$\text{X}^{-}$` },
        { label: "D", text: String.raw`$\text{X}^{2-}$` },
        { label: "E", text: String.raw`$\text{X}^{6-}$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Contando gli elettroni totali ($2+2+6+2+4 = 16$) si riconosce lo zolfo ($\text{S}$). Nel livello esterno $n=3$ possiede $2 + 4 = 6$ elettroni di valenza ($3s^2\,3p^4$). Per raggiungere l'ottetto completo del gas nobile più vicino (argon, $3s^2\,3p^6$) gli mancano esattamente <strong>$2$ elettroni</strong>: acquistarne $2$ (formando l'anione <strong>$\text{X}^{2-}$</strong>, cioè $\text{S}^{2-}$) è energeticamente molto più favorevole che perderne $6$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\text{X}^{2+}$):</strong> lascia $4$ elettroni nel livello $3$, non raggiunge l'ottetto.</li>
    <li><strong>B ($\text{X}^{4+}$):</strong> lascia $3s^2$, comunque lontano da $8$ elettroni esterni.</li>
    <li><strong>C ($\text{X}^-$):</strong> porta a $7$ elettroni esterni (come un alogeno), ottetto incompleto.</li>
    <li><strong>E ($\text{X}^{6-}$):</strong> sommerebbe erroneamente $6$ elettroni portando il guscio esterno a $12$, impossibile.</li>
  </ul>
</div>
`
    }
  ]
};
