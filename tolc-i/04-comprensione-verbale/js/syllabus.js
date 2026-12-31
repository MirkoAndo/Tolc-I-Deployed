window.TOLC_SYLLABUS = {
  section: "Comprensione verbale — TOLC-I",
  macroarea: "Comprensione e analisi del testo",
  description:
    "Analisi strutturale, semantica e argomentativa di brani complessi per la sezione Comprensione verbale del TOLC-I (2 brani, 10 quesiti in 20 minuti; +1 / 0 / −0,25): architettura del testo e coesione, argomento principale, informazioni esplicite e implicite, lessico in contesto, distinzione tra fatti e opinioni, tesi, rapporti causa-effetto, conclusioni, verifica di coerenza, sintesi critica e strategie anti-distrattore.",
  storageKey: "tolc_i_04_comprensione_verbale_progress_v1",
  modules: [
    {
      id: "m1",
      number: 1,
      title: "Architettura del testo, tema e informazione esplicita",
      description:
        "Riconoscimento della struttura in paragrafi, dei legami di coesione (anafore e connettivi), del tema globale e delle informazioni dichiarate esplicitamente nel testo senza alterazioni semantiche.",
      lessons: [
        {
          id: "m1-01",
          code: "1.1",
          moduleId: "m1",
          title: "Architettura del testo, tipologie testuali e coesione (anafore e connettivi)",
          subtitle:
            "Tipologie testuali ricorrenti nel TOLC-I, struttura in paragrafi e progressione tematica, anafora, catafora, ellissi, incapsulatori anaforici e segnali discorsivi di svolta.",
          subtopics: [
            "Tipologie testuali nel TOLC-I",
            "Struttura in paragrafi e progressione tematica",
            "Anafora, catafora ed ellissi",
            "Incapsulatori anaforici",
            "Connettivi testuali e segnali di svolta"
          ],
          estimatedMinutes: 40,
          isIntegration: true,
          prerequisites: [],
          unlocks: ["m1-02", "m1-03", "m2-01", "m2-02", "m3-02"],
          status: "completed"
        },
        {
          id: "m1-02",
          code: "1.2",
          moduleId: "m1",
          title: "Individuazione dell'argomento principale",
          subtitle:
            "Distinzione tra tema globale e dettagli locali, riconoscimento della frase-tema (topic sentence), scala di generalità (troppo ampio vs troppo stretto), sintesi per macro-blocchi e quesiti su titolo e scopo.",
          subtopics: [
            "Tema globale vs dettagli locali",
            "Frase-tema (topic sentence) e struttura del paragrafo",
            "Scala di generalità: troppo ampio vs troppo stretto",
            "Sintesi per macro-blocchi",
            "Quesiti sul titolo e sullo scopo del brano"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m1-03", "m2-02", "m3-01", "m4-02"],
          status: "completed"
        },
        {
          id: "m1-03",
          code: "1.3",
          moduleId: "m1",
          title: "Individuazione delle informazioni esplicite",
          subtitle:
            "Scansione mirata (scanning) e ancoraggio testuale, parafrasi fedele vs slittamento semantico, quantificatori e limitazioni, negazioni esplicite, litoti, eccezioni e principio di chiusura del testo.",
          subtopics: [
            "Scansione mirata (scanning) e ancoraggio al testo",
            "Parafrasi fedele vs alterazione semantica",
            "Quantificatori, modificatori e limitazioni",
            "Negazioni esplicite, litoti ed eccezioni",
            "Principio di chiusura del testo"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02"],
          unlocks: ["m2-01", "m2-02", "m2-03", "m4-01"],
          status: "completed"
        }
      ]
    },
    {
      id: "m2",
      number: 2,
      title: "Lessico in contesto, fatti vs opinioni e livello implicito",
      description:
        "Decodifica del significato contestuale dei termini, separazione rigorosa tra dati verificabili e valutazioni soggettive, e deduzione controllata delle informazioni implicite senza estrapolazioni esterne.",
      lessons: [
        {
          id: "m2-01",
          code: "2.1",
          moduleId: "m2",
          title: "Comprensione del significato di un termine nel contesto",
          subtitle:
            "Polisemia e senso contestuale, indizi testuali di definizione, contrasto ed esemplificazione, test di sostituzione e coerenza morfosintattica, denotazione vs connotazione, metafore e tecnicismi.",
          subtopics: [
            "Polisemia e senso contestuale",
            "Indizi contestuali (definizione, contrasto, esempi)",
            "Test di sostituzione e coerenza morfosintattica",
            "Denotazione, connotazione e registro",
            "Metafore, usi figurati e termini tecnici"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-03"],
          unlocks: ["m2-02", "m2-03", "m4-01", "m4-02"],
          status: "completed"
        },
        {
          id: "m2-02",
          code: "2.2",
          moduleId: "m2",
          title: "Distinzione tra fatti e opinioni",
          subtitle:
            "Criterio di verificabilità empirica, indicatori modali, epistemici e valutativi, fatti presentati come ipotesi o previsioni, attribuzione delle voci nel testo, neutralità, ironia e tono dell'autore.",
          subtopics: [
            "Fatto verificabile vs opinione valutativa",
            "Indicatori modali, epistemici e valutativi",
            "Fatti presentati come ipotesi o previsioni",
            "Attribuzione della voce: autore vs fonti citate",
            "Neutralità, ironia e tono dell'autore"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02", "m1-03", "m2-01"],
          unlocks: ["m2-03", "m3-01", "m3-03", "m4-01"],
          status: "completed"
        },
        {
          id: "m2-03",
          code: "2.3",
          moduleId: "m2",
          title: "Individuazione delle informazioni implicite",
          subtitle:
            "Presupposizione, implicatura e inferenza logica, distinzione tra deduzione necessariamente valida e congettura plausibile, raccordo di indizi tra paragrafi e trappola delle conoscenze esterne.",
          subtopics: [
            "Presupposizione, implicatura e inferenza",
            "Inferenza necessariamente valida vs congettura",
            "Collegamento di indizi in paragrafi diversi",
            "Principio del passo minimo inferenziale",
            "Trappola delle conoscenze esterne"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-03", "m2-01", "m2-02"],
          unlocks: ["m3-01", "m3-02", "m3-03", "m4-01", "m4-02"],
          status: "completed"
        }
      ]
    },
    {
      id: "m3",
      number: 3,
      title: "Struttura argomentativa: tesi, nessi causali e conclusioni",
      description:
        "Mappatura dell'ossatura logica dei brani argomentativi ed espositivi: riconoscimento della tesi dell'autore, ricostruzione dei legami di causa-effetto e individuazione delle conclusioni valide.",
      lessons: [
        {
          id: "m3-01",
          code: "3.1",
          moduleId: "m3",
          title: "Riconoscimento della tesi dell'autore",
          subtitle:
            "Modello argomentativo (tesi, argomenti, antitesi, confutazione), tesi esplicita e implicita, strategia concessiva («è vero che… tuttavia…»), distinzione dalla tesi citata o confutata e forza modale.",
          subtopics: [
            "Modello argomentativo: tesi, argomenti, antitesi, confutazione",
            "Tesi esplicita, implicita e posizione nel brano",
            "Strategia concessiva (è vero che... tuttavia...)",
            "Tesi dell'autore vs tesi confutata o citata",
            "Forza e limiti della tesi (sfumature modali)"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-02", "m2-02", "m2-03"],
          unlocks: ["m3-02", "m3-03", "m4-01", "m4-02"],
          status: "completed"
        },
        {
          id: "m3-02",
          code: "3.2",
          moduleId: "m3",
          title: "Individuazione di causa ed effetto",
          subtitle:
            "Marcatori causali, consecutivi e finali, direzione causale e rischio di inversione, catene causali e concause, correlazione temporale vs causalità reale, causa necessaria, sufficiente e condizione abilitante.",
          subtopics: [
            "Marcatori causali, consecutivi e finali",
            "Direzione causale e inversione causa-effetto",
            "Catene causali, concause e cause indirette",
            "Correlazione temporale vs nesso causale",
            "Causa necessaria, sufficiente e condizione abilitante"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m2-03", "m3-01"],
          unlocks: ["m3-03", "m4-01", "m4-02"],
          status: "completed"
        },
        {
          id: "m3-03",
          code: "3.3",
          moduleId: "m3",
          title: "Riconoscimento delle conclusioni di un testo",
          subtitle:
            "Differenze funzionali tra tesi, sintesi e conclusione, marcatori conclusivi, conclusioni esplicite vs deducibili, verifica di tenuta rispetto alle premesse e individuazione di conclusioni esagerate o parziali.",
          subtopics: [
            "Tesi, sintesi e conclusione: differenze funzionali",
            "Marcatori conclusivi e chiusura argomentativa",
            "Conclusioni esplicite vs conclusioni deducibili",
            "Coerenza tra premesse del brano e conclusione",
            "Conclusioni esagerate, parziali o contraddittorie"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-02", "m2-03", "m3-01", "m3-02"],
          unlocks: ["m4-01", "m4-02", "m4-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m4",
      number: 4,
      title: "Coerenza, sintesi critica e strategie d'esame TOLC-I",
      description:
        "Integrazione finale delle competenze di analisi testuale: verifica sistematica della coerenza di un'affermazione, sintesi e interpretazione globale, anatomia dei distrattori e gestione ottimale della prova.",
      lessons: [
        {
          id: "m4-01",
          code: "4.1",
          moduleId: "m4",
          title: "Valutazione della coerenza di un'affermazione",
          subtitle:
            "Tripartizione logica (coerente, contraddittorio, non deducibile), verifica per scomposizione in clausole, quesiti a polarità negativa, slittamenti di quantificatori/tempi/soggetti e citazione di smentita.",
          subtopics: [
            "Tripartizione: coerente, contraddittorio, non deducibile",
            "Verifica di coerenza per scomposizione in clausole",
            "Quesiti a polarità negativa (NON è vero / NON si deduce)",
            "Slittamenti di quantificatori, tempi e soggetti",
            "Prova per citazione di smentita (contro-evidenza testuale)"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-03", "m2-01", "m2-02", "m2-03", "m3-01", "m3-02", "m3-03"],
          unlocks: ["m4-02", "m4-03"],
          status: "completed"
        },
        {
          id: "m4-02",
          code: "4.2",
          moduleId: "m4",
          title: "Sintesi e interpretazione di un brano",
          subtitle:
            "Macro-regole della sintesi testuale (cancellazione, generalizzazione, costruzione), criteri di fedeltà, completezza ed equilibrio, scopo/destinatario/registro e confronto tra cinque sintesi concorrenti.",
          subtopics: [
            "Macro-regole della sintesi testuale",
            "Criteri di una buona sintesi: fedeltà, completezza, equilibrio",
            "Interpretazione globale: scopo, destinatario e registro",
            "Collegamento tra struttura retorica e significato profondo",
            "Confronto tra cinque sintesi concorrenti (formato TOLC-I)"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-02", "m2-01", "m2-03", "m3-01", "m3-02", "m3-03", "m4-01"],
          unlocks: ["m4-03"],
          status: "completed"
        },
        {
          id: "m4-03",
          code: "4.3",
          moduleId: "m4",
          title: "Anatomia dei distrattori, lettura strategica e protocollo d'esame TOLC-I",
          subtitle:
            "Tassonomia dei 6 distrattori tipici del TOLC-I, protocollo di lettura attiva e mappatura dei paragrafi, ordine ottimale dei quesiti, gestione dei 20 minuti e criterio del valore atteso con penalità (−0,25).",
          subtopics: [
            "Tassonomia dei 6 distrattori tipici TOLC-I",
            "Protocollo di lettura attiva e mappatura dei paragrafi",
            "Ordine ottimale di risposta ai 5 quesiti per brano",
            "Gestione dei 20 minuti (budget temporale per brano)",
            "Valore atteso e gestione della penalità (−0,25)"
          ],
          estimatedMinutes: 50,
          isIntegration: true,
          prerequisites: ["m3-03", "m4-01", "m4-02"],
          unlocks: [],
          status: "completed"
        }
      ]
    }
  ]
};
