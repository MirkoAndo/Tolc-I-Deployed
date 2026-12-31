window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-06"] = {
  id: "m4-06",
  sections: {
    intro: String.raw`
<p>In quasi tutte le applicazioni reali — dagli occhiali alle fotocamere, dai microscopi ai telescopi — le lenti non lavorano mai da sole, bensì in <strong>sistemi di più lenti</strong>. Il primo e più straordinario sistema ottico è il nostro stesso <strong>occhio umano</strong>, che modifica attivamente la focale del cristallino (<em>accomodamento</em>) per mettere a fuoco oggetti vicini e lontani sulla retina.</p>
<p>Questa lezione conclusiva del modulo di ottica raccoglie tutte le nozioni ad altissima frequenza nel TOLC-I su: <strong>lenti a contatto</strong> ($D_{\text{eq}} = D_1 + D_2$), <strong>lenti separate</strong>, <strong>difetti visivi e loro correzione</strong> (miopia, ipermetropia, presbiopia, astigmatismo), <strong>lente d'ingrandimento</strong>, <strong>microscopio composto</strong> e <strong>telescopio rifrattore</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Calcolare la focale e il potere diottrico equivalente di <strong>lenti sottili a contatto</strong> ($1/f_{\text{eq}} = 1/f_1 + 1/f_2$).</li>
  <li>Risolvere un sistema di <strong>due lenti separate</strong> applicando in cascata l'equazione delle lenti e calcolando $G_{\text{tot}} = G_1 \cdot G_2$.</li>
  <li>Distinguere <strong>miopia</strong>, <strong>ipermetropia</strong>, <strong>presbiopia</strong> e <strong>astigmatismo</strong> e indicare il tipo di lente correttiva esatta.</li>
  <li>Conoscere la struttura, il ruolo di obiettivo e oculare e la formula dell'ingrandimento di <strong>lente d'ingrandimento</strong>, <strong>microscopio</strong> e <strong>telescopio</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 4.4 e 4.5: equazione delle lenti sottili, ingrandimento lineare, potere diottrico in diottrie e convenzione dei segni.</p>
`,
    theory: String.raw`
<h3>1. Sistemi di lenti a contatto e lenti separate</h3>
<p>Quando due lenti sottili di focali $f_1$ e $f_2$ vengono poste a diretto <strong>contatto</strong> ($d = 0$), l'intero sistema si comporta come un'unica lente sottile il cui <strong>potere diottrico è la somma algebrica</strong> dei singoli poteri: $D_{\text{eq}} = D_1 + D_2$, ossia $\dfrac{1}{f_{\text{eq}}} = \dfrac{1}{f_1} + \dfrac{1}{f_2}$. Per esempio, una lente convergente da $+5\,\text{D}$ accostata a una divergente da $-2\,\text{D}$ equivale a una convergente da $+3\,\text{D}$.</p>
<p>Se invece le due lenti sono <strong>separate da una distanza $d$</strong>, si procede in due passi: (1) l'immagine $I_1$ formata dalla prima lente ($q_1$) diventa l'<strong>oggetto per la seconda lente</strong>, alla distanza $p_2 = d - q_1$ (se $p_2 < 0$, $I_1$ funge da oggetto virtuale oltre la seconda lente); (2) l'ingrandimento totale è il <strong>prodotto</strong> dei singoli ingrandimenti: $G_{\text{tot}} = G_1 \cdot G_2$.</p>

<h3>2. L'occhio umano e i principali difetti visivi</h3>
<p>Nell'occhio normale (<strong>emmetrope</strong>), il sistema cornea + cristallino agisce come una <em>lente convergente</em> che forma sulla <strong>retina</strong> (a circa $2{,}5\,\text{cm}$ di distanza) un'immagine <strong>reale, capovolta e rimpicciolita</strong> (poi raddrizzata dal cervello). Il processo con cui i muscoli ciliari curvano il cristallino per mettere a fuoco oggetti vicini (fino al <em>punto prossimo</em> $d_p \approx 25\,\text{cm}$) si chiama <strong>accomodamento</strong>.</p>
<ul>
  <li><strong>Miopia:</strong> il bulbo oculare è troppo lungo (o il cristallino troppo convergente). I raggi provenienti da oggetti lontani vanno a fuoco <strong>davanti alla retina</strong>. Si corregge con una <strong>lente divergente (concava, $D < 0$)</strong> che apre leggermente i raggi prima che entrino nell'occhio.</li>
  <li><strong>Ipermetropia:</strong> il bulbo oculare è troppo corto (o il potere convergente insufficiente). I raggi vanno a fuoco <strong>dietro la retina</strong>. Si corregge con una <strong>lente convergente (convessa, $D > 0$)</strong>.</li>
  <li><strong>Presbiopia:</strong> con l'età il cristallino perde elasticità e riduce la capacità di accomodare per vedere da vicino (il punto prossimo si allontana oltre $25\,\text{cm}$). Si corregge con <strong>lenti convergenti ($D > 0$)</strong> per la lettura.</li>
  <li><strong>Astigmatismo:</strong> la cornea ha una curvatura asimmetrica (non sferica), mettendo a fuoco piani diversi in punti diversi. Si corregge con <strong>lenti cilindriche</strong>.</li>
</ul>

<h3>3. Strumenti ottici fondamentali</h3>
<ul>
  <li><strong>Lente d'ingrandimento (microscopio semplice):</strong> singola lente convergente con oggetto posto dentro il fuoco ($p < f$). L'ingrandimento angolare massimo (immagine a $25\,\text{cm}$) è $M \approx 1 + \dfrac{25\,\text{cm}}{f}$ (oppure $M \approx \dfrac{25\,\text{cm}}{f}$ con occhio rilassato, immagine all'infinito).</li>
  <li><strong>Microscopio composto:</strong> due lenti convergenti: l'<strong>obiettivo</strong> (focale molto corta $f_{\text{ob}}$) forma un'immagine reale, capovolta e ingrandita dell'oggetto; l'<strong>oculare</strong> (focale corta $f_{\text{oc}}$) funziona da lente d'ingrandimento osservando quell'immagine. L'immagine finale è <em>virtuale, capovolta e fortemente ingrandita</em>: $M_{\text{tot}} = G_{\text{ob}} \cdot M_{\text{oc}}$.</li>
  <li><strong>Telescopio rifrattore (cannocchiale astronomico di Keplero):</strong> due lenti convergenti separate da una distanza pari a $L = f_{\text{ob}} + f_{\text{oc}}$, con l'<strong>obiettivo di grande focale</strong> ($f_{\text{ob}} \gg f_{\text{oc}}$) per raccogliere luce da astri all'infinito. L'ingrandimento angolare è $M = -\dfrac{f_{\text{ob}}}{f_{\text{oc}}}$ (immagine capovolta).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Punto remoto e punto prossimo</div>
  <p>Il <strong>punto remoto</strong> è la massima distanza alla quale l'occhio vede nitidamente senza accomodamento (nell'occhio sano è all'$\infty$, nel miope è finito). Il <strong>punto prossimo</strong> è la minima distanza di visione nitida con massimo accomodamento (circa $25\,\text{cm}$ per un giovane adulto sano).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Accomodamento oculare</div>
  <p>L'<strong>accomodamento</strong> è la capacità del cristallino di variare la propria curvatura (e quindi il proprio potere diottrico $D$) per mantenere sempre a fuoco sulla retina sia gli oggetti lontani (muscolo rilassato, $D$ minimo) sia gli oggetti vicini (muscolo contratto, $D$ massimo).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Potere equivalente di lenti a contatto</div>
  <p>Per $n$ lenti sottili accostate a distanza trascurabile, il potere diottrico equivalente è la somma algebrica dei singoli poteri: $D_{\text{eq}} = D_1 + D_2 + \dots + D_n$ ($\text{D} = \text{m}^{-1}$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule per sistemi di lenti e strumenti ottici</div>
  <ul>
    <li><strong>Lenti sottili a contatto ($d = 0$):</strong>
    $$D_{\text{eq}} = D_1 + D_2 \iff \frac{1}{f_{\text{eq}}} = \frac{1}{f_1} + \frac{1}{f_2}.$$</li>
    <li><strong>Due lenti separate da distanza $d$:</strong>
    $$p_2 = d - q_1, \qquad G_{\text{tot}} = G_1 \cdot G_2 = \left(-\frac{q_1}{p_1}\right)\left(-\frac{q_2}{p_2}\right).$$</li>
    <li><strong>Lente d'ingrandimento ($d_p = 25\,\text{cm}$):</strong> $M_{\text{ril}} = \dfrac{d_p}{f}$ (immagine all'$\infty$); $\quad M_{\max} = 1 + \dfrac{d_p}{f}$ (immagine a $d_p$).</li>
    <li><strong>Microscopio composto (lunghezza tubo $L$):</strong> $M_{\text{tot}} \approx -\dfrac{L}{f_{\text{ob}}}\cdot\dfrac{d_p}{f_{\text{oc}}}$ (immagine finale virtuale e capovolta).</li>
    <li><strong>Telescopio astronomico (Keplero):</strong> lunghezza $L = f_{\text{ob}} + f_{\text{oc}}$; $\quad |M| = \dfrac{f_{\text{ob}}}{f_{\text{oc}}}$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Difetto visivo</th>
        <th>Dove cade il fuoco</th>
        <th>Problema tipico</th>
        <th class="center">Lente correttiva</th>
        <th class="center">Segno $D$</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Miopia</strong></td><td><em>Davanti</em> alla retina</td><td>Vede male da lontano</td><td class="center">Divergente (concava)</td><td class="center">$D < 0$</td></tr>
      <tr><td><strong>Ipermetropia</strong></td><td><em>Dietro</em> alla retina</td><td>Vede male da vicino</td><td class="center">Convergente (convessa)</td><td class="center">$D > 0$</td></tr>
      <tr><td><strong>Presbiopia</strong></td><td><em>Dietro</em> alla retina (da vicino)</td><td>Perdita di elasticità del cristallino</td><td class="center">Convergente (convessa)</td><td class="center">$D > 0$</td></tr>
      <tr><td><strong>Astigmatismo</strong></td><td>Fuochi diversi su piani ortogonali</td><td>Immagini deformate/sdoppiate</td><td class="center">Cilindrica (torica)</td><td class="center">Asimmetrica</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Potere diottrico di due lenti sottili a contatto</div>
  <p>Consideriamo un oggetto posto a distanza $p_1$ dalla prima lente (focale $f_1$), che forma l'immagine a distanza $q_1$: $\frac{1}{p_1} + \frac{1}{q_1} = \frac{1}{f_1}$. La seconda lente (focale $f_2$) è a contatto ($d = 0$), quindi la distanza oggetto per la seconda lente è $p_2 = -q_1$ (segno negativo perché l'immagine della prima lente giace oltre la seconda, fungendo da oggetto virtuale):</p>
  $$\frac{1}{p_2} + \frac{1}{q_2} = \frac{1}{f_2} \implies -\frac{1}{q_1} + \frac{1}{q_2} = \frac{1}{f_2}.$$
  <p>Sommando membro a membro le due equazioni, il termine $1/q_1$ si elide esattamente:</p>
  $$\frac{1}{p_1} + \frac{1}{q_2} = \frac{1}{f_1} + \frac{1}{f_2} = \frac{1}{f_{\text{eq}}} \implies D_{\text{eq}} = D_1 + D_2. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Ingrandimento di un telescopio astronomico ($|M| = f_{\text{ob}}/f_{\text{oc}}$)</div>
  <p>Un astro all'infinito sottende un piccolo angolo $\theta_o$. L'obiettivo (focale $f_{\text{ob}}$) forma un'immagine reale capovolta nel proprio piano focale di altezza $|h_1| \approx f_{\text{ob}}\,\theta_o$. Per ottenere raggi emergenti paralleli (visione rilassata all'$\infty$), il fuoco oggetto dell'oculare deve coincidere col fuoco immagine dell'obiettivo: perciò la lunghezza del telescopio è $L = f_{\text{ob}} + f_{\text{oc}}$.</p>
  <p>L'oculare fa quindi osservare l'altezza $|h_1|$ sotto l'angolo $\theta_i \approx |h_1|/f_{\text{oc}} \approx \frac{f_{\text{ob}}}{f_{\text{oc}}}\,\theta_o$. L'ingrandimento angolare in modulo è dunque $|M| = \dfrac{\theta_i}{\theta_o} = \dfrac{f_{\text{ob}}}{f_{\text{oc}}}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Lenti sottili a contatto</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Si accostano una lente convergente di focale $f_1 = +20\,\text{cm}$ e una lente divergente di focale $f_2 = -50\,\text{cm}$. Calcola il potere diottrico e la distanza focale equivalente del doppietto.</p>
    <ol class="step-list">
      <li>Convertiamo le focali in metri: $f_1 = +0{,}20\,\text{m} \implies D_1 = +5{,}0\,\text{D}$; $f_2 = -0{,}50\,\text{m} \implies D_2 = -2{,}0\,\text{D}$.</li>
      <li>Sommiamo algebricamente i poteri diottrici:
      $$D_{\text{eq}} = D_1 + D_2 = +5{,}0 + (-2{,}0) = +3{,}0\,\text{D} \quad (\text{ancora convergente}).$$</li>
      <li>Distanza focale equivalente:
      $$f_{\text{eq}} = \frac{1}{+3{,}0\,\text{m}^{-1}} \approx +0{,}333\,\text{m} = +33{,}3\,\text{cm}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Sistema di due lenti separate e ingrandimento totale</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due lenti convergenti hanno focali $f_1 = +10\,\text{cm}$ e $f_2 = +15\,\text{cm}$ e sono separate da una distanza $d = 50\,\text{cm}$. Un oggetto si trova a $p_1 = 20\,\text{cm}$ davanti alla prima lente. Determina la posizione dell'immagine finale e l'ingrandimento totale $G_{\text{tot}}$.</p>
    <ol class="step-list">
      <li><strong>Prima lente:</strong> $q_1 = \dfrac{p_1 f_1}{p_1 - f_1} = \dfrac{20 \cdot 10}{20 - 10} = +20\,\text{cm}$. Ingrandimento: $G_1 = -\dfrac{20}{20} = -1$.</li>
      <li><strong>Distanza oggetto per la seconda lente:</strong> $p_2 = d - q_1 = 50 - 20 = +30\,\text{cm}$ (notare che $p_2 = 2f_2$!).</li>
      <li><strong>Seconda lente:</strong> $q_2 = \dfrac{p_2 f_2}{p_2 - f_2} = \dfrac{30 \cdot 15}{30 - 15} = +30\,\text{cm}$ (oltre la seconda lente). Ingrandimento: $G_2 = -\dfrac{30}{30} = -1$.</li>
      <li><strong>Ingrandimento totale:</strong> $G_{\text{tot}} = G_1 \cdot G_2 = (-1)(-1) = +1$. L'immagine finale è <strong>reale, diritta</strong> (doppia inversione!) e della <strong>stessa dimensione</strong> dell'oggetto!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Prescrizione di occhiali per un soggetto miope</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un ragazzo miope vede nitidamente solo fino a una distanza massima (punto remoto) di $50\,\text{cm}$. Quale potere diottrico $D$ devono avere le sue lenti per consentirgli di vedere chiaramente oggetti all'infinito?</p>
    <ol class="step-list">
      <li>La lente deve trasformare un oggetto posto all'infinito ($p = \infty \implies 1/p = 0$) in un'immagine <strong>virtuale</strong> posta esattamente nel punto remoto dell'occhio ($q = -50\,\text{cm} = -0{,}50\,\text{m}$).</li>
      <li>Applichiamo l'equazione delle lenti sottili:
      $$D = \frac{1}{f} = \frac{1}{\infty} + \frac{1}{-0{,}50\,\text{m}} = -2{,}0\,\text{D}.$$</li>
      <li>Occorrono lenti <strong>divergenti da $-2{,}0$ diottrie</strong>!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 215" width="740" height="215" role="img" aria-label="Schema comparativo dell'occhio miope e dell'occhio ipermetrope con la rispettiva lente correttiva">
    <!-- Left: Miopia -->
    <rect x="18" y="16" width="342" height="184" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="189" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">MIOPIA → Lente divergente (D &lt; 0)</text>
    <!-- Eyeball (slightly elongated) -->
    <ellipse cx="220" cy="112" rx="70" ry="48" fill="rgba(88, 166, 255, 0.08)" stroke="#c9d1d9" stroke-width="2"></ellipse>
    <!-- Eye lens -->
    <ellipse cx="158" cy="112" rx="8" ry="28" fill="rgba(57, 197, 207, 0.3)" stroke="#39c5cf" stroke-width="1.5"></ellipse>
    <!-- Corrective diverging lens in front -->
    <path d="M 106 82 Q 114 112, 106 142 L 122 142 Q 114 112, 122 82 Z" fill="rgba(210, 168, 255, 0.25)" stroke="#d2a8ff" stroke-width="1.6"></path>
    <!-- Parallel rays from infinity -->
    <line x1="40" y1="96" x2="114" y2="96" stroke="#e3b341" stroke-width="2"></line>
    <line x1="40" y1="128" x2="114" y2="128" stroke="#e3b341" stroke-width="2"></line>
    <!-- Uncorrected focus BEFORE retina (dashed red) -->
    <line x1="158" y1="96" x2="245" y2="112" stroke="#f78166" stroke-width="1.4" stroke-dasharray="4,3"></line>
    <line x1="158" y1="128" x2="245" y2="112" stroke="#f78166" stroke-width="1.4" stroke-dasharray="4,3"></line>
    <circle cx="245" cy="112" r="3.5" fill="#f78166"></circle>
    <!-- Corrected focus ON retina (green) -->
    <line x1="114" y1="96" x2="158" y2="90" stroke="#3fb950" stroke-width="1.8"></line>
    <line x1="114" y1="128" x2="158" y2="134" stroke="#3fb950" stroke-width="1.8"></line>
    <line x1="158" y1="90" x2="290" y2="112" stroke="#3fb950" stroke-width="1.8"></line>
    <line x1="158" y1="134" x2="290" y2="112" stroke="#3fb950" stroke-width="1.8"></line>
    <circle cx="290" cy="112" r="4" fill="#3fb950"></circle>
    <text x="189" y="182" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Rosso: fuoco davanti alla retina · Verde: corretto</text>

    <!-- Right: Ipermetropia -->
    <rect x="380" y="16" width="342" height="184" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="551" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e3b341" text-anchor="middle">IPERMETROPIA → Lente convergente (D &gt; 0)</text>
    <!-- Eyeball (slightly shorter) -->
    <ellipse cx="576" cy="112" rx="54" ry="48" fill="rgba(227, 179, 65, 0.08)" stroke="#c9d1d9" stroke-width="2"></ellipse>
    <!-- Eye lens -->
    <ellipse cx="528" cy="112" rx="8" ry="28" fill="rgba(57, 197, 207, 0.3)" stroke="#39c5cf" stroke-width="1.5"></ellipse>
    <!-- Corrective converging lens in front -->
    <path d="M 480 82 Q 492 112, 480 142 Q 468 112, 480 82 Z" fill="rgba(63, 185, 80, 0.25)" stroke="#3fb950" stroke-width="1.6"></path>
    <!-- Rays from near object -->
    <line x1="402" y1="112" x2="480" y2="92" stroke="#e3b341" stroke-width="2"></line>
    <line x1="402" y1="112" x2="480" y2="132" stroke="#e3b341" stroke-width="2"></line>
    <!-- Uncorrected focus BEHIND retina -->
    <line x1="528" y1="92" x2="670" y2="112" stroke="#f78166" stroke-width="1.4" stroke-dasharray="4,3"></line>
    <line x1="528" y1="132" x2="670" y2="112" stroke="#f78166" stroke-width="1.4" stroke-dasharray="4,3"></line>
    <circle cx="670" cy="112" r="3.5" fill="#f78166"></circle>
    <!-- Corrected focus ON retina -->
    <line x1="480" y1="92" x2="528" y2="96" stroke="#3fb950" stroke-width="1.8"></line>
    <line x1="480" y1="132" x2="528" y2="128" stroke="#3fb950" stroke-width="1.8"></line>
    <line x1="528" y1="96" x2="630" y2="112" stroke="#3fb950" stroke-width="1.8"></line>
    <line x1="528" y1="128" x2="630" y2="112" stroke="#3fb950" stroke-width="1.8"></line>
    <circle cx="630" cy="112" r="4" fill="#3fb950"></circle>
    <text x="551" y="182" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Rosso: fuoco dietro la retina · Verde: corretto</text>
  </svg>
  <div class="visual-caption">Figura 1 — Principio di correzione di miopia (lente divergente, $D < 0$) e ipermetropia (lente convergente, $D > 0$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Schema a due lenti di un telescopio astronomico di Keplero con distanza f_ob + f_oc">
    <line x1="30" y1="84" x2="690" y2="84" stroke="#9aa4b2" stroke-width="1.3" stroke-dasharray="5,4"></line>
    <!-- Objective lens (large focal) -->
    <path d="M 140 24 Q 158 84, 140 144 Q 122 84, 140 24 Z" fill="rgba(88, 166, 255, 0.22)" stroke="#58a6ff" stroke-width="2"></path>
    <text x="140" y="152" font-family="system-ui, sans-serif" font-size="10.5" fill="#58a6ff" text-anchor="middle">Obiettivo (f_ob grande)</text>
    <!-- Eyepiece lens (short focal) -->
    <path d="M 550 40 Q 564 84, 550 128 Q 536 84, 550 40 Z" fill="rgba(63, 185, 80, 0.22)" stroke="#3fb950" stroke-width="2"></path>
    <text x="550" y="152" font-family="system-ui, sans-serif" font-size="10.5" fill="#3fb950" text-anchor="middle">Oculare (f_oc piccola)</text>
    <!-- Common focus at x=450 -->
    <circle cx="450" cy="84" r="4" fill="#e3b341"></circle>
    <text x="450" y="102" font-family="ui-monospace, monospace" font-size="10" fill="#e3b341" text-anchor="middle">F_ob = F_oc</text>
    <!-- Rays from infinity -->
    <line x1="38" y1="54" x2="140" y2="54" stroke="#e3b341" stroke-width="2"></line>
    <line x1="38" y1="114" x2="140" y2="114" stroke="#e3b341" stroke-width="2"></line>
    <line x1="140" y1="54" x2="550" y2="94" stroke="#e3b341" stroke-width="2"></line>
    <line x1="140" y1="114" x2="550" y2="74" stroke="#e3b341" stroke-width="2"></line>
    <line x1="550" y1="94" x2="670" y2="94" stroke="#e3b341" stroke-width="2"></line>
    <line x1="550" y1="74" x2="670" y2="74" stroke="#e3b341" stroke-width="2"></line>
    <!-- Length label -->
    <line x1="140" y1="22" x2="550" y2="22" stroke="#d2a8ff" stroke-width="1.4"></line>
    <text x="345" y="16" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#d2a8ff" text-anchor="middle">L = f_ob + f_oc    ·    |M| = f_ob / f_oc</text>
  </svg>
  <div class="visual-caption">Figura 2 — Telescopio rifrattore astronomico (di Keplero): i raggi paralleli in ingresso vengono focalizzati nel piano focale comune e riemergono paralleli dall'oculare con ingrandimento angolare $|M| = f_{\text{ob}}/f_{\text{oc}}$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Sommare le distanze focali ($f_1 + f_2$) per due lenti a contatto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> accostare due lenti da $f_1 = 20\,\text{cm}$ e $f_2 = 20\,\text{cm}$ e concludere $f_{\text{eq}} = 40\,\text{cm}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si sommano i <strong>poteri diottrici</strong> ($D_{\text{eq}} = D_1 + D_2$), non le focali! Accostare due lenti convergenti raddoppia il potere e <em>dimezza</em> la focale ($f_{\text{eq}} = 10\,\text{cm}$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre $\frac{1}{f_{\text{eq}}} = \frac{1}{f_1} + \frac{1}{f_2}$ (oppure $D_{\text{eq}} = D_1 + D_2$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sommare anziché moltiplicare gli ingrandimenti in un sistema di lenti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> un microscopio con obiettivo $10\times$ e oculare $20\times$ ingrandisce $10 + 20 = 30\times$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la seconda lente ingrandisce l'immagine <em>già ingrandita</em> dalla prima!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> gli ingrandimenti si <strong>moltiplicano</strong>: $G_{\text{tot}} = 10 \times 20 = 200\times$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare le lenti correttive per miopia e ipermetropia</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> prescrivere lenti convergenti al miope.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il miope ha già troppo potere convergente (i raggi si incrociano <em>prima</em> della retina); una lente convergente peggiorerebbe il difetto!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> <strong>m</strong>iopia $\to$ lente divergente ($D < 0$, apre i raggi); ipermetropia/presbiopia $\to$ lente convergente ($D > 0$, chiude i raggi).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Pensare che sulla retina l'immagine sia diritta</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «L'occhio umano forma immagini diritte perché vediamo il mondo diritto».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il cristallino è una lente convergente con oggetto ben oltre $2f$: forma quindi un'immagine <strong>reale, capovolta e rimpicciolita</strong> sulla retina. È la corteccia visiva del cervello a interpretarla diritta!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> immagine retinica $=$ reale, capovolta, rimpicciolita.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Lenti a contatto:</strong> $D_{\text{eq}} = D_1 + D_2 \iff \frac{1}{f_{\text{eq}}} = \frac{1}{f_1} + \frac{1}{f_2}$.</li>
    <li><strong>Lenti separate:</strong> $p_2 = d - q_1$ e <strong>$G_{\text{tot}} = G_1 \cdot G_2$</strong> (prodotto!).</li>
    <li><strong>Occhio e difetti:</strong> immagine retinica reale e capovolta. Miopia (fuoco davanti) $\to$ divergente ($D < 0$); ipermetropia/presbiopia (fuoco dietro) $\to$ convergente ($D > 0$); astigmatismo $\to$ cilindrica.</li>
    <li><strong>Strumenti:</strong> microscopio (2 convergenti, $f_{\text{ob}}$ e $f_{\text{oc}}$ corte, imm. virtuale capovolta); telescopio ($L = f_{\text{ob}} + f_{\text{oc}}, \; |M| = f_{\text{ob}}/f_{\text{oc}}$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un microscopio composto ha un obiettivo con ingrandimento $G_{\text{ob}} = -40$ e un oculare con ingrandimento $M_{\text{oc}} = 10$. Calcola l'ingrandimento totale e descrivi l'orientamento dell'immagine finale.</p>`,
      answer: String.raw`$M_{\text{tot}} = -400$ (virtuale, capovolta, ingrandita $400$ volte).`,
      solution: String.raw`
<p>In un sistema di lenti l'ingrandimento totale è il prodotto:</p>
$$M_{\text{tot}} = G_{\text{ob}} \cdot M_{\text{oc}} = (-40) \cdot 10 = -400.$$
<p>Il segno negativo indica che l'immagine finale è <strong>capovolta</strong> rispetto al campione osservato (e ingrandita $400$ volte).</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Due lenti sottili con poteri diottrici $D_1 = +4{,}0\,\text{D}$ e $D_2 = -1{,}5\,\text{D}$ sono poste a diretto contatto. Calcola il potere diottrico e la distanza focale del sistema equivalente.</p>`,
      answer: String.raw`$D_{\text{eq}} = +2{,}5\,\text{D}$; $f_{\text{eq}} = +0{,}40\,\text{m} = +40\,\text{cm}$.`,
      solution: String.raw`
<ol>
  <li>$D_{\text{eq}} = D_1 + D_2 = +4{,}0 - 1{,}5 = +2{,}5\,\text{D}$ (convergente).</li>
  <li>$f_{\text{eq}} = \dfrac{1}{+2{,}5\,\text{m}^{-1}} = +0{,}40\,\text{m} = +40\,\text{cm}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un telescopio astronomico di Keplero ha lunghezza totale $L = 1{,}05\,\text{m}$ e un obiettivo di distanza focale $f_{\text{ob}} = 100\,\text{cm}$. Calcola la distanza focale dell'oculare e l'ingrandimento angolare del telescopio.</p>`,
      answer: String.raw`$f_{\text{oc}} = 5{,}0\,\text{cm}$; $|M| = 20$ ($M = -20$).`,
      solution: String.raw`
<ol>
  <li>Poiché $L = f_{\text{ob}} + f_{\text{oc}}$ con $L = 105\,\text{cm}$ e $f_{\text{ob}} = 100\,\text{cm}$:
  $$f_{\text{oc}} = 105 - 100 = 5{,}0\,\text{cm}.$$</li>
  <li>Ingrandimento angolare:
  $$M = -\frac{f_{\text{ob}}}{f_{\text{oc}}} = -\frac{100}{5{,}0} = -20 \quad (|M| = 20).$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un soggetto ipermetrope ha il punto prossimo spostato a $d_p' = 100\,\text{cm}$ ($1{,}0\,\text{m}$). Quale potere diottrico devono avere le lenti per leggere nitidamente un libro tenuto alla normale distanza di $25\,\text{cm}$?</p>`,
      answer: String.raw`$D = +3{,}0\,\text{D}$ (lenti convergenti).`,
      solution: String.raw`
<p>La lente deve formare di un oggetto reale posto a $p = 0{,}25\,\text{m}$ un'immagine <strong>virtuale</strong> posta nel punto prossimo dell'occhio ($q = -1{,}0\,\text{m}$):</p>
$$D = \frac{1}{p} + \frac{1}{q} = \frac{1}{0{,}25} + \frac{1}{-1{,}0} = 4{,}0 - 1{,}0 = +3{,}0\,\text{D}.$$
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una persona affetta da <strong>miopia</strong> mette a fuoco gli oggetti lontani:</p>`,
      options: [
        { label: "A", text: String.raw`dietro la retina, e si corregge con lenti convergenti` },
        { label: "B", text: String.raw`davanti alla retina, e si corregge con lenti convergenti` },
        { label: "C", text: String.raw`davanti alla retina, e si corregge con lenti divergenti` },
        { label: "D", text: String.raw`dietro la retina, e si corregge con lenti divergenti` },
        { label: "E", text: String.raw`sulla retina, ma con immagine capovolta` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Nell'occhio miope i raggi provenienti da oggetti lontani convergono <strong>davanti alla retina</strong> (potere convergente eccessivo o bulbo troppo lungo). Per spostare indietro il fuoco sulla retina si antepongono <strong>lenti divergenti ($D < 0$)</strong> (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> descrive l'<em>ipermetropia</em>.</li>
    <li><strong>B e D:</strong> associano difetto e lente correttiva in modo contraddittorio.</li>
    <li><strong>E:</strong> l'immagine capovolta sulla retina è del tutto normale nell'occhio sano!</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Due lenti sottili convergenti identiche, ciascuna di distanza focale $f = 20\,\text{cm}$, vengono poste a <strong>stretto contatto</strong>. Qual è la distanza focale equivalente $f_{\text{eq}}$ del sistema?</p>`,
      options: [
        { label: "A", text: String.raw`$5\,\text{cm}$` },
        { label: "B", text: String.raw`$10\,\text{cm}$` },
        { label: "C", text: String.raw`$20\,\text{cm}$` },
        { label: "D", text: String.raw`$40\,\text{cm}$` },
        { label: "E", text: String.raw`$\infty$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Per lenti sottili a contatto si sommano i reciproci delle focali (i poteri diottrici):</p>
$$\frac{1}{f_{\text{eq}}} = \frac{1}{20} + \frac{1}{20} = \frac{2}{20} = \frac{1}{10} \implies f_{\text{eq}} = 10\,\text{cm}.$$
<p>(Equivalente a $+5\,\text{D} + 5\,\text{D} = +10\,\text{D} \implies f = 0{,}10\,\text{m}$.) Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>D ($40\,\text{cm}$):</strong> errore classico di sommare direttamente $f_1 + f_2$.</li>
    <li><strong>C ($20\,\text{cm}$):</strong> ignora il contributo della seconda lente.</li>
    <li><strong>A ($5\,\text{cm}$):</strong> divide per $4$ invece di $2$.</li>
    <li><strong>E ($\infty$):</strong> si otterrebbe accostando una convergente ($+20$) e una divergente ($-20$).</li>
  </ul>
</div>
`
    }
  ]
};
