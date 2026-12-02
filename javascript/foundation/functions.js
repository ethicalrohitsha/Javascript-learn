/*function totalmarks(maths,science,gk){
    console.log(maths+science+gk)
}
totalmarks(12,12,12)*/



/*function gettingcard(username){
    console.log(`Hii, ${username}`);
    
}
gettingcard("Priyanshu")*/
 
function calculator(num1, num2, operator) {
  switch (operator) {
    case "+":
      console.log(`${num1} ${operator} ${num2} =`, num1 + num2);
      break;
    case "-":
      console.log(`${num1} ${operator} ${num2} =`, num1 - num2);
      break;
  }
}

calculator(12, 13, "+");
