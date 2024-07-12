type Pizza = {
  id: number;
  name: string;
  price: number;
};

type Order = {
  id: number;
  pizza: Pizza;
  status: "ordered" | "completed";
};

const menu: Pizza[] = [
  { id: 1, name: "Margherita", price: 8 },
  { id: 2, name: "Pepproni", price: 8 },
  { id: 3, name: "Veggie", price: 8 },
  { id: 4, name: "Cheeseburst", price: 8 },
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
  const newOrder: Order = {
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

addNewPizza({ id:5, name: "Bean and Capsicum Pizza", price: 12 });
addNewPizza({ id:6, name: "Quick Tomato Pizza", price: 12 });
addNewPizza({ id:7, name: "Zucchini flower and taleggio pizza", price: 11 });

placeOrder("Zucchini flower and taleggio pizza");
completeOrder(1);

console.log("Menu ", menu);
console.log("Cash in register ", cashInRegister);
console.log("Order queue ", orderQueue);
