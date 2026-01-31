const pc = {
    Cpu : 'Intel i5 12 gen' ,
    'Cpu price' : 26000,
    Motherboard : 'Gygabyte H 610M H DDR4',
    'Motherboard price' : 12000,
    Ram : 'Corsair vengeance 8gb DDR4 3200mhz 2x',
    'Ram price' : 5000,
    SSD : 'Samsung 500gb nvme',
    'SSD price' : 6500,
    Monitor : 'Asus VA229 21.5" ips panel',
    'Monitor price' : 16000,
}
let total = pc['Cpu price'] + pc['Motherboard price'] + pc['Ram price'] + pc['SSD price'] + pc['Monitor price'];
console.log (total);
const keys = Object.keys(pc);
console.log (keys)
console.log (Object.keys(pc))
const values = Object.values(pc);
console.log (values)
console.log (Object.values(pc))