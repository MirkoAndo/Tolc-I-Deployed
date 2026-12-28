window.TOLC_SYLLABUS = {
  section: "Logica — TOLC-I",
  macroarea: "Ragionamento logico",
  description:
    "Deduzione formale, connettivi e quantificatori, sillogismi, valutazione della correttezza di un'affermazione, ragionamento verbale, informazioni implicite, relazioni tra elementi, schemi e sequenze, ragionamento numerico, interpretazione di tabelle, vincoli, esclusione e strategie d'esame per la sezione Logica del TOLC-I (10 quesiti in 20 minuti).",
  storageKey: "tolc_i_02_logica_ragionamento_logico_progress_v1",
  modules: [
    {
      id: "m1",
      number: 1,
      title: "Fondamenti di logica formale e deduzione",
      description:
        "Linguaggio formale delle proposizioni, tavole di verità, implicazione, negazione, quantificatori, sillogismi categorici e criteri rigorosi per valutare la validità o la falsità di un'affermazione.",
      lessons: [
        {
          id: "m1-01",
          code: "1.1",
          moduleId: "m1",
          title: "Proposizioni, connettivi logici, implicazione e negazione",
          subtitle: "Valori di verità, connettivi (¬, ∧, ∨, ⇒, ⇔), condizione necessaria e sufficiente, contronominale, leggi di De Morgan e negazione di enunciati composti.",
          subtopics: [
            "Proposizioni e tavole di verità",
            "Connettivi logici (NON, E, O)",
            "Implicazione e contronominale",
            "Condizione necessaria vs sufficiente",
            "Leggi di De Morgan"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: [],
          unlocks: ["m1-02", "m1-03", "m2-02", "m4-01", "m4-02", "m4-03"],
          status: "completed"
        },
        {
          id: "m1-02",
          code: "1.2",
          moduleId: "m1",
          title: "Deduzioni logiche, quantificatori e sillogismi",
          subtitle: "Quantificatori universali ed esistenziali, loro negazione, catene deduttive (modus ponens, modus tollens, sillogismo ipotetico), sillogismi categorici e diagrammi di Eulero-Venn.",
          subtopics: [
            "Quantificatori (Tutti, Nessuno, Qualche)",
            "Negazione dei quantificatori",
            "Modus ponens e modus tollens",
            "Sillogismi categorici",
            "Diagrammi di Eulero-Venn"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m1-03", "m2-01", "m2-02", "m2-03", "m4-01", "m4-02"],
          status: "completed"
        },
        {
          id: "m1-03",
          code: "1.3",
          moduleId: "m1",
          title: "Valutazione della correttezza di un'affermazione",
          subtitle: "Validità logica vs verità empirica, metodo del controesempio, fallacie formali dell'implicazione, enunciati necessariamente veri/falsi/indeterminati e coerenza di sistemi di affermazioni.",
          subtopics: [
            "Validità logica vs verità fattuale",
            "Metodo del controesempio",
            "Fallacie dell'implicazione",
            "Necessariamente vero, falso o indeterminato",
            "Coerenza e contraddizione"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02"],
          unlocks: ["m2-02", "m4-02", "m4-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m2",
      number: 2,
      title: "Logica verbale, informazioni implicite e relazioni",
      description:
        "Traduzione precisa del linguaggio naturale in struttura logica, analogie verbali, identificazione di presupposti e premesse sottintese, e analisi formale di relazioni d'ordine, parentela e appartenenza.",
      lessons: [
        {
          id: "m2-01",
          code: "2.1",
          moduleId: "m2",
          title: "Ragionamento verbale, analogie e strutture linguistiche",
          subtitle: "Proporzioni verbali, tassonomia delle relazioni semantiche, traduzione rigorosa di connettivi del linguaggio naturale («solo se», «a meno che», «purché»), doppie negazioni e brevi argomentazioni.",
          subtopics: [
            "Proporzioni verbali A:B = C:D",
            "Relazioni semantiche e gerarchie",
            "Connettivi del linguaggio naturale",
            "Doppie negazioni e litoti",
            "Analisi di brevi argomentazioni"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-02"],
          unlocks: ["m2-02", "m2-03"],
          status: "completed"
        },
        {
          id: "m2-02",
          code: "2.2",
          moduleId: "m2",
          title: "Individuazione di informazioni implicite e presupposti",
          subtitle: "Premesse sottintese (entimemi), presupposizioni linguistiche e logiche, distinzione tra deduzione necessaria e inferenza solo plausibile, argomenti che rafforzano o indeboliscono una tesi.",
          subtopics: [
            "Premesse implicite (entimemi)",
            "Conseguenza necessaria vs ipotesi plausibile",
            "Presupposti e non-extrapolazione",
            "Rafforzare o indebolire una tesi",
            "Principio di carità logica vs rigore TOLC-I"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02", "m1-03", "m2-01"],
          unlocks: ["m4-01", "m4-03"],
          status: "completed"
        },
        {
          id: "m2-03",
          code: "2.3",
          moduleId: "m2",
          title: "Individuazione di relazioni tra elementi",
          subtitle: "Relazioni d'ordine totale e parziale, proprietà riflessiva/simmetrica/transitiva, alberi genealogici e parentele, grafi orientati, diagrammi insiemistici e individuazione dell'elemento intruso.",
          subtopics: [
            "Relazioni d'ordine e catene di confronto",
            "Proprietà riflessiva, simmetrica, transitiva",
            "Parentele e alberi genealogici",
            "Grafi orientati e relazioni insiemistiche",
            "Individuazione dell'intruso"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-02", "m2-01"],
          unlocks: ["m3-01", "m4-01", "m4-02"],
          status: "completed"
        }
      ]
    },
    {
      id: "m3",
      number: 3,
      title: "Schemi, ragionamento numerico e analisi di dati",
      description:
        "Individuazione di leggi ricorsive e simmetrie in sequenze numeriche, alfabetiche e visive, modellizzazione aritmetico-algebrica rapida e lettura critica di tabelle a doppia entrata e grafici.",
      lessons: [
        {
          id: "m3-01",
          code: "3.1",
          moduleId: "m3",
          title: "Riconoscimento di schemi e sequenze",
          subtitle: "Progressioni aritmetiche e geometriche, metodo delle differenze prime e seconde, ricorrenze, serie alternate/intrecciate, sequenze alfabetiche/alfanumeriche e matrici grafiche di rotazione e simmetria.",
          subtopics: [
            "Differenze prime e seconde",
            "Progressioni e ricorrenze",
            "Serie alternate e a coppie",
            "Sequenze alfabetiche e alfanumeriche",
            "Schemi visivi, rotazioni e simmetrie"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-03"],
          unlocks: ["m3-02"],
          status: "completed"
        },
        {
          id: "m3-02",
          code: "3.2",
          moduleId: "m3",
          title: "Ragionamento numerico e modellizzazione logica",
          subtitle: "Traduzione di enunciati in equazioni rapide, proporzionalità diretta e inversa, variazioni percentuali successive, problemi di lavoro congiunto e velocità media, parità, resti e principio dei cassetti (Dirichlet).",
          subtopics: [
            "Proporzionalità diretta e inversa",
            "Percentuali e variazioni composte",
            "Lavoro congiunto, portate e velocità media",
            "Parità, divisibilità e principio dei cassetti",
            "Modellizzazione algebrica rapida"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m3-01"],
          unlocks: ["m3-03", "m4-01", "m4-03"],
          status: "completed"
        },
        {
          id: "m3-03",
          code: "3.3",
          moduleId: "m3",
          title: "Interpretazione di tabelle e dati",
          subtitle: "Lettura incrociata di tabelle a doppia entrata, ricostruzione di totali marginali e celle mancanti, valori assoluti vs quote percentuali, variazione percentuale vs punti percentuali e verifica di affermazioni su grafici comparativi.",
          subtopics: [
            "Tabelle a doppia entrata e totali marginali",
            "Ricostruzione di dati mancanti",
            "Valori assoluti vs quote percentuali",
            "Variazione % vs punti percentuali",
            "Verifica di affermazioni su tabelle e grafici"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m3-02"],
          unlocks: ["m4-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m4",
      number: 4,
      title: "Vincoli, esclusione e strategie integrate TOLC-I",
      description:
        "Tecniche avanzate di risoluzione sistematica: propagazione di vincoli in ordinamenti e schedulazioni, griglie logiche ed esclusione per assurdo, enigmi di verità/menzogna e tattiche operative per la prova ufficiale.",
      lessons: [
        {
          id: "m4-01",
          code: "4.1",
          moduleId: "m4",
          title: "Problemi con condizioni e vincoli",
          subtitle: "Ordinamenti lineari e circolari con vincoli di posizione, adiacenza e separazione, propagazione dei vincoli, schedulazione di turni/orari, assegnazione di risorse e analisi per casi disgiunti.",
          subtopics: [
            "Vincoli rigidi vs vincoli deboli",
            "Ordinamenti lineari e circolari",
            "Propagazione dei vincoli",
            "Ramificazione per casi e backtracking",
            "Schedulazione e compatibilità"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02", "m2-02", "m2-03", "m3-02"],
          unlocks: ["m4-02", "m4-03"],
          status: "completed"
        },
        {
          id: "m4-02",
          code: "4.2",
          moduleId: "m4",
          title: "Risoluzione di problemi per esclusione",
          subtitle: "Griglie logiche di abbinamento (✓ e ×), chiusura transitiva tra categorie, ragionamento per assurdo (reductio ad absurdum), eliminazione progressiva dei distrattori nei quesiti A–E e criterio di unicità.",
          subtopics: [
            "Griglie logiche di abbinamento",
            "Chiusura transitiva tra categorie",
            "Ragionamento per assurdo",
            "Eliminazione strategica delle opzioni A–E",
            "Riduzione dello spazio delle ipotesi"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02", "m1-03", "m2-03", "m4-01"],
          unlocks: ["m4-03"],
          status: "completed"
        },
        {
          id: "m4-03",
          code: "4.3",
          moduleId: "m4",
          title: "Enigmi di verità e menzogna, logica mista e strategie TOLC-I",
          subtitle: "Problemi di cavalieri (sinceri) e furfanti (bugiardi), enunciati a conteggio fisso di verità, quesiti ibridi logico-numerici, albero decisionale dei metodi e gestione del tempo/punteggio nella sezione Logica del TOLC-I.",
          subtopics: [
            "Cavalieri e furfanti (ipotesi e verifica)",
            "Conteggio di enunciati veri e falsi",
            "Quesiti ibridi vincoli + calcolo",
            "Albero decisionale dei metodi logici",
            "Gestione del tempo e punteggio TOLC-I"
          ],
          estimatedMinutes: 50,
          isIntegration: true,
          prerequisites: ["m1-01", "m1-03", "m2-02", "m3-02", "m3-03", "m4-01", "m4-02"],
          unlocks: [],
          status: "completed"
        }
      ]
    }
  ]
};
