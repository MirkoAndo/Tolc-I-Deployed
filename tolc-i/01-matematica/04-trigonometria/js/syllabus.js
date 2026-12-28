window.TOLC_SYLLABUS = {
  section: "Matematica — TOLC-I",
  macroarea: "Trigonometria",
  description:
    "Fondamenti della goniometria, circonferenza goniometrica, grafici delle funzioni trigonometriche e inverse, formule di addizione, duplicazione e bisezione, equazioni, disequazioni e risoluzione dei triangoli. È una macroarea ad alto rendimento nel TOLC-I, spesso collegata ad analisi, geometria euclidea e fisica.",
  storageKey: "tolc_i_01_05_trigonometria_progress_v1",
  modules: [
    {
      id: "m1",
      number: 1,
      title: "Fondamenti della goniometria e circonferenza goniometrica",
      description:
        "Misura degli angoli in gradi e radianti, circonferenza goniometrica, definizione rigorosa di seno, coseno e tangente, simmetrie e riduzione al primo quadrante.",
      lessons: [
        {
          id: "m1-01",
          code: "1.1",
          moduleId: "m1",
          title: "Misura degli angoli: gradi, radianti e angoli orientati",
          subtitle: "Definizione di radiante, conversioni gradi-radianti, archi e settori circolari, orientamento e angoli coterminali.",
          subtopics: [
            "Definizione di radiante",
            "Conversione gradi e radianti",
            "Angoli notevoli in radianti",
            "Arco e settore circolare",
            "Angoli orientati e coterminali"
          ],
          estimatedMinutes: 35,
          isIntegration: true,
          prerequisites: [],
          unlocks: ["m1-02", "m1-03", "m1-04"],
          status: "completed"
        },
        {
          id: "m1-02",
          code: "1.2",
          moduleId: "m1",
          title: "Circonferenza goniometrica",
          subtitle: "Equazione x² + y² = 1, corrispondenza angolo-punto, segni nei quattro quadranti, retta tangente e costruzione degli angoli notevoli.",
          subtopics: [
            "Equazione x² + y² = 1",
            "Punto goniometrico P(cos α, sin α)",
            "Quadranti e regola dei segni",
            "Lettura geometrica sulla retta x = 1",
            "Angoli notevoli e periodicità 2π"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m1-03", "m1-04", "m2-01", "m2-02", "m2-03", "m3-01"],
          status: "completed"
        },
        {
          id: "m1-03",
          code: "1.3",
          moduleId: "m1",
          title: "Seno, coseno e tangente",
          subtitle: "Raccordo tra triangolo rettangolo e circonferenza goniometrica, domini, codomini, relazioni fondamentali e calcolo nota una funzione.",
          subtopics: [
            "Definizioni su triangolo e circonferenza",
            "Domini, codomini e limitatezza",
            "Prima e seconda relazione fondamentale",
            "Valori notevoli e scelta del segno",
            "Cenno a cotangente, secante e cosecante"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01", "m1-02"],
          unlocks: ["m1-04", "m2-01", "m2-02", "m2-03", "m3-01", "m5-01"],
          status: "completed"
        },
        {
          id: "m1-04",
          code: "1.4",
          moduleId: "m1",
          title: "Angoli associati e riduzione al primo quadrante",
          subtitle: "Simmetrie di -α, π ± α, 2π - α, π/2 ± α e 3π/2 ± α, regola geometrica dei segni e riduzione di angoli grandi o negativi.",
          subtopics: [
            "Parità e disparità (-α)",
            "Supplementari e differenza di π",
            "Complementari (π/2 - α) e π/2 + α",
            "Angoli 3π/2 ± α e 2π - α",
            "Riduzione al primo quadrante"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m1-01", "m1-02", "m1-03"],
          unlocks: ["m2-01", "m2-02", "m2-03", "m3-01", "m3-03", "m4-01", "m5-01"],
          status: "completed"
        }
      ]
    },
    {
      id: "m2",
      number: 2,
      title: "Grafici delle funzioni goniometriche e funzioni inverse",
      description:
        "Studio analitico e grafico di seno, coseno, tangente, trasformazioni geometriche (ampiezza, periodo, sfasamento) e funzioni goniometriche inverse.",
      lessons: [
        {
          id: "m2-01",
          code: "2.1",
          moduleId: "m2",
          title: "Grafico della funzione seno",
          subtitle: "Costruzione della sinusoide, periodicità 2π, disparità, zeri, massimi e minimi, trasformazioni y = A sin(ωx + φ) + B.",
          subtopics: [
            "Sinusoide y = sin x",
            "Dominio, immagine, periodo e disparità",
            "Zeri, estremi, monotonia e concavità",
            "Ampiezza, pulsazione e periodo",
            "Sfasamento e traslazione verticale"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-03", "m1-04"],
          unlocks: ["m2-02", "m2-04", "m4-01", "m4-02"],
          status: "completed"
        },
        {
          id: "m2-02",
          code: "2.2",
          moduleId: "m2",
          title: "Grafico della funzione coseno",
          subtitle: "Costruzione della cosinusoide, sfasamento rispetto al seno, parità, intersezioni tra sin x e cos x, trasformazioni e lettura grafica.",
          subtopics: [
            "Cosinusoide y = cos x",
            "Legame cos x = sin(x + π/2)",
            "Parità, zeri, estremi e monotonia",
            "Confronto e intersezioni con y = sin x",
            "Riconoscimento di grafici trasformati"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-03", "m1-04", "m2-01"],
          unlocks: ["m2-03", "m2-04", "m4-01", "m4-02"],
          status: "completed"
        },
        {
          id: "m2-03",
          code: "2.3",
          moduleId: "m2",
          title: "Grafico della funzione tangente",
          subtitle: "Tangentoide, dominio, asintoti verticali, periodo π, monotonia locale su ogni ramo e trasformazioni y = A tan(ωx + φ) + B.",
          subtopics: [
            "Tangentoide y = tan x",
            "Dominio e asintoti verticali",
            "Periodo π e disparità",
            "Crescenza sui singoli intervalli",
            "Trasformazioni e nuovi asintoti"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-03", "m1-04", "m2-02"],
          unlocks: ["m2-04", "m4-01", "m4-02"],
          status: "completed"
        },
        {
          id: "m2-04",
          code: "2.4",
          moduleId: "m2",
          title: "Funzioni goniometriche inverse: arcoseno, arcocoseno e arcotangente",
          subtitle: "Restrizione dei domini per la biiettività, domini e codomini, grafici simmetrici rispetto a y = x, composizioni e identità principali.",
          subtopics: [
            "Intervalli principali di invertibilità",
            "Dominio e codominio di arcsin, arccos, arctan",
            "Simmetrie e asintoti di arctan x",
            "Composizioni f(f⁻¹(x)) e f⁻¹(f(x))",
            "Identità notevoli e calcoli esatti"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m2-01", "m2-02", "m2-03"],
          unlocks: ["m4-01", "m4-02"],
          status: "completed"
        }
      ]
    },
    {
      id: "m3",
      number: 3,
      title: "Identità e formule goniometriche",
      description:
        "Formule di addizione, sottrazione, duplicazione e bisezione con dimostrazioni rigorose, condizioni di esistenza, angolo aggiunto e riduzione del grado.",
      lessons: [
        {
          id: "m3-01",
          code: "3.1",
          moduleId: "m3",
          title: "Formule di addizione e sottrazione",
          subtitle: "Seno, coseno e tangente di somma e differenza di angoli, dimostrazione geometrica, valori esatti di 15° e 75° e angolo aggiunto.",
          subtopics: [
            "Formule per cos(α ± β) e sin(α ± β)",
            "Formule per tan(α ± β) e CE",
            "Dimostrazione di cos(α - β)",
            "Calcolo esatto di π/12 e 5π/12",
            "Metodo dell'angolo aggiunto"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-03", "m1-04"],
          unlocks: ["m3-02", "m4-01"],
          status: "completed"
        },
        {
          id: "m3-02",
          code: "3.2",
          moduleId: "m3",
          title: "Formule di duplicazione",
          subtitle: "Espressioni di sin(2α), le tre forme di cos(2α), tan(2α) con CE, formule di riduzione del grado e cenno alle formule parametriche.",
          subtopics: [
            "Duplicazione del seno",
            "Tre forme equivalenti di cos(2α)",
            "Duplicazione della tangente e CE",
            "Formule di riduzione del grado",
            "Cenno alle parametriche e massimi/minimi"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m3-01"],
          unlocks: ["m3-03", "m4-01", "m4-02"],
          status: "completed"
        },
        {
          id: "m3-03",
          code: "3.3",
          moduleId: "m3",
          title: "Formule di bisezione",
          subtitle: "Formule con radice per sin(α/2), cos(α/2), tan(α/2), forme razionali della tangente, scelta rigorosa del segno tramite il quadrante di α/2.",
          subtopics: [
            "Formule radicali per α/2",
            "Forme razionali di tan(α/2) e CE",
            "Scelta del segno sul quadrante di α/2",
            "Valori esatti di π/8 e π/12",
            "Verifica di identità con bisezione"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-04", "m3-02"],
          unlocks: ["m4-01"],
          status: "completed"
        }
      ]
    },
    {
      id: "m4",
      number: 4,
      title: "Equazioni e disequazioni trigonometriche",
      description:
        "Tecniche complete per risolvere equazioni e disequazioni elementari, di secondo grado, fattorizzabili, fratte, lineari, omogenee e sistemi in R o in intervalli assegnati.",
      lessons: [
        {
          id: "m4-01",
          code: "4.1",
          moduleId: "m4",
          title: "Equazioni trigonometriche",
          subtitle: "Equazioni elementari, confronto tra funzioni, equazioni di 2° grado, lineari (tre metodi), omogenee e conteggio soluzioni in un intervallo.",
          subtopics: [
            "Equazioni elementari sin, cos, tan",
            "Equazioni sin f = sin g e analoghe",
            "Sostituzione e fattorizzazione",
            "Equazioni lineari e omogenee",
            "Conteggio soluzioni in [0, 2π]"
          ],
          estimatedMinutes: 55,
          isIntegration: false,
          prerequisites: ["m1-04", "m2-01", "m2-02", "m2-03", "m2-04", "m3-01", "m3-02", "m3-03"],
          unlocks: ["m4-02", "m5-01"],
          status: "completed"
        },
        {
          id: "m4-02",
          code: "4.2",
          moduleId: "m4",
          title: "Disequazioni trigonometriche",
          subtitle: "Lettura antioraria sulla circonferenza goniometrica, argomenti composti, disequazioni quadratiche e fratte, lineari e sistemi.",
          subtopics: [
            "Disequazioni elementari sin, cos, tan",
            "Argomenti composti ωx + φ",
            "Disequazioni di 2° grado e fratte",
            "Disequazioni lineari",
            "Sistemi di disequazioni trigonometriche"
          ],
          estimatedMinutes: 55,
          isIntegration: false,
          prerequisites: ["m2-01", "m2-02", "m2-03", "m2-04", "m3-02", "m4-01"],
          unlocks: [],
          status: "completed"
        }
      ]
    },
    {
      id: "m5",
      number: 5,
      title: "Trigonometria applicata ai triangoli",
      description:
        "Teoremi fondamentali per risolvere triangoli rettangoli e qualunque: teorema della corda, area trigonometrica, teorema dei seni, teorema del coseno e problemi geometrici TOLC-I.",
      lessons: [
        {
          id: "m5-01",
          code: "5.1",
          moduleId: "m5",
          title: "Relazioni trigonometriche nei triangoli",
          subtitle: "Triangoli rettangoli, teorema della corda, area trigonometrica, teorema dei seni (con caso ambiguo) e teorema del coseno (Carnot).",
          subtopics: [
            "Teoremi sui triangoli rettangoli",
            "Teorema della corda e area",
            "Teorema dei seni e caso ambiguo",
            "Teorema del coseno (Carnot)",
            "Strategie LLL, LAL, ALA e LLA"
          ],
          estimatedMinutes: 55,
          isIntegration: false,
          prerequisites: ["m1-03", "m1-04", "m4-01"],
          unlocks: [],
          status: "completed"
        }
      ]
    }
  ]
};
