window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-01"] = {
  id: "m5-01",
  sections: {
    intro: String.raw`
<p>Le <strong>disequazioni di primo e secondo grado</strong> sono la spina dorsale dell'intero calcolo dei segni in algebra e analisi: servono per trovare il dominio delle funzioni, risolvere disequazioni fratte, irrazionali, con valore assoluto, esponenziali e logaritmiche. A differenza delle equazioni (le cui soluzioni sono punti isolati), le soluzioni di una disequazione sono quasi sempre <strong>intervalli di numeri reali</strong>.</p>
<p>Imparare a leggere il segno di un trinomio di secondo grado tramite la <strong>parabola</strong> — anziché memorizzare sei tabelle sconnesse — azzera gli errori di segno anche nei casi particolari ($\Delta = 0$ e $\Delta \lt 0$, spesso presi di mira dal TOLC-I!).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Applicare i principi di equivalenza per le disequazioni, ricordando di <strong>invertire il verso</strong> quando si moltiplica o divide per un numero negativo.</li>
  <li>Risolvere qualsiasi disequazione lineare (inclusi i casi degeneri: sempre vera o impossibile) e scrivere il risultato come intervallo.</li>
  <li>Risolvere tutte le disequazioni di secondo grado ($a \gt 0$ o $a \lt 0$, $\Delta \gt 0$, $\Delta = 0$, $\Delta \lt 0$, verso stretto o largo) mediante la parabola.</li>
  <li>Riconoscere istantaneamente i trinomi sempre positivi o sempre negativi e risolvere disequazioni fattorizzabili tramite tabella dei segni.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede equazioni di primo grado (Lezione 4.1) ed equazioni di secondo grado, discriminante e parabola (Lezione 4.2).</p>
`,
    theory: String.raw`
<h3>1. Principi di equivalenza per le disequazioni</h3>
<p>Una disequazione è una disuguaglianza ($\lt, \le, \gt, \ge$) contenente un'incognita. Le regole di manipolazione ricalcano quelle delle equazioni con <strong>una differenza cruciale</strong>:</p>
<ul>
  <li><strong>Primo principio:</strong> si può sommare o sottrarre la stessa espressione (nel dominio) a entrambi i membri <em>senza mai cambiare il verso</em>.</li>
  <li><strong>Secondo principio:</strong> si può moltiplicare o dividere entrambi i membri per un numero <strong>positivo</strong> ($k \gt 0$) <em>mantenendo il verso</em>; se invece si moltiplica o divide per un numero <strong>negativo</strong> ($k \lt 0$), il verso della disuguaglianza <strong>si inverte obbligatoriamente</strong> ($\lt \leftrightarrow \gt$, $\le \leftrightarrow \ge$)!</li>
</ul>
<p>Nelle disequazioni di primo grado, se il coefficiente della $x$ si annulla ($0\cdot x \gt b$), non si divide per $0$: si guarda se la disuguaglianza numerica ottenuta è vera (allora $S = \mathbb{R}$) oppure falsa (allora $S = \varnothing$).</p>

<h3>2. Disequazioni di secondo grado tramite la parabola</h3>
<p>Il trucco infallibile per risolvere <strong>qualsiasi</strong> disequazione $ax^2 + bx + c \;\lesseqgtr\; 0$ è:</p>
<ol>
  <li>Se $a \lt 0$, moltiplica tutto per $-1$ <strong>invertendo il verso</strong>: così lavori <em>sempre</em> con <strong>$a \gt 0$</strong> (parabola con la concavità verso l'alto, «a sorriso»!).</li>
  <li>Risolvi l'<em>equazione associata</em> $ax^2 + bx + c = 0$ trovando il discriminante $\Delta$ e le eventuali radici $x_1 \le x_2$.</li>
  <li>Visualizza mentalmente la parabola rivolta verso l'alto:
    <ul>
      <li><strong>$\Delta \gt 0$ (2 radici $x_1 \lt x_2$):</strong> la parabola sta <em>sopra</em> l'asse $x$ ($+$) per valori <strong>esterni</strong> ($x \lt x_1 \lor x \gt x_2$), e <em>sotto</em> ($-$) per valori <strong>interni</strong> ($x_1 \lt x \lt x_2$).</li>
      <li><strong>$\Delta = 0$ (1 radice $x_0$):</strong> la parabola tocca l'asse $x$ in $x_0$ e sta sempre sopra altrove! Quindi $P(x) \gt 0$ per <strong>$x \neq x_0$</strong>; $P(x) \ge 0$ per <strong>$\forall x \in \mathbb{R}$</strong>; $P(x) \lt 0$ è <strong>impossibile</strong> ($\varnothing$); $P(x) \le 0$ ha l'unica soluzione <strong>$x = x_0$</strong>!</li>
      <li><strong>$\Delta \lt 0$ (0 radici):</strong> la parabola galleggia interamente <em>sopra</em> l'asse $x$! Quindi $P(x) \gt 0$ e $P(x) \ge 0$ valgono per <strong>$\forall x \in \mathbb{R}$</strong>; mentre $P(x) \lt 0$ e $P(x) \le 0$ sono <strong>impossibili</strong> ($\varnothing$).</li>
    </ul>
  </li>
</ol>
<p><em>Nota d'oro:</em> questo metodo ti protegge al 100% dalla famosa trappola del $\Delta = 0$ e del $\Delta \lt 0$!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Disequazione in senso stretto e in senso largo</div>
  <ul>
    <li>Una disequazione con $\lt$ o $\gt$ è in <strong>senso stretto</strong>: eventuali zeri del polinomio sono <em>esclusi</em> dalle soluzioni (parentesi tonde / pallino vuoto).</li>
    <li>Una disequazione con $\le$ o $\ge$ è in <strong>senso largo</strong>: eventuali zeri del polinomio sono <em>inclusi</em> nelle soluzioni (parentesi quadre / pallino pieno).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Trinomio definito positivo / negativo</div>
  <p>Un trinomio $P(x) = ax^2 + bx + c$ ($a \neq 0$) si dice:</p>
  <ul>
    <li><strong>Sempre positivo</strong> (definito positivo) su $\mathbb{R}$ se $a \gt 0 \;\land\; \Delta \lt 0$.</li>
    <li><strong>Sempre negativo</strong> (definito negativo) su $\mathbb{R}$ se $a \lt 0 \;\land\; \Delta \lt 0$.</li>
  </ul>
  <p><em>Attenzione:</em> $a \gt 0 \land \Delta = 0$ è solo <strong>semidefinito positivo</strong> ($P(x) \ge 0$ sempre, ma si annulla in $x_0$!).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Tabella completa delle disequazioni di 2° grado (con $a \gt 0$)</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Segno di $\Delta$</th>
          <th>$P(x) \gt 0$</th>
          <th>$P(x) \ge 0$</th>
          <th>$P(x) \lt 0$</th>
          <th>$P(x) \le 0$</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>$\Delta \gt 0$</strong> ($x_1 \lt x_2$)</td>
          <td>$x \lt x_1 \lor x \gt x_2$</td>
          <td>$x \le x_1 \lor x \ge x_2$</td>
          <td>$x_1 \lt x \lt x_2$</td>
          <td>$x_1 \le x \le x_2$</td>
        </tr>
        <tr>
          <td><strong>$\Delta = 0$</strong> ($x_0 = -\frac{b}{2a}$)</td>
          <td>$\forall x \in \mathbb{R},\; x \neq x_0$</td>
          <td>$\forall x \in \mathbb{R}$</td>
          <td>Impossibile ($\varnothing$)</td>
          <td>$x = x_0$ (singolo punto!)</td>
        </tr>
        <tr>
          <td><strong>$\Delta \lt 0$</strong> (nessuna rad.)</td>
          <td>$\forall x \in \mathbb{R}$</td>
          <td>$\forall x \in \mathbb{R}$</td>
          <td>Impossibile ($\varnothing$)</td>
          <td>Impossibile ($\varnothing$)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regola pratica «DICE» (solo se $\Delta \gt 0$!)</div>
  <p><strong>D</strong>iscordi $\to$ <strong>I</strong>nterni, <strong>C</strong>oncordi $\to$ <strong>E</strong>sterni (riferito al segno di $a$ e al verso della disequazione!). Ricorda che per $\Delta = 0$ e $\Delta \lt 0$ conviene sempre usare la parabola o il completamento del quadrato!</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Segno del trinomio $ax^2 + bx + c$ tramite completamento del quadrato</div>
  <p>Per ogni $a \neq 0$ possiamo riscrivere il trinomio nella forma canonica (del vertice):</p>
  $$ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right].$$
  <ul>
    <li><strong>Se $\Delta \lt 0$:</strong> allora $-\frac{\Delta}{4a^2} \gt 0$. Dentro la parentesi quadra abbiamo un quadrato ($\ge 0$) più un numero strettamente positivo, quindi la parentesi è <strong>sempre $\gt 0$</strong> per ogni $x \in \mathbb{R}$. Pertanto $P(x)$ ha sempre lo stesso segno di $a$!</li>
    <li><strong>Se $\Delta = 0$:</strong> allora $P(x) = a\left(x + \frac{b}{2a}\right)^2$. Il quadrato è sempre $\ge 0$ e si annulla soltanto in $x_0 = -\frac{b}{2a}$.</li>
    <li><strong>Se $\Delta \gt 0$:</strong> si fattorizza $P(x) = a(x - x_1)(x - x_2)$ con $x_1 \lt x_2$. Per $x \lt x_1$ entrambi i fattori $(x-x_1)$ e $(x-x_2)$ sono negativi (prodotto $+$); per $x_1 \lt x \lt x_2$ sono discordi (prodotto $-$); per $x \gt x_2$ sono entrambi positivi (prodotto $+$). Moltiplicando per $a \gt 0$, si ritrovano immediatamente valori esterni per $+$ e interni per $-$. $\square$</li>
  </ul>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché moltiplicare per $k \lt 0$ inverte il verso</div>
  <p>Dire che $A \lt B$ significa per definizione che $B - A \gt 0$. Moltiplicando entrambi i membri per $k \lt 0$ otteniamo $k(B - A) \lt 0$ (prodotto di un negativo per un positivo), ossia $kB - kA \lt 0$, che significa proprio $kA \gt kB$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Disequazione lineare con inversione del verso</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi $3 - 2(x + 1) \ge x + 7$ e scrivi la soluzione come intervallo.</p>
    <ol class="step-list">
      <li>Sviluppiamo la parentesi: $3 - 2x - 2 \ge x + 7 \implies -2x + 1 \ge x + 7$.</li>
      <li>Portiamo le $x$ a sinistra e i termini noti a destra: $-2x - x \ge 7 - 1 \implies -3x \ge 6$.</li>
      <li>Dividiamo per $-3$ (<strong>numero negativo $\to$ invertiamo il verso!</strong>):
      $$x \le \frac{6}{-3} \implies x \le -2, \qquad \text{cioè } S = (-\infty, -2].$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Disequazione di 2° grado con $a \lt 0$ e caso $\Delta = 0$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi (a) $-x^2 + 3x - 2 \ge 0$; (b) $4x^2 - 12x + 9 \le 0$; (c) $x^2 - 2x + 5 \lt 0$.</p>
    <ol class="step-list">
      <li><strong>(a):</strong> cambiamo tutti i segni e invertiamo il verso per avere $a \gt 0$: $x^2 - 3x + 2 \le 0$. Equazione associata: $(x - 1)(x - 2) = 0 \implies x_1 = 1,\; x_2 = 2$. Chiediamo $\le 0$ ($\Delta \gt 0$): valori <strong>interni</strong> inclusi $\implies S = [1, 2]$.</li>
      <li><strong>(b):</strong> riconosciamo il quadrato di binomio $(2x - 3)^2 \le 0$ ($\Delta = 0$!). Un quadrato non è mai negativo, ma può essere uguale a $0$! Dunque l'unica soluzione è $2x - 3 = 0 \implies S = \left\{\dfrac{3}{2}\right\}$ (un solo punto!).</li>
      <li><strong>(c):</strong> $\Delta/4 = 1 - 5 = -4 \lt 0$, con $a = 1 \gt 0$. La parabola è tutta sopra l'asse $x$, quindi non è mai $\lt 0$: <strong>impossibile</strong> ($S = \varnothing$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Problema parametrico TOLC-I: trinomio sempre positivo</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per quali valori reali di $k$ la disequazione $x^2 - 2kx + k + 2 \gt 0$ è verificata per <strong>ogni $x \in \mathbb{R}$</strong>?</p>
    <ol class="step-list">
      <li>Il coefficiente direttivo è $a = 1 \gt 0$ (parabola già rivolta verso l'alto).</li>
      <li>Affinché la parabola stia <em>strettamente</em> sopra l'asse $x$ per ogni $x \in \mathbb{R}$, non deve avere nessuna intersezione né tangenza con l'asse $x$: dunque occorre <strong>$\Delta \lt 0$</strong> (strettamente negativo!).</li>
      <li>Calcoliamo $\Delta/4 = (-k)^2 - 1\cdot(k + 2) = k^2 - k - 2$.</li>
      <li>Risolviamo $k^2 - k - 2 \lt 0$: $(k - 2)(k + 1) \lt 0 \implies$ valori interni: $-1 \lt k \lt 2$, cioè $k \in (-1, 2)$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 230" width="680" height="230" role="img" aria-label="Lettura del segno di una parabola con a > 0 e Delta > 0, Delta = 0, Delta < 0">
    <text x="340" y="22" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Segno del trinomio ax² + bx + c con a &gt; 0: lettura visiva sulla parabola</text>

    <!-- Panel 1 -->
    <g transform="translate(16, 36)">
      <rect x="0" y="0" width="204" height="178" rx="8" fill="#1c2128" stroke="#58a6ff" stroke-width="1.8"></rect>
      <text x="102" y="21" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Δ &gt; 0 (radici x₁ &lt; x₂)</text>
      <line x1="16" y1="100" x2="188" y2="100" stroke="#c9d1d9" stroke-width="1.8"></line>
      <path d="M 36 36 Q 102 186 168 36" fill="none" stroke="#58a6ff" stroke-width="2.6"></path>
      <circle cx="66" cy="100" r="4" fill="#e3b341"></circle>
      <circle cx="138" cy="100" r="4" fill="#e3b341"></circle>
      <!-- + - + signs -->
      <text x="38" y="88" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#3fb950" text-anchor="middle">+</text>
      <text x="102" y="122" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#f78166" text-anchor="middle">−</text>
      <text x="166" y="88" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#3fb950" text-anchor="middle">+</text>
      <text x="102" y="148" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950" text-anchor="middle">&gt;0: esterni (x&lt;x₁ ∨ x&gt;x₂)</text>
      <text x="102" y="164" font-family="system-ui, sans-serif" font-size="11" fill="#f78166" text-anchor="middle">&lt;0: interni (x₁ &lt; x &lt; x₂)</text>
    </g>

    <!-- Panel 2 -->
    <g transform="translate(238, 36)">
      <rect x="0" y="0" width="204" height="178" rx="8" fill="#1c2128" stroke="#39c5cf" stroke-width="1.8"></rect>
      <text x="102" y="21" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">Δ = 0 (radice doppia x₀)</text>
      <line x1="16" y1="100" x2="188" y2="100" stroke="#c9d1d9" stroke-width="1.8"></line>
      <path d="M 36 32 Q 102 168 168 32" fill="none" stroke="#39c5cf" stroke-width="2.6"></path>
      <circle cx="102" cy="100" r="4.5" fill="#e3b341"></circle>
      <text x="48" y="86" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#3fb950" text-anchor="middle">+</text>
      <text x="156" y="86" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#3fb950" text-anchor="middle">+</text>
      <text x="102" y="118" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">0 in x₀</text>
      <text x="102" y="140" font-family="system-ui, sans-serif" font-size="10.8" fill="#3fb950" text-anchor="middle">&gt;0: x ≠ x₀   |   ≥0: ∀x ∈ ℝ</text>
      <text x="102" y="156" font-family="system-ui, sans-serif" font-size="10.8" fill="#f78166" text-anchor="middle">&lt;0: ∅   |   ≤0: solo x = x₀</text>
    </g>

    <!-- Panel 3 -->
    <g transform="translate(460, 36)">
      <rect x="0" y="0" width="204" height="178" rx="8" fill="#1c2128" stroke="#f78166" stroke-width="1.8"></rect>
      <text x="102" y="21" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">Δ &lt; 0 (nessuna radice)</text>
      <line x1="16" y1="100" x2="188" y2="100" stroke="#c9d1d9" stroke-width="1.8"></line>
      <path d="M 40 30 Q 102 124 164 30" fill="none" stroke="#f78166" stroke-width="2.6"></path>
      <text x="102" y="54" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#3fb950" text-anchor="middle">+ + +</text>
      <text x="102" y="124" font-family="system-ui, sans-serif" font-size="11" fill="#8b949e" text-anchor="middle">mai 0, mai negativa</text>
      <text x="102" y="148" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950" text-anchor="middle">&gt;0 e ≥0: sempre (∀x ∈ ℝ)</text>
      <text x="102" y="164" font-family="system-ui, sans-serif" font-size="11" fill="#f78166" text-anchor="middle">&lt;0 e ≤0: impossibile (∅)</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Le parti di parabola <em>sopra</em> l'asse $x$ hanno segno $+$; quelle <em>sotto</em> hanno segno $-$. Ricordando questi tre disegni non si sbaglia mai una disequazione di 2° grado.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare di invertire il verso dividendo per un numero negativo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $-2x \gt 6 \implies x \gt -3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> provando $x = 0$ (che verifica $0 \gt -3$), si ottiene $0 \gt 6$, falso!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> inverti il verso ogni volta che moltiplichi o dividi per un negativo: $x \lt -3$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scrivere $x \gt \pm 2$ al posto di valori esterni in $x^2 \gt 4$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> risolvere $x^2 \gt 4$ scrivendo $x \gt \pm 2$ oppure $x \gt 2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> «$x \gt \pm 2$» non ha significato matematico e «$x \gt 2$» perde tutti i numeri negativi come $x = -5$ (per cui $(-5)^2 = 25 \gt 4$!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $x^2 \gt 4 \iff x \lt -2 \lor x \gt 2$ (valori esterni).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dichiarare «impossibile» una disequazione solo perché $\Delta \lt 0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$x^2 + 1 \gt 0$ è impossibile perché $\Delta = -4 \lt 0$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\Delta \lt 0$ significa che l'<em>equazione</em> $x^2+1=0$ non ha soluzioni, cioè la parabola non attraversa mai l'asse $x$ — quindi ha sempre lo stesso segno (qui sempre positiva!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla il segno di $a$ e il verso: $x^2 + 1 \gt 0$ è verificata per <strong>ogni $x \in \mathbb{R}$</strong>!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Sbagliare i casi limite con $\Delta = 0$ (senso stretto vs largo)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> rispondere «$\forall x \in \mathbb{R}$» per $(x - 3)^2 \gt 0$, oppure «$\varnothing$» per $(x - 3)^2 \le 0$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in $x = 3$ il quadrato vale esattamente $0$, che viola $\gt 0$ e soddisfa $\le 0$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $(x - 3)^2 \gt 0 \iff x \neq 3$; $(x - 3)^2 \le 0 \iff x = 3$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Moltiplicare o dividere una disequazione per un numero <strong>negativo</strong> <strong>inverte obbligatoriamente il verso</strong>.</li>
    <li>Per il 2° grado, porta sempre $a \gt 0$ (se $a \lt 0$ cambia tutti i segni e il verso) e leggi il segno sulla <strong>parabola a sorriso</strong>.</li>
    <li><strong>$\Delta \gt 0$:</strong> $\gt 0$ esterni, $\lt 0$ interni.</li>
    <li><strong>$\Delta = 0$:</strong> $\ge 0$ sempre ($\mathbb{R}$); $\gt 0$ per $x \neq x_0$; $\lt 0$ impossibile ($\varnothing$); $\le 0$ solo $x = x_0$.</li>
    <li><strong>$\Delta \lt 0$:</strong> $\gt 0$ e $\ge 0$ sempre ($\mathbb{R}$); $\lt 0$ e $\le 0$ impossibili ($\varnothing$).</li>
    <li>Un trinomio $ax^2+bx+c$ è sempre strettamente positivo se e solo se <strong>$a \gt 0 \land \Delta \lt 0$</strong>.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ ed esprimi la soluzione in forma di intervallo:</p><ol><li>$\dfrac{x - 2}{3} - \dfrac{x + 1}{2} \lt 1$</li><li>$x^2 - 5x + 6 \le 0$</li></ol>`,
      answer: String.raw`1) $(-13, +\infty)$; 2) $[2, 3]$.`,
      solution: String.raw`
<ol>
  <li>Moltiplichiamo per $\operatorname{mcm}(3, 2) = 6 \gt 0$ (verso invariato): $2(x - 2) - 3(x + 1) \lt 6 \implies 2x - 4 - 3x - 3 \lt 6 \implies -x - 7 \lt 6 \implies -x \lt 13$. Dividiamo per $-1$ invertendo il verso: $x \gt -13$, ossia $(-13, +\infty)$.</li>
  <li>Radici di $x^2 - 5x + 6 = 0$: $(x-2)(x-3) = 0 \implies x_1 = 2,\; x_2 = 3$. Con $a = 1 \gt 0$ e verso $\le 0$: valori interni estremi inclusi $\implies [2, 3]$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ i seguenti casi particolari ($\Delta = 0$ e $\Delta \lt 0$):</p><ol><li>$x^2 - 6x + 9 \gt 0$</li><li>$x^2 + 4x + 4 \le 0$</li><li>$-x^2 + 2x - 5 \gt 0$</li></ol>`,
      answer: String.raw`1) $\mathbb{R}\setminus\{3\}$; 2) $\{-2\}$; 3) $\varnothing$.`,
      solution: String.raw`
<ol>
  <li>$(x - 3)^2 \gt 0$: un quadrato è sempre positivo tranne dove si annulla, quindi $x \neq 3$ ($\mathbb{R}\setminus\{3\}$).</li>
  <li>$(x + 2)^2 \le 0$: mai negativo, si annulla solo in $x = -2$, dunque $S = \{-2\}$.</li>
  <li>Cambiamo segno e verso: $x^2 - 2x + 5 \lt 0$. $\Delta/4 = 1 - 5 = -4 \lt 0$ con $a = 1 \gt 0$: la parabola sta tutta sopra l'asse $x$, mai negativa $\implies S = \varnothing$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ la disequazione di grado superiore al secondo mediante fattorizzazione e studio del segno:</p><p>$$x^3 - 4x \ge 0.$$</p>`,
      answer: String.raw`$[-2, 0] \cup [2, +\infty)$.`,
      solution: String.raw`
<ol>
  <li>Fattorizziamo completamente: $x(x^2 - 4) = x(x - 2)(x + 2) \ge 0$.</li>
  <li>Gli zeri dei tre fattori sono $-2,\; 0,\; 2$. Studiamo il segno di ciascun fattore sui quattro intervalli:
    <ul>
      <li>Per $x \lt -2$: $(-)(-)(-) = -$</li>
      <li>Per $-2 \lt x \lt 0$: $(-)(-)(+) = +$</li>
      <li>Per $0 \lt x \lt 2$: $(+)(-)(+) = -$</li>
      <li>Per $x \gt 2$: $(+)(+)(+) = +$</li>
    </ul>
  </li>
  <li>Poiché il verso è $\ge 0$, includiamo anche gli zeri: $S = [-2, 0] \cup [2, +\infty)$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina per quali valori reali del parametro $m$ l'equazione $x^2 + (m - 1)x + 1 = 0$ ammette due soluzioni reali <strong>distinte</strong>.</p>`,
      answer: String.raw`$m \lt -1 \;\lor\; m \gt 3$.`,
      solution: String.raw`
<ol>
  <li>Condizione per due radici reali distinte: $\Delta \gt 0$.</li>
  <li>$\Delta = (m - 1)^2 - 4(1)(1) = m^2 - 2m + 1 - 4 = m^2 - 2m - 3$.</li>
  <li>Risolviamo $m^2 - 2m - 3 \gt 0$: $(m - 3)(m + 1) \gt 0 \implies m \lt -1 \lor m \gt 3$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'insieme delle soluzioni reali della disequazione $(x^2 - 9)(x^2 + 4) \lt 0$?</p>`,
      options: [
        { label: "A", text: String.raw`$(-3, 3)$` },
        { label: "B", text: String.raw`$(-\infty, -3) \cup (3, +\infty)$` },
        { label: "C", text: String.raw`$(-3, -2) \cup (2, 3)$` },
        { label: "D", text: String.raw`$(-\infty, -3) \cup (-2, 2) \cup (3, +\infty)$` },
        { label: "E", text: String.raw`$\varnothing$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Osserviamo che il secondo fattore $x^2 + 4$ è <strong>sempre strettamente positivo</strong> ($x^2 + 4 \ge 4 \gt 0$) per ogni $x \in \mathbb{R}$!</p>
<p>Pertanto possiamo dividere entrambi i membri per $x^2 + 4$ senza alterare il verso della disequazione:</p>
$$x^2 - 9 \lt 0 \implies -3 \lt x \lt 3, \qquad \text{cioè } (-3, 3).$$
<p>Risposta corretta: <strong>A</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> risolve $x^2 - 9 \gt 0$ (valori esterni).</li>
    <li><strong>C e D:</strong> trattano erroneamente $x^2 + 4$ come se avesse zeri in $\pm 2$ (confondendolo con $x^2 - 4$!).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>La disequazione $kx^2 - 4x + k \gt 0$ è verificata per <strong>ogni $x \in \mathbb{R}$</strong> se e solo se:</p>`,
      options: [
        { label: "A", text: String.raw`$k \gt 2$` },
        { label: "B", text: String.raw`$k \lt -2 \;\lor\; k \gt 2$` },
        { label: "C", text: String.raw`$k \ge 2$` },
        { label: "D", text: String.raw`$-2 \lt k \lt 2$` },
        { label: "E", text: String.raw`$k \gt 0$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Verifichiamo prima il caso degenere $k = 0$: si ottiene $-4x \gt 0$, non vera per ogni $x \in \mathbb{R}$.</p>
<p>Per $k \neq 0$, affinché la parabola stia <em>sempre strettamente sopra</em> l'asse $x$ servono <strong>entrambe</strong> le condizioni:</p>
<ol>
  <li>Concavità verso l'alto: <strong>$k \gt 0$</strong>.</li>
  <li>Nessuna intersezione né tangenza: $\Delta/4 \lt 0 \implies (-2)^2 - k^2 \lt 0 \implies 4 - k^2 \lt 0 \implies k^2 \gt 4 \implies k \lt -2 \lor k \gt 2$.</li>
</ol>
<p>Intersecando $k \gt 0$ con $(k \lt -2 \lor k \gt 2)$ resta soltanto <strong>$k \gt 2$</strong> (opzione <strong>A</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> dimentica la condizione $k \gt 0$! (Per $k \lt -2$ il trinomio è sempre <em>negativo</em>, non positivo!)</li>
    <li><strong>C ($k \ge 2$):</strong> include $k = 2$, per cui si ottiene $2(x - 1)^2 \gt 0$, falsa in $x = 1$!</li>
    <li><strong>D:</strong> inverte il verso della disequazione sul discriminante ($\Delta \gt 0$ invece di $\Delta \lt 0$).</li>
  </ul>
</div>
`
    }
  ]
};
