export const units = [
  {
    "title": "Fondamenti",
    "lessons": [
      {
        "id": 1,
        "title": "Che cos’è l’IA",
        "objective": "Capisci come si forma una risposta e perché vale la pena controllarla.",
        "sections": [
          {
            "title": "A cosa serve l’IA",
            "body": "L’intelligenza artificiale può riconoscere schemi, ordinare informazioni o creare contenuti. La parte del sistema che elabora una richiesta si chiama modello.",
            "visual": {
              "src": "assets/concetti/1-1.webp",
              "alt": "Un foglio con una scintilla rappresenta la creazione di contenuti."
            }
          },
          {
            "title": "Come arriva una risposta",
            "body": "Una chat elabora quello che scrivi e le informazioni che ha a disposizione. Crea la risposta un pezzo alla volta, usando ciò che ha imparato dai testi con cui è stata addestrata.",
            "visual": {
              "src": "assets/concetti/1-2.webp",
              "alt": "Due fumetti rappresentano la domanda e la risposta."
            }
          },
          {
            "title": "Perché controllarla",
            "body": "Una risposta ben scritta può contenere un errore. Prima di usarla, confronta i dati importanti con una fonte che puoi consultare.",
            "visual": {
              "src": "assets/concetti/1-3.webp",
              "alt": "Lente di ingrandimento con un segno di spunta."
            }
          }
        ],
        "questions": [
          {
            "text": "Che cosa può fare l’IA generativa?",
            "options": [
              "Mostrare solo testi già pubblicati.",
              "Creare un nuovo contenuto a partire da una richiesta.",
              "Garantire che ogni frase sia esatta."
            ],
            "correct": 1,
            "feedback": "L’IA generativa costruisce un contenuto a partire da ciò che riceve."
          },
          {
            "text": "Che cosa aiuta una chat a capire cosa vuoi?",
            "options": [
              "La richiesta e le informazioni che le dai.",
              "Il momento della giornata in cui scrivi.",
              "Il colore con cui leggi la risposta."
            ],
            "correct": 0,
            "feedback": "Una chat elabora le parole e le informazioni che riceve."
          },
          {
            "text": "Una risposta è scritta bene. Come sai se i fatti sono corretti?",
            "options": [
              "Guardi quanto è lungo il testo.",
              "Controlli se usa un tono sicuro.",
              "Confronti i fatti con una fonte affidabile."
            ],
            "correct": 2,
            "feedback": "Il modo in cui un testo è scritto e la verità dei fatti si valutano separatamente."
          }
        ]
      },
      {
        "id": 2,
        "title": "Come scrivere un prompt",
        "objective": "Impara a scrivere una richiesta chiara e facile da controllare.",
        "sections": [
          {
            "title": "Dì cosa ti serve",
            "body": "Un prompt è la richiesta che scrivi all’IA. Indica il risultato che vuoi ottenere e chi lo leggerà o userà.",
            "visual": {
              "src": "assets/concetti/2-1.webp",
              "alt": "Una freccia al centro del bersaglio rappresenta l’obiettivo."
            }
          },
          {
            "title": "Aggiungi le informazioni utili",
            "body": "Spiega ciò che la chat deve sapere per lavorare. Indica le condizioni da rispettare, come lingua, lunghezza o fonte da usare.",
            "visual": {
              "src": "assets/concetti/2-2.webp",
              "alt": "Una matita accanto a una lista rappresenta le indicazioni da dare."
            }
          },
          {
            "title": "Scegli come ricevere la risposta",
            "body": "Indica la forma della risposta. Puoi chiedere un elenco, un testo breve o una tabella. Una forma chiara rende più facile controllare il risultato.",
            "visual": {
              "src": "assets/concetti/2-3.webp",
              "alt": "Le righe di un elenco mostrano come organizzare una risposta."
            }
          }
        ],
        "questions": [
          {
            "text": "Che cos’è un prompt?",
            "options": [
              "Il risultato di un quiz.",
              "La pagina iniziale di una chat.",
              "La richiesta scritta all’IA."
            ],
            "correct": 2,
            "feedback": "Il prompt dice al sistema quale compito deve svolgere."
          },
          {
            "text": "Quali informazioni aggiungi alla richiesta?",
            "options": [
              "Quelle che aiutano a svolgere il compito.",
              "Tutto quello che sai, anche se non serve.",
              "Soltanto la lunghezza della risposta."
            ],
            "correct": 0,
            "feedback": "Il contesto serve a rendere chiaro il compito."
          },
          {
            "text": "A cosa serve chiedere una tabella o un elenco?",
            "options": [
              "A garantire che tutti i fatti siano esatti.",
              "A scegliere come sarà organizzata la risposta.",
              "A lasciare alla chat la scelta dell’obiettivo."
            ],
            "correct": 1,
            "feedback": "Una tabella e un elenco sono due modi di organizzare le informazioni."
          }
        ]
      },
      {
        "id": 3,
        "title": "Migliorare una risposta",
        "objective": "Rileggi una prima versione e scegli cosa cambiare.",
        "sections": [
          {
            "title": "Rileggi la prima versione",
            "body": "Torna alla richiesta iniziale. Cerca quali parti della risposta sono già utili e quali risultano poco chiare o incomplete.",
            "visual": {
              "src": "assets/concetti/3-1.webp",
              "alt": "Un foglio rappresenta la prima versione da rileggere."
            }
          },
          {
            "title": "Chiedi un cambiamento preciso",
            "body": "Indica la parte che vuoi cambiare e spiega come. Ricorda anche quali informazioni devono restare nella nuova versione.",
            "visual": {
              "src": "assets/concetti/3-2.webp",
              "alt": "Una matita indica la modifica di una risposta."
            }
          },
          {
            "title": "Confronta le due versioni",
            "body": "Metti a confronto le risposte. Controlla se il cambiamento funziona e se fatti, date e impegni sono stati conservati.",
            "visual": {
              "src": "assets/concetti/3-3.webp",
              "alt": "Due documenti affiancati rappresentano le versioni da confrontare."
            }
          }
        ],
        "questions": [
          {
            "text": "Da dove inizi per migliorare una risposta?",
            "options": [
              "La confronti con quello che avevi chiesto.",
              "Cambi subito tutte le informazioni.",
              "Cambi argomento senza rileggerla."
            ],
            "correct": 0,
            "feedback": "La richiesta iniziale ti aiuta a capire che cosa manca."
          },
          {
            "text": "Che cosa scrivi quando chiedi una modifica?",
            "options": [
              "Solo il numero della versione.",
              "Che cosa cambiare e che cosa tenere.",
              "Una nuova fonte per ogni parola."
            ],
            "correct": 1,
            "feedback": "Un’indicazione precisa rende più facile controllare la revisione."
          },
          {
            "text": "Dopo un cambio di tono, che cosa controlli?",
            "options": [
              "Che ogni frase sia più lunga.",
              "Che siano cambiati anche i nomi.",
              "Che le informazioni importanti siano ancora corrette."
            ],
            "correct": 2,
            "feedback": "Un cambiamento di stile può toccare anche dettagli che volevi conservare."
          }
        ]
      },
      {
        "id": 4,
        "title": "Verificare le informazioni",
        "objective": "Impara a capire quali dati sono confermati e quali richiedono un controllo.",
        "sections": [
          {
            "title": "Apri la fonte giusta",
            "body": "Cerca il documento o la pagina che può confermare la risposta. Verifica chi ha pubblicato l’informazione, quando e a quale caso si riferisce.",
            "visual": {
              "src": "assets/concetti/4-1.webp",
              "alt": "Una lente esamina un documento."
            }
          },
          {
            "title": "Confronta i dettagli",
            "body": "Controlla uno per volta i nomi, le date, gli importi o gli altri dati che ti servono. Cerca nella fonte il punto in cui quel dato è scritto.",
            "visual": {
              "src": "assets/concetti/4-2.webp",
              "alt": "Un calendario rappresenta il controllo delle date."
            }
          },
          {
            "title": "Tieni aperti i dubbi",
            "body": "Se il dato non si trova, indicane la verifica come ancora aperta. Quando due fonti si contraddicono, controlla quale è aggiornata e più vicina al tuo caso.",
            "visual": {
              "src": "assets/concetti/4-3.webp",
              "alt": "Il punto interrogativo indica un’informazione da verificare."
            }
          }
        ],
        "questions": [
          {
            "text": "Qual è il primo passo per controllare un dato importante?",
            "options": [
              "Conti quante volte compare nella risposta.",
              "Apri la fonte che può confermarlo.",
              "Chiedi un testo più lungo."
            ],
            "correct": 1,
            "feedback": "Leggere direttamente la fonte permette di verificare il dato."
          },
          {
            "text": "Che cosa fai se il dato non compare nella fonte?",
            "options": [
              "Lo segni come da verificare.",
              "Lo tratti come confermato.",
              "Lo dichiari falso senza altri controlli."
            ],
            "correct": 0,
            "feedback": "Un dato assente dalla fonte richiede un altro riscontro."
          },
          {
            "text": "Perché guardi la data di aggiornamento di una fonte?",
            "options": [
              "Per ignorare chi l’ha pubblicata.",
              "Per applicarla a qualsiasi caso.",
              "Per capire se è ancora valida."
            ],
            "correct": 2,
            "feedback": "Informazioni e procedure possono cambiare nel tempo."
          }
        ]
      }
    ]
  },
  {
    "title": "Testi, dati e contenuti",
    "lessons": [
      {
        "id": 5,
        "title": "Scrivere un’email",
        "objective": "Organizza un messaggio chiaro, dalla prima riga alla firma.",
        "sections": [
          {
            "title": "Pensa a chi scrivi",
            "body": "Individua il destinatario e la risposta che desideri. Scegli un modo di scrivere adatto alla persona e al motivo del messaggio.",
            "visual": {
              "src": "assets/concetti/5-1.webp",
              "alt": "Una scheda di contatto rappresenta il destinatario."
            }
          },
          {
            "title": "Metti in ordine il testo",
            "body": "L’oggetto anticipa il motivo dell’email. Nel testo metti prima ciò che conta, rendi la richiesta facile da trovare e chiudi con saluto e firma.",
            "visual": {
              "src": "assets/concetti/5-2.webp",
              "alt": "Una lista mostra le parti da disporre in ordine."
            }
          },
          {
            "title": "Controlla prima di inviare",
            "body": "Rileggi l’indirizzo, i nomi, le domande e le date. Apri gli allegati e verifica che siano quelli giusti.",
            "visual": {
              "src": "assets/concetti/5-3.webp",
              "alt": "Una busta con una spunta rappresenta il controllo finale."
            }
          }
        ],
        "questions": [
          {
            "text": "A che cosa serve l’oggetto dell’email?",
            "options": [
              "A far capire subito il motivo del messaggio.",
              "A prendere il posto del destinatario.",
              "A riportare tutto il testo."
            ],
            "correct": 0,
            "feedback": "L’oggetto anticipa ciò di cui parla l’email."
          },
          {
            "text": "Da che cosa dipende il tono di un’email?",
            "options": [
              "Dal numero di righe.",
              "Da chi la riceve e dal motivo per cui scrivi.",
              "Dalla presenza di un allegato."
            ],
            "correct": 1,
            "feedback": "Il tono si adatta alla persona e allo scopo."
          },
          {
            "text": "Quali elementi controlli prima di inviare?",
            "options": [
              "Solo la firma.",
              "Solo la lunghezza.",
              "Indirizzo, richieste, date e allegati."
            ],
            "correct": 2,
            "feedback": "Una rilettura aiuta a evitare errori e dimenticanze."
          }
        ]
      },
      {
        "id": 6,
        "title": "Riassumere un testo",
        "objective": "Conserva i punti importanti quando riduci un testo.",
        "sections": [
          {
            "title": "Scegli cosa tenere",
            "body": "Trova l’idea principale e separa le informazioni utili dai dettagli secondari. Tieni ciò che serve a chi leggerà il riassunto.",
            "visual": {
              "src": "assets/concetti/6-1.webp",
              "alt": "Una lista distingue le voci selezionate dalle altre."
            }
          },
          {
            "title": "Ordina i punti",
            "body": "Organizza i punti per argomento, per importanza o nell’ordine in cui sono accaduti. Distingui quello che è deciso da quello che è ancora aperto.",
            "visual": {
              "src": "assets/concetti/6-2.webp",
              "alt": "Un foglio e una matita mostrano la riorganizzazione del testo."
            }
          },
          {
            "title": "Rileggi l’originale",
            "body": "Confronta le frasi del riassunto con il testo di partenza. Controlla che il senso resti lo stesso e che i dubbi siano ancora visibili.",
            "visual": {
              "src": "assets/concetti/6-3.webp",
              "alt": "Un documento con una spunta rappresenta il confronto conclusivo."
            }
          }
        ],
        "questions": [
          {
            "text": "Da cosa dipende la scelta dei punti da tenere?",
            "options": [
              "Dal numero totale di pagine.",
              "Dall’ordine alfabetico delle parole.",
              "Dallo scopo del riassunto e da chi lo leggerà."
            ],
            "correct": 2,
            "feedback": "Un buon riassunto conserva le informazioni utili al lettore."
          },
          {
            "text": "Come riporti una decisione non ancora presa?",
            "options": [
              "Come già approvata.",
              "Come ancora aperta.",
              "Come già sostituita da un’altra decisione."
            ],
            "correct": 1,
            "feedback": "Il riassunto deve mantenere anche lo stato delle decisioni."
          },
          {
            "text": "Come controlli che il riassunto sia fedele?",
            "options": [
              "Lo confronti con il testo di partenza.",
              "Controlli solo l’ortografia.",
              "Elimini le parti che esprimono un dubbio."
            ],
            "correct": 0,
            "feedback": "Il confronto mostra se è cambiato il significato."
          }
        ]
      },
      {
        "id": 7,
        "title": "Tradurre un messaggio",
        "objective": "Mantieni il senso quando cambi lingua.",
        "sections": [
          {
            "title": "Scegli lingua e lettore",
            "body": "Decidi in quale lingua serve il testo e chi lo leggerà. Questo aiuta a scegliere parole, tono e livello di difficoltà.",
            "visual": {
              "src": "assets/concetti/7-1.webp",
              "alt": "Un viaggiatore con una mappa rappresenta il lettore in un’altra lingua."
            }
          },
          {
            "title": "Conserva il significato",
            "body": "Tradurre significa trasmettere il senso della frase. Tieni i termini importanti e controlla quelli che potrebbero avere più significati.",
            "visual": {
              "src": "assets/concetti/7-2.webp",
              "alt": "Due fumetti di colori diversi rappresentano il passaggio da una lingua all’altra."
            }
          },
          {
            "title": "Ricontrolla i dati",
            "body": "Verifica nomi, date, misure e orari. La forma può cambiare da una lingua all’altra, mentre il dato deve restare lo stesso.",
            "visual": {
              "src": "assets/concetti/7-3.webp",
              "alt": "Un orologio con una spunta rappresenta il controllo degli orari."
            }
          }
        ],
        "questions": [
          {
            "text": "Che cosa deve rimanere uguale quando traduci?",
            "options": [
              "Il significato e i dati.",
              "La posizione di ogni parola.",
              "Il numero di righe."
            ],
            "correct": 0,
            "feedback": "La frase può cambiare ordine e mantenere lo stesso significato."
          },
          {
            "text": "Quali dettagli controlli uno per uno?",
            "options": [
              "Solo gli aggettivi.",
              "Solo la prima frase.",
              "Date, orari, nomi e misure."
            ],
            "correct": 2,
            "feedback": "Un dettaglio può essere scritto in modo diverso in un’altra lingua."
          },
          {
            "text": "Come scegli quanto deve essere semplice la traduzione?",
            "options": [
              "In base al numero di caratteri.",
              "In base al lettore e al motivo per cui leggerà il testo.",
              "Sostituendo tutte le parole difficili alla cieca."
            ],
            "correct": 1,
            "feedback": "Una traduzione si adatta a chi la userà."
          }
        ]
      },
      {
        "id": 8,
        "title": "Leggere una tabella",
        "objective": "Capisci i dati e controlla il risultato di un calcolo.",
        "sections": [
          {
            "title": "Leggi le intestazioni",
            "body": "Prima dei calcoli, guarda che cosa indicano le colonne, a quale periodo si riferiscono i valori e in quale unità sono espressi.",
            "visual": {
              "src": "assets/concetti/8-1.webp",
              "alt": "Una tabella mette in evidenza la riga delle intestazioni."
            }
          },
          {
            "title": "Scegli cosa calcolare",
            "body": "Il totale somma i valori. La media li riassume con un valore centrale. Un confronto ti dice quale valore è più alto, più basso o diverso.",
            "visual": {
              "src": "assets/concetti/8-2.webp",
              "alt": "Tre barre di altezze diverse rappresentano il confronto dei valori."
            }
          },
          {
            "title": "Controlla il risultato",
            "body": "Ripeti il calcolo sui dati di partenza. Una casella vuota indica che manca un dato. Lo zero è invece un valore.",
            "visual": {
              "src": "assets/concetti/8-3.webp",
              "alt": "Una calcolatrice con una spunta rappresenta la verifica del risultato."
            }
          }
        ],
        "questions": [
          {
            "text": "Che cosa leggi prima di sommare una colonna?",
            "options": [
              "Solo il valore più grande.",
              "Intestazione, periodo e unità.",
              "Solo il numero di caselle."
            ],
            "correct": 1,
            "feedback": "Prima di sommare, devi capire a cosa si riferiscono le cifre."
          },
          {
            "text": "Che cosa indica una casella vuota?",
            "options": [
              "Uno zero se si trova in fondo.",
              "Sicuramente uno zero.",
              "Un dato che manca, da distinguere dallo zero."
            ],
            "correct": 2,
            "feedback": "Una cella vuota e uno zero rappresentano informazioni diverse."
          },
          {
            "text": "Come controlli un risultato?",
            "options": [
              "Ripeti il calcolo con i dati originali.",
              "Cambi il colore della tabella.",
              "Aumenti i decimali senza ricalcolare."
            ],
            "correct": 0,
            "feedback": "Rifare il calcolo aiuta a trovare errori e dati saltati."
          }
        ]
      }
    ]
  },
  {
    "title": "Progetti e uso responsabile",
    "lessons": [
      {
        "id": 9,
        "title": "Pianificare un’attività",
        "objective": "Metti in ordine quello che vuoi fare e i controlli da fare prima.",
        "sections": [
          {
            "title": "Decidi dove vuoi arrivare",
            "body": "Scrivi il risultato da raggiungere e chi partecipa. Separa ciò che è indispensabile da ciò che puoi cambiare.",
            "visual": {
              "src": "assets/concetti/9-1.webp",
              "alt": "Il bersaglio mostra il risultato da raggiungere."
            }
          },
          {
            "title": "Valuta le alternative",
            "body": "Confronta le possibilità guardando gli stessi aspetti, come tempo, costo e accessibilità. Individua quello che dipende da una conferma esterna.",
            "visual": {
              "src": "assets/concetti/9-2.webp",
              "alt": "Orologio e portafoglio rappresentano tempo e costi."
            }
          },
          {
            "title": "Controlla prima di procedere",
            "body": "Verifica i dati che possono cambiare. Tieni visibili le scadenze, chi si occupa di ogni attività e che cosa manca da confermare.",
            "visual": {
              "src": "assets/concetti/9-3.webp",
              "alt": "Una lente sopra una mappa rappresenta la verifica delle condizioni del piano."
            }
          }
        ],
        "questions": [
          {
            "text": "Da cosa parti per scegliere tra diverse possibilità?",
            "options": [
              "Dall’estetica del piano.",
              "Dal formato del documento.",
              "Dal risultato e dalle condizioni da rispettare."
            ],
            "correct": 2,
            "feedback": "Obiettivo e condizioni dicono quali opzioni puoi considerare."
          },
          {
            "text": "Perché confronti le opzioni usando gli stessi aspetti?",
            "options": [
              "Per capire quale risponde meglio al bisogno.",
              "Per farle costare tutte allo stesso modo.",
              "Per eliminare le preferenze delle persone."
            ],
            "correct": 0,
            "feedback": "Un confronto è utile quando guardi gli stessi criteri."
          },
          {
            "text": "Che cosa controlli prima di mettere in pratica il piano?",
            "options": [
              "La lunghezza dei titoli.",
              "Le condizioni che possono cambiare o richiedono una conferma.",
              "Solo il primo punto."
            ],
            "correct": 1,
            "feedback": "Il piano dipende dai dati che hai confermato."
          }
        ]
      },
      {
        "id": 10,
        "title": "Descrivere l’immagine da creare",
        "objective": "Spiega che cosa deve mostrare l’immagine e dove verrà usata.",
        "sections": [
          {
            "title": "Decidi cosa comunicare",
            "body": "Chiarisci chi vedrà l’immagine e che cosa deve capire. Indica il soggetto principale e l’ambiente in cui deve comparire.",
            "visual": {
              "src": "assets/concetti/10-1.webp",
              "alt": "Un paesaggio dentro una cornice rappresenta il soggetto dell’immagine."
            }
          },
          {
            "title": "Scegli stile e formato",
            "body": "Indica colori, inquadratura e stile. Specifica se l’immagine serve per uno schermo o per la stampa, e se deve lasciare spazio per un titolo.",
            "visual": {
              "src": "assets/concetti/10-2.webp",
              "alt": "Tavolozza e pennello rappresentano la scelta di colori e stile."
            }
          },
          {
            "title": "Guarda se l’immagine funziona",
            "body": "Controlla che il soggetto si riconosca, che ci sia spazio per il testo e che il formato sia giusto. Se qualcosa va cambiato, indica il punto preciso.",
            "visual": {
              "src": "assets/concetti/10-3.webp",
              "alt": "Una cornice e una spunta rappresentano il controllo dell’immagine."
            }
          }
        ],
        "questions": [
          {
            "text": "Qual è il primo punto da chiarire?",
            "options": [
              "Cosa deve comunicare l’immagine e chi la vedrà.",
              "Come si chiamerà il file.",
              "L’ordine alfabetico dei colori."
            ],
            "correct": 0,
            "feedback": "Messaggio e pubblico guidano le scelte visive."
          },
          {
            "text": "Perché dici dove userai l’immagine?",
            "options": [
              "Per saltare il controllo della leggibilità.",
              "Per scegliere forma, margini e spazio per il testo.",
              "Per usare sempre le stesse dimensioni."
            ],
            "correct": 1,
            "feedback": "Un’immagine va preparata per il supporto su cui comparirà."
          },
          {
            "text": "Come chiedi un cambiamento all’immagine?",
            "options": [
              "Dicendo soltanto che deve essere migliore.",
              "Cambiando tutto a ogni tentativo.",
              "Indicando cosa va cambiato e come deve risultare."
            ],
            "correct": 2,
            "feedback": "Una modifica precisa rende il controllo più semplice."
          }
        ]
      },
      {
        "id": 11,
        "title": "Proteggere i dati",
        "objective": "Condividi soltanto le informazioni che servono.",
        "sections": [
          {
            "title": "Chiediti cosa è necessario",
            "body": "Prima di condividere un testo, verifica quali dati aiutano davvero a svolgere il compito. Controlla anche gli allegati per evitare di includere informazioni personali inutili.",
            "visual": {
              "src": "assets/concetti/11-1.webp",
              "alt": "Una lista aiuta a scegliere soltanto le informazioni necessarie."
            }
          },
          {
            "title": "Usa campi temporanei",
            "body": "Un segnaposto è un campo da completare più tardi. Ti permette di preparare un documento prima di inserire i dati effettivi.",
            "visual": {
              "src": "assets/concetti/11-2.webp",
              "alt": "Una scheda con asterischi mostra campi con dati oscurati."
            }
          },
          {
            "title": "Scegli dove condividere",
            "body": "Sul lavoro usa gli strumenti indicati dalla tua organizzazione. Prima di inviare un file, controlla le persone che possono aprirlo e cosa contiene.",
            "visual": {
              "src": "assets/concetti/11-3.webp",
              "alt": "Uno scudo rappresenta una condivisione protetta."
            }
          }
        ],
        "questions": [
          {
            "text": "In base a che cosa scegli i dati da condividere?",
            "options": [
              "Alla quantità di dati che il sito accetta.",
              "All’ordine in cui compaiono nel testo.",
              "A ciò che serve per svolgere il compito."
            ],
            "correct": 2,
            "feedback": "Condividere solo ciò che serve riduce le informazioni esposte."
          },
          {
            "text": "A cosa serve un segnaposto?",
            "options": [
              "A preparare il testo e inserire il dato dopo.",
              "A mostrare il dato a tutti.",
              "A confermare chi è la persona."
            ],
            "correct": 0,
            "feedback": "Il segnaposto permette di lavorare senza inserire subito il dato."
          },
          {
            "text": "Cosa verifichi quando invii un allegato di lavoro?",
            "options": [
              "Solo quanto pesa il file.",
              "Strumento usato, destinatari e informazioni nel file.",
              "Solo il nome dell’allegato."
            ],
            "correct": 1,
            "feedback": "La scelta del canale e dei destinatari decide chi può vedere i dati."
          }
        ]
      },
      {
        "id": 12,
        "title": "Spiegare un servizio",
        "objective": "Aiuta il lettore a capire cosa deve fare e dove trovare le informazioni.",
        "sections": [
          {
            "title": "Parti dalle informazioni ufficiali",
            "body": "Cerca chi gestisce il servizio e apri la scheda aggiornata. Controlla a quale servizio e a quali persone si applicano le indicazioni.",
            "visual": {
              "src": "assets/concetti/12-1.webp",
              "alt": "Un ufficio servizi rappresenta chi pubblica le informazioni ufficiali."
            }
          },
          {
            "title": "Ordina quello che serve al lettore",
            "body": "Rendi facili da trovare requisiti, passaggi, contatti, costi e scadenze. Usa parole comuni e mantieni visibili le informazioni più importanti.",
            "visual": {
              "src": "assets/concetti/12-2.webp",
              "alt": "Il punto interrogativo rappresenta la domanda di chi usa un servizio."
            }
          },
          {
            "title": "Rivedi prima di pubblicare",
            "body": "Confronta le informazioni importanti con la fonte. Se un dato manca, cerca conferma. Segui i controlli previsti da chi gestisce il servizio.",
            "visual": {
              "src": "assets/concetti/12-3.webp",
              "alt": "Una scheda con una spunta rappresenta la verifica prima di pubblicare."
            }
          }
        ],
        "questions": [
          {
            "text": "Da quale fonte parti per spiegare un servizio?",
            "options": [
              "Dalla scheda ufficiale aggiornata.",
              "Da una bozza senza fonte.",
              "Dal testo più breve che trovi."
            ],
            "correct": 0,
            "feedback": "La scheda ufficiale chiarisce i passaggi e le condizioni del servizio."
          },
          {
            "text": "Come aiuti chi legge a capire cosa fare?",
            "options": [
              "Ordinando le informazioni solo per lunghezza.",
              "Facendo trovare facilmente requisiti, passaggi e contatti.",
              "Usando soltanto termini tecnici."
            ],
            "correct": 1,
            "feedback": "Chi legge deve capire quale azione compiere."
          },
          {
            "text": "Cosa fai se una scadenza manca nella scheda?",
            "options": [
              "La indovini in base all’ufficio.",
              "La presenti come certa se sembra plausibile.",
              "Cerchi conferma o dici che non è indicata."
            ],
            "correct": 2,
            "feedback": "Una scadenza va verificata prima di essere comunicata."
          }
        ]
      }
    ]
  }
];
export const lessons = units.flatMap(unit=>unit.lessons);
export const finalAssessment = {
  "id": "finale",
  "title": "Test finale",
  "questions": [
    {
      "text": "Una risposta scorrevole prova che i fatti sono veri?",
      "options": [
        "Sì, se non ci sono errori di scrittura.",
        "No, i fatti vanno controllati a parte.",
        "Sì, se è lunga."
      ],
      "correct": 1,
      "feedback": "Leggibilità e accuratezza sono due aspetti diversi."
    },
    {
      "text": "Cosa aiuta a scrivere una richiesta chiara?",
      "options": [
        "Dire cosa vuoi, dare il contesto e scegliere il formato.",
        "Indicare soltanto il tono.",
        "Contare le parole del testo iniziale."
      ],
      "correct": 0,
      "feedback": "L’obiettivo e le indicazioni guidano la risposta."
    },
    {
      "text": "Cosa fai dopo una modifica a un testo?",
      "options": [
        "Controlli solo la data di invio.",
        "Conti solo le frasi.",
        "Controlli che la modifica funzioni e che i dati siano corretti."
      ],
      "correct": 2,
      "feedback": "La nuova versione deve risolvere la richiesta e conservare i fatti."
    },
    {
      "text": "Quale fonte può confermare una procedura?",
      "options": [
        "Una pagina aggiornata di chi gestisce il servizio.",
        "Un testo senza autore e data.",
        "Una risposta che si ripete."
      ],
      "correct": 0,
      "feedback": "La fonte responsabile permette di controllare la procedura."
    },
    {
      "text": "Come rendi chiara una domanda in un’email?",
      "options": [
        "La scrivi soltanto nella firma.",
        "Usi un oggetto chiaro e scrivi la richiesta nel testo.",
        "La sostituisci con un saluto."
      ],
      "correct": 1,
      "feedback": "Il destinatario deve riconoscere subito motivo e richiesta."
    },
    {
      "text": "Come riporti un dubbio quando riassumi un testo?",
      "options": [
        "Lo presenti come certo per fare prima.",
        "Lo elimini se non ti piace.",
        "Lo conservi come dubbio."
      ],
      "correct": 2,
      "feedback": "Il riassunto deve mantenere il grado di certezza del testo."
    },
    {
      "text": "Cosa controlli se un orario cambia forma nella traduzione?",
      "options": [
        "Che indichi lo stesso momento.",
        "Che occupi gli stessi caratteri.",
        "Che il nuovo formato valga anche per i nomi."
      ],
      "correct": 0,
      "feedback": "La forma si può adattare, l’orario va conservato."
    },
    {
      "text": "Cosa controlli prima di confrontare due valori?",
      "options": [
        "Quale cella è a destra.",
        "Che unità e periodo siano confrontabili.",
        "Che i due valori siano già diversi."
      ],
      "correct": 1,
      "feedback": "Unità e periodi devono permettere un confronto corretto."
    },
    {
      "text": "Quale differenza c’è tra un vincolo e una preferenza?",
      "options": [
        "La preferenza riguarda solo il tempo.",
        "Il vincolo riguarda sempre il costo.",
        "Il vincolo va rispettato, la preferenza può cambiare."
      ],
      "correct": 2,
      "feedback": "Questa distinzione aiuta a scegliere un piano adatto."
    },
    {
      "text": "Cosa indichi per preparare un’immagine da usare su un supporto preciso?",
      "options": [
        "Formato, spazio disponibile e leggibilità.",
        "Solo data e nome del file.",
        "Solo il soggetto."
      ],
      "correct": 0,
      "feedback": "Il supporto aiuta a definire le caratteristiche dell’immagine."
    },
    {
      "text": "Come gestisci un dato personale quando non serve ancora?",
      "options": [
        "Lo scrivi per intero per poi cancellarlo.",
        "Usi un segnaposto e lo completi nel canale adatto.",
        "Lo inserisci in un allegato separato."
      ],
      "correct": 1,
      "feedback": "Un segnaposto rimanda l’inserimento del dato al momento giusto."
    },
    {
      "text": "Prima di pubblicare le istruzioni su un servizio, cosa fai?",
      "options": [
        "Le accorci anche se perdi informazioni.",
        "Rimandi i controlli a dopo.",
        "Confronti il testo con la fonte e fai la revisione prevista."
      ],
      "correct": 2,
      "feedback": "Il controllo finale riduce il rischio di dare indicazioni sbagliate."
    }
  ]
};
