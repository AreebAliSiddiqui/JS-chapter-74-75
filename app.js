// // *Task 1: Student Management System*

// function Student(name,rollNumber,marks){
//     this.name = name;
//     this.rollNumber = rollNumber;
//     this.marks = marks;
// }

// Student.prototype.showDetails = function (){
//     return `Name: ${this.name} - Roll number: ${this.rollNumber} - marks: ${this.marks}`;
    
// }

// Student.prototype.updateMarks = function(marks){
//     return  this.marks = marks;
// }

// Student.prototype.age = 19;

// let student1 = new Student('Areeb',3080,90);
// let student2 = new Student('Ali',3081,75);
// let student3 = new Student('Usman',3082,85);

// console.log(student1.showDetails());
// console.log(student2.showDetails());
// console.log(student3.showDetails());

// console.log(student1.updateMarks(70));
// console.log(student2.updateMarks(92));
// console.log(student3.updateMarks(88));

// console.log("age" in student1);
// console.log(student1.hasOwnProperty("age"));


// // *Task 2: Property Checking*
// console.log("name" in student1);
// console.log("showDetails" in student1);
// console.log(student1.hasOwnProperty("name"));
// console.log(student1.hasOwnProperty("showDetails"));
// console.log(typeof student1.showDetails);
// console.log(typeof student2.marks);


// // *Task 3: Prototype Practice*

// Student.prototype.institute = "ABC School";
// console.log(student1.institute);
// console.log(student2.institute);
// console.log(student3.institute);



// console.log(Object.getPrototypeOf(student1));


// console.log(student1.__proto__);



// ---------Template Literals, this keyword, Objects---------------------------------

// Home work! Q:01
// Store three players in the array
// And add more one player in the array of object.

let player = [
    {id: 1, name: 'areeb' },
    {id: 2, name: 'ali' },
    {id: 3, name: 'usman' },
    {id: 4, name: 'faiz' }

]

console.log(player);
player.push({id: 5, name: 'abdullah' })
console.log(player);
player.unshift({id: 0, name: 'abdul' })

// Home work! Q:02
// create one objects, and get the data in console, with the help of template literals
// create one array, and get the data in console, with the help of template literals

let userDetail = {
    name: 'areeb',
    age:19,
    qualification: "intermediate"
}

console.log(`hello ${userDetail.name}, congrats you have complted ${userDetail.qualification}`);


// Home work! Q:03
// why we need prototype! and how i used to prototype in constructor.

function Students (name,role){
    this.name = name;
    this.role =role;
} 

Students.prototype.introduce = function(){ 
    return `welcome ${this.name}, and your role is ${this.role}`
}

let student1 = new Students("areeb","student");
let student2 = new Students("usman","student");

console.log(student1.introduce());
console.log(student2.introduce());

// thats why we use prototype in constructure function 
// asdsd hsdjhsd