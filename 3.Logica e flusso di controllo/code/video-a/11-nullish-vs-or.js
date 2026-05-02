// ============================================================
// Esempio 11 — ?? vs || e Precedenza degli operatori
// Lezione: Logica e Flusso di Controllo — Video A
// ============================================================

// Riepilogo della differenza chiave:
// || → restituisce il primo valore TRUTHY (salta 0, false, "")
// ?? → restituisce il primo valore DEFINITO (salta solo null e undefined)

// ─── Confronto diretto ───────────────────────────────────────
let height = 0;

console.log("height || 100 →", height || 100); // 100 — 0 è falsy, || lo salta
console.log("height ?? 100 →", height ?? 100); // 0   — 0 non è null/undefined

let flag = false;
console.log("false || 'default' →", flag || "default"); // "default"
console.log("false ?? 'default' →", flag ?? "default"); // false — false è definito!

let stringa = "";
console.log('"" || "vuoto" →', stringa || "vuoto"); // "vuoto"
console.log('"" ?? "vuoto" →', stringa ?? "vuoto"); // "" — "" non è null/undefined

// ─── Regola pratica ──────────────────────────────────────────
// Usa ??  quando 0, false, "" sono valori VALIDI che vuoi conservare
// Usa ||  quando vuoi un fallback per qualsiasi valore "assente" o "falso"

// ─── Precedenza: usa le parentesi con ?? ─────────────────────
// ?? ha bassa precedenza — i calcoli aritmetici avvengono prima
let w = null;
let h = null;

// CORRETTO: parentesi assicurano che ?? venga valutato prima di *
let area = (w ?? 50) * (h ?? 100);
console.log("Area con parentesi:", area); // 5000

// SBAGLIATO (senza parentesi): * viene calcolato per primo
// let area2 = w ?? 50 * h ?? 100;
// JavaScript interpreta: w ?? (50 * h) ?? 100
// Se h è null: 50 * null = 0 → w ?? 0 ?? 100 → 0 (non quello che vogliamo)

// ─── ?? con && o || richiede parentesi obbligatorie ──────────
// Questo genera un ERRORE di sintassi:
// let x = 1 && 2 ?? 3;  // SyntaxError!

// Corretto con parentesi esplicite:
let x = (1 && 2) ?? 3;
console.log("(1 && 2) ?? 3 →", x); // 2

// ─── OUTPUT ATTESO ───────────────────────────────────────────
// height || 100 → 100
// height ?? 100 → 0
// false || 'default' → default
// false ?? 'default' → false
// "" || "vuoto" → vuoto
// "" ?? "vuoto" → (stringa vuota)
// Area con parentesi: 5000
// (1 && 2) ?? 3 → 2
