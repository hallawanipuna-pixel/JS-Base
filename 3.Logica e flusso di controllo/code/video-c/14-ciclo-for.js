// ============================================================
// Esempio 14 — Il ciclo for
// Lezione: Logica e Flusso di Controllo — Video C
// ============================================================

// Il ciclo for è ideale quando sai in anticipo quante volte ripetere.
// Struttura: for (inizializzazione; condizione; incremento) { ... }
//   - inizializzazione: eseguita UNA sola volta prima del ciclo
//   - condizione: controllata PRIMA di ogni iterazione
//   - incremento: eseguito DOPO ogni iterazione

// ─── Esempio base: conta da 1 a 5 ───────────────────────────
console.log("--- Conta da 1 a 5 ---");
for (let i = 1; i <= 5; i++) {
  // i++ è l'abbreviazione di i = i + 1
  console.log("Giro numero: " + i);
}

// ─── Sommatore: somma da 1 a 10 ─────────────────────────────
console.log("--- Somma da 1 a 10 ---");
let somma = 0;
for (let i = 1; i <= 10; i++) {
  somma += i; // equivalente a: somma = somma + i
}
console.log("Somma:", somma); // 1+2+3+...+10 = 55

// ─── Ciclo al contrario (decremento) ─────────────────────────
console.log("--- Conto alla rovescia ---");
for (let i = 5; i >= 1; i--) {
  // i-- è l'abbreviazione di i = i - 1
  console.log(i + "...");
}
console.log("Via!");

// ─── Ciclo con incremento di 2 ───────────────────────────────
console.log("--- Numeri pari fino a 10 ---");
for (let i = 0; i <= 10; i += 2) {
  // i += 2 è l'abbreviazione di i = i + 2
  console.log(i);
}

// ─── COSA SUCCEDE SE LA CONDIZIONE È GIÀ FALSA ───────────────
console.log("--- Ciclo con condizione già falsa ---");
for (let i = 10; i < 5; i++) {
  // i parte da 10, ma 10 < 5 è già falsa → il ciclo non esegue mai
  console.log("Questo non verrà mai stampato");
}
console.log("Il ciclo sopra non ha girato nemmeno una volta.");

// ─── OUTPUT ATTESO ───────────────────────────────────────────
// --- Conta da 1 a 5 ---
// Giro numero: 1 ... Giro numero: 5
// --- Somma da 1 a 10 ---
// Somma: 55
// --- Conto alla rovescia ---
// 5... 4... 3... 2... 1...
// Via!
// --- Numeri pari fino a 10 ---
// 0, 2, 4, 6, 8, 10
// --- Ciclo con condizione già falsa ---
// Il ciclo sopra non ha girato nemmeno una volta.
