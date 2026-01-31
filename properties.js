const employDetails = {
    name : 'Ajgar ali',
    age : 24,
    position : 'Fronted devpoloper',
    'agrement expire': '30 / 02 / 2006',
    maritalStatus : 'Married',
    'Yearly salary': 315000,
};
let monthlySalary = employDetails['Yearly salary'] / 12;
console.log (employDetails.position);
console.log (employDetails['agrement expire']);
console.log (monthlySalary)

employDetails['Yearly salary'] = 350000;
employDetails.age = 28;
employDetails['agrement expire'] = '30 / 02 / 2030'


const propName = 'position';
employDetails[propName] = 'Devops'
console.log (employDetails);