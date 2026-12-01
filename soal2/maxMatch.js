const Valid_words = ["aku", "kamu", "dia", "kami", "kita", "mereka", "anak", "orang", "guru", "murid", "ibu", "ayah", "makan", "minum", "tidur", "belajar", "bermain", "bekerja", "membaca", "menulis", "sekolah", "rumah", "kantor", "pasar", "taman", "bola", "buku", "meja", "kursi", "mobil", "motor", "pagi", "siang", "sore", "malam", "pergi", "datang", "pulang"];

function maxMatch(input){
    let i = 0;
    let tokens= [];
    while (i < input.length){
        let maxWord = "";
        let j = i;
        

        while (j < input.length){
            let tempWord = input.slice(i, j + 1);

            if (Valid_words.indexOf(tempWord) > -1 && tempWord.length > maxWord.length){
                maxWord=tempWord
            }

            j++
        }

        i = i + maxWord.length
        tokens.push(maxWord)
    }

    console.log(tokens)
}

maxMatch("akukamudiamereka");