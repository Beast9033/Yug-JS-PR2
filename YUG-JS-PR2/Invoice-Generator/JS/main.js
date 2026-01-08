let pname = document.getElementById("pname");
let qty = document.getElementById("qty");
let price = document.getElementById("price");
let disc = document.getElementById("disc");
let final_amount = document.getElementById("final");
let final_total = document.getElementById("final_total");

pname.value = prompt("Enter Product Name");
qty.value = prompt("Enter Product Qty");
price.value = prompt("Enter Product Price");

let total = qty.value * price.value;
final_total.innerText = total;
disc.innerText = (total * 0.1).toFixed(2);
final_amount.innerText = (total - disc.innerText).toFixed(2);