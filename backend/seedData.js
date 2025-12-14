// Seed Data Script
// Adds sample sweets to the database

const db = require('./db');

const sweets = [
  { name: 'Chocolate Truffle', category: 'Chocolate', price: 12.99, quantity: 25 },
  { name: 'Strawberry Cheesecake', category: 'Cake', price: 14.99, quantity: 18 },
  { name: 'Vanilla Macarons', category: 'Macarons', price: 9.99, quantity: 30 },
  { name: 'Salted Caramel Fudge', category: 'Fudge', price: 11.99, quantity: 22 },
  { name: 'Pistachio Gelato', category: 'Ice Cream', price: 8.99, quantity: 40 },
  { name: 'Raspberry Tart', category: 'Pastry', price: 13.99, quantity: 16 },
  { name: 'Dark Chocolate Mousse', category: 'Mousse', price: 10.99, quantity: 28 },
  { name: 'Honey Almond Nougat', category: 'Candy', price: 7.99, quantity: 35 },
];

sweets.forEach((sweet) => {
  db.run(
    'INSERT OR IGNORE INTO sweets (name, category, price, quantity) VALUES (?, ?, ?, ?)',
    [sweet.name, sweet.category, sweet.price, sweet.quantity],
    function (err) {
      if (err) {
        console.error(`Error adding ${sweet.name}:`, err.message);
      } else {
        console.log(`Added: ${sweet.name}`);
      }
    }
  );
});

console.log('Seed data insertion complete!');
setTimeout(() => process.exit(0), 1000);
