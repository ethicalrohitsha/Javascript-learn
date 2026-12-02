let pro1Name = "tshirt";
let pro1Price = 5234;

console.log(pro1Name, pro1Price);

let pro2Name = "lower";
let pro2Price = 532;

let pro3Name = "cap";
let pro3Price = 54;

let products = ["tshirt", "lower", "cap", "shoes" ]

console.log(products[2], products[3],);

console.log(products.length);

let lastIndex = products.length - 1;
console.log(products[lastIndex]);

console.log(products.at(-4));

let productss = [
  ["tshirt", 566],
  ["lower", 543],
  ["cap", 53],
  ["shoes", 673],
];

 let firstProduct = productss[0]
 console.log(firstProduct[0]);

console.log(products[0][0]); // order depend

 for (let i = 0; i < products.length; i++) 
    { console.log(products[i][1]); // wrong tarika -> kal mtlb lec 33 mai hoga sahi tarika

   console.log(products[i][0] ,products[i][1]);
 }

 let productsss = ["tshirt", "lower", "cap", "shoes"]

 productsss.push("hello") // last mai add krta hai
 productsss.pop() // last se delete karo

 productsss.unshift("hello") // start mai add krta hai
 productsss.shift() // start se delete krta hai

console.log(productsss);
