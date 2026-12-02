// let originalprice = [50, 100, 150];
// let discountprice = [];

// for (value of originalprice) {
//   discountprice.push(value * 0.9);
// }
// console.log(discountprice);

// //now using map

// const discountprice2 = originalprice.map((value) => {return value * 0.9;});
// console.log(discountprice2);



//for object 

let students = [
    {
        name : "Rohit",
        rollno : 55
    },
    {
        name : "ansh",
        rollno : 56
    },
    {
        name : "dhruv",
        rollno : 57
    },
    {
        name : "sam",
        rollno : 58
    },
]

let studentnames = []

students.forEach((value)=> {
    studentnames.push(value.name)
}) 

console.log(studentnames)

//now using map 

const studentnamez = students.map((student) => student.name)

console.log(studentnamez)

// agar roll no me 10 plus krna hua toh

let boostedroll = students.map((value) => {
    return {...value , rollno : value.rollno + 10}
})
console.log(boostedroll)

// abhi isi code ko ek line me likhne ke liye 

let boostedroll2 = students.map((value) =>({...value , rollno : value.rollno + 10}))
console.log(boostedroll2)