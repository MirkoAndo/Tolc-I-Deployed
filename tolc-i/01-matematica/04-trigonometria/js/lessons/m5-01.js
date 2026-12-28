window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-01"] = {
  id: "m5-01",
  sections: {
    intro: String.raw`
<p>Le <strong>relazioni trigonometriche nei triangoli</strong> costituiscono il ponte diretto tra la trigonometria pura e i problemi concreti di geometria euclidea, topografia e fisica presenti nel TOLC-I: calcolare un lato conoscendo due lati e l'angolo compreso, trovare il raggio della circonferenza circoscritta, determinare l'area di un triangolo senza conoscere l'altezza, oppure stabilire se un triangolo assegnati i tre lati è acutangolo, rettangolo o ottusangolo.</p>
<p>In questa lezione conclusiva costruiamo la cassetta degli attrezzi completa per «risolvere» qualunque triangolo (cioè trovare tutti i lati, gli angoli e l'area noti tre elementi sufficienti): dai teoremi sui triangoli rettangoli al <strong>teorema della corda</strong>, dalla <strong>formula trigonometrica dell'area</strong> fino al <strong>teorema dei seni</strong> (con analisi del delicato <em>caso ambiguo</em>) e al <strong>teorema del coseno (Carnot)</strong>, vera generalizzazione del teorema di Pitagora.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Applicare i due teoremi sui triangoli rettangoli per ricavare cateti, ipotenusa, altezze e componenti di un vettore.</li>
  <li>Usare il teorema della corda ($a = 2R\sin\alpha$) e la formula trigonometrica dell'area ($S = \frac{1}{2}ab\sin\gamma$).</li>
  <li>Applicare il teorema dei seni e riconoscere con rigore il caso ambiguo (due lati e un angolo non compreso: $0$, $1$ o $2$ soluzioni possibili).</li>
  <li>Applicare il teorema del coseno (di Carnot) per trovare il terzo lato o il coseno di un angolo e classificare il triangolo (acutangolo, rettangolo, ottusangolo).</li>
  <li>Scegliere istantaneamente la strategia ottimale per tutti i casi di risoluzione: LLL, LAL, ALA/AAL e LLA.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Definizioni su triangolo rettangolo (<a href="#lesson/m1-03">Lezione 1.3</a>), angoli supplementari $\sin(\pi-\alpha) = \sin\alpha$ e $\cos(\pi-\alpha) = -\cos\alpha$ (<a href="#lesson/m1-04">Lezione 1.4</a>), risoluzione di equazioni trigonometriche elementari (<a href="#lesson/m4-01">Lezione 4.1</a>), teorema di Pitagora e angoli alla circonferenza.</p>
`,
    theory: String.raw`
<h3>1. Convenzione standard e triangoli rettangoli</h3>
<p>In ogni triangolo $ABC$ usiamo la convenzione universale: i lati $a, b, c$ sono opposti rispettivamente ai vertici $A, B, C$ e agli angoli interni $\alpha, \beta, \gamma$ (con $\alpha + \beta + \gamma = \pi$ e ciascun angolo strettamente compreso tra $0$ e $\pi$).</p>
<p>Nel <strong>triangolo rettangolo</strong> (retto in $C$, ipotenusa $c$) valgono due teoremi immediati:</p>
<ul>
  <li><strong>1° teorema (ipotenusa $\to$ cateto):</strong> ciascun cateto è uguale al prodotto dell'ipotenusa per il <em>seno</em> dell'angolo opposto, oppure per il <em>coseno</em> dell'angolo adiacente: $a = c\sin\alpha = c\cos\beta$ e $b = c\sin\beta = c\cos\alpha$.</li>
  <li><strong>2° teorema (cateto $\to$ cateto):</strong> ciascun cateto è uguale al prodotto dell'altro cateto per la <em>tangente</em> dell'angolo opposto al primo (o per la <em>cotangente</em> dell'angolo adiacente): $a = b\tan\alpha = b\cot\beta$.</li>
</ul>
<p>Questa regola è la stessa che si usa in fisica per scomporre un vettore $\vec{v}$ nelle sue componenti ortogonali $v_x = v\cos\theta$ e $v_y = v\sin\theta$.</p>

<h3>2. Teorema della corda e area trigonometrica</h3>
<p>In una circonferenza di raggio $R$, ogni corda $AB$ sottesa da un angolo alla circonferenza $\alpha$ (che può essere acuto, retto o ottuso!) ha lunghezza $AB = 2R\sin\alpha$. Poiché angoli supplementari hanno lo stesso seno, la formula funziona esattamente sia per l'angolo acuto sia per quello ottuso che insistono sulla stessa corda (per l'angolo retto, $\sin 90^\circ = 1$, quindi la corda è il diametro $2R$).</p>
<p>Per l'<strong>area</strong> $S$ di un triangolo qualunque, tracciando l'altezza $h$ relativa al lato $a$, si vede subito che $h = b\sin\gamma$ (anche se $\gamma$ è ottuso, perché $\sin(\pi-\gamma) = \sin\gamma$!). Dunque $S = \frac{1}{2}ah = \frac{1}{2}ab\sin\gamma$: <em>il semiprodotto di due lati per il seno dell'angolo compreso</em>.</p>

<h3>3. Teorema dei seni e il caso ambiguo (LLA)</h3>
<p>Applicando il teorema della corda ai tre lati di un triangolo $ABC$ inscritto nella sua circonferenza circoscritta di raggio $R$, si ottiene la catena di uguaglianze del <strong>teorema dei seni</strong>:</p>
$$\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R.$$
<p>Nei triangoli, ogni angolo sta in $(0, \pi)$: perciò il seno è <strong>sempre positivo</strong>. Questo porta però a una sottigliezza decisiva: quando ricavi $\sin\beta = k \in (0, 1)$ con il teorema dei seni, esistono <strong>due angoli distinti</strong> in $(0, \pi)$ che hanno lo stesso seno: uno acuto $\beta_1 = \arcsin k$ e uno ottuso $\beta_2 = \pi - \beta_1$! Ecco perché nel caso <strong>LLA</strong> (noti due lati $a, b$ e l'angolo $\alpha$ opposto ad $a$) occorre verificare se $\alpha + \beta_2 \lt \pi$ (cioè se resta spazio per il terzo angolo $\gamma$):</p>
<ul>
  <li>Se $\sin\beta \gt 1$: <strong>$0$ triangoli</strong> (impossibile).</li>
  <li>Se $\sin\beta = 1$: $\beta = 90^\circ$, <strong>$1$ triangolo</strong> rettangolo (purché $\alpha \lt 90^\circ$).</li>
  <li>Se $0 \lt \sin\beta \lt 1$: $\beta_1$ è sempre accettabile se $a \ge b$? No, se $\alpha \lt 90^\circ$ e $a \lt b$ possono esistere <strong>$2$ triangoli distinti</strong> (sia con $\beta_1$ acuto sia con $\beta_2 = 180^\circ - \beta_1$ ottuso!). Se invece $\alpha + \beta_2 \ge 180^\circ$, solo $\beta_1$ è accettabile (<strong>$1$ triangolo</strong>).</li>
</ul>

<h3>4. Teorema del coseno (di Carnot): la generalizzazione di Pitagora</h3>
<p>Il <strong>teorema del coseno</strong> lega i tre lati a un angolo qualunque:</p>
$$a^2 = b^2 + c^2 - 2bc\cos\alpha.$$
<p>Se $\alpha = 90^\circ$, allora $\cos\alpha = 0$ e si riottiene esattamente il teorema di Pitagora ($a^2 = b^2 + c^2$)! Inoltre, il coseno è una funzione <strong>iniettiva</strong> su $(0, \pi)$: un angolo acuto ha $\cos\alpha \gt 0$, un angolo retto ha $\cos\alpha = 0$, un angolo ottuso ha $\cos\alpha \lt 0$. Pertanto il teorema di Carnot <strong>non soffre mai di casi ambigui</strong> e permette di riconoscere istantaneamente la natura di un triangolo dati i tre lati (basta controllare il segno di $b^2 + c^2 - a^2$, con $a$ il lato maggiore!).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Risolvere un triangolo</div>
  <p><strong>Risolvere un triangolo</strong> significa determinarne le misure di tutti e tre i lati ($a, b, c$) e di tutti e tre gli angoli interni ($\alpha, \beta, \gamma$) a partire da tre elementi noti (tra cui almeno un lato, poiché solo i tre angoli determinano infiniti triangoli simili).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Caso ambiguo (LLA)</div>
  <p>Situazione in cui sono assegnati due lati e l'angolo opposto a uno di essi (es. $a, b, \alpha$): poiché $\sin\beta = \frac{b\sin\alpha}{a}$ ammette in $(0, \pi)$ due soluzioni supplementari $\beta_1$ e $\beta_2 = \pi - \beta_1$, possono esistere $0$, $1$ oppure $2$ triangoli distinti compatibili con i dati.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formulario completo per triangoli rettangoli e qualunque</div>
  <ul>
    <li><strong>Triangoli rettangoli</strong> ($\gamma = \frac{\pi}{2}$, ipotenusa $c$):
      $$a = c\sin\alpha = c\cos\beta, \qquad b = c\sin\beta = c\cos\alpha, \qquad a = b\tan\alpha = b\cot\beta.$$</li>
    <li><strong>Teorema della corda</strong> (raggio circoscritto $R$):
      $$a = 2R\sin\alpha \qquad (0 \lt \alpha \lt \pi).$$</li>
    <li><strong>Formula trigonometrica dell'area:</strong>
      $$S = \frac{1}{2}ab\sin\gamma = \frac{1}{2}bc\sin\alpha = \frac{1}{2}ac\sin\beta.$$</li>
    <li><strong>Teorema dei seni:</strong>
      $$\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R.$$</li>
    <li><strong>Teorema del coseno (di Carnot):</strong>
      $$a^2 = b^2 + c^2 - 2bc\cos\alpha \iff \cos\alpha = \frac{b^2 + c^2 - a^2}{2bc}$$
      (e formule cicliche analoghe per $b^2$ e $c^2$).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Criterio rapido di classificazione (con $a \ge b \ge c$)</div>
  <ul>
    <li>$b^2 + c^2 \gt a^2 \iff \cos\alpha \gt 0 \iff$ triangolo <strong>acutangolo</strong>.</li>
    <li>$b^2 + c^2 = a^2 \iff \cos\alpha = 0 \iff$ triangolo <strong>rettangolo</strong>.</li>
    <li>$b^2 + c^2 \lt a^2 \iff \cos\alpha \lt 0 \iff$ triangolo <strong>ottusangolo</strong> (ottuso in $\alpha$, opposto al lato maggiore!).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Dati noti</th>
        <th>Sigla</th>
        <th>Strumento principale consigliato</th>
        <th>Numero soluzioni</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Tre lati ($a, b, c$)</td>
        <td><strong>LLL</strong></td>
        <td>Carnot per l'angolo opposto al lato maggiore (poi seni)</td>
        <td>$1$ (se vale la disug. triangolare)</td>
      </tr>
      <tr>
        <td>Due lati e angolo compreso ($b, c, \alpha$)</td>
        <td><strong>LAL</strong></td>
        <td>Carnot per il terzo lato $a$, poi area o seni sul lato minore</td>
        <td>Sempre $1$</td>
      </tr>
      <tr>
        <td>Un lato e due angoli</td>
        <td><strong>ALA / AAL</strong></td>
        <td>Somma angoli $\alpha+\beta+\gamma=\pi$, poi teorema dei seni</td>
        <td>$1$ (se somma dei 2 angoli $\lt \pi$)</td>
      </tr>
      <tr>
        <td>Due lati e angolo non compreso ($a, b, \alpha$)</td>
        <td><strong>LLA</strong></td>
        <td>Teorema dei seni per $\beta$ + controllo caso ambiguo (o Carnot su $c$)</td>
        <td>$0$, $1$ oppure $2$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Teorema della corda e Teorema dei seni</div>
  <p>Consideriamo una corda $BC = a$ in una circonferenza di centro $O$ e raggio $R$, e sia $A$ un punto sull'arco maggiore $BC$ (angolo alla circonferenza $\alpha$ acuto).</p>
  <ol>
    <li>Tracciamo il diametro $BD = 2R$ e congiungiamo $D$ con $C$.</li>
    <li>Il triangolo $BCD$ è inscritto in una semicirconferenza, quindi è <strong>rettangolo in $C$</strong>. Inoltre $\widehat{BDC} = \widehat{BAC} = \alpha$ perché sono due angoli alla circonferenza che insistono sullo stesso arco $BC$.</li>
    <li>Per il 1° teorema sui triangoli rettangoli applicato a $BCD$:
    $$a = BC = BD\sin\alpha = 2R\sin\alpha.$$</li>
    <li>Se invece $A'$ si trova sull'arco minore (angolo ottuso $\alpha'$), il quadrilatero $ABA'C$ è ciclico, quindi $\alpha' = \pi - \alpha$; poiché $\sin(\pi - \alpha) = \sin\alpha$, vale comunque $a = 2R\sin\alpha'$!</li>
    <li>Applicando $a = 2R\sin\alpha$, $b = 2R\sin\beta$, $c = 2R\sin\gamma$ al triangolo $ABC$ inscritto nella stessa circonferenza di raggio $R$ e dividendo rispettivamente per $\sin\alpha, \sin\beta, \sin\gamma$ (tutti $\gt 0$), segue:
    $$\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Teorema del coseno (di Carnot)</div>
  <p>Fissiamo un triangolo $ABC$ (inizialmente con $\alpha$ acuto) e tracciamo l'altezza $CH = h$ relativa al lato $AB = c$.</p>
  <ol>
    <li>Nel triangolo rettangolo $ACH$: $h = b\sin\alpha$ e $AH = b\cos\alpha$.</li>
    <li>Pertanto il segmento residuo sul lato $AB$ misura $HB = c - b\cos\alpha$.</li>
    <li>Applichiamo il teorema di Pitagora al triangolo rettangolo $CHB$:
    $$\begin{aligned} a^2 &= h^2 + HB^2 = (b\sin\alpha)^2 + (c - b\cos\alpha)^2 \\ &= b^2\sin^2\alpha + c^2 - 2bc\cos\alpha + b^2\cos^2\alpha \\ &= b^2(\sin^2\alpha + \cos^2\alpha) + c^2 - 2bc\cos\alpha = b^2 + c^2 - 2bc\cos\alpha. \end{aligned}$$</li>
    <li>Se $\alpha$ è ottuso, $H$ cade sul prolungamento di $BA$ oltre $A$: si ha $AH = b\cos(\pi-\alpha) = -b\cos\alpha$ e $HB = c + AH = c - b\cos\alpha$, identico al caso acuto! Se $\alpha = \frac{\pi}{2}$, $\cos\alpha = 0$ e si ottiene Pitagora. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Caso LAL: terzo lato e area con Carnot</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un triangolo $ABC$ si hanno $b = 6$, $c = 8$ e l'angolo compreso $\alpha = 60^\circ$. Calcola il lato $a$ e l'area $S$ del triangolo.</p>
    <ol class="step-list">
      <li>Applichiamo il teorema di Carnot ($\cos 60^\circ = \frac{1}{2}$):
      $$a^2 = 6^2 + 8^2 - 2\cdot 6\cdot 8\cdot\frac{1}{2} = 36 + 64 - 48 = 52 \implies a = \sqrt{52} = 2\sqrt{13}.$$</li>
      <li>Applichiamo la formula trigonometrica dell'area ($\sin 60^\circ = \frac{\sqrt{3}}{2}$):
      $$S = \frac{1}{2}\cdot b\cdot c\cdot\sin\alpha = \frac{1}{2}\cdot 6\cdot 8\cdot\frac{\sqrt{3}}{2} = 12\sqrt{3}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Teorema dei seni e analisi del caso ambiguo (LLA)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Stabilisci quanti triangoli soddisfano $a = 5$, $b = 5\sqrt{2}$ e $\alpha = 30^\circ$, e determina i possibili valori di $\beta$ e $\gamma$.</p>
    <ol class="step-list">
      <li>Applichiamo il teorema dei seni:
      $$\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} \implies \sin\beta = \frac{b\sin\alpha}{a} = \frac{5\sqrt{2}\cdot\frac{1}{2}}{5} = \frac{\sqrt{2}}{2}.$$</li>
      <li>Nell'intervallo $(0^\circ, 180^\circ)$ esistono <strong>due</strong> angoli con seno $\frac{\sqrt{2}}{2}$:
      $$\beta_1 = 45^\circ \qquad \text{oppure} \qquad \beta_2 = 180^\circ - 45^\circ = 135^\circ.$$</li>
      <li>Verifichiamo la somma con $\alpha = 30^\circ$ in entrambi i casi:
        <ul>
          <li>Caso 1: $\alpha + \beta_1 = 30^\circ + 45^\circ = 75^\circ \lt 180^\circ \implies \gamma_1 = 105^\circ$ (<strong>accettabile!</strong>).</li>
          <li>Caso 2: $\alpha + \beta_2 = 30^\circ + 135^\circ = 165^\circ \lt 180^\circ \implies \gamma_2 = 15^\circ$ (<strong>accettabile!</strong>).</li>
        </ul>
      </li>
      <li><strong>Conclusione:</strong> esistono esattamente <strong>$2$ triangoli distinti</strong> (un esempio perfetto del caso ambiguo LLA).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Raggio circoscritto e riconoscimento dell'angolo ottuso (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un triangolo ha lati $a = 7$, $b = 5$, $c = 3$. Calcola l'ampiezza dell'angolo maggiore $\alpha$, l'area $S$ e il raggio $R$ della circonferenza circoscritta.</p>
    <ol class="step-list">
      <li>L'angolo maggiore è opposto al lato maggiore ($a = 7$). Applichiamo Carnot in forma inversa:
      $$\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc} = \frac{25 + 9 - 49}{2\cdot 5\cdot 3} = \frac{-15}{30} = -\frac{1}{2}.$$</li>
      <li>Poiché $\cos\alpha = -\frac{1}{2}$ e $\alpha \in (0^\circ, 180^\circ)$, segue univocamente $\alpha = 120^\circ$ ($\frac{2\pi}{3}$): il triangolo è <strong>ottusangolo</strong>!</li>
      <li>Area: $S = \frac{1}{2}\cdot 5\cdot 3\cdot\sin 120^\circ = \frac{15}{2}\cdot\frac{\sqrt{3}}{2} = \dfrac{15\sqrt{3}}{4}$.</li>
      <li>Raggio circoscritto dal teorema della corda ($a = 2R\sin\alpha$):
      $$R = \frac{a}{2\sin\alpha} = \frac{7}{2\cdot\frac{\sqrt{3}}{2}} = \frac{7}{\sqrt{3}} = \frac{7\sqrt{3}}{3}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 290" width="700" height="290" role="img" aria-label="Triangolo inscritto in circonferenza per teorema dei seni e triangolo con altezza h = b sin gamma per area e Carnot">
    <!-- Left: Inscribed triangle + diameter (Chord / Sine theorem) -->
    <text x="175" y="25" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Teorema della corda e dei seni</text>
    <!-- Circle center (175, 152), R = 95 -->
    <circle cx="175" cy="152" r="95" fill="none" stroke="#444c56" stroke-width="1.6"></circle>
    <!-- B at 215°: (175-77.8, 152+54.5) = (97.2, 206.5) -->
    <!-- C at 330°: (175+82.3, 152+47.5) = (257.3, 199.5) -->
    <!-- A at 75°: (175+24.6, 152-91.8) = (199.6, 60.2) -->
    <!-- D opposite B at 35°: (175+77.8, 152-54.5) = (252.8, 97.5) -->
    <!-- Diameter BD -->
    <line x1="97.2" y1="206.5" x2="252.8" y2="97.5" stroke="#e3b341" stroke-width="2" stroke-dasharray="5,4"></line>
    <!-- Right triangle DC -->
    <line x1="252.8" y1="97.5" x2="257.3" y2="199.5" stroke="#e3b341" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <!-- Main triangle ABC -->
    <polygon points="199.6,60.2 97.2,206.5 257.3,199.5" fill="rgba(88, 166, 255, 0.08)" stroke="#58a6ff" stroke-width="2.2"></polygon>
    <!-- Side a highlighted -->
    <line x1="97.2" y1="206.5" x2="257.3" y2="199.5" stroke="#3fb950" stroke-width="3.2"></line>

    <circle cx="175" cy="152" r="3" fill="#e3b341"></circle>
    <circle cx="199.6" cy="60.2" r="4" fill="#58a6ff"></circle>
    <circle cx="97.2" cy="206.5" r="4" fill="#58a6ff"></circle>
    <circle cx="257.3" cy="199.5" r="4" fill="#58a6ff"></circle>
    <circle cx="252.8" cy="97.5" r="4" fill="#e3b341"></circle>

    <text x="163" y="148" font-family="system-ui, sans-serif" font-size="11.5" fill="#e3b341">O</text>
    <text x="150" y="168" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">2R</text>
    <text x="199" y="51" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#c9d1d9" text-anchor="middle">A (α)</text>
    <text x="84" y="216" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#c9d1d9" text-anchor="end">B</text>
    <text x="266" y="210" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#c9d1d9">C</text>
    <text x="261" y="94" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">D (α)</text>
    <text x="178" y="220" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">a = 2R sin α</text>
    <text x="175" y="274" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">a / sin α = b / sin β = c / sin γ = 2R</text>

    <!-- Separator -->
    <line x1="350" y1="25" x2="350" y2="280" stroke="#30363d" stroke-width="1"></line>

    <!-- Right: Generic triangle with altitude h = b sin alpha (Area & Carnot) -->
    <text x="525" y="25" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Altezza, Area e Teorema di Carnot</text>
    <!-- A(395,215), B(655,215), C(485,82), H(485,215) -->
    <polygon points="395,215 655,215 485,82" fill="rgba(210, 168, 255, 0.08)" stroke="none"></polygon>
    <line x1="395" y1="215" x2="655" y2="215" stroke="#58a6ff" stroke-width="2.5"></line>
    <line x1="395" y1="215" x2="485" y2="82" stroke="#d2a8ff" stroke-width="2.5"></line>
    <line x1="485" y1="82" x2="655" y2="215" stroke="#f78166" stroke-width="2.5"></line>
    <!-- Altitude CH -->
    <line x1="485" y1="82" x2="485" y2="215" stroke="#3fb950" stroke-width="2" stroke-dasharray="5,4"></line>
    <polyline points="475,215 475,205 485,205" fill="none" stroke="#c9d1d9" stroke-width="1.3"></polyline>
    <!-- Angle alpha -->
    <path d="M 432 215 A 37 37 0 0 0 415.6 184.3" fill="none" stroke="#e3b341" stroke-width="2"></path>
    <text x="438" y="203" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">α</text>

    <circle cx="395" cy="215" r="4" fill="#e6edf3"></circle>
    <circle cx="655" cy="215" r="4" fill="#e6edf3"></circle>
    <circle cx="485" cy="82" r="4" fill="#e6edf3"></circle>
    <circle cx="485" cy="215" r="3" fill="#3fb950"></circle>

    <text x="385" y="220" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#c9d1d9" text-anchor="end">A</text>
    <text x="664" y="220" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#c9d1d9">B</text>
    <text x="485" y="72" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#c9d1d9" text-anchor="middle">C</text>
    <text x="485" y="233" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950" text-anchor="middle">H</text>

    <text x="425" y="142" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="end">b</text>
    <text x="580" y="142" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166">a</text>
    <text x="440" y="234" font-family="system-ui, sans-serif" font-size="11" fill="#b1bac4" text-anchor="middle">b cos α</text>
    <text x="570" y="234" font-family="system-ui, sans-serif" font-size="11" fill="#b1bac4" text-anchor="middle">c − b cos α</text>
    <text x="493" y="154" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">h = b sin α</text>

    <text x="525" y="256" font-family="system-ui, sans-serif" font-size="11.5" fill="#58a6ff" text-anchor="middle">S = ½ b c sin α</text>
    <text x="525" y="274" font-family="system-ui, sans-serif" font-size="11.5" fill="#f78166" text-anchor="middle">a² = b² + c² − 2bc cos α</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: triangolo inscritto e diametro $BD = 2R$ (dimostrazione del teorema della corda e dei seni). A destra: scomposizione tramite l'altezza $h = b\sin\alpha$ (formula dell'area e teorema del coseno).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare il segno meno in Carnot o confondere il segno per angoli ottusi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $a^2 = b^2 + c^2 + 2bc\cos\alpha$ oppure calcolare $\cos 120^\circ = +\frac{1}{2}$ ottenendo un lato troppo corto!</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in un triangolo ottusangolo il lato opposto all'angolo ottuso è molto <em>lungo</em> (più dell'ipotenusa di Pitagora), proprio perché $-2bc\cos\alpha = -2bc(-\text{pos}) \gt 0$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre il segno meno nella formula ($a^2 = b^2 + c^2 - 2bc\cos\alpha$) e ricorda che per angoli ottusi $\cos\alpha \lt 0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Ignorare l'angolo ottuso nel teorema dei seni (caso ambiguo)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> ottenere $\sin\beta = \frac{1}{2}$ e concludere automaticamente $\beta = 30^\circ$, scartando a priori $\beta = 150^\circ$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in un triangolo anche un angolo ottuso ha seno positivo! Se l'angolo noto $\alpha$ è minore di $30^\circ$, allora $\alpha + 150^\circ \lt 180^\circ$ e il triangolo ottusangolo esiste davvero!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ogni volta che applichi il teorema dei seni per trovare un angolo, controlla entrambe le possibilità $\beta_1$ e $\pi - \beta_1$ — oppure usa Carnot sull'angolo maggiore.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere $a = R\sin\alpha$ invece di $a = 2R\sin\alpha$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dimenticare il fattore $2$ nel teorema della corda e dei seni ($\frac{a}{\sin\alpha} = R$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> verifica col caso rettangolo ($\alpha = 90^\circ$): la corda è un <strong>diametro</strong> ($2R$), non un raggio ($R$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda sempre $\dfrac{a}{\sin\alpha} = 2R$ (il <em>diametro</em> della circonferenza circoscritta).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Usare l'angolo sbagliato nella formula dell'area $S = \frac{1}{2}ab\sin\gamma$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare l'area moltiplicando due lati per il seno di un angolo <em>opposto</em> a uno di essi (es. $\frac{1}{2}ab\sin\alpha$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nella formula dell'area compare obbligatoriamente l'angolo <strong>compreso</strong> tra i due lati scelti!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica le lettere: se usi i lati $a$ e $b$, devi usare l'angolo $\gamma$ (la terza lettera mancante!).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Triangoli rettangoli:</strong> $a = c\sin\alpha = c\cos\beta$ e $a = b\tan\alpha = b\cot\beta$.</li>
    <li><strong>Teorema della corda e dei seni:</strong> $\dfrac{a}{\sin\alpha} = \dfrac{b}{\sin\beta} = \dfrac{c}{\sin\gamma} = 2R$ ($R$ = raggio circoscritto).</li>
    <li><strong>Area trigonometrica:</strong> $S = \frac{1}{2}ab\sin\gamma$ (semiprodotto di due lati per il seno dell'angolo <em>compreso</em>).</li>
    <li><strong>Teorema del coseno (Carnot):</strong> $a^2 = b^2 + c^2 - 2bc\cos\alpha$. Generalizza Pitagora e non ha mai ambiguità di segno: $b^2+c^2 \gt a^2$ acutangolo, $=$ rettangolo, $\lt$ ottusangolo (con $a$ lato maggiore).</li>
    <li>Attenzione al <strong>caso ambiguo LLA</strong>: quando trovi un angolo col teorema dei seni, verifica sempre anche il suo supplementare $\pi - \beta$!</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>In un triangolo rettangolo $ABC$ (retto in $C$) il cateto $BC = 9\text{ cm}$ e $\tan\hat{B} = \dfrac{4}{3}$. Calcola il cateto $AC$, l'ipotenusa $AB$ e l'area del triangolo.</p>`,
      answer: String.raw`$AC = 12\text{ cm}$, $AB = 15\text{ cm}$, $S = 54\text{ cm}^2$.`,
      solution: String.raw`
<ol>
  <li>Per il 2° teorema sui triangoli rettangoli ($AC$ è opposto a $\hat{B}$ e $BC$ è adiacente a $\hat{B}$):
  $$AC = BC\tan\hat{B} = 9\cdot\frac{4}{3} = 12\text{ cm}.$$</li>
  <li>Con Pitagora (terna pitagorica $3,4,5$ moltiplicata per $3$): $AB = \sqrt{9^2 + 12^2} = \sqrt{225} = 15\text{ cm}$.</li>
  <li>Area: $S = \frac{1}{2}\cdot BC\cdot AC = \frac{1}{2}\cdot 9\cdot 12 = 54\text{ cm}^2$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un triangolo ha due lati di lunghezza $4\text{ cm}$ e $6\text{ cm}$, con l'angolo compreso di $135^\circ$. Calcola l'area esatta del triangolo.</p>`,
      answer: String.raw`$S = 6\sqrt{2}\text{ cm}^2$.`,
      solution: String.raw`
<p>Applichiamo la formula trigonometrica dell'area ($b = 4$, $c = 6$, $\alpha = 135^\circ$). Ricordiamo che $\sin 135^\circ = \sin(180^\circ - 45^\circ) = \sin 45^\circ = \frac{\sqrt{2}}{2}$:</p>
$$S = \frac{1}{2}\cdot 4\cdot 6\cdot\frac{\sqrt{2}}{2} = 6\sqrt{2}\text{ cm}^2.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un triangolo $ABC$ sono noti $\alpha = 45^\circ$, $\beta = 75^\circ$ e il lato $c = 6\sqrt{2}$. Determina $\gamma$, i lati $a$ e $b$, e il raggio $R$ della circonferenza circoscritta.</p>`,
      answer: String.raw`$\gamma = 60^\circ$, $a = 4\sqrt{3}$, $b = 6 + 2\sqrt{3}$, $R = 2\sqrt{6}$.`,
      solution: String.raw`
<ol>
  <li>Terzo angolo: $\gamma = 180^\circ - (45^\circ + 75^\circ) = 60^\circ$.</li>
  <li>Dal teorema dei seni:
  $$2R = \frac{c}{\sin\gamma} = \frac{6\sqrt{2}}{\sqrt{3}/2} = \frac{12\sqrt{2}}{\sqrt{3}} = 4\sqrt{6} \implies R = 2\sqrt{6}.$$</li>
  <li>Lato $a$: $a = 2R\sin 45^\circ = 4\sqrt{6}\cdot\dfrac{\sqrt{2}}{2} = 2\sqrt{12} = 4\sqrt{3}$.</li>
  <li>Lato $b$: usando $\sin 75^\circ = \dfrac{\sqrt{6}+\sqrt{2}}{4}$:
  $$b = 2R\sin 75^\circ = 4\sqrt{6}\cdot\frac{\sqrt{6}+\sqrt{2}}{4} = 6 + \sqrt{12} = 6 + 2\sqrt{3}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un triangolo ha lati $a = 5$, $b = 6$ e $c = 8$. Senza calcolare l'angolo, stabilisci se il triangolo è acutangolo, rettangolo o ottusangolo, e calcola il valore esatto del coseno dell'angolo maggiore.</p>`,
      answer: String.raw`Ottusangolo; $\cos\gamma = -\dfrac{1}{20}$.`,
      solution: String.raw`
<ol>
  <li>Il lato maggiore è $c = 8$, quindi l'angolo maggiore è $\gamma$.</li>
  <li>Confrontiamo $a^2 + b^2$ con $c^2$:
  $$a^2 + b^2 = 5^2 + 6^2 = 25 + 36 = 61 \lt 64 = 8^2 = c^2.$$
  Poiché $a^2 + b^2 \lt c^2$, il triangolo è <strong>ottusangolo</strong> (ottuso in $\gamma$).</li>
  <li>Calcoliamo $\cos\gamma$ con Carnot:
  $$\cos\gamma = \frac{5^2 + 6^2 - 8^2}{2\cdot 5\cdot 6} = \frac{61 - 64}{60} = -\frac{3}{60} = -\frac{1}{20}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un triangolo $ABC$ è inscritto in una circonferenza di raggio $R = 5\text{ cm}$. Se il lato $BC$ misura $5\sqrt{3}\text{ cm}$ e l'angolo $\hat{A}$ è <strong>ottuso</strong>, quanto misura $\hat{A}$?</p>`,
      options: [
        { label: "A", text: String.raw`$60^\circ$` },
        { label: "B", text: String.raw`$120^\circ$` },
        { label: "C", text: String.raw`$135^\circ$` },
        { label: "D", text: String.raw`$150^\circ$` },
        { label: "E", text: String.raw`$90^\circ$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Applichiamo il teorema della corda: $BC = 2R\sin\hat{A}$.</p>
$$5\sqrt{3} = 2\cdot 5\cdot\sin\hat{A} = 10\sin\hat{A} \implies \sin\hat{A} = \frac{\sqrt{3}}{2}.$$
<p>In $(0^\circ, 180^\circ)$ esistono due soluzioni: $60^\circ$ (acuto) e $180^\circ - 60^\circ = 120^\circ$ (ottuso). Poiché il testo specifica che $\hat{A}$ è <strong>ottuso</strong>, l'unica risposta corretta è $\hat{A} = 120^\circ$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($60^\circ$):</strong> errore tipico di chi ignora la condizione «ottuso» e prende solo l'arcoseno principale!</li>
    <li><strong>C ($135^\circ$) e D ($150^\circ$):</strong> corrispondono a $\sin\hat{A} = \frac{\sqrt{2}}{2}$ (corda $5\sqrt{2}$) e $\sin\hat{A} = \frac{1}{2}$ (corda $5$).</li>
    <li><strong>E ($90^\circ$):</strong> richiederebbe che $BC$ fosse il diametro ($10\text{ cm}$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In un triangolo $ABC$ due lati misurano $b = 4$ e $c = 5$, e il coseno dell'angolo compreso $\alpha$ vale $\cos\alpha = \dfrac{1}{5}$. Quanto misura il terzo lato $a$?</p>`,
      options: [
        { label: "A", text: String.raw`$\sqrt{33}$` },
        { label: "B", text: String.raw`$\sqrt{49} = 7$` },
        { label: "C", text: String.raw`$\sqrt{41}$` },
        { label: "D", text: String.raw`$\sqrt{37}$` },
        { label: "E", text: String.raw`$3\sqrt{3}$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Applichiamo direttamente il teorema del coseno (di Carnot):</p>
$$a^2 = b^2 + c^2 - 2bc\cos\alpha = 4^2 + 5^2 - 2\cdot 4\cdot 5\cdot\frac{1}{5} = 16 + 25 - 8 = 33.$$
<p>Estraendo la radice quadrata positiva: $a = \sqrt{33}$ (circa $5{,}74$, coerente con la disuguaglianza triangolare $1 \lt \sqrt{33} \lt 9$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($7 = \sqrt{49}$):</strong> errore classico di segno ($+2bc\cos\alpha$: $41 + 8 = 49$).</li>
    <li><strong>C ($\sqrt{41}$):</strong> applica il teorema di Pitagora come se l'angolo fosse retto!</li>
    <li><strong>D ($\sqrt{37}$):</strong> dimentica il fattore $2$ nel termine $-2bc\cos\alpha$ ($41 - 4 = 37$).</li>
  </ul>
</div>
`
    }
  ]
};
