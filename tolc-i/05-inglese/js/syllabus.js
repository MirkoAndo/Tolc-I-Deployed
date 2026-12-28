window.TOLC_SYLLABUS = {
  section: "Inglese — TOLC-I",
  macroarea: "Conoscenza della lingua inglese",
  description:
    "Strutture morfosintattiche fondamentali, sistema verbale completo, preposizioni e connettori logici, lessico ad alta frequenza, comprensione di brevi testi e tecniche di completamento (gap-fill e cloze test). Una sezione ad alto impatto nel TOLC-I (30 quesiti in 15 minuti, livelli QCER A1–B1), dove riconoscimento rapido delle strutture, gestione dei falsi amici e analisi lucida dei distrattori determinano il punteggio.",
  storageKey: "tolc_i_05_inglese_progress_v1",
  modules: [
    {
      id: "m1",
      number: 1,
      title: "Struttura della frase, determinanti e pronomi",
      description:
        "Architettura sintattica della frase inglese, ordine SVOMPT, uso degli ausiliari, sistema pronominale e aggettivale, articoli, sostantivi numerabili/non numerabili e quantificatori essenziali.",
      lessons: [
        {
          id: "m1-01",
          code: "1.1",
          moduleId: "m1",
          title: "Comprensione di frasi e strutture grammaticali: ordine SVO, ausiliari e forme interrogativo-negative",
          subtitle: "Sequenza SVOMPT, ausiliari be/have/do e do-support, domande dirette e Wh-, subject vs object questions, question tags e soggetti espletivi.",
          subtopics: [
            "Ordine SVO e sequenza SVOMPT",
            "Ausiliari be, have, do e do-support",
            "Frasi negative, interrogative e Wh- questions",
            "Subject vs object questions e question tags",
            "There is/are e soggetto espletivo it"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: [],
          unlocks: ["m1-02", "m1-03", "m2-01", "m2-03"],
          status: "completed"
        },
        {
          id: "m1-02",
          code: "1.2",
          moduleId: "m1",
          title: "Pronomi e aggettivi: personali, possessivi, dimostrativi, relativi e comparativi",
          subtitle: "Sistema dei pronomi personali, possessivi, riflessivi e indefiniti; frasi relative e omissione del pronome; ordine degli aggettivi, forme in -ed/-ing e gradi di comparazione.",
          subtopics: [
            "Pronomi personali, possessivi e riflessivi",
            "Dimostrativi e indefiniti (some/any/no)",
            "Pronomi relativi (who, which, that, whose, omissione)",
            "Ordine degli aggettivi e forme in -ed/-ing",
            "Comparativi e superlativi regolari e irregolari"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m1-03", "m2-03", "m3-01"],
          status: "completed"
        },
        {
          id: "m1-03",
          code: "1.3",
          moduleId: "m1",
          title: "Articoli, sostantivi numerabili/non numerabili e quantificatori",
          subtitle: "Scelta tra a/an, the e articolo zero; falsi plurali e sostantivi uncountable; genitivo sassone vs of; uso di much/many/a lot of, few/little, too/enough e so/such.",
          subtopics: [
            "Articoli a/an, the e articolo zero (Ø)",
            "Countable vs uncountable nouns (falsi plurali)",
            "Genitivo sassone ('s) vs struttura con of",
            "Quantificatori (much/many/a lot of, few/little)",
            "Too, enough, so e such"
          ],
          estimatedMinutes: 40,
          isIntegration: true,
          prerequisites: ["m1-01", "m1-02"],
          unlocks: ["m3-01", "m3-02", "m4-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m2",
      number: 2,
      title: "Sistema verbale inglese: tempi, modali e strutture complesse",
      description:
        "Padronanza completa dell'aspetto verbale inglese dal presente al passato, forme del futuro, verb patterns (-ing vs to-infinitive), periodo ipotetico, verbi modali, passivo e discorso indiretto.",
      lessons: [
        {
          id: "m2-01",
          code: "2.1",
          moduleId: "m2",
          title: "Tempi verbali del presente e del passato",
          subtitle: "Contrasto aspectuale Simple vs Continuous, stative verbs, Present Perfect vs Past Simple, duration form con since/for, Past Perfect e abitudini passate (used to/would).",
          subtopics: [
            "Present Simple vs Present Continuous e stative verbs",
            "Past Simple vs Past Continuous e verbi irregolari",
            "Present Perfect Simple vs Past Simple",
            "Present Perfect Continuous e duration form (since/for)",
            "Past Perfect e abitudini passate (used to / would)"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-01"],
          unlocks: ["m2-02", "m2-03", "m4-01"],
          status: "completed"
        },
        {
          id: "m2-02",
          code: "2.2",
          moduleId: "m2",
          title: "Tempi del futuro, verb patterns (-ing / to-infinitive) e periodo ipotetico",
          subtitle: "Sfumature di will, be going to, Present Continuous e Present Simple; time clauses al presente; gerundio vs infinito; Zero/First/Second/Third Conditional, unless, in case e wish.",
          subtopics: [
            "Futuro: will, be going to, Present Continuous e Present Simple",
            "Time clauses con valore futuro (when, until, as soon as)",
            "Gerundio (-ing) vs infinito (to + V) dopo verbi frequenti",
            "Periodo ipotetico: Zero, First, Second e Third Conditional",
            "Unless, in case e strutture con wish"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-01"],
          unlocks: ["m2-03", "m3-01", "m4-01"],
          status: "completed"
        },
        {
          id: "m2-03",
          code: "2.3",
          moduleId: "m2",
          title: "Verbi modali, forma passiva e discorso indiretto essenziale",
          subtitle: "Abilità, permesso, obbligo, divieto e deduzione logica con i modali; costruzione della forma passiva nei tempi principali; backshift dei tempi e trasformazione dei deittici nel discorso indiretto.",
          subtopics: [
            "Abilità, permesso e richiesta (can, could, be able to, may)",
            "Obbligo, divieto e consiglio (must, have to, mustn't, don't have to, should)",
            "Deduzione logica (must, might, can't)",
            "Forma passiva nei tempi principali e complemento d'agente",
            "Discorso indiretto: backshift dei tempi e deittici"
          ],
          estimatedMinutes: 45,
          isIntegration: true,
          prerequisites: ["m1-01", "m1-02", "m2-01", "m2-02"],
          unlocks: ["m4-01", "m4-02", "m4-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m3",
      number: 3,
      title: "Connettori, preposizioni e lessico d'uso comune",
      description:
        "Uso preciso delle preposizioni di tempo, luogo, movimento e dipendenti, padronanza delle congiunzioni e dei connettori logici, strategie lessicali su word formation, collocazioni, phrasal verbs e false friends.",
      lessons: [
        {
          id: "m3-01",
          code: "3.1",
          moduleId: "m3",
          title: "Preposizioni di tempo, luogo, movimento e preposizioni dipendenti",
          subtitle: "Criteri spaziali e temporali per in/on/at, distinzioni by/until/during/for/since e through/across/along, reggenze preposizionali fisse e verbi transitivi senza preposizione.",
          subtopics: [
            "Preposizioni di tempo (in, on, at, by, until, during, for, since)",
            "Preposizioni di luogo (in, on, at, between/among, above/over)",
            "Preposizioni di movimento (to, into, onto, through, across, along)",
            "Verbi e aggettivi con preposizione fissa",
            "Verbi transitivi inglesi senza preposizione (enter, discuss, marry)"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m1-02", "m1-03", "m2-02"],
          unlocks: ["m3-02", "m3-03", "m4-03"],
          status: "completed"
        },
        {
          id: "m3-02",
          code: "3.2",
          moduleId: "m3",
          title: "Congiunzioni, connettori logici e coesione della frase",
          subtitle: "Congiunzioni coordinanti (FANBOYS) e correlative, contrasto e concessione, causa ed effetto, finalità e condizione, vincoli sintattici tra congiunzione, preposizione e avverbio connettivo.",
          subtopics: [
            "Congiunzioni coordinanti (FANBOYS) e correlative",
            "Contrasto e concessione (although vs despite/in spite of, however)",
            "Causa ed effetto (because vs because of, so, therefore)",
            "Finalità e condizione (to, in order to, so that, unless, as long as)",
            "Vincoli sintattici: congiunzione + clausola vs preposizione + sintagma"
          ],
          estimatedMinutes: 40,
          isIntegration: false,
          prerequisites: ["m1-03", "m3-01"],
          unlocks: ["m4-01", "m4-02", "m4-03"],
          status: "completed"
        },
        {
          id: "m3-03",
          code: "3.3",
          moduleId: "m3",
          title: "Comprensione del lessico di uso comune: collocazioni, phrasal verbs, word formation e false friends",
          subtitle: "Prefissi e suffissi derivazionali, collocazioni ad alta frequenza (make/do, say/tell, borrow/lend), phrasal verbs A2–B1, falsi amici più insidiosi e strategie di deduzione dal contesto.",
          subtopics: [
            "Formazione delle parole: prefissi e suffissi principali",
            "Collocazioni ad alta frequenza (make/do, say/tell, borrow/lend)",
            "Phrasal verbs essenziali A2–B1",
            "False friends italiano-inglese più insidiosi",
            "Deduzione lessicale dal contesto (context clues)"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m3-01"],
          unlocks: ["m4-01", "m4-02", "m4-03"],
          status: "completed"
        }
      ]
    },
    {
      id: "m4",
      number: 4,
      title: "Comprensione del testo e completamento nel TOLC-I",
      description:
        "Applicazione integrata delle competenze grammaticali e lessicali alla lettura rapida di brevi testi, all'individuazione delle informazioni principali tramite parafrasi e al completamento rigoroso di frasi e cloze test.",
      lessons: [
        {
          id: "m4-01",
          code: "4.1",
          moduleId: "m4",
          title: "Comprensione di brevi testi: struttura, tipologia testuale e lettura strategica",
          subtitle: "Riconoscimento di avvisi, email e brevi articoli; tecniche di skimming e scanning; analisi di scopo comunicativo, tono, coesione anaforica e ritmo d'esame.",
          subtopics: [
            "Tipologie testuali del TOLC-I (avvisi, email, brevi articoli)",
            "Skimming (idea globale) vs scanning (dettagli mirati)",
            "Scopo comunicativo, tono e destinatario",
            "Coesione testuale e riferimenti anaforici (it, they, this, such)",
            "Gestione del tempo (30 quesiti in 15 minuti)"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-01", "m2-02", "m2-03", "m3-02", "m3-03"],
          unlocks: ["m4-02", "m4-03"],
          status: "completed"
        },
        {
          id: "m4-02",
          code: "4.2",
          moduleId: "m4",
          title: "Individuazione delle informazioni principali: parafrasi, sinonimia e analisi dei distrattori",
          subtitle: "Distinzione tra topic sentence e dettagli secondari, riconoscimento della parafrasi, valore dei quantificatori e avverbi di frequenza, inferenze valide e trappole tipiche dei distrattori.",
          subtopics: [
            "Topic sentence vs dettagli secondari",
            "Parafrasi e sinonimia contestuale",
            "Quantificatori e modificatori di frequenza (all/most/some, always/often)",
            "Inferenza valida vs extrapolazione non supportata",
            "Anatomia dei distrattori TOLC-I (word-matching trap, inversioni)"
          ],
          estimatedMinutes: 45,
          isIntegration: false,
          prerequisites: ["m2-03", "m3-02", "m3-03", "m4-01"],
          unlocks: ["m4-03"],
          status: "completed"
        },
        {
          id: "m4-03",
          code: "4.3",
          moduleId: "m4",
          title: "Completamento di frasi e testi (gap-fill e cloze test): metodo integrato TOLC-I",
          subtitle: "Diagnosi grammaticale della lacuna per categoria (POS), scelte morfosintattiche e collocazionali, vincoli pre- e post-lacuna nei cloze test e protocollo decisionale in 4 passi.",
          subtopics: [
            "Diagnosi della lacuna per categoria grammaticale (POS)",
            "Completamento morfosintattico (tempi, modali, pronomi, preposizioni)",
            "Completamento lessicale e collocazionale",
            "Strategia sui cloze test (vincoli pre- e post-lacuna)",
            "Protocollo d'esame in 4 passi (30 secondi a quesito)"
          ],
          estimatedMinutes: 50,
          isIntegration: false,
          prerequisites: ["m1-03", "m2-03", "m3-01", "m3-02", "m3-03", "m4-01", "m4-02"],
          unlocks: [],
          status: "completed"
        }
      ]
    }
  ]
};
