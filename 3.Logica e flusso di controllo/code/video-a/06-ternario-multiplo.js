let age = prompt("età?", 18);

let message = (age < 3) ? "Ciao, piccino!" :
              (age < 18) ? "Ciao!" :
              (age < 100) ? "Saluti!" :
              "Che età insolita!";

alert(message);