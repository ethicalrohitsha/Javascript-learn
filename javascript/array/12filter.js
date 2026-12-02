let students = [
    {
        name : "Rohit",
        marks : 55
    },
    {
        name : "ansh",
        marks : 56
    },
    {
        name : "dhruv",
        marks : 57
    },
    {
        name : "sam",
        marks : 28
    },
    {
        name : "Radhe",
        marks : 22
    },
]

let failstudents = []

students.forEach((student)=> {
    if(student.marks < 33){
        failstudents.push(student)
    }
   
}) 
console.log(failstudents)


//now flter

const failstudents2 = students.filter ((student) => student.marks <33 ).map((student) => student.name)  //map for chaining apan ko naam akele chahiye toh 
console.log(failstudents2)
