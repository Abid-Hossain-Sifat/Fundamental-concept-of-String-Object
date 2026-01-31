let PH = 'Programming Hero is a fun and Amazing platform that Allows anyone to learn coding, build Apps, games, and websites, gain skills, and Achieve a strong foundation in programming easily.'

let count = 0;

for (let srch = 0; srch < PH.length; srch++){
    console.log (srch);
    if (PH[srch] === 'a' || PH[srch] === 'A'){
        count = count + 1;
    }
}
console.log ('`a` & `A` have ', count, 'time');