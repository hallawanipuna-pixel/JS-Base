let user;
alert(user ?? "Anonymous");  // "Anonymous" — user è undefined

user = "John";
alert(user ?? "Anonymous");  // "John"

// Catena: primo valore non-null, non-undefined
let firstName = null;
let lastName  = null;
let nickName  = "";

alert(firstName || lastName || nickName || "Anonymous");
// Output: Supercoder