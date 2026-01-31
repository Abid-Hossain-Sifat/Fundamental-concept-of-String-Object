/* .slice() used to copy a part of a string or array.
it create e new string or array, don't any change on original string or array.
Syntax--------------:
variableName.slice(StartIndex, EndIndex);*/


const address = 'Monkeyforest';
const part = address.slice(0, 6);
console.log (part);


/*.split() breaks a string and convert to a array by a separator
Syntex----------:
variableName.split(separator, limit)*/

const about = 'My name is Abid. I am a student of Programming Hero.'
console.log (about.split(' '))  //whithout limitation



const friendsSrt = 'Abid, Alif, Rabbi, Noman, Amdad, Rakib'
// const friends = friendsSrt.split(', ',4)    //with limitation
const friends = friendsSrt.split(',')    //with limitation
console.log (friends)


/*.join() joins all elements / value of a array and create a string
Syntax-----------:
variableName.join(separator)*/

const frndStr = friends.join('|');
console.log (frndStr);


/*.concat() combine two or more string / array and convert into a single sting / array.
Syntax---------------:
variable1.concat(variable2)     in () add many variable and for spacing add ' ' this*/


const firstName = 'Abid';
const midName = "Hossain";
const lastName = `Sifat`;

const fullName = firstName.concat(' ').concat(midName).concat(' ').concat(lastName);
const FullName = firstName.concat(' ', midName, ' ', lastName);
console.log(fullName);
console.log(FullName);


/*.includes() check a value or word exist in a string or array.
Syntax-----:
variableName.includes(value / word)*/

console.log (fullName.includes('b'));
console.log (fullName.includes('x'));


