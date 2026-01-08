function CalcolaCodiceFiscale() {
    const nome = document.getElementById("nome").value.toUpperCase();
    const cognome = document.getElementById("cognome").value.toUpperCase();
    const dataNascita = document.getElementById("dataNascita").value;
    const sesso = document.getElementById("sesso").value.toUpperCase();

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
        var vArray = [];
        var i;
        for (i = 0; i < str.length; i++) {
            var c = str.charAt(i);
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
    if (dataNascita) {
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

    document.getElementById("result").innerHTML = "Codice Fiscale: " + codiceFiscale;

    }
}
