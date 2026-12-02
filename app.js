"use strict";

/**
 * CALIBRO GIURIDICO - Motore Client-Side
 * Include: Tokenizer Giuridico Italiano, Analizzatore Burstiness + WP:AISIGNS,
 * Normalizzatore Clipboard Google Docs, Scudo Caporali «...», Magic Link AES-GCM e Logcat.
 */

const STORAGE_KEYS = {
    PROVIDER: "cg_ai_provider_v2",
    API_KEY: "cg_gemini_api_key",
    PROVIDER_KEYS: "cg_provider_keys_v2",
    MODEL: "cg_gemini_model",
    CUSTOM_URL: "cg_custom_base_url_v2",
    CONFIG: "cg_domain_config_v1",
    EDITOR_HTML: "cg_autosave_html_v1",
    DRAFT_TEXT: "cg_autosave_draft_v2",
    SELECTED_CHAP: "cg_selected_chap_v1",
    LEFT_WIDTH: "cg_ui_left_width",
    SURGICAL_HEIGHT: "cg_ui_surgical_height"
};

const AI_PROVIDERS = {
    openrouter: {
        name: "OpenRouter ( Tutti i modelli :free )",
        baseUrl: "https://openrouter.ai/api/v1",
        helpHtml: `<strong>Chiave gratuita OpenRouter (senza carta):</strong> Vai su <a href="https://openrouter.ai/settings/keys" target="_blank" rel="noopener">openrouter.ai/settings/keys</a> &rarr; <strong>Create Key</strong> (lascia <em>Credit limit</em> VUOTO!) e incollala sotto. Se ricevi errore 404 privacy, attiva i modelli free su <a href="https://openrouter.ai/settings/privacy" target="_blank" rel="noopener">openrouter.ai/settings/privacy</a>.`,
        defaultModels: [
            "openrouter/free",
            "nvidia/nemotron-3-ultra-550b-a55b:free",
            "xingchen-agi/xing4.0-29b-a4b:free",
            "google/gemma-4-31b-it:free",
            "nvidia/nemotron-3.5-lightning:free"
        ]
    },
    gemini: {
        name: "Google Gemini",
        baseUrl: "https://generativelanguage.googleapis.com/v1beta",
        helpHtml: `<strong>Chiave gratuita Google AI Studio:</strong> Apri <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener">aistudio.google.com/app/apikey</a> &rarr; clicca <strong>Create API key</strong> e incollala qui sotto.`,
        defaultModels: [
            "gemini-2.5-flash",
            "gemini-2.0-flash"
        ]
    },
    groq: {
        name: "Groq Cloud (Qwen 3.8 + GPT-OSS Gratis)",
        baseUrl: "https://api.groq.com/openai/v1",
        helpHtml: `<strong>Qwen Gratis e Ultra-veloce su Groq (senza carta, 200k token/giorno):</strong> Apri <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com/keys</a> &rarr; crea una chiave <code>gsk_...</code> e seleziona <code>qwen/qwen3.8-27b</code>.`,
        defaultModels: [
            "qwen/qwen3.8-27b",
            "openai/gpt-oss-120b",
            "openai/gpt-oss-20b"
        ]
    },
    custom: {
        name: "Custom OpenAI-Compatible",
        baseUrl: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
        helpHtml: `<strong>Endpoint compatibile OpenAI:</strong> Puoi collegare Alibaba Cloud DashScope, DeepSeek diretto oppure Ollama locale (<code>http://localhost:11434/v1</code>).`,
        defaultModels: [
            "qwen-plus",
            "qwen2.5:14b"
        ]
    }
};

const RULE_PRESET_PACKS = {
    antiBurocratese: [
        "in ottemperanza a => usa 'secondo' o 'rispettando'",
        "ai sensi e per gli effetti => usa semplicemente 'ai sensi di'",
        "porre l'accento su => usa 'evidenziare' o vai dritto al punto",
        "avere luogo => usa 'avvenire' o 'svolgersi'",
        "in sede di => specifica direttamente la fase processuale",
        "trovare applicazione => usa 'applicarsi'"
    ],
    antiClichéLLM: [
        "un vero e proprio => elimina l'enfasi superflua",
        "non si può prescindere da => usa un verbo diretto attivo",
        "rappresenta la cartina di tornasole => evita metafore giornalistiche da IA",
        "due facce della stessa medaglia => evita cliché figurati",
        "un punto di svolta => evita drammatizzazione da LLM",
        "in un'ottica di => riformula con complemento diretto"
    ],
    stileTaruffo: [
        "è indubbio che => dimostra l'argomento senza asserirlo come ovvio",
        "apparire evidente come => elimina il pleonasmo",
        "a ben vedere => usa con estrema parsimonia",
        "sostanzialmente => elimina l'avverbio riempitivo",
        "in qualche modo => elimina l'indeterminatezza"
    ]
};

const DEFAULT_THESIS_CONFIG = {
    chapters: [
        {
            id: "cap1",
            title: "Cap. 1 — Sovranità statale, monopolio della forza e latitanza (Weber, Kelsen)",
            context: "Filosofia del diritto e sociologia politica. Autori chiave: Max Weber (monopolio della forza fisica legittima, potere legale-razionale), Hans Kelsen (Teoria pura del diritto, validità formale, Grundnorm), fenomeno mafioso e latitanza come sfida al controllo del territorio entro i limiti costituzionali."
        },
        {
            id: "cap2",
            title: "Cap. 2 — Intelligence, Polizia Giudiziaria e tecniche di ricerca latitanti",
            context: "Procedura penale e legislazione antimafia. Distinzione rigorosa tra attività informativa/preventiva (intelligence, L. 124/2007, art. 203 c.p.p.) e attività d'indagine della polizia giudiziaria. Operazioni sotto copertura (art. 9 L. 146/2006), giurisprudenza Corte EDU su agente provocatore vs agente infiltrato (Teixeira de Castro, Ramanauskas, Bannikova), intercettazioni (artt. 266-271 c.p.p.) e segreto investigativo (art. 329 c.p.p.)."
        },
        {
            id: "cap3",
            title: "Cap. 3 — Epistemologia giudiziaria, dato d'intelligence e prova (Taruffo, Ubertis)",
            context: "Epistemologia probatoria e diritto delle prove penali. Autori: Michele Taruffo, Giulio Ubertis, Paolo Tonini, Carlotta Conti, Novella Galantini. Passaggio dall'informazione investigativa alla prova processuale, legalità probatoria, sanzione di inutilizzabilità patologica e fisiologica (art. 191 c.p.p.), chiamata in correità e riscontri esterni individualizzanti (art. 192 commi 3 e 4 c.p.p.)."
        },
        {
            id: "cap4",
            title: "Cap. 4 — Giusto processo (Art. 111 Cost.) e garantismo penale (Ferrajoli)",
            context: "Diritto costituzionale e garantismo penale. Autori: Luigi Ferrajoli (Diritto e ragione), Gustavo Zagrebelsky. Contraddittorio nella formazione della prova (art. 111 Cost.), diritto di difesa (art. 24 Cost.), distinzione tra effettività materiale della cattura del latitante e legittimità democratica del processo."
        }
    ],
    freezeTerms: [
        "Grundnorm",
        "monopolio dell’uso legittimo della forza fisica",
        "monopolio della forza legittima",
        "polizia giudiziaria",
        "attività informativa",
        "operazioni sotto copertura",
        "agente provocatore",
        "inutilizzabilità",
        "art. 191 c.p.p.",
        "art. 192",
        "art. 203 c.p.p.",
        "art. 329 c.p.p.",
        "art. 416-bis c.p.",
        "art. 111 Cost.",
        "contraddittorio",
        "collaboratori di giustizia",
        "Teixeira de Castro",
        "Ramanauskas",
        "Bannikova"
    ],
    customBannedRules: [
        "delicato equilibrio => usa 'bilanciamento' o 'tensione tra'",
        "quadro complesso e articolato => indica direttamente gli elementi normativi",
        "alla luce di quanto esposto => elimina la transizione riassuntiva",
        "in tale prospettiva => evita se già usato nel paragrafo",
        "si configura quale => usa 'costituisce' o il verbo diretto 'è'",
        "emerge con chiarezza => mostra il dato senza commentarne l'evidenza",
        "sotto questo profilo => alterna o entra diretto col soggetto",
        "rappresenta un pilastro => evita metafore architettoniche da IA",
        "snodo cruciale => evita aggettivazione enfatica",
        "imprescindibile punto di riferimento => riduci l'enfasi valutativa",
        "operare una distinzione => usa 'distinguere'",
        "procedere alla verifica => usa 'verificare' o 'accertare'",
        "svolgere un'attività => specifica l'atto concreto"
    ]
};

const SAMPLE_CAP_1_1 = `<p><strong>1.1 Il monopolio della forza legittima e la sovranità statale: Weber e Kelsen</strong></p>
<p>Che cosa distingue il potere legittimo dalla mera capacità di imporsi? Questo rappresenta l'interrogativo fondamentale nella riflessione filosofico-giuridica sulla sovranità moderna e costituisce il filo conduttore dell'intero impianto speculativo del presente lavoro. Sotto il profilo empirico, la possibilità di orientare la condotta dei membri della collettività mediante la minaccia o l'impiego della violenza fisica costituisce fenomeno ricorrente delle dinamiche di potere: una banda armata, un'autorità carismatica o un sodalizio criminale radicati sul territorio possono infatti disporre di una forza coercitiva di fatto non meno efficace e temibile di quella esercitata dagli apparati pubblici. Eppure, l'esperienza dello Stato moderno si fonda sulla pretesa che la propria forza non sia riducibile a una nuda prevaricazione empirica.</p>
<p>Per comprendere la distinzione tra due prospettive teoriche, è necessario porre in essere un’analisi che faccia emergere la differenza e la complementarietà delle stesse nello studio sul potere statale. Da un lato, la sociologia politica di Max Weber consente di ricostruire le radici fenomenologiche del dominio, mettendo in luce le condizioni empiriche su cui si fondano l’obbedienza all'autorità e conseguentemente il riconoscimento collettivo della sua legittimità; dall'altro lato, la teoria pura del diritto di Hans Kelsen consente di esaminare il fondamento della validità giuridica degli atti coercitivi e la loro legittimità entro il perimetro dell'ordinamento. Queste due prospettive consentono così di chiarire il confine tra potere di fatto e potere giuridicamente legittimo.</p>
<p>Per approfondire la prima delle due prospettive, occorre partire dalla sociologia politica di Max Weber, che nella celebre conferenza del 1919 su “La politica come professione” elabora una definizione di Stato. Come osserva Weber, esso è «quella comunità di uomini che, all’interno di un determinato territorio [...], pretende per sé (con successo) il monopolio dell’uso legittimo della forza fisica».</p>`;

// Abbreviazioni giuridiche italiane che NON chiudono mai il periodo
const LEGAL_ABBREVIATIONS = [
    "art", "artt", "c.p", "c.p.p", "c.c", "c.p.c", "cost", "d.lgs", "d.l", "d.p.r",
    "l", "n", "nn", "sez", "un", "cass", "pen", "civ", "sent", "ord", "cap", "par",
    "pag", "pagg", "p", "pp", "op", "cit", "cfr", "v", "vedi", "ecc", "es", "dott",
    "prof", "avv", "all", "lett", "co", "comma", "ss", "segg", "ed", "vol", "c"
];

