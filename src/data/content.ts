export type ServiceKind = 'web' | 'mobile' | 'desktop';

export interface ServiceItem {
  id: ServiceKind;
  number: string;
  title: string;
  platformLine: string;
  description: string;
  deliverables: string[];
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  outcome: string;
}

export interface StrengthItem {
  title: string;
  description: string;
}

export interface ComparisonRow {
  area: string;
  standardRisk: string;
  catoProtection: string;
  impactNote: string;
}

export interface SecurityPillar {
  number: string;
  title: string;
  summary: string;
  measures: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface VisibilityDiscipline {
  id: string;
  number: string;
  acronym: string;
  fullName: string;
  tagline: string;
  whereItAppears: string;
  whatIsIt: string;
  whyCrucial: string;
  practices: string[];
}

export interface PrivacySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export const CONTACT = {
  company: 'Cato Enterprise',
  phoneDisplay: '+39 375 708 5808',
  phoneHref: 'tel:+393757085808',
  email: 'andreone9875@gmail.com',
  emailHref: 'mailto:andreone9875@gmail.com',
  emailProjectHref:
    'mailto:andreone9875@gmail.com?subject=Nuovo%20progetto%20per%20Cato%20Enterprise',
  emailPrivacyHref:
    'mailto:andreone9875@gmail.com?subject=Richiesta%20privacy%20GDPR',
  lastUpdated: '23 dicembre 2026',
};

export const ROTATING_WORDS = ['siti web', 'app mobile', 'app desktop'];

export const HERO_STATS = [
  { value: '100%', label: 'Codice su misura' },
  { value: '3', label: 'Piattaforme coperte' },
  { value: '24h', label: 'Tempo di risposta' },
  { value: '0', label: 'Cookie e tracciamento di terzi' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web',
    number: '01',
    title: 'Siti Web',
    platformLine: 'Web · SEO ready · Privacy by design',
    description:
      'Vetrine editoriali, e-commerce e web application che uniscono rigore visivo, tempi di caricamento minimi, visibilità su Google e conformità GDPR fin dalla prima riga di codice.',
    deliverables: [
      'Siti vetrina e landing page su misura',
      'E-commerce con pagamenti integrati e sicuri',
      'Web app, dashboard e portali aziendali',
      'SEO tecnica, accessibilità e zero tracker nascosti',
    ],
    featured: true,
  },
  {
    id: 'mobile',
    number: '02',
    title: 'App Mobile',
    platformLine: 'iOS · Android',
    description:
      'Applicazioni native e cross-platform fluide e intuitive, progettate per resistere all’uso quotidiano dei tuoi clienti con dati cifrati e permessi ridotti al minimo.',
    deliverables: [
      'App native e cross-platform ad alte prestazioni',
      'Notifiche push e modalità offline affidabile',
      'Pubblicazione assistita su App Store e Play Store',
      'Design mobile-first e test su dispositivi reali',
    ],
  },
  {
    id: 'desktop',
    number: '03',
    title: 'App Desktop',
    platformLine: 'Windows · macOS · Linux',
    description:
      'Software aziendale multipiattaforma che elimina le attività ripetitive, si integra con i tuoi strumenti e protegge i dati interni con controlli di accesso granulari.',
    deliverables: [
      'Gestionali e strumenti operativi su misura',
      'Automazione di flussi e attività ripetitive',
      'Integrazione con ERP, CRM e sistemi esistenti',
      'Aggiornamenti firmati e manutenzione continua',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Ascolto e analisi dei rischi',
    description:
      'Definiamo insieme obiettivi, utenti, budget e flussi di dati sensibili. Ti proponiamo l’architettura più pulita che risolve davvero il problema.',
    outcome: 'Piano chiaro e tempi concordati',
  },
  {
    number: '02',
    title: 'Design e prototipo',
    description:
      'Wireframe, gerarchia editoriale e prototipo navigabile: vedi e provi l’esperienza su desktop e mobile prima che venga scritto il codice.',
    outcome: 'Interfaccia validata senza sorprese',
  },
  {
    number: '03',
    title: 'Sviluppo sicuro',
    description:
      'Cicli brevi con demo frequenti. Codice pulito, documentato, sottoposto a revisione di sicurezza e strutturato secondo i principi GDPR Art. 25.',
    outcome: 'Prodotto rapido, testato e protetto',
  },
  {
    number: '04',
    title: 'Lancio e crescita',
    description:
      'Pubblichiamo con header HTTP protetti, informativa privacy coerente e backup verificati. Restiamo al tuo fianco per evoluzioni e manutenzione.',
    outcome: 'Operatività continua e supporto diretto',
  },
];

export const STRENGTHS: StrengthItem[] = [
  {
    title: 'Performance',
    description:
      'Tempi di caricamento ridotti al minimo, bundle leggeri e interfacce sempre fluide su ogni dispositivo.',
  },
  {
    title: 'Design su misura',
    description:
      'Nessun template riciclato: ogni schermata, ritmo visivo e transizione è costruita attorno al tuo brand.',
  },
  {
    title: 'Sicurezza nativa',
    description:
      'Difese applicative, protezione dati e verifiche di vulnerabilità integrate fin dal primo giorno.',
  },
  {
    title: 'Codice di tua proprietà',
    description:
      'Il sorgente, gli asset grafici e gli accessi restano tuoi al 100%, senza vincoli o lock-in nascosti.',
  },
  {
    title: 'Supporto diretto',
    description:
      'Parli direttamente con chi progetta, sviluppa e mette in sicurezza il prodotto, senza call center.',
  },
  {
    title: 'Trasparenza totale',
    description:
      'Preventivi dettagliati, tappe definite e avanzamento verificabile in qualsiasi momento del progetto.',
  },
];

export const TECHNOLOGIES = [
  'React',
  'Next.js',
  'TypeScript',
  'Flutter',
  'Swift',
  'Kotlin',
  'Electron',
  '.NET',
  'Node.js',
  'Python',
  'PostgreSQL',
  'Docker',
  'AWS',
  'Figma',
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    area: 'Font e risorse esterne',
    standardRisk:
      'Caricamento automatico da Google Fonts CDN o librerie esterne che inviano l’IP del visitatore fuori dall’UE senza consenso.',
    catoProtection:
      'Font inclusi localmente nel bundle e zero chiamate verso server di terzi durante la navigazione.',
    impactNote: 'Riduce il rischio di contestazioni e sanzioni privacy.',
  },
  {
    area: 'Cookie, tracker e consenso',
    standardRisk:
      'Banner incompleti, script di tracciamento caricati prima del clic o dati salvati inutilmente sul browser.',
    catoProtection:
      'Architettura senza cookie né analytics invasivi quando non servono; dove necessari, blocco preventivo reale e registro consensi.',
    impactNote: 'Nessuna violazione delle linee guida del Garante.',
  },
  {
    area: 'Documentazione GDPR',
    standardRisk:
      'Informative copiate, generiche o scollegate da ciò che il codice raccoglie davvero, senza tempi di conservazione.',
    catoProtection:
      'Privacy Policy chiara e allineata al comportamento reale del software, basi giuridiche Art. 6 e diritti Artt. 15–21.',
    impactNote: 'Evita multe che superano facilmente i 5.000 €.',
  },
  {
    area: 'Cybersecurity',
    standardRisk:
      'Configurazioni lasciate predefinite e poca attenzione alla sicurezza di base.',
    catoProtection:
      'Cerchiamo di renderlo il più sicuro possibile.',
    impactNote: 'Riduce l’esposizione ai rischi più comuni.',
  },
  {
    area: 'Backup e perdita dati',
    standardRisk:
      'Nessun piano di ripristino: un errore umano, un ransomware o un guasto può cancellare clienti e storico aziendale.',
    catoProtection:
      'Backup cifrati automatici, conservazione ridondata e procedure di ripristino rapide documentate e testate.',
    impactNote: 'Aiuta a mantenere continuità operativa anche in emergenza.',
  },
];

export const SECURITY_PILLARS: SecurityPillar[] = [
  {
    number: '01',
    title: 'Conformità GDPR che evita sanzioni oltre i 5.000 €',
    summary:
      'Molti siti realizzati velocemente — anche con generatori automatici o agenzie generaliste — nascondono problemi invisibili a occhio nudo: font esterni non autorizzati, moduli privi di base giuridica, cookie tecnici mal gestiti o informative obsolete. Un solo controllo o segnalazione può tradursi in sanzioni superiori ai 5.000 € (e fino al 4% del fatturato nei casi gravi).',
    measures: [
      'Privacy by design e by default (Art. 25 GDPR) fin dall’architettura iniziale',
      'Eliminazione di richieste superflue verso CDN e provider extra-UE',
      'Mappatura chiara di basi giuridiche, finalità e tempi di conservazione',
      'Informativa Privacy redatta in italiano chiaro e coerente con il codice reale',
    ],
  },
  {
    number: '02',
    title: 'Cybersecurity',
    summary: 'Cerchiamo di renderlo il più sicuro possibile.',
    measures: [],
  },
  {
    number: '03',
    title: 'Continuità operativa contro la perdita dei dati',
    summary:
      'Perdere il database clienti, gli ordini o la cronologia dei progetti può bloccare un’azienda per settimane. Per questo la resilienza non è un extra opzionale a fine progetto: è parte integrante dell’ingegneria che consegniamo.',
    measures: [
      'Strategia di backup automatici cifrati con copie isolate',
      'Separazione netta tra ambienti di sviluppo, test e produzione',
      'Monitoraggio di integrità e procedura chiara di ripristino rapido',
      'Consegna completa delle credenziali e documentazione di gestione al cliente',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Quanto costa un sito web o un’applicazione?',
    answer:
      'Ogni progetto ha esigenze specifiche: dopo una prima chiamata conoscitiva gratuita ti inviamo un preventivo dettagliato, con attività, tempi e costi chiari. Nessuna sorpresa in corso d’opera.',
  },
  {
    question: 'Quanto tempo serve per iniziare e andare online?',
    answer:
      'Possiamo partire entro pochi giorni. Per un sito vetrina curato bastano in genere 2–4 settimane; per applicazioni mobile, e-commerce e gestionali definiamo una roadmap precisa già in fase di analisi.',
  },
  {
    question: 'Perché la conformità GDPR e la sicurezza contano fin da subito?',
    answer:
      'Sistemare privacy e sicurezza dopo il lancio costa sempre di più ed espone nel frattempo a sanzioni (che possono superare i 5.000 € anche per errori comuni come font remoti o banner scorretti) e al rischio di attacchi informatici. Noi progettiamo entrambe le dimensioni dentro l’architettura fin dal primo giorno.',
  },
  {
    question: 'Questo sito usa cookie o raccoglie i dati dei visitatori?',
    answer:
      'No. Il sito di Cato Enterprise è stato progettato come dimostrazione concreta del nostro metodo: zero cookie, zero analytics di profilazione, zero richieste a Google Fonts o CDN esterni e nessun salvataggio su localStorage o sessionStorage.',
  },
  {
    question: 'Il codice sorgente e i contenuti restano miei?',
    answer:
      'Sì, al 100%. Codice sorgente, asset grafici, documentazione tecnica e credenziali di accesso restano di tua esclusiva proprietà: nessuna dipendenza forzata.',
  },
  {
    question: 'Cosa succede dopo la pubblicazione?',
    answer:
      'Restiamo al tuo fianco con manutenzione evolutiva, aggiornamenti di sicurezza, verifica backup e nuove funzionalità. Se un giorno vorrai proseguire con un altro team interno o esterno, avrai tutto il necessario per farlo senza ostacoli.',
  },
];

export const VISIBILITY_DISCIPLINES: VisibilityDiscipline[] = [
  {
    id: 'seo',
    number: '01',
    acronym: 'SEO',
    fullName: 'Search Engine Optimization',
    tagline: 'Posizionamento organico sui motori di ricerca tradizionali',
    whereItAppears: 'Google · Bing · Risultati organici',
    whatIsIt:
      'È l’insieme di interventi tecnici, strutturali e di contenuto che permette al tuo sito di apparire tra i primi risultati quando un potenziale cliente cerca il tuo servizio o prodotto su Google.',
    whyCrucial:
      'La stragrande maggioranza delle persone non va oltre i primi risultati. Senza SEO, anche il sito più bello e sicuro resta invisibile e dipende solo da annunci a pagamento.',
    practices: [
      'Architettura HTML semantica, gerarchia chiara dei titoli e metadati curati',
      'Velocità di caricamento elevata, Core Web Vitals e perfetta resa su mobile',
      'Dati strutturati (Schema.org), sitemap XML e indicizzazione pulita',
      'Contenuti originali costruiti sulle reali intenzioni di ricerca dei clienti',
    ],
  },
  {
    id: 'geo',
    number: '02',
    acronym: 'GEO',
    fullName: 'Generative Engine Optimization',
    tagline: 'Visibilità e citazioni nelle risposte generate dall’AI',
    whereItAppears: 'Google AI Overviews · ChatGPT · Gemini · Perplexity',
    whatIsIt:
      'È l’evoluzione della SEO per i motori generativi e gli assistenti AI. Consiste nel rendere le tue informazioni chiare, verificabili e strutturate affinché l’AI comprenda chi sei e ti citi nelle risposte agli utenti.',
    whyCrucial:
      'Sempre più clienti chiedono direttamente a un’AI quale azienda scegliere invece di scorrere dieci link. Chi cura la GEO oggi entra nelle raccomandazioni prima della concorrenza.',
    practices: [
      'Testi chiari, autorevoli e factual che le AI riescono a riassumere senza errori',
      'Struttura a entità coerente (chi sei, cosa fai, dove operi, contatti ufficiali)',
      'Risposte dirette alle domande frequenti con dati concreti e trasparenti',
      'Segnali di affidabilità tecnica, zero contenuti generici o duplicati',
    ],
  },
  {
    id: 'aeo',
    number: '03',
    acronym: 'AEO',
    fullName: 'Answer Engine Optimization',
    tagline: 'Risposte dirette per snippet in evidenza e ricerca vocale',
    whereItAppears: 'Featured snippet · «Le persone chiedono anche» · Assistenti vocali',
    whatIsIt:
      'Ottimizza pagine e sezioni informative per fornire la risposta più precisa e sintetica a una domanda specifica, così che i motori la mostrino subito in cima alla schermata o la leggano a voce.',
    whyCrucial:
      'Cattura l’attenzione nel momento esatto in cui un utente ha un dubbio o un’urgenza e consolida la tua azienda come punto di riferimento competente ancora prima del clic.',
    practices: [
      'Sezioni FAQ progettate su domande reali con risposte concise e verificabili',
      'Markup strutturato per facilitare l’estrazione immediata dei concetti chiave',
      'Linguaggio naturale allineato alle ricerche conversazionali e vocali',
      'Gerarchia visiva leggibile che guida subito verso la soluzione',
    ],
  },
  {
    id: 'local-seo',
    number: '04',
    acronym: 'Local SEO',
    fullName: 'Ottimizzazione per la Ricerca Locale',
    tagline: 'Farsi trovare dai clienti vicini alla tua attività',
    whereItAppears: 'Google Maps · Scheda attività · Ricerche «vicino a me»',
    whatIsIt:
      'È la disciplina che migliora la presenza della tua azienda nelle ricerche legate a una città, una provincia o un’area geografica precisa, collegando sito web, mappe e contatti reali.',
    whyCrucial:
      'Per studi, negozi, artigiani e imprese locali è il canale con il tasso di conversione più alto: chi cerca nella propria zona è spesso pronto a chiamare o visitare in giornata.',
    practices: [
      'Coerenza di nome, indirizzo, telefono e orari su sito e profili ufficiali',
      'Dati strutturati LocalBusiness e riferimenti geografici chiari nelle pagine',
      'Ottimizzazione mobile con pulsanti immediati per chiamata ed email',
      'Pagine dedicate a servizi e aree coperte senza forzature artificiali',
    ],
  },
  {
    id: 'sxo',
    number: '05',
    acronym: 'SXO',
    fullName: 'Search Experience Optimization',
    tagline: 'Trasformare chi ti trova su Google in un cliente reale',
    whereItAppears: 'Esperienza post-clic · Mobile e Desktop · Percorso di contatto',
    whatIsIt:
      'Unisce visibilità sui motori ed esperienza utente (UX): non basta portare traffico sul sito, serve che chi arriva trovi subito ciò che cerca, si fidi e ti contatti senza attriti.',
    whyCrucial:
      'Una pagina lenta, confusa o scomoda da telefono fa scappare il visitatore in pochi secondi, sprecando tutto il lavoro di SEO e peggiorando nel tempo anche il posizionamento.',
    practices: [
      'Navigazione essenziale e leggibilità immediata su smartphone, tablet e desktop',
      'Messaggi diretti, gerarchia visiva ordinata e zero distrazioni superflue',
      'Inviti all’azione chiari con contatti raggiungibili in un solo tocco',
      'Affidabilità percepita grazie a design curato, sicurezza e privacy trasparente',
    ],
  },
];

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: 's1',
    number: '01',
    title: 'Chi siamo (Titolare del trattamento)',
    paragraphs: [
      'Il titolare del trattamento dei dati personali descritti in questa informativa è Cato Enterprise, software house indipendente con sede in Italia, contattabile direttamente ai recapiti ufficiali riportati di seguito.',
      'Per qualsiasi domanda relativa alla privacy o per esercitare i tuoi diritti, puoi scriverci indicando nell’oggetto «Richiesta privacy GDPR». Non ricorrono i presupposti per la nomina obbligatoria di un DPO ai sensi dell’art. 37 GDPR: il contatto indicato gestisce direttamente ogni richiesta.',
    ],
    bullets: [
      'Email: andreone9875@gmail.com',
      'Telefono: +39 375 708 5808',
    ],
  },
  {
    id: 's2',
    number: '02',
    title: 'Cosa fa questo sito — e cosa non fa',
    paragraphs: [
      'Questo sito web è una vetrina informativa progettata secondo il principio di privacy by design (art. 25 GDPR). Non prevede registrazioni utente, moduli di profilazione, aree commenti o newsletter.',
      'L’unica logica attiva serve a gestire lo scorrimento fluido, le animazioni accessibili e la chiusura temporanea del pulsante di contatto. Tale scelta resta esclusivamente nella memoria volatile della pagina e viene dimenticata automaticamente al ricaricamento o alla chiusura della scheda: nulla viene scritto sul dispositivo del visitatore.',
    ],
    bullets: [
      'Non imposta alcun cookie e non utilizza localStorage o sessionStorage.',
      'Non esegue analytics, pixel pubblicitari, fingerprinting o profilazione.',
      'Non effettua richieste verso terze parti: i font tipografici sono inclusi localmente nel sito.',
      'Non incorpora plugin social, mappe o player video esterni.',
    ],
    callout:
      'Poiché nessun dato non essenziale viene memorizzato o tracciato sul dispositivo, non è richiesto alcun banner cookie. Qualora in futuro venissero introdotti strumenti che richiedono consenso, questa informativa verrà aggiornata e il consenso verrà raccolto preventivamente.',
  },
  {
    id: 's3',
    number: '03',
    title: 'Dati trattati inevitabilmente, basi giuridiche e tempi di conservazione',
    paragraphs: [
      'Il funzionamento tecnico di qualsiasi sito web su internet e la gestione volontaria delle richieste inviate via email o telefono comportano alcuni trattamenti minimi e proporzionati, elencati nella tabella sottostante.',
    ],
    bullets: [
      'Log tecnici di accesso del provider di hosting (indirizzo IP, data/ora, pagina richiesta, user agent): finalità di erogazione sicura del servizio e prevenzione abusi — base giuridica: legittimo interesse (art. 6.1.f GDPR) — conservati per il tempo strettamente necessario alla sicurezza e poi cancellati o anonimizzati.',
      'Richieste inviate spontaneamente via email (indirizzo, nome se indicato, contenuto del messaggio): finalità di risposta e preventivazione — base giuridica: misure precontrattuali (art. 6.1.b) o legittimo interesse (art. 6.1.f) — conservate fino a 12 mesi dall’ultimo scambio.',
      'Contatti telefonici spontanei (numero del chiamante, eventuali appunti tecnici): finalità di riscontro commerciale — base giuridica: misure precontrattuali (art. 6.1.b) — conservati fino a 12 mesi dall’ultimo contatto.',
      'Dati contrattuali e di fatturazione per clienti acquisiti: finalità di esecuzione del contratto e adempimenti fiscali — base giuridica: contratto (art. 6.1.b) e obbligo legale (art. 6.1.c) — conservati per 10 anni ai sensi dell’art. 2220 c.c. e della normativa fiscale.',
    ],
  },
  {
    id: 's4',
    number: '04',
    title: 'Cookie e tecnologie affini',
    paragraphs: [
      'Alla data di aggiornamento di questa informativa, il sito non installa alcun cookie tecnico, analitico o di profilazione né utilizza tecnologie di tracciamento equivalenti.',
      'Ai sensi della normativa ePrivacy e delle linee guida del Garante per la protezione dei dati personali, in assenza di strumenti di tracciamento non è necessario richiedere consenso preventivo né mostrare banner intrusivi.',
    ],
  },
  {
    id: 's5',
    number: '05',
    title: 'Destinatari e trasferimenti internazionali',
    paragraphs: [
      'I soli dati di connessione vengono trattati dal fornitore di hosting, nominato responsabile del trattamento ai sensi dell’art. 28 GDPR esclusivamente per l’erogazione tecnica e la protezione della piattaforma.',
      'Non vendiamo, non cediamo e non condividiamo dati personali per finalità di marketing. Poiché non includiamo risorse o widget di terze parti (come font CDN remoti o embed social), la navigazione non genera flussi verso reti pubblicitarie o piattaforme esterne.',
      'Qualora un trattamento accessorio dovesse avvenire al di fuori dello Spazio Economico Europeo, sarà coperto da una decisione di adeguatezza o da Clausole Contrattuali Standard (artt. 44–49 GDPR).',
    ],
  },
  {
    id: 's6',
    number: '06',
    title: 'I tuoi diritti ai sensi del GDPR',
    paragraphs: [
      'In qualità di interessato puoi esercitare in ogni momento e gratuitamente i diritti previsti dagli articoli 15–21 del Regolamento UE 2016/679, scrivendo a andreone9875@gmail.com. Rispondiamo entro 1 mese dalla ricezione della richiesta (prorogabile fino a 2 mesi aggiuntivi per casi complessi, con comunicazione motivata).',
    ],
    bullets: [
      'Accesso (art. 15): ottenere conferma del trattamento e copia dei dati.',
      'Rettifica (art. 16): correggere dati inesatti o integrare dati incompleti.',
      'Cancellazione (art. 17): richiedere la rimozione dei dati nei casi previsti dalla legge.',
      'Limitazione (art. 18): sospendere temporaneamente l’uso dei dati in determinate circostanze.',
      'Portabilità (art. 20): ricevere i dati in formato strutturato e leggibile da dispositivo.',
      'Opposizione (art. 21): opporsi ai trattamenti basati sul legittimo interesse.',
      'Revoca del consenso (art. 7.3): revocare eventuali consensi senza pregiudicare la liceità precedente.',
    ],
  },
  {
    id: 's7',
    number: '07',
    title: 'Reclamo all’Autorità di controllo',
    paragraphs: [
      'Se ritieni che il trattamento dei tuoi dati personali avvenga in violazione del GDPR, hai diritto di proporre reclamo al Garante per la protezione dei dati personali (art. 77 GDPR): Piazza Venezia 11, 00187 Roma — www.garanteprivacy.it.',
      'Resta comunque sempre possibile contattarci prima direttamente: nella maggior parte dei casi possiamo chiarire e risolvere ogni richiesta in tempi rapidi.',
    ],
  },
  {
    id: 's8',
    number: '08',
    title: 'Misure tecniche di sicurezza e cybersecurity',
    paragraphs: [
      'Adottiamo misure tecniche e organizzative adeguate al rischio (art. 32 GDPR) per proteggere disponibilità, integrità e riservatezza delle informazioni.',
    ],
    bullets: [
      'Connessione cifrata tramite HTTPS/TLS con header Strict-Transport-Security.',
      'Header HTTP restrittivi: Content-Security-Policy, Referrer-Policy: no-referrer, X-Frame-Options: DENY, X-Content-Type-Options: nosniff e Permissions-Policy.',
      'Minimizzazione dei dati e assenza di script di terze parti potenzialmente compromettibili.',
      'Accesso alle caselle email di contatto protetto e limitato a chi gestisce la richiesta.',
    ],
  },
  {
    id: 's9',
    number: '09',
    title: 'Minori e processi decisionali automatizzati',
    paragraphs: [
      'I servizi presentati su questo sito sono rivolti a imprese, professionisti e adulti; non raccogliamo consapevolmente dati di minori di 16 anni.',
      'Non effettuiamo alcun processo decisionale automatizzato né profilazione ai sensi dell’art. 22 GDPR.',
    ],
  },
  {
    id: 's10',
    number: '10',
    title: 'Aggiornamenti e nota di conformità',
    paragraphs: [
      'La presente informativa può essere aggiornata per recepire modifiche tecniche del sito o novità normative. La versione vigente è sempre consultabile su questa pagina con la data dell’ultimo aggiornamento.',
      'Nota professionale: questo documento rispecchia fedelmente il funzionamento tecnico reale del sito al 23 dicembre 2026; per trattamenti aziendali specifici o adempimenti settoriali complessi consigliamo sempre il supporto coordinato del tuo consulente legale o privacy.',
    ],
  },
];
