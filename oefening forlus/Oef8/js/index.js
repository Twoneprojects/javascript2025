let product = 1;
for (let i = 0; i < 5; i++) {
    let invoer = prompt("Geef getal " + (i + 1) + " in:");
    let getal = parseFloat(invoer);
        product *= getal;
}

alert("Het product van de 10 getallen is: " + product);