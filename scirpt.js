const bank = {
  balance: 1000,

  deposit(amount) {
    this.balance += amount;
    return this.balance;
  },

  withdraw(amount) {
    this.balance -= amount;
    return this.balance;
  },

  getBalance() {
    return this.balance;
  }
};

console.log("დეპოზიტის შემდეგ:", bank.deposit(500));     
console.log("ამოღების შემდეგ:", bank.withdraw(300));   
console.log("საბოლოო ბალანსი:", bank.getBalance());    



const products = [
  { name: "Mouse", price: 25, quantity: 5 },
  { name: "Keyboard", price: 75, quantity: 3 },
  { name: "Monitor", price: 300, quantity: 1 }
];

const productsWithTotal = products.map(item => {
  return {
    ...item,
    total: item.price * item.quantity
  };
});

console.log("Products with total:", productsWithTotal);

const expensiveProducts = productsWithTotal.filter(item => item.total > 100);

console.log("Filtered products:", expensiveProducts);

productsWithTotal.forEach(item => {
  console.log(`Product: ${item.name}, total price: ${item.total} units`);
});



const student = {
  name: "Nika",
  age: 16,
  grades: [80, 70, 65, 90, 50],

  getAverageGrade() {
    const sum = this.grades.reduce((total, grade) => total + grade, 0);
    return sum / this.grades.length;
  },

  isPassed() {
    return this.getAverageGrade() > 60;
  }
};

const average = student.getAverageGrade();
const passed = student.isPassed();

console.log("Average grade:", average);
console.log("Passed:", passed);



const users = [
  { id: 1, name: "ana", active: true },
  { id: 2, name: "giorgi", active: false },
  { id: 3, name: "mari", active: true },
  { id: 4, name: "luka", active: false }
];


const activeUsers = users.filter(user => user.active === true);

console.log("Active users:", activeUsers);

const userNames = users.map(user => user.name);

console.log("User names:", userNames);
