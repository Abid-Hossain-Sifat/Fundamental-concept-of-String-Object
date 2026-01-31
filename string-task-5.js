let capitalize = "programming hero is fun and interactive"

let finalword =[];
let splt = capitalize.split(' ');
console.log (splt);


// let firstWord = splt.charAt[0];

// let firstLetterCapital = firstWord.toUpperCase();
// console.log (firstLetterCapital)

for (let word = 0; word < splt.length; word++){
    console.log (word);
    let firstLetter = splt[word].charAt(0).toUpperCase();
    console.log (firstLetter)
    let fullWord = splt[word].slice(1);
    console.log (fullWord)
    let completeWord = firstLetter + fullWord;
    console.log (completeWord);
    finalword.push(completeWord)
}
let final = finalword.join(' ')
console.log (final)