let customerName = prompt("Enter Customer Name:");
let productName = prompt("Enter Product Name:");
let productPrice = Number(prompt("Enter Product Price:"));
let quantity = Number(prompt("Enter Quantity:"));
let paymentStatus = prompt("Enter Payment Status (Paid / NotPaid):");

console.log("Type of customerName:", typeof customerName);
console.log("Type of productPrice:", typeof productPrice);
console.log("Type of quantity:", typeof quantity);
let totalPrice = productPrice * quantity; 

if (quantity > 3) {
  totalPrice = totalPrice - 10; 
}
let orderType = "";

if (totalPrice >= 10000) {
  orderType = "VIP Customer";
} else if (paymentStatus() === "paid" && totalPrice > 5000) {
  orderType = "Priority Order";
} else {
  orderType = "Regular Order";
}
document.getElementById("information").innerHTML = `
  <p><strong>Welcome ${customerName}!</strong></p>
  <p><i>Customer Name: ${customerName}</i></p>
  <p><i>Product Name: ${productName}</i></p>
  <p><i>Total Price: ${totalPrice}</i></p>
  <p><i>Quantity: ${quantity}</i></p>
  <p><i>Payment Status: ${paymentStatus}</i></p>
  <p><strong>Order Type: ${orderType}</strong></p>
`;
document.getElementById("process-btn").addEventListener("click", function () {
  alert("Order is being processed!");
});