// Tassonomia estesa Anti-Pattern IA (WP:AISIGNS adattato all'italiano accademico/giuridico)
const AI_PATTERNS = [
    // 1. Nominalizzazioni burocratiche tipiche da LLM
    { regex: /\b(porre in essere|effettuare|condurre|svolgere|compiere)\s+un['’](analisi|indagine|riflessione|valutazione|disamina|verifica)\b/i, label: "Nominalizzazione pesante ('porre in essere/effettuare un'analisi' -> usa verbo diretto)", weight: 2 },
    { regex: /\b(operare|effettuare|tracciare)\s+una\s+(distinzione|demarcazione|differenziazione)\b/i, label: "Nominalizzazione ('operare una distinzione' -> 'distinguere')", weight: 1 },
    { regex: /\bprocedere\s+all['’](acquisizione|individuazione|esame|analisi|arresto)\b/i, label: "Burocratismo ('procedere all'acquisizione' -> usa verbo attivo)", weight: 1 },

    // 2. Aperture meta-didattiche e transizioni scolastiche (Spia #1 su Gemini/GPT)
    { regex: /\bper (comprendere|approfondire|esaminare|analizzare|cogliere)\b.{1,55}\b(è necessario|occorre|bisogna|appare opportuno|risulta indispensabile)\b/i, label: "Incipit meta-didattico da LLM ('Per comprendere... occorre')", weight: 2 },
    { regex: /\bprima di (addentrarci|esaminare|analizzare|procedere)\b/i, label: "Annuncio scolastico della struttura ('Prima di esaminare...')", weight: 1 },
    { regex: /\b(in altri termini|detto altrimenti),\s+se\b/i, label: "Riformulazione didascalica ('In altri termini, se...')", weight: 1 },

    // 3. Verbi ponte inflazionati e ripetitivi
    { regex: /\b(consente|consentono|permette|permettono)\s+di\b/gi, label: "Verbo ponte inflazionato ('consente/permette di')", weight: 1, countRepeat: true },
    { regex: /\b(costituisce|rappresenta|si configura come|si configura quale)\b/gi, label: "Copula astratta ripetuta ('costituisce/rappresenta/si configura')", weight: 1, countRepeat: true },
    { regex: /\b(assume|riveste)\s+un\s+(ruolo|rilievo|carattere|significato|valore)\s+(cruciale|fondamentale|centrale|determinante|primario|essenziale)\b/i, label: "Cliché valutativo IA ('riveste un ruolo cruciale/fondamentale')", weight: 2 },

    // 4. Enfasi gonfiata ("Puffery" / WP:AISIGNS)
    { regex: /\brappresenta l['’]interrogativo fondamentale\b|\bcostituisce il filo conduttore\b/i, label: "Enfasi programmatica tipica IA ('interrogativo fondamentale / filo conduttore')", weight: 1 },
    { regex: /\b(nel contesto odierno|nell['’]era contemporanea|nel panorama giuridico attuale)\b/i, label: "Cliché d'apertura generico IA", weight: 2 },
    { regex: /\b(è importante sottolineare|va sottolineato|merita di essere evidenziato|occorre evidenziare|non va dimenticato)\s+(che|come)\b/i, label: "Formula riempitiva IA ('è importante sottolineare che')", weight: 2 },
    { regex: /\b(in ultima analisi|in estrema sintesi|tirando le fila del discorso|in conclusione,\s+si può affermare)\b/i, label: "Chiusura riassuntiva stereotipata da fine paragrafo IA", weight: 2 },

    // 5. Parallelismi negativi e simmetrie binarie (WP:AISIGNS)
    { regex: /\bnon\s+(è|si\s+tratta|costituisce|rappresenta)\s+(soltanto|solo|meramente|unicamente)\b.{3,90}\b(ma|bensì)\s+(soprattutto|anche|piuttosto)\b/i, label: "Parallelismo negativo tipico IA ('non è soltanto X, ma soprattutto Y')", weight: 2 },
    { regex: /\bnon solo\b.{3,75}\bma anche\b/i, label: "Costrutto binario 'non solo... ma anche'", weight: 1 },
    { regex: /\bda un lato\b[\s\S]{8,240}\bdall['’]altro(\s+lato)?\b/i, label: "Simmetria binaria rigida 'Da un lato... dall'altro'", weight: 2 },
    { regex: /\bspaziando da\b.{3,60}\bfino a\b/i, label: "Falso intervallo retorico IA ('spaziando da X fino a Y')", weight: 2 },

    // 6. Gerundi esplicativi e commenti superficiali a fine periodo
    { regex: /,\s*(evidenziando|sottolineando|mettendo in luce|garantendo|dimostrando|contribuendo|favorendo|ponendo|assicurando|rivelando|confermando)\b[^.?!]{4,95}[.?!]$/i, label: "Gerundio esplicativo di coda (spia sintattica primaria LLM)", weight: 2 },

    // 7. Connettivi pesanti ad apertura automatica di frase
    { regex: /^(Inoltre|Tuttavia|Ciononostante|Pertanto|Di conseguenza|Al contempo|In particolare),\s+/i, label: "Connettivo telefonato a inizio periodo (abusato dagli LLM)", weight: 1 },

    // 8. Triplette simmetriche ("Regola del tre" compulsiva IA: X, Y e Z astratti)
    { regex: /\b(individuazione,\s+la\s+localizzazione\s+e\s+la\s+cattura|acquisizione,\s+l['’]utilizzabilità\s+e\s+la\s+valutazione|efficace,\s+tempestiv[oa]\s+e\s+\w+|chiar[oa],\s+precis[oa]\s+e\s+concordant[ei])\b/i, label: "Tripletta ritmica (verifica che non sia citazione testuale di norma)", weight: 1 }
];

// Costruisce una sintesi testuale compatta di TUTTE le regole (fisse + custom utente) da iniettare nei prompt Gemini
function buildBannedRulesPromptBlock() {
    const core = [
        '- VIETATO nominalizzare i verbi: mai "porre in essere/effettuare un\'analisi" (usa "analizzare"), mai "operare una distinzione" (usa "distinguere"), mai "procedere all\'acquisizione" (usa "acquisire").',
        '- VIETATO aprire i periodi con annunci didattici: mai "Per comprendere X occorre...", "Per approfondire Y bisogna...", "È importante sottolineare che...".',
        '- VIETATO abusare di verbi ponte deboli: banditi "consente di", "permette di", "si configura quale/come", "riveste un ruolo cruciale/fondamentale".',
        '- VIETATE simmetrie artificiali e parallelismi negativi: mai "Da un lato... dall\'altro", mai "non solo... ma anche", mai "non è soltanto X, ma soprattutto Y".',
        '- VIETATI i gerundi commentativi in coda alla frase (", evidenziando...", ", mettendo in luce...", ", garantendo così...").',
        '- VIETATI connettivi automatici ad inizio frase ("Inoltre,", "Tuttavia,", "Ciononostante,", "In ultima analisi,").'
    ];
    const custom = (state.config.customBannedRules || [])
        .map(r => r.trim())
        .filter(Boolean)
        .map(r => `- VIETATO usare: ${r}`);
    return [...core, ...custom].join("\n");
}

// STATO APPLICAZIONE
const state = {
    provider: "gemini",
    apiKey: "",
    providerKeys: {},
    customBaseUrl: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
    model: "AUTO",
    rankedModelsChain: [],
    modelCooldownUntil: {},
    lastUsedModel: "",
    config: JSON.parse(JSON.stringify(DEFAULT_THESIS_CONFIG)),
    selectedChapId: "cap1",
    editingChapId: "cap1",
    tempBannedRules: [],
    sentences: [],
    selectedSentenceIdx: null,
    activeFilter: "all",
    undoStack: [],
    redoStack: [],
    lastCommittedHtml: "",
    manualTypingTimer: null,
    isBusy: false
};

/* =========================================================================
   1. SISTEMA DIAGNOSTICO LOGCAT & TOAST
   ========================================================================= */
function logEvent(level, scope, message, detail = "") {
    const now = new Date().toTimeString().split(" ")[0];
    const line = `[${now}] [${level.toUpperCase()}] [${scope}] ${message}${detail ? " | " + detail : ""}`;
    const out = document.getElementById("logcatOutput");
    const lastMsg = document.getElementById("logcatLastMsg");
    if (out) {
        out.textContent += line + "\n";
        out.scrollTop = out.scrollHeight;
    }
    if (lastMsg) {
        lastMsg.textContent = `${scope}: ${message}`;
    }
    if (level === "error") {
        console.error(line);
    } else {
        console.log(line);
    }
}

function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = `toast toast-${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
        el.remove();
    }, 4200);
}

/* =========================================================================
   2. CRITTOGRAFIA MAGIC LINK (AES-GCM SU HTTPS + FALLBACK LOCALE)
   ========================================================================= */
function bytesToBase64Url(bytes) {
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(str) {
    let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
        out[i] = bin.charCodeAt(i);
    }
    return out;
}

async function encryptMagicPayload(plainObj, pin) {
    const enc = new TextEncoder();
    const rawData = enc.encode(JSON.stringify(plainObj));

    if (window.crypto && window.crypto.subtle) {
        const salt = window.crypto.getRandomValues(new Uint8Array(12));
        const iv = window.crypto.getRandomValues(new Uint8Array(12));
        const keyMaterial = await window.crypto.subtle.importKey(
            "raw", enc.encode(pin), { name: "PBKDF2" }, false, ["deriveKey"]
        );
        const aesKey = await window.crypto.subtle.deriveKey(
            { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
            keyMaterial,
            { name: "AES-GCM", length: 256 },
            false,
            ["encrypt"]
        );
        const cipherBuf = await window.crypto.subtle.encrypt({ name: "AES-GCM", iv }, aesKey, rawData);
        const cipherBytes = new Uint8Array(cipherBuf);
        const combined = new Uint8Array(1 + salt.length + iv.length + cipherBytes.length);
        combined[0] = 1; // v1 = WebCrypto AES-GCM
        combined.set(salt, 1);
        combined.set(iv, 13);
        combined.set(cipherBytes, 25);
        return bytesToBase64Url(combined);
    } else {
        logEvent("warn", "Crypto", "crypto.subtle non disponibile (apertura file://). Uso offuscamento fallback locale.");
        const pinBytes = enc.encode(pin + "_CG_SALT");
        const xored = new Uint8Array(rawData.length + 1);
        xored[0] = 2; // v2 = fallback locale
        for (let i = 0; i < rawData.length; i++) {
            xored[i + 1] = rawData[i] ^ pinBytes[i % pinBytes.length];
        }
        return bytesToBase64Url(xored);
    }
}

async function decryptMagicPayload(token, pin) {
    const bytes = base64UrlToBytes(token);
    const enc = new TextEncoder();
    const dec = new TextDecoder();
    const mode = bytes[0];

    if (mode === 1) {
        if (!window.crypto || !window.crypto.subtle) {
            throw new Error("Questo Magic Link richiede apertura su HTTPS o localhost per decifrare AES-GCM.");
        }
        const salt = bytes.slice(1, 13);
        const iv = bytes.slice(13, 25);
        const data = bytes.slice(25);
        const keyMaterial = await window.crypto.subtle.importKey(
            "raw", enc.encode(pin), { name: "PBKDF2" }, false, ["deriveKey"]
        );
        const aesKey = await window.crypto.subtle.deriveKey(
            { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
            keyMaterial,
            { name: "AES-GCM", length: 256 },
            false,
            ["decrypt"]
        );
        const plainBuf = await window.crypto.subtle.decrypt({ name: "AES-GCM", iv }, aesKey, data);
        return JSON.parse(dec.decode(plainBuf));
    } else if (mode === 2) {
        const pinBytes = enc.encode(pin + "_CG_SALT");
        const out = new Uint8Array(bytes.length - 1);
        for (let i = 1; i < bytes.length; i++) {
            out[i - 1] = bytes[i] ^ pinBytes[(i - 1) % pinBytes.length];
        }
        return JSON.parse(dec.decode(out));
    }
    throw new Error("Formato Magic Link non riconosciuto.");
}

/* =========================================================================
   3. NORMALIZZATORE CLIPBOARD PER GOOGLE DOCS (PRESERVA CORSIVI & APICI)
   ========================================================================= */
function sanitizePastedHtmlFromGDocs(rawHtml) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, "text/html");

    // Rimuove eventuali blocchi di testo delle note a piè di pagina accodati in automatico da Google Docs (#ftnt_ref) o Word (#_ftnref)
    let strippedFootnotes = 0;
    doc.querySelectorAll('a[href^="#ftnt_ref"], a[href^="#_ftnref"], a[href^="#cmnt_ref"]').forEach(backLink => {
        const block = backLink.closest("div, p, li") || backLink.parentElement;
        if (block) {
            block.remove();
            strippedFootnotes++;
        }
    });
    doc.querySelectorAll("hr").forEach(hr => hr.remove());
    if (strippedFootnotes > 0) {
        logEvent("info", "Clipboard", `Rimossi ${strippedFootnotes} testi di note a piè di pagina in coda (mantenuti gli apici nel periodo).`);
    }

    function cleanNode(node) {
        if (node.nodeType === Node.TEXT_NODE) {
            return document.createTextNode(node.nodeValue);
        }
        if (node.nodeType !== Node.ELEMENT_NODE) {
            return document.createDocumentFragment();
        }

        const tag = node.tagName.toLowerCase();
        if (["script", "style", "meta", "link", "svg"].includes(tag)) {
            return document.createDocumentFragment();
        }

        const styleAttr = (node.getAttribute("style") || "").toLowerCase();
        const isItalic = tag === "i" || tag === "em" || /font-style\s*:\s*italic/.test(styleAttr);
        const isBold = (tag === "b" && !node.id?.startsWith("docs-internal-guid")) ||
                       tag === "strong" ||
                       /font-weight\s*:\s*(bold|[6-9]00)/.test(styleAttr);
        const isSup = tag === "sup" || /vertical-align\s*:\s*super/.test(styleAttr);

        const frag = document.createDocumentFragment();
        for (const child of node.childNodes) {
            frag.appendChild(cleanNode(child));
        }

        let content = frag;
        if (isSup) {
            const sup = document.createElement("sup");
            sup.appendChild(content);
            content = sup;
        }
        if (isItalic) {
            const em = document.createElement("em");
            em.appendChild(content);
            content = em;
        }
        if (isBold) {
            const strong = document.createElement("strong");
            strong.appendChild(content);
            content = strong;
        }

        if (["p", "div", "li", "h1", "h2", "h3", "h4", "blockquote"].includes(tag)) {
            const p = document.createElement("p");
            p.appendChild(content);
            return p;
        }
        if (tag === "br") {
            return document.createElement("br");
        }
        return content;
    }

    const wrapper = document.createElement("div");
    for (const child of doc.body.childNodes) {
        wrapper.appendChild(cleanNode(child));
    }

    // Rimuove paragrafi completamente vuoti generati da Google Docs
    wrapper.querySelectorAll("p").forEach(p => {
        if (!p.textContent.trim()) p.remove();
    });

    if (!wrapper.querySelector("p") && wrapper.textContent.trim()) {
        const singleP = document.createElement("p");
        singleP.innerHTML = wrapper.innerHTML;
        return singleP.outerHTML;
    }
    return wrapper.innerHTML;
}

/* =========================================================================
   4. TOKENIZER GIURIDICO ITALIANO, ESCLUSIONE TITOLI & METRICHE REALI
   ========================================================================= */
function isHeadingLine(plainText, htmlText) {
    const clean = plainText.trim();
    if (!clean) return false;
    const words = clean.split(/\s+/).length;
    // Numerazione tipica indice tesi: "1.1 ...", "2.3.1 ...", "CAPITOLO I...", "CONCLUSIONE"
    if (/^((\d+\.)+\d*|\bCAPITOLO\s+[IVX0-9]+|\bINTRODUZIONE\b|\bCONCLUSIONE\b|\bBIBLIOGRAFIA\b)/i.test(clean) && words <= 24 && !/[.?!]$/.test(clean)) {
        return true;
    }
    // Paragrafo breve interamente in grassetto senza punto finale
    if (words <= 18 && !/[.?!]$/.test(clean) && /^<(strong|b)>[\s\S]+<\/(strong|b)>$/i.test(htmlText.trim())) {
        return true;
    }
    return false;
}

function splitLegalItalianSentences(htmlParagraphs) {
    const results = [];
    const abbrPattern = new RegExp(`\\b(${LEGAL_ABBREVIATIONS.join("|")})\\.$`, "i");

    htmlParagraphs.forEach((pEl, pIdx) => {
        const html = pEl.innerHTML.trim();
        if (!html) return;
        const fullPlain = stripHtml(html).replace(/\s+/g, " ").trim();
        if (!fullPlain) return;

        if (isHeadingLine(fullPlain, html)) {
            results.push({
                pIdx,
                html,
                plain: fullPlain,
                wordCount: fullPlain.split(/\s+/).filter(Boolean).length,
                flags: ["Titolo / Intestazione — escluso dal calcolo del ritmo"],
                risk: "heading",
                isHeading: true
            });
            return;
        }

        let inTag = false;
        let inCaporali = 0;
        let inBrackets = 0;
        let inParens = 0;
        let currentChunk = "";
        const rawChunks = [];

        for (let i = 0; i < html.length; i++) {
            const ch = html[i];
            currentChunk += ch;

            if (ch === "<") inTag = true;
            else if (ch === ">") inTag = false;
            else if (!inTag) {
                if (ch === "«") inCaporali++;
                else if (ch === "»" && inCaporali > 0) inCaporali--;
                else if (ch === "[") inBrackets++;
                else if (ch === "]" && inBrackets > 0) inBrackets--;
                else if (ch === "(") inParens++;
                else if (ch === ")" && inParens > 0) inParens--;

                if ((ch === "." || ch === "?" || ch === "!") && inCaporali === 0 && inBrackets === 0 && inParens === 0) {
                    const plainSoFar = stripHtml(currentChunk).trim();
                    const isAbbr = ch === "." && abbrPattern.test(plainSoFar);
                    // Evita spezzature su iniziali di autori puntate (es. "H. Kelsen", "M. Taruffo")
                    const isInitial = ch === "." && /(?:^|[\s(«"“\[])[A-ZÀÈÉÌÒÙ]\.$/.test(plainSoFar);
                    const isEllipsis = ch === "." && (html[i + 1] === "." || html[i - 1] === ".");
                    const isSectionNum = ch === "." && /^\d+$/.test(plainSoFar);

                    if (!isAbbr && !isInitial && !isEllipsis && !isSectionNum) {
                        // Se subito dopo il punto c'è un richiamo di nota (es. .<sup>1</sup>, .¹, .[12]), lo ingloba nella frase corrente!
                        const restHtml = html.slice(i + 1);
                        const trailingNote = restHtml.match(/^(?:<sup\b[^>]*>[\s\S]*?<\/sup>|[¹²³⁴⁵⁶⁷⁸⁹⁰]+|\[\d{1,3}\])/i);
                        const offsetAfterNote = trailingNote ? trailingNote[0].length : 0;
                        const nextPlainChar = stripHtml(restHtml.slice(offsetAfterNote, offsetAfterNote + 30)).trim()[0] || "";

                        if (!nextPlainChar || /[A-ZÀÈÉÌÒÙ«"“0-9\[]/.test(nextPlainChar)) {
                            if (trailingNote) {
                                currentChunk += trailingNote[0];
                                i += offsetAfterNote;
                            }
                            rawChunks.push(currentChunk.trim());
                            currentChunk = "";
                        }
                    }
                }
            }
        }
        if (currentChunk.trim()) {
            rawChunks.push(currentChunk.trim());
        }

        rawChunks.forEach(chunkHtml => {
            const plain = stripHtml(chunkHtml).replace(/\s+/g, " ").trim();
            if (!plain) return;
            const words = plain.split(/\s+/).filter(Boolean);
            results.push({
                pIdx,
                html: chunkHtml,
                plain,
                wordCount: words.length,
                flags: [],
                risk: "low",
                isHeading: false
            });
        });
    });

    return evaluateSentencesRisk(results);
}

function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || "";
}

function hasConcreteLegalAnchor(plainText, htmlText) {
    // Riconosce citazioni bibliografiche, articoli, leggi, sentenze, anni o richiami di nota <sup>
    if (/<sup\b/i.test(String(htmlText || ""))) return true;
    const anchorRegex = /\b(artt?\.|c\.p\.p?\.|c\.c\.|c\.p\.c\.|cost\.|cass\.|corte\s+(cost|edu|cass)|sez\.\s*un\.|d\.lgs\.?|d\.l\.|legge\s+\d|l\.\s*\d|n\.\s*\d+|sent\.|op\.\s*cit\.|cfr\.|par\.|pagg?\.|pp\.)|\[\s*[^\]]{3,}\]|\([A-ZÀÈÉÌÒÙ][a-zàèéìòù]+,\s*(19|20)\d{2}\)|\b(19|20)\d{2}\b/i;
    return anchorRegex.test(String(plainText || ""));
}

function scanSingleTextForAiFlags(plainText) {
    const masked = window.maskProtectedSpans ? window.maskProtectedSpans(plainText) : plainText.replace(/«[^»]*»/g, " [CIT] ");
    const normText = window.normalizeForLegalScan ? window.normalizeForLegalScan(masked) : masked.toLowerCase();
    const found = [];
    const seenLabels = new Set();

    const pushFlag = (label, weight) => {
        if (!seenLabels.has(label)) {
            seenLabels.add(label);
            found.push({ label, weight });
        }
    };

    // 1. Pattern strutturali Regex (gerundi di coda, parallelismi, nominalizzazioni)
    AI_PATTERNS.forEach(pat => {
        if (!pat.countRepeat && pat.regex.test(masked)) {
            pushFlag(pat.label, pat.weight);
        }
    });

    // 2. Dizionario strutturato 3 Livelli (Livello 3 Chatbot + Livello 2 Forte/Medio)
    const dict = window.CALIBRO_DICTIONARY;
    if (dict && window.buildBoundaryRegex) {
        (dict.level3_chatbot || []).forEach(item => {
            if (window.buildBoundaryRegex(item.phrase).test(normText)) {
                pushFlag(`[Liv.3 ${item.category}] "${item.phrase}" (rimuovi subito!)`, 3);
            }
        });

        (dict.level2_strong || []).forEach(item => {
            if (window.buildBoundaryRegex(item.phrase).test(normText)) {
                pushFlag(`[Liv.2 ${item.category}] "${item.phrase}"`, 2);
            }
        });

        (dict.level2_medium || []).forEach(item => {
            if (window.buildBoundaryRegex(item.phrase).test(normText)) {
                pushFlag(`[Liv.2 ${item.category}] "${item.phrase}"`, 1);
            }
        });
    }

    // 3. Regole personalizzate aggiunte dall'utente nel modale Dominio
    (state.config.customBannedRules || []).forEach(ruleStr => {
        const parts = ruleStr.split("=>");
        const phrase = (parts[0] || "").trim();
        const hint = (parts[1] || "").trim();
        if (phrase.length >= 3) {
            const normPhrase = window.normalizeForLegalScan ? window.normalizeForLegalScan(phrase) : phrase.toLowerCase();
            if (normText.includes(normPhrase)) {
                pushFlag(`Regola personalizzata ("${phrase}"${hint ? " -> " + hint : ""})`, 2);
            }
        }
    });

    return found;
}

function evaluateSentencesRisk(sentences) {
    const proseSentences = sentences.filter(s => !s.isHeading);
    const dict = window.CALIBRO_DICTIONARY;
    const normHelper = window.normalizeForLegalScan || (t => String(t || "").toLowerCase());
    const maskHelper = window.maskProtectedSpans || (t => String(t || "").replace(/«[^»]*»/g, " [CIT] "));

    // Pre-calcolo frequenze globali e per capoverso delle formule di LIVELLO 1 (silenziose se usate 1 sola volta)
    const level1AllPhrases = dict
        ? [
            ...(dict.level1_transitions || []).map(p => ({ phrase: p, group: "transizione" })),
            ...(dict.level1_legal || []).map(p => ({ phrase: p, group: "formula giuridica" }))
        ]
        : [];

    const level1GlobalCounts = {};
    const paraLevel1Total = {};
    const sentenceLevel1Hits = proseSentences.map(() => []);

    if (level1AllPhrases.length && window.buildBoundaryRegex) {
        const compiledL1 = level1AllPhrases.map(item => ({
            ...item,
            regex: window.buildBoundaryRegex(item.phrase)
        }));

        proseSentences.forEach((s, idx) => {
            const normClean = normHelper(maskHelper(s.plain));
            compiledL1.forEach(item => {
                item.regex.lastIndex = 0;
                const matches = normClean.match(item.regex);
                if (matches && matches.length) {
                    level1GlobalCounts[item.phrase] = (level1GlobalCounts[item.phrase] || 0) + matches.length;
                    paraLevel1Total[s.pIdx] = (paraLevel1Total[s.pIdx] || 0) + matches.length;
                    sentenceLevel1Hits[idx].push(item);
                }
            });
        });
    }

    // Valutazione finale periodo per periodo
    for (let p = 0; p < proseSentences.length; p++) {
        const s = proseSentences[p];
        let score = 0;
        const textOutsideQuotes = maskHelper(s.plain);
        const normOutsideQuotes = normHelper(textOutsideQuotes);

        // 1. Pattern strutturali + Livello 3 + Livello 2 + Regole custom
        const directHits = scanSingleTextForAiFlags(s.plain);
        directHits.forEach(hit => {
            s.flags.push(hit.label);
            score += hit.weight;
        });

        // 2. Livello 1 (Transizioni & Formule giuridiche): scatta SOLO se ripetuta >=2x nel testo O >=3 nel capoverso
        const hitsL1 = sentenceLevel1Hits[p] || [];
        hitsL1.forEach(item => {
            const totalOccurrences = level1GlobalCounts[item.phrase] || 0;
            if (totalOccurrences >= 2) {
                s.flags.push(`[Liv.1 Ripetizione ${totalOccurrences}x] ${item.group}: "${item.phrase}"`);
                score += totalOccurrences >= 3 ? 2 : 1;
            }
        });
        if (hitsL1.length > 0 && (paraLevel1Total[s.pIdx] || 0) >= 3 && !hitsL1.some(i => (level1GlobalCounts[i.phrase] || 0) >= 2)) {
            s.flags.push(`[Liv.1 Densità capoverso] ${paraLevel1Total[s.pIdx]} formule standard accumulate nello stesso paragrafo`);
            score += 1;
        }

        // 3. Controllo "Giurisprudenza / Dottrina Fantasma" (priva di citazione puntuale nella frase o in quella successiva)
        if (dict?.ghostCitationTriggers && window.buildBoundaryRegex) {
            const matchedGhost = dict.ghostCitationTriggers.find(tr => window.buildBoundaryRegex(tr).test(normOutsideQuotes));
            if (matchedGhost) {
                const nextSamePara = (p < proseSentences.length - 1 && proseSentences[p + 1].pIdx === s.pIdx)
                    ? proseSentences[p + 1]
                    : null;
                const hasAnchorHere = hasConcreteLegalAnchor(s.plain, s.html);
                const hasAnchorNext = nextSamePara ? hasConcreteLegalAnchor(nextSamePara.plain, nextSamePara.html) : false;
                if (!hasAnchorHere && !hasAnchorNext) {
                    s.flags.push(`Richiamo generico senza fonte ("${matchedGhost}"): indica sentenza, articolo o autore`);
                    score += 1;
                }
            }
        }

        // 4. Ripetizioni ravvicinate verbi-ponte (es. "consente di", "costituisce")
        AI_PATTERNS.filter(pat => pat.countRepeat).forEach(pat => {
            if (textOutsideQuotes.match(pat.regex)) {
                const prev = p > 0 ? maskHelper(proseSentences[p - 1].plain) : "";
                const next = p < proseSentences.length - 1 ? maskHelper(proseSentences[p + 1].plain) : "";
                const windowMatches = ((prev + " " + textOutsideQuotes + " " + next).match(pat.regex) || []).length;
                if (windowMatches >= 2) {
                    s.flags.push(`Ripetizione ravvicinata (${windowMatches}x): ${pat.label}`);
                    score += 2;
                }
            }
        });

        // 5. Monotonia ritmica locale
        if (p >= 1 && p < proseSentences.length - 1) {
            const wPrev = proseSentences[p - 1].wordCount;
            const wCurr = s.wordCount;
            const wNext = proseSentences[p + 1].wordCount;
            if (wCurr >= 15 && Math.abs(wCurr - wPrev) <= 4 && Math.abs(wCurr - wNext) <= 4) {
                s.flags.push(`Blocco piatto: 3 periodi consecutivi di lunghezza simile (${wPrev}-${wCurr}-${wNext} parole)`);
                score += 2;
            }
        } else if (p >= 1) {
            const wPrev = proseSentences[p - 1].wordCount;
            if (s.wordCount >= 22 && Math.abs(s.wordCount - wPrev) <= 2) {
                s.flags.push(`Coppia simmetrica (${wPrev} e ${s.wordCount} parole): varia lunghezza`);
                score += 1;
            }
        }

        if (s.wordCount > 48) {
            s.flags.push(`Periodo molto esteso (${s.wordCount} parole): spezzarlo aiuta la naturalezza`);
            score += 1;
        }

        if (/\binfatti,\s+[^,]{2,25},\s+(è|sono|ha|hanno)\b/i.test(textOutsideQuotes)) {
            s.flags.push("Virgola tra soggetto e verbo (possibile refuso di revisione)");
            score += 1;
        }

        s.risk = score >= 2 ? "high" : score === 1 ? "medium" : "low";
    }
    return sentences;
}

function computeBurstiness(sentences) {
    const prose = sentences.filter(s => !s.isHeading);
    if (prose.length < 2) return 0;
    const counts = prose.map(s => s.wordCount);
    const mean = counts.reduce((a, b) => a + b, 0) / counts.length;
    // Smorziamo gli outlier estremi (>55 parole) per evitare che un solo periodone falsi la media di 5 frasi piatte
    const clamped = counts.map(c => Math.min(c, 52));
    const clampedMean = clamped.reduce((a, b) => a + b, 0) / clamped.length;
    const variance = clamped.reduce((acc, w) => acc + Math.pow(w - clampedMean, 2), 0) / clamped.length;

    // Calcola anche variazione sequenziale media |w[i] - w[i-1]|
    let adjDiffSum = 0;
    for (let i = 1; i < clamped.length; i++) {
        adjDiffSum += Math.abs(clamped[i] - clamped[i - 1]);
    }
    const adjMean = adjDiffSum / (clamped.length - 1);
    return (Math.sqrt(variance) * 0.65) + (adjMean * 0.35);
}

/* =========================================================================
   5. RENDERING UI, METRICHE & ROLLBACK SNAPSHOTS
   ========================================================================= */
function closeSurgicalDrawer() {
    document.getElementById("surgicalBox")?.classList.add("hidden");
    document.getElementById("hSplitter")?.classList.add("hidden");
    state.selectedSentenceIdx = null;
}

function commitManualTypingSnapshot() {
    if (state.manualTypingTimer) {
        clearTimeout(state.manualTypingTimer);
        state.manualTypingTimer = null;
    }
    const editor = document.getElementById("richEditor");
    if (!editor) return;
    const current = editor.innerHTML;
    if (current !== state.lastCommittedHtml) {
        const topUndo = state.undoStack[state.undoStack.length - 1];
        if (!topUndo || topUndo.html !== state.lastCommittedHtml) {
            state.undoStack.push({ html: state.lastCommittedHtml, label: "Digitazione manuale" });
            if (state.undoStack.length > 30) state.undoStack.shift();
        }
        state.redoStack = [];
        state.lastCommittedHtml = current;
        updateUndoUI();
    }
}

function pushUndoSnapshot(label = "Modifica testo") {
    const editor = document.getElementById("richEditor");
    if (!editor) return;

    // Se c'erano parole appena digitate a tastiera non ancora storicizzate, salvale prima
    if (state.manualTypingTimer) {
        commitManualTypingSnapshot();
    }

    const current = editor.innerHTML;
    const topUndo = state.undoStack[state.undoStack.length - 1];
    if (!topUndo || topUndo.html !== current) {
        state.undoStack.push({ html: current, label });
        if (state.undoStack.length > 30) state.undoStack.shift();
    }
    state.redoStack = [];
    updateUndoUI();
}

function performUndo() {
    const editor = document.getElementById("richEditor");
    if (!editor) return;

    if (state.manualTypingTimer || editor.innerHTML !== state.lastCommittedHtml) {
        commitManualTypingSnapshot();
    }
    if (!state.undoStack.length) return;

    const prevSnap = state.undoStack.pop();
    state.redoStack.push({ html: editor.innerHTML, label: prevSnap.label });
    if (state.redoStack.length > 30) state.redoStack.shift();

    editor.innerHTML = prevSnap.html;
    state.lastCommittedHtml = prevSnap.html;
    closeSurgicalDrawer();
    updateUndoUI();
    analyzeCurrentEditor();
    logEvent("info", "History", `Indietro applicato (${prevSnap.label})`);
    showToast(`Annullato: ${prevSnap.label}`, "info");
}

function performRedo() {
    const editor = document.getElementById("richEditor");
    if (!editor || !state.redoStack.length) return;

    const nextSnap = state.redoStack.pop();
    state.undoStack.push({ html: editor.innerHTML, label: nextSnap.label });
    if (state.undoStack.length > 30) state.undoStack.shift();

    editor.innerHTML = nextSnap.html;
    state.lastCommittedHtml = nextSnap.html;
    closeSurgicalDrawer();
    updateUndoUI();
    analyzeCurrentEditor();
    logEvent("info", "History", `Avanti applicato (${nextSnap.label})`);
    showToast(`Ripristinato: ${nextSnap.label}`, "info");
}

function updateUndoUI() {
    const btnUndo = document.getElementById("btnUndoSnapshot");
    const btnRedo = document.getElementById("btnRedoSnapshot");
    const undoCountEl = document.getElementById("undoCount");
    const redoCountEl = document.getElementById("redoCount");

    if (undoCountEl) undoCountEl.textContent = String(state.undoStack.length);
    if (redoCountEl) redoCountEl.textContent = String(state.redoStack.length);

    if (btnUndo) {
        btnUndo.disabled = state.undoStack.length === 0;
        const lastLabel = state.undoStack[state.undoStack.length - 1]?.label;
        btnUndo.title = lastLabel ? `Annulla: ${lastLabel} (Ctrl+Z)` : "Nessuna azione da annullare (Ctrl+Z)";
    }
    if (btnRedo) {
        btnRedo.disabled = state.redoStack.length === 0;
        const nextLabel = state.redoStack[state.redoStack.length - 1]?.label;
        btnRedo.title = nextLabel ? `Ripeti: ${nextLabel} (Ctrl+Y)` : "Nessuna azione da ripetere (Ctrl+Y)";
    }
}

function normalizeEditorParagraphs() {
    const editor = document.getElementById("richEditor");
    if (!editor.textContent.trim()) return [];

    const hasBlockChildren = Array.from(editor.children).some(el => el.tagName === "P" || el.tagName === "DIV");
    if (!hasBlockChildren) {
        const lines = editor.innerHTML.split(/<br\s*\/?>\s*<br\s*\/?>|\n\n+/);
        editor.innerHTML = lines.filter(l => l.trim()).map(l => `<p>${l.trim()}</p>`).join("");
    } else {
        Array.from(editor.children).forEach(child => {
            if (child.tagName === "DIV") {
                const p = document.createElement("p");
                p.innerHTML = child.innerHTML;
                child.replaceWith(p);
            }
        });
    }
    return Array.from(editor.querySelectorAll("p"));
}

function analyzeCurrentEditor() {
    const editor = document.getElementById("richEditor");
    localStorage.setItem(STORAGE_KEYS.EDITOR_HTML, editor.innerHTML);
    if (!state.manualTypingTimer) {
        state.lastCommittedHtml = editor.innerHTML;
    }

    const paragraphs = Array.from(editor.querySelectorAll("p"));
    const sourceNodes = paragraphs.length ? paragraphs : (editor.textContent.trim() ? [editor] : []);
    state.sentences = splitLegalItalianSentences(sourceNodes);

    const proseSentences = state.sentences.filter(s => !s.isHeading);
    const totalWords = proseSentences.reduce((sum, s) => sum + s.wordCount, 0);
    const burst = computeBurstiness(proseSentences);
    const totalFlags = proseSentences.reduce((sum, s) => sum + s.flags.length, 0);
    const protectedCount = editor.textContent.trim()
        ? protectQuotesWithTokens(editor.innerHTML).quotes.length
        : 0;

    document.getElementById("metricBurstiness").textContent = burst.toFixed(1);
    const bBadge = document.getElementById("badgeBurstiness");
    if (proseSentences.length < 2) {
        bBadge.textContent = "Min. 2 frasi";
        bBadge.className = "badge badge-neutral";
    } else if (burst >= 7.5) {
        bBadge.textContent = "Ottimo (Umano)";
        bBadge.className = "badge badge-good";
    } else if (burst >= 5.2) {
        bBadge.textContent = "Medio";
        bBadge.className = "badge badge-warn";
    } else {
        bBadge.textContent = "Piatto (Rischio IA)";
        bBadge.className = "badge badge-bad";
    }

    document.getElementById("metricClichés").textContent = String(totalFlags);
    const cBadge = document.getElementById("badgeClichés");
    if (proseSentences.length === 0) {
        cBadge.textContent = "Nessun testo";
        cBadge.className = "badge badge-neutral";
    } else if (totalFlags === 0) {
        cBadge.textContent = "Pulito";
        cBadge.className = "badge badge-good";
    } else if (totalFlags <= 2) {
        cBadge.textContent = "Poche spie";
        cBadge.className = "badge badge-warn";
    } else {
        cBadge.textContent = "Da rivedere";
        cBadge.className = "badge badge-bad";
    }

    document.getElementById("metricQuotes").textContent = String(protectedCount);
    document.getElementById("wordCountTotal").textContent = `${totalWords} parole (${proseSentences.length} periodi)`;

    renderRhythmBars();
    renderSentencesList();
}

function renderRhythmBars() {
    const container = document.getElementById("rhythmBarsContainer");
    container.innerHTML = "";
    const prose = state.sentences.filter(s => !s.isHeading);
    if (!prose.length) {
        container.innerHTML = `<span class="placeholder-hint">Incolla un paragrafo da Google Docs per visualizzare l'analisi ritmica...</span>`;
        return;
    }

    const maxW = Math.max(35, ...prose.map(s => s.wordCount));
    state.sentences.forEach((s, idx) => {
        if (s.isHeading) return; // Non inquina il grafico ritmico coi titoli
        const bar = document.createElement("div");
        const hPct = Math.max(28, Math.round((s.wordCount / maxW) * 100));
        bar.className = `rhythm-bar-item bar-${s.risk}`;
        bar.style.height = `${hPct}%`;
        bar.textContent = String(s.wordCount);
        bar.title = `Periodo #${idx + 1}: ${s.wordCount} parole`;
        bar.addEventListener("click", () => selectSentenceForSurgery(idx));
        container.appendChild(bar);
    });
}

function renderSentencesList() {
    const listEl = document.getElementById("sentencesList");
    if (!listEl) {
        logEvent("error", "DOM", "Elemento #sentencesList mancante o annidato male in index.html!");
        return;
    }
    const prose = state.sentences.filter(s => !s.isHeading);
    const highCount = prose.filter(s => s.risk === "high").length;
    const medCount = prose.filter(s => s.risk === "medium").length;

    document.getElementById("countAll").textContent = String(prose.length);
    document.getElementById("countHigh").textContent = String(highCount);
    document.getElementById("countMed").textContent = String(medCount);

    if (!state.sentences.length) {
        listEl.innerHTML = `
            <div class="empty-state">
                <p>Le frasi del tuo testo appariranno qui classificate per rischio IA:</p>
                <ul>
                    <li><span class="dot-inline red"></span> <strong>Rosso (Critica):</strong> Spie dirette da LLM, regole vietate o sequenza monotona.</li>
                    <li><span class="dot-inline yellow"></span> <strong>Giallo (Da variare):</strong> Simmetria o formula prevedibile.</li>
                    <li><span class="dot-inline green"></span> <strong>Verde (Naturale):</strong> Buon ritmo e struttura asciutta.</li>
                </ul>
            </div>`;
        return;
    }

    listEl.innerHTML = "";
    let proseCounter = 0;

    state.sentences.forEach((s, idx) => {
        if (s.isHeading) {
            if (state.activeFilter !== "all") return;
            const hCard = document.createElement("div");
            hCard.className = "sentence-card risk-heading";
            hCard.innerHTML = `
                <div class="sentence-meta">
                    <strong>Intestazione / Titolo (Escluso dal calcolo ritmo)</strong>
                    <span>${s.wordCount} parole</span>
                </div>
                <div class="sentence-text">${s.html}</div>
            `;
            listEl.appendChild(hCard);
            return;
        }

        proseCounter++;
        if (state.activeFilter === "high" && s.risk !== "high") return;
        if (state.activeFilter === "medium" && s.risk !== "medium") return;

        const card = document.createElement("div");
        card.dataset.sentenceIdx = String(idx);
        card.className = `sentence-card risk-${s.risk}${state.selectedSentenceIdx === idx ? " selected" : ""}`;
        const riskLabel = s.risk === "high" ? "Critica" : s.risk === "medium" ? "Da variare" : "Ritmo OK";

        const flagsHtml = s.flags.length
            ? `<div class="flag-tags">${s.flags.map(f => `<span class="flag-tag">${escapeHtml(f)}</span>`).join("")}</div>`
            : "";

        card.innerHTML = `
            <div class="sentence-meta">
                <strong>Periodo #${proseCounter} &bull; ${riskLabel}</strong>
                <span>${s.wordCount} parole</span>
            </div>
            <div class="sentence-text">${s.html}</div>
            ${flagsHtml}
        `;
        card.addEventListener("click", () => selectSentenceForSurgery(idx, false));
        listEl.appendChild(card);
    });
}

function escapeHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

/* =========================================================================
   6. SCUDO CITAZIONI + AUTO-DISCOVERY MODELLI & FALLBACK CHAIN AUTOMATICA
   ========================================================================= */
function protectQuotesWithTokens(htmlText) {
    const tokens = [];
    // Scansione singola da sinistra a destra: blinda «citazioni», <sup>apici</sup> / ¹²³ e [riferimenti bibliografici]
    const combinedRegex = /«[\s\S]*?»|<sup\b[^>]*>[\s\S]*?<\/sup>|[¹²³⁴⁵⁶⁷⁸⁹⁰]+|\[[^\]]{1,180}\]/gi;
    const masked = String(htmlText || "").replace(combinedRegex, (match) => {
        let prefix = "RIF";
        if (match.startsWith("«")) prefix = "CIT";
        else if (/^<sup/i.test(match) || /^[¹²³⁴⁵⁶⁷⁸⁹⁰]+$/.test(match)) prefix = "NOTA";
        const placeholder = `[[${prefix}_${tokens.length}]]`;
        tokens.push({ placeholder, original: match, type: prefix });
        return placeholder;
    });
    return { masked, quotes: tokens };
}

function findMissingProtectedTokens(rawVariantText, tokens) {
    const txt = String(rawVariantText || "");
    return (tokens || []).filter(t => t.placeholder && !txt.includes(t.placeholder));
}

function restoreQuotesFromTokens(text, tokens) {
    let restored = String(text || "");
    (tokens || []).forEach((item) => {
        if (typeof item === "string") return;
        restored = restored.split(item.placeholder).join(item.original);
    });
    return restored;
}

function checkFreezeListViolations(originalPlain, candidatePlain) {
    const missing = [];
    const origLower = originalPlain.toLowerCase();
    const candLower = candidatePlain.toLowerCase();

    state.config.freezeTerms.forEach(term => {
        const cleanTerm = term.trim();
        if (!cleanTerm) return;
        if (origLower.includes(cleanTerm.toLowerCase()) && !candLower.includes(cleanTerm.toLowerCase())) {
            missing.push(cleanTerm);
        }
    });
    return missing;
}

function extractRobustJson(rawText) {
    let cleaned = String(rawText || "").replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();

    try {
        return JSON.parse(cleaned);
    } catch (_) {
        const firstBrace = cleaned.indexOf("{");
        const lastBrace = cleaned.lastIndexOf("}");
        if (firstBrace !== -1 && lastBrace > firstBrace) {
            return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
        }
        throw new Error("Risposta JSON malformata dal modello.");
    }
}

// Classifica dal modello più capace al più leggero/veloce (escludendo modelli non testuali)
function scoreModelCapability(provider, modelId) {
    const id = String(modelId || "").toLowerCase();
    if (/tts|image|imagen|veo|vision|audio|whisper|embed|rerank|moderation|guard|robotics|computer-use|learnlm|aqa|customtools|live|native-audio/i.test(id)) {
        return -1;
    }

    if (provider === "gemini") {
        if (!id.startsWith("gemini-")) return -1;
        // Penalizza versioni deprecate 1.0 o preview instabili se esistono le stabili
        let score = 10;
        if (id.includes("2.5-pro")) score = 100;
        else if (id.includes("3-pro") || id.includes("3.1-pro")) score = 105;
        else if (id.includes("2.5-flash") && !id.includes("lite")) score = 88;
        else if (id.includes("3-flash")) score = 92;
        else if (id.includes("2.0-flash") && !id.includes("lite")) score = 72;
        else if (id.includes("2.5-flash-lite")) score = 60;
        else if (id.includes("2.0-flash-lite")) score = 50;
        else if (id.includes("1.5-pro")) score = 45;
        else if (id.includes("1.5-flash")) score = 35;

        if (id.includes("exp") || id.includes("preview")) score -= 6;
        return score;
    }

    if (provider === "openrouter") {
        if (id.includes("-vl")) return 5;
        if (id.includes("235b") || id.includes("550b") || id.includes("v3") || id.includes("r1")) return 95;
        if (id.includes("120b") || id.includes("72b") || id.includes("70b")) return 85;
        if (id.includes("32b") || id.includes("31b") || id.includes("29b") || id.includes("27b")) return 75;
        if (id === "openrouter/free") return 65;
        return 40;
    }

    if (provider === "groq") {
        if (id.includes("120b") || id.includes("70b")) return 95;
        if (id.includes("qwen") || id.includes("32b") || id.includes("27b")) return 85;
        if (id.includes("20b") || id.includes("8b")) return 60;
        return 40;
    }

    return 50;
}

async function discoverAndRankModels(forceRefresh = false) {
    if (!forceRefresh && state.rankedModelsChain.length > 0) {
        return state.rankedModelsChain;
    }

    const prov = state.provider;
    let discovered = [];

    try {
        if (prov === "gemini" && state.apiKey) {
            const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(state.apiKey)}`);
            if (res.ok) {
                const data = await res.json();
                discovered = (data.models || [])
                    .filter(m => (m.supportedGenerationMethods || []).includes("generateContent"))
                    .map(m => m.name.replace("models/", ""));
            }
        } else if (prov === "openrouter") {
            const res = await fetch("https://openrouter.ai/api/v1/models");
            if (res.ok) {
                const data = await res.json();
                discovered = (data.data || [])
                    .filter(m => {
                        const id = String(m.id || "");
                        const isFree = String(m.pricing?.prompt) === "0" && String(m.pricing?.completion) === "0";
                        return id === "openrouter/free" || id.endsWith(":free") || isFree;
                    })
                    .map(m => m.id);
            }
        } else if (prov === "groq" && state.apiKey) {
            const res = await fetch("https://api.groq.com/openai/v1/models", {
                headers: { "Authorization": `Bearer ${state.apiKey}` }
            });
            if (res.ok) {
                const data = await res.json();
                discovered = (data.data || []).map(m => m.id);
            }
        }
    } catch (err) {
        logEvent("warn", "ModelDiscovery", `Lista dinamica non raggiungibile (${err.message}), uso catena predefinita.`);
    }

    const scored = discovered
        .map(id => ({ id, score: scoreModelCapability(prov, id) }))
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score);

    // Deduplica e limita ai migliori 6 candidati per una cascata rapida
    const uniqueRanked = [];
    scored.forEach(item => {
        if (!uniqueRanked.includes(item.id)) uniqueRanked.push(item.id);
    });

    state.rankedModelsChain = uniqueRanked.length
        ? uniqueRanked.slice(0, 6)
        : [...(AI_PROVIDERS[prov]?.defaultModels || ["gemini-2.5-flash"])];

    logEvent("info", "FallbackChain", `Catena attiva [${prov}]: ${state.rankedModelsChain.join(" -> ")}`);
    return state.rankedModelsChain;
}

async function executeSingleModelRequest(modelId, systemInstruction, userPromptText, temperature) {
    const provider = state.provider;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 36000);
    const t0 = performance.now();

    try {
        if (provider === "gemini") {
            const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(state.apiKey)}`;
            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                signal: controller.signal,
                body: JSON.stringify({
                    systemInstruction: { parts: [{ text: systemInstruction }] },
                    contents: [{ role: "user", parts: [{ text: String(userPromptText) }] }],
                    generationConfig: {
                        temperature,
                        responseMimeType: "application/json"
                    }
                })
            });
            clearTimeout(timer);
            const elapsed = Math.round(performance.now() - t0);

            if (!res.ok) {
                const errTxt = await res.text();
                const err = new Error(`HTTP ${res.status} su ${modelId}`);
                err.status = res.status;
                err.detail = errTxt.slice(0, 180);
                throw err;
            }

            const data = await res.json();
            const usage = data?.usageMetadata?.totalTokenCount;
            const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
            const parsed = extractRobustJson(rawText);
            logEvent("info", "AI-Client", `OK [${modelId}] in ${elapsed}ms${usage ? ` (Token: ${usage})` : ""}`);
            return parsed;
        } else {
            const baseUrl = (provider === "custom" ? state.customBaseUrl : AI_PROVIDERS[provider].baseUrl).replace(/\/+$/, "");
            const headers = {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${state.apiKey}`
            };
            if (provider === "openrouter") {
                headers["HTTP-Referer"] = window.location.origin || "https://calibro-giuridico.app";
                headers["X-Title"] = "Calibro Giuridico Tesi";
            }

            const res = await fetch(`${baseUrl}/chat/completions`, {
                method: "POST",
                headers,
                signal: controller.signal,
                body: JSON.stringify({
                    model: modelId,
                    temperature,
                    messages: [
                        { role: "system", content: systemInstruction },
                        { role: "user", content: String(userPromptText) }
                    ]
                })
            });
            clearTimeout(timer);
            const elapsed = Math.round(performance.now() - t0);

            if (!res.ok) {
                const errTxt = await res.text();
                const err = new Error(`HTTP ${res.status} su ${modelId}`);
                err.status = res.status;
                err.detail = errTxt.slice(0, 180);
                throw err;
            }

            const data = await res.json();
            const usage = data?.usage?.total_tokens;
            const rawText = data?.choices?.[0]?.message?.content || "";
            const parsed = extractRobustJson(rawText);
            logEvent("info", "AI-Client", `OK [${modelId}] in ${elapsed}ms${usage ? ` (Token: ${usage})` : ""}`);
            return parsed;
        }
    } catch (err) {
        clearTimeout(timer);
        throw err;
    }
}

// Chiamata con Fallback Automatico dal modello migliore a scendere
async function callAiModelJson(systemInstruction, userPromptText, temperature = 0.48) {
    if (!state.apiKey && state.provider !== "custom") {
        openModal("modalSetup");
        throw new Error("Chiave API mancante. Clicca su 'Chiave IA / Magic Link' in alto a destra.");
    }

    let candidateChain = [];
    if (state.model === "AUTO" || !state.model) {
        const fullChain = await discoverAndRankModels(false);
        const now = Date.now();
        // Mette prima i modelli non in cooldown 429, poi eventualmente quelli scaduti come ultima risorsa
        const ready = fullChain.filter(m => (state.modelCooldownUntil[m] || 0) < now);
        const cooled = fullChain.filter(m => (state.modelCooldownUntil[m] || 0) >= now);
        candidateChain = [...ready, ...cooled];
    } else {
        candidateChain = [state.model];
    }

    let lastError = null;
    for (let i = 0; i < candidateChain.length; i++) {
        const candidateModel = candidateChain[i];
        try {
            logEvent("info", "FallbackRouter", `Tentativo ${i + 1}/${candidateChain.length} -> ${candidateModel}`);
            const result = await executeSingleModelRequest(candidateModel, systemInstruction, userPromptText, temperature);
            state.lastUsedModel = candidateModel;
            updateApiStatusUI(true);
            return result;
        } catch (err) {
            lastError = err;
            const status = err.status || 0;
            logEvent("warn", "FallbackRouter", `Fallito ${candidateModel} (${err.message})${err.detail ? " | " + err.detail : ""}`);

            // Se errore 401/403 di chiave invalida pura su Gemini, inutile provare altri modelli con la stessa chiave errata
            if (status === 401 || (status === 403 && String(err.detail || "").includes("API_KEY_INVALID"))) {
                throw new Error("Chiave API non valida o revocata. Verificala nelle impostazioni.");
            }

            // Se quota esaurita (429) o modello indisponibile (404/503), metti il modello in cooldown per 90s e passa subito al successivo!
            if (status === 429 || status === 503 || status === 404) {
                state.modelCooldownUntil[candidateModel] = Date.now() + 90000;
            }
        }
    }

    throw new Error(`Tutti i modelli disponibili hanno fallito (${lastError?.message || "errore di rete"}). Riprova tra qualche secondo.`);
}

// Distilla le regole anti-IA in modo sobrio (senza terrorizzare il modello spingendolo allo stile telegrafico)
function buildBalancedStyleRules() {
    const customSubset = (state.config.customBannedRules || []).slice(0, 14);
    const extraLine = customSubset.length
        ? `\n- Espressioni specifiche da evitare: ${customSubset.join(" | ")}.`
        : "";

    return `- PRIVILEGIA LA COESIONE LOGICA E LA FLUIDITÀ ACCADEMICA: il testo sostituito deve leggersi come parte organica dello stesso pensiero dell'autore, mai come una frase isolata o telegrafica.
- Evita formule meta-didattiche ("Per comprendere X occorre porre in essere un'analisi...", "È importante sottolineare che..."): entra nel merito dell'argomento con soggetti concreti e verbi precisi.
- Evita verbi-ponte ripetitivi ("consente di", "si configura quale", "riveste un ruolo cruciale") e gerundi commentativi a fine periodo (", evidenziando così...", ", garantendo...").
- Evita schemi rigidi da LLM ("Da un lato... dall'altro", "Non solo... ma anche").${extraLine}`;
}

/* =========================================================================
   7. CONTESTO ARGOMENTATIVO COMPLETO, 3 LIVELLI CALIBRATI & ARMONIZZATORE
   ========================================================================= */
function selectSentenceForSurgery(idx, scrollFromBar = true) {
    const s = state.sentences[idx];
    if (!s || s.isHeading) return;

    if (scrollFromBar && state.activeFilter !== "all" && s.risk !== state.activeFilter) {
        state.activeFilter = "all";
        document.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p.dataset.filter === "all"));
    }

    state.selectedSentenceIdx = idx;

    let prevPlain = "";
    for (let i = idx - 1; i >= 0; i--) {
        if (!state.sentences[i].isHeading) { prevPlain = state.sentences[i].plain; break; }
    }
    let nextPlain = "";
    for (let i = idx + 1; i < state.sentences.length; i++) {
        if (!state.sentences[i].isHeading) { nextPlain = state.sentences[i].plain; break; }
    }

    const proseNumber = state.sentences.slice(0, idx + 1).filter(x => !x.isHeading).length;
    const sameParaCount = state.sentences.filter(x => x.pIdx === s.pIdx && !x.isHeading).length;

    const box = document.getElementById("surgicalBox");
    const hSplit = document.getElementById("hSplitter");
    box.classList.remove("hidden");
    hSplit.classList.remove("hidden");

    document.getElementById("surgicalTitle").textContent =
        `Periodo #${proseNumber} (${s.wordCount} parole — capoverso da ${sameParaCount} periodi)`;

    const prevEl = document.getElementById("surgicalPrevContext");
    const nextEl = document.getElementById("surgicalNextContext");
    if (prevPlain) {
        prevEl.innerHTML = `<strong>&uarr; Prima:</strong> ${escapeHtml(prevPlain)}`;
        prevEl.classList.remove("hidden");
    } else {
        prevEl.classList.add("hidden");
    }

    document.getElementById("surgicalOriginal").innerHTML = s.html;

    if (nextPlain) {
        nextEl.innerHTML = `<strong>&darr; Dopo:</strong> ${escapeHtml(nextPlain)}`;
        nextEl.classList.remove("hidden");
    } else {
        nextEl.classList.add("hidden");
    }

    document.getElementById("surgicalFlags").innerHTML = s.flags.length
        ? s.flags.map(f => `<span class="flag-tag">${escapeHtml(f)}</span>`).join("")
        : `<span class="flag-tag">Nessun cliché critico: puoi rifinire coesione o passo ritmico</span>`;

    document.getElementById("logicalRoleBanner").classList.add("hidden");
    document.getElementById("variantsContainer").innerHTML = "";

    renderSentencesList();

    requestAnimationFrame(() => {
        const targetCard = document.querySelector(`.sentence-card[data-sentence-idx="${idx}"]`);
        if (targetCard) {
            targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
            targetCard.classList.add("flash-focus");
            setTimeout(() => targetCard.classList.remove("flash-focus"), 1100);
        }
        scrollEditorToParagraph(s.pIdx);
    });
}

function scrollEditorToParagraph(pIdx) {
    const editor = document.getElementById("richEditor");
    const paragraphs = editor.querySelectorAll("p");
    paragraphs.forEach(p => p.classList.remove("editor-active-highlight"));
    const targetP = paragraphs[pIdx];
    if (targetP) {
        targetP.scrollIntoView({ behavior: "smooth", block: "center" });
        targetP.classList.add("editor-active-highlight");
        setTimeout(() => targetP.classList.remove("editor-active-highlight"), 1800);
    }
}

// Costruisce la finestra di contesto ampia (capoverso precedente + capoverso corrente completo con <target>)
function buildRichArgumentContext(targetSentence) {
    const pIdx = targetSentence.pIdx;
    const prevParaSentences = state.sentences
        .filter(s => s.pIdx === pIdx - 1 && !s.isHeading)
        .map(s => s.plain)
        .join(" ");

    const currentParaMarked = state.sentences
        .filter(s => s.pIdx === pIdx)
        .map(s => (s === targetSentence ? `<target>${s.plain}</target>` : s.plain))
        .join(" ");

    return { prevParaSentences, currentParaMarked };
}

async function generateSurgicalVariants() {
    if (state.isBusy || state.selectedSentenceIdx === null) return;
    const idx = state.selectedSentenceIdx;
    const target = state.sentences[idx];
    if (!target || target.isHeading) return;

    const activeChap = state.config.chapters.find(c => c.id === state.selectedChapId) || state.config.chapters[0];
    const userNote = document.getElementById("inputSurgicalNote")?.value.trim() || "";
    const { masked, quotes } = protectQuotesWithTokens(target.html);
    const { prevParaSentences, currentParaMarked } = buildRichArgumentContext(target);

    // Frase immediatamente successiva per il controllo dei pronomi anaforici ("Tale...", "Essa...", "Quest'ultimo...")
    const nextSentenceObj = state.sentences.slice(idx + 1).find(s => !s.isHeading && s.pIdx === target.pIdx);
    const nextHookWarning = nextSentenceObj
        ? `ATTENZIONE ALL'AGGANCIAMENTO: La frase subito successiva (che NON verrà toccata) inizia così: "${nextSentenceObj.plain.slice(0, 95)}...". Assicurati che ogni tua variante prepari in modo naturale il soggetto, il genere grammaticale e i concetti richiamati da quella frase successiva!`
        : `Questa frase chiude il capoverso: dalle una cadenza conclusiva sobria e autorevole, senza riassuntini artificiali.`;

    const sysPrompt = `Sei un ordinario di Diritto e Filosofia del Diritto in un'università italiana, revisore scientifico di una tesi di laurea.
Il tuo obiettivo primario è PRESERVARE AL 100% IL SENSO FILOSOFICO-GIURIDICO E IL FILO LOGICO DEL DISCORSO, eliminando solo la meccanicità sintattica tipica dei testi generati da IA.

CONTESTO TESI E CAPITOLO: ${activeChap.title} — ${activeChap.context}
TERMINI TECNICI E RIFERIMENTI INTOCCABILI (se presenti nel <target>, DEVONO restare identici): ${state.config.freezeTerms.join(", ")}.

LINEE GUIDA DI STILE ACCADEMICO:
${buildBalancedStyleRules()}

VINCOLI TECNICI:
- Mantieni INTATTI eventuali riferimenti bibliografici (es. [H. Kelsen, op. cit., pp. 21-22]), token [[CIT_0]] e tag HTML <em>, <strong>, <sup>.
- Prima di scrivere le varianti, individua in "logical_role" (max 18 parole) qual è la funzione esatta di questo periodo nel ragionamento complessivo del paragrafo.
- Genera ESATTAMENTE 3 varianti calibrate su 3 gradi diversi di intervento:
  1) "Ritocco Conservativo": mantiene quasi intatta la struttura e le scelte lessicali dell'autore, limando solo i difetti segnalati.
  2) "Prosa Dottrinale Coesa": stile limpido da manuale/monografia giuridica italiana (es. Taruffo, Ferrajoli, Conti), con nessi logici espliciti e fluidi col resto del capoverso.
  3) "Variazione di Passo": modula il ritmo (es. articolando diversamente le proposizioni o dividendo in due periodi ben saldati tra loro, MAI telegrafici) per dare naturalezza umana.

Rispondi ESCLUSIVAMENTE con JSON puro:
{
  "logical_role": "spiegazione sintetica del ruolo logico della frase nel capoverso",
  "variants": [
    {"label": "1. Ritocco Conservativo (Fedele)", "html": "..."},
    {"label": "2. Prosa Dottrinale Coesa", "html": "..."},
    {"label": "3. Variazione di Passo Naturale", "html": "..."}
  ]
}`;

    const usrPrompt = `${prevParaSentences ? `CAPOVERSO PRECEDENTE (per comprendere il filo del discorso):\n"${prevParaSentences}"\n\n` : ""}CAPOVERSO CORRENTE COMPLETO (la frase su cui devi intervenire è tra i tag <target>...</target>):\n"${currentParaMarked}"

TESTO ESATTO DEL <target> CON FORMATTAZIONE E TOKEN CITAZIONE DA PRESERVARE:
"${masked}"

DIFETTI STILISTICI SEGNALATI SUL <target>: ${target.flags.join("; ") || "Rendere più fluido e vario il passo nel contesto del capoverso"}
${nextHookWarning}
${userNote ? `\nINDICAZIONE SPECIFICA DELL'AUTORE DA RISPETTARE: "${userNote}"` : ""}`;

    const btnVar = document.getElementById("btnGenerateVariants");
    const btnPara = document.getElementById("btnHarmonizeParagraph");
    const roleBanner = document.getElementById("logicalRoleBanner");
    const container = document.getElementById("variantsContainer");

    state.isBusy = true;
    btnVar.disabled = true;
    btnPara.disabled = true;
    roleBanner.classList.add("hidden");
    container.innerHTML = `<div class="help-text">Analisi del contesto argomentativo e generazione dei 3 gradi di intervento...</div>`;

    try {
        const parsed = await callAiModelJson(sysPrompt, usrPrompt, 0.45);
        const list = Array.isArray(parsed?.variants) ? parsed.variants : [];
        if (!list.length) throw new Error("Formato risposta privo di varianti.");

        if (parsed.logical_role) {
            roleBanner.innerHTML = `<strong>Filo logico rilevato:</strong> ${escapeHtml(parsed.logical_role)}`;
            roleBanner.classList.remove("hidden");
        }

        container.innerHTML = "";
        list.slice(0, 3).forEach((v) => {
            const restoredHtml = restoreQuotesFromTokens(String(v.html || "").trim(), quotes);
            const plainCand = stripHtml(restoredHtml);
            const missingFreeze = checkFreezeListViolations(target.plain, plainCand);
	    const droppedTokens = findMissingProtectedTokens(v.html, quotes);
	    if (droppedTokens.length) {
    	        logEvent("warn", "TokenGuard", `Variante ha omesso ${droppedTokens.map(t => t.placeholder).join(", ")}`);
                missingFreeze.push(...droppedTokens.map(t => stripHtml(t.original) || "apice/nota"));
            }
            const residualAiFlags = scanSingleTextForAiFlags(plainCand);
            const wc = plainCand.split(/\s+/).filter(Boolean).length;

            let badgesHtml = "";
            if (missingFreeze.length) {
                badgesHtml += `<span class="flag-tag" style="background:#fee2e2;color:#991b1b;">Verifica termine: ${escapeHtml(missingFreeze.join(", "))}</span>`;
            }
            if (residualAiFlags.length) {
                badgesHtml += residualAiFlags.map(f => `<span class="flag-tag" style="background:#fef3c7;color:#92400e;">Nota: ${escapeHtml(f.label)}</span>`).join("");
            }
            if (!missingFreeze.length && !residualAiFlags.length) {
                badgesHtml = `<span class="variant-clean-badge">&#10003; Coerente &bull; 0 Spie IA &bull; Termini OK</span>`;
            }

            const card = document.createElement("div");
            card.className = "variant-card";
            card.innerHTML = `
                <div class="variant-card-header">
                    <span>${escapeHtml(v.label || "Proposta")} (${wc} parole)</span>
                    <button class="btn btn-success btn-sm">Applica periodo</button>
                </div>
                <div class="flag-tags" style="margin-bottom:6px;">${badgesHtml}</div>
                <div class="variant-card-body">${restoredHtml}</div>
            `;
            card.querySelector("button").addEventListener("click", () => {
                applySentenceReplacement(idx, restoredHtml);
            });
            container.appendChild(card);
        });
    } catch (err) {
        container.innerHTML = `<div class="help-text text-danger">${escapeHtml(err.message)}</div>`;
        showToast(err.message, "error");
    } finally {
        state.isBusy = false;
        btnVar.disabled = false;
        btnPara.disabled = false;
    }
}

// NUOVA FUNZIONE: Riscrive e armonizza l'INTERO CAPOVERSO mantenendo coesione totale
async function harmonizeEntireParagraph() {
    if (state.isBusy || state.selectedSentenceIdx === null) return;
    const target = state.sentences[state.selectedSentenceIdx];
    if (!target || target.isHeading) return;

    normalizeEditorParagraphs();
    const editor = document.getElementById("richEditor");
    const paragraphs = Array.from(editor.querySelectorAll("p"));
    const pIdx = target.pIdx;
    const paraEl = paragraphs[pIdx];
    if (!paraEl) return;

    const fullParaHtml = paraEl.innerHTML.trim();
    const fullParaPlain = stripHtml(fullParaHtml).replace(/\s+/g, " ").trim();
    const prevParaPlain = pIdx > 0 ? stripHtml(paragraphs[pIdx - 1].innerHTML).trim() : "";
    const nextParaPlain = pIdx < paragraphs.length - 1 ? stripHtml(paragraphs[pIdx + 1].innerHTML).trim() : "";

    const activeChap = state.config.chapters.find(c => c.id === state.selectedChapId) || state.config.chapters[0];
    const userNote = document.getElementById("inputSurgicalNote")?.value.trim() || "";
    const { masked, quotes } = protectQuotesWithTokens(fullParaHtml);

    const paraFlags = state.sentences
        .filter(s => s.pIdx === pIdx)
        .flatMap(s => s.flags);

    const sysPrompt = `Sei un ordinario di Giurisprudenza italiana. Devi armonizzare UN INTERO CAPOVERSO della tesi in modo che il ragionamento scorra limpido, naturale, denso di significato e privo di schematismi da intelligenza artificiale.

CONTESTO CAPITOLO: ${activeChap.title} — ${activeChap.context}
TERMINI TECNICI E CITAZIONI DA MANTENERE INTATTI: ${state.config.freezeTerms.join(", ")}.

REGOLE DI ARMONIZZAZIONE DEL CAPOVERSO:
${buildBalancedStyleRules()}
- Alterna con naturalezza la lunghezza delle frasi all'interno del capoverso (es. una frase d'apertura o di snodo più breve accanto a periodi argomentativi più ampi), evitando sia i periodi-fiume tutti uguali sia la frammentazione telegrafica.
- Conserva TUTTI i concetti, i passaggi dimostrativi, le parentesi bibliografiche [...], i token [[CIT_0]] e i tag <em>, <strong>, <sup>.
- Fornisci 2 versioni complete dell'intero capoverso:
  1) "Armonizzazione Conservativa": ripulisce le ripetizioni e lega meglio le frasi mantenendo l'impianto originale.
  2) "Riscrittura Dottrinale Fluida": riorganizza il ritmo interno del capoverso con prosa accademica di alto profilo.

Rispondi SOLO con JSON puro:
{
  "logical_role": "sintesi della tesi sostenuta in questo capoverso",
  "variants": [
    {"label": "Intero Capoverso — 1. Armonizzazione Conservativa", "html": "..."},
    {"label": "Intero Capoverso — 2. Prosa Dottrinale Fluida", "html": "..."}
  ]
}`;

    const usrPrompt = `${prevParaPlain ? `FINALE DEL CAPOVERSO PRECEDENTE: "...${prevParaPlain.slice(-220)}"\n\n` : ""}INTERO CAPOVERSO DA ARMONIZZARE:\n"${masked}"
${nextParaPlain ? `\nINIZIO DEL CAPOVERSO SUCCESSIVO: "${nextParaPlain.slice(0, 200)}..."` : ""}

DIFETTI RILEVATI NEL CAPOVERSO: ${paraFlags.join("; ") || "Uniformità ritmica o ripetizioni lessicali"}
${userNote ? `\nINDICAZIONE DELL'AUTORE: "${userNote}"` : ""}`;

    const btnVar = document.getElementById("btnGenerateVariants");
    const btnPara = document.getElementById("btnHarmonizeParagraph");
    const roleBanner = document.getElementById("logicalRoleBanner");
    const container = document.getElementById("variantsContainer");

    state.isBusy = true;
    btnVar.disabled = true;
    btnPara.disabled = true;
    roleBanner.classList.add("hidden");
    container.innerHTML = `<div class="help-text">Armonizzazione dell'intero capoverso in corso...</div>`;

    try {
        const parsed = await callAiModelJson(sysPrompt, usrPrompt, 0.45);
        const list = Array.isArray(parsed?.variants) ? parsed.variants : [];
        if (!list.length) throw new Error("Nessuna proposta ricevuta per il capoverso.");

        if (parsed.logical_role) {
            roleBanner.innerHTML = `<strong>Nucleo del capoverso:</strong> ${escapeHtml(parsed.logical_role)}`;
            roleBanner.classList.remove("hidden");
        }

        container.innerHTML = "";
        list.slice(0, 2).forEach((v) => {
            const restoredHtml = restoreQuotesFromTokens(String(v.html || "").trim(), quotes);
            const plainCand = stripHtml(restoredHtml);
            const missingFreeze = checkFreezeListViolations(fullParaPlain, plainCand);
	    const droppedTokens = findMissingProtectedTokens(v.html, quotes);
	    if (droppedTokens.length) {
    	        logEvent("warn", "TokenGuard", `Variante ha omesso ${droppedTokens.map(t => t.placeholder).join(", ")}`);
                missingFreeze.push(...droppedTokens.map(t => stripHtml(t.original) || "apice/nota"));
            }
            const residualAiFlags = scanSingleTextForAiFlags(plainCand);
            const wc = plainCand.split(/\s+/).filter(Boolean).length;

            let badgesHtml = "";
            if (missingFreeze.length) {
                badgesHtml += `<span class="flag-tag" style="background:#fee2e2;color:#991b1b;">Verifica termine: ${escapeHtml(missingFreeze.join(", "))}</span>`;
            }
            if (residualAiFlags.length) {
                badgesHtml += residualAiFlags.map(f => `<span class="flag-tag" style="background:#fef3c7;color:#92400e;">Nota: ${escapeHtml(f.label)}</span>`).join("");
            }
            if (!missingFreeze.length && !residualAiFlags.length) {
                badgesHtml = `<span class="variant-clean-badge">&#10003; Capoverso Coeso &bull; 0 Spie IA &bull; Citazioni OK</span>`;
            }

            const card = document.createElement("div");
            card.className = "variant-card";
            card.innerHTML = `
                <div class="variant-card-header">
                    <span>${escapeHtml(v.label || "Capoverso Armonizzato")} (${wc} parole)</span>
                    <button class="btn btn-success btn-sm">Sostituisci Capoverso</button>
                </div>
                <div class="flag-tags" style="margin-bottom:6px;">${badgesHtml}</div>
                <div class="variant-card-body">${restoredHtml}</div>
            `;
            card.querySelector("button").addEventListener("click", () => {
                applyParagraphReplacement(pIdx, restoredHtml);
            });
            container.appendChild(card);
        });
    } catch (err) {
        container.innerHTML = `<div class="help-text text-danger">${escapeHtml(err.message)}</div>`;
        showToast(err.message, "error");
    } finally {
        state.isBusy = false;
        btnVar.disabled = false;
        btnPara.disabled = false;
    }
}

function applyParagraphReplacement(pIdx, newParaHtml) {
    normalizeEditorParagraphs();
    const editor = document.getElementById("richEditor");
    const paragraphs = Array.from(editor.querySelectorAll("p"));
    if (!paragraphs[pIdx]) return;

    pushUndoSnapshot();
    paragraphs[pIdx].innerHTML = newParaHtml.replace(/^<p>|<\/p>$/gi, "").trim();

    document.getElementById("surgicalBox").classList.add("hidden");
    document.getElementById("hSplitter").classList.add("hidden");
    state.selectedSentenceIdx = null;
    analyzeCurrentEditor();
    scrollEditorToParagraph(pIdx);
    logEvent("info", "Editor", `Armonizzato intero capoverso #${pIdx + 1} (Rollback salvato)`);
    showToast("Intero capoverso armonizzato! Puoi sempre tornare indietro con Rollback.", "success");
}

function applySentenceReplacement(sentenceIdx, newHtml) {
    normalizeEditorParagraphs();
    const editor = document.getElementById("richEditor");
    const paragraphs = Array.from(editor.querySelectorAll("p"));
    const target = state.sentences[sentenceIdx];
    if (!target) return;

    pushUndoSnapshot();

    const pIdx = target.pIdx;
    const pSentences = state.sentences.filter(s => s.pIdx === pIdx);
    const rebuiltHtml = pSentences
        .map(s => (s === target ? newHtml.trim() : s.html.trim()))
        .join(" ");

    if (paragraphs[pIdx]) {
        paragraphs[pIdx].innerHTML = rebuiltHtml;
    } else {
        editor.innerHTML = `<p>${rebuiltHtml}</p>`;
    }

    document.getElementById("surgicalBox").classList.add("hidden");
    document.getElementById("hSplitter").classList.add("hidden");
    state.selectedSentenceIdx = null;
    analyzeCurrentEditor();
    logEvent("info", "Editor", "Periodo sostituito con successo (Rollback pronto)");
    showToast("Periodo sostituito! Controlla il flusso nel capoverso.", "success");
}

async function transformExternalDraftToLegal() {
    if (state.isBusy) return;
    const raw = document.getElementById("rawDraftInput").value.trim();
    if (!raw || raw.split(/\s+/).length < 8) {
        showToast("Incolla prima almeno un paio di frasi dettate o di appunti nella casella.", "warn");
        return;
    }

    const strict1to1 = document.getElementById("chkStrictOneToOne").checked;
    const activeChap = state.config.chapters.find(c => c.id === state.selectedChapId) || state.config.chapters[0];
    const { masked, quotes } = protectQuotesWithTokens(raw);

    const sysPrompt = `Sei un curatore scientifico per una tesi in Giurisprudenza italiana.
L'utente ti fornisce un testo dettato a voce o appunti scritti di getto con il SUO ragionamento autentico.
Trasformalo in una prosa giuridica coerente, rigorosa e ben concatenata logicamente, PRESERVANDO L'ASIMMETRIA DI RITMO DELL'AUTORE.

CONTESTO CAPITOLO: ${activeChap.title} — ${activeChap.context}
TERMINI TECNICI DA USARE CON RIGORE: ${state.config.freezeTerms.join(", ")}.

LINEE GUIDA DI STILE:
${buildBalancedStyleRules()}

REGOLE STRUTTURALI:
1. ${strict1to1 ? "RISPETTA L'ALTERNANZA DI LUNGHEZZA DELLE FRASI DELL'AUTORE: mantieni secche le frasi brevi e articolate quelle lunghe, curando però i connettivi logici interni affinché il discorso fili senza salti bruschi." : "Mantieni una naturale varianza tra frasi incisive e periodi argomentativi distesi."}
2. NON aggiungere introduzioni scolastiche né conclusioni riassuntive assenti negli appunti.
3. Usa <em>...</em> per brocardi latini, concetti stranieri (es. <em>Grundnorm</em>) o titoli di opere. Mantieni intatti eventuali [[CIT_0]].
4. Rispondi SOLO con JSON puro: {"paragraphs": ["primo capoverso HTML senza tag <p>...", "secondo capoverso..."]}`;

    const btn = document.getElementById("btnTransformDraft");
    state.isBusy = true;
    btn.disabled = true;
    btn.textContent = "Generazione Bozza Giuridica in corso...";

    try {
        const res = await callAiModelJson(sysPrompt, `DETTATO / APPUNTI DELL'AUTORE:\n${masked}`, 0.45);
        const paras = Array.isArray(res?.paragraphs) ? res.paragraphs : [];
        if (!paras.length) throw new Error("Risposta vuota dal modello.");

        pushUndoSnapshot();
        const finalHtml = paras
            .map(p => `<p>${restoreQuotesFromTokens(String(p).trim(), quotes)}</p>`)
            .join("\n");

        const editor = document.getElementById("richEditor");
        editor.innerHTML = editor.textContent.trim()
            ? editor.innerHTML + "\n" + finalHtml
            : finalHtml;

        switchWorkspaceMode("bisturi");
        analyzeCurrentEditor();
        showToast("Bozza Giuridica pronta nella Scheda 1!", "success");
    } catch (err) {
        showToast(err.message, "error");
    } finally {
        state.isBusy = false;
        btn.disabled = false;
        btn.innerHTML = "Genera Bozza Giuridica e Passa alla Scheda 1 &rarr;";
    }
}

/* =========================================================================
   8. DIVISORI TRASCINABILI (SPLITTER VERTICALE & ORIZZONTALE)
   ========================================================================= */
function initResizableSplitters() {
    const workspace = document.getElementById("mainWorkspace");
    const vSplitter = document.getElementById("vSplitter");
    const rightPanel = document.getElementById("rightPanel");
    const surgicalBox = document.getElementById("surgicalBox");
    const hSplitter = document.getElementById("hSplitter");

    const savedLeft = localStorage.getItem(STORAGE_KEYS.LEFT_WIDTH);
    if (savedLeft) {
        document.documentElement.style.setProperty("--left-panel-width", savedLeft);
    }
    const savedSurgH = localStorage.getItem(STORAGE_KEYS.SURGICAL_HEIGHT);
    if (savedSurgH) {
        document.documentElement.style.setProperty("--surgical-box-height", savedSurgH);
    }

    // Splitter Verticale (Sinistra <-> Destra)
    let draggingV = false;
    vSplitter.addEventListener("mousedown", (e) => {
        e.preventDefault();
        draggingV = true;
        vSplitter.classList.add("dragging");
        document.body.style.cursor = "col-resize";
        document.body.style.userSelect = "none";
    });

    // Splitter Orizzontale (Surgical Box <-> Lista Periodi)
    let draggingH = false;
    hSplitter.addEventListener("mousedown", (e) => {
        e.preventDefault();
        draggingH = true;
        hSplitter.classList.add("dragging");
        document.body.style.cursor = "row-resize";
        document.body.style.userSelect = "none";
    });

    window.addEventListener("mousemove", (e) => {
        if (draggingV) {
            const rect = workspace.getBoundingClientRect();
            const relX = e.clientX - rect.left;
            const pct = Math.min(72, Math.max(28, (relX / rect.width) * 100));
            const val = `${pct.toFixed(1)}%`;
            document.documentElement.style.setProperty("--left-panel-width", val);
            localStorage.setItem(STORAGE_KEYS.LEFT_WIDTH, val);
        } else if (draggingH) {
            const rRect = rightPanel.getBoundingClientRect();
            const headerH = rightPanel.querySelector(".panel-header")?.offsetHeight || 42;
            const newH = Math.min(rRect.height - 150, Math.max(160, e.clientY - rRect.top - headerH));
            const val = `${Math.round(newH)}px`;
            document.documentElement.style.setProperty("--surgical-box-height", val);
            localStorage.setItem(STORAGE_KEYS.SURGICAL_HEIGHT, val);
        }
    });

    window.addEventListener("mouseup", () => {
        if (draggingV || draggingH) {
            draggingV = false;
            draggingH = false;
            vSplitter.classList.remove("dragging");
            hSplitter.classList.remove("dragging");
            document.body.style.cursor = "";
            document.body.style.userSelect = "";
        }
    });
}

/* =========================================================================
   9. REGOLE SEMPLIFICATE (CHIP VISUALI, PRESET 1-CLIC, ESTRATTORE IA) & SETUP
   ========================================================================= */
function openModal(id) {
    document.querySelectorAll(".modal-backdrop").forEach(m => {
        if (m.id !== id) m.classList.add("hidden");
    });
    document.getElementById(id)?.classList.remove("hidden");
}

function closeModal(id) {
    document.getElementById(id)?.classList.add("hidden");
}

function switchWorkspaceMode(mode) {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
    document.getElementById("viewBisturi").classList.toggle("active", mode === "bisturi");
    document.getElementById("viewDraft").classList.toggle("active", mode === "draft");
}

function renderChapterDropdown() {
    const sel = document.getElementById("chapterSelect");
    sel.innerHTML = "";
    state.config.chapters.forEach(ch => {
        const opt = document.createElement("option");
        opt.value = ch.id;
        opt.textContent = ch.title;
        if (ch.id === state.selectedChapId) opt.selected = true;
        sel.appendChild(opt);
    });
}

function renderRulesChips() {
    const box = document.getElementById("rulesChipsContainer");
    const counter = document.getElementById("activeRulesCount");
    if (!box) return;
    box.innerHTML = "";
    counter.textContent = String(state.tempBannedRules.length);

    if (!state.tempBannedRules.length) {
        box.innerHTML = `<span class="help-text" style="margin:0;">Nessuna regola extra: usa i pacchetti 1-clic o aggiungi un'espressione sopra.</span>`;
        return;
    }

    state.tempBannedRules.forEach((ruleStr, idx) => {
        const chip = document.createElement("span");
        chip.className = "rule-chip";
        chip.innerHTML = `<span>${escapeHtml(ruleStr)}</span><button type="button" title="Rimuovi regola">&times;</button>`;
        chip.querySelector("button").addEventListener("click", () => {
            state.tempBannedRules.splice(idx, 1);
            renderRulesChips();
        });
        box.appendChild(chip);
    });
}

function addUniqueRulesToTemp(rulesArray) {
    let added = 0;
    rulesArray.forEach(r => {
        const clean = String(r || "").trim();
        if (!clean) return;
        const key = clean.split("=>")[0].trim().toLowerCase();
        const exists = state.tempBannedRules.some(existing => existing.split("=>")[0].trim().toLowerCase() === key);
        if (!exists) {
            state.tempBannedRules.unshift(clean);
            added++;
        }
    });
    renderRulesChips();
    return added;
}

async function extractRulesFromPastedSource() {
    if (state.isBusy) return;
    const rawSource = document.getElementById("inputSourceForRules").value.trim();
    if (rawSource.length < 30) {
        showToast("Incolla prima un articolo, una lista di consigli o un testo modello (almeno un paio di frasi).", "warn");
        return;
    }

    const btn = document.getElementById("btnExtractRulesWithAI");
    state.isBusy = true;
    btn.disabled = true;
    btn.textContent = "Estrazione regole con IA...";

    const sys = `Sei un linguista forense esperto di scrittura accademica italiana e rilevamento pattern IA.
Analizza il testo incollato dall'utente:
- Se è una guida/articolo sui pattern dell'IA (anche in inglese), traduci ed estrai le espressioni, parole o strutture sintattiche in ITALIANO da evitare.
- Se è un brano accademico d'autore (es. professore universitario), individua i burocratismi opposti al suo stile da bandire.
Restituisci da 5 a 12 regole pratiche e brevi nel formato "espressione vietata => cosa fare invece".
Rispondi SOLO con JSON puro: {"rules": ["espressione 1 => consiglio breve", "espressione 2 => consiglio breve"]}`;

    try {
        const res = await callAiModelJson(sys, rawSource.slice(0, 8000), 0.4);
        const extracted = Array.isArray(res?.rules) ? res.rules : [];
        if (!extracted.length) throw new Error("Nessuna regola estratta dal testo fornito.");
        const count = addUniqueRulesToTemp(extracted);
        document.getElementById("inputSourceForRules").value = "";
        showToast(`Aggiunte ${count} nuove regole! Ricorda di premere 'Salva Tutto' in basso.`, "success");
    } catch (err) {
        showToast(err.message, "error");
    } finally {
        state.isBusy = false;
        btn.disabled = false;
        btn.textContent = "Estrai Regole con l'IA dal Testo Incollato";
    }
}

function renderDomainModal() {
    const list = document.getElementById("chaptersEditorList");
    list.innerHTML = "";
    if (!state.config.chapters.some(c => c.id === state.editingChapId)) {
        state.editingChapId = state.config.chapters[0]?.id || "";
    }

    state.config.chapters.forEach(ch => {
        const row = document.createElement("div");
        row.className = `chap-item${ch.id === state.editingChapId ? " active" : ""}`;
        row.innerHTML = `
            <span>${escapeHtml(ch.title)}</span>
            ${state.config.chapters.length > 1 ? `<button class="btn-icon" data-del="${ch.id}" title="Elimina">&times;</button>` : ""}
        `;
        row.addEventListener("click", (e) => {
            if (e.target.dataset.del) {
                saveCurrentEditingChapFields();
                state.config.chapters = state.config.chapters.filter(c => c.id !== e.target.dataset.del);
                state.editingChapId = state.config.chapters[0].id;
                renderDomainModal();
                return;
            }
            saveCurrentEditingChapFields();
            state.editingChapId = ch.id;
            renderDomainModal();
        });
        list.appendChild(row);
    });

    const active = state.config.chapters.find(c => c.id === state.editingChapId);
    if (active) {
        document.getElementById("editChapTitle").value = active.title;
        document.getElementById("editChapContext").value = active.context;
    }
    document.getElementById("editFreezeTerms").value = state.config.freezeTerms.join("\n");
    renderRulesChips();
}

function saveCurrentEditingChapFields() {
    const active = state.config.chapters.find(c => c.id === state.editingChapId);
    if (active) {
        active.title = document.getElementById("editChapTitle").value.trim() || "Capitolo senza titolo";
        active.context = document.getElementById("editChapContext").value.trim();
    }
}

function populateProviderUI() {
    const provInfo = AI_PROVIDERS[state.provider] || AI_PROVIDERS.gemini;
    document.getElementById("selectProvider").value = state.provider;
    document.getElementById("providerHelpBanner").innerHTML = provInfo.helpHtml;
    document.getElementById("customEndpointRow").classList.toggle("hidden", state.provider !== "custom");
    document.getElementById("inputCustomBaseUrl").value = state.customBaseUrl;

    const savedKeyForProv = state.providerKeys[state.provider] || "";
    state.apiKey = savedKeyForProv;
    document.getElementById("inputApiKey").value = savedKeyForProv;

    state.rankedModelsChain = [];
    const modelSelect = document.getElementById("selectGeminiModel");
    modelSelect.innerHTML = `<option value="AUTO">&#9889; AUTOMATICO INTELLIGENTE (Dal migliore al più leggero con Fallback)</option>`;
    provInfo.defaultModels.forEach(m => {
        const opt = document.createElement("option");
        opt.value = m;
        opt.textContent = `Forza manuale: ${m}`;
        modelSelect.appendChild(opt);
    });

    if (state.model !== "AUTO" && !provInfo.defaultModels.includes(state.model)) {
        state.model = "AUTO";
    }
    modelSelect.value = state.model || "AUTO";
    updateApiStatusUI(Boolean(state.apiKey));
}

async function verifyAndLoadProviderModels(apiKey) {
    state.apiKey = apiKey;
    state.rankedModelsChain = [];
    state.modelCooldownUntil = {};

    const prov = state.provider;
    if (prov === "openrouter") {
        const res = await fetch("https://openrouter.ai/api/v1/auth/key", {
            headers: { "Authorization": `Bearer ${apiKey}` }
        });
        if (!res.ok) throw new Error(`Chiave OpenRouter non valida (HTTP ${res.status}).`);
    } else if (prov === "gemini") {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
        if (!res.ok) throw new Error(`Chiave Gemini non valida (HTTP ${res.status}).`);
    } else if (prov === "groq") {
        const res = await fetch("https://api.groq.com/openai/v1/models", {
            headers: { "Authorization": `Bearer ${apiKey}` }
        });
        if (!res.ok) throw new Error(`Chiave Groq non valida (HTTP ${res.status}).`);
    }

    const chain = await discoverAndRankModels(true);
    const select = document.getElementById("selectGeminiModel");
    select.innerHTML = `<option value="AUTO">&#9889; AUTOMATICO INTELLIGENTE (${chain[0]} &rarr; fallback su ${chain.length - 1} modelli)</option>`;
    chain.forEach(m => {
        const o = document.createElement("option");
        o.value = m;
        o.textContent = `Forza manuale: ${m}`;
        select.appendChild(o);
    });

    if (state.model !== "AUTO" && !chain.includes(state.model)) {
        state.model = "AUTO";
    }
    select.value = state.model;
    updateApiStatusUI(true);
}

function updateApiStatusUI(connected) {
    const dot = document.getElementById("apiKeyStatusDot");
    const pill = document.getElementById("activeModelLabel");
    dot.className = `status-dot ${connected ? "dot-green" : "dot-red"}`;
    if (!connected) {
        pill.textContent = "IA: non connessa";
        return;
    }
    if (state.model === "AUTO") {
        const usedInfo = state.lastUsedModel ? ` [${state.lastUsedModel}]` : "";
        pill.textContent = `AUTO (${state.provider})${usedInfo}`;
    } else {
        pill.textContent = `${state.provider}: ${state.model}`;
    }
}

/* =========================================================================
   10. BOOTSTRAP APPLICAZIONE & EVENT LISTENERS
   ========================================================================= */
function initApp() {
    const savedConfig = localStorage.getItem(STORAGE_KEYS.CONFIG);
    if (savedConfig) {
        try {
            const parsed = JSON.parse(savedConfig);
            state.config = {
                ...DEFAULT_THESIS_CONFIG,
                ...parsed,
                customBannedRules: parsed.customBannedRules || DEFAULT_THESIS_CONFIG.customBannedRules
            };
        } catch (_) {}
    }

    // Retrocompatibilità chiave precedente + dizionario chiavi per provider
    try {
        state.providerKeys = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROVIDER_KEYS) || "{}");
    } catch (_) { state.providerKeys = {}; }

    const legacyGeminiKey = localStorage.getItem(STORAGE_KEYS.API_KEY) || "";
    if (legacyGeminiKey && !state.providerKeys.gemini) {
        state.providerKeys.gemini = legacyGeminiKey;
    }

    state.provider = localStorage.getItem(STORAGE_KEYS.PROVIDER) || (legacyGeminiKey ? "gemini" : "openrouter");
    state.customBaseUrl = localStorage.getItem(STORAGE_KEYS.CUSTOM_URL) || state.customBaseUrl;
    state.model = localStorage.getItem(STORAGE_KEYS.MODEL) || "AUTO";
    state.selectedChapId = localStorage.getItem(STORAGE_KEYS.SELECTED_CHAP) || state.config.chapters[0].id;

    renderChapterDropdown();
    populateProviderUI();
    initResizableSplitters();

    const editor = document.getElementById("richEditor");
    const savedHtml = localStorage.getItem(STORAGE_KEYS.EDITOR_HTML);
    if (savedHtml) editor.innerHTML = savedHtml;

    const draftInput = document.getElementById("rawDraftInput");
    const savedDraft = localStorage.getItem(STORAGE_KEYS.DRAFT_TEXT);
    if (savedDraft) draftInput.value = savedDraft;
    draftInput.addEventListener("input", () => {
        localStorage.setItem(STORAGE_KEYS.DRAFT_TEXT, draftInput.value);
    });

    // Rilevamento Magic Link (#setup=...)
    if (window.location.hash.startsWith("#setup=")) {
        document.getElementById("magicUnlockSection").classList.remove("hidden");
        openModal("modalSetup");
        logEvent("info", "MagicLink", "Rilevato Magic Link cifrato. Inserisci il PIN per attivare.");
    } else if (state.apiKey) {
        verifyAndLoadProviderModels(state.apiKey).catch(() => {});
    }

    // Forza tag HTML semantici (<em>, <strong>, <sup>) invece di CSS inline
    try { document.execCommand("styleWithCSS", false, false); } catch (_) {}
    state.lastCommittedHtml = editor.innerHTML;
    updateUndoUI();

    // Paste Google Docs / Word nell'editor
    editor.addEventListener("paste", (e) => {
        e.preventDefault();
        pushUndoSnapshot("Incolla testo");
        const htmlData = e.clipboardData?.getData("text/html");
        const textData = e.clipboardData?.getData("text/plain") || "";

        if (htmlData) {
            const cleanHtml = sanitizePastedHtmlFromGDocs(htmlData);
            document.execCommand("insertHTML", false, cleanHtml);
            logEvent("info", "Clipboard", "Incollato testo formattato da Google Docs/Word (corsivi e apici mantenuti)");
        } else {
            const escaped = textData
                .split(/\n+/)
                .filter(l => l.trim())
                .map(l => `<p>${escapeHtml(l.trim())}</p>`)
                .join("");
            document.execCommand("insertHTML", false, escaped);
        }
        analyzeCurrentEditor();
    });

    let debounceTimer = null;
    editor.addEventListener("input", () => {
        // Se l'utente modifica il testo a tastiera, svuota subito eventuali Redo obsoleti e avvia commit a 900ms
        if (state.redoStack.length && editor.innerHTML !== state.lastCommittedHtml) {
            state.redoStack = [];
            updateUndoUI();
        }
        clearTimeout(state.manualTypingTimer);
        state.manualTypingTimer = setTimeout(commitManualTypingSnapshot, 900);

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(analyzeCurrentEditor, 320);
    });

    // Scorciatoie globali Ctrl+Z / Ctrl+Y / Cmd+Z / Cmd+Shift+Z per la Scheda 1
    document.addEventListener("keydown", (e) => {
        const isMod = e.ctrlKey || e.metaKey;
        if (!isMod) return;

        const activeTag = document.activeElement?.tagName;
        if (activeTag === "INPUT" || activeTag === "TEXTAREA") return; // Lascia Ctrl+Z nativo negli input/appunti
        const anyModalOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some(m => !m.classList.contains("hidden"));
        if (anyModalOpen) return;
        if (!document.getElementById("viewBisturi")?.classList.contains("active")) return;

        const key = e.key.toLowerCase();
        if (key === "z" && !e.shiftKey) {
            e.preventDefault();
            performUndo();
        } else if (key === "y" || (key === "z" && e.shiftKey)) {
            e.preventDefault();
            performRedo();
        }
    });

    // Pulsanti formattazione accademica (Corsivo, Grassetto, Apice)
    document.querySelectorAll(".fmt-btn[data-cmd]").forEach(btn => {
        btn.addEventListener("click", () => {
            const labelMap = { italic: "Corsivo", bold: "Grassetto", superscript: "Apice nota" };
            pushUndoSnapshot(labelMap[btn.dataset.cmd] || "Formattazione");
            editor.focus();
            document.execCommand(btn.dataset.cmd, false, null);
            analyzeCurrentEditor();
        });
    });

    function wrapEditorSelection(openChar, closeChar, actionLabel, emptyFallback = "") {
        editor.focus();
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount) return;
        if (sel.isCollapsed) {
            if (emptyFallback) {
                pushUndoSnapshot(actionLabel);
                document.execCommand("insertText", false, emptyFallback);
                analyzeCurrentEditor();
            } else {
                showToast(`Seleziona prima le parole nell'editor per applicare ${openChar}...${closeChar}.`, "warn");
            }
            return;
        }
        pushUndoSnapshot(actionLabel);
        document.execCommand("insertText", false, `${openChar}${sel.toString()}${closeChar}`);
        analyzeCurrentEditor();
    }

    document.getElementById("btnInsertCaporali").addEventListener("click", () => {
        wrapEditorSelection("«", "»", "Citazione «...»");
    });

    document.getElementById("btnInsertSmartQuotes").addEventListener("click", () => {
        wrapEditorSelection("“", "”", "Virgolette “...”");
    });

    document.getElementById("btnInsertBracketRef").addEventListener("click", () => {
        wrapEditorSelection("[", "]", "Riferimento [...]", "[op. cit., p. ]");
    });

    document.getElementById("btnClearFormat").addEventListener("click", () => {
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount || sel.isCollapsed) {
            showToast("Seleziona prima la porzione di testo da ripulire dalla formattazione.", "warn");
            return;
        }
        pushUndoSnapshot("Pulisci formattazione");
        document.execCommand("removeFormat", false, null);
        // Rimuove anche eventuali <sup> residui nella selezione che removeFormat su alcuni browser ignora
        analyzeCurrentEditor();
    });

    document.getElementById("btnCopyForGDocs").addEventListener("click", async () => {
        normalizeEditorParagraphs();
        const htmlContent = editor.innerHTML.trim();
        const plainContent = Array.from(editor.querySelectorAll("p")).map(p => p.textContent.trim()).join("\n\n");
        if (!plainContent) {
            showToast("L'editor è vuoto.", "warn");
            return;
        }
        try {
            if (window.ClipboardItem && navigator.clipboard?.write) {
                const item = new ClipboardItem({
                    "text/html": new Blob([htmlContent], { type: "text/html" }),
                    "text/plain": new Blob([plainContent], { type: "text/plain" })
                });
                await navigator.clipboard.write([item]);
            } else {
                const sel = window.getSelection();
                const range = document.createRange();
                range.selectNodeContents(editor);
                sel.removeAllRanges();
                sel.addRange(range);
                document.execCommand("copy");
                sel.removeAllRanges();
            }
            showToast("Bella copia negli appunti! Incolla su Google Docs con Ctrl+V (o Cmd+V).", "success");
        } catch (err) {
            showToast("Seleziona il testo con Ctrl+A e premi Ctrl+C.", "error");
        }
    });

    document.getElementById("btnUndoSnapshot").addEventListener("click", performUndo);
    document.getElementById("btnRedoSnapshot").addEventListener("click", performRedo);

    document.getElementById("btnClearEditor").addEventListener("click", () => {
        if (!editor.textContent.trim()) return;
        pushUndoSnapshot("Svuota editor");
        editor.innerHTML = "";
        closeSurgicalDrawer();
        analyzeCurrentEditor();
    });

    document.getElementById("btnClearDraft").addEventListener("click", () => {
        draftInput.value = "";
        localStorage.removeItem(STORAGE_KEYS.DRAFT_TEXT);
    });

    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => switchWorkspaceMode(btn.dataset.mode));
    });

    document.querySelectorAll(".pill").forEach(pill => {
        pill.addEventListener("click", () => {
            document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            state.activeFilter = pill.dataset.filter;
            renderSentencesList();
        });
    });

    document.getElementById("btnCloseSurgical").addEventListener("click", () => {
        document.getElementById("surgicalBox").classList.add("hidden");
        document.getElementById("hSplitter").classList.add("hidden");
        state.selectedSentenceIdx = null;
        renderSentencesList();
    });

    document.getElementById("btnGenerateVariants").addEventListener("click", generateSurgicalVariants);
    document.getElementById("btnHarmonizeParagraph").addEventListener("click", harmonizeEntireParagraph);
    document.getElementById("btnTransformDraft").addEventListener("click", transformExternalDraftToLegal);

    document.getElementById("chapterSelect").addEventListener("change", (e) => {
        state.selectedChapId = e.target.value;
        localStorage.setItem(STORAGE_KEYS.SELECTED_CHAP, state.selectedChapId);
    });

    document.getElementById("btnOpenGuide").addEventListener("click", () => openModal("modalGuide"));
    document.getElementById("btnOpenSetup").addEventListener("click", () => openModal("modalSetup"));
    document.getElementById("btnBackupJson").addEventListener("click", () => openModal("modalBackup"));

    // Apertura Modale Regole Semplificate
    document.getElementById("btnEditDomains").addEventListener("click", () => {
        state.editingChapId = state.selectedChapId;
        state.tempBannedRules = [...(state.config.customBannedRules || [])];
        renderDomainModal();
        openModal("modalDomains");
    });

    document.querySelectorAll("[data-close-modal]").forEach(btn => {
        btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    // Pacchetti 1-Clic, Aggiunta Rapida ed Estrazione Regole con IA
    document.querySelectorAll("[data-pack]").forEach(btn => {
        btn.addEventListener("click", () => {
            const pack = RULE_PRESET_PACKS[btn.dataset.pack] || [];
            const added = addUniqueRulesToTemp(pack);
            showToast(added ? `Aggiunte ${added} regole del pacchetto! Premi 'Salva Tutto' per confermare.` : "Pacchetto già attivo nella lista.", "info");
        });
    });

    document.getElementById("btnAddQuickRule").addEventListener("click", () => {
        const phrase = document.getElementById("inputQuickBanPhrase").value.trim();
        const hint = document.getElementById("inputQuickBanHint").value.trim();
        if (!phrase) {
            showToast("Scrivi prima l'espressione da vietare.", "warn");
            return;
        }
        const combined = hint ? `${phrase} => ${hint}` : phrase;
        addUniqueRulesToTemp([combined]);
        document.getElementById("inputQuickBanPhrase").value = "";
        document.getElementById("inputQuickBanHint").value = "";
    });

    document.getElementById("btnExtractRulesWithAI").addEventListener("click", extractRulesFromPastedSource);

    document.getElementById("btnAddChapter").addEventListener("click", () => {
        saveCurrentEditingChapFields();
        const newId = "cap_" + Date.now();
        state.config.chapters.push({
            id: newId,
            title: "Nuovo Capitolo / Sezione",
            context: "Descrivi argomento, autori e norme di riferimento..."
        });
        state.editingChapId = newId;
        renderDomainModal();
    });

    document.getElementById("btnSaveDomains").addEventListener("click", () => {
        saveCurrentEditingChapFields();
        state.config.freezeTerms = document.getElementById("editFreezeTerms").value
            .split(/[\n,]+/)
            .map(t => t.trim())
            .filter(Boolean);

        state.config.customBannedRules = [...state.tempBannedRules];

        localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(state.config));
        if (!state.config.chapters.some(c => c.id === state.selectedChapId)) {
            state.selectedChapId = state.config.chapters[0].id;
        }
        renderChapterDropdown();
        analyzeCurrentEditor();
        closeModal("modalDomains");
        logEvent("info", "Config", `Salvati ${state.config.chapters.length} capitoli, ${state.config.freezeTerms.length} Freeze Terms e ${state.config.customBannedRules.length} regole attive.`);
        showToast("Configurazione e regole salvate!", "success");
    });

    document.getElementById("btnResetDefaults").addEventListener("click", () => {
        state.config = JSON.parse(JSON.stringify(DEFAULT_THESIS_CONFIG));
        state.tempBannedRules = [...state.config.customBannedRules];
        localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(state.config));
        state.selectedChapId = state.config.chapters[0].id;
        state.editingChapId = state.selectedChapId;
        renderDomainModal();
        renderChapterDropdown();
        analyzeCurrentEditor();
        showToast("Ripristinate le impostazioni originali.", "info");
    });

    // Provider, API Key & Magic Link Multi-Provider
    document.getElementById("selectProvider").addEventListener("change", (e) => {
        state.provider = e.target.value;
        localStorage.setItem(STORAGE_KEYS.PROVIDER, state.provider);
        populateProviderUI();
    });

    document.getElementById("inputCustomBaseUrl").addEventListener("change", (e) => {
        state.customBaseUrl = e.target.value.trim();
        localStorage.setItem(STORAGE_KEYS.CUSTOM_URL, state.customBaseUrl);
    });

    document.getElementById("btnToggleKeyVisibility").addEventListener("click", (e) => {
        const inp = document.getElementById("inputApiKey");
        inp.type = inp.type === "password" ? "text" : "password";
        e.target.textContent = inp.type === "password" ? "Mostra" : "Nascondi";
    });

    document.getElementById("btnSaveAndTestKey").addEventListener("click", async () => {
        const key = document.getElementById("inputApiKey").value.trim();
        state.customBaseUrl = document.getElementById("inputCustomBaseUrl").value.trim() || state.customBaseUrl;
        if (!key && state.provider !== "custom") {
            showToast("Incolla prima una API Key valida.", "warn");
            return;
        }
        try {
            await verifyAndLoadProviderModels(key);
            state.apiKey = key;
            state.providerKeys[state.provider] = key;
            localStorage.setItem(STORAGE_KEYS.PROVIDER_KEYS, JSON.stringify(state.providerKeys));
            localStorage.setItem(STORAGE_KEYS.PROVIDER, state.provider);
            localStorage.setItem(STORAGE_KEYS.MODEL, state.model);
            if (state.provider === "gemini") localStorage.setItem(STORAGE_KEYS.API_KEY, key);
            showToast(`Connesso a ${AI_PROVIDERS[state.provider].name}!`, "success");
        } catch (err) {
            logEvent("error", "Setup", "Errore verifica chiave", err.message);
            showToast(err.message, "error");
        }
    });

    document.getElementById("selectGeminiModel").addEventListener("change", (e) => {
        state.model = e.target.value;
        localStorage.setItem(STORAGE_KEYS.MODEL, state.model);
        updateApiStatusUI(Boolean(state.apiKey));
    });

    document.getElementById("inputManualModel").addEventListener("input", () => {
        updateApiStatusUI(Boolean(state.apiKey));
    });

    document.getElementById("btnDeleteSavedKey").addEventListener("click", () => {
        state.apiKey = "";
        delete state.providerKeys[state.provider];
        localStorage.setItem(STORAGE_KEYS.PROVIDER_KEYS, JSON.stringify(state.providerKeys));
        if (state.provider === "gemini") localStorage.removeItem(STORAGE_KEYS.API_KEY);
        document.getElementById("inputApiKey").value = "";
        updateApiStatusUI(false);
        showToast("Chiave rimossa per questo provider.", "info");
    });

    document.getElementById("btnGenerateMagicLink").addEventListener("click", async () => {
        const key = document.getElementById("inputApiKey").value.trim() || state.apiKey;
        const pin = document.getElementById("inputCreatePin").value.trim();
        if (!key) {
            showToast("Salva prima la API Key del provider scelto.", "warn");
            return;
        }
        if (pin.length < 4) {
            showToast("Scegli un PIN di almeno 4 caratteri.", "warn");
            return;
        }
        try {
            const payload = {
                provider: state.provider,
                apiKey: key,
                model: state.model,
                customBaseUrl: state.customBaseUrl
            };
            const token = await encryptMagicPayload(payload, pin);
            const baseUrl = window.location.href.split("#")[0];
            const magicUrl = `${baseUrl}#setup=${token}`;
            const out = document.getElementById("outputMagicLink");
            out.value = magicUrl;
            out.classList.remove("hidden");
            if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(magicUrl);
            showToast("Magic Link (con provider e modello inclusi) copiato negli appunti!", "success");
        } catch (err) {
            showToast(err.message, "error");
        }
    });

    document.getElementById("btnUnlockMagicLink").addEventListener("click", async () => {
        const pin = document.getElementById("inputUnlockPin").value.trim();
        const token = window.location.hash.replace("#setup=", "").trim();
        if (!pin) {
            showToast("Inserisci il PIN per sbloccare.", "warn");
            return;
        }
        try {
            const payload = await decryptMagicPayload(token, pin);
            if (!payload?.apiKey) throw new Error("PIN errato.");
            state.provider = payload.provider || "gemini";
            state.apiKey = payload.apiKey;
            state.model = payload.model || AI_PROVIDERS[state.provider].defaultModels[0];
            state.customBaseUrl = payload.customBaseUrl || state.customBaseUrl;
            state.providerKeys[state.provider] = state.apiKey;

            localStorage.setItem(STORAGE_KEYS.PROVIDER, state.provider);
            localStorage.setItem(STORAGE_KEYS.PROVIDER_KEYS, JSON.stringify(state.providerKeys));
            localStorage.setItem(STORAGE_KEYS.MODEL, state.model);
            localStorage.setItem(STORAGE_KEYS.CUSTOM_URL, state.customBaseUrl);

            populateProviderUI();
            history.replaceState(null, "", window.location.pathname + window.location.search);
            document.getElementById("magicUnlockSection").classList.add("hidden");
            await verifyAndLoadProviderModels(state.apiKey).catch(() => {});
            closeModal("modalSetup");
            showToast(`Attivato con successo (${AI_PROVIDERS[state.provider].name})!`, "success");
        } catch (err) {
            showToast("PIN errato oppure link danneggiato.", "error");
        }
    });

    // Backup JSON
    document.getElementById("btnDownloadBackup").addEventListener("click", () => {
        const payload = {
            exportedAt: new Date().toISOString(),
            config: state.config,
            selectedChapId: state.selectedChapId,
            editorHtml: editor.innerHTML,
            rawDraft: draftInput.value
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `calibro_tesi_backup_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(a.href);
        showToast("Backup .json scaricato.", "success");
    });

    document.getElementById("inputUploadBackup").addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const parsed = JSON.parse(String(reader.result));
                if (parsed.config?.chapters) {
                    state.config = parsed.config;
                    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(state.config));
                }
                if (typeof parsed.editorHtml === "string") {
                    pushUndoSnapshot();
                    editor.innerHTML = parsed.editorHtml;
                }
                if (typeof parsed.rawDraft === "string") {
                    draftInput.value = parsed.rawDraft;
                }
                renderChapterDropdown();
                analyzeCurrentEditor();
                closeModal("modalBackup");
                showToast("Sessione e regole ripristinate!", "success");
            } catch (err) {
                showToast("File JSON non valido.", "error");
            }
        };
        reader.readAsText(file);
    });

    // Logcat Drawer
    document.getElementById("btnToggleLogcat").addEventListener("click", () => {
        const drawer = document.getElementById("logcatDrawer");
        const arrow = document.getElementById("logcatArrow");
        const isHidden = drawer.classList.toggle("hidden");
        arrow.innerHTML = isHidden ? "&#9650; Apri Diagnostica" : "&#9660; Chiudi Diagnostica";
    });

    document.getElementById("btnCopyLogs").addEventListener("click", async () => {
        const logs = document.getElementById("logcatOutput").textContent;
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(logs);
            showToast("Log copiato negli appunti.", "info");
        }
    });

    document.getElementById("btnClearLogs").addEventListener("click", () => {
        document.getElementById("logcatOutput").textContent = "";
    });

    analyzeCurrentEditor();
    // Guardia diagnostica DOM per modali e stato caricamento dizionario
    document.querySelectorAll(".modal-backdrop .modal-backdrop").forEach(nested => {
        logEvent("error", "DOM-Guard", `Modale #${nested.id} annidato erroneamente dentro un altro modale! Verifica i </div> in index.html.`);
    });

    if (window.CALIBRO_DICTIONARY) {
        const d = window.CALIBRO_DICTIONARY;
        const totalEntries = (d.level3_chatbot?.length || 0) + (d.level2_strong?.length || 0) +
            (d.level2_medium?.length || 0) + (d.level1_transitions?.length || 0) +
            (d.level1_legal?.length || 0) + (d.ghostCitationTriggers?.length || 0);
        logEvent("info", "Dictionary", `Caricate ${totalEntries} voci su 3 livelli + controllo citazioni fantasma (0 token API).`);
    } else {
        logEvent("warn", "Dictionary", "dictionary.js non trovato! Carica dictionary.js nella stessa cartella di index.html.");
    }

    logEvent("info", "Boot", `Calibro Giuridico pronto (${state.provider}).`);
}

document.addEventListener("DOMContentLoaded", initApp);