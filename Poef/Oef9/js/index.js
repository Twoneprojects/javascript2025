let werk = window.prompt("wat doet u voor werk, kies uit: zelfstandige, arbeider, bediende of ambtenaar");

switch (werk){
    case "zelfstandige":
        alert("werkt zeer veel");
        break;
    case "bediende":
        alert("werkt");
        break;
    case "ambtenaar":
        alert("duuuh");
        break;
    case "arbeider":
        alert("werkt veel");
        break;
    default:
        alert("verkeerde invoer, herlaad de pagina.");


}