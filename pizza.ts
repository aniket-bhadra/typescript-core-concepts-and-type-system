type Pizza = {
  name: string;
  price: number;
};

type Order = {
  id: number;
  pizza: Pizza;
  status: string;
};

const menu = [
  { name: "Margherita", price: 8 },
  { name: "Pepproni", price: 8 },
  { name: "Veggie", price: 8 },
  { name: "Cheeseburst", price: 8 },
];

let cashInRegister = 100;
const orderQueue: Order[] = [];
let nextOrderId: number = 1;

function addNewPizza(pizzaObj: Pizza) {
  menu.push(pizzaObj);
}

function placeOrder(pizzaName: string) {
  const selectedPizza = menu.find((pizza) => pizza.name === pizzaName);
  if (!selectedPizza) {
    return;
  }
  cashInRegister += selectedPizza.price;
  const newOrder = {
    id: nextOrderId++,
    pizza: selectedPizza,
    status: "ordered",
  };
  orderQueue.push(newOrder);
  return newOrder;
}

function completeOrder(orderId: number) {
  const order = orderQueue.find((order) => order.id === orderId);
  if (!order) return;
  order.status = "completed";
  return order;
}

addNewPizza({ name: "Bean and Capsicum Pizza", price: 12 });
addNewPizza({ name: "Quick Tomato Pizza", price: 12 });
addNewPizza({ name: "Zucchini flower and taleggio pizza", price: 11 });

placeOrder("Zucchini flower and taleggio pizza");
completeOrder(2);

console.log("Menu ", menu);
console.log("Cash in register ", cashInRegister);
console.log("Order queue ", orderQueue);
