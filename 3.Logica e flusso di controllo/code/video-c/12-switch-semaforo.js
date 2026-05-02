// ============================================================
// Esempio 12 — L'istruzione switch (semaforo)
// Lezione: Logica e Flusso di Controllo — Video C
// ============================================================

// switch confronta un'espressione con una serie di valori (case).
// Quando trova una corrispondenza, esegue il blocco e poi break ferma tutto.
// Senza break, il codice "cade" nel case successivo (fall-through).
// Usa === (confronto stretto): "3" !== 3

let colore = "verde";

switch (colore) {
  case "rosso":
    // Eseguito solo se colore === "rosso"
    console.log("Stop!");
    break; // fondamentale: ferma l'esecuzione dello switch

  case "giallo":
    console.log("Attenzione!");
    break;

  case "verde":
    // colore === "verde" → questo viene eseguito
    console.log("Via!");
    break;

  default:
    // Eseguito se nessun case corrisponde
    console.log("Colore sconosciuto.");
}

// ─── Cosa succede SENZA break (fall-through) ─────────────────
let frutto = "mela";

switch (frutto) {
  case "mela":
    console.log("Una mela al giorno...");
    // NESSUN break → il codice cade nel case successivo!
  case "pera":
    console.log("Frutto a forma di goccia.");
    break;
  case "banana":
    console.log("Frutto lungo e giallo.");
    break;
}
// Output: "Una mela al giorno..." E "Frutto a forma di goccia."
// Attenzione: il fall-through raramente è quello che si vuole!

// ─── Fall-through intenzionale: più case → stesso blocco ─────
let voto = "B";

switch (voto) {
  case "A":
    console.log("Eccellente!");
    break;
  case "B":  // fall-through intenzionale
  case "C":
    // Sia "B" che "C" eseguono questo blocco
    console.log("Sufficiente.");
    break;
  default:
    console.log("Insufficiente.");
}

// ─── OUTPUT ATTESO ───────────────────────────────────────────
// Via!
// Una mela al giorno...
// Frutto a forma di goccia.
// Sufficiente.
