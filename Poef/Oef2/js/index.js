var geboorteJaar = window.prompt("geef je geboortejaar in: ")
var huidigJaar = window.prompt("Welk jaar is het nu?")

var leeftijd = parseInt(huidigJaar)-parseInt(geboorteJaar);
if (leeftijd >=  18 ){
    console.log(`ok u mag deelnemen, want u bent ${parseInt(leeftijd)}jaar oud.`)

}else{
    console.log(`u bent ${parseInt(18- leeftijd)} jaar te jong!`)
};



