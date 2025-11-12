import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
const userInput = readline.createInterface({ input, output });

//Oefening 1: schilderprogramma

let lengte = parseFloat(await userInput.question('Geef de lengte van de muur (in meters): '));
let hoogte = parseFloat(await userInput.question('Geef de hoogte van de muur (in meters): '));

function berekenPrijsZonderBTW(lengte, hoogte) {
    return lengte * hoogte * 5;
}

function berekenPrijsMetBTW(lengte, hoogte) {
    let prijsZonderBtw = berekenPrijsZonderBTW(lengte, hoogte);
    return prijsZonderBtw * 1.2;
}

console.log('De prijs zonder BTW is: €' + berekenPrijsZonderBTW(lengte, hoogte).toFixed(2));
console.log('De prijs met BTW is: €' + berekenPrijsMetBTW(lengte, hoogte).toFixed(2));

//Oefening 2: schilderprogramma, met extra parameter

let lengte2 = parseFloat(await userInput.question('Geef de lengte van de muur (in meters): '));
let hoogte2 = parseFloat(await userInput.question('Geef de hoogte van de muur (in meters): '));
let aantalLagen = parseInt(await userInput.question('Geef het aantal lagen verf: 1, 2 of 3: '));
if (aantalLagen < 1 || aantalLagen > 3) {
    let aantalLagen = parseInt(await userInput.question('Foutmelding. Geef het aantal lagen verf: 1, 2, of 3: '));
}

function berekenPrijsZonderBtw(lengte2, hoogte2, aantalLagen) {
    return lengte2 * hoogte2 * (5 * aantalLagen);
}

function berekenPrijsMetBtw(lengte2, hoogte2, aantalLagen) {
    let prijsZonderBtw = berekenPrijsZonderBtw(lengte2, hoogte2, aantalLagen);
    return prijsZonderBtw * 1.2;
}
console.log('De prijs zonder BTW is: €' + berekenPrijsZonderBtw(lengte2, hoogte2, aantalLagen).toFixed(2));
console.log('De prijs met BTW is: €' + berekenPrijsMetBtw(lengte2, hoogte2, aantalLagen).toFixed(2));

//Oefening 3: Maak een lijst van je favoriete recepten

let aantalRecepten = parseInt(await userInput.question('Hoeveel recepten wil je aan je favorieten toevoegen? Je kan maximaal 5 recepten toevoegen: '));
if (aantalRecepten < 1 || aantalRecepten > 5) {
    let aantalRecepten = parseInt(await userInput.question('Foutmelding. Hoeveel recepten wil je aan je favorieten toevoegen? Je kan maximaal 5 recepten toevoegen: '));
}
let favorieteRecepten = [];
for (let i = 1; i <= aantalRecepten; i++) {
    let recept = await userInput.question('Geef recept ' + i + ': ');
    favorieteRecepten.push(recept);
}
console.log('Je favoriete recepten zijn: ' + favorieteRecepten.join(', '));

//Oefening 4: Geschenkmand

let aantalArtikelen = parseInt(await userInput.question('Hoeveel cadeaus wil je in de geschenkmand stoppen? (3-20): '));
if (aantalArtikelen < 3 || aantalArtikelen > 20) {
    let aantalArtikelen = parseInt(await userInput.question('Foutmelding. Hoeveel cadeaus wil je in de geschenkmand stoppen? (3-20): '));
}
let geschenkmand = [];

async function vulGeschenkmand(geschenkmand) {
    let artikel = await userInput.question('Geef het artikel dat je in de geschenkmand wil stoppen, je hebt de keuze tussen bier, wijn en fruitsap: ');
    if (artikel === 'bier' || artikel === 'wijn' || artikel === 'fruitsap') {
        geschenkmand.push(artikel);
    } else {
        console.log('Foutmelding. Je hebt de keuze tussen bier, wijn en fruitsap.');
        await vulGeschenkmand(geschenkmand);
    }
}
for (let i = 1; i <= aantalArtikelen; i++) {
    await vulGeschenkmand(geschenkmand);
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
console.log('De totale waarde van de geschenkmand is: €' + berekenTotaal(geschenkmand).toFixed(2));
console.log('De totale waarde van de geschenkmand met BTW is: €' + berekenTotaalMetBtw(geschenkmand).toFixed(2));

