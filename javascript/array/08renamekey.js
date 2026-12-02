let student = {
    name : "Rohit",
    rollno : 20,
    subject : ["maths","science"]
}

let {subject : subj , ...xyz} = student
console.log(subj)