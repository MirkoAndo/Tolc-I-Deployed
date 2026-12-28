window.TOLC_SYLLABUS = {
  section: "Matematica — TOLC-I",
  macroarea: "Aritmetica e algebra",
  description:
    "Fondamenti numerici, calcolo letterale, potenze, radicali, logaritmi, esponenziali, equazioni, disequazioni e sistemi. È la macroarea portante della sezione Matematica del TOLC-I: fornisce strumenti trasversali indispensabili per geometria analitica, funzioni, trigonometria e probabilità.",
  storageKey: "tolc_i_01_aritmetica_e_algebra_progress_v1",
  modules: [
    {
      id: "m1",
      number: 1,
      title: "Fondamenti di aritmetica e insiemi numerici",
      description:
        "Costruzione degli insiemi numerici, proprietà delle operazioni, divisibilità, frazioni, valore assoluto e proporzioni.",
      lessons: [
        {
          id: "m1-01",
          code: "1.1",
          moduleId: "m1",
          title: "Insiemi numerici: naturali, interi, razionali e reali",
          subtitle: "Struttura gerarchica degli insiemi numerici, densità, completezza e rappresentazione sulla retta reale.",
          subtopics: [
            "Numeri naturali (N) e interi (Z)",
            "Numeri razionali (Q) e irrazionali",
            "Numeri reali (R) e retta reale",
            "Inclusioni insiemistiche",
            "Intervalli limitati e illimitati"
          ],
          estimatedMinutes: 35,
          isIntegration: false,
          prerequisites: [],
          unlocks: ["m1-02", "m1-05"],
          status: "completed"
        },
        {
          id: "m1-02",
          code: "1.2",
          moduleId: "m1",
          title: "Operazioni e proprietà dei numeri",
          subtitle: "Le quattro operazioni fondamentali, priorità, leggi algebriche, regola dei segni e ruolo dello zero e dell'uno.",
          subtopics: [
            "Proprietà commutativa, associativa e distributiva",
            "Elementi neutri e inversi",
            "Ordine delle operazioni e uso delle parentesi",
            "Regola dei segni e valore delle potenze di segno",
            "Impossibilità della divisione per zero"
          ],
          estimatedMinutes: 35,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m1-03", "m1-04", "m1-05", "m2-01", "m3-01"],
          status: "completed"
        },
        {
          id: "m1-03",
          code: "1.3",
          moduleId: "m1",
          title: "Divisibilità, numeri primi, MCD e mcm",
          subtitle: "Teorema fondamentale dell'aritmetica, criteri di divisibilità, calcolo di MCD e mcm e applicazioni tipiche al TOLC-I.",
          subtopics: [
            "Multipli, divisori e criteri di divisibilità",
            "Numeri primi e composti",
            "Scomposizione in fattori primi",
            "Massimo Comune Divisore (MCD)",
            "Minimo Comune Multiplo (mcm)"
          ],
          estimatedMinutes: 35,
          isIntegration: true,
          prerequisites: ["m1-02"],
          unlocks: ["m1-04", "m3-05"],
          status: "completed"
        },
        {
          id: "m1-04",
          code: "1.4",
          moduleId: "m1",
          title: "Frazioni e numeri decimali",
          subtitle: "Frazioni equivalenti, operazioni, confronto, numeri decimali limitati e periodici e relative frazioni generatrici.",
          subtopics: [
            "Semplificazione e frazioni equivalenti",
            "Somma, prodotto, quoziente di frazioni",
            "Confronto e ordinamento di frazioni",
            "Decimali limitati e periodici",
            "Frazioni generatrici e approssimazioni"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-03"],
          unlocks: ["m1-06", "m2-01", "m3-06"],
          status: "completed"
        },
        {
          id: "m1-05",
          code: "1.5",
          moduleId: "m1",
          title: "Valore assoluto",
          subtitle: "Definizione algebrica e geometrica di modulo, distanza sulla retta reale, proprietà fondamentali e disuguaglianza triangolare.",
          subtopics: [
            "Definizione a tratti di |x|",
            "Interpretazione come distanza sulla retta reale",
            "Proprietà algebriche del valore assoluto",
            "Disuguaglianza triangolare",
            "Equazioni e disequazioni elementari con modulo"
          ],
          estimatedMinutes: 35,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02"],
          unlocks: ["m2-02", "m6-03"],
          status: "completed"
        },
        {
          id: "m1-06",
          code: "1.6",
          moduleId: "m1",
          title: "Rapporti, proporzioni e percentuali",
          subtitle: "Proporzioni, proprietà del comporre e dello scomporre, variazioni percentuali, sconti, aumenti successivi e proporzionalità.",
          subtopics: [
            "Rapporti e proporzioni",
            "Proprietà fondamentali delle proporzioni",
            "Calcolo di percentuali e problemi inversi",
            "Aumenti e sconti percentuali successivi",
            "Proporzionalità diretta e inversa"
          ],
          estimatedMinutes: 35,
          isIntegration: true,
          prerequisites: ["m1-04"],
          unlocks: ["m4-01"],
          status: "completed"
        }
      ]
    },
    {
      id: "m2",
      number: 2,
      title: "Potenze, radicali, esponenziali e logaritmi",
      description:
        "Estensione del concetto di potenza da esponente naturale a reale, algebra dei radicali, esponenziali e logaritmi.",
      lessons: [
        {
          id: "m2-01",
          code: "2.1",
          moduleId: "m2",
          title: "Potenze e relative proprietà",
          subtitle: "Potenze con esponente naturale, zero e intero negativo, regole di calcolo, confronto di potenze e notazione scientifica.",
          subtopics: [
            "Definizione di potenza a esponente intero",
            "Le cinque proprietà fondamentali",
            "Esponente zero e negativo",
            "Notazione scientifica e ordine di grandezza",
            "Potenze con base negativa"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-04"],
          unlocks: ["m2-02", "m2-03", "m3-01", "m3-02"],
          status: "completed"
        },
        {
          id: "m2-02",
          code: "2.2",
          moduleId: "m2",
          title: "Radici e radicali",
          subtitle: "Radici aritmetiche e algebriche, condizioni di esistenza, operazioni, trasporto dentro e fuori radice, razionalizzazione e potenze a esponente razionale.",
          subtopics: [
            "Indice pari e indice dispari",
            "Condizioni di esistenza e valore assoluto",
            "Operazioni e semplificazione di radicali",
            "Razionalizzazione dei denominatori",
            "Potenze a esponente razionale"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-05", "m2-01"],
          unlocks: ["m2-03", "m4-02", "m6-01"],
          status: "completed"
        },
        {
          id: "m2-03",
          code: "2.3",
          moduleId: "m2",
          title: "Esponenziali e loro proprietà",
          subtitle: "Potenze a esponente reale, proprietà algebriche, monotonia al variare della base e comportamento della funzione esponenziale.",
          subtopics: [
            "Estensione a esponente reale",
            "Condizioni sulla base (a > 0, a ≠ 1)",
            "Proprietà algebriche e numero di Nepero e",
            "Crescenza per a > 1 e decrescenza per 0 < a < 1",
            "Confronto di espressioni esponenziali"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m2-01", "m2-02"],
          unlocks: ["m2-04", "m6-04"],
          status: "completed"
        },
        {
          id: "m2-04",
          code: "2.4",
          moduleId: "m2",
          title: "Proprietà dei logaritmi",
          subtitle: "Definizione di logaritmo come inverso dell'esponenziale, condizioni di esistenza, logaritmo del prodotto, quoziente, potenza e cambio di base.",
          subtopics: [
            "Definizione di log_a(b) e condizioni di esistenza",
            "Logaritmo decimale e naturale",
            "Proprietà del prodotto, quoziente e potenza",
            "Formula del cambio di base",
            "Identità fondamentali tra exp e log"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-03"],
          unlocks: ["m2-05", "m6-04"],
          status: "completed"
        },
        {
          id: "m2-05",
          code: "2.5",
          moduleId: "m2",
          title: "Calcolo logaritmico",
          subtitle: "Tecniche di semplificazione, espansione e contrazione di espressioni logaritmiche, stima di logaritmi non esatti e problemi TOLC-I.",
          subtopics: [
            "Valutazione esatta di logaritmi",
            "Scomposizione e riscrittura di espressioni",
            "Condensazione in un unico logaritmo",
            "Cambio di base strategico",
            "Stima e confronto numerico di logaritmi"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m2-04"],
          unlocks: ["m6-04"],
          status: "completed"
        }
      ]
    },
    {
      id: "m3",
      number: 3,
      title: "Calcolo letterale, polinomi e frazioni algebriche",
      description:
        "Linguaggio algebrico, monomi, polinomi, prodotti notevoli, tecniche complete di scomposizione e manipolazione delle frazioni algebriche.",
      lessons: [
        {
          id: "m3-01",
          code: "3.1",
          moduleId: "m3",
          title: "Espressioni algebriche e calcolo letterale",
          subtitle: "Uso delle variabili, traduzione dal linguaggio naturale al linguaggio algebrico, valutazione numerica e condizioni di significato.",
          subtopics: [
            "Variabili, costanti e parametri",
            "Traduzione verbale in formule",
            "Valutazione di espressioni per sostituzione",
            "Dominio e condizioni di significato",
            "Riduzione ed equivalenza algebrica"
          ],
          estimatedMinutes: 30,
          isIntegration: false,
          prerequisites: ["m1-02", "m2-01"],
          unlocks: ["m3-02"],
          status: "completed"
        },
        {
          id: "m3-02",
          code: "3.2",
          moduleId: "m3",
          title: "Monomi e operazioni",
          subtitle: "Forma normale, grado di un monomio, monomi simili, addizione algebrica, prodotto, potenza, divisione, MCD e mcm tra monomi.",
          subtopics: [
            "Forma normale e coefficiente",
            "Grado rispetto a una lettera e complessivo",
            "Monomi simili e somma algebrica",
            "Prodotto, potenza e divisione tra monomi",
            "MCD e mcm tra monomi"
          ],
          estimatedMinutes: 35,
          isIntegration: false,
          prerequisites: ["m2-01", "m3-01"],
          unlocks: ["m3-03"],
          status: "completed"
        },
        {
          id: "m3-03",
          code: "3.3",
          moduleId: "m3",
          title: "Polinomi e operazioni",
          subtitle: "Grado, ordinamento, somma, prodotto, divisione euclidea tra polinomi, regola di Ruffini e teoremi del resto e del fattore.",
          subtopics: [
            "Grado, polinomi omogenei e completi",
            "Addizione, sottrazione e moltiplicazione",
            "Divisione euclidea tra polinomi",
            "Regola di Ruffini",
            "Teorema del resto e degli zeri"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m3-02"],
          unlocks: ["m3-04", "m3-05", "m4-01"],
          status: "completed"
        },
        {
          id: "m3-04",
          code: "3.4",
          moduleId: "m3",
          title: "Prodotti notevoli",
          subtitle: "Identità fondamentali di calcolo rapido: differenza di quadrati, quadrato di binomio e trinomio, cubo di binomio, somma e differenza di cubi.",
          subtopics: [
            "Somma per differenza",
            "Quadrato di binomio e di trinomio",
            "Cubo di binomio",
            "Somma e differenza di cubi",
            "Interpretazione geometrica e uso inverso"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m3-03"],
          unlocks: ["m3-05", "m4-02"],
          status: "completed"
        },
        {
          id: "m3-05",
          code: "3.5",
          moduleId: "m3",
          title: "Scomposizione di polinomi in fattori",
          subtitle: "Strategia completa di fattorizzazione: raccoglimenti, prodotti notevoli, trinomio caratteristico, Ruffini e combinazione di più tecniche.",
          subtopics: [
            "Raccoglimento totale e parziale",
            "Riconoscimento di prodotti notevoli",
            "Trinomio speciale (somma e prodotto)",
            "Scomposizione con regola di Ruffini",
            "Albero decisionale di fattorizzazione"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-03", "m3-03", "m3-04"],
          unlocks: ["m3-06", "m4-02", "m4-03"],
          status: "completed"
        },
        {
          id: "m3-06",
          code: "3.6",
          moduleId: "m3",
          title: "Frazioni algebriche e condizioni di esistenza",
          subtitle: "Determinazione delle condizioni di esistenza, semplificazione tramite scomposizione, mcm di denominatori e operazioni tra frazioni algebriche.",
          subtopics: [
            "Condizioni di esistenza (CE)",
            "Semplificazione per fattori comuni",
            "Somma e differenza con mcm polinomiale",
            "Prodotto, divisione e potenze",
            "Espressioni composte e frazioni doppie"
          ],
          estimatedMinutes: 40,
          isIntegration: true,
          prerequisites: ["m1-04", "m3-05"],
          unlocks: ["m5-03", "m5-04"],
          status: "completed"
        }
      ]
    },
    {
      id: "m4",
      number: 4,
      title: "Equazioni algebriche e sistemi lineari",
      description:
        "Principi di equivalenza, risoluzione completa di equazioni di primo e secondo grado, equazioni riducibili e sistemi lineari.",
      lessons: [
        {
          id: "m4-01",
          code: "4.1",
          moduleId: "m4",
          title: "Equazioni di primo grado",
          subtitle: "Classificazione (determinata, indeterminata, impossibile), principi di equivalenza, equazioni letterali e modellizzazione di problemi verbali.",
          subtopics: [
            "Primo e secondo principio di equivalenza",
            "Forma normale ax = b e discussione",
            "Equazioni a coefficienti frazionari",
            "Equazioni letterali con parametro",
            "Problemi algebrici risolti con equazioni"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-06", "m3-03"],
          unlocks: ["m4-02", "m4-04", "m5-01", "m5-03"],
          status: "completed"
        },
        {
          id: "m4-02",
          code: "4.2",
          moduleId: "m4",
          title: "Equazioni di secondo grado",
          subtitle: "Equazioni incomplete e complete, formula risolutiva e ridotta, discriminante, relazioni di Vieta, scomposizione del trinomio e problemi parametrici.",
          subtopics: [
            "Equazioni spurie, pure e monomie",
            "Formula risolutiva e formula ridotta",
            "Studio del discriminante Δ",
            "Relazioni di Vieta (somma e prodotto)",
            "Scomposizione del trinomio di 2° grado"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-02", "m3-04", "m3-05", "m4-01"],
          unlocks: ["m4-03", "m5-01", "m5-03", "m6-01"],
          status: "completed"
        },
        {
          id: "m4-03",
          code: "4.3",
          moduleId: "m4",
          title: "Equazioni riducibili al primo e secondo grado",
          subtitle: "Legge di annullamento del prodotto, equazioni fattorizzabili, binomie, trinomie, biquadratiche, sostituzione di variabile e Ruffini.",
          subtopics: [
            "Legge di annullamento del prodotto",
            "Equazioni binomie (x^n = k)",
            "Equazioni trinomie e biquadratiche",
            "Cambio di variabile ausiliaria",
            "Equazioni risolte con scomposizione/Ruffini"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m3-05", "m4-02"],
          unlocks: ["m5-03", "m6-04"],
          status: "completed"
        },
        {
          id: "m4-04",
          code: "4.4",
          moduleId: "m4",
          title: "Sistemi di equazioni di primo grado",
          subtitle: "Metodi di sostituzione, confronto, riduzione e Cramer; criterio dei rapporti e interpretazione geometrica come intersezione di rette.",
          subtopics: [
            "Sostituzione, confronto e riduzione",
            "Metodo di Cramer (determinanti 2×2)",
            "Sistemi determinati, indeterminati, impossibili",
            "Interpretazione geometrica nel piano cartesiano",
            "Problemi con due incognite"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m4-01"],
          unlocks: ["m5-02"],
          status: "completed"
        }
      ]
    },
    {
      id: "m5",
      number: 5,
      title: "Disequazioni algebriche ed equazioni/disequazioni fratte",
      description:
        "Studio del segno, disequazioni lineari e quadratiche, sistemi di disequazioni, equazioni e disequazioni razionali fratte.",
      lessons: [
        {
          id: "m5-01",
          code: "5.1",
          moduleId: "m5",
          title: "Disequazioni di primo e secondo grado",
          subtitle: "Principi di equivalenza per le disuguaglianze, studio del trinomio di secondo grado tramite parabola, discriminante e disequazioni di grado superiore.",
          subtopics: [
            "Principi di equivalenza e inversione del verso",
            "Notazione degli intervalli e retta reale",
            "Disequazioni di 2° grado (Δ > 0, Δ = 0, Δ < 0)",
            "Interpretazione grafica con la parabola",
            "Disequazioni fattorizzabili e studio del segno"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m4-01", "m4-02"],
          unlocks: ["m5-02", "m5-04", "m6-02", "m6-03"],
          status: "completed"
        },
        {
          id: "m5-02",
          code: "5.2",
          moduleId: "m5",
          title: "Sistemi di disequazioni",
          subtitle: "Risoluzione simultanea per intersezione degli insiemi soluzione, lettura grafica sulla retta reale e differenza tra sistema e studio del segno.",
          subtopics: [
            "Intersezione di intervalli reali",
            "Rappresentazione grafica a righe sovrapposte",
            "Casi di sistema impossibile e banale",
            "Doppie disuguaglianze A < B < C",
            "Distinzione tra sistema (AND) e prodotto (segni)"
          ],
          estimatedMinutes: 35,
          isIntegration: true,
          prerequisites: ["m4-04", "m5-01"],
          unlocks: ["m5-04", "m6-01", "m6-02", "m6-03", "m6-04"],
          status: "completed"
        },
        {
          id: "m5-03",
          code: "5.3",
          moduleId: "m5",
          title: "Equazioni razionali fratte",
          subtitle: "Condizioni di esistenza obbligatorie, riduzione a denominatore comune, risoluzione dell'equazione intera e verifica di accettabilità delle radici.",
          subtopics: [
            "Scomposizione dei denominatori e CE",
            "Riduzione allo stesso mcm",
            "Risoluzione dell'equazione del numeratore",
            "Verifica ed esclusione delle soluzioni estranee",
            "Equazioni fratte con parametro"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m3-06", "m4-01", "m4-02", "m4-03"],
          unlocks: ["m5-04"],
          status: "completed"
        },
        {
          id: "m5-04",
          code: "5.4",
          moduleId: "m5",
          title: "Disequazioni razionali fratte",
          subtitle: "Divieto di eliminare il denominatore, forma normale N(x)/D(x) ≶ 0, regola dei segni, gestione dei punti esclusi e grado superiore fattorizzato.",
          subtopics: [
            "Riduzione alla forma normale N(x)/D(x) ≶ 0",
            "Perché non si può moltiplicare per D(x)",
            "Studio separato di numeratore e denominatore",
            "Tabella dei segni (pallino pieno vs vuoto)",
            "Casi particolari e fattori sempre positivi"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m3-06", "m5-01", "m5-02", "m5-03"],
          unlocks: ["m6-02", "m6-03", "m6-04"],
          status: "completed"
        }
      ]
    },
    {
      id: "m6",
      number: 6,
      title: "Equazioni e disequazioni non razionali e sintesi TOLC-I",
      description:
        "Equazioni e disequazioni con radicali, con valore assoluto, esponenziali e logaritmiche: la fascia ad alta resa del TOLC-I.",
      lessons: [
        {
          id: "m6-01",
          code: "6.1",
          moduleId: "m6",
          title: "Equazioni con radicali",
          subtitle: "Distinzione tra indice dispari e indice pari, condizioni di esistenza e concordanza dei segni, verifica delle soluzioni e casi con due radicali.",
          subtopics: [
            "Equazioni irrazionali a indice dispari",
            "Equazioni √A(x) = B(x): sistema equivalente",
            "Soluzioni estranee da elevamento al quadrato",
            "Equazioni con due radicali √A + √B = C",
            "Verifica esplicita e controllo del dominio"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-02", "m4-02", "m5-02"],
          unlocks: ["m6-02"],
          status: "completed"
        },
        {
          id: "m6-02",
          code: "6.2",
          moduleId: "m6",
          title: "Disequazioni con radicali",
          subtitle: "Schemi risolutivi rigorosi per indice dispari e indice pari: casi √A(x) < B(x) e √A(x) > B(x), unione di sistemi e casi immediati.",
          subtopics: [
            "Indice dispari: conservazione della monotonia",
            "Schema per √A(x) < B(x) (un sistema)",
            "Schema per √A(x) > B(x) (unione di due sistemi)",
            "Disequazioni con ≤ e ≥ (inclusione estremi)",
            "Casi immediati con numero negativo o zero"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m5-01", "m5-02", "m5-04", "m6-01"],
          unlocks: [],
          status: "completed"
        },
        {
          id: "m6-03",
          code: "6.3",
          moduleId: "m6",
          title: "Equazioni e disequazioni con valore assoluto",
          subtitle: "Risoluzione di |f(x)| = k, |f(x)| = g(x), |f(x)| < k, |f(x)| > k, metodo dei casi sugli intervalli e interpretazione geometrica come distanza.",
          subtopics: [
            "Equazioni |f(x)| = k e |f(x)| = |g(x)|",
            "Equazioni |f(x)| = g(x)",
            "Disequazioni |f(x)| < k e |f(x)| > k",
            "Metodo generale dello studio dei segni degli argomenti",
            "Più valori assoluti e lettura geometrica"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m1-05", "m5-01", "m5-02", "m5-04"],
          unlocks: [],
          status: "completed"
        },
        {
          id: "m6-04",
          code: "6.4",
          moduleId: "m6",
          title: "Equazioni e disequazioni esponenziali e logaritmiche",
          subtitle: "Tecniche a base uguale, sostituzione ausiliaria, passaggio al logaritmo, dominio obbligatorio e inversione del verso per basi tra 0 e 1.",
          subtopics: [
            "Equazioni e disequazioni a^f(x) ≶ a^g(x)",
            "Uso del logaritmo e sostituzione t = a^x",
            "Condizioni di esistenza per i logaritmi",
            "Equazioni e disequazioni log_a f(x) ≶ log_a g(x)",
            "Strategie miste frequenti nel TOLC-I"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m2-03", "m2-04", "m2-05", "m4-03", "m5-02", "m5-04"],
          unlocks: [],
          status: "completed"
        }
      ]
    }
  ]
};
