var programingLanguages = ['Javascript','PHP','Python','Html','Css','React','.net'];
console.log(programingLanguages);
console.log(programingLanguages[1]);

//push
programingLanguages.push('Java');
console.log(programingLanguages);

//pop
programingLanguages.pop();
console.log(programingLanguages);

//unshift
programingLanguages.unshift('C#');
console.log(programingLanguages);

//shift
programingLanguages.shift();
console.log(programingLanguages);

programingLanguages.splice(0,2,'Ruby');
console.log(programingLanguages);

console.log(Math.random()*5);
console.log(Math.floor(Math.random()*5));

//array destructuring
var students = ['Saimir','Dion'];
var [s1,s2] = students;
console.log(s1);
console.log(s2);

var places = ['London','Paris','New York','Berlin'];
var[firstPlace, ,secondPlace] = places;
console.log(secondPlace);

var numbers = [1,2,3,4,5,6,7,8,9,10];
var [first,second,...othernumbers] = numbers;
console.log(first);
console.log(second);
console.log(othernumbers.toString());

var nr = [2,4,6,8,10];
var index = (Math.floor(Math.random()*nr.length));
console.log(nr[index]);


