/*Nested object--:
Nested object is a Object inside another object*/
const student ={
    Name : 'Abid Hossain Sifat',
    Roll : 753965,
    Session : '22-23',
    Department : 'Computer science & technology',
    Event : ['Iftar mahfil', 'Biday onusthan', 'Nobin boron'],
    isPassed : false,
    'Refard Subject' : {
        firstSemester : ['No refard', true],
        secondSemester : 'Match2',
        thirdSemester : ['Math3', 'Physics2', 'B.A.D using Python', 'Digital Electronics1']
    }
};
console.log (student);
console.log (student.Session);
console.log (student.Event[2])
delete (student.Event)
console.log (student['Refard Subject']);
console.log (student['Refard Subject'].thirdSemester[2])
console.log (Object.keys(student))
