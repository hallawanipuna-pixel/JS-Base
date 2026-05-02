/* =====================================================
   Applicazione: Quiz JavaScript Interattivo
   Video B — lezione: 3.Logica e flusso di controllo

   Concetti usati in questa app:
   - Ciclo for (generare i bottoni delle opzioni)
   - if/else (valutare la risposta corretta)
   - switch (selezionare il messaggio finale)
   - || (fallback per il nome utente vuoto)
   - Operatore ternario (singolare/plurale)
   ===================================================== */

// ─── DATI DEL QUIZ ────────────────────────────────────────────────────────────

// Array di oggetti: ogni oggetto è una domanda con le sue opzioni
// e l'indice (0-based) della risposta corretta
const domande = [
  {
    testo: "Quale operatore controlla valore E tipo in JavaScript?",
    opzioni: ["==", "===", "!=", "="],
    corretta: 1   // "===" — confronto stretto
  },
  {
    testo: "Quale di questi è un valore FALSY in JavaScript?",
    opzioni: ["1", '"ciao"', "0", "[]"],
    corretta: 2   // "0" — lo zero è falsy
  },
  {
    testo: 'Cosa restituisce: null ?? "predefinito"?',
    opzioni: ["null", "undefined", '"predefinito"', "false"],
    corretta: 2   // null è null → ?? usa il secondo operando
  },
  {
    testo: 'Qual è il risultato di: false || "ciao" || null?',
    opzioni: ["false", '"ciao"', "null", "true"],
    corretta: 1   // || restituisce il primo valore truthy → "ciao"
  },
  {
    testo: "Cosa fa il ciclo do...while di diverso rispetto a while?",
    opzioni: [
      "Esegue il blocco sempre all'infinito",
      "Controlla la condizione prima di eseguire",
      "Esegue il blocco almeno una volta, poi controlla la condizione",
      "Non supporta la parola chiave break"
    ],
    corretta: 2
  }
];

// ─── VARIABILI DI STATO ───────────────────────────────────────────────────────
// Tengono traccia di dove siamo nel quiz

let domandaCorrente = 0;    // indice della domanda attiva (da 0 a domande.length - 1)
let punteggio = 0;           // numero di risposte corrette
let nomeUtente = "Anonimo"; // nome del giocatore (impostato all'avvio)
let rispostaData = false;    // impedisce risposte doppie sulla stessa domanda

// ─── RIFERIMENTI AGLI ELEMENTI HTML ──────────────────────────────────────────
// Prendiamo i riferimenti una volta sola e li riusiamo

const schermataBevenuto    = document.getElementById("schermata-benvenuto");
const schermataDomanda     = document.getElementById("schermata-domanda");
const schermataRisultati   = document.getElementById("schermata-risultati");
const inputNome            = document.getElementById("nome-utente");
const btnIniziaEl          = document.getElementById("btn-inizia");
const numeroDomandaEl      = document.getElementById("numero-domanda");
const punteggioCorrenteEl  = document.getElementById("punteggio-corrente");
const testoDomandaEl       = document.getElementById("testo-domanda");
const opzioniEl            = document.getElementById("opzioni-risposta");
const punteggioFinaleEl    = document.getElementById("punteggio-finale");
const totaleDomandeEl      = document.getElementById("totale-domande");
const messaggioRisultatoEl = document.getElementById("messaggio-risultato");
const badgeUtenteEl        = document.getElementById("badge-utente");
const btnRigiocaEl         = document.getElementById("btn-rigioca");

// ─── FUNZIONE: mostraSchermata ────────────────────────────────────────────────
// Nasconde tutte le schermate e mostra solo quella richiesta.
// Usa la classe CSS "nascosto" (display: none).

function mostraSchermata(schermata) {
  // Aggiunge "nascosto" a tutte e tre le schermate
  schermataBevenuto.classList.add("nascosto");
  schermataDomanda.classList.add("nascosto");
  schermataRisultati.classList.add("nascosto");

  // Rimuove "nascosto" solo dalla schermata desiderata
  schermata.classList.remove("nascosto");
}

// ─── FUNZIONE: caricaDomanda ──────────────────────────────────────────────────
// Legge la domanda corrente dall'array e popola l'HTML.
// Usa un ciclo FOR per creare dinamicamente un bottone per ogni opzione.

function caricaDomanda() {
  rispostaData = false; // reset: permette di rispondere alla nuova domanda

  // Recupera la domanda corrente usando l'indice
  const d = domande[domandaCorrente];

  // Aggiorna il testo di progresso (es. "Domanda 2 di 5")
  // domandaCorrente è 0-based → +1 per mostrare 1-based all'utente
  numeroDomandaEl.textContent =
    "Domanda " + (domandaCorrente + 1) + " di " + domande.length;
  punteggioCorrenteEl.textContent = "Punteggio: " + punteggio;

  // Mostra il testo della domanda
  testoDomandaEl.textContent = d.testo;

  // Svuota il contenitore delle opzioni prima di riempirlo
  opzioniEl.innerHTML = "";

  // ── CICLO FOR: crea un bottone per ogni opzione ─────────────────────────
  // Sappiamo quante opzioni ci sono → for è perfetto
  for (let i = 0; i < d.opzioni.length; i++) {
    const btn = document.createElement("button"); // crea elemento <button>
    btn.textContent = d.opzioni[i];               // imposta il testo
    btn.classList.add("opzione");                  // aggiunge la classe CSS

    // Event listener: quando si clicca, passa l'indice dell'opzione
    // Usiamo una closure per "catturare" il valore di i al momento della creazione
    btn.addEventListener("click", function() {
      valutaRisposta(i);
    });

    opzioniEl.appendChild(btn); // aggiunge il bottone al DOM
  }
}

