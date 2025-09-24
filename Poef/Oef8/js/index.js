let leeftijd = parseFloat(window.prompt("geef je leeftijd in:"));

if (leeftijd >= 18){
    alert("je bent volwassen");
} else if(leeftijd >=12 && leeftijd <18){
    alert("je bent een tiener");
} else{
    alert("je bent een kind");
};