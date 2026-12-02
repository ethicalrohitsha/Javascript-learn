function outer(){
    let count = 0;
    function counter(){
        count = count +1;
        console.log(count);
    }
    return counter 
}
const counter = outer()
counter()
counter()