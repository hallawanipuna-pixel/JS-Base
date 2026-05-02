let utenteLoggato = false;
let utenteAdmin = false;

if (utenteLoggato || utenteAdmin) {
  console.log("Benvenuto, super amministratore!");
} else {
  console.log("Accesso negato.");
}


// short- circuit

console.log("ciao" || false);


console.log(null || "valore default");


console.log(0 || 100 );


console.log("" || null);

