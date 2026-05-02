let utenteLoggato = true;
let utenteAdmin = true;

if (utenteLoggato && utenteAdmin) {
  console.log("Benvenuto, super amministratore!");
} else {
  console.log("Accesso negato.");
}


// true and true -> true
// true and false -> false
// false and true -> false
// false and false -> false


console.log(null && "ciao");

console.log("ciao" && null);

console.log("pippo" && "ciao");