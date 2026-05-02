// ============================================================
// Esempio 16 — Il ciclo do...while
// Lezione: Logica e Flusso di Controllo — Video C
// ============================================================

// do...while: esegue il blocco ALMENO UNA VOLTA, poi controlla la condizione.
// Differenza da while:
//   - while:     condizione controllata PRIMA → può non eseguire mai
//   - do...while: condizione controllata DOPO  → esegue sempre almeno una volta

// ─── Confronto diretto ───────────────────────────────────────
let x = 10; // condizione x < 5 è già falsa

console.log("--- while (condizione già falsa) ---");
while (x < 5) {
  // Non viene mai eseguito perché 10 < 5 è falsa
  console.log("while: giro con x =", x);
  x++;
}
console.log("Dopo while: x =", x); // x rimane 10

console.log("--- do...while (condizione già falsa) ---");
do {
  // Eseguito UNA VOLTA anche se la condizione è falsa
  console.log("do...while: eseguito con x =", x);
  x++;
} while (x < 5);
console.log("Dopo do...while: x =", x); // x diventa 11 — un'iterazione

// ─── Esempio: menu che si mostra almeno una volta ─────────────
// In Node.js, usiamo un numero prestabilito invece di prompt()
let tentativo = 0;
const PASSWORD_CORRETTA = "js123";
let passwordInserita;

// Simulazione: array di tentativi (come se l'utente li inserisse)
const tentativi = ["abc", "123", "js123"]; // il terzo è corretto

do {
  // In un browser sarebbe: passwordInserita = prompt("Inserisci la password:");
  passwordInserita = tentativi[tentativo];
  console.log("Tentativo " + (tentativo + 1) + ": " + passwordInserita);
  tentativo++;
} while (passwordInserita !== PASSWORD_CORRETTA);

console.log("Accesso consentito! Ci sono voluti " + tentativo + " tentativi.");

// ─── QUANDO USARE DO...WHILE ─────────────────────────────────
// ✅ Form/prompt che devono essere mostrati almeno una volta
// ✅ La condizione dipende da un input ottenuto dentro il ciclo
// ✅ Inizializzazione che richiede almeno un'esecuzione

// ─── OUTPUT ATTESO ───────────────────────────────────────────
// --- while (condizione già falsa) ---
// Dopo while: x = 10
// --- do...while (condizione già falsa) ---
// do...while: eseguito con x = 10
// Dopo do...while: x = 11
// Tentativo 1: abc
// Tentativo 2: 123
// Tentativo 3: js123
// Accesso consentito! Ci sono voluti 3 tentativi.
