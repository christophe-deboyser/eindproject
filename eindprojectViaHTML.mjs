

//Oefening 1: schilderprogramma

function berekenPrijsZonderBTW(lengte, hoogte) {
    return lengte * hoogte * 5;
}

function berekenPrijsMetBTW(lengte, hoogte) {
    let prijsZonderBtw = berekenPrijsZonderBTW(lengte, hoogte);
    return prijsZonderBtw * 1.2;
}
document.getElementById("oef1").onclick = function () {
    var lengte = document.getElementById('lengte').value;
    var hoogte = document.getElementById('hoogte').value;
    console.log('De prijs zonder BTW is: €' + berekenPrijsZonderBTW(lengte, hoogte).toFixed(2));
    console.log('De prijs met BTW is: €' + berekenPrijsMetBTW(lengte, hoogte).toFixed(2));
};

//Oefening 2: schilderprogramma, met extra parameter

function berekenPrijsZonderBtw(lengte2, hoogte2, aantalLagen) {
    return lengte2 * hoogte2 * (5 * aantalLagen);
}

function berekenPrijsMetBtw(lengte2, hoogte2, aantalLagen) {
    let prijsZonderBtw = berekenPrijsZonderBtw(lengte2, hoogte2, aantalLagen);
    return prijsZonderBtw * 1.2;
}
document.getElementById("oef2").onclick = function () {
    var lengte2 = document.getElementById('lengte2').value;
    var hoogte2 = document.getElementById('hoogte2').value;
    var aantalLagen = document.getElementById('aantalLagen').value;
    if (aantalLagen < 1 || aantalLagen > 3) {
        console.log('Foutmelding. Geef het aantal lagen verf: 1, 2, of 3: ');
    } else {
        console.log('De prijs zonder BTW is: €' + berekenPrijsZonderBtw(lengte2, hoogte2, aantalLagen).toFixed(2));
        console.log('De prijs met BTW is: €' + berekenPrijsMetBtw(lengte2, hoogte2, aantalLagen).toFixed(2));
    }
};

//Oefening 3: Maak een lijst van je favoriete recepten

var aantalRecepten;
var controleRecepten = 0;
var favorieteRecepten = [];
document.getElementById("oef3").onclick = async function () {
    aantalRecepten = document.getElementById('aantalRecepten').value;
    if (aantalRecepten < 1 || aantalRecepten > 5) {
        console.log('Foutmelding. Hoeveel recepten wil je aan je favorieten toevoegen? Je kan maximaal 5 recepten toevoegen: ');
    }

}
document.getElementById("toevoegenRecept").onclick = function () {
    var recept = document.getElementById('receptNaam').value;
    favorieteRecepten.push(recept);
    if (favorieteRecepten.length == aantalRecepten && aantalRecepten !== 0) {
        console.log('Je favoriete recepten zijn: ' + favorieteRecepten.join(', '));
        favorieteRecepten = [];
    }
}


//Oefening 4: Geschenkmand
var geschenkmand = [];
var controleArtikelen = 0;
var aantalArtikelen;
document.getElementById("oef4").onclick = async function () {
    aantalArtikelen = document.getElementById('aantalArtikelen').value;
    if (aantalArtikelen < 3 || aantalArtikelen > 20) {
        console.log('Foutmelding. Hoeveel cadeaus wil je in de geschenkmand stoppen? (3-20): ');
    }
    console.log('Je kan nu ' + aantalArtikelen + ' artikelen toevoegen aan je geschenkmand.');

}
document.getElementById("bier").onclick = async function () {
    await vulGeschenkmand(geschenkmand, 'bier');
    console.log(geschenkmand);
    if (aantalArtikelen == geschenkmand.length) {
        console.log('De geschenkmand bevat de volgende artikelen: ' + geschenkmand.join(', '));
        console.log('De totaalprijs zonder BTW is: €' + berekenTotaal(geschenkmand).toFixed(2));
        console.log('De totaalprijs met BTW is: €' + berekenTotaalMetBtw(geschenkmand).toFixed(2));
        geschenkmand = [];
    }
}
document.getElementById("wijn").onclick = async function () {
    await vulGeschenkmand(geschenkmand, 'wijn');
    console.log(geschenkmand);
    if (geschenkmand.length == aantalArtikelen) {
        console.log('De geschenkmand bevat de volgende artikelen: ' + geschenkmand.join(', '));
        console.log('De totaalprijs zonder BTW is: €' + berekenTotaal(geschenkmand).toFixed(2));
        console.log('De totaalprijs met BTW is: €' + berekenTotaalMetBtw(geschenkmand).toFixed(2));
        geschenkmand = [];
    }
}
document.getElementById("fruitsap").onclick = async function () {
    await vulGeschenkmand(geschenkmand, 'fruitsap');
    console.log(geschenkmand);
    if (geschenkmand.length == aantalArtikelen) {
        console.log('De geschenkmand bevat de volgende artikelen: ' + geschenkmand.join(', '));
        console.log('De totaalprijs zonder BTW is: €' + berekenTotaal(geschenkmand).toFixed(2));
        console.log('De totaalprijs met BTW is: €' + berekenTotaalMetBtw(geschenkmand).toFixed(2));
        geschenkmand = [];
    }
}

async function vulGeschenkmand(mand, artikel) {
    if (artikel === 'bier' || artikel === 'wijn' || artikel === 'fruitsap') {
        mand.push(artikel);
        controleArtikelen++;
    }

}

if (geschenkmand.length == controleArtikelen && controleArtikelen != 0) {
    console.log('De geschenkmand bevat de volgende artikelen: ' + geschenkmand.join(', '));
    console.log('De totaalprijs zonder BTW is: €' + berekenTotaal(geschenkmand).toFixed(2));
    console.log('De totaalprijs met BTW is: €' + berekenTotaalMetBtw(geschenkmand).toFixed(2));
    geschenkmand = [];
    controleArtikelen = 0;
}

function berekenTotaal(geschenkmand) {
    let totaal = 0;
    for (let i = 0; i < geschenkmand.length; i++) {
        switch (geschenkmand[i]) {
            case 'bier':
                totaal += 2;
                break;
            case 'wijn':
                totaal += 10;
                break;
            case 'fruitsap':
                totaal += 3;
                break;
        }
    }
    return totaal;
}

function berekenTotaalMetBtw(geschenkmand) {
    let totaal = 0;
    for (let i = 0; i < geschenkmand.length; i++) {
        switch (geschenkmand[i]) {
            case 'bier':
                totaal += (2 * 1.06);
                break;
            case 'wijn':
                totaal += (10 * 1.21);
                break;
            case 'fruitsap':
                totaal += (3 * 1.12);
                break;
        }
    }
    return totaal;
}



