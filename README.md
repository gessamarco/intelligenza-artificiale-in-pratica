# Intelligenza artificiale in pratica

Questo pacchetto contiene il corso con 12 lezioni illustrate, le verifiche, la registrazione e il database SQLite. Il sito può essere installato sul dominio principale o su un sottodominio. Le lezioni si aprono anche come ospite. Il profilo personale si usa con email e codice, senza accesso a ChatGPT.

## Contenuti del corso

- **12 lezioni** suddivise in Fondamenti, Testi e dati, e Progetti e uso responsabile.
- **36 illustrazioni** accanto alle spiegazioni.
- **36 domande di verifica** e **12 domande nel test finale**, con punteggio e correzione.
- **Area personale facoltativa** per ritrovare le lezioni aperte, riprendere una verifica e rivedere i risultati.

[Apri il corso online](https://ia-in-pratica-marco-gessa.lavoro-gessa.chatgpt.site)

## Avvio rapido

Serve Node.js 22.13 o una versione più recente. Clona il repository oppure estrai il codice sorgente, entra nella cartella del progetto ed esegui il comando.

    npm start

Apri [il corso in locale](http://localhost:8787). La prima esecuzione crea un database SQLite vuoto. Per usare un dominio pubblico, segui la procedura qui sotto.

## Installazione su un VPS con Docker

1. Crea nel pannello DNS un record A per il dominio o sottodominio scelto e puntalo all’indirizzo IPv4 del server. Aggiungi un record AAAA soltanto se il server è raggiungibile anche in IPv6. Per conservare un sito già presente, usa un sottodominio dedicato.
2. Estrai lo ZIP sul server, entra nella cartella estratta e copia il file delle impostazioni.

       cp .env.example .env

3. Apri **.env** e inserisci in **COURSE_DOMAIN** il solo nome del dominio, senza protocollo o barra finale. Il file riporta un dominio dimostrativo come riferimento.
4. Verifica che le porte TCP 80 e 443 siano raggiungibili dall’esterno e non siano già occupate. Avvia il servizio.

       docker compose up -d --build

5. Apri il dominio in HTTPS. Il proxy Caddy richiede il certificato e inoltra le richieste al corso. Per leggere lo stato e i messaggi di avvio, usa i comandi qui sotto. [Guida ufficiale di Caddy](https://caddyserver.com/docs/quick-starts/reverse-proxy)

       docker compose ps
       docker compose logs --tail=80 proxy app

Il database si trova nel volume Docker **course_data**. Mantieni lo stesso progetto Compose quando aggiorni i file. Per arrestare il corso mantenendo i dati puoi usare **docker compose stop**. Il comando **docker compose down -v** elimina anche i volumi, quindi non usarlo per aggiornare il sito. [Guida ufficiale ai volumi Docker](https://docs.docker.com/engine/storage/volumes/)

Se il server ha già un proxy HTTPS o ospita altri siti sulle porte 80 e 443, usa l’installazione Node.js seguente e collega il corso al proxy esistente.

## Installazione su un hosting con Node.js

Serve Node.js 22.13 o una versione più recente, HTTPS e una cartella scrivibile su disco persistente. L’applicazione deve essere raggiungibile dalla radice del dominio o del sottodominio scelto.

1. Carica i file estratti nell’hosting.
2. Nelle impostazioni dell’app Node.js, imposta **APP_ORIGIN** al tuo indirizzo pubblico completo, con **https://**. Imposta **COURSE_DATABASE** al percorso assoluto di un file SQLite in una cartella privata, fuori da eventuali directory pubbliche. Usa la **PORT** assegnata dall’hosting. Su un VPS con proxy locale, puoi mantenere **BIND_ADDRESS=127.0.0.1** e usare la porta 8787.
3. Esegui **npm start**. Se il pannello vuole un file di avvio separato, esegui prima **node scripts/build.mjs** e indica **scripts/serve.mjs** come file di avvio.
4. Collega l’indirizzo HTTPS pubblico alla porta interna dell’app. L’indirizzo deve coincidere con **APP_ORIGIN** per consentire registrazione e accesso dal browser.

Il pacchetto non richiede librerie npm esterne. Un hosting esclusivamente statico o PHP può mostrare file statici, ma per i profili e il salvataggio dei quiz occorre eseguire il server Node.js.

## Profili, dati e passaggio di dominio

- La registrazione chiede nome, cognome, telefono ed email. Il codice personale appare una sola volta e va conservato. Per rientrare servono email e codice.
- Il profilo salva le lezioni aperte, le risposte durante le verifiche, i tentativi conclusi e il miglior punteggio. Il semplice riavvio del server mantiene i dati se usi lo stesso file SQLite o lo stesso volume.
- Una nuova installazione parte con un archivio vuoto. Lo ZIP contiene il programma, non gli account o i risultati del sito ospitato in precedenza. Se cambi indirizzo alla stessa installazione e conservi il suo database, i corsisti possono accedere di nuovo al proprio profilo sul nuovo indirizzo.
- Conserva copie del database in un’area privata. Per una copia diretta del file, arresta il servizio prima di copiare il database e gli eventuali file associati. Il database contiene dati personali dei corsisti.

## Architettura

Il browser carica i contenuti da **web/**. Il server esegue le verifiche di accesso e salva i progressi tramite le API del corso. SQLite conserva i dati quando il processo viene riavviato. Docker Compose rende persistenti anche il database e i dati del proxy HTTPS.

| Percorso | Contenuto |
| --- | --- |
| web/ | Pagine, stili, lezioni, verifiche e immagini |
| worker/ | Registrazione, sessioni e API dei progressi |
| drizzle/ | Schema iniziale del database |
| scripts/ | Compilazione e server Node.js |
| compose.yaml e Caddyfile | Configurazione per un dominio con Docker e HTTPS |
