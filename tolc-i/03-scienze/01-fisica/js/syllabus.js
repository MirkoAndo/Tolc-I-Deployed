window.TOLC_SYLLABUS = {
  section: "Scienze — TOLC-I",
  macroarea: "Fisica",
  description:
    "Percorso completo di Fisica per la sezione Scienze del TOLC-I (38 argomenti ufficiali + 3 integrazioni strategiche): misure e vettori, cinematica, dinamica, lavoro/energia/potenza, meccanica dei fluidi, termodinamica, ottica geometrica e strumenti ottici, elettrostatica, circuiti elettrici, magnetismo, induzione e onde elettromagnetiche.",
  storageKey: "tolc_i_03_01_fisica_progress_v1",
  modules: [
    {
      id: "m1",
      number: 1,
      title: "Fondamenti della fisica e cinematica",
      description:
        "Sistema Internazionale, analisi dimensionale, grandezze scalari e vettoriali, sistemi di riferimento, spostamento, velocità, accelerazione, moto rettilineo e moti nel piano (circolare uniforme e parabolico).",
      lessons: [
        {
          id: "m1-01",
          code: "1.1",
          moduleId: "m1",
          title: "Misure fisiche, unità di misura e analisi dimensionale",
          subtitle: "Grandezze fondamentali e derivate del SI, prefissi, notazione scientifica, cifre significative, errori di misura, equivalenze e controllo dimensionale.",
          subtopics: [
            "Sistema Internazionale (SI)",
            "Prefissi e notazione scientifica",
            "Equivalenze e fattori di conversione",
            "Cifre significative ed errori di misura",
            "Analisi dimensionale"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: [],
          unlocks: ["m1-02", "m1-03", "m2-01", "m2-06", "m3-01", "m5-01"],
          status: "completed"
        },
        {
          id: "m1-02",
          code: "1.2",
          moduleId: "m1",
          title: "Grandezze scalari e vettoriali e operazioni con i vettori",
          subtitle: "Modulo, direzione e verso; somma e differenza grafica e per componenti cartesiane; scomposizione trigonometrica; prodotto scalare e vettoriale.",
          subtopics: [
            "Scalari vs vettori",
            "Somma grafica (punta-coda, parallelogramma)",
            "Componenti cartesiane e scomposizione",
            "Prodotto scalare",
            "Prodotto vettoriale e regola mano destra"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m1-03", "m1-04", "m1-05", "m2-01", "m2-03", "m2-04", "m5-01", "m5-02", "m6-01"],
          status: "completed"
        },
        {
          id: "m1-03",
          code: "1.3",
          moduleId: "m1",
          title: "Spostamento, sistemi di riferimento e velocità",
          subtitle: "Punto materiale, traiettoria e vettore spostamento, sistemi di riferimento, composizione galileiana delle velocità, velocità media/istantanea, MRU e grafici s(t) e v(t).",
          subtopics: [
            "Sistemi di riferimento e punto materiale",
            "Distanza percorsa vs spostamento",
            "Velocità media e istantanea",
            "Moto rettilineo uniforme (MRU)",
            "Grafici spazio-tempo e velocità-tempo"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02"],
          unlocks: ["m1-04", "m1-05", "m2-02", "m2-03"],
          status: "completed"
        },
        {
          id: "m1-04",
          code: "1.4",
          moduleId: "m1",
          title: "Accelerazione e moto rettilineo uniformemente accelerato",
          subtitle: "Accelerazione media e istantanea, leggi orarie del MRUA, equazione senza tempo, caduta libera, lancio verticale, interpretazione di pendenze e aree nei grafici cinematica.",
          subtopics: [
            "Accelerazione media e istantanea",
            "Leggi orarie del MRUA",
            "Equazione senza tempo v² = v₀² + 2aΔs",
            "Caduta libera e lancio verticale",
            "Aree e pendenze nei grafici v(t) e a(t)"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-03"],
          unlocks: ["m1-05", "m2-02", "m2-04"],
          status: "completed"
        },
        {
          id: "m1-05",
          code: "1.5",
          moduleId: "m1",
          title: "Moto circolare uniforme e moto parabolico",
          subtitle: "Indipendenza dei moti nel piano, lancio orizzontale e obliquo (altezza massima e gittata), moto circolare uniforme: periodo, frequenza, velocità angolare e accelerazione centripeta.",
          subtopics: [
            "Moto parabolico e lancio orizzontale",
            "Altezza massima, tempo di volo e gittata",
            "Periodo, frequenza e velocità angolare",
            "Velocità tangenziale v = ωr",
            "Accelerazione centripeta"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m1-02", "m1-03", "m1-04"],
          unlocks: ["m2-02", "m6-01", "m6-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m2",
      number: 2,
      title: "Dinamica, lavoro, energia e meccanica dei fluidi",
      description:
        "Le forze della meccanica, i tre principi della dinamica di Newton, quantità di moto e urti, lavoro ed energia meccanica, potenza, idrostatica e fluidodinamica ideale.",
      lessons: [
        {
          id: "m2-01",
          code: "2.1",
          moduleId: "m2",
          title: "Forza, peso e principali forze della meccanica",
          subtitle: "Forza come vettore e misura in newton, differenza tra massa e peso, forza elastica di Hooke, reazione vincolare, tensione, attrito statico/dinamico e scomposizione su piano inclinato.",
          subtopics: [
            "Forza come vettore e unità newton",
            "Massa vs forza peso (P = mg)",
            "Forza elastica (legge di Hooke)",
            "Attrito statico e dinamico",
            "Tensione, vincolo e piano inclinato"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02"],
          unlocks: ["m2-02", "m2-04", "m2-06", "m5-01"],
          status: "completed"
        },
        {
          id: "m2-02",
          code: "2.2",
          moduleId: "m2",
          title: "Legge d'inerzia, leggi di Newton e principio di azione e reazione",
          subtitle: "Primo principio e sistemi inerziali, secondo principio F = ma, terzo principio di azione e reazione, diagrammi di corpo libero, carrucole e sistemi di corpi collegati.",
          subtopics: [
            "Primo principio (legge d'inerzia)",
            "Secondo principio (F = ma)",
            "Terzo principio (azione e reazione)",
            "Diagrammi di corpo libero",
            "Sistemi collegati e piano inclinato"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-03", "m1-04", "m1-05", "m2-01"],
          unlocks: ["m2-03", "m2-04", "m2-06"],
          status: "completed"
        },
        {
          id: "m2-03",
          code: "2.3",
          moduleId: "m2",
          title: "Massa, quantità di moto, impulso e urti",
          subtitle: "Massa inerziale e gravitazionale, quantità di moto p = mv, teorema dell'impulso, principio di conservazione della quantità di moto, urti elastici/anelastici e rinculo.",
          subtopics: [
            "Massa inerziale e gravitazionale",
            "Quantità di moto e impulso",
            "Conservazione della quantità di moto",
            "Urti elastici e anelastici",
            "Esplosioni e rinculo"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-03", "m2-02"],
          unlocks: ["m2-04", "m3-05"],
          status: "completed"
        },
        {
          id: "m2-04",
          code: "2.4",
          moduleId: "m2",
          title: "Lavoro, energia cinetica, energia potenziale e conservazione",
          subtitle: "Lavoro motore/resistente/nullo, lavoro elastico, teorema dell'energia cinetica, forze conservative, energie potenziali gravitazionale ed elastica, conservazione e attrito.",
          subtopics: [
            "Lavoro meccanico W = Fs cos(θ)",
            "Teorema dell'energia cinetica",
            "Forze conservative e non conservative",
            "Energia potenziale gravitazionale ed elastica",
            "Conservazione dell'energia meccanica"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-04", "m2-01", "m2-02", "m2-03"],
          unlocks: ["m2-05", "m2-06", "m3-03", "m3-06", "m5-03"],
          status: "completed"
        },
        {
          id: "m2-05",
          code: "2.5",
          moduleId: "m2",
          title: "Potenza meccanica e rendimento",
          subtitle: "Potenza media e istantanea, relazione P = F·v, unità di misura (watt, kilowatt, kWh, CV) e rendimento meccanico di una macchina.",
          subtopics: [
            "Potenza media P = W / Δt",
            "Potenza istantanea P = F · v",
            "Unità: W, kW, CV e kWh",
            "Rendimento η = P_u / P_a"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m2-04"],
          unlocks: ["m3-07", "m5-05"],
          status: "completed"
        },
        {
          id: "m2-06",
          code: "2.6",
          moduleId: "m2",
          title: "Meccanica dei fluidi: idrostatica e fluidodinamica",
          subtitle: "Densità e pressione, principio di Pascal, legge di Stevino, esperimento di Torricelli, spinta di Archimede e galleggiamento, equazione di continuità ed equazione di Bernoulli.",
          subtopics: [
            "Densità, pressione e torchio idraulico",
            "Legge di Stevino e pressione atmosferica",
            "Principio di Archimede e galleggiamento",
            "Portata ed equazione di continuità",
            "Equazione di Bernoulli ed effetto Venturi"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-01", "m2-01", "m2-02", "m2-04"],
          unlocks: ["m3-05", "m3-06"],
          status: "completed"
        }
      ]
    },
    {
      id: "m3",
      number: 3,
      title: "Termodinamica e calorimetria",
      description:
        "Temperatura, scale termometriche, dilatazione termica, calore specifico e passaggi di stato, meccanismi di trasmissione del calore, gas perfetti, primo e secondo principio della termodinamica.",
      lessons: [
        {
          id: "m3-01",
          code: "3.1",
          moduleId: "m3",
          title: "Temperatura, scale termometriche ed equilibrio termico",
          subtitle: "Principio zero della termodinamica, termometri, scale Celsius, Kelvin e Fahrenheit, zero assoluto e conversione di temperature e variazioni ΔT.",
          subtopics: [
            "Equilibrio termico e principio zero",
            "Scala Celsius, Kelvin e Fahrenheit",
            "Conversione tra scale e intervalli ΔT",
            "Zero assoluto"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m3-02", "m3-03", "m3-04", "m3-05"],
          status: "completed"
        },
        {
          id: "m3-02",
          code: "3.2",
          moduleId: "m3",
          title: "Dilatazione termica di solidi e liquidi",
          subtitle: "Dilatazione lineare, superficiale e volumica nei solidi, relazioni tra i coefficienti (σ ≈ 2λ, α ≈ 3λ), dilatazione dei liquidi e comportamento anomalo dell'acqua.",
          subtopics: [
            "Dilatazione lineare ΔL = λL₀ΔT",
            "Dilatazione superficiale e volumica",
            "Dilatazione dei liquidi",
            "Comportamento anomalo dell'acqua a 4 °C"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m3-01"],
          unlocks: ["m3-05"],
          status: "completed"
        },
        {
          id: "m3-03",
          code: "3.3",
          moduleId: "m3",
          title: "Calore, calore specifico e passaggi di stato",
          subtitle: "Calore come energia in transito, caloria ed equivalente meccanico, capacità termica e calore specifico, temperatura di equilibrio, calore latente e curve di riscaldamento.",
          subtopics: [
            "Calore, caloria e joule",
            "Calore specifico e capacità termica",
            "Temperatura di equilibrio di una miscela",
            "Calore latente e passaggi di stato",
            "Curve di riscaldamento"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-04", "m3-01"],
          unlocks: ["m3-04", "m3-06"],
          status: "completed"
        },
        {
          id: "m3-04",
          code: "3.4",
          moduleId: "m3",
          title: "Trasmissione del calore: conduzione, convezione e irraggiamento",
          subtitle: "Legge di Fourier della conduzione termica, isolamento e resistenza termica, convezione naturale e forzata, irraggiamento e legge di Stefan-Boltzmann.",
          subtopics: [
            "Conduzione e legge di Fourier",
            "Convezione naturale e forzata",
            "Irraggiamento e corpo nero",
            "Legge di Stefan-Boltzmann",
            "Applicazioni: thermos ed effetto serra"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m3-01", "m3-03"],
          unlocks: ["m3-06", "m6-03"],
          status: "completed"
        },
        {
          id: "m3-05",
          code: "3.5",
          moduleId: "m3",
          title: "Equazione di stato dei gas perfetti e teoria cinetica",
          subtitle: "Leggi di Boyle, Charles e Gay-Lussac, equazione pV = nRT = NkBT, condizioni STP, energia cinetica media molecolare ed energia interna di gas monoatomici e biatomici.",
          subtopics: [
            "Leggi di Boyle, Charles e Gay-Lussac",
            "Equazione di stato pV = nRT",
            "Condizioni standard (STP)",
            "Teoria cinetica dei gas",
            "Energia interna dei gas perfetti"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m2-03", "m2-06", "m3-01", "m3-02"],
          unlocks: ["m3-06", "m3-07"],
          status: "completed"
        },
        {
          id: "m3-06",
          code: "3.6",
          moduleId: "m3",
          title: "Primo principio della termodinamica e trasformazioni dei gas",
          subtitle: "Bilancio energetico ΔU = Q − W, convenzione dei segni, lavoro sul piano p-V, trasformazioni isobara, isocora, isoterma, adiabatica e cicli termodinamici.",
          subtopics: [
            "Primo principio ΔU = Q − W",
            "Lavoro termodinamico nel piano p-V",
            "Trasformazioni isobara e isocora",
            "Trasformazioni isoterma e adiabatica",
            "Cicli termodinamici"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m2-04", "m2-06", "m3-03", "m3-04", "m3-05"],
          unlocks: ["m3-07"],
          status: "completed"
        },
        {
          id: "m3-07",
          code: "3.7",
          moduleId: "m3",
          title: "Secondo principio della termodinamica, macchine termiche ed entropia",
          subtitle: "Enunciati di Kelvin-Planck e Clausius, rendimento delle macchine termiche, ciclo e teorema di Carnot, frigoriferi e pompe di calore (COP), variazione di entropia.",
          subtopics: [
            "Enunciati di Kelvin-Planck e Clausius",
            "Rendimento di una macchina termica",
            "Ciclo e teorema di Carnot",
            "Frigoriferi e COP",
            "Entropia e irreversibilità"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m2-05", "m3-05", "m3-06"],
          unlocks: [],
          status: "completed"
        }
      ]
    },
    {
      id: "m4",
      number: 4,
      title: "Ottica geometrica e strumenti ottici",
      description:
        "Principi dell'ottica geometrica, leggi della riflessione e rifrazione, indice di rifrazione e riflessione totale, prismi e dispersione, specchi sferici, lenti sottili, sistemi di lenti e strumenti ottici.",
      lessons: [
        {
          id: "m4-01",
          code: "4.1",
          moduleId: "m4",
          title: "Principi dell'ottica geometrica e riflessione della luce",
          subtitle: "Modello a raggi luminosi, propagazione rettilinea, ombre e penombre, reversibilità dei raggi, leggi della riflessione, diffusione e immagini negli specchi piani.",
          subtopics: [
            "Propagazione rettilinea e raggi luminosi",
            "Ombre, penombre ed eclissi",
            "Leggi della riflessione",
            "Riflessione speculare vs diffusa",
            "Specchi piani e immagini virtuali"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: [],
          unlocks: ["m4-02", "m4-04"],
          status: "completed"
        },
        {
          id: "m4-02",
          code: "4.2",
          moduleId: "m4",
          title: "Indice di rifrazione, rifrazione della luce e riflessione totale",
          subtitle: "Definizione di indice di rifrazione n = c/v, legge di Snell-Cartesio, profondità apparente, angolo limite, riflessione totale interna e fibre ottiche.",
          subtopics: [
            "Indice di rifrazione n = c / v",
            "Legge di Snell-Cartesio",
            "Variazione di velocità e lunghezza d'onda",
            "Angolo limite e riflessione totale",
            "Fibre ottiche e miraggi"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m4-01"],
          unlocks: ["m4-03", "m4-05", "m6-03"],
          status: "completed"
        },
        {
          id: "m4-03",
          code: "4.3",
          moduleId: "m4",
          title: "Prismi ottici e dispersione della luce",
          subtitle: "Geometria del prisma triangolare, angolo di deviazione, condizione di deviazione minima, dispersione cromatica, spettro visibile e prismi a riflessione totale.",
          subtopics: [
            "Geometria del prisma e angolo di apertura",
            "Angolo di deviazione e deviazione minima",
            "Dispersione cromatica n(λ)",
            "Spettro visibile e arcobaleno",
            "Prismi a riflessione totale"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m4-02"],
          unlocks: ["m4-05", "m6-03"],
          status: "completed"
        },
        {
          id: "m4-04",
          code: "4.4",
          moduleId: "m4",
          title: "Specchi sferici concavi e convessi",
          subtitle: "Vertice, centro di curvatura e fuoco (f = R/2), costruzione con raggi principali, legge dei punti coniugati, ingrandimento trasversale e convenzioni dei segni.",
          subtopics: [
            "Specchio concavo e specchio convesso",
            "Distanza focale f = R / 2",
            "Costruzione grafica dei raggi principali",
            "Legge dei punti coniugati",
            "Ingrandimento e immagini reali/virtuali"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m4-01"],
          unlocks: ["m4-05", "m4-06"],
          status: "completed"
        },
        {
          id: "m4-05",
          code: "4.5",
          moduleId: "m4",
          title: "Lenti sottili convesse (convergenti) e concave (divergenti)",
          subtitle: "Tipologie di lenti, equazione del costruttore, raggi principali, legge delle lenti sottili, ingrandimento lineare, convenzione dei segni e potere diottrico in diottrie.",
          subtopics: [
            "Lenti convergenti (convesse) e divergenti (concave)",
            "Equazione del costruttore di lenti",
            "Raggi principali nelle lenti sottili",
            "Equazione dei punti coniugati e ingrandimento",
            "Potere diottrico (diottrie)"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m4-02", "m4-03", "m4-04"],
          unlocks: ["m4-06"],
          status: "completed"
        },
        {
          id: "m4-06",
          code: "4.6",
          moduleId: "m4",
          title: "Sistemi di lenti, occhio umano e strumenti ottici",
          subtitle: "Lenti a contatto e separate, ingrandimento complessivo, anatomia ottica dell'occhio e correzione dei difetti visivi (miopia, ipermetropia, presbiopia), microscopio e telescopio.",
          subtopics: [
            "Sistemi di lenti a contatto e separate",
            "Ingrandimento composto",
            "Occhio umano e difetti della vista",
            "Lente d'ingrandimento",
            "Microscopio composto e telescopio"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m4-04", "m4-05"],
          unlocks: [],
          status: "completed"
        }
      ]
    },
    {
      id: "m5",
      number: 5,
      title: "Elettrostatica e circuiti elettrici in corrente continua",
      description:
        "Carica elettrica e legge di Coulomb, campo elettrico, potenziale e differenza di potenziale, condensatori, corrente elettrica, leggi di Ohm, effetto Joule e analisi di circuiti elementari.",
      lessons: [
        {
          id: "m5-01",
          code: "5.1",
          moduleId: "m5",
          title: "Elettrostatica e legge di Coulomb",
          subtitle: "Carica elettrica, quantizzazione e conservazione, conduttori e isolanti, metodi di elettrizzazione, legge di Coulomb nel vuoto e in un mezzo, principio di sovrapposizione.",
          subtopics: [
            "Carica elettrica, quantizzazione e conservazione",
            "Conduttori, isolanti ed elettrizzazione",
            "Legge di Coulomb",
            "Costante dielettrica relativa",
            "Principio di sovrapposizione"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02", "m2-01"],
          unlocks: ["m5-02", "m5-03", "m5-05"],
          status: "completed"
        },
        {
          id: "m5-02",
          code: "5.2",
          moduleId: "m5",
          title: "Campo elettrico e linee di forza",
          subtitle: "Definizione operativa di campo elettrico, campo di carica puntiforme e di più cariche, linee di forza, campo uniforme, cenni al teorema di Gauss e schermatura elettrostatica.",
          subtopics: [
            "Definizione E = F / q₀",
            "Campo di carica puntiforme",
            "Linee di forza del campo elettrico",
            "Campo uniforme tra armature piane",
            "Conduttori in equilibrio e gabbia di Faraday"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-02", "m5-01"],
          unlocks: ["m5-03", "m5-04", "m6-01", "m6-03"],
          status: "completed"
        },
        {
          id: "m5-03",
          code: "5.3",
          moduleId: "m5",
          title: "Potenziale elettrico, differenza di potenziale ed energia elettrostatica",
          subtitle: "Energia potenziale elettrostatica, potenziale scalare, differenza di potenziale (tensione), relazione ΔV = Ed nel campo uniforme, superfici equipotenziali ed elettronvolt.",
          subtopics: [
            "Energia potenziale elettrica",
            "Potenziale e differenza di potenziale",
            "Relazione ΔV = Ed nel campo uniforme",
            "Superfici equipotenziali",
            "Lavoro del campo e elettronvolt (eV)"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m2-04", "m5-01", "m5-02"],
          unlocks: ["m5-04", "m5-05", "m5-06"],
          status: "completed"
        },
        {
          id: "m5-04",
          code: "5.4",
          moduleId: "m5",
          title: "Condensatori, capacità e associazioni in serie e parallelo",
          subtitle: "Definizione di capacità elettrica, condensatore piano con e senza dielettrico, collegamenti in serie e parallelo, energia elettrostatica immagazzinata.",
          subtopics: [
            "Capacità C = Q / ΔV e unità farad",
            "Condensatore piano a facce parallele",
            "Effetto del dielettrico",
            "Condensatori in serie e in parallelo",
            "Energia immagazzinata"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m5-02", "m5-03"],
          unlocks: ["m5-06"],
          status: "completed"
        },
        {
          id: "m5-05",
          code: "5.5",
          moduleId: "m5",
          title: "Intensità di corrente elettrica, resistenza e leggi di Ohm",
          subtitle: "Corrente continua, verso convenzionale, prima e seconda legge di Ohm, resistività e temperatura, effetto Joule e potenza elettrica dissipata.",
          subtopics: [
            "Intensità di corrente I = ΔQ / Δt",
            "Prima legge di Ohm (ΔV = RI)",
            "Seconda legge di Ohm (R = ρL / A)",
            "Dipendenza della resistività dalla temperatura",
            "Potenza elettrica ed effetto Joule"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-05", "m5-01", "m5-03"],
          unlocks: ["m5-06", "m6-01"],
          status: "completed"
        },
        {
          id: "m5-06",
          code: "5.6",
          moduleId: "m5",
          title: "Circuiti elettrici elementari, serie/parallelo e leggi di Kirchhoff",
          subtitle: "Generatori ideali e reali, resistenza equivalente in serie e parallelo, partitori di tensione e corrente, leggi di Kirchhoff ai nodi e alle maglie, strumenti di misura.",
          subtopics: [
            "Generatori ideali e reali (f.e.m. e resistenza interna)",
            "Resistori in serie e in parallelo",
            "Leggi di Kirchhoff ai nodi e alle maglie",
            "Partitore di tensione e di corrente",
            "Inserzione di amperometro e voltmetro"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m5-03", "m5-04", "m5-05"],
          unlocks: ["m6-01", "m6-02"],
          status: "completed"
        }
      ]
    },
    {
      id: "m6",
      number: 6,
      title: "Magnetismo, induzione e onde elettromagnetiche",
      description:
        "Campo magnetostatico e forza di Lorentz, induzione elettromagnetica di Faraday-Neumann-Lenz, spettro e propagazione delle radiazioni e delle onde elettromagnetiche.",
      lessons: [
        {
          id: "m6-01",
          code: "6.1",
          moduleId: "m6",
          title: "Campo magnetostatico, forza di Lorentz e interazioni magnetiche",
          subtitle: "Poli magnetici e linee del campo B, campo generato da filo/spira/solenoide, forza su conduttore percorso da corrente, forza di Lorentz, moto circolare di cariche e fili paralleli.",
          subtopics: [
            "Poli magnetici, dipolo e linee di campo B",
            "Campo di filo rettilineo, spira e solenoide",
            "Forza su un filo percorso da corrente",
            "Forza di Lorentz e moto di una carica",
            "Interazione tra due fili paralleli"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-05", "m5-02", "m5-05", "m5-06"],
          unlocks: ["m6-02", "m6-03"],
          status: "completed"
        },
        {
          id: "m6-02",
          code: "6.2",
          moduleId: "m6",
          title: "Induzione elettromagnetica e legge di Faraday-Neumann-Lenz",
          subtitle: "Flusso del campo magnetico, legge di Faraday-Neumann, legge di Lenz e conservazione dell'energia, principi di corrente alternata e trasformatore ideale.",
          subtopics: [
            "Flusso del campo magnetico",
            "Legge di Faraday-Neumann",
            "Legge di Lenz (verso della corrente indotta)",
            "Cenni alla corrente alternata",
            "Trasformatore ideale"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m5-06", "m6-01"],
          unlocks: ["m6-03"],
          status: "completed"
        },
        {
          id: "m6-03",
          code: "6.3",
          moduleId: "m6",
          title: "Onde e radiazioni elettromagnetiche: spettro e propagazione",
          subtitle: "Parametri d'onda (λ, f, T, v), struttura trasversale E ⊥ B ⊥ v, velocità della luce nel vuoto e nei mezzi, spettro elettromagnetico completo, energia del fotone, attenuazione e polarizzazione.",
          subtopics: [
            "Lunghezza d'onda, frequenza e velocità",
            "Natura trasversale e sintesi di Maxwell",
            "Propagazione nel vuoto e nei mezzi (v = c/n)",
            "Spettro elettromagnetico",
            "Energia del fotone, intensità e polarizzazione"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-05", "m3-04", "m4-02", "m4-03", "m5-02", "m6-01", "m6-02"],
          unlocks: [],
          status: "completed"
        }
      ]
    }
  ]
};
