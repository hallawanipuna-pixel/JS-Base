// ============================================================
// Esempio 15 — Il ciclo while
// Lezione: Logica e Flusso di Controllo — Video C
// ============================================================

// while ripete il blocco FINCHÉ la condizione è vera.
// La condizione viene controllata PRIMA di ogni iterazione.
// Se è già falsa all'inizio, il blocco non viene mai eseguito.
// Usalo quando non sai in anticipo quante iterazioni servono.

// ─── Esempio base: equivalente del for ───────────────────────
let i = 1; // inizializzazione FUORI dal ciclo

while (i <= 5) {
  console.log("Giro: " + i);
  i++; // incremento DENTRO il ciclo — fondamentale!
       // Senza questa riga, il ciclo non finisce mai!
}

// ─── Esempio pratico: trova il primo numero > 100 ────────────
let numero = 1;
while (numero * numero <= 100) {
  // Continua finché il quadrato del numero è <= 100
  numero++;
}
console.log("Primo numero il cui quadrato supera 100:", numero);
// numero = 11, perché 10² = 100, 11² = 121 > 100

// ─── Ciclo che non esegue mai (condizione già falsa) ─────────
let x = 100;
while (x < 10) {
  // x = 100 non è < 10 → il blocco non viene mai eseguito
  console.log("Questo non appare mai.");
}
console.log("Il while sopra non ha girato. x è ancora:", x);

// ─── NOTA: gioco indovina-numero (richiede il browser) ───────
// In Node.js non abbiamo prompt(). L'esempio seguente mostra
// la logica — per provarlo copia questo codice in un file .html

/*
let numeroMagico = 7;
let tentativo = 0;

while (tentativo !== numeroMagico) {
  // Number() converte la stringa dell'input in un numero
  tentativo = Number(prompt("Indovina il numero (1-10):"));
}

alert("Bravo! Hai indovinato " + numeroMagico + "!");
*/

// ─── OUTPUT ATTESO ───────────────────────────────────────────
// Giro: 1
// Giro: 2
// Giro: 3
// Giro: 4
// Giro: 5
// Primo numero il cui quadrato supera 100: 11
// Il while sopra non ha girato. x è ancora: 100
