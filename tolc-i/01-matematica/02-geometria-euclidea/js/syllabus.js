window.TOLC_SYLLABUS = {
  section: "Matematica — TOLC-I",
  macroarea: "Geometria euclidea",
  description:
    "Dagli enti fondamentali nello spazio e nel piano fino ai solidi di rotazione e alla sfera: teoremi di congruenza, Pitagora, Euclide, Talete, similitudine, circonferenza, poligoni regolari, perimetri, aree, superfici e volumi. Percorso completo e progressivo per affrontare con metodo i quesiti geometrici del TOLC-I.",
  storageKey: "tolc_i_02_geometria_euclidea_progress_v1",
  modules: [
    {
      id: "m1",
      number: 1,
      title: "Enti fondamentali, rette, angoli e luoghi geometrici",
      description:
        "Costruzione assiomatica della geometria piana e spaziale: segmenti, angoli, posizioni reciproche di rette e piani e principali luoghi geometrici.",
      lessons: [
        {
          id: "m1-01",
          code: "1.1",
          moduleId: "m1",
          title: "Segmenti: proprietà e misure",
          subtitle: "Enti primitivi, semirette, segmenti consecutivi e adiacenti, punto medio, operazioni metriche e problemi con proporzioni.",
          subtopics: [
            "Enti primitivi e semirette",
            "Segmenti consecutivi e adiacenti",
            "Confronto, somma, differenza e punto medio",
            "Misura dei segmenti e conversioni di lunghezza",
            "Multipli, sottomultipli e problemi con proporzioni"
          ],
          estimatedMinutes: 35,
          isIntegration: false,
          prerequisites: [],
          unlocks: ["m1-02", "m1-03", "m1-04", "m2-01"],
          status: "completed"
        },
        {
          id: "m1-02",
          code: "1.2",
          moduleId: "m1",
          title: "Angoli: classificazione e proprietà",
          subtitle: "Classificazione degli angoli, coppie notevoli, bisettrice, misura sessagesimale e conversione tra gradi e radianti.",
          subtopics: [
            "Angoli concavi, convessi, nullo, retto, piatto, giro",
            "Acuti e ottusi",
            "Consecutivi, adiacenti e opposti al vertice",
            "Complementari, supplementari, esplementari e bisettrice",
            "Sistema sessagesimale (gradi, primi, secondi) e radianti"
          ],
          estimatedMinutes: 35,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m1-03", "m1-04", "m2-01"],
          status: "completed"
        },
        {
          id: "m1-03",
          code: "1.3",
          moduleId: "m1",
          title: "Rette nel piano e posizioni reciproche",
          subtitle: "Rette incidenti, perpendicolari e parallele, proiezioni ortogonali, rette parallele tagliate da una trasversale e criteri di parallelismo.",
          subtopics: [
            "Rette incidenti, perpendicolari e parallele (V postulato)",
            "Proiezione ortogonale e distanza punto-retta",
            "Rette parallele tagliate da una trasversale",
            "Angoli alterni, corrispondenti e coniugati",
            "Criteri di parallelismo e applicazioni"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02"],
          unlocks: ["m1-04", "m1-05", "m2-01", "m2-02", "m2-03"],
          status: "completed"
        },
        {
          id: "m1-04",
          code: "1.4",
          moduleId: "m1",
          title: "Luoghi geometrici notevoli",
          subtitle: "Definizione per doppia inclusione, asse di un segmento, bisettrice di un angolo, circonferenza, striscia parallela e intersezione di luoghi.",
          subtopics: [
            "Definizione rigorosa di luogo geometrico (doppia inclusione)",
            "Asse di un segmento",
            "Bisettrice di un angolo",
            "Circonferenza e coppia di rette parallele come luoghi",
            "Intersezione di luoghi (circocentro e incentro)"
          ],
          estimatedMinutes: 35,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02", "m1-03"],
          unlocks: ["m1-05", "m2-01", "m3-01", "m3-02"],
          status: "completed"
        },
        {
          id: "m1-05",
          code: "1.5",
          moduleId: "m1",
          title: "Piani e rette nello spazio: posizioni reciproche",
          subtitle: "Determinazione del piano nello spazio, rette complanari e sghembe, perpendicolarità retta-piano, piani paralleli/incidenti e angolo diedro.",
          subtopics: [
            "Postulati di determinazione del piano nello spazio",
            "Rette complanari (incidenti, parallele) e rette sghembe",
            "Posizioni retta-piano e perpendicolarità (teorema delle tre perpendicolari)",
            "Posizioni reciproche di due piani (paralleli, incidenti, perpendicolari)",
            "Angolo diedro, sezione normale e distanze 3D"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-03", "m1-04"],
          unlocks: ["m4-01", "m4-02", "m5-01", "m5-02"],
          status: "completed"
        }
      ]
    },
    {
      id: "m2",
      number: 2,
      title: "Triangoli, teoremi metrici e quadrilateri",
      description:
        "Classificazione e congruenza dei triangoli, relazioni metriche fondamentali (Pitagora, Euclide, Talete, similitudine) e tassonomia dei quadrilateri.",
      lessons: [
        {
          id: "m2-01",
          code: "2.1",
          moduleId: "m2",
          title: "Triangoli: proprietà, classificazione e congruenza",
          subtitle: "Disuguaglianza triangolare, somma degli angoli, criteri di congruenza, triangoli isosceli ed equilateri e quattro punti notevoli.",
          subtopics: [
            "Classificazione per lati e angoli e disuguaglianza triangolare",
            "Somma degli angoli interni ed esterno",
            "Criteri di congruenza (LAL, ALA, LLL) e triangoli rettangoli",
            "Triangolo isoscele ed equilatero",
            "Punti notevoli (ortocentro, baricentro 2:1, incentro, circocentro)"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02", "m1-03", "m1-04"],
          unlocks: ["m2-02", "m2-03", "m2-04", "m3-01", "m3-02", "m3-03", "m3-04"],
          status: "completed"
        },
        {
          id: "m2-02",
          code: "2.2",
          moduleId: "m2",
          title: "Teoremi di Pitagora, Euclide e triangoli rettangoli notevoli",
          subtitle: "Relazioni metriche nei triangoli rettangoli, terne pitagoriche, primo e secondo teorema di Euclide e triangoli 45°-45°-90° e 30°-60°-90°.",
          subtopics: [
            "Teorema di Pitagora, inverso e terne pitagoriche",
            "Primo teorema di Euclide",
            "Secondo teorema di Euclide",
            "Triangoli rettangoli 45°-45°-90° e 30°-60°-90°",
            "Applicazioni metriche (altezza equilatero, diagonale quadrato)"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m1-03", "m2-01"],
          unlocks: ["m2-03", "m2-04", "m3-01", "m3-02", "m3-03", "m3-04", "m4-01", "m4-02", "m5-01", "m5-02"],
          status: "completed"
        },
        {
          id: "m2-03",
          code: "2.3",
          moduleId: "m2",
          title: "Teorema di Talete e similitudine nel piano",
          subtitle: "Fasci di parallele, proporzionalità dei segmenti, criteri di similitudine, rapporto k tra lunghezze e k² tra aree e configurazioni annidate.",
          subtopics: [
            "Fascio di parallele e teorema di Talete",
            "Criteri di similitudine dei triangoli (AA, LAL, LLL)",
            "Rapporto di similitudine k su lati, altezze e perimetri",
            "Rapporto delle aree (k²)",
            "Omotetie e figure simili annidate stile TOLC-I"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m1-03", "m2-01", "m2-02"],
          unlocks: ["m3-01", "m3-04", "m4-02", "m5-01", "m5-03"],
          status: "completed"
        },
        {
          id: "m2-04",
          code: "2.4",
          moduleId: "m2",
          title: "Quadrilateri notevoli e relative proprietà",
          subtitle: "Albero di inclusione dei quadrilateri, trapezi, parallelogrammi, rettangoli, rombi, quadrati e condizioni necessarie/sufficienti.",
          subtopics: [
            "Gerarchia di inclusione dei quadrilateri",
            "Trapezi (scaleno, isoscele, rettangolo)",
            "Parallelogrammi e criteri di riconoscimento",
            "Rettangoli, rombi e quadrati: diagonali e simmetrie",
            "Condizioni necessarie e sufficienti nei quesiti logico-geometrici"
          ],
          estimatedMinutes: 40,
          isIntegration: true,
          prerequisites: ["m2-01", "m2-02"],
          unlocks: ["m3-02", "m3-03", "m3-04", "m4-01"],
          status: "completed"
        }
      ]
    },
    {
      id: "m3",
      number: 3,
      title: "Circonferenza, poligoni e misura delle figure piane",
      description:
        "Geometria della circonferenza e del cerchio, inscrivibilità e circoscrivibilità, poligoni generali e regolari, calcolo di perimetri e aree.",
      lessons: [
        {
          id: "m3-01",
          code: "3.1",
          moduleId: "m3",
          title: "Circonferenza e cerchio",
          subtitle: "Elementi, posizioni reciproche, angoli al centro e alla circonferenza, teoremi di corde/secanti/tangenti, lunghezze e aree circolari.",
          subtopics: [
            "Elementi di circonferenza e cerchio (corda, arco, settore, segmento, corona)",
            "Posizioni retta-circonferenza e tra due circonferenze",
            "Angoli al centro e alla circonferenza (corollario di Talete)",
            "Teoremi delle tangenti, corde, secanti e secante-tangente",
            "Lunghezza circonferenza, arco, area cerchio e settore"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-04", "m2-01", "m2-02", "m2-03"],
          unlocks: ["m3-02", "m3-04", "m5-01", "m5-02"],
          status: "completed"
        },
        {
          id: "m3-02",
          code: "3.2",
          moduleId: "m3",
          title: "Poligoni inscritti e circoscritti",
          subtitle: "Condizioni sui quadrilateri, triangolo rettangolo inscritto, relazioni tra lato, R e r nei poligoni regolari notevoli e formula A = p·r.",
          subtopics: [
            "Condizioni di inscrivibilità e circoscrivibilità nei quadrilateri",
            "Triangoli inscritti e circoscritti (triangolo rettangolo: R = i/2)",
            "Relazioni tra lato, R e r in triangolo equilatero, quadrato ed esagono regolare",
            "Formula dell'area tramite semiperimetro (A = p·r)",
            "Problemi metrici di inscrizione nel TOLC-I"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m1-04", "m2-01", "m2-02", "m2-04", "m3-01"],
          unlocks: ["m3-03", "m3-04", "m4-01", "m4-02", "m5-02"],
          status: "completed"
        },
        {
          id: "m3-03",
          code: "3.3",
          moduleId: "m3",
          title: "Poligoni e poligoni regolari",
          subtitle: "Poligoni convessi e concavi, somma degli angoli interni ed esterni, numero di diagonali, apotema e numeri fissi.",
          subtopics: [
            "Poligoni convessi e concavi",
            "Somma degli angoli interni ed esterni",
            "Numero di diagonali n(n-3)/2",
            "Poligoni regolari: angoli interni, al centro, apotema e numeri fissi",
            "Esagono, pentagono e ottagono regolari"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m2-01", "m2-02", "m2-04", "m3-02"],
          unlocks: ["m3-04", "m4-01", "m4-02"],
          status: "completed"
        },
        {
          id: "m3-04",
          code: "3.4",
          moduleId: "m3",
          title: "Perimetri e aree delle figure piane",
          subtitle: "Equivalenza piana, quadro unificato delle aree, formula di Erone, regioni composte/ombreggiate, scale k e k² e problemi isoperimetrici.",
          subtopics: [
            "Equivalenza, equiscomponibilità e quadro formule piane",
            "Formula di Erone e triangoli notevoli",
            "Aree di quadrilateri, poligoni regolari e regioni circolari",
            "Aree per composizione e sottrazione (figure ombreggiate)",
            "Problemi di scala (k, k²) e confronto isoperimetrico"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-01", "m2-02", "m2-03", "m2-04", "m3-01", "m3-02", "m3-03"],
          unlocks: ["m4-01", "m4-02", "m5-01", "m5-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m4",
      number: 4,
      title: "Poliedri: prismi, parallelepipedi e piramidi",
      description:
        "Geometria solida poliedrica: relazione di Eulero, prismi retti e regolari, parallelepipedo rettangolo, cubo, piramidi e tronchi di piramide.",
      lessons: [
        {
          id: "m4-01",
          code: "4.1",
          moduleId: "m4",
          title: "Prismi e parallelepipedi",
          subtitle: "Formula di Eulero, prismi retti/obliqui/regolari, parallelepipedo rettangolo e cubo, diagonali spaziali, sviluppo, superfici e volumi.",
          subtopics: [
            "Poliedri e formula di Eulero (V - S + F = 2)",
            "Prismi retti, obliqui e regolari",
            "Parallelepipedo rettangolo e cubo",
            "Diagonali spaziali (√(a²+b²+c²) e l√3)",
            "Sviluppo piano, superficie laterale/totale e volume"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-05", "m2-02", "m2-04", "m3-02", "m3-03", "m3-04"],
          unlocks: ["m4-02", "m5-01", "m5-02", "m5-03"],
          status: "completed"
        },
        {
          id: "m4-02",
          code: "4.2",
          moduleId: "m4",
          title: "Piramidi e tronchi di piramide",
          subtitle: "Piramidi rette e regolari, triangolo fondamentale, tetraedro regolare, superfici, volume (1/3 Ab·h), sezioni parallele e tronco.",
          subtopics: [
            "Piramidi rette e regolari",
            "Triangolo fondamentale (altezza, apotema di base, apotema laterale) e spigolo laterale",
            "Tetraedro regolare",
            "Superficie laterale, totale e volume (1/3 Ab·h)",
            "Sezioni parallele alla base e tronco di piramide"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-05", "m2-02", "m2-03", "m3-02", "m3-03", "m3-04", "m4-01"],
          unlocks: ["m5-01", "m5-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m5",
      number: 5,
      title: "Solidi di rotazione, sfere e sintesi su superfici e volumi",
      description:
        "Cilindri, coni, sfere e parti sferiche, principio di Cavalieri, similitudine spaziale, solidi composti e sintesi finale TOLC-I.",
      lessons: [
        {
          id: "m5-01",
          code: "5.1",
          moduleId: "m5",
          title: "Cilindri e coni",
          subtitle: "Solidi di rotazione, cilindro e cono retti ed equilateri, sviluppo del cono in settore circolare, rapporto 1:3 e tronco di cono.",
          subtopics: [
            "Solidi di rotazione (rettangolo e triangolo rettangolo)",
            "Cilindro retto ed equilatero: sviluppo, superfici e volume",
            "Cono retto ed equilatero: apotema, sviluppo a settore circolare, superfici e volume",
            "Relazione volume cono-cilindro (1:3)",
            "Tronco di cono (cenni e similitudine)"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-05", "m2-02", "m2-03", "m3-01", "m3-04", "m4-01", "m4-02"],
          unlocks: ["m5-02", "m5-03"],
          status: "completed"
        },
        {
          id: "m5-02",
          code: "5.2",
          moduleId: "m5",
          title: "Sfere e parti della sfera",
          subtitle: "Superficie e volume della sfera, sezioni piane, calotta e segmento sferico, inscrizione in cubo e cilindro e teorema di Archimede.",
          subtopics: [
            "Sfera come luogo geometrico e solido di rotazione",
            "Superficie (4πR²) e volume (4/3πR³)",
            "Sezioni piane della sfera (r² = R² - d²) e cerchio massimo",
            "Calotta, zona e segmento sferico",
            "Sfera inscritta/circoscritta a cubo e cilindro (rapporto di Archimede 3:2:1)"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-05", "m2-02", "m3-01", "m3-02", "m4-01", "m5-01"],
          unlocks: ["m5-03"],
          status: "completed"
        },
        {
          id: "m5-03",
          code: "5.3",
          moduleId: "m5",
          title: "Superfici e volumi dei solidi: sintesi, scale e solidi composti",
          subtitle: "Principio di Cavalieri, formulario unificato, similitudine solida (k, k², k³), equivalenze di capacità e problemi integrati stile TOLC-I.",
          subtopics: [
            "Principio di Cavalieri ed equivalenza solida",
            "Formulario comparativo unificato (Sl, St, V)",
            "Similitudine solida e leggi di scala (k, k², k³)",
            "Conversioni di superfici e volumi/capacità (dm³ = L, cm³ = mL)",
            "Solidi composti, cavi e problemi TOLC-I integrati"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-03", "m3-04", "m4-01", "m4-02", "m5-01", "m5-02"],
          unlocks: [],
          status: "completed"
        }
      ]
    }
  ]
};
