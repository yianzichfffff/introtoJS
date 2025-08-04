// Starter data
const cart = [
  { name: "Pen", price: 20, quantity: 3 },
  { name: "Notebook", price: 50, quantity: 2 },
  { name: "Pencil", price: 10, quantity: 5 }
];

// Start coding here...

console.log("TOTAL PRICE PER ITEM:");
cart.forEach(item => {
  const total = item.price * item.quantity;
  console.log(`${item.name}: ₱${total}`);
});

const descriptions = cart.map(item => `${item.name} - ₱${item.price}`);
console.log("\nITEM DESCRIPTIONS:");
descriptions.forEach(desc => console.log(desc));

const totalCartValue = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
console.log(`\nTOTAL CART VALUE: ₱${totalCartValue}`);

