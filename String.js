/*3 way to declare string*/
const Country ="Bangladesh";
const Capital = 'Dhaka'
const District = `Dhaka`;


/*Array is mutable --------- can change the array elements*/
const Number = [12, 32, 32,65, 65, 89];
console.log (Number.length);
console.log (Number);
console.log (Number[3]);
Number[3] = 55;
console.log (Number);

/*String is immutable-------- can not change the string elements*/
const Name = `Abid`;     // (``) this is another way to declare string
console.log (Name);
console.log (Name.length);
console.log (Name[2]);
Name[2] = `s`;
console.log (Name);
