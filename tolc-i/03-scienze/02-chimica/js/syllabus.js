window.TOLC_SYLLABUS = {
  section: "Scienze — TOLC-I",
  macroarea: "Chimica",
  description:
    "Struttura dell'atomo, tavola periodica, legami chimici, composti ionici e molecolari, proprietà fisiche dell'acqua e dell'atmosfera, simbologia chimica, bilanciamento delle reazioni, mole e stechiometria, soluzioni, acidi e basi, scala del pH, ossidoriduzioni, combustioni e chimica organica elementare. Percorso completo e progressivo pensato per la sezione Scienze del TOLC-I.",
  storageKey: "tolc_i_03_02_chimica_progress_v1",
  modules: [
    {
      id: "m1",
      number: 1,
      title: "Materia, struttura atomica e tavola periodica",
      description:
        "Fondamenti sulla classificazione della materia, particelle subatomiche, configurazione elettronica e organizzazione periodica degli elementi.",
      lessons: [
        {
          id: "m1-01",
          code: "1.1",
          moduleId: "m1",
          title: "Stati di aggregazione, sostanze pure, miscele e trasformazioni della materia",
          subtitle:
            "Stati della materia e passaggi di stato, elementi e composti, miscele omogenee ed eterogenee, metodi fisici di separazione e trasformazioni fisiche vs chimiche.",
          subtopics: [
            "Stati della materia e passaggi di stato",
            "Elementi e composti",
            "Miscele omogenee ed eterogenee",
            "Metodi fisici di separazione",
            "Trasformazioni fisiche vs reazioni chimiche"
          ],
          estimatedMinutes: 40,
          isIntegration: true,
          prerequisites: [],
          unlocks: ["m1-02", "m2-03", "m2-04", "m3-01", "m4-01"],
          status: "completed"
        },
        {
          id: "m1-02",
          code: "1.2",
          moduleId: "m1",
          title: "Struttura dell'atomo: protoni, neutroni, elettroni, numero atomico e numero di massa",
          subtitle:
            "Modelli atomici fondamentali, particelle subatomiche, numero atomico Z e numero di massa A, isotopi, massa atomica relativa in u.m.a. e formazione di ioni.",
          subtopics: [
            "Modelli atomici fondamentali",
            "Protoni, neutroni ed elettroni (carica e massa)",
            "Numero atomico Z e numero di massa A",
            "Isotopi e massa atomica relativa in u.m.a.",
            "Ioni: cationi e anioni"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m1-03", "m1-04", "m3-01", "m3-03"],
          status: "completed"
        },
        {
          id: "m1-03",
          code: "1.3",
          moduleId: "m1",
          title: "Configurazione elettronica, orbitali ed elettroni di valenza",
          subtitle:
            "Livelli energetici e sottolivelli s, p, d, f, principi di Aufbau, Pauli e regola di Hund, notazione compatta, simboli di Lewis e regola dell'ottetto.",
          subtopics: [
            "Livelli energetici e sottolivelli s, p, d, f",
            "Principio di Aufbau, Pauli e regola di Hund",
            "Configurazione elettronica compatta",
            "Elettroni di valenza e simboli di Lewis",
            "Regola dell'ottetto e stabilità dei gas nobili"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m1-02"],
          unlocks: ["m1-04", "m2-01", "m2-02", "m5-01"],
          status: "completed"
        },
        {
          id: "m1-04",
          code: "1.4",
          moduleId: "m1",
          title: "Tavola periodica degli elementi e proprietà periodiche",
          subtitle:
            "Periodi e gruppi (1–18), metalli, non metalli e semimetalli, famiglie chimiche principali, raggio atomico, energia di ionizzazione, affinità elettronica ed elettronegatività.",
          subtopics: [
            "Struttura in periodi e gruppi (1–18)",
            "Metalli, non metalli e semimetalli",
            "Famiglie chimiche principali (alcalini, alogeni, gas nobili)",
            "Raggio atomico ed energia di ionizzazione",
            "Elettronegatività e affinità elettronica"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-03"],
          unlocks: ["m2-01", "m2-02", "m3-01", "m4-04"],
          status: "completed"
        }
      ]
    },
    {
      id: "m2",
      number: 2,
      title: "Legami chimici, composti, acqua e atmosfera",
      description:
        "Dai legami ionici e covalenti alla geometria molecolare, alle forze intermolecolari e alle proprietà chimico-fisiche dell'acqua e dell'atmosfera terrestre.",
      lessons: [
        {
          id: "m2-01",
          code: "2.1",
          moduleId: "m2",
          title: "Legami e composti ionici",
          subtitle:
            "Trasferimento elettronico e differenza di elettronegatività, formazione di cationi e anioni, reticolo cristallino ionico, formule elettroneutre, proprietà fisiche e cenni al legame metallico.",
          subtopics: [
            "Trasferimento elettronico e differenza di elettronegatività",
            "Formazione di cationi e anioni",
            "Reticolo cristallino ionico ed energia reticolare",
            "Scrittura delle formule ioniche (elettroneutralità)",
            "Proprietà dei composti ionici e cenni al legame metallico"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-03", "m1-04"],
          unlocks: ["m2-02", "m2-03", "m3-01", "m4-01", "m4-02"],
          status: "completed"
        },
        {
          id: "m2-02",
          code: "2.2",
          moduleId: "m2",
          title: "Struttura delle molecole e composti molecolari",
          subtitle:
            "Legame covalente puro, polare e dativo, legami multipli, strutture di Lewis, geometria molecolare VSEPR di base e distinzione tra polarità di legame e polarità molecolare.",
          subtopics: [
            "Legame covalente puro, polare e dativo",
            "Legami singoli, doppi e tripli",
            "Strutture di Lewis e regola dell'ottetto",
            "Geometria molecolare VSEPR di base",
            "Polarità di legame vs polarità molecolare"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-03", "m1-04", "m2-01"],
          unlocks: ["m2-03", "m2-04", "m3-01", "m5-01"],
          status: "completed"
        },
        {
          id: "m2-03",
          code: "2.3",
          moduleId: "m2",
          title: "Forze intermolecolari e proprietà fisiche dei composti",
          subtitle:
            "Forze di London, dipolo-dipolo e legame a idrogeno; confronto tra solidi ionici, molecolari, covalenti reticolari e metallici; punti di fusione/ebollizione, solubilità e conducibilità.",
          subtopics: [
            "Forze di dispersione di London e dipolo-dipolo",
            "Legame a idrogeno",
            "Solidi ionici, molecolari, covalenti reticolari e metallici",
            "Punti di fusione, ebollizione e stato fisico",
            "Solubilità e conducibilità elettrica"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m2-01", "m2-02"],
          unlocks: ["m2-04", "m4-01", "m5-02", "m5-03"],
          status: "completed"
        },
        {
          id: "m2-04",
          code: "2.4",
          moduleId: "m2",
          title: "Acqua e sue proprietà, e composizione dell'atmosfera",
          subtitle:
            "Struttura polare e legami a idrogeno nell'acqua, anomalie fisiche (densità a 4 °C, ghiaccio, calore specifico), acqua come solvente, composizione dell'aria secca, strati atmosferici, ozono ed effetto serra.",
          subtopics: [
            "Struttura polare e legami a idrogeno nell'acqua",
            "Anomalie fisiche (densità a 4 °C, ghiaccio, calore specifico)",
            "Acqua come solvente universale",
            "Composizione percentuale dell'aria secca (N2, O2, Ar, CO2)",
            "Strati atmosferici, ozono, effetto serra e piogge acide"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-01", "m2-02", "m2-03"],
          unlocks: ["m4-01", "m4-02", "m4-05"],
          status: "completed"
        }
      ]
    },
    {
      id: "m3",
      number: 3,
      title: "Simbologia chimica, reazioni e stechiometria",
      description:
        "Linguaggio simbolico della chimica inorganica, bilanciamento delle equazioni chimiche, concetto di mole, numero di Avogadro, massa molare e calcoli stechiometrici.",
      lessons: [
        {
          id: "m3-01",
          code: "3.1",
          moduleId: "m3",
          title: "Simboli degli elementi chimici e lettura delle formule chimiche",
          subtitle:
            "Simboli IUPAC e origini latine, pedici, parentesi e coefficienti stechiometrici, formula minima, molecolare e di struttura, numeri di ossidazione e classi dei composti inorganici.",
          subtopics: [
            "Simboli IUPAC e origini latine (Na, K, Fe, Cu, Ag, Au, Pb, Hg)",
            "Pedici, parentesi e coefficienti stechiometrici",
            "Formula minima, molecolare e di struttura",
            "Numeri di ossidazione di base",
            "Classi dei composti inorganici (ossidi, idrossidi, acidi, sali)"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02", "m1-04", "m2-01", "m2-02"],
          unlocks: ["m3-02", "m3-03", "m4-02", "m4-04"],
          status: "completed"
        },
        {
          id: "m3-02",
          code: "3.2",
          moduleId: "m3",
          title: "Interpretazione e bilanciamento delle equazioni chimiche",
          subtitle:
            "Legge di conservazione della massa di Lavoisier, lettura di reagenti, prodotti e stati fisici, tipologie di reazioni, bilanciamento per ispezione, con frazioni e algebrico.",
          subtopics: [
            "Legge di Lavoisier (conservazione della massa)",
            "Reagenti, prodotti, stati fisici e coefficienti",
            "Tipologie principali di reazioni chimiche",
            "Bilanciamento per ispezione ordinata e con frazioni",
            "Metodo algebrico e conservazione della carica"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m3-01"],
          unlocks: ["m3-04", "m4-02", "m4-04", "m4-05"],
          status: "completed"
        },
        {
          id: "m3-03",
          code: "3.3",
          moduleId: "m3",
          title: "Concetto di mole, numero di Avogadro e massa molare",
          subtitle:
            "Definizione di mole e costante di Avogadro, massa atomica, molecolare e molare, conversioni massa–moli–particelle, composizione percentuale, formula minima e volume molare STP.",
          subtopics: [
            "Definizione di mole e numero di Avogadro (6,022 × 10²³ mol⁻¹)",
            "Massa atomica, molecolare e massa molare (g/mol)",
            "Conversioni massa–moli–particelle",
            "Composizione percentuale, formula minima e molecolare",
            "Volume molare dei gas in condizioni STP (22,4 L/mol)"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-02", "m3-01"],
          unlocks: ["m3-04", "m4-01", "m4-03", "m4-05"],
          status: "completed"
        },
        {
          id: "m3-04",
          code: "3.4",
          moduleId: "m3",
          title: "Calcoli stechiometrici, reagente limitante e resa di reazione",
          subtitle:
            "Rapporti molari dall'equazione bilanciata, schema massa–moli–moli–massa, stechiometria volumetrica dei gas, reagente limitante e in eccesso, resa teorica, effettiva e percentuale.",
          subtopics: [
            "Rapporti molari dall'equazione bilanciata",
            "Schema massa–moli–moli–massa",
            "Stechiometria volumetrica dei gas (legge di Avogadro)",
            "Reagente limitante e reagente in eccesso",
            "Resa teorica, effettiva e percentuale"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m3-02", "m3-03"],
          unlocks: ["m4-01", "m4-02", "m4-04", "m4-05"],
          status: "completed"
        }
      ]
    },
    {
      id: "m4",
      number: 4,
      title: "Soluzioni, sistemi acido-base e ossidoriduzione",
      description:
        "Concentrazione e diluizione delle soluzioni acquose, teorie acido-base, scala logaritmica del pH, reazioni redox e combustioni.",
      lessons: [
        {
          id: "m4-01",
          code: "4.1",
          moduleId: "m4",
          title: "Concetto di soluzione, concentrazione e diluizioni",
          subtitle:
            "Soluto, solvente e solubilità, influenza di temperatura e pressione, molarità, percentuali, molalità e frazione molare, diluizioni (C₁V₁ = C₂V₂), mescolamenti ed elettroliti.",
          subtopics: [
            "Soluto, solvente e solubilità (sature/insature)",
            "Effetto di temperatura e pressione",
            "Molarità, percentuali (% m/m, % m/V, % V/V), molalità e frazione molare",
            "Diluizione (C₁V₁ = C₂V₂) e mescolamento",
            "Elettroliti forti, deboli e non elettroliti"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m2-01", "m2-03", "m2-04", "m3-03", "m3-04"],
          unlocks: ["m4-02", "m4-03"],
          status: "completed"
        },
        {
          id: "m4-02",
          code: "4.2",
          moduleId: "m4",
          title: "Sistemi acido-base: teorie, forza e neutralizzazione",
          subtitle:
            "Teorie di Arrhenius e Brønsted–Lowry, coppie coniugate, specie anfotere, cenni a Lewis, acidi e basi forti vs deboli, neutralizzazione, idrolisi salina e soluzioni tampone.",
          subtopics: [
            "Teoria di Arrhenius",
            "Teoria di Brønsted–Lowry e coppie coniugate",
            "Specie anfotere e cenni a Lewis",
            "Acidi e basi forti vs deboli",
            "Reazioni di neutralizzazione, idrolisi e cenni ai tamponi"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-01", "m2-04", "m3-01", "m3-02", "m3-04", "m4-01"],
          unlocks: ["m4-03"],
          status: "completed"
        },
        {
          id: "m4-03",
          code: "4.3",
          moduleId: "m4",
          title: "Definizione e scala del pH, pOH e calcoli in soluzione",
          subtitle:
            "Autoionizzazione dell'acqua e Kw = 10⁻¹⁴, pH e pOH, scala logaritmica 0–14, calcolo del pH di acidi/basi forti e diluizioni, indicatori e neutralizzazione stechiometrica.",
          subtopics: [
            "Autoionizzazione dell'acqua e Kw = 10⁻¹⁴",
            "Definizione logaritmica di pH e pOH (pH + pOH = 14)",
            "Scala del pH (0–14) e variazioni in fattori di 10",
            "Calcolo del pH di acidi e basi forti e diluizioni",
            "Indicatori e neutralizzazione stechiometrica"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m3-03", "m4-01", "m4-02"],
          unlocks: ["m5-03"],
          status: "completed"
        },
        {
          id: "m4-04",
          code: "4.4",
          moduleId: "m4",
          title: "Reazioni di ossidazione e di riduzione (redox)",
          subtitle:
            "Calcolo del numero di ossidazione, ossidazione e riduzione, agente ossidante e riducente, riconoscimento di reazioni redox e dismutazioni, bilanciamento con semireazioni.",
          subtopics: [
            "Calcolo del numero di ossidazione in composti e ioni",
            "Ossidazione (perdita e⁻) e riduzione (acquisto e⁻)",
            "Agente ossidante e agente riducente",
            "Riconoscere reazioni redox vs non-redox e dismutazioni",
            "Bilanciamento redox con semireazioni e bilancio elettronico"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-04", "m3-01", "m3-02", "m3-04"],
          unlocks: ["m4-05", "m5-02"],
          status: "completed"
        },
        {
          id: "m4-05",
          code: "4.5",
          moduleId: "m4",
          title: "Reazioni di combustione: stechiometria, energetica e ambiente",
          subtitle:
            "Combustibile, comburente e natura redox, combustione completa vs incompleta, bilanciamento generale di idrocarburi e composti ossigenati, aria (21% O₂), entalpia e impatto ambientale.",
          subtopics: [
            "Combustibile, comburente e natura redox della combustione",
            "Combustione completa (CO₂ + H₂O) vs incompleta (CO, C)",
            "Bilanciamento generale di idrocarburi e composti ossigenati",
            "Calcoli stechiometrici con O₂ e aria (21%)",
            "Reazioni esotermiche/endotermiche (ΔH) e impatto ambientale"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-04", "m3-02", "m3-03", "m3-04", "m4-04"],
          unlocks: ["m5-02"],
          status: "completed"
        }
      ]
    },
    {
      id: "m5",
      number: 5,
      title: "Chimica organica elementare",
      description:
        "Proprietà uniche dell'atomo di carbonio, idrocarburi saturi, insaturi e aromatici, e principali classi di composti organici funzionalizzati.",
      lessons: [
        {
          id: "m5-01",
          code: "5.1",
          moduleId: "m5",
          title: "Struttura dei composti del carbonio, ibridazione e isomeria",
          subtitle:
            "Tetravalenza e concatenazione del carbonio, ibridazione sp³, sp², sp e geometrie, legami σ e π, rappresentazione delle formule organiche e isomeria di struttura e cis/trans.",
          subtopics: [
            "Tetravalenza e concatenazione del carbonio",
            "Ibridazione sp³, sp², sp e geometrie",
            "Legami σ e π",
            "Formule grezze, di struttura, condensate e scheletriche",
            "Isomeria di struttura (catena, posizione, funzione) e cis/trans"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-03", "m2-02"],
          unlocks: ["m5-02", "m5-03"],
          status: "completed"
        },
        {
          id: "m5-02",
          code: "5.2",
          moduleId: "m5",
          title: "Idrocarburi più semplici: alcani, alcheni, alchini e aromatici",
          subtitle:
            "Alcani e cicloalcani, alcheni e alchini, benzene e aromaticità, nomenclatura IUPAC di base e radicali alchilici, proprietà fisiche e reazioni principali.",
          subtopics: [
            "Alcani (CnH2n+2) e cicloalcani (CnH2n)",
            "Alcheni (CnH2n) e alchini (CnH2n-2)",
            "Benzene (C₆H₆) e aromaticità",
            "Regole IUPAC di base e radicali alchilici",
            "Proprietà fisiche e reazioni (combustione, sostituzione, addizione)"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m2-03", "m4-04", "m4-05", "m5-01"],
          unlocks: ["m5-03"],
          status: "completed"
        },
        {
          id: "m5-03",
          code: "5.3",
          moduleId: "m5",
          title: "Composti organici elementari e gruppi funzionali",
          subtitle:
            "Alcoli ed eteri, aldeidi e chetoni, acidi carbossilici ed esteri, ammine e ammidi, isomeria funzionale e cenni alle biomolecole di base (glucosio e amminoacidi).",
          subtopics: [
            "Alcoli (-OH) ed eteri (-O-)",
            "Aldeidi (-CHO) e chetoni (-CO-)",
            "Acidi carbossilici (-COOH) ed esteri (-COOR)",
            "Ammine (-NH₂) e ammidi (-CONH₂)",
            "Riconoscimento gruppi funzionali, isomeria e cenni a glucosio/amminoacidi"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m2-03", "m4-03", "m5-01", "m5-02"],
          unlocks: [],
          status: "completed"
        }
      ]
    }
  ]
};
