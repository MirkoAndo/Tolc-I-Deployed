window.TOLC_CATALOG = {
  title: "Ambiente di Studio TOLC-I",
  edition: "TOLC-I · 2027",
  subtitle:
    "Indice centralizzato delle 5 sezioni ufficiali CISIA (80 quesiti in 125 minuti). Ogni macroarea è una piattaforma didattica autonoma, navigabile offline da file://, con salvataggio locale dei progressi di studio.",
  examInfo: {
    standardSummary: "50 quesiti in 110 minuti (Matematica, Logica, Scienze, Comprensione verbale)",
    standardScoring: "+1 risposta corretta · 0 non data · −0,25 risposta errata",
    englishSummary: "30 quesiti in 15 minuti (Inglese)",
    englishScoring: "+1 risposta corretta · 0 non data o errata"
  },
  sections: [
    {
      id: "s1",
      code: "01",
      title: "Matematica",
      folder: "tolc-i/01-matematica/",
      questions: 20,
      minutes: 50,
      scoring: "+1 / 0 / −0,25",
      areas: [
        {
          id: "01-01",
          code: "1.1",
          title: "Aritmetica e algebra",
          href: "tolc-i/01-matematica/01-aritmetica-e-algebra/index.html",
          folder: "tolc-i/01-matematica/01-aritmetica-e-algebra/",
          status: "available",
          storageKey: "tolc_i_01_aritmetica_e_algebra_progress_v1",
          modulesCount: 6,
          lessonsCount: 29,
          integrationsCount: 6,
          totalMinutes: 1175,
          description:
            "Fondamenti numerici, calcolo letterale, potenze, radicali, logaritmi, esponenziali, equazioni, disequazioni e sistemi. È la macroarea portante della sezione Matematica del TOLC-I: fornisce strumenti trasversali indispensabili per geometria analitica, funzioni, trigonometria e probabilità.",
          recommendedPrereqs: [],
          modules: [
            "Fondamenti di aritmetica e insiemi numerici",
            "Potenze, radicali, esponenziali e logaritmi",
            "Calcolo letterale, polinomi e frazioni algebriche",
            "Equazioni algebriche e sistemi lineari",
            "Disequazioni algebriche ed equazioni/disequazioni fratte",
            "Equazioni e disequazioni non razionali e sintesi TOLC-I"
          ]
        },
        {
          id: "01-02",
          code: "1.2",
          title: "Geometria euclidea",
          href: "tolc-i/01-matematica/02-geometria-euclidea/index.html",
          folder: "tolc-i/01-matematica/02-geometria-euclidea/",
          status: "available",
          storageKey: "tolc_i_02_geometria_euclidea_progress_v1",
          modulesCount: 5,
          lessonsCount: 18,
          integrationsCount: 4,
          totalMinutes: 755,
          description:
            "Dagli enti fondamentali nello spazio e nel piano fino ai solidi di rotazione e alla sfera: teoremi di congruenza, Pitagora, Euclide, Talete, similitudine, circonferenza, poligoni regolari, perimetri, aree, superfici e volumi.",
          recommendedPrereqs: ["Aritmetica e algebra"],
          modules: [
            "Enti fondamentali, rette, angoli e luoghi geometrici",
            "Triangoli, teoremi metrici e quadrilateri",
            "Circonferenza, poligoni e misura delle figure piane",
            "Poliedri: prismi, parallelepipedi e piramidi",
            "Solidi di rotazione, sfere e sintesi su superfici e volumi"
          ]
        },
        {
          id: "01-03",
          code: "1.3",
          title: "Geometria analitica e funzioni",
          href: "tolc-i/01-matematica/03-geometria-analitica-e-funzioni/index.html",
          folder: "tolc-i/01-matematica/03-geometria-analitica-e-funzioni/",
          status: "available",
          storageKey: "tolc_i_03_geometria_analitica_e_funzioni_progress_v1",
          modulesCount: 5,
          lessonsCount: 18,
          integrationsCount: 3,
          totalMinutes: 765,
          description:
            "Dal piano cartesiano alle coniche, fino allo studio delle funzioni elementari, delle trasformazioni grafiche e delle equazioni e disequazioni esponenziali e logaritmiche. Collega l'algebra alla rappresentazione geometrica.",
          recommendedPrereqs: ["Aritmetica e algebra", "Geometria euclidea"],
          modules: [
            "Piano cartesiano e retta",
            "Le coniche nel piano cartesiano",
            "Fondamenti sulle funzioni e trasformazioni grafiche",
            "Funzioni potenza, esponenziali e logaritmiche",
            "Equazioni, disequazioni e problemi misti"
          ]
        },
        {
          id: "01-04",
          code: "1.4",
          title: "Trigonometria",
          href: "tolc-i/01-matematica/04-trigonometria/index.html",
          folder: "tolc-i/01-matematica/04-trigonometria/",
          status: "available",
          storageKey: "tolc_i_01_05_trigonometria_progress_v1",
          modulesCount: 5,
          lessonsCount: 14,
          integrationsCount: 3,
          totalMinutes: 625,
          description:
            "Fondamenti della goniometria, circonferenza goniometrica, grafici delle funzioni trigonometriche e inverse, formule di addizione, duplicazione e bisezione, equazioni, disequazioni e risoluzione dei triangoli.",
          recommendedPrereqs: ["Geometria euclidea", "Geometria analitica e funzioni"],
          modules: [
            "Fondamenti della goniometria e circonferenza goniometrica",
            "Grafici delle funzioni goniometriche e funzioni inverse",
            "Identità e formule goniometriche",
            "Equazioni e disequazioni trigonometriche",
            "Trigonometria applicata ai triangoli"
          ]
        },
        {
          id: "01-05",
          code: "1.5",
          title: "Statistica e calcolo combinatorio",
          href: "tolc-i/01-matematica/05-probabilita-e-statistica/index.html",
          folder: "tolc-i/01-matematica/05-probabilita-e-statistica/",
          status: "available",
          storageKey: "tolc_i_01_05_probabilita_e_statistica_progress_v1",
          modulesCount: 4,
          lessonsCount: 10,
          integrationsCount: 3,
          totalMinutes: 440,
          description:
            "Principi del conteggio, permutazioni, combinazioni, distribuzioni di frequenza, lettura e interpretazione di diagrammi e istogrammi, media aritmetica, indici di posizione, varianza e probabilità combinatoria.",
          recommendedPrereqs: ["Aritmetica e algebra"],
          modules: [
            "Calcolo combinatorio",
            "Distribuzioni di frequenza e rappresentazioni grafiche",
            "Indici di posizione e di dispersione",
            "Probabilità combinatoria e sintesi TOLC-I"
          ]
        }
      ]
    },
    {
      id: "s2",
      code: "02",
      title: "Logica",
      folder: "tolc-i/02-logica/",
      questions: 10,
      minutes: 20,
      scoring: "+1 / 0 / −0,25",
      areas: [
        {
          id: "02-01",
          code: "2.1",
          title: "Ragionamento logico",
          href: "tolc-i/02-logica/index.html",
          folder: "tolc-i/02-logica/",
          status: "available",
          storageKey: "tolc_i_02_logica_ragionamento_logico_progress_v1",
          modulesCount: 4,
          lessonsCount: 12,
          integrationsCount: 2,
          totalMinutes: 550,
          description:
            "Deduzione formale, connettivi e quantificatori, sillogismi, valutazione della correttezza di un'affermazione, ragionamento verbale, informazioni implicite, relazioni, sequenze, ragionamento numerico, tabelle, vincoli ed esclusione.",
          recommendedPrereqs: [],
          modules: [
            "Fondamenti di logica formale e deduzione",
            "Logica verbale, informazioni implicite e relazioni",
            "Schemi, ragionamento numerico e analisi di dati",
            "Vincoli, esclusione e strategie integrate TOLC-I"
          ]
        }
      ]
    },
    {
      id: "s3",
      code: "03",
      title: "Scienze",
      folder: "tolc-i/03-scienze/",
      questions: 10,
      minutes: 20,
      scoring: "+1 / 0 / −0,25",
      areas: [
        {
          id: "03-01",
          code: "3.1",
          title: "Fisica",
          href: "tolc-i/03-scienze/01-fisica/index.html",
          folder: "tolc-i/03-scienze/01-fisica/",
          status: "available",
          storageKey: "tolc_i_03_01_fisica_progress_v1",
          modulesCount: 6,
          lessonsCount: 33,
          integrationsCount: 3,
          totalMinutes: 1525,
          description:
            "Percorso completo di Fisica per la sezione Scienze del TOLC-I (38 argomenti ufficiali + 3 integrazioni strategiche): misure e vettori, cinematica, dinamica, lavoro/energia/potenza, meccanica dei fluidi, termodinamica, ottica geometrica e strumenti ottici, elettrostatica, circuiti elettrici, magnetismo, induzione e onde elettromagnetiche.",
          recommendedPrereqs: ["Aritmetica e algebra", "Trigonometria"],
          modules: [
            "Fondamenti della fisica e cinematica",
            "Dinamica, lavoro, energia e meccanica dei fluidi",
            "Termodinamica e calorimetria",
            "Ottica geometrica e strumenti ottici",
            "Elettrostatica e circuiti elettrici in corrente continua",
            "Magnetismo, induzione e onde elettromagnetiche"
          ]
        },
        {
          id: "03-02",
          code: "3.2",
          title: "Chimica",
          href: "tolc-i/03-scienze/02-chimica/index.html",
          folder: "tolc-i/03-scienze/02-chimica/",
          status: "available",
          storageKey: "tolc_i_03_02_chimica_progress_v1",
          modulesCount: 5,
          lessonsCount: 20,
          integrationsCount: 2,
          totalMinutes: 935,
          description:
            "Struttura dell'atomo, tavola periodica, legami chimici, composti ionici e molecolari, proprietà fisiche dell'acqua e dell'atmosfera, simbologia chimica, bilanciamento delle reazioni, mole e stechiometria, soluzioni, acidi e basi, scala del pH, ossidoriduzioni, combustioni e chimica organica elementare.",
          recommendedPrereqs: ["Aritmetica e algebra"],
          modules: [
            "Materia, struttura atomica e tavola periodica",
            "Legami chimici, composti, acqua e atmosfera",
            "Simbologia chimica, reazioni e stechiometria",
            "Soluzioni, sistemi acido-base e ossidoriduzione",
            "Chimica organica elementare"
          ]
        }
      ]
    },
    {
      id: "s4",
      code: "04",
      title: "Comprensione verbale",
      folder: "tolc-i/04-comprensione-verbale/",
      questions: 10,
      minutes: 20,
      scoring: "+1 / 0 / −0,25",
      areas: [
        {
          id: "04-01",
          code: "4.1",
          title: "Comprensione e analisi del testo",
          href: "tolc-i/04-comprensione-verbale/index.html",
          folder: "tolc-i/04-comprensione-verbale/",
          status: "available",
          storageKey: "tolc_i_04_comprensione_verbale_progress_v1",
          modulesCount: 4,
          lessonsCount: 12,
          integrationsCount: 2,
          totalMinutes: 550,
          description:
            "Analisi strutturale, semantica e argomentativa di brani complessi per la sezione Comprensione verbale del TOLC-I (2 brani, 10 quesiti in 20 minuti; +1 / 0 / −0,25): architettura del testo e coesione, argomento principale, informazioni esplicite e implicite, lessico in contesto, distinzione tra fatti e opinioni, tesi, rapporti causa-effetto, conclusioni, verifica di coerenza, sintesi critica e strategie anti-distrattore.",
          recommendedPrereqs: [],
          modules: [
            "Architettura del testo, tema e informazione esplicita",
            "Lessico in contesto, fatti vs opinioni e livello implicito",
            "Struttura argomentativa: tesi, nessi causali e conclusioni",
            "Coerenza, sintesi critica e strategie d'esame TOLC-I"
          ]
        }
      ]
    },
    {
      id: "s5",
      code: "05",
      title: "Inglese",
      folder: "tolc-i/05-inglese/",
      questions: 30,
      minutes: 15,
      scoring: "+1 / 0 / 0",
      areas: [
        {
          id: "05-01",
          code: "5.1",
          title: "Conoscenza della lingua inglese",
          href: "tolc-i/05-inglese/index.html",
          folder: "tolc-i/05-inglese/",
          status: "available",
          storageKey: "tolc_i_05_inglese_progress_v1",
          modulesCount: 4,
          lessonsCount: 12,
          integrationsCount: 2,
          totalMinutes: 535,
          description:
            "Strutture morfosintattiche fondamentali, sistema verbale completo, preposizioni e connettori logici, lessico ad alta frequenza, comprensione di brevi testi e tecniche di completamento (gap-fill e cloze test, livelli QCER A1–B1).",
          recommendedPrereqs: [],
          modules: [
            "Struttura della frase, determinanti e pronomi",
            "Sistema verbale inglese: tempi, modali e strutture complesse",
            "Connettori, preposizioni e lessico d'uso comune",
            "Comprensione del testo e completamento nel TOLC-I"
          ]
        }
      ]
    }
  ]
};
