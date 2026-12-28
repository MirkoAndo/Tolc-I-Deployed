window.TOLC_SYLLABUS = {
  section: "Matematica — TOLC-I",
  macroarea: "Geometria analitica e funzioni",
  description:
    "Dal piano cartesiano alle coniche, fino allo studio delle funzioni elementari, delle trasformazioni grafiche e delle equazioni e disequazioni esponenziali e logaritmiche. Un percorso completo e progressivo che collega l'algebra alla rappresentazione geometrica per affrontare con sicurezza i quesiti del TOLC-I.",
  storageKey: "tolc_i_03_geometria_analitica_e_funzioni_progress_v1",
  modules: [
    {
      id: "m1",
      number: 1,
      title: "Piano cartesiano e retta",
      description:
        "Coordinate cartesiane, distanza euclidea, punto medio, equazione della retta nelle sue forme, coefficiente angolare, parallelismo, perpendicolarità e intersezioni.",
      lessons: [
        {
          id: "m1-01",
          code: "1.1",
          moduleId: "m1",
          title: "Piano cartesiano e coordinate",
          subtitle:
            "Sistema di riferimento ortogonale, quadranti, simmetrie fondamentali e descrizione di regioni e luoghi elementari nel piano.",
          subtopics: [
            "Assi cartesiani e origine",
            "Quadranti e segni delle coordinate",
            "Simmetrie rispetto agli assi e all'origine",
            "Luoghi geometrici elementari",
            "Lettura di punti e regioni nel piano"
          ],
          estimatedMinutes: 35,
          isIntegration: false,
          prerequisites: [],
          unlocks: ["m1-02", "m1-03", "m3-01"],
          status: "completed"
        },
        {
          id: "m1-02",
          code: "1.2",
          moduleId: "m1",
          title: "Distanza tra due punti e punto medio",
          subtitle:
            "Formula della distanza euclidea, casi particolari su assi paralleli, punto medio, baricentro e applicazioni a perimetri e aree.",
          subtopics: [
            "Formula della distanza euclidea",
            "Casi particolari (punti allineati orizzontalmente/verticalmente)",
            "Coordinate del punto medio",
            "Baricentro e punto simmetrico",
            "Perimetri e aree di poligoni nel piano cartesiano"
          ],
          estimatedMinutes: 35,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m1-03", "m1-04", "m2-02", "m2-03", "m2-04"],
          status: "completed"
        },
        {
          id: "m1-03",
          code: "1.3",
          moduleId: "m1",
          title: "Equazione della retta",
          subtitle:
            "Rappresentazione algebrica della retta in forma implicita ed esplicita, rette speciali, equazione per uno o due punti e fasci.",
          subtopics: [
            "Forma implicita ax+by+c=0 ed esplicita y=mx+q",
            "Rette parallele agli assi (x=k, y=k) e bisettrici",
            "Retta passante per un punto noto m",
            "Retta passante per due punti",
            "Fasci propri e impropri di rette"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02"],
          unlocks: ["m1-04", "m2-01", "m3-03"],
          status: "completed"
        },
        {
          id: "m1-04",
          code: "1.4",
          moduleId: "m1",
          title: "Coefficiente angolare e intersezioni",
          subtitle:
            "Significato geometrico di m, condizioni di parallelismo e perpendicolarità, sistemi lineari, distanza punto-retta e asse di un segmento.",
          subtopics: [
            "Significato geometrico di m e pendenza",
            "Condizioni di parallelismo (m1=m2) e perpendicolarità (m1·m2=-1)",
            "Intersezione tra due rette (sistemi 2x2: incidenti, parallele, coincidenti)",
            "Distanza punto-retta",
            "Asse di un segmento"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-03"],
          unlocks: ["m2-01", "m2-02", "m2-04", "m5-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m2",
      number: 2,
      title: "Le coniche nel piano cartesiano",
      description:
        "Studio completo di parabola, circonferenza, ellisse e iperbole come luoghi geometrici e curve algebriche di secondo grado, incluse intersezioni e tangenti.",
      lessons: [
        {
          id: "m2-01",
          code: "2.1",
          moduleId: "m2",
          title: "Parabola ed equazione cartesiana",
          subtitle:
            "Parabola come luogo geometrico, forma ad asse verticale e orizzontale, vertice, concavità, fuoco, direttrice e intersezioni con rette.",
          subtopics: [
            "Definizione come luogo (fuoco e direttrice)",
            "Parabola ad asse verticale y=ax²+bx+c",
            "Vertice, asse di simmetria, concavità e apertura",
            "Intersezioni con assi e con una retta (Δ > 0, = 0, < 0)",
            "Cenni alla parabola ad asse orizzontale x=ay²+by+c"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-03", "m1-04"],
          unlocks: ["m2-02", "m3-03", "m3-04", "m5-03"],
          status: "completed"
        },
        {
          id: "m2-02",
          code: "2.2",
          moduleId: "m2",
          title: "Circonferenza ed equazione cartesiana",
          subtitle:
            "Equazione canonica ed espansa, centro, raggio, condizione di realtà, rette tangenti e posizione reciproca di due circonferenze.",
          subtopics: [
            "Equazione canonica (x-x0)²+(y-y0)²=r²",
            "Forma espansa x²+y²+ax+by+c=0",
            "Centro, raggio e condizione di realtà a²+b²-4c > 0",
            "Posizione retta-circonferenza e tangenti (metodo distanza d=r e Δ=0)",
            "Posizione reciproca di due circonferenze"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-04", "m2-01"],
          unlocks: ["m2-03", "m5-03"],
          status: "completed"
        },
        {
          id: "m2-03",
          code: "2.3",
          moduleId: "m2",
          title: "Ellisse ed equazione cartesiana",
          subtitle:
            "Ellisse come luogo geometrico, equazione canonica, semiassi, fuochi, eccentricità, area ed ellisse traslata.",
          subtopics: [
            "Definizione come luogo (PF1+PF2=2a)",
            "Equazione canonica x²/a²+y²/b²=1",
            "Semiassi, vertici, fuochi e relazione c²=|a²-b²|",
            "Eccentricità 0 ≤ e < 1 e casi a>b, b>a, a=b",
            "Ellisse traslata e area πab"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-02", "m2-02"],
          unlocks: ["m2-04"],
          status: "completed"
        },
        {
          id: "m2-04",
          code: "2.4",
          moduleId: "m2",
          title: "Iperbole ed equazione cartesiana",
          subtitle:
            "Integrazione fondamentale per il TOLC-I: iperbole canonica, asintoti, fuochi, eccentricità, iperbole equilatera e funzione omografica.",
          subtopics: [
            "Definizione come luogo (|PF1-PF2|=2a)",
            "Equazioni canoniche x²/a²-y²/b²=±1",
            "Vertici, fuochi (c²=a²+b²), asintoti y=±(b/a)x",
            "Eccentricità e > 1",
            "Iperbole equilatera riferita agli asintoti xy=k e funzione omografica"
          ],
          estimatedMinutes: 40,
          isIntegration: true,
          prerequisites: ["m1-02", "m1-04", "m2-03"],
          unlocks: ["m3-03", "m4-01"],
          status: "completed"
        }
      ]
    },
    {
      id: "m3",
      number: 3,
      title: "Fondamenti sulle funzioni e trasformazioni grafiche",
      description:
        "Concetto formale di funzione, calcolo del dominio naturale, proprietà strutturali (iniettività, parità, monotonia, composizione e inversa), grafici elementari e trasformazioni nel piano.",
      lessons: [
        {
          id: "m3-01",
          code: "3.1",
          moduleId: "m3",
          title: "Concetto e dominio di una funzione",
          subtitle:
            "Definizione di funzione reale di variabile reale, riconoscimento grafico, codominio, immagine e regole complete per determinare il dominio naturale.",
          subtopics: [
            "Definizione di funzione reale di variabile reale",
            "Test della retta verticale",
            "Dominio naturale, codominio e immagine",
            "Regole per il calcolo del dominio (fratte, radicali pari/dispari, logaritmi)",
            "Domini composti mediante sistemi di disequazioni"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m3-02", "m3-03", "m4-01", "m4-02", "m4-03", "m5-02"],
          status: "completed"
        },
        {
          id: "m3-02",
          code: "3.2",
          moduleId: "m3",
          title: "Proprietà delle funzioni, composizione e funzione inversa",
          subtitle:
            "Integrazione chiave per il TOLC-I: iniettività, suriettività, biiettività, simmetrie (pari/dispari), monotonia, composizione e inversione.",
          subtopics: [
            "Iniettività, suriettività e biiettività (test retta orizzontale)",
            "Parità (f(-x)=f(x)) e disparità (f(-x)=-f(x))",
            "Monotonia (crescenza e decrescenza)",
            "Funzione composta f(g(x)) e relativo dominio",
            "Funzione inversa f⁻¹ e simmetria rispetto a y=x"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m3-01"],
          unlocks: ["m3-03", "m3-04", "m4-01", "m4-03"],
          status: "completed"
        },
        {
          id: "m3-03",
          code: "3.3",
          moduleId: "m3",
          title: "Grafici delle funzioni elementari",
          subtitle:
            "Repertorio visivo e analitico delle funzioni fondamentali: costanti, affini, potenze quadrate e cubiche, modulo, radicali e reciproca.",
          subtopics: [
            "Funzioni costante, identità e affini",
            "Funzioni quadratica (x²) e cubica (x³)",
            "Valore assoluto |x| e segno",
            "Radice quadrata √x e cubica ∛x",
            "Funzione reciproca 1/x e confronto rapido di grafici"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-03", "m2-01", "m2-04", "m3-01", "m3-02"],
          unlocks: ["m3-04", "m4-01", "m4-02", "m4-03"],
          status: "completed"
        },
        {
          id: "m3-04",
          code: "3.4",
          moduleId: "m3",
          title: "Proprietà e trasformazioni dei grafici",
          subtitle:
            "Traslazioni, simmetrie, dilatazioni, valori assoluti interni ed esterni e ordine corretto nella composizione di trasformazioni geometriche.",
          subtopics: [
            "Traslazioni verticali f(x)+k e orizzontali f(x-h)",
            "Simmetrie rispetto agli assi (-f(x), f(-x)) e all'origine (-f(-x))",
            "Dilatazioni e compressioni (k·f(x), f(kx))",
            "Grafici con valore assoluto (|f(x)| e f(|x|))",
            "Ordine corretto nella composizione di trasformazioni"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-01", "m3-02", "m3-03"],
          unlocks: ["m4-02", "m4-03", "m5-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m4",
      number: 4,
      title: "Funzioni potenza, esponenziali e logaritmiche",
      description:
        "Famiglie trascendenti e potenze a esponente intero, negativo, razionale e reale: domini, grafici, asintoti, monotonia e confronti tra basi ed esponenti.",
      lessons: [
        {
          id: "m4-01",
          code: "4.1",
          moduleId: "m4",
          title: "Funzioni potenza",
          subtitle:
            "Studio sistematico di y=x^α al variare dell'esponente intero positivo, negativo, razionale e reale, con confronti in (0,1) e (1,+∞).",
          subtopics: [
            "y=xⁿ con n ∈ ℕ (pari vs dispari)",
            "y=x⁻ⁿ con esponente intero negativo (asintoti)",
            "y=x^(p/q) (esponenti razionali e radicali)",
            "y=xᵅ con α ∈ ℝ su (0,+∞)",
            "Confronto tra potenze in (0,1) e (1,+∞)"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m2-04", "m3-01", "m3-02", "m3-03"],
          unlocks: ["m4-02", "m5-03"],
          status: "completed"
        },
        {
          id: "m4-02",
          code: "4.2",
          moduleId: "m4",
          title: "Funzioni esponenziali",
          subtitle:
            "Definizione di y=aˣ, numero di Nepero e, proprietà analitiche, confronto tra basi diverse, trasformazioni e modelli di crescita o decadimento.",
          subtopics: [
            "Definizione y=aˣ (a>0, a≠1) e numero di Nepero e",
            "Dominio ℝ, immagine (0,+∞) e asintoto y=0",
            "Monotonia per a>1 vs 0<a<1",
            "Confronto tra esponenziali con basi diverse",
            "Trasformazioni del grafico e modelli di crescita/decadimento"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m3-01", "m3-03", "m3-04", "m4-01"],
          unlocks: ["m4-03", "m5-01", "m5-03"],
          status: "completed"
        },
        {
          id: "m4-03",
          code: "4.3",
          moduleId: "m4",
          title: "Funzioni logaritmiche",
          subtitle:
            "Il logaritmo come inversa dell'esponenziale: dominio, asintoto verticale, monotonia, simmetria rispetto a y=x, logaritmi naturali, decimali e grafici traslati.",
          subtopics: [
            "Definizione y=logₐ(x) come inversa di aˣ",
            "Dominio (0,+∞), immagine ℝ e asintoto verticale x=0",
            "Monotonia per a>1 vs 0<a<1",
            "Simmetria rispetto a y=x con l'esponenziale",
            "Base e (ln x), base 10, confronto tra basi e grafici traslati"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m3-01", "m3-02", "m3-03", "m3-04", "m4-02"],
          unlocks: ["m5-01", "m5-02", "m5-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m5",
      number: 5,
      title: "Equazioni, disequazioni e problemi misti",
      description:
        "Risoluzione algebrica e grafica di equazioni e disequazioni esponenziali e logaritmiche, fino ai problemi misti tipici del TOLC-I.",
      lessons: [
        {
          id: "m5-01",
          code: "5.1",
          moduleId: "m5",
          title: "Equazioni e disequazioni esponenziali",
          subtitle:
            "Tecniche complete di risoluzione: riduzione a base comune, uso dei logaritmi, sostituzione, controllo del verso nelle disequazioni e casi di secondo grado o fratti.",
          subtopics: [
            "Equazioni elementari a^(f(x))=a^(g(x)) e casi impossibili",
            "Riduzione a base comune e uso dei logaritmi per basi diverse",
            "Metodo della sostituzione t=aˣ > 0 e raccoglimento",
            "Disequazioni esponenziali (a>1 conserva il verso, 0<a<1 lo inverte)",
            "Disequazioni esponenziali di secondo grado e fratte"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m4-02", "m4-03"],
          unlocks: ["m5-02", "m5-03"],
          status: "completed"
        },
        {
          id: "m5-02",
          code: "5.2",
          moduleId: "m5",
          title: "Equazioni e disequazioni logaritmiche",
          subtitle:
            "Gestione rigorosa delle condizioni di esistenza, equazioni e disequazioni elementari e riducibili, cambio di base, sostituzione e sistemi logaritmici.",
          subtopics: [
            "Condizioni di esistenza obbligatorie fin dall'inizio",
            "Equazioni elementari logₐ(f(x))=b e logₐ(f(x))=logₐ(g(x))",
            "Riduzione a logaritmo unico tramite proprietà e cambio di base",
            "Sostituzione t=logₐ(x)",
            "Disequazioni logaritmiche (sistema C.E. + disuguaglianza con controllo base)"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m3-01", "m4-03", "m5-01"],
          unlocks: ["m5-03"],
          status: "completed"
        },
        {
          id: "m5-03",
          code: "5.3",
          moduleId: "m5",
          title: "Risoluzione grafica e problemi misti TOLC-I",
          subtitle:
            "Integrazione strategica per il test: conteggio di soluzioni via intersezioni grafiche, disequazioni trascendenti, sistemi misti e domini composti.",
          subtopics: [
            "Conteggio delle soluzioni reali tramite intersezione di grafici (f(x)=g(x))",
            "Disequazioni miste risolte graficamente (eˣ > x+1, ln x ≤ -x+2)",
            "Sistemi misti tra rette, coniche ed esponenziali/logaritmi",
            "Domini e segni di funzioni composte complesse",
            "Strategie rapide a eliminazione per il TOLC-I"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m1-04", "m2-01", "m2-02", "m3-04", "m4-01", "m4-02", "m4-03", "m5-01", "m5-02"],
          unlocks: [],
          status: "completed"
        }
      ]
    }
  ]
};
