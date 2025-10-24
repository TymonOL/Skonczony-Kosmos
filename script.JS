function misjaApollo67(Apollo, Odkrywcza) {
    return {
        nazwa: Apollo,
        typ: Odkrywcza,
        zaloga: ["Kp-G. Daren Chesse", "Dr. George Washington , Naukowiec Michael Shoes"],
        dystans: 50,
        celeBadawcze: ["Znalezienie wody", "Odkrycie prymitywnych form życia", "znaleznie śladów obcej cywilizacji"],
        ladowania: {
            narzedzia: ["Łazik-3000S", "Wiertlo kosmiczne", "Detektor do poszukiwania obcej cywilizacji"],
            zapasy: 250
        }

    };
}

// obiekt to zbiór kluczy i wartośći nazwa(klucz) apollo(wartość)


function zaplanujMisje(misja, typ) {
    return misjaApollo67(misja, typ);
}

function dodajCzlonkaZalogi(misja, czlonek) {
    misja.zaloga.push(czlonek)
}

function zaladujSprzet(misja, sprzet) {
    misja.ladowania.narzedzia.push(sprzet)
}

function przemierzDystans(misja, odleglosc) {
    const obecnyDystans = misja.dystans
    misja.dystans = obecnyDystans + odleglosc
}

function raportMisji(misja) {
    return `
Misja: ${misja.nazwa}
Typ: ${misja.typ}
Załoga: ${misja.zaloga.map((zaloga) => "- " + zaloga).join("\n")}
Dystans przebytej drogi: ${misja.dystans} jednostek
Cele badawcze: ${misja.celeBadawcze.map((celeBadawcze) => "- " + celeBadawcze).join("\n")}
Sprzęt na pokładzie: ${misja.ladowania.narzedzia.join(", ")}
Zapasy: ${misja.ladowania.zapasy}
    `
}

// filter to metoda w javascript ktora tworzy nową tablice ale nie zmienia orginalenj tablicy ,
// tylko po prostu przechodzi przez wszytskie klucze i wartosci i patrzy na to czego szukamy typu zaloga i przechodzi i sprawdza dystans przechodzi i sprawdza 
// az natrafia na cele badawcze czyli to czego chcemy i spawdza czy wartosc jest True albo False 
// jesli jest True to zostawia bo sie pyta czy to trzeba usunac jesli jest False to usuwa i tworzy nowa tablice z zmaieninymi wartosciami nie usuwuajac przy tym tej orginalnej 
function ukonczCel(misja, cel) {
    misja.celeBadawcze = misja.celeBadawcze.filter(celBadawczy => celBadawczy !== cel);
}
// Przypiszę nową tablicę do misja.celeBadawcze
// Nowa tablica powstaje z obecnej tablicy misja.celeBadawcze, 
// ale tylko z tych elementów, które nie są równe zmiennej "cel"
// jeśli celBadawczy !== cel  -> zwraca true -> element zostaje w nowej tablicy
// jeśli celBadawczy === cel -> zwraca false -> element jest usuwany

const Apollo67 = misjaApollo67("dbjhb", "dbgu");

dodajCzlonkaZalogi(Apollo67, "Inż. Jane Rocket");
dodajCzlonkaZalogi(Apollo67, "M. Jane Ice");


zaladujSprzet(Apollo67, "Skafandry");
zaladujSprzet(Apollo67, "Wiertarka");
zaladujSprzet(Apollo67, "Próbki");

const misja = misjaApollo67("Ekspedycja na Marsa", "Badawcza")

const odleglosc = 1
przemierzDystans(misja, odleglosc)
przemierzDystans(misja, odleglosc)
przemierzDystans(misja, odleglosc)

const misjaSigma = zaplanujMisje("Lot na Kosmos", "Zdobywcza");
const misjaBeta = zaplanujMisje("Lot na Wenus", "kolonizacyjna");

// tworze nowa misja wywolujac funkcje misjapoolo67
// tablica cele badawcze ustawione ma domyslna wartosci w snesie te co sa u gory te orginalne 
const misjaUs = misjaApollo67("TralaReloTralala");
console.log("Stauts Celi Badawczych Misji Przed:", misjaUs.celeBadawcze)
//to ^ wysiwtla tablice przed wprowadzeniem zmian 
ukonczCel(misjaUs, "Znalezienie wody");
// ^ wywoluje funkcje ukoczCel
console.log("Status Celi Badawczych Misji Po: ", misjaUs.celeBadawcze)



console.log(misja)
console.log(Apollo67)
console.log(raportMisji(misja));
console.log(raportMisji(Apollo67));

// console.log(misjaSigma);
// console.log(misjaBeta);

raportMisji(misja)

