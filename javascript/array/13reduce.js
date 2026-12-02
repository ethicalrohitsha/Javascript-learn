let marks = [ 50,88,20,50]
let totalmarks = 0
marks.forEach((mark) => totalmarks = totalmarks + mark)
console.log(totalmarks)


//using reduce


let totalmarks1 = marks.reduce((accumulator,currentvalue) => {
    // accumulator = accumulator + currentvalue
    return accumulator + currentvalue
},0)
console.log(totalmarks1)