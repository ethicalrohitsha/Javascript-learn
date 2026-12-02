let user = {
     price: 57633,
      avgRating: 4.5,
      totalRevies: 75,
      discount: 50,
      productName: "iphone 25 pro max",


      printname : function(){
    console.log(this.price,this.discount)
}

}

//to access that we use

console.log(user.price)
console.log(user["price" ])

//bhai method ko function bolte inside that

user.printname()

//bhai agar yeh nhi krna toh this.name kr skta method me he

const key = Object.values(user)
console.log(values)