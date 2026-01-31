const mobile = {
    Brand : 'Nothing',
    model : 'CMF 2 pro',
    price : 25500,
    color : ['Orange', 'Black', 'White'],
    Ram : '8gb',
    Rom : ['128gb', '256gb'],
    isNew : true
}
// console.log (mobile);
// for (const device in mobile){
//     console.log(device);
//     console.log (mobile[device])
// }

const keys = Object.keys(mobile);
console.log (keys);
for (const key of keys){
    console.log (key , ':', mobile[key])
}