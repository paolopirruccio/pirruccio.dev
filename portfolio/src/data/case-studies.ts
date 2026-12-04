
export type CaseStudy={
  slug:string;
  title:string;
  eyebrow:string;
  summary:string;
  year:string;
  context?:string;
  status?:string;
  visualTitle?:string;
  visualIntro?:string;
  paletteNote?:string;
  typeNote?:string;
  process?:Array<{title:string;body:string}>;
  services:string[];
  role:string;
  website?:string;
  focus?:"brand"|"product";
  theme:{background:string;surface:string;ink:string;muted:string;accent:string;accentInk:string;fontDisplay:string;fontBody:string};
  logo?:string;
  logoAlt?:string;
  challenge:{title:string;body:string};
  solution:{title:string;body:string};
  logoStudy:Array<{src?:string;label:string;note?:string;detail?:string}>;
  palette:Array<{name:string;hex:string}>;
  typography:Array<{name:string;usage:string;sample:string}>;
  productSystem?:Array<{label:string;title:string;body:string;icon:string}>;
  screenshots:Array<{src?:string;alt:string;caption:string;size?:"wide"|"tall"|"standard"}>;
  outcome:{title:string;body:string;points:string[]};
};

export const caseStudies:CaseStudy[]=[
  {
    "slug": "laprendoconsport",
    "title": "Laprendoconsport",
    "eyebrow": "CityComm Srl · Tirocinio e tesi triennale",
    "summary": "Una nuova brand identity e una nuova piattaforma WordPress: un progetto su sport e partecipazione.",
    "year": "2025",
    "context": "Tirocinio presso CityComm Srl · Tesi triennale in Informatica Umanistica",
    "status": "Tirocinio e progetto conclusi",
    "services": [
      "Identità visiva",
      "Web design",
      "Sviluppo WordPress",
      "Comunicazione"
    ],
    "role": "Rebranding, progettazione e sviluppo della piattaforma, piano di comunicazione",
    "website": "/laprendoconsport.html",
    "theme": {
      "background": "#111111",
      "surface": "#202020",
      "ink": "#ffffff",
      "muted": "#c9c9c9",
      "accent": "#ffa404",
      "accentInk": "#ffffff",
      "fontDisplay": "var(--font-display)",
      "fontBody": "Inter, Arial, sans-serif"
    },
    "challenge": {
      "title": "Dare forma a un progetto appena nato.",
      "body": "Laprendoconsport è un’iniziativa non profit di responsabilità sociale di CityComm Srl, azienda con sede a Livorno, dedicata allo sport, agli stili di vita sani e all’inclusione. Quando ho iniziato il tirocinio esisteva un logo preliminare, ma mancavano un’identità coordinata e una piattaforma. Il pubblico comprendeva famiglie, giovani e persone con disabilità o fragilità sociali, insieme a scuole e associazioni sportive."
    },
    "solution": {
      "title": "Dal marchio al sito.",
      "body": "Ho ridisegnato il logo e progettato l’intera piattaforma web, definendo pagine, grafica e funzionalità. Dai mockup condivisi con l’azienda sono passato allo sviluppo in WordPress, preparando una base che il team di comunicazione potesse gestire e aggiornare. Il lavoro è diventato anche il tema della mia tesi triennale, dedicata al rapporto tra identità visiva, sviluppo tecnico e comunicazione multicanale."
    },
    "visualTitle": "Dal logo preliminare alla nuova identità",
    "visualIntro": "Ho mantenuto il gallo e il richiamo ai colori olimpici, riunendoli in un segno più compatto. Il nome si stacca dal simbolo e diventa più leggibile; le varianti permettono di usare il marchio su fondi e formati diversi.",
    "logoStudy": [
      {
        "src": "/case-studies/laprendoconsport/logo-preliminare.png",
        "label": "Il punto di partenza",
        "detail": "thesis-light",
        "note": "Nel marchio preliminare il gallo è separato dai cinque cerchi, mentre il nome attraversa le superfici colorate. Ho lavorato su questa distanza tra simbolo e testo."
      },
      {
        "src": "/case-studies/originals/laprendoconsport-logo.svg",
        "label": "Il gallo diventa simbolo compatto",
        "detail": "sport-logo-vector",
        "note": "Il corpo giallo e le forme rosse, blu e verdi della coda riuniscono i colori in una sola figura. La parola “sport” in grassetto conclude il nome e ne mette in evidenza il tema."
      }
    ],
    "palette": [
      {
        "name": "Giallo",
        "hex": "#FFA404"
      },
      {
        "name": "Rosso",
        "hex": "#ED0044"
      },
      {
        "name": "Blu",
        "hex": "#0074C8"
      },
      {
        "name": "Verde",
        "hex": "#00963A"
      },
      {
        "name": "Fondo",
        "hex": "#111111"
      },
      {
        "name": "Bianco",
        "hex": "#FFFFFF"
      }
    ],
    "paletteNote": "Il giallo #FFA404 è il colore principale. Rosso, blu e verde riprendono il marchio e distinguono accenti e contenuti; il fondo scuro tiene insieme fotografie e messaggi.",
    "typography": [
      {
        "name": "Bricolage Grotesque",
        "usage": "Titoli del sito originale",
        "sample": "Sport. Passione. Inclusione."
      },
      {
        "name": "Noto Sans",
        "usage": "Testi del sito originale",
        "sample": "Il movimento come occasione di incontro."
      }
    ],
    "typeNote": "Bricolage Grotesque dà carattere ai titoli; Noto Sans rende leggibili descrizioni e informazioni della pagina.",
    "process": [
      {
        "title": "Cinque aree per orientarsi.",
        "body": "Ho organizzato il sito in Home, Impatto, Risorse, Partecipa e Su di noi. La struttura separa la presentazione del progetto, i contenuti sul benessere, gli eventi e le informazioni sul team. Calendario, articoli e raccolte fotografiche sono pensati per accompagnare le attività e i futuri aggiornamenti."
      },
      {
        "title": "WordPress, con sezioni sviluppate su misura.",
        "body": "Ho scelto WordPress.org e il tema Astra come base modulare, intervenendo con HTML, CSS, PHP e JavaScript. Accanto alle animazioni della landing page ho sviluppato sei calcolatori dedicati al benessere, tra cui BMI, BMR e TDEE. La piattaforma combina così contenuti editoriali e piccoli strumenti interattivi."
      },
      {
        "title": "Controllare la lettura e la navigazione.",
        "body": "Ho verificato i contrasti facendo riferimento alle indicazioni WCAG e usato PageSpeed Insights per controllare le prestazioni. Un piccolo test con quattro persone di profili diversi ha raccolto osservazioni sulla navigazione e sull’accesso ai contenuti: 22 attività completate su 24, con un tempo medio di 50 secondi. I feedback hanno guidato gli aggiustamenti dell’interfaccia."
      },
      {
        "title": "Portare la grafica anche fuori dal sito.",
        "body": "Ho preparato esempi di contenuti social e un piano editoriale che distingue messaggi brevi e visivi, approfondimenti e comunicazione istituzionale. Colori, marchio e forme tornano nelle grafiche, collegandole al sito. Il piano comprende anche proposte per materiali offline e merchandising; i traguardi di pubblico e partecipazione descritti nella tesi sono obiettivi futuri."
      }
    ],
    "screenshots": [
      {
        "src": "/case-studies/originals/laprendoconsport.jpg",
        "alt": "Testata Laprendoconsport con marchio multicolore, fotografia di pallavolo e titolo Sport Passione Inclusione",
        "caption": "La testata della versione conservata nel portfolio",
        "size": "wide"
      },
      {
        "src": "/case-studies/laprendoconsport/identita.png",
        "alt": "Tavola del marchio Laprendoconsport con versione orizzontale, verticale e simboli a colori, nero e bianco",
        "caption": "La tavola di identità: composizioni del marchio, varianti monocromatiche e applicazioni grafiche. Dalla presentazione di tesi."
      },
      {
        "src": "/case-studies/laprendoconsport/social-consigli.png",
        "alt": "Grafica Quattro consigli per sopravvivere alla settimana con riquadri gialli, verdi, rossi e blu",
        "caption": "Un esempio social: riquadri colorati e numeri grandi organizzano quattro consigli brevi."
      },
      {
        "src": "/case-studies/laprendoconsport/social-cover.png",
        "alt": "Copertina Laprendoconsport con fotografie sportive sovrapposte e nome bianco su fondo scuro colorato",
        "caption": "Una copertina che collega il marchio a fotografie di sport e partecipazione."
      }
    ],
    "outcome": {
      "title": "Una base pronta per essere aggiornata.",
      "body": "Ho concluso il tirocinio consegnando una piattaforma con pagine e identità visiva definite, pronta per la gestione futura del team di comunicazione. È stata l’occasione per seguire un progetto dall’analisi del marchio allo sviluppo, fino alla proposta editoriale. La tesi raccoglie questo percorso.",
      "points": [
        "Tirocinio e progetto conclusi",
        "Identità e piattaforma realizzate",
        "Tesi triennale · 2025"
      ]
    }
  },

  {
    "slug": "astergift",
    "title": "AsterGift",
    "eyebrow": "Progettazione grafica · Progetto universitario",
    "summary": "Un’identità per un servizio immaginario di stelle da regalare, tra richiami alla gioielleria e un immaginario giocoso.",
    "year": "",
    "context": "Esame di Progettazione grafica · Informatica Umanistica",
    "status": "Progetto didattico concluso",
    "services": [
      "Concept",
      "Identità visiva",
      "Progetto grafico del sito"
    ],
    "role": "Ideazione e progettazione grafica",
    "theme": {
      "background": "#f1edf8",
      "surface": "#ffffff",
      "ink": "#17121f",
      "muted": "#62586e",
      "accent": "#725AC1",
      "accentInk": "#17121f",
      "fontDisplay": "var(--font-display)",
      "fontBody": "Inter, Arial, sans-serif"
    },
    "challenge": {
      "title": "Inventare il servizio, poi dargli un volto.",
      "body": "Per l’esame di Progettazione grafica dovevamo inventare un sito su cui sviluppare una brand identity. Ho immaginato AsterGift: un servizio fittizio per regalare una stella, scegliendo un nome e un pacchetto. Il tema mi permetteva di lavorare insieme sull’immaginario dello spazio e su quello del regalo."
    },
    "solution": {
      "title": "Un tono elegante, con spazio al gioco.",
      "body": "Ho accostato due riferimenti: la composizione dei siti di gioielleria e moda, e l’immaginario più giocoso dei siti di cartomanzia. Titoli con grazie, cieli notturni e fondi neri incontrano stelle decorative, viola e azzurro chiaro. Il nome unisce il richiamo alle stelle di “Aster” alla parola inglese “Gift”, rendendo subito riconoscibile l’idea del regalo."
    },
    "visualTitle": "Le bozze e il marchio",
    "visualIntro": "Ho realizzato diverse prove a mano e il segno finale. Ho sperimentato diverse forme della A, combinandole con stelle e scie, fino a far diventare il vuoto una parte del simbolo.",
    "logoStudy": [
      {
        "src": "/case-studies/astergift/schizzi.jpeg",
        "label": "Le prime prove sulla A",
        "note": "Lettere aperte, stelle al centro e scie diagonali: gli schizzi esplorano modi diversi di tenere insieme l’iniziale e il tema celeste."
      },
      {
        "src": "/case-studies/astergift/marchio.svg",
        "label": "La stella attraversa la lettera",
        "note": "Una stella in negativo taglia la A. La scia prolunga il taglio e richiama una cometa, lasciando un segno compatto che funziona anche da solo."
      },
      {
        "src": "/case-studies/astergift/logotipo.png",
        "label": "Nome e messaggio",
        "note": "Il nome in maiuscolo è accompagnato da “Regala una stella”. Il sottotitolo chiarisce il servizio immaginato e completa il simbolo."
      }
    ],
    "palette": [
      {
        "name": "Viola · Slate blue",
        "hex": "#725AC1"
      },
      {
        "name": "Ice blue",
        "hex": "#90EDE8"
      },
      {
        "name": "Nero",
        "hex": "#000000"
      }
    ],
    "paletteNote": "Il viola identifica il progetto, il nero richiama il cielo notturno e l’Ice blue introduce un contrasto più leggero nelle forme e nelle offerte.",
    "typography": [
      {
        "name": "DM Serif Display",
        "usage": "Titoli e messaggi principali",
        "sample": "Regala una stella."
      },
      {
        "name": "Myriad Pro",
        "usage": "Testi e contenuti di corpo",
        "sample": "Un nome, un pensiero, un regalo."
      }
    ],
    "typeNote": "DM Serif Display per i titoli e Myriad Pro per i testi.",
    "process": [
      {
        "title": "Sperimentare prima di scegliere.",
        "body": "Negli schizzi ho provato iniziali più morbide e più geometriche, con la stella dentro o fuori dalla lettera. La soluzione finale riunisce i due elementi attraverso un taglio diagonale, così che il simbolo racconti il tema anche senza il nome."
      },
      {
        "title": "Ripetere un elemento, variarne la forma.",
        "body": "Stelle a più punte e sagome luminose tornano come cornici, piccoli accenti e supporti per i numeri. Le ho usate per collegare la pagina web ai materiali stampati, mantenendo una certa varietà nelle composizioni."
      },
      {
        "title": "Provare l’identità su supporti diversi.",
        "body": "Ho applicato il marchio a un biglietto con busta, a un manifesto, a un pieghevole e a un mockup digitale. Queste prove mi servivano per osservare come cambiavano gerarchie e proporzioni passando da una superficie all’altra. Offerte, concorsi e dichiarazioni commerciali nei mockup fanno parte della simulazione didattica."
      }
    ],
    "screenshots": [
      {
        "src": "/case-studies/astergift/tavola.jpg",
        "alt": "Tavola AsterGift con testata, buste, telefono, testimonianze simulate e pacchetto Silver",
        "caption": "Tavola del progetto · identità e applicazioni web",
        "size": "wide"
      },
      {
        "src": "/case-studies/astergift/biglietto.png",
        "alt": "Marchio viola AsterGift su biglietto bianco appoggiato a una busta",
        "caption": "Il marchio su carta: un’applicazione essenziale che lascia spazio al simbolo."
      },
      {
        "src": "/case-studies/astergift/manifesto.png",
        "alt": "Mockup di manifesto AsterGift con cielo stellato e fascia viola",
        "caption": "Manifesto per una promozione immaginaria: fotografia, stelle e titoli con grazie."
      },
      {
        "src": "/case-studies/astergift/pieghevole.png",
        "alt": "Pieghevole AsterGift a tre ante con stelle azzurre numerate",
        "caption": "Il pieghevole organizza i contenuti in tre passaggi, evidenziati dalle stelle Ice blue. Testi commerciali simulati per l’esame."
      },
      {
        "src": "/case-studies/astergift/digitale.png",
        "alt": "Mockup di tablet con composizione AsterGift viola e cielo stellato",
        "caption": "L’applicazione digitale riprende il contrasto tra cielo notturno, viola e logotipo."
      }
    ],
    "outcome": {
      "title": "Un esercizio di coerenza visiva.",
      "body": "AsterGift mi ha permesso di partire da un servizio inventato e sviluppare un’identità attraverso schizzi, marchio, tipografia e applicazioni. La pagina web e i mockup documentano un esercizio universitario di progettazione grafica, con un linguaggio comune tra supporti diversi.",
      "points": [
        "Concept e studio del marchio",
        "Palette e tipografia definite",
        "Applicazioni web e su carta"
      ]
    }
  },

  {
    "slug": "nasa",
    "title": "NASA Project",
    "eyebrow": "Progettazione web · Il mio primo sito",
    "summary": "Missione Pianeta Rosso: il mio primo esercizio per mettere insieme pagine, immagini e piccole interazioni.",
    "year": "",
    "context": "Esame di Progettazione web · Informatica Umanistica",
    "status": "Progetto universitario",
    "role": "Progettazione e sviluppo del sito",
    "services": [
      "HTML",
      "CSS",
      "JavaScript",
      "Organizzazione dei contenuti"
    ],
    "website": "/ppw/index.html",
    "theme": {
      "background": "#080808",
      "surface": "#181818",
      "ink": "#ffffff",
      "muted": "#bcbcbc",
      "accent": "#bc6f03",
      "accentInk": "#ffffff",
      "fontDisplay": "var(--font-display)",
      "fontBody": "Inter, Arial, sans-serif"
    },
    "challenge": {
      "title": "Partire dalle basi.",
      "body": "Questo è il primo sito che ho realizzato, per l’esame di Progettazione web. Ho scelto il tema dell’esplorazione di Marte e della missione di Perseverance: un argomento che mi permetteva di organizzare testi, fotografie, contenuti multimediali e qualche interazione in un sito semplice."
    },
    "solution": {
      "title": "Quattro sezioni e un tema comune.",
      "body": "La navigazione separa la missione, il viaggio dalla Terra a Marte, il quiz e la presentazione personale. Ho usato un fondo nero e immagini grandi, con un colore diverso per ogni sezione. È un primo tentativo di dare continuità grafica a più pagine, mentre imparavo a costruirne la struttura."
    },
    "visualTitle": "Le scelte grafiche",
    "visualIntro": "Il marchio MARS torna nella navigazione con accenti diversi. Le varianti fanno parte dello stesso sistema cromatico delle pagine.",
    "logoStudy": [
      {
        "src": "/ppw/images/brown-logo.png",
        "label": "La missione",
        "note": "Il nome MARS è affiancato dal simbolo del rover in un cerchio ocra. La scritta chiara emerge sul fondo nero della navigazione."
      },
      {
        "src": "/ppw/images/blue-logo.png",
        "label": "Dalla Terra a Marte",
        "note": "La variante blu accompagna la sezione sul viaggio e sulla tecnologia, mantenendo la stessa forma del marchio."
      },
      {
        "src": "/ppw/images/violet-logo.png",
        "label": "Il quiz",
        "note": "La variante rosa-viola riprende l’accento della pagina del quiz. Cambia il colore, mentre il riferimento visivo resta riconoscibile."
      }
    ],
    "palette": [
      {
        "name": "Missione",
        "hex": "#BC6F03"
      },
      {
        "name": "Viaggio",
        "hex": "#0093E9"
      },
      {
        "name": "Quiz",
        "hex": "#FF3CAC"
      },
      {
        "name": "Presentazione",
        "hex": "#399C46"
      },
      {
        "name": "Fondo",
        "hex": "#000000"
      }
    ],
    "paletteNote": "Quattro accenti distinguono le pagine e tornano nella navigazione.",
    "typography": [
      {
        "name": "Orbitron",
        "usage": "Titoli dal carattere tecnologico",
        "sample": "Missione Pianeta Rosso"
      },
      {
        "name": "DM Sans",
        "usage": "Testi e navigazione",
        "sample": "Dalla Terra a Marte"
      }
    ],
    "typeNote": "Orbitron richiama il tema spaziale con forme geometriche; DM Sans accompagna i testi e i collegamenti.",
    "process": [
      {
        "title": "Dare un ordine ai materiali.",
        "body": "La pagina della missione alterna la fotografia di Marte, il rover, gli obiettivi e contenuti dedicati a Ingenuity. La sezione sul viaggio raccoglie sviluppo, componenti e fasi dell’atterraggio. Dividere i materiali in argomenti è stato uno dei primi lavori di progettazione del sito."
      },
      {
        "title": "Provare le prime interazioni.",
        "body": "Ho affiancato alle pagine informative un quiz con domande, avanzamento e risultato, oltre a sequenze di immagini e contenuti audio e video. Sono esercizi semplici con cui ho iniziato a collegare i comandi dell’utente a un cambiamento nella pagina."
      },
      {
        "title": "Un punto di partenza nel percorso.",
        "body": "Oggi farei diverse scelte grafiche in modo diverso. Conservo questo sito perché documenta l’inizio: passare da contenuti raccolti a pagine collegate, e da una pagina statica alle prime funzioni in JavaScript."
      }
    ],
    "screenshots": [
      {
        "src": "/case-studies/originals/ppw.jpeg",
        "caption": "La missione · apertura con Marte e navigazione principale",
        "alt": "Testata Missione Pianeta Rosso con immagine di Marte",
        "size": "wide"
      },
      {
        "src": "/case-studies/originals/ppw-2.jpeg",
        "caption": "Gli obiettivi · schede con icone e informazioni",
        "alt": "Tre schede dedicate agli obiettivi della missione di Perseverance",
        "size": "wide"
      },
      {
        "src": "/case-studies/originals/ppw-3.jpeg",
        "caption": "Il quiz · una delle prime interazioni in JavaScript",
        "alt": "Quiz sulla missione con grafica del paracadute e sfondo sfumato",
        "size": "wide"
      }
    ],
    "outcome": {
      "title": "Il sito da cui ho cominciato.",
      "body": "Un progetto piccolo, utile per imparare a organizzare un sito completo e a far dialogare HTML, CSS e JavaScript. Nel portfolio rappresenta il primo passo del mio percorso sul web.",
      "points": [
        "Primo sito universitario",
        "Pagine collegate",
        "Prime interazioni JavaScript"
      ]
    }
  },
  {
    "slug": "sarcofago-tebanianus",
    "title": "Il Sarcofago Tebanianus",
    "eyebrow": "Grafica 3D per i beni culturali · Progetto universitario",
    "summary": "Osservare un reperto, studiarne i dettagli, contestualizzarlo nel luogo a cui appartiene.",
    "year": "",
    "context": "Esame di Grafica 3D per i beni culturali · Informatica Umanistica",
    "status": "Progetto didattico",
    "services": [
      "Grafica web",
      "Adattamento di 3DHOP",
      "Scrollytelling",
      "Illustrazioni SVG"
    ],
    "role": "Progettazione grafica e sviluppo dell’esperienza web",
    "website": "/3D/index.html",
    "theme": {
      "background": "#050505",
      "surface": "#151411",
      "ink": "#f5efe5",
      "muted": "#c0b9ad",
      "accent": "#d7b46a",
      "accentInk": "#f5efe5",
      "fontDisplay": "var(--font-display)",
      "fontBody": "Inter, Arial, sans-serif"
    },
    "challenge": {
      "title": "Accompagnare lo sguardo.",
      "body": "Per l’esame di Grafica 3D per i beni culturali ho lavorato a un sito dedicato al Sarcofago Tebanianus, nel Camposanto Monumentale di Pisa. Volevo affiancare all’esplorazione del modello un percorso che aiutasse a osservare le decorazioni e a capire come si distribuiscono sulle sue superfici."
    },
    "solution": {
      "title": "Il modello segue il racconto.",
      "body": "Ho adattato 3DHOP alla grafica e alla struttura del sito. Nella lettura guidata il modello rimane accanto ai testi: scorrendo, l’inquadratura cambia per mostrare la parte descritta. In una seconda modalità si può esplorare liberamente il reperto attraverso un pannello di comandi dedicato."
    },
    "visualTitle": "Le decorazioni del camposanto",
    "visualIntro": "Ho ripreso in SVG motivi delle decorazioni tombali osservate nel Camposanto. A questi si affiancano i disegni dei rilievi del sarcofago, usati per accompagnare la lettura del modello.",
    "logoStudy": [
      {
        "src": "/3D/resources/svg decorativi/incappucciati.svg",
        "label": "Figure incappucciate",
        "note": "Le due figure si dispongono simmetricamente intorno al motivo centrale. Nel sito il disegno compare come ornamento ai margini della testata."
      },
      {
        "src": "/3D/resources/svg decorativi/fiori.svg",
        "label": "Motivo floreale",
        "note": "Il ramo, le foglie e i fiori diventano un elemento lineare: una presenza leggera che richiama le decorazioni del luogo."
      },
      {
        "src": "/3D/resources/svg sarcofago/campo_sx.svg",
        "label": "Un dettaglio del rilievo",
        "note": "Il disegno del campo sinistro isola le figure della scena. Accanto al 3D, il tratto aiuta a riconoscerne i contorni."
      }
    ],
    "palette": [
      {
        "name": "Fondo",
        "hex": "#050505"
      },
      {
        "name": "Testo",
        "hex": "#F5EFE5"
      },
      {
        "name": "Accento oro",
        "hex": "#D7B46A"
      }
    ],
    "paletteNote": "Il fondo scuro lascia emergere il reperto; l’oro collega titoli, ornamenti e punti di attenzione sul modello.",
    "typography": [
      {
        "name": "Cinzel Decorative",
        "usage": "Titoli del sito originale",
        "sample": "Il Sarcofago Tebanianus"
      },
      {
        "name": "Montserrat",
        "usage": "Testi del sito originale",
        "sample": "Osservare le forme, leggere i dettagli."
      },
      {
        "name": "JetBrains Mono",
        "usage": "Etichette e numerazione",
        "sample": "01 / 06 · Struttura e rilievo"
      }
    ],
    "typeNote": "Cinzel Decorative per i titoli, Montserrat per la lettura e JetBrains Mono per le etichette: tre registri che distinguono racconto e informazioni più tecniche.",
    "process": [
      {
        "title": "Preparare il modello senza perdere il rilievo.",
        "body": "Sono partito dal modello fotogrammetrico esportato da Metashape. In MeshLab ho controllato le componenti isolate e applicato uno smoothing leggero, con una sola iterazione, per attenuare il rumore mantenendo i dettagli scultorei. In Blender ho corretto l’orientamento e applicato le trasformazioni prima dell’esportazione: un riferimento coerente serviva anche a posizionare i punti di attenzione sul modello."
      },
      {
        "title": "Adattare 3DHOP all’interfaccia.",
        "body": "Ho configurato il caricamento del modello NXZ, lo sfondo trasparente e i limiti di rotazione, spostamento e zoom. Ho sostituito la toolbar standard con comandi integrati nella pagina: viste predefinite, illuminazione, misurazione e acquisizione di un’immagine. Il mio lavoro riguarda l’adattamento del visualizzatore e dell’interfaccia."
      },
      {
        "title": "Sei tappe, sei punti di vista.",
        "body": "Lo scrollytelling passa dalla struttura generale ai festoni, ai due campi figurati, al retro e ai lati minori. Quando una scheda entra in lettura, la camera raggiunge l’inquadratura prevista in circa un secondo. Dove presente, un punto dorato evidenzia brevemente il dettaglio, poi scompare e lascia partire il disegno SVG: prima il volume, poi il punto da osservare, infine il contorno."
      },
      {
        "title": "Il tratto che si disegna mentre si legge.",
        "body": "Gli SVG dei rilievi e gli ornamenti condividono un tratto color oro. L’animazione ne rivela progressivamente i contorni, riprendendo sul piano grafico il gesto di soffermarsi su una parte del reperto."
      },
      {
        "title": "Dalla visita guidata all’esplorazione libera.",
        "body": "Dopo il racconto, il pannello di esplorazione lascia usare direttamente il modello. La versione attuale dell’esperienza 3D è pensata per desktop; su mobile il sito originale mostra un avviso dedicato."
      },
      {
        "title": "Un visualizzatore, due modi di osservare.",
        "body": "Ho riutilizzato lo stesso visualizzatore 3DHOP tra apertura, racconto ed esplorazione libera, spostandolo nelle diverse sezioni della pagina. Durante il racconto rimane accanto alle schede; nella parte libera lascia usare i comandi. Ho adattato anche le frecce di spostamento alla vista del modello, così che i controlli restino coerenti quando si passa dal fronte al retro."
      },
      {
        "title": "Ritrovare il reperto nel suo ambiente.",
        "body": "Al modello del sarcofago ho affiancato una vista del Camposanto in Gaussian Splatting, integrata con Luma e Three.js in un visualizzatore separato. Arrivando alla sezione dedicata al luogo, una panoramica conduce verso la collocazione del reperto; al termine compare il riferimento dorato sulla mappa. Il passaggio collega l’osservazione dell’oggetto allo spazio che lo ospita."
      }
    ],
    "screenshots": [
      {
        "src": "/case-studies/originals/3d.png",
        "alt": "Testata scura del Sarcofago Tebanianus con titolo oro e ornamenti lineari",
        "caption": "La testata e i richiami grafici al Camposanto",
        "size": "wide"
      },
      {
        "src": "/case-studies/originals/3d-2.png",
        "alt": "Modello 3D affiancato alla prima scheda e al disegno del rilievo",
        "caption": "Scrollytelling · prima tappa: struttura e rilievo"
      },
      {
        "src": "/case-studies/originals/3d-3.png",
        "alt": "Sezione dedicata al Camposanto con vista del cortile e localizzazione del reperto",
        "caption": "Il contesto · nel Camposanto Monumentale di Pisa"
      }
    ],
    "outcome": {
      "title": "Unire grafica, racconto e interazione.",
      "body": "Questo progetto mi ha fatto lavorare sul rapporto tra contenuto culturale e strumenti web: preparare il modello, scegliere cosa mostrare, guidare lo sguardo e usare il disegno per sostenere la lettura. La vista dell’ambiente completa il percorso, riportando il reperto nel Camposanto.",
      "points": [
        "Preparazione del modello e integrazione 3DHOP",
        "Sei tappe con camera, punti di attenzione e SVG",
        "Gaussian Splatting per il contesto"
      ]
    }
  },

  {
    "slug": "bussola-infouma",
    "title": "La Bussola di Infouma",
    "eyebrow": "Progetto personale · Risorse universitarie",
    "summary": "Un posto da cui partire per trovare link, orari e informazioni utili alla vita universitaria.",
    "year": "",
    "context": "Progetto personale per gli studenti di Informatica Umanistica",
    "status": "Progetto personale",
    "services": [
      "Organizzazione dei contenuti",
      "Interfaccia",
      "Sviluppo web"
    ],
    "role": "Ideazione, progettazione e sviluppo",
    "website": "/bussola/index.html",
    "theme": {
      "background": "#030305",
      "surface": "#161618",
      "ink": "#F0F0F2",
      "muted": "#8A8A9B",
      "accent": "#D4D4D8",
      "accentInk": "#F0F0F2",
      "fontDisplay": "var(--font-display)",
      "fontBody": "Inter, Arial, sans-serif"
    },
    "challenge": {
      "title": "Orientarsi tra risorse sparse.",
      "body": "La Bussola nasce come progetto personale legato alla mia esperienza in Informatica Umanistica. Portali, orari e informazioni pratiche si trovano in posti diversi: ho voluto raccogliere i punti di accesso in una pagina da consultare quando serve, organizzata intorno alle attività degli studenti."
    },
    "solution": {
      "title": "Partire da quello che si deve fare.",
      "body": "La home distingue link utili, lezioni, aule libere e domande frequenti. Ogni voce ha un titolo breve e una descrizione che anticipa la destinazione. I collegamenti alle mappe dei poli completano il percorso, rimandando anche a strumenti esterni."
    },
    "visualTitle": "Un’immagine per orientarsi",
    "visualIntro": "La bussola rende immediata l’idea del progetto. Gli asset illustrati conservati nel sito affiancano un’interfaccia che oggi usa anche icone lineari e schede essenziali.",
    "logoStudy": [
      {
        "src": "/bussola/assets/compass.webp",
        "label": "La bussola",
        "note": "Una bussola dorata, con quadrante chiaro e ago rosso, introduce il progetto. Il volume dell’illustrazione la distingue dal fondo scuro."
      },
      {
        "src": "/bussola/assets/book.webp",
        "label": "Le informazioni come piccolo manuale",
        "note": "Il libro con il punto interrogativo appartiene al repertorio illustrato del sito. Colori pieni e forme arrotondate richiamano un oggetto familiare."
      }
    ],
    "palette": [
      {
        "name": "Fondo",
        "hex": "#030305"
      },
      {
        "name": "Testo",
        "hex": "#F0F0F2"
      },
      {
        "name": "Testo secondario",
        "hex": "#8A8A9B"
      },
      {
        "name": "Accento neutro",
        "hex": "#D4D4D8"
      }
    ],
    "paletteNote": "La Bussola comprende più temi: questa palette descrive il fondo scuro e i toni neutri, mentre le varianti cambiano colori e caratteri.",
    "typography": [
      {
        "name": "DM Sans",
        "usage": "Tema Original · testi",
        "sample": "Link utili, lezioni e aule."
      },
      {
        "name": "Bricolage Grotesque",
        "usage": "Tema Nord · carattere",
        "sample": "Da dove vuoi partire?"
      }
    ],
    "typeNote": "Il tema Original abbina Fraunces e DM Sans. Le altre varianti esplorano registri diversi: Bricolage Grotesque nel tema Nord, Instrument Serif in Letterato, Syne e JetBrains Mono in Neo.",
    "process": [
      {
        "title": "Organizzare per necessità.",
        "body": "Ho separato le risorse da consultare, gli orari e le informazioni sugli spazi. La home funziona come un indice: poche categorie ampie permettono di scegliere una direzione prima di entrare nei dettagli."
      },
      {
        "title": "Tenere riconoscibili le destinazioni.",
        "body": "Schede, icone e descrizioni brevi rendono esplicito il contenuto dei collegamenti. Le mappe esterne sono indicate come tali, mentre le sezioni interne mantengono una navigazione comune."
      },
      {
        "title": "Lasciare scegliere l’aspetto.",
        "body": "Il pannello delle impostazioni permette di cambiare tema e, nelle varianti previste, modalità chiara o scura. Le preferenze vengono conservate nel browser. Ho usato queste varianti per sperimentare caratteri e atmosfere diverse mantenendo gli stessi contenuti."
      }
    ],
    "screenshots": [
      {
        "src": "/case-studies/originals/bussola.jpeg",
        "alt": "Schermata della Bussola con illustrazione dorata, titolo e ricerca",
        "caption": "Una versione del progetto conservata nel portfolio."
      },
      {
        "src": "/case-studies/originals/bussola-2.jpeg",
        "alt": "Schermata delle risorse della Bussola",
        "caption": "L’organizzazione delle risorse nella versione documentata."
      },
      {
        "src": "/case-studies/originals/bussola-3.jpeg",
        "alt": "Pagina interna della Bussola",
        "caption": "Dettaglio dell’interfaccia conservata."
      }
    ],
    "outcome": {
      "title": "Un progetto vicino alla vita da studente.",
      "body": "La Bussola è uno spazio personale in cui mettere insieme organizzazione dei contenuti e prove di interfaccia. Il suo obiettivo è rendere più facile ritrovare una risorsa utile, mantenendo chiara la distinzione tra il progetto e i servizi universitari a cui rimanda.",
      "points": [
        "Iniziativa personale",
        "Risorse organizzate per attività",
        "Temi e preferenze nel browser"
      ]
    }
  },
  {
    "slug": "cineo",
    "title": "CINeo",
    "eyebrow": "Biblioteche digitali · Progetto universitario",
    "summary": "Trenta film raccolti in una biblioteca digitale, con una grafica che richiama le insegne luminose del cinema.",
    "year": "",
    "context": "Esame di Biblioteche digitali · Informatica Umanistica",
    "status": "Progetto universitario",
    "services": [
      "Biblioteca digitale",
      "Metadati",
      "Grafica dell’interfaccia"
    ],
    "role": "Organizzazione della collezione e personalizzazione grafica",
    "website": "/cineo/index.html",
    "theme": {
      "background": "#0d0812",
      "surface": "#161022",
      "ink": "#f5e9d0",
      "muted": "#c2b7ca",
      "accent": "#ffd166",
      "accentInk": "#f5e9d0",
      "fontDisplay": "var(--font-display)",
      "fontBody": "Inter, Arial, sans-serif"
    },
    "challenge": {
      "title": "Dare una struttura a una raccolta di film.",
      "body": "Per l’esame di Biblioteche digitali ho lavorato a CINeo, una collezione dedicata a trenta film. Il software originale era Greenstone 3. Il progetto mette in relazione le opere con i loro materiali e offre più modi per cercarle, passando dalla scelta di una locandina alla consultazione della scheda."
    },
    "solution": {
      "title": "Il catalogo si veste come un palinsesto.",
      "body": "Ho lavorato sull’organizzazione dei contenuti e sulla veste grafica della biblioteca. Fondo quasi nero, rosso velluto e accenti luminosi richiamano l’ingresso di una sala. Le locandine guidano l’esplorazione, mentre titoli e metadati mantengono leggibili le informazioni della collezione."
    },
    "visualTitle": "Un’insegna e un muro di locandine",
    "visualIntro": "La grafica riprende alcuni elementi del cinema: lampadine, contrasti luminosi e titoli da insegna. Le locandine restano materiali della collezione, con la propria identità visiva.",
    "logoStudy": [
      {
        "src": "/cineo/assets/cineo-icon.png",
        "label": "L’insegna CINeo",
        "note": "Il nome chiaro con contorno rosa emerge da un fondo scuro a raggi. Una cornice dorata e una fila di lampadine completano il richiamo al cinema."
      },
      {
        "src": "/cineo/assets/posters/01-interstellar.jpg",
        "label": "La locandina come fulcro",
        "note": "La copertina permette di riconoscere il film prima di leggere la scheda. Nel catalogo è accompagnata da titolo, regista, anno e genere."
      }
    ],
    "palette": [
      {
        "name": "Notte",
        "hex": "#0D0812"
      },
      {
        "name": "Velluto",
        "hex": "#3D0A14"
      },
      {
        "name": "Neon rosa",
        "hex": "#FF2E63"
      },
      {
        "name": "Oro",
        "hex": "#FFD166"
      },
      {
        "name": "Crema",
        "hex": "#F5E9D0"
      }
    ],
    "paletteNote": "Il fondo scuro raccoglie i contenuti, rosa e oro evidenziano titoli, cornici e controlli.",
    "typography": [
      {
        "name": "Limelight",
        "usage": "Titoli e insegna",
        "sample": "CINeo · Collezione di film"
      },
      {
        "name": "Oswald",
        "usage": "Navigazione e testi",
        "sample": "Esplora per titolo, regista, genere o anno."
      }
    ],
    "typeNote": "Il tema usa Limelight e Oswald: il primo richiama la tipografia delle insegne, il secondo ha forme strette adatte a etichette e informazioni. Le immagini originali documentano l’aspetto del marchio.",
    "process": [
      {
        "title": "Collegare i materiali a un’opera.",
        "body": "Ogni film raccoglie informazioni descrittive e rimandi a materiali diversi: trama, citazioni, sceneggiatura, trailer e colonna sonora. La scheda li presenta in sezioni, rendendo il film il punto da cui iniziare la consultazione."
      },
      {
        "title": "Usare i metadati per esplorare.",
        "body": "La collezione fa riferimento a Dublin Core. Titolo, autore, data e soggetti descrivono le opere e sostengono i percorsi di navigazione. L’interfaccia permette di sfogliare per titolo, regista, genere e anno, oppure di cercare in campi specifici."
      },
      {
        "title": "Personalizzare Greenstone.",
        "body": "Il lavoro originale nasce in Greenstone 3: ho dato alla collezione un tema grafico riconoscibile, intervenendo su gerarchie, colori e presentazione delle schede. Il riferimento al cinema accompagna la consultazione senza togliere spazio alle informazioni catalografiche."
      },
      {
        "title": "Conservare una versione consultabile.",
        "body": "Nel portfolio è disponibile una ricostruzione statica in HTML e JavaScript, che conserva il tema e rende esplorabili i contenuti senza avviare Greenstone. È una versione dimostrativa del progetto originale, pensata per schermi ampi."
      }
    ],
    "screenshots": [],
    "outcome": {
      "title": "Grafica e organizzazione della conoscenza.",
      "body": "CINeo è stato un esercizio per mettere in relazione materiali diversi e tradurre la struttura di una biblioteca digitale in una pagina da esplorare. Il tema cinematografico dà carattere alla raccolta, mentre i metadati offrono percorsi alternativi per trovare le opere.",
      "points": [
        "Progetto originale in Greenstone 3",
        "Collezione di trenta film",
        "Demo statica nel portfolio"
      ]
    }
  },

  {
    "slug": "blogowl",
    "title": "BlogOwl",
    "eyebrow": "PHP · Progetto universitario",
    "summary": "Un progetto di blog per l’esame PHP, con molta attenzione a come dare spazio ai contenuti.",
    "year": "",
    "context": "Esame PHP · Informatica Umanistica",
    "status": "Progetto universitario",
    "role": "Progettazione grafica dell’interfaccia e sviluppo",
    "services": [
      "PHP",
      "Grafica web",
      "Temi",
      "Navigazione e interfaccia"
    ],
    "website": "/bdd/login.html",
    "theme": {
      "background": "#f4f4f4",
      "surface": "#ffffff",
      "ink": "#222222",
      "muted": "#606060",
      "accent": "#6a0dad",
      "accentInk": "#ffffff",
      "fontDisplay": "var(--font-display)",
      "fontBody": "Inter, Arial, sans-serif"
    },
    "challenge": {
      "title": "Molte funzioni, una pagina da leggere.",
      "body": "BlogOwl nasce come progetto universitario per un esame di PHP. Accanto al lavoro sulle funzioni del blog, ho dedicato molta attenzione alla grafica: volevo distinguere contenuti, navigazione e comandi senza riempire ogni parte dello schermo."
    },
    "solution": {
      "title": "Spazio al centro, strumenti ai lati.",
      "body": "Ho lavorato su colonne di lettura contenute, margini ampi e componenti arrotondati. I menu laterali raccolgono le azioni e si aprono quando richiesti. I temi permettono di cambiare il carattere visivo dei blog, mantenendo una struttura comune per orientarsi."
    },
    "visualTitle": "Il gufo e le illustrazioni",
    "visualIntro": "Il viola identifica l’interfaccia principale. Il marchio e le illustrazioni presenti nel sito accompagnano accesso, creazione e gestione dei contenuti.",
    "logoStudy": [
      {
        "src": "/bdd/illustrazioni/logo-navbar.svg",
        "label": "Il marchio nella navigazione",
        "note": "Il gufo stilizzato, viola e nero, affianca il nome BlogOwl. È un segno compatto che rimane leggibile nella barra superiore."
      },
      {
        "src": "/bdd/illustrazioni/login-ill.svg",
        "label": "L’ingresso nel sito",
        "note": "Una figura davanti a una porta accompagna l’accesso. La scena usa pochi colori, con il viola che richiama i pulsanti principali."
      },
      {
        "src": "/bdd/illustrazioni/blog-temi.svg",
        "label": "La scelta del tema",
        "note": "Quattro piccole anteprime mostrano il cambio di colore e di carattere: viola, bianco e nero, blu e verde. La scelta del tema diventa visibile prima di applicarla."
      }
    ],
    "palette": [
      {
        "name": "Viola principale",
        "hex": "#6A0DAD"
      },
      {
        "name": "Fondo",
        "hex": "#F4F4F4"
      },
      {
        "name": "Superfici",
        "hex": "#FFFFFF"
      },
      {
        "name": "Tema essenziale",
        "hex": "#000000"
      },
      {
        "name": "Tema blu",
        "hex": "#016FB9"
      },
      {
        "name": "Tema verde",
        "hex": "#365232"
      }
    ],
    "paletteNote": "Il viola appartiene all’interfaccia di base; nero, blu e verde identificano le varianti dei blog.",
    "typography": [
      {
        "name": "Bricolage Grotesque",
        "usage": "Titoli dell’interfaccia principale",
        "sample": "Uno spazio per le tue storie."
      },
      {
        "name": "Arial",
        "usage": "Testi e controlli",
        "sample": "Leggi, scrivi, ritrova i tuoi post."
      },
      {
        "name": "Playfair Display",
        "usage": "Titoli del tema in bianco e nero",
        "sample": "Un diario da sfogliare."
      },
      {
        "name": "DynaPuff",
        "usage": "Titoli del tema blu",
        "sample": "Idee da condividere."
      },
      {
        "name": "Syne",
        "usage": "Titoli del tema verde",
        "sample": "Una voce personale."
      }
    ],
    "typeNote": "I temi modificano anche il carattere dei titoli: dal registro editoriale di Playfair Display alle forme più giocose di DynaPuff, fino a Syne.",
    "process": [
      {
        "title": "Ridurre il carico visivo.",
        "body": "Ho lasciato spazio tra i blocchi e limitato la larghezza dei contenuti principali. Fondo chiaro, superfici bianche e bordi leggeri distinguono le aree senza usare un colore diverso per ogni elemento. Il viola guida l’attenzione verso le azioni principali."
      },
      {
        "title": "Menu laterali, aperti al momento giusto.",
        "body": "Navigazione, account e creazione dei contenuti sono raccolti in pannelli dedicati. Spostare questi comandi fuori dalla colonna centrale permette di mostrarli quando servono e di lasciare più spazio alla lettura quando sono chiusi."
      },
      {
        "title": "Più temi sulla stessa struttura.",
        "body": "Le varianti cambiano colori, sfondi e font dei titoli. Ho mantenuto componenti e organizzazione comuni, così da sperimentare identità diverse per i blog senza dover riprogettare ogni schermata."
      },
      {
        "title": "Il contesto tecnico del progetto.",
        "body": "Il lavoro nasce per l’esame PHP. La versione conservata nel portfolio è una dimostrazione nel browser con dati gestiti in JavaScript: consente di esplorare l’interfaccia, mentre questo studio si concentra sulle scelte grafiche del progetto universitario."
      }
    ],
    "screenshots": [
      {
        "src": "/case-studies/originals/blogowl.jpg",
        "caption": "La pagina di accesso · gerarchie, spazi e colore principale",
        "alt": "Pagina di accesso BlogOwl con illustrazione, pulsanti e campi del modulo",
        "size": "wide"
      }
    ],
    "outcome": {
      "title": "Progettare anche lo spazio vuoto.",
      "body": "BlogOwl è stata l’occasione per affiancare allo sviluppo un lavoro più consapevole sull’interfaccia: stabilire cosa lasciare visibile, cosa raccogliere in un pannello e quanto spazio dare al contenuto.",
      "points": [
        "Temi grafici diversi",
        "Pannelli laterali",
        "Gerarchie e spaziatura"
      ]
    }
  },
  {
    "slug": "text-encoding",
    "title": "Text Encoding Project",
    "eyebrow": "Codifica di testi · Informatica Umanistica",
    "summary": "Una sola pagina, più percorsi di lettura. Tra la scansione di un giornale e le righe del suo testo.",
    "year": "2025",
    "context": "Esame di Codifica di testi · Informatica Umanistica",
    "status": "Progetto universitario",
    "role": "Progettazione dell’interfaccia e sviluppo web; codifica in collaborazione con Francisco Le Yucra",
    "services": [
      "XML/TEI",
      "HTML e CSS",
      "JavaScript",
      "Interfaccia di lettura"
    ],
    "website": "/codifica/codifica.html",
    "theme": {
      "background": "#F0EAD6",
      "surface": "#FFF8DC",
      "ink": "#3E2723",
      "muted": "#5D4037",
      "accent": "#3E2723",
      "accentInk": "#ffffff",
      "fontDisplay": "var(--font-display)",
      "fontBody": "Inter, Arial, sans-serif"
    },
    "challenge": {
      "title": "Il vincolo: tutto in una singola page.",
      "body": "Per l’esame di Codifica di testi dovevamo lavorare su testi a scelta della Rassegna Settimanale e presentarli in una single page. Ho progettato un’interfaccia che permettesse di passare tra articoli, informazioni e strumenti senza trasformare tutto in un’unica, lunghissima schermata."
    },
    "solution": {
      "title": "Sfogliare senza cambiare pagina.",
      "body": "Con CSS e JavaScript ho costruito una single page che si comporta come un piccolo sito multipagina. Le frecce avanti e indietro mostrano una sezione alla volta; il menu a comparsa permette di raggiungerla direttamente. La scansione e la trascrizione restano affiancate, con collegamenti tra le righe del testo e le zone dell’immagine."
    },
    "visualTitle": "Un’interfaccia un po’ rétro",
    "visualIntro": "Fondo color carta, marroni caldi, caratteri con grazie e icone illustrate: il linguaggio visivo tiene insieme il giornale storico e l’idea di uno strumento da consultare.",
    "logoStudy": [
      {
        "src": "/codifica/immagini/logo.webp",
        "label": "La testata della Rassegna",
        "note": "La scritta nera e allungata richiama la testata del periodico. È un riferimento alla fonte, ripreso nell’apertura dell’edizione digitale."
      },
      {
        "src": "/codifica/icone/menu.webp",
        "label": "Il menu come una cartella",
        "note": "La cartella gialla accompagna “Vai alla sezione…”. Un oggetto familiare identifica il punto da cui aprire l’indice dei contenuti."
      },
      {
        "src": "/codifica/icone/next.webp",
        "label": "Le frecce per sfogliare",
        "note": "Le frecce verdi distinguono lo spostamento tra sezioni dagli strumenti di annotazione. Restano a portata di mano nella barra inferiore."
      }
    ],
    "palette": [
      {
        "name": "Carta",
        "hex": "#F0EAD6"
      },
      {
        "name": "Crema",
        "hex": "#FFF8DC"
      },
      {
        "name": "Marrone scuro",
        "hex": "#3E2723"
      },
      {
        "name": "Marrone medio",
        "hex": "#5D4037"
      }
    ],
    "paletteNote": "I fondi chiari accompagnano la lettura, mentre il marrone scuro rende riconoscibili i comandi e i pannelli.",
    "typography": [
      {
        "name": "Crimson Text",
        "usage": "Titoli e corpo del testo",
        "sample": "La Rassegna Settimanale"
      }
    ],
    "typeNote": "Crimson Text attraversa titoli e trascrizione: la gerarchia nasce da dimensione, peso e spaziatura, mantenendo un registro vicino alla pagina stampata.",
    "process": [
      {
        "title": "Una navigazione costruita con le sezioni.",
        "body": "Il documento contiene sia gli articoli sia le informazioni sulla codifica. Il JavaScript alterna le classi CSS che mostrano o nascondono le sezioni. Le frecce seguono l’ordine dei contenuti, mentre il menu consente di saltare a un articolo o a una sezione informativa."
      },
      {
        "title": "Collegare la riga alla sua fonte.",
        "body": "Nella vista affiancata, le righe della trascrizione sono associate alle zone del facsimile. La selezione mette in evidenza la corrispondenza, così da ritrovare un passaggio nel documento originale e confrontarlo con il testo digitale."
      },
      {
        "title": "Gli strumenti si aprono quando servono.",
        "body": "Il pannello “Evidenzia” raccoglie nomi, luoghi, date, termini, istituzioni e altre categorie della codifica. Le schede di approfondimento si aprono sopra la lettura. Ho tenuto questi strumenti separati dal testo, lasciando al lettore la scelta di richiamarli."
      },
      {
        "title": "Dalla codifica alla consultazione.",
        "body": "La codifica XML/TEI è un lavoro condiviso con Francisco Le Yucra, come riportato nei crediti dell’edizione. Qui metto a fuoco la mia progettazione dell’interfaccia: il comportamento da multipagina, l’organizzazione dei controlli e la relazione visiva tra testo e scansione."
      }
    ],
    "screenshots": [
      {
        "src": "/case-studies/originals/codifica.jpeg",
        "caption": "L’apertura · informazioni sull’edizione e comandi di navigazione",
        "alt": "Pagina introduttiva della Rassegna Settimanale con barra inferiore e menu",
        "size": "wide"
      },
      {
        "src": "/case-studies/originals/codifica-2.jpeg",
        "caption": "La lettura affiancata e il pannello delle evidenziazioni",
        "alt": "Scansione a sinistra, trascrizione a destra e strumenti di evidenziazione",
        "size": "wide"
      },
      {
        "src": "/case-studies/originals/codifica-3.jpeg",
        "caption": "Un approfondimento sopra il testo",
        "alt": "Scheda di un’istituzione aperta sopra la lettura affiancata",
        "size": "wide"
      }
    ],
    "outcome": {
      "title": "Un vincolo diventato una scelta di interfaccia.",
      "body": "La single page è stata l’occasione per ragionare su come dividere i contenuti senza separarli in file diversi. Il lavoro mette insieme codifica, confronto con la fonte e un modo di navigare costruito attorno alla lettura.",
      "points": [
        "Single page a sezioni",
        "Righe collegate al facsimile",
        "Strumenti a comparsa"
      ]
    }
  }
];

export const caseStudyBySlug=(slug:string)=>caseStudies.find(item=>item.slug===slug);
