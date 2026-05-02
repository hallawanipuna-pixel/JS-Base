console.log(!true);    // false
console.log(!false);   // true
console.log(!0);       // true  — 0 è falsy
console.log(!"ciao");  // false — stringa truthy
console.log(!null);    // true  — null è falsy

// Doppio !! per convertire in booleano:
let nome = "Alice";
console.log(!!nome);   // true

let vuoto = "";
console.log(!!vuoto);  // false