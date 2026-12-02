"use strict";

/**
 * CALIBRO GIURIDICO — Dizionario Lessicale & Strutturale Anti-IA (3 Livelli)
 * Gira al 100% nel browser (0 token API) con normalizzazione tipografica (apostrofi curvi/spazi)
 * e mascheramento automatico di citazioni («...», “...”, "...") e parentesi bibliografiche [...].
 */

window.CALIBRO_DICTIONARY = {
    // LIVELLO 3 (Peso Alto -> Rosso immediato): residui da chatbot / copia-incolla non revisionato
    level3_chatbot: [
        { phrase: "come modello linguistico", category: "Residuo Chatbot" },
        { phrase: "in qualità di intelligenza artificiale", category: "Residuo Chatbot" },
        { phrase: "come intelligenza artificiale", category: "Residuo Chatbot" },
        { phrase: "non disponendo di informazioni aggiornate", category: "Residuo Chatbot" },
        { phrase: "sulla base delle informazioni disponibili", category: "Residuo Chatbot" },
        { phrase: "in base alle informazioni fornite", category: "Residuo Chatbot" },
        { phrase: "non posso garantire che", category: "Residuo Chatbot" },
        { phrase: "è importante verificare autonomamente", category: "Residuo Chatbot" },
        { phrase: "si consiglia di consultare le fonti ufficiali", category: "Residuo Chatbot" },
        { phrase: "ecco una possibile analisi", category: "Residuo Chatbot" },
        { phrase: "ecco una panoramica generale", category: "Residuo Chatbot" },
        { phrase: "di seguito trovi", category: "Residuo Chatbot" },
        { phrase: "spero che questa spiegazione sia utile", category: "Residuo Chatbot" },
        { phrase: "spero che quanto esposto possa esserti utile", category: "Residuo Chatbot" },
        { phrase: "naturalmente, è possibile approfondire ulteriormente", category: "Residuo Chatbot" },
        { phrase: "posso fornire ulteriori chiarimenti", category: "Residuo Chatbot" },
        { phrase: "se necessario, posso", category: "Residuo Chatbot" },
        { phrase: "tieni presente che", category: "Residuo Chatbot" },
        { phrase: "occorre precisare che questa è una sintesi generale", category: "Residuo Chatbot" },
        { phrase: "la risposta dipende dal contesto specifico", category: "Residuo Chatbot" },
        { phrase: "questa ricostruzione ha carattere generale", category: "Residuo Chatbot" },
        { phrase: "sarà necessario verificare la normativa vigente", category: "Residuo Chatbot" }
    ],

    // LIVELLO 2 FORTE (Peso 2 -> Rosso): riempitivi generici, enfasi gonfiata e cliché tipici LLM
    level2_strong: [
        // Generiche e riempitive (Cat. 10)
        { phrase: "in un mondo in continua evoluzione", category: "Riempitivo IA" },
        { phrase: "in un contesto sempre più complesso e dinamico", category: "Riempitivo IA" },
        { phrase: "in un panorama in costante evoluzione", category: "Riempitivo IA" },
        { phrase: "nell'attuale scenario giuridico", category: "Riempitivo IA" },
        { phrase: "nell'attuale contesto sociale", category: "Riempitivo IA" },
        { phrase: "in un'epoca caratterizzata da profondi cambiamenti", category: "Riempitivo IA" },
        { phrase: "alla luce delle trasformazioni della società contemporanea", category: "Riempitivo IA" },
        { phrase: "in un quadro sempre più articolato", category: "Riempitivo IA" },
        { phrase: "in un ambiente caratterizzato da continui mutamenti", category: "Riempitivo IA" },
        { phrase: "in un panorama normativo sempre più complesso", category: "Riempitivo IA" },
        { phrase: "alla luce delle sfide poste dalla società moderna", category: "Riempitivo IA" },
        { phrase: "si tratta di un fenomeno di crescente rilevanza", category: "Riempitivo IA" },
        { phrase: "si tratta di una tematica di grande attualità", category: "Riempitivo IA" },
        { phrase: "il tema assume una rilevanza sempre maggiore", category: "Riempitivo IA" },
        { phrase: "il fenomeno ha acquisito una crescente importanza", category: "Riempitivo IA" },
        { phrase: "il tema si colloca al centro del dibattito", category: "Riempitivo IA" },
        { phrase: "la questione continua a suscitare interesse", category: "Riempitivo IA" },
        { phrase: "rappresenta una sfida e un'opportunità", category: "Cliché IA" },

        // Enfasi non dimostrata (Cat. 3)
        { phrase: "è importante sottolineare che", category: "Enfasi IA" },
        { phrase: "è fondamentale sottolineare che", category: "Enfasi IA" },
        { phrase: "è essenziale evidenziare che", category: "Enfasi IA" },
        { phrase: "è importante evidenziare come", category: "Enfasi IA" },
        { phrase: "è fondamentale evidenziare come", category: "Enfasi IA" },
        { phrase: "è opportuno sottolineare che", category: "Enfasi IA" },
        { phrase: "è necessario evidenziare che", category: "Enfasi IA" },
        { phrase: "occorre sottolineare come", category: "Enfasi IA" },
        { phrase: "va sottolineato che", category: "Enfasi IA" },
        { phrase: "è importante ricordare che", category: "Enfasi IA" },
        { phrase: "non si può trascurare il fatto che", category: "Enfasi IA" },
        { phrase: "non può essere sottovalutato", category: "Enfasi IA" },
        { phrase: "è un aspetto di fondamentale importanza", category: "Enfasi IA" },
        { phrase: "assume un ruolo centrale", category: "Enfasi IA" },
        { phrase: "assume un ruolo fondamentale", category: "Enfasi IA" },
        { phrase: "riveste un'importanza cruciale", category: "Enfasi IA" },
        { phrase: "riveste un'importanza fondamentale", category: "Enfasi IA" },
        { phrase: "riveste un ruolo determinante", category: "Enfasi IA" },
        { phrase: "si tratta di un elemento imprescindibile", category: "Enfasi IA" },
        { phrase: "costituisce un elemento imprescindibile", category: "Enfasi IA" },
        { phrase: "costituisce un elemento chiave", category: "Enfasi IA" },
        { phrase: "si configura come un elemento centrale", category: "Enfasi IA" },
        { phrase: "si configura come una garanzia imprescindibile", category: "Enfasi IA" },
        { phrase: "rappresenta un presidio fondamentale", category: "Enfasi IA" },
        { phrase: "rappresenta uno strumento essenziale", category: "Enfasi IA" },
        { phrase: "rappresenta un passaggio fondamentale", category: "Enfasi IA" },
        { phrase: "rappresenta un importante punto di riferimento", category: "Enfasi IA" },
        { phrase: "è un profilo che non può essere trascurato", category: "Enfasi IA" },

        // Aperture e organizzazione da chatbot (Cat. 1 e 9)
        { phrase: "nel contesto attuale", category: "Apertura IA" },
        { phrase: "per comprendere appieno la questione", category: "Apertura IA" },
        { phrase: "al fine di comprendere meglio", category: "Apertura IA" },
        { phrase: "il presente capitolo si propone di analizzare", category: "Meta-struttura IA" },
        { phrase: "la presente trattazione intende approfondire", category: "Meta-struttura IA" },
        { phrase: "l'obiettivo del presente elaborato è quello di", category: "Meta-struttura IA" },
        { phrase: "di seguito verrà analizzato", category: "Meta-struttura IA" },
        { phrase: "di seguito si procederà all'analisi", category: "Meta-struttura IA" },
        { phrase: "nel presente paragrafo verrà esaminato", category: "Meta-struttura IA" },
        { phrase: "è utile fornire una panoramica generale", category: "Meta-struttura IA" },
        { phrase: "è opportuno offrire un quadro complessivo", category: "Meta-struttura IA" },

        // Schemi sintattici e conclusioni stereotipate (Cat. 7, 11, 13)
        { phrase: "si inserisce nel più ampio quadro", category: "Schema IA" },
        { phrase: "in un quadro di riferimento più ampio", category: "Schema IA" },
        { phrase: "tale analisi consente di evidenziare", category: "Schema IA" },
        { phrase: "tale impostazione consente di mettere in luce", category: "Schema IA" },
        { phrase: "l'analisi condotta ha consentito di evidenziare", category: "Conclusione IA" },
        { phrase: "le considerazioni svolte consentono di affermare", category: "Conclusione IA" },
        { phrase: "il percorso argomentativo seguito dimostra", category: "Conclusione IA" },
        { phrase: "il tema rimane comunque aperto a ulteriori riflessioni", category: "Conclusione IA" },
        { phrase: "tirando le somme", category: "Conclusione IA" },
        { phrase: "in ultima analisi", category: "Conclusione IA" },
        { phrase: "in definitiva, risulta evidente che", category: "Conclusione IA" },
        { phrase: "da tutto ciò emerge chiaramente", category: "Conclusione IA" },
        { phrase: "offre una chiave di lettura", category: "Formula IA" },
        { phrase: "fornisce una prospettiva interessante", category: "Formula IA" },
        { phrase: "permette di cogliere le peculiarità", category: "Formula IA" },
        { phrase: "consente di comprendere le dinamiche", category: "Formula IA" },
        { phrase: "contribuisce in maniera significativa", category: "Formula IA" },
        { phrase: "in maniera particolarmente evidente", category: "Formula IA" },
        { phrase: "in modo particolarmente rilevante", category: "Formula IA" }
    ],

    // LIVELLO 2 INTERMEDIO (Peso 1 -> Giallo se isolato, Rosso se cumulato): formule accademiche generiche
    level2_medium: [
        { phrase: "è opportuno innanzitutto precisare che", category: "Formula generica" },
        { phrase: "occorre preliminarmente evidenziare che", category: "Formula generica" },
        { phrase: "prima di procedere oltre, è necessario", category: "Formula generica" },
        { phrase: "si ritiene opportuno prendere le mosse da", category: "Formula generica" },
        { phrase: "è utile partire da una considerazione preliminare", category: "Formula generica" },
        { phrase: "il punto di partenza dell'analisi è rappresentato da", category: "Formula generica" },
        { phrase: "per inquadrare correttamente la questione", category: "Formula generica" },
        { phrase: "merita particolare attenzione", category: "Enfasi generica" },
        { phrase: "assume particolare rilevanza", category: "Enfasi generica" },
        { phrase: "è interessante osservare come", category: "Enfasi generica" },
        { phrase: "è significativo notare che", category: "Enfasi generica" },
        { phrase: "è innegabile che", category: "Asserzione valutativa" },
        { phrase: "è indubbio che", category: "Asserzione valutativa" },
        { phrase: "non vi è dubbio che", category: "Asserzione valutativa" },
        { phrase: "risulta evidente come", category: "Asserzione valutativa" },
        { phrase: "appare evidente che", category: "Asserzione valutativa" },
        { phrase: "in altre parole", category: "Riformulazione" },
        { phrase: "in altri termini", category: "Riformulazione" },
        { phrase: "detto altrimenti", category: "Riformulazione" },
        { phrase: "in termini più semplici", category: "Riformulazione" },
        { phrase: "in termini generali", category: "Riformulazione" },
        { phrase: "ciò significa che", category: "Riformulazione" },
        { phrase: "ciò equivale a dire che", category: "Riformulazione" },
        { phrase: "il concetto può essere ulteriormente chiarito", category: "Riformulazione" },
        { phrase: "tale considerazione consente di comprendere", category: "Riformulazione" },
        { phrase: "si tratta di una questione complessa", category: "Genericità" },
        { phrase: "la questione presenta molteplici profili", category: "Genericità" },
        { phrase: "la problematica si articola in diversi aspetti", category: "Genericità" },
        { phrase: "il tema presenta diversi livelli di complessità", category: "Genericità" },
        { phrase: "la questione non è priva di criticità", category: "Genericità" },
        { phrase: "la questione merita un'attenta riflessione", category: "Genericità" },
        { phrase: "occorre procedere a un'analisi più dettagliata", category: "Nominalizzazione" },
        { phrase: "occorre operare una distinzione tra", category: "Nominalizzazione" },
        { phrase: "si rende necessario un approfondimento", category: "Nominalizzazione" },
        { phrase: "è necessario trovare un equilibrio tra", category: "Bilanciamento generico" },
        { phrase: "la questione richiede un bilanciamento tra", category: "Bilanciamento generico" },
        { phrase: "entrambi gli aspetti devono essere considerati", category: "Bilanciamento generico" },
        { phrase: "si può dunque affermare che", category: "Conclusione generica" },
        { phrase: "è possibile concludere che", category: "Conclusione generica" },
        { phrase: "si può quindi concludere che", category: "Conclusione generica" },
        { phrase: "si delinea pertanto un quadro", category: "Conclusione generica" },
        { phrase: "il quadro complessivo delineato", category: "Conclusione generica" },
        { phrase: "da quanto analizzato si evince che", category: "Conclusione generica" },
        { phrase: "dall'analisi effettuata emerge che", category: "Conclusione generica" },
        { phrase: "in maniera significativa", category: "Avverbio vago" },
        { phrase: "in modo sostanziale", category: "Avverbio vago" },
        { phrase: "in una dimensione più ampia", category: "Formula vaga" },
        { phrase: "in una prospettiva più generale", category: "Formula vaga" },
        { phrase: "in una visione complessiva", category: "Formula vaga" },
        { phrase: "si pone come obiettivo principale", category: "Perifrasi" },
        { phrase: "risulta funzionale alla realizzazione", category: "Perifrasi" },
        { phrase: "assume una valenza determinante", category: "Enfasi generica" },
        { phrase: "assume una duplice funzione", category: "Schema ricorrente" }
    ],

    // LIVELLO 1 — TRANSIZIONI (Silenziose alla 1ª occorrenza; allarme solo se ripetute >=2x o >=3 nello stesso capoverso)
    level1_transitions: [
        "in primo luogo", "in secondo luogo", "in terzo luogo", "inoltre", "peraltro",
        "d'altro canto", "sotto altro profilo", "a tal riguardo", "a questo proposito",
        "in tale prospettiva", "in quest'ottica", "in questo senso", "in tale senso",
        "da questo punto di vista", "sotto questo aspetto", "per quanto concerne",
        "per quanto riguarda", "in relazione a", "con riferimento a", "a ciò si aggiunga che",
        "non meno importante è", "è altresì necessario considerare", "occorre inoltre considerare",
        "un ulteriore aspetto da considerare", "parallelamente", "contestualmente",
        "come già anticipato", "come si vedrà nel prosieguo", "alla luce di queste considerazioni",
        "alla luce di quanto sopra", "alla luce delle considerazioni svolte", "ciò posto",
        "premesso quanto sopra", "fermo restando quanto detto", "muovendo da tali premesse",
        "in conclusione", "in definitiva", "in sintesi", "in ultima istanza", "per completezza espositiva"
    ],

    // LIVELLO 1 — FORMULE GIURIDICHE LEGITTIME (Silenziose se usate 1 volta; allarme solo su abuso/ripetizione)
    level1_legal: [
        "sotto il profilo giuridico", "sotto il profilo sistematico", "sotto il profilo applicativo",
        "sotto il profilo sostanziale", "sotto il profilo processuale", "sotto il profilo ermeneutico",
        "sul piano normativo", "sul piano interpretativo", "sul piano applicativo",
        "il legislatore ha inteso", "la ratio della norma", "la ratio della disposizione",
        "la disposizione normativa in questione", "tale previsione normativa", "il dettato normativo",
        "in ossequio ai principi", "in conformità al dettato normativo", "alla luce del quadro normativo vigente",
        "nel quadro delineato dal legislatore", "il sistema normativo di riferimento", "la disciplina in esame",
        "la disposizione in commento", "il disposto normativo", "il tenore letterale",
        "in combinato disposto con", "in via interpretativa", "nel solco della tradizione giuridica",
        "l'assetto normativo", "la coerenza interna dell'ordinamento", "le esigenze di certezza del diritto",
        "il bilanciamento degli interessi contrapposti", "la finalità perseguita dal legislatore",
        "il legislatore ha voluto garantire", "risponde all'esigenza di", "trova il proprio fondamento nel principio",
        "costituisce uno dei principi cardine", "si pone quale strumento di tutela", "con riguardo alla fattispecie in esame",
        "si configura quale strumento di", "si traduce concretamente in", "si sostanzia nella",
        "si esplica mediante", "è direttamente riconducibile a", "trova concreta espressione in",
        "trova applicazione nell'ambito", "deve essere letto alla luce di", "deve essere letta alla luce di"
    ],

    // CONTROLLO "GIURISPRUDENZA / DOTTRINA FANTASMA" (scatta SOLO se manca un riferimento puntuale vicino)
    ghostCitationTriggers: [
        "secondo l'orientamento giurisprudenziale consolidato",
        "secondo un orientamento ormai prevalente",
        "la giurisprudenza ha più volte affermato",
        "la giurisprudenza ha avuto modo di precisare",
        "la giurisprudenza costante ha chiarito",
        "la giurisprudenza di legittimità ha ribadito",
        "secondo l'orientamento maggioritario",
        "parte della dottrina ritiene",
        "la dottrina maggioritaria sostiene",
        "la dottrina più autorevole ha evidenziato",
        "in dottrina si è osservato che",
        "come sostenuto da parte della dottrina",
        "il dibattito dottrinale si è concentrato",
        "il panorama giurisprudenziale"
    ]
};

// Normalizzazione tipografica uniforme (Google Docs usa apostrofi curvi ’ e spazi non-breaking)
window.normalizeForLegalScan = function (text) {
    return String(text || "")
        .replace(/[’‘`´]/g, "'")
        .replace(/\u00A0/g, " ")
        .replace(/\s+/g, " ")
        .toLowerCase();
};

// Maschera citazioni letterali («...», “...”, "...") e parentesi bibliografiche [...] per zero falsi positivi
window.maskProtectedSpans = function (plainText) {
    return String(plainText || "")
        .replace(/«[^»]*»/g, " [CIT] ")
        .replace(/“[^”]*”/g, " [CIT] ")
        .replace(/"[^"]*"/g, " [CIT] ")
        .replace(/\[[^\]]*\]/g, " [REF] ");
};

// Compila matcher a confine di parola (zero falsi positivi su sottostringhe parziali)
window.buildBoundaryRegex = function (phrase) {
    const norm = window.normalizeForLegalScan(phrase).trim();
    const escaped = norm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^|[^a-zàèéìòù0-9])${escaped}(?=$|[^a-zàèéìòù0-9])`, "g");
};