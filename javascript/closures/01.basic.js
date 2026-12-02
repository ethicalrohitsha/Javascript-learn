function outer(){
    const a = 5;
    function inner(){
        console.log(a)
    }
    return inner;
}
const response = outer()

console.log(response)
response()