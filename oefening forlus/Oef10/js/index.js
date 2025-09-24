let getal = prompt("Voer een getal in waarvoor je de tafel wilt zien:");
getal = parseInt(getal);
    console.log(`Tafel van ${getal}:`);
    for (let i = 1; i <= 10; i++) {
        console.log(`${i} x ${getal} = ${getal * i}`);
    }


