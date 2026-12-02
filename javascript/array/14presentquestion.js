const attendence = ["present", "present", "absent", "present", "absent"]

  
 let obj = {}

 attendence.forEach((value) => {

     if (obj[value]) {
         obj[value] = obj[value] + 1
     } else {
         obj[value] = 1
     }

 })

 console.log(obj);

 
// by reduce

const obj1 = attendence.reduce((acc, value) => {
    acc[value] = (acc[value] || 0) + 1 ;
    return acc
}, {})

console.log(obj1);