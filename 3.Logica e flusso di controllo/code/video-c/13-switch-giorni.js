// ============================================================
// Esempio 13 — switch vs if/else (giorni della settimana)
// Lezione: Logica e Flusso di Controllo — Video C
// ============================================================

// Confronto: la stessa logica scritta con if/else if e con switch.
// Con molti valori fissi da confrontare, switch è più leggibile.

let giorno = "Sabato";

// ─── Versione con if/else if ──────────────────────────────────
console.log("--- Con if/else if ---");
if (giorno === "Lunedì") {
  console.log("Inizia la settimana!");
} else if (giorno === "Venerdì") {
  console.log("Quasi weekend!");
} else if (giorno === "Sabato" || giorno === "Domenica") {
  console.log("Buon riposo!");
} else {
  console.log("Un giorno come un altro.");
}

// ─── Versione con switch ─────────────────────────────────────
console.log("--- Con switch ---");
switch (giorno) {
  case "Lunedì":
    console.log("Inizia la settimana!");
    break;
  case "Venerdì":
    console.log("Quasi weekend!");
    break;
  case "Sabato":    // fall-through intenzionale
  case "Domenica":
    // Sia Sabato che Domenica arrivano qui
    console.log("Buon riposo!");
    break;
  default:
    console.log("Un giorno come un altro.");
}

// Lo switch è più pulito e scalabile: aggiungere un nuovo giorno
// richiede solo un nuovo case, non una riga else if.

// ─── Quando usare switch ─────────────────────────────────────
// ✅ Una variabile confrontata con molti valori fissi (stringhe, numeri)
// ✅ Molti casi (3+)
// ✅ Fall-through intenzionale per casi che condividono lo stesso codice

// ❌ Condizioni complesse (es. range: voto >= 80)
// ❌ Solo 1-2 casi (if/else è più semplice)
// ❌ Confronti con != null o tipi dinamici

// ─── OUTPUT ATTESO ───────────────────────────────────────────
// --- Con if/else if ---
// Buon riposo!
// --- Con switch ---
// Buon riposo!
