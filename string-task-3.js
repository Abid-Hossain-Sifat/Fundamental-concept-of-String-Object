const anything = `Amazing engineers build unique applications for innovative online education systems`

let count = 0;
let haveVowel = false;
for (let any = 0; any < anything.length; any++){
    // console.log (any);
    if (anything[any].toLowerCase() === 'a' || anything[any].toLowerCase() === 'e' || anything[any].toLowerCase() === 'i' || anything[any].toLowerCase() === 'o' || anything[any].toLowerCase() === 'u'){
        haveVowel = true;
        count++
    }
}
console.log ('Have all vowels?', haveVowel)
console.log ('total vowels', count);