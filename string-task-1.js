const findA = 'Programming Hero makes learning coding fun, interactive, and practical through projects, games, challenges, and community support.'

let count = 0;

for (let srch = 0; srch < findA.length; srch++){
    // console.log (srch)
    if (findA[srch] === 'a'){
        count = count + 1;
    }
}
console.log ('a have ', count, 'time')