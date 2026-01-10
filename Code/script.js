let testo="";

function Comuni(input) {
    let inputfile = input.files[0];

    if (inputfile) {
        let reader = new FileReader();
        reader.readAsText(inputfile);
        reader.onload = function() {
            testo= reader.result;
        }
    }
}

function CalcolaCodiceFiscale() {
    const nome = document.getElementById("nome").value.toUpperCase();
    const cognome = document.getElementById("cognome").value.toUpperCase();
    const dataNascita = document.getElementById("dataNascita").value;
    const sesso = document.getElementById("sesso").value.toUpperCase();
    const comuneNascita = document.getElementById("comune").value.toUpperCase();
    const pari = { '0': 0, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, 'A': 0, 'B': 1, 'C': 2, 'D': 3, 'E': 4, 'F': 5, 'G': 6, 'H': 7, 'I': 8, 'J': 9, 'K': 10, 'L': 11, 'M': 12, 'N': 13, 'O': 14, 'P': 15, 'Q': 16, 'R': 17, 'S': 18, 'T': 19, 'U': 20, 'V': 21, 'W': 22, 'X': 23, 'Y': 24, 'Z': 25 };
    const dispari = { '0': 1, '1': 0, '2': 5, '3': 7, '4': 9, '5': 13, '6': 15, '7': 17, '8': 19, '9': 21, 'A': 1, 'B': 0, 'C': 5, 'D': 7, 'E': 9, 'F': 13, 'G': 15, 'H': 17, 'I': 19, 'J': 21, 'K': 2, 'L': 4, 'M': 18, 'N': 20, 'O': 11, 'P': 3, 'Q': 6, 'R': 8, 'S': 12, 'T': 14, 'U': 16, 'V': 10, 'W': 22, 'X': 25, 'Y': 24, 'Z': 23 };
    let codiceFiscale = "";

    function estraiConsonanti(str) {
        let cArray = [];
        let i;
        for (i = 0; i < str.length; i++) {
            let c = str.charAt(i);
            if ("BCDFGHJKLMNPQRSTVWXYZ".indexOf(c) !== -1) {
                cArray.push(c);
            }
        }
        return cArray;
    }

    function estraiVocali(str) {
        let vArray = [];
        let i;
        for (i = 0; i < str.length; i++) {
            let c = str.charAt(i);
            if ("AEIOU".indexOf(c) !== -1) {
                vArray.push(c);
            }
        }
        return vArray;
    }
    //cognome
    let consC = estraiConsonanti(cognome);
    let vocaliC = estraiVocali(cognome);
    let parteCognome = "";
    let i;
    for (i = 0; i < 3; i++) {
        if (i < consC.length) {
            parteCognome = parteCognome + consC[i];
        } else if ((i - consC.length) < vocaliC.length) {
            parteCognome = parteCognome + vocaliC[i - consC.length];
        } else {
            parteCognome = parteCognome + "X";
        }
    }
    codiceFiscale = codiceFiscale + parteCognome;
    
    //nome
    let consN = estraiConsonanti(nome);
    let vocaliN = estraiVocali(nome);
    let parteNome = "";
    if (consN.length > 3) {
        parteNome = parteNome + consN[0];
        parteNome = parteNome + consN[2];
        parteNome = parteNome + consN[3];
    } else {
        for (i = 0; i < 3; i++) {
            if (i < consN.length) {
                parteNome = parteNome + consN[i];
            } else if ((i - consN.length) < vocaliN.length) {
                parteNome = parteNome + vocaliN[i - consN.length];
            } else {
                parteNome = parteNome + "X";
            }
        }
    }
    codiceFiscale = codiceFiscale + parteNome;

    //data
    let parti = dataNascita.split("-");
    let anno = parti[0].slice(2);
    let meseNum = parseInt(parti[1], 10);
    let giornoNum = parseInt(parti[2], 10);

    let mesi = ["A", "B", "C", "D", "E", "H", "L", "M", "P", "R", "S", "T"];
    let meseLettera = "?";
    if (meseNum >= 1 && meseNum <= 12) {
        meseLettera = mesi[meseNum - 1];
    }
    
    let giornoFinale = giornoNum;
    if (sesso === "F") {
        giornoFinale = giornoFinale + 40;
    }
    let giornoStr = '';
    if (giornoFinale < 10) {
        giornoStr = '0' + giornoFinale;
    } else {
        giornoStr = '' + giornoFinale;
    }
    codiceFiscale = codiceFiscale + anno + meseLettera + giornoStr;

    //comune
    let righe = testo.split("\r\n");
    for(let j=0; j<righe.length; j++){
        let partiRiga = righe[j].split(";");
        if(partiRiga[0].toUpperCase() === comuneNascita){
            codiceFiscale = codiceFiscale + partiRiga[1];
            break;
        }
    }

    //codice di controllo
    let somma = 0;
    for (i = 0; i < codiceFiscale.length; i++) {
        let carattere = codiceFiscale.charAt(i);
        if ((i + 1) % 2 === 0) {
            somma += pari[carattere];
        } else {
            somma += dispari[carattere];
        }
    }

    let resto = somma % 26;
    let codiceControllo = String.fromCharCode(65 + resto);

    codiceFiscale = codiceFiscale + codiceControllo;

    document.getElementById("result").innerHTML = "Codice Fiscale: " + codiceFiscale;
}