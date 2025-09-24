let som = 0;
for (let i = 0; i < 10; i++) {
    let invoer = prompt("Geef getal " + (i + 1) + " in:");
    let getal = parseFloat(invoer);
        som += getal;
}

alert("De som van de 10 getallen is: " + som);