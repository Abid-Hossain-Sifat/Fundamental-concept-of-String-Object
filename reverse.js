/*revers used for reversed the order of elements in a array / string
There 3 way of reverse*/ 


// 1
const about = 'My name is Abid Hossain Sifat';
let revers = '';

for (const letter of about){
    revers = letter + revers;
}
console.log (revers);


// 2
const learn = 'I am learning web developments from Programming Hero';

let rev = '';

for (let i = 0; i<learn.length; i++){
    // console.log (i)
    const lett = learn[i];
    // console.log (lett);
    rev = lett + rev;
    
}
console.log (rev)


// 3
const institute = 'National Polytechnic Institute'

let reversed = institute.split('').reverse('').join('')
console.log (reversed)