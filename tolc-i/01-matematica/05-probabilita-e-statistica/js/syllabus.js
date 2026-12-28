window.TOLC_SYLLABUS = {
  section: "Matematica — TOLC-I",
  macroarea: "Statistica e calcolo combinatorio",
  description:
    "Principi del conteggio, permutazioni, combinazioni, distribuzioni di frequenza, lettura e interpretazione di diagrammi e istogrammi, media aritmetica, indici di posizione, varianza e probabilità combinatoria. Una macroarea ad altissimo rendimento nel TOLC-I, in cui rigore logico, lettura critica dei grafici e gestione delle trappole sui dati fanno la differenza.",
  storageKey: "tolc_i_01_05_probabilita_e_statistica_progress_v1",
  modules: [
    {
      id: "m1",
      number: 1,
      title: "Calcolo combinatorio",
      description:
        "Strumenti fondamentali per contare configurazioni senza elencarle una per una: principi di somma e prodotto, fattoriale, disposizioni, permutazioni, combinazioni e coefficiente binomiale.",
      lessons: [
        {
          id: "m1-01",
          code: "1.1",
          moduleId: "m1",
          title: "Principi fondamentali del conteggio, fattoriale e disposizioni",
          subtitle: "Principio della somma e del prodotto, diagrammi ad albero, fattoriale n! e disposizioni semplici e con ripetizione.",
          subtopics: [
            "Principio della somma e del prodotto",
            "Diagrammi ad albero",
            "Fattoriale n! e convenzione 0! = 1",
            "Disposizioni semplici D(n,k)",
            "Disposizioni con ripetizione D'(n,k)"
          ],
          estimatedMinutes: 40,
          isIntegration: true,
          prerequisites: [],
          unlocks: ["m1-02", "m1-03", "m4-01"],
          status: "completed"
        },
        {
          id: "m1-02",
          code: "1.2",
          moduleId: "m1",
          title: "Permutazioni semplici, con ripetizione e circolari",
          subtitle: "Ordinamenti completi di n oggetti distinti, anagrammi con elementi ripetuti, disposizioni attorno a un tavolo e problemi con vincoli.",
          subtopics: [
            "Permutazioni semplici P_n = n!",
            "Permutazioni con ripetizione (anagrammi)",
            "Permutazioni circolari (n − 1)!",
            "Vincoli di adiacenza e separazione",
            "Scelta tra permutazioni e disposizioni"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m1-03", "m4-01"],
          status: "completed"
        },
        {
          id: "m1-03",
          code: "1.3",
          moduleId: "m1",
          title: "Combinazioni e coefficiente binomiale",
          subtitle: "Sottoinsiemi non ordinati, proprietà del coefficiente binomiale, triangolo di Tartaglia, combinazioni con ripetizione e matrice decisionale.",
          subtopics: [
            "Combinazioni semplici C(n,k)",
            "Proprietà di simmetria e identità di Stifel",
            "Somma della riga 2^n e binomio di Newton",
            "Combinazioni con ripetizione",
            "Matrice decisionale combinatoria"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02"],
          unlocks: ["m4-01"],
          status: "completed"
        }
      ]
    },
    {
      id: "m2",
      number: 2,
      title: "Distribuzioni di frequenza e rappresentazioni grafiche",
      description:
        "Organizzazione rigorosa dei dati grezzi in tabelle di frequenza, raggruppamento in classi e lettura critica di ortogrammi, areogrammi, poligoni, ogive e istogrammi.",
      lessons: [
        {
          id: "m2-01",
          code: "2.1",
          moduleId: "m2",
          title: "Frequenze assolute, relative, percentuali e cumulate",
          subtitle: "Popolazione e caratteri statistici, tabelle di frequenza, relazioni tra n_i, f_i, p_i, cumulate N_i e F_i e suddivisione in classi.",
          subtopics: [
            "Popolazione, campione e caratteri",
            "Frequenze assolute n_i",
            "Frequenze relative f_i e percentuali p_i",
            "Frequenze cumulate N_i e F_i",
            "Classi di modalità e valore centrale"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: [],
          unlocks: ["m2-02", "m2-03", "m3-01", "m3-02", "m3-03", "m4-01"],
          status: "completed"
        },
        {
          id: "m2-02",
          code: "2.2",
          moduleId: "m2",
          title: "Lettura e interpretazione di diagrammi di frequenza",
          subtitle: "Ortogrammi, diagrammi a torta e angoli al centro, poligoni di frequenza, ogive cumulate, lettura inversa e trappole di scala.",
          subtopics: [
            "Diagrammi a barre e bastoncini (ortogrammi)",
            "Diagrammi a torta e angoli al centro",
            "Poligoni di frequenza e diagrammi cartesiani",
            "Ogive (curve cumulate)",
            "Lettura inversa e trappole di scala"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-01"],
          unlocks: ["m2-03", "m3-01", "m3-02"],
          status: "completed"
        },
        {
          id: "m2-03",
          code: "2.3",
          moduleId: "m2",
          title: "Lettura e interpretazione di istogrammi",
          subtitle: "Principio area = frequenza, densità di frequenza, classi di ampiezza uguale o disuguale, lettura della forma distributiva e classe modale.",
          subtopics: [
            "Differenza tra istogramma e diagramma a barre",
            "Principio area = frequenza",
            "Densità di frequenza d_i = n_i / a_i",
            "Classi di ampiezza uguale vs disuguale",
            "Forma della distribuzione e classe modale"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-01", "m2-02"],
          unlocks: ["m3-01", "m3-02", "m3-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m3",
      number: 3,
      title: "Indici di posizione e di dispersione",
      description:
        "Sintesi quantitativa di una distribuzione: media aritmetica (semplice, ponderata, per classi), moda, mediana, quartili, box-plot, varianza, deviazione standard e coefficiente di variazione.",
      lessons: [
        {
          id: "m3-01",
          code: "3.1",
          moduleId: "m3",
          title: "Media aritmetica semplice, ponderata e per classi",
          subtitle: "Calcolo della media in tutte le forme, proprietà di baricentro, linearità e associatività, effetto degli outlier e problemi inversi.",
          subtopics: [
            "Media aritmetica semplice",
            "Media ponderata e da frequenze",
            "Stima della media da dati in classi",
            "Proprietà di baricentro, linearità e associatività",
            "Sensibilità agli outlier e problemi inversi"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-01", "m2-02", "m2-03"],
          unlocks: ["m3-02", "m3-03", "m4-01"],
          status: "completed"
        },
        {
          id: "m3-02",
          code: "3.2",
          moduleId: "m3",
          title: "Moda, mediana e quartili (indici di posizione)",
          subtitle: "Determinazione di moda, mediana per N pari e dispari, quartili, scarto interquartile, box-plot e confronto tra indici di posizione.",
          subtopics: [
            "Moda e distribuzioni bimodali",
            "Mediana per N pari, dispari e da cumulate",
            "Quartili Q1, Q2, Q3 e scarto interquartile",
            "Costruzione e lettura del box-plot",
            "Confronto media-mediana-moda e asimmetria"
          ],
          estimatedMinutes: 40,
          isIntegration: true,
          prerequisites: ["m2-01", "m2-02", "m2-03", "m3-01"],
          unlocks: ["m3-03", "m4-01"],
          status: "completed"
        },
        {
          id: "m3-03",
          code: "3.3",
          moduleId: "m3",
          title: "Varianza, deviazione standard e indici di dispersione",
          subtitle: "Range, scarto semplice medio, varianza (definizione e formula operativa), deviazione standard, trasformazioni lineari e coefficiente di variazione.",
          subtopics: [
            "Campo di variazione e scarto semplice medio",
            "Varianza σ² (definizione e formula operativa)",
            "Deviazione standard σ e nota N vs N − 1",
            "Trasformazioni lineari aX + b",
            "Coefficiente di variazione (CV)"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m2-01", "m2-03", "m3-01", "m3-02"],
          unlocks: ["m4-01"],
          status: "completed"
        }
      ]
    },
    {
      id: "m4",
      number: 4,
      title: "Probabilità combinatoria e sintesi TOLC-I",
      description:
        "Raccordo finale tra calcolo combinatorio, frequenze relative e indici statistici attraverso la probabilità classica e frequentista nei problemi misti tipici del TOLC-I.",
      lessons: [
        {
          id: "m4-01",
          code: "4.1",
          moduleId: "m4",
          title: "Probabilità classica, approccio frequentista e problemi integrati TOLC-I",
          subtitle: "Definizione di Laplace con strumenti combinatori, legge dei grandi numeri, complementare, unione e intersezione, estrazioni e strategie d'esame.",
          subtopics: [
            "Probabilità classica di Laplace e conteggio",
            "Ponte tra frequenza relativa e probabilità",
            "Evento complementare, unione e intersezione",
            "Estrazioni con e senza reimmissione",
            "Strategie integrate per quesiti TOLC-I"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m1-01", "m1-02", "m1-03", "m2-01", "m3-01", "m3-02", "m3-03"],
          unlocks: [],
          status: "completed"
        }
      ]
    }
  ]
};
