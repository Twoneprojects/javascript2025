var eersteGetal = window.prompt("geef getal 1 in: ");
var tweedeGetal = window.prompt("geef het tweede getal:");

console.log("optelling:",parseFloat(eersteGetal) + parseFloat(tweedeGetal));
console.log("aftrekking:",parseFloat(eersteGetal) - parseFloat(tweedeGetal));
console.log("deling:",parseFloat(eersteGetal) / parseFloat(tweedeGetal));
console.log("vermenigvuldiging:",parseFloat(eersteGetal) * parseFloat(tweedeGetal));
// rest van een deling
console.log("rest van de deling:",parseFloat(eersteGetal) % parseFloat(tweedeGetal));
console.log("machtsverheffing:",parseFloat(eersteGetal) ** parseFloat(tweedeGetal));
console.log(`de som van ${eersteGetal} + ${tweedeGetal} = ${parseFloat(eersteGetal)+parseFloat(tweedeGetal)}`);
console.log(parseFloat(eersteGetal++));