// ─── FUNZIONE: valutaRisposta ─────────────────────────────────────────────────
// Confronta la risposta cliccata con quella corretta.
// Usa IF/ELSE: il cardine di questa lezione!

function valutaRisposta(indiceCliccato) {
  // Se l'utente ha già risposto, ignora il click
  if (rispostaData) return;
  rispostaData = true; // blocca ulteriori risposte per questa domanda

  const d = domande[domandaCorrente];
  const tuttiIBottoni = opzioniEl.querySelectorAll(".opzione");

  // Disabilita tutti i bottoni — non si può più rispondere
  for (let i = 0; i < tuttiIBottoni.length; i++) {
    tuttiIBottoni[i].disabled = true;
  }

  // ── IF/ELSE: valuta se la risposta è giusta ───────────────────────────
  if (indiceCliccato === d.corretta) {
    // Risposta CORRETTA: evidenzia in verde e incrementa il punteggio
    tuttiIBottoni[indiceCliccato].classList.add("corretta");
    punteggio++; // equivalente a: punteggio = punteggio + 1
  } else {
    // Risposta SBAGLIATA: rosso sul cliccato, verde sulla risposta giusta
    tuttiIBottoni[indiceCliccato].classList.add("sbagliata");
    tuttiIBottoni[d.corretta].classList.add("corretta"); // mostra la risposta giusta
  }

  // Aspetta 1.5 secondi poi avanza automaticamente alla domanda successiva
  setTimeout(avanzaDomanda, 1500);
}

// ─── FUNZIONE: avanzaDomanda ──────────────────────────────────────────────────
// Passa alla domanda successiva o mostra i risultati se il quiz è finito.

function avanzaDomanda() {
  domandaCorrente++; // incrementa l'indice

  // IF/ELSE: ci sono ancora domande?
  if (domandaCorrente < domande.length) {
    caricaDomanda(); // sì → carica la prossima
  } else {
    mostraRisultati(); // no → mostra i risultati finali
  }
}

// ─── FUNZIONE: mostraRisultati ────────────────────────────────────────────────
// Calcola la percentuale e mostra un messaggio personalizzato.
// Usa SWITCH per selezionare il messaggio.

function mostraRisultati() {
  mostraSchermata(schermataRisultati);

  // Aggiorna i numeri nel DOM
  punteggioFinaleEl.textContent = punteggio;
  totaleDomandeEl.textContent = domande.length;

  // Calcola la percentuale di risposte corrette
  const percentuale = (punteggio / domande.length) * 100;

  // ── SWITCH: seleziona il messaggio in base alla percentuale ───────────
  // switch(true) confronta ogni case con true — funziona come if/else if
  let messaggio;
  switch (true) {
    case percentuale === 100:
      messaggio = "Perfetto! Sei un esperto di JavaScript! 🏆";
      break;
    case percentuale >= 80:
      messaggio = "Ottimo risultato! Ci sei quasi! ⭐";
      break;
    case percentuale >= 60:
      messaggio = "Buono! Continua a esercitarti. 📚";
      break;
    case percentuale >= 40:
      messaggio = "Discreto. Ripassate i concetti chiave. 💪";
      break;
    default:
      messaggio = "Non mollare! Rileggi la lezione e riprova. 🔄";
  }

  messaggioRisultatoEl.textContent = messaggio;

  // ── || per il nome utente ────────────────────────────────────────────
  // nomeUtente è già stato impostato in iniziaQuiz() con ||
  // Usiamo l'operatore ternario per singolare/plurale
  const parola = (punteggio === 1) ? "risposta" : "risposte";
  badgeUtenteEl.textContent =
    nomeUtente + " ha dato " + punteggio + " " + parola +
    " corrette su " + domande.length + ".";
}

// ─── FUNZIONE: iniziaQuiz ─────────────────────────────────────────────────────
// Legge il nome inserito e avvia il quiz dall'inizio.

function iniziaQuiz() {
  // Legge il valore del campo input e rimuove spazi iniziali/finali
  const inputValore = inputNome.value.trim();

  // ── || per il fallback del nome ──────────────────────────────────────
  // Se inputValore è "" (stringa vuota, che è FALSY), usa "Anonimo"
  // Qui usiamo || (non ??) perché vogliamo gestire la stringa vuota come "assenza"
  nomeUtente = inputValore || "Anonimo";

  // Reset dello stato per un nuovo quiz
  domandaCorrente = 0;
  punteggio = 0;
  rispostaData = false;

  // Mostra la schermata delle domande e carica la prima
  mostraSchermata(schermataDomanda);
  caricaDomanda();
}

// ─── FUNZIONE: rigioca ────────────────────────────────────────────────────────
// Resetta il quiz e ricomincia dall'inizio (mantiene il nome).

function rigioca() {
  domandaCorrente = 0;
  punteggio = 0;
  rispostaData = false;
  mostraSchermata(schermataDomanda);
  caricaDomanda();
}

// ─── EVENT LISTENERS ──────────────────────────────────────────────────────────
// Collegano i bottoni HTML alle funzioni JavaScript

btnIniziaEl.addEventListener("click", iniziaQuiz);
btnRigiocaEl.addEventListener("click", rigioca);

// Permette di iniziare il quiz anche premendo Invio nel campo nome
inputNome.addEventListener("keydown", function(evento) {
  if (evento.key === "Enter") {
    iniziaQuiz();
  }
});
