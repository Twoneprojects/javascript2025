var getal1 = window.prompt("geef een eerste jaartal: ")
var getal2 = window.prompt("geef een tweede jaartal: ")
if (getal1 > getal2){
    var huidigJaar= getal1
    var geboorteJaar = getal2
}else {
    var huidigJaar = getal2
    var geboorteJaar= getal1
}

var leeftijd = parseInt(huidigJaar)-parseInt(geboorteJaar);
if (leeftijd >=  18 ){
    console.log(`ok u mag deelnemen, want u bent ${parseInt(leeftijd)}jaar oud.`)

}else{
    console.log(`u bent ${parseInt(18- leeftijd)} jaar te jong!`)
};



