window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-01"] = {
  id: "m4-01",
  sections: {
    intro: String.raw`
<p>Le <strong>funzioni potenza</strong> $y = x^\alpha$ costituiscono una famiglia ricchissima e unitaria che raccoglie sotto un unico simbolo oggetti apparentemente diversissimi: rette ($x^1$), parabole ($x^2$), cubiche ($x^3$), iperboli ($x^{-1}$), radici ($x^{1/2}, x^{1/3}$) e potenze a esponente irrazionale ($x^{\sqrt{2}}, x^{-\pi}$).</p>
<p>Nel TOLC-I è fondamentale non confondere mai le funzioni potenza ($x^\alpha$, base variabile ed esponente fisso) con le funzioni esponenziali ($a^x$, base fissa ed esponente variabile), e saper dedurre dominio, immagine, simmetria, asintoti e ordinamento reciproco semplicemente osservando il valore di $\alpha$.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Classificare e tracciare $y = x^n$ con $n \in \mathbb{N}$ distinguendo tra $n$ pari e $n$ dispari.</li>
  <li>Analizzare $y = x^{-n} = \frac{1}{x^n}$ (esponente intero negativo): dominio $\mathbb{R}\setminus\{0\}$, asintoti, simmetria e segno.</li>
  <li>Determinare correttamente il dominio e la forma di $y = x^{p/q}$ (esponenti razionali) e di $y = x^\alpha$ con $\alpha \in \mathbb{R}$ irrazionale (su $(0, +\infty)$ o $[0, +\infty)$).</li>
  <li>Confrontare due potenze $x^\alpha$ e $x^\beta$ negli intervalli $(0, 1)$ e $(1, +\infty)$ senza calcolatrice.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 2.4 (iperbole $1/x$), 3.1 (domini), 3.2 (parità e funzione inversa) e 3.3 (grafici di $x^2, x^3, \sqrt{x}, \sqrt[3]{x}, 1/x$). Utile ricordare le regole algebriche delle potenze a esponente intero e razionale.</p>
`,
    theory: String.raw`
<h3>1. Esponente intero positivo: $y = x^n$ ($n \in \mathbb{N}^*$)</h3>
<p>Per ogni $n \ge 1$ il dominio è tutto $\mathbb{R}$ e tutte le curve passano per $(0, 0)$ e $(1, 1)$. Il comportamento cambia radicalmente in base alla <strong>parità</strong> di $n$:</p>
<ul>
  <li><strong>$n$ pari ($x^2, x^4, x^6, \dots$):</strong> funzione <strong>pari</strong> (simmetrica rispetto all'asse $y$), immagine $[0, +\infty)$, passa anche per $(-1, 1)$, decrescente su $(-\infty, 0]$ e crescente su $[0, +\infty)$. All'aumentare di $n$, il grafico si <em>schiaccia</em> verso l'asse $x$ dentro $(-1, 1)$ e sale molto più <em>ripidamente</em> per $|x| \gt 1$.</li>
  <li><strong>$n$ dispari ($x^1, x^3, x^5, \dots$):</strong> funzione <strong>dispari</strong> (simmetrica rispetto all'origine $O$), immagine $\mathbb{R}$, passa per $(-1, -1)$, strettamente crescente su tutto $\mathbb{R}$ (biiettiva e invertibile!). Anche qui, per $n$ crescente, il grafico si appiattisce vicino a $0$ e diventa più ripido per $|x| \gt 1$.</li>
</ul>
<p><em>Caso limite $n = 0$:</em> $y = x^0$ vale costantemente $1$ per ogni $x \neq 0$ (attenzione: $0^0$ è forma indefinita!).</p>

<h3>2. Esponente intero negativo: $y = x^{-n} = \dfrac{1}{x^n}$ ($n \in \mathbb{N}^*$)</h3>
<p>Il denominatore $x^n$ si annulla in $x = 0$, quindi il dominio è <strong>$\mathbb{R}\setminus\{0\}$</strong>. Tutte le curve hanno asintoto verticale $x = 0$ e asintoto orizzontale $y = 0$, e passano per $(1, 1)$:</p>
<ul>
  <li><strong>$n$ pari ($x^{-2} = \frac{1}{x^2}, x^{-4}, \dots$):</strong> funzione <strong>pari</strong>, sempre strettamente positiva ($\operatorname{Im} = (0, +\infty)$), entrambi i rami stanno nel <strong>I e II quadrante</strong>, passa per $(-1, 1)$. Crescente su $(-\infty, 0)$ e decrescente su $(0, +\infty)$.</li>
  <li><strong>$n$ dispari ($x^{-1} = \frac{1}{x}, x^{-3}, \dots$):</strong> funzione <strong>dispari</strong>, immagine $\mathbb{R}\setminus\{0\}$, i due rami stanno nel <strong>I e III quadrante</strong>, passa per $(-1, -1)$. Decrescente su $(-\infty, 0)$ e decrescente su $(0, +\infty)$ separatamente.</li>
</ul>

<h3>3. Esponente reale generico: $y = x^\alpha$ ($\alpha \in \mathbb{R}$) su $x \gt 0$</h3>
<p>Quando l'esponente $\alpha$ non è intero (ad esempio $\alpha = \frac{1}{2}$, $\alpha = \frac{2}{3}$, $\alpha = -\frac{1}{3}$, oppure $\alpha = \sqrt{2}$), per evitare ambiguità e radici di numeri negativi si definisce in modo uniforme $y = x^\alpha$ sul dominio:</p>
<ul>
  <li><strong>$(0, +\infty)$</strong> se $\alpha \le 0$ (infatti $0^\alpha$ non esiste per esponenti negativi e $0^0$ è indefinito);</li>
  <li><strong>$[0, +\infty)$</strong> se $\alpha \gt 0$ (infatti $0^\alpha = 0$).</li>
</ul>
<p><em>Nota scolastica sugli esponenti razionali ridotti $p/q$:</em> per $x^{1/3} = \sqrt[3]{x}$ in contesti di radicali si accetta tutto $\mathbb{R}$, ma nei test universitari e in analisi la funzione potenza $x^\alpha$ con $\alpha \notin \mathbb{Z}$ si intende in genere ristretta a $x \gt 0$ (o $x \ge 0$ se $\alpha \gt 0$). Invece una radice scritta esplicitamente come $\sqrt[3]{x}$ è sempre definita su tutto $\mathbb{R}$!</p>
<p>Sul semiasse $x \gt 0$, la forma di $y = x^\alpha$ dipende da <strong>tre sole fasce di $\alpha$</strong> (tutte passano per $(1, 1)$!):</p>
<ol>
  <li><strong>$\alpha \gt 1$</strong> (es. $x^{3/2}, x^2, x^\pi$): crescente, parte da $(0,0)$, concavità verso l'<strong>alto</strong> (cresce sempre più velocemente).</li>
  <li><strong>$0 \lt \alpha \lt 1$</strong> (es. $x^{1/2} = \sqrt{x}, x^{1/3}$): crescente, parte da $(0,0)$, concavità verso il <strong>basso</strong> (cresce sempre più lentamente, sotto $y = x$ per $x \gt 1$).</li>
  <li><strong>$\alpha \lt 0$</strong> (es. $x^{-1}, x^{-1/2} = \frac{1}{\sqrt{x}}$): decrescente, asintoto verticale $x = 0$ ($y \to +\infty$ per $x \to 0^+$) e asintoto orizzontale $y = 0$ ($y \to 0^+$ per $x \to +\infty$).</li>
</ol>

<h3>4. Confronto tra potenze in $(0, 1)$ e $(1, +\infty)$</h3>
<p>Per qualsiasi coppia di esponenti reali $\alpha \lt \beta$:</p>
<ul>
  <li>Se <strong>$x \gt 1$</strong>: la funzione $t \mapsto x^t$ è <em>crescente</em>, quindi <strong>$x^\alpha \lt x^\beta$</strong> (esponente maggiore $\implies$ valore maggiore).</li>
  <li>Se <strong>$0 \lt x \lt 1$</strong>: la funzione $t \mapsto x^t$ è <em>decrescente</em>, quindi <strong>$x^\alpha \gt x^\beta$</strong> (esponente maggiore $\implies$ valore <strong>minore</strong>!).</li>
</ul>
<p>Invece, confrontando basi diverse $0 \lt x_1 \lt x_2$ con lo stesso esponente $\alpha$: se $\alpha \gt 0$, $x_1^\alpha \lt x_2^\alpha$; se $\alpha \lt 0$, l'ordine si inverte ($x_1^\alpha \gt x_2^\alpha$).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Funzione potenza</div>
  <p>Si chiama <strong>funzione potenza</strong> di esponente reale $\alpha$ la funzione $f(x) = x^\alpha$, dove la base $x$ è la variabile indipendente e l'esponente $\alpha \in \mathbb{R}$ è una costante fissata.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Concavità su $(0, +\infty)$</div>
  <p>Per $x \gt 0$, il grafico di $y = x^\alpha$ ha:</p>
  <ul>
    <li><strong>concavità verso l'alto</strong> (sta sopra le sue rette tangenti) se $\alpha \lt 0$ oppure $\alpha \gt 1$;</li>
    <li><strong>concavità verso il basso</strong> (sta sotto le sue rette tangenti) se $0 \lt \alpha \lt 1$;</li>
    <li>nessuna curvatura (retta $y = x$ o $y = 1$) nei casi limite $\alpha = 1$ e $\alpha = 0$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Esponente $\alpha$</th>
        <th>Dominio naturale</th>
        <th>Immagine</th>
        <th>Parità</th>
        <th>Andamento / Asintoti</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$n \in \mathbb{N}^*$, $n$ pari</td>
        <td>$\mathbb{R}$</td>
        <td>$[0, +\infty)$</td>
        <td>Pari</td>
        <td>Decr. $(-\infty,0]$, cresc. $[0,+\infty)$; no asintoti</td>
      </tr>
      <tr>
        <td>$n \in \mathbb{N}^*$, $n$ dispari</td>
        <td>$\mathbb{R}$</td>
        <td>$\mathbb{R}$</td>
        <td>Dispari</td>
        <td>Strett. cresc. su $\mathbb{R}$; no asintoti</td>
      </tr>
      <tr>
        <td>$-n$ ($n \in \mathbb{N}^*$ pari)</td>
        <td>$\mathbb{R}\setminus\{0\}$</td>
        <td>$(0, +\infty)$</td>
        <td>Pari</td>
        <td>Asintoti $x=0$ e $y=0$; I e II quadrante</td>
      </tr>
      <tr>
        <td>$-n$ ($n \in \mathbb{N}^*$ dispari)</td>
        <td>$\mathbb{R}\setminus\{0\}$</td>
        <td>$\mathbb{R}\setminus\{0\}$</td>
        <td>Dispari</td>
        <td>Asintoti $x=0$ e $y=0$; I e III quadrante</td>
      </tr>
      <tr>
        <td>$\alpha \in \mathbb{R}^+ \setminus \mathbb{N}$ ($0 \lt \alpha \lt 1$)</td>
        <td>$[0, +\infty)$</td>
        <td>$[0, +\infty)$</td>
        <td>Né p. né d.</td>
        <td>Strett. cresc., concavità verso il basso</td>
      </tr>
      <tr>
        <td>$\alpha \in \mathbb{R}^+ \setminus \mathbb{N}$ ($\alpha \gt 1$)</td>
        <td>$[0, +\infty)$</td>
        <td>$[0, +\infty)$</td>
        <td>Né p. né d.</td>
        <td>Strett. cresc., concavità verso l'alto</td>
      </tr>
      <tr>
        <td>$\alpha \in \mathbb{R}^- \setminus \mathbb{Z}$</td>
        <td>$(0, +\infty)$</td>
        <td>$(0, +\infty)$</td>
        <td>Né p. né d.</td>
        <td>Strett. decr., asintoti $x=0$ e $y=0$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regole di confronto tra potenze (per $x \gt 0$ e $\alpha \lt \beta$)</div>
  <ul>
    <li>Se $0 \lt x \lt 1$: $x^\alpha \gt x^\beta$ (l'esponente maggiore dà il risultato <strong>più piccolo</strong>).</li>
    <li>Se $x = 1$: $1^\alpha = 1^\beta = 1$ (punto fisso di tutta la famiglia!).</li>
    <li>Se $x \gt 1$: $x^\alpha \lt x^\beta$ (l'esponente maggiore dà il risultato <strong>più grande</strong>).</li>
    <li><strong>Potenze razionali equivalenti (per $x \gt 0$):</strong> $x^{p/q} = \sqrt[q]{x^p}$ e $x^{-p/q} = \dfrac{1}{\sqrt[q]{x^p}}$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione 1 — Perché la funzione $y = x^{-n}$ tende a $0$ per $x \to \pm\infty$ e diverge per $x \to 0$</div>
  <p>Scriviamo $y = \dfrac{1}{x^n}$ con $n \in \mathbb{N}^*$. Quando $|x|$ diventa arbitrariamente grande (es. $x = 10, 100, 1000$), il denominatore $|x|^n = |x^n|$ cresce enormemente (per $n = 2$: $100, 10^4, 10^6$), quindi il reciproco $1/|x^n|$ si avvicina indefinitamente a $0$ senza mai annullarsi: la retta <strong>$y = 0$</strong> è un asintoto orizzontale.</p>
  <p>Viceversa, quando $x$ si avvicina a $0$ (es. $x = 0{,}1; 0{,}01; 0{,}001$), il denominatore $x^n$ diventa piccolissimo, quindi il reciproco $1/x^n$ cresce in valore assoluto oltre ogni limite: la retta <strong>$x = 0$</strong> è un asintoto verticale (tende a $+\infty$ da entrambi i lati se $n$ è pari; a $+\infty$ da destra e $-\infty$ da sinistra se $n$ è dispari). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Motivazione 2 — Perché $x^\alpha$ con $\alpha$ irrazionale si definisce solo per $x \gt 0$ (o $x \ge 0$ se $\alpha \gt 0$)</div>
  <p>Un numero irrazionale come $\sqrt{2}$ è il limite di frazioni $p/q$ con denominatori $q$ che possono essere sia pari sia dispari (es. $1{,}4 = \frac{7}{5}$, $1{,}41 = \frac{141}{100}$). Per una base negativa come $x = -2$, $(-2)^{141/100}$ richiederebbe la radice $100$-esima di un numero negativo, che <strong>non esiste in $\mathbb{R}$</strong>! Per evitare questa patologia si usa la definizione generale tramite esponenziale e logaritmo $x^\alpha = e^{\alpha \ln x}$, la quale richiede necessariamente $\ln x$ definito, ossia <strong>$x \gt 0$</strong>. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Dominio, immagine e monotonia di funzioni potenza</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per ciascuna funzione indica dominio, immagine e se è crescente/decrescente per $x \gt 0$: (a) $f(x) = x^{-4}$; (b) $g(x) = x^{3/2}$; (c) $h(x) = x^{-1/2}$.</p>
    <ol class="step-list">
      <li><strong>(a) $x^{-4} = \dfrac{1}{x^4}$:</strong> esponente intero negativo pari. Dominio $\mathbb{R}\setminus\{0\}$, immagine $(0, +\infty)$, funzione <strong>pari</strong>. Per $x \gt 0$ è strettamente <strong>decrescente</strong>.</li>
      <li><strong>(b) $x^{3/2} = \sqrt{x^3}$:</strong> esponente razionale $\alpha = 1{,}5 \gt 1$. Dominio $[0, +\infty)$, immagine $[0, +\infty)$. Per $x \gt 0$ è strettamente <strong>crescente</strong> con concavità verso l'<strong>alto</strong>.</li>
      <li><strong>(c) $x^{-1/2} = \dfrac{1}{\sqrt{x}}$:</strong> esponente negativo frazionario. Dominio $(0, +\infty)$ ($0$ escluso!), immagine $(0, +\infty)$. Strettamente <strong>decrescente</strong> con asintoti $x = 0$ e $y = 0$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Confronto tra potenze reali senza calcolatrice</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Stabilisci quale tra i due numeri è maggiore: (a) $(0{,}7)^{\sqrt{2}}$ e $(0{,}7)^{\sqrt{3}}$; (b) $3^{-0{,}5}$ e $3^{-0{,}2}$; (c) $\left(\frac{1}{5}\right)^{-2}$ e $\left(\frac{1}{2}\right)^{-2}$.</p>
    <ol class="step-list">
      <li><strong>(a)</strong> Base $0{,}7 \in (0, 1)$, quindi la funzione esponente è <em>decrescente</em>. Poiché $\sqrt{2} \lt \sqrt{3}$, si inverte il verso:
      $$(0{,}7)^{\sqrt{2}} \gt (0{,}7)^{\sqrt{3}}.$$</li>
      <li><strong>(b)</strong> Base $3 \gt 1$, quindi la funzione esponente è <em>crescente</em>. Poiché $-0{,}5 \lt -0{,}2$, il verso si conserva:
      $$3^{-0{,}5} \lt 3^{-0{,}2}.$$
      (Verifica: $\frac{1}{\sqrt{3}} \approx 0{,}577 \lt 0{,}803 \approx 3^{-0{,}2}$.)</li>
      <li><strong>(c)</strong> Stesso esponente negativo $\alpha = -2$: $\left(\frac{1}{5}\right)^{-2} = 5^2 = 25$ e $\left(\frac{1}{2}\right)^{-2} = 2^2 = 4$, dunque $\left(\frac{1}{5}\right)^{-2} \gt \left(\frac{1}{2}\right)^{-2}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Disequazione con funzioni potenza: $x^{1/2} \gt x^{3/2}$</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina l'insieme delle soluzioni reali della disequazione $x^{1/2} \gt x^{3/2}$.</p>
    <ol class="step-list">
      <li>Dominio: $x \ge 0$.</li>
      <li>Controlliamo $x = 0$: $0 \gt 0$ è falsa, quindi $x = 0$ va escluso ($x \gt 0$).</li>
      <li><strong>Via rapida (confronto tra esponenti!):</strong> confrontiamo $\alpha = \frac{1}{2}$ e $\beta = \frac{3}{2}$, con $\alpha \lt \beta$. Affinché la potenza con esponente <em>minore</em> dia un risultato <em>maggiore</em>, la base $x$ deve trovarsi in <strong>$(0, 1)$</strong>!</li>
      <li><strong>Verifica algebrica:</strong> per $x \gt 0$, dividiamo entrambi i membri per $x^{1/2} \gt 0$:
      $$1 \gt x^{3/2 - 1/2} \iff 1 \gt x^1 \iff x \lt 1.$$
      Unendo con $x \gt 0$ si ritrova esattamente <strong>$0 \lt x \lt 1$</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 270" width="640" height="270" role="img" aria-label="Confronto tra le tre famiglie di funzioni potenza nel primo quadrante: alfa maggiore di 1, alfa compreso tra 0 e 1, e alfa minore di 0">
    <!-- Griglia (O in 100, 224; scala x:1u=140px, y:1u=64px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="240" y1="26" x2="240" y2="224"></line>
      <line x1="380" y1="26" x2="380" y2="224"></line>
      <line x1="520" y1="26" x2="520" y2="224"></line>
      <line x1="100" y1="160" x2="540" y2="160"></line>
      <line x1="100" y1="96" x2="540" y2="96"></line>
      <line x1="100" y1="32" x2="540" y2="32"></line>
    </g>

    <!-- Assi -->
    <line x1="84" y1="224" x2="554" y2="224" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="562,224 551,218 551,230" fill="#c9d1d9"></polygon>
    <text x="568" y="229" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">x</text>

    <line x1="100" y1="242" x2="100" y2="24" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="100,16 94,27 106,27" fill="#c9d1d9"></polygon>
    <text x="110" y="25" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">y</text>

    <!-- y = x (alfa = 1): (0,0)(100,224) a (3,3)(520,32) -->
    <line x1="100" y1="224" x2="520" y2="32" stroke="#9aa4b2" stroke-width="1.6" stroke-dasharray="5,4"></line>
    <text x="526" y="38" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">α = 1 (x)</text>

    <!-- y = x^2 (alfa > 1): x=0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.73 -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.6" stroke-linecap="round"
      points="100,224 135,220 170,208 205,188 240,160 275,124 310,80 342,32"></polyline>
    <text x="348" y="42" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff">α &gt; 1 (es. x²)</text>

    <!-- y = x^(1/2) (0 < alfa < 1): x=0, 0.1, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3 -->
    <polyline fill="none" stroke="#3fb950" stroke-width="2.6" stroke-linecap="round"
      points="100,224 114,203.8 135,192 170,178.7 205,168.6 240,160 310,145.6 380,133.5 450,122.8 520,113.1"></polyline>
    <text x="526" y="117" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">0 &lt; α &lt; 1</text>

    <!-- y = x^(-1) (alfa < 0): x=0.33(y=3), 0.5(2), 0.75(1.33), 1(1), 1.5(0.67), 2(0.5), 3(0.33) -->
    <polyline fill="none" stroke="#f78166" stroke-width="2.6" stroke-linecap="round"
      points="146.7,32 170,96 205,138.7 240,160 310,181.3 380,192 520,202.7"></polyline>
    <text x="526" y="206" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166">α &lt; 0</text>

    <!-- Punto fisso (1,1) -->
    <circle cx="240" cy="160" r="5.5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="248" y="176" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">(1, 1)</text>

    <!-- Tick labels -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">
      <text x="240" y="241" text-anchor="middle">1</text>
      <text x="380" y="241" text-anchor="middle">2</text>
      <text x="520" y="241" text-anchor="middle">3</text>
      <text x="90" y="164" text-anchor="end">1</text>
      <text x="90" y="100" text-anchor="end">2</text>
      <text x="90" y="36" text-anchor="end">3</text>
    </g>
    <text x="320" y="260" font-family="system-ui, sans-serif" font-size="11.2" fill="#9aa4b2" text-anchor="middle">Per x &gt; 0 tutte le funzioni potenza y = xᵅ passano per (1, 1)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le tre fasce di comportamento di $y = x^\alpha$ su $(0, +\infty)$: crescente convessa ($\alpha \gt 1$), crescente concava ($0 \lt \alpha \lt 1$) e decrescente con asintoti ($\alpha \lt 0$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 190" width="640" height="190" role="img" aria-label="Confronto tra esponente negativo pari 1/x^2 (I e II quadrante) e dispari 1/x^3 (I e III quadrante)">
    <!-- Pannello sinistro: x^-2 -->
    <rect x="20" y="14" width="285" height="162" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="162" y="35" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">y = x⁻² = 1/x² (pari, &gt; 0)</text>
    <line x1="42" y1="142" x2="282" y2="142" stroke="#9aa4b2" stroke-width="1.3" stroke-dasharray="3,3"></line>
    <line x1="162" y1="162" x2="162" y2="44" stroke="#9aa4b2" stroke-width="1.3" stroke-dasharray="3,3"></line>
    <polyline fill="none" stroke="#39c5cf" stroke-width="2.5" stroke-linecap="round"
      points="178,48 184,78 192,102 204,119 224,130 256,136 278,138"></polyline>
    <polyline fill="none" stroke="#39c5cf" stroke-width="2.5" stroke-linecap="round"
      points="146,48 140,78 132,102 120,119 100,130 68,136 46,138"></polyline>
    <text x="162" y="166" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Im = (0, +∞) • I e II quadrante</text>

    <!-- Pannello destro: x^-3 -->
    <rect x="335" y="14" width="285" height="162" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="477" y="35" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">y = x⁻³ = 1/x³ (dispari)</text>
    <line x1="357" y1="100" x2="597" y2="100" stroke="#9aa4b2" stroke-width="1.3" stroke-dasharray="3,3"></line>
    <line x1="477" y1="162" x2="477" y2="44" stroke="#9aa4b2" stroke-width="1.3" stroke-dasharray="3,3"></line>
    <polyline fill="none" stroke="#d2a8ff" stroke-width="2.5" stroke-linecap="round"
      points="491,48 497,72 505,86 518,93 542,97 592,99"></polyline>
    <polyline fill="none" stroke="#d2a8ff" stroke-width="2.5" stroke-linecap="round"
      points="463,152 457,128 449,114 436,107 412,103 362,101"></polyline>
    <text x="477" y="166" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Im = ℝ\{0} • I e III quadrante</text>
  </svg>
  <div class="visual-caption">Figura 2 — Esponenti interi negativi: la parità di $n$ in $y = x^{-n}$ decide se il grafico è sempre positivo (I e II quadrante) oppure cambia segno (I e III quadrante).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere l'esponente negativo con il segno negativo del valore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $2^{-3} = -8$ oppure pensare che $y = x^{-2}$ assuma valori negativi.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un esponente negativo indica il <strong>reciproco</strong> ($x^{-n} = \frac{1}{x^n}$), non cambia il segno della base!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8} \gt 0$; per $x \neq 0$, $x^{-2} = \dfrac{1}{x^2}$ è sempre strettamente positivo.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere $x^n$ (potenza) con $n^x$ (esponenziale)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> trattare $f(x) = x^2$ come un'esponenziale sempre positiva e crescente su $\mathbb{R}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in $x^2$ varia la <em>base</em> (l'esponente è fisso); in $2^x$ varia l'<em>esponente</em> (la base è fissa). Hanno comportamenti opposti per $x \to -\infty$ e crescono a velocità incomparabili per $x \to +\infty$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> osserva sempre dove si trova la $x$: alla base $\to$ funzione potenza; all'esponente $\to$ funzione esponenziale.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Pensare che $y = x^0$ valga $1$ anche in $x = 0$ (o includere $0$ nel dominio di $x^{-1/2}$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $D = [0, +\infty)$ per $f(x) = x^{-1/2}$ perché «c'è una radice quadrata».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $x^{-1/2} = \dfrac{1}{\sqrt{x}}$, quindi la radice sta al <strong>denominatore</strong>! Per $x = 0$ si divide per zero.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> trasforma sempre gli esponenti negativi in frazioni prima di calcolare il dominio: ogni $\alpha \lt 0$ esclude $x = 0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confrontare potenze dimenticando il verso invertito per $0 \lt x \lt 1$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che $0{,}5^{1/2} \lt 0{,}5^{1/3}$? No, quello è vero! L'errore è scrivere $0{,}5^{1/3} \lt 0{,}5^{1/2}$ perché $\frac{1}{3} \lt \frac{1}{2}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quando la base è in $(0, 1)$, aumentare l'esponente fa <em>diminuire</em> la potenza! Infatti $0{,}5^{1/3} \approx 0{,}794 \gt 0{,}707 \approx 0{,}5^{1/2}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> prima di confrontare $x^\alpha$ e $x^\beta$, controlla sempre se $x \gt 1$ (conserva il verso) o $0 \lt x \lt 1$ (inverte il verso).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$y = x^n$ ($n \in \mathbb{N}^*$): dominio $\mathbb{R}$. Se $n$ pari: simmetrica rispetto a $y$, $\operatorname{Im} = [0, +\infty)$. Se $n$ dispari: simmetrica rispetto a $O$, $\operatorname{Im} = \mathbb{R}$, biiettiva.</li>
    <li>$y = x^{-n} = \frac{1}{x^n}$: dominio $\mathbb{R}\setminus\{0\}$, asintoti $x=0$ e $y=0$. Se $n$ pari: I e II quad., $\operatorname{Im}=(0,+\infty)$. Se $n$ dispari: I e III quad., $\operatorname{Im}=\mathbb{R}\setminus\{0\}$.</li>
    <li>$y = x^\alpha$ con $\alpha \notin \mathbb{Z}$ su $x \gt 0$: passa sempre per $(1,1)$; se $\alpha \gt 1$ crescente convessa; se $0 \lt \alpha \lt 1$ crescente concava; se $\alpha \lt 0$ decrescente con asintoti $x=0, y=0$.</li>
    <li>Confronto tra esponenti $\alpha \lt \beta$: per $x \gt 1$, $x^\alpha \lt x^\beta$; per $0 \lt x \lt 1$, $x^\alpha \gt x^\beta$.</li>
    <li>Esponente negativo = reciproco (non segno meno!); $\alpha \le 0$ esclude sempre $x = 0$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore numerico esatto delle seguenti potenze e disponile in ordine crescente: $a = 8^{-2/3}$, $b = 16^{1/4}$, $c = \left(\dfrac{1}{9}\right)^{-1/2}$, $d = 27^{0}$, $e = (-2)^{-3}$.</p>`,
      answer: String.raw`$e = -\frac{1}{8} \lt a = \frac{1}{4} \lt d = 1 \lt b = 2 \lt c = 3$.`,
      solution: String.raw`
<ul>
  <li>$a = 8^{-2/3} = \dfrac{1}{(\sqrt[3]{8})^2} = \dfrac{1}{2^2} = \dfrac{1}{4}$.</li>
  <li>$b = 16^{1/4} = \sqrt[4]{16} = 2$.</li>
  <li>$c = \left(\dfrac{1}{9}\right)^{-1/2} = 9^{1/2} = \sqrt{9} = 3$.</li>
  <li>$d = 27^0 = 1$.</li>
  <li>$e = (-2)^{-3} = \dfrac{1}{(-2)^3} = -\dfrac{1}{8}$.</li>
</ul>
<p>Ordine crescente: $-\frac{1}{8} \lt \frac{1}{4} \lt 1 \lt 2 \lt 3$, ossia $e \lt a \lt d \lt b \lt c$.</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Per ciascuna funzione potenza indica dominio, immagine e parità: (a) $f(x) = x^6$; (b) $g(x) = x^{-5}$; (c) $h(x) = x^{-3/4}$.</p>`,
      answer: String.raw`(a) $D=\mathbb{R}$, $\operatorname{Im}=[0,+\infty)$, pari; (b) $D=\mathbb{R}\setminus\{0\}$, $\operatorname{Im}=\mathbb{R}\setminus\{0\}$, dispari; (c) $D=(0,+\infty)$, $\operatorname{Im}=(0,+\infty)$, né pari né dispari.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $x^6$:</strong> esponente naturale pari $\implies D = \mathbb{R}$, $\operatorname{Im} = [0, +\infty)$, <strong>pari</strong>.</li>
  <li><strong>(b) $x^{-5} = \frac{1}{x^5}$:</strong> esponente intero negativo dispari $\implies D = \mathbb{R}\setminus\{0\}$, $\operatorname{Im} = \mathbb{R}\setminus\{0\}$, <strong>dispari</strong>.</li>
  <li><strong>(c) $x^{-3/4} = \frac{1}{\sqrt[4]{x^3}}$:</strong> radice di indice pari al denominatore $\implies x \gt 0$, quindi $D = (0, +\infty)$, $\operatorname{Im} = (0, +\infty)$, <strong>né pari né dispari</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi la disequazione $x^4 \lt x^2$ e indica l'insieme delle soluzioni reali.</p>`,
      answer: String.raw`$(-1, 0) \cup (0, 1)$, cioè $-1 \lt x \lt 1$ con $x \neq 0$.`,
      solution: String.raw`
<ol>
  <li>Portiamo tutto a sinistra e raccogliamo $x^2$:
  $$x^4 - x^2 \lt 0 \implies x^2(x^2 - 1) \lt 0 \implies x^2(x - 1)(x + 1) \lt 0.$$</li>
  <li>Il fattore $x^2$ è sempre $\ge 0$, e si annulla in $x = 0$ (che rende la disequazione stretta $0 \lt 0$ <strong>falsa</strong>, quindi $x = 0$ va escluso!).</li>
  <li>Per $x \neq 0$, il segno dipende unicamente da $x^2 - 1 \lt 0 \iff -1 \lt x \lt 1$.</li>
  <li>Soluzione finale: $(-1, 0) \cup (0, 1)$. (Si osserva anche graficamente: le funzioni pari $x^4$ e $x^2$ si incontrano in $(\pm 1, 1)$ e $(0,0)$, e $x^4$ sta sotto $x^2$ in $(-1, 1)\setminus\{0\}$.)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una funzione potenza $f(x) = x^\alpha$ passa per il punto $P(4, 32)$. Determina l'esponente $\alpha$ e calcola $f(9)$.</p>`,
      answer: String.raw`$\alpha = \dfrac{5}{2}$, $f(9) = 243$.`,
      solution: String.raw`
<ol>
  <li>Imponiamo $f(4) = 32$: $4^\alpha = 32$.</li>
  <li>Riduciamo entrambi i membri in base $2$: $(2^2)^\alpha = 2^5 \implies 2^{2\alpha} = 2^5 \implies 2\alpha = 5 \implies \alpha = \dfrac{5}{2}$.</li>
  <li>Calcoliamo $f(9)$:
  $$f(9) = 9^{5/2} = (\sqrt{9})^5 = 3^5 = 243.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quale valore di $x \in (0, +\infty)$ è verificata la catena di disuguaglianze $x^3 \lt x^{1/2} \lt x^{-1}$?</p>`,
      options: [
        { label: "A", text: String.raw`Per $x \gt 1$` },
        { label: "B", text: String.raw`Per $0 \lt x \lt 1$` },
        { label: "C", text: String.raw`Per nessun valore positivo di $x$` },
        { label: "D", text: String.raw`Per $x = 1$` },
        { label: "E", text: String.raw`Per $0 \lt x \lt \frac{1}{2}$ soltanto` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Gli esponenti sono ordinati in senso decrescente: $3 \gt \frac{1}{2} \gt -1$. Affinché le potenze risultino in ordine opposto (crescente: $x^3 \lt x^{1/2} \lt x^{-1}$), la base positiva $x$ deve trovarsi esattamente in <strong>$(0, 1)$</strong>! Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($x \gt 1$):</strong> produce la catena opposta $x^{-1} \lt x^{1/2} \lt x^3$.</li>
    <li><strong>C:</strong> falso, vale per ogni numero in $(0, 1)$ (es. per $x = \frac{1}{4}$: $\frac{1}{64} \lt \frac{1}{2} \lt 4$).</li>
    <li><strong>D ($x = 1$):</strong> rende tutte e tre le potenze uguali a $1$, violando le disuguaglianze strette.</li>
    <li><strong>E:</strong> restrizione arbitraria e falsa (anche $x = 0{,}9$ verifica $0{,}729 \lt 0{,}949 \lt 1{,}111$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti affermazioni sulla funzione $f(x) = x^{-2/3}$ (definita su $(0, +\infty)$) è <strong>falsa</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Il suo grafico passa per il punto $(1, 1)$.` },
        { label: "B", text: String.raw`È strettamente decrescente su tutto $(0, +\infty)$.` },
        { label: "C", text: String.raw`Il suo grafico ammette la retta $y = 0$ come asintoto orizzontale.` },
        { label: "D", text: String.raw`Il valore $f(8)$ è uguale a $\dfrac{1}{4}$.` },
        { label: "E", text: String.raw`La funzione assume valori negativi per $x \gt 1$.` }
      ],
      correctOption: "E",
      solution: String.raw`
<p>Per ogni $x \gt 0$, $x^{-2/3} = \dfrac{1}{\sqrt[3]{x^2}}$ è rapporto di numeri strettamente positivi, quindi $f(x) \gt 0$ sempre ($\operatorname{Im}(f) = (0, +\infty)$)! L'affermazione <strong>E</strong> è dunque falsa.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A vera:</strong> $1^{-2/3} = 1$.</li>
    <li><strong>B vera:</strong> poiché $\alpha = -\frac{2}{3} \lt 0$, la funzione è strettamente decrescente su $(0, +\infty)$.</li>
    <li><strong>C vera:</strong> per $x \to +\infty$, $1/x^{2/3} \to 0^+$.</li>
    <li><strong>D vera:</strong> $8^{-2/3} = 1/(\sqrt[3]{8})^2 = 1/2^2 = 1/4$.</li>
  </ul>
</div>
`
    }
  ]
};
