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
let cashInRegister = 100;
const orderQueue: Order[] = [];
let nextOrderId: number = 1;
let nextPizzaId: number = 1;

const menu: Pizza[] = [
  { id: nextPizzaId++, name: "Margherita", price: 8 },
  { id: nextPizzaId++, name: "Pepproni", price: 8 },
  { id: nextPizzaId++, name: "Veggie", price: 8 },
  { id: nextPizzaId++, name: "Cheeseburst", price: 8 },
];

function addNewPizza(pizzaObj: Omit<Pizza, "id">): Pizza {
  const newPizzaObj = {
    id: nextPizzaId++,
    ...pizzaObj,
  };
  menu.push(newPizzaObj);
  return newPizzaObj;
}

function placeOrder(pizzaName: string): Order | undefined {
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

function completeOrder(orderId: number): Order | undefined {
  const order = orderQueue.find((order) => order.id === orderId);
  if (!order) return;
  order.status = "completed";
  return order;
}

function getPizzaDetail(pizzaIdentifier: string | number): Pizza | undefined {
  if (typeof pizzaIdentifier === "string") {
    const selectedPizzaByName = menu.find(
      (pizza) =>
        pizza.name.toLocaleLowerCase() === pizzaIdentifier.toLocaleLowerCase()
    );
    if (!selectedPizzaByName) {
      // throw new Error(`piza nam not fun`);
      return;
    }
    return selectedPizzaByName;
  } else if (typeof pizzaIdentifier === "number") {
    const selectedPizzaById = menu.find(
      (pizza) => pizza.id === pizzaIdentifier
    );
    // if (!selectedPizzaById) {
    //   throw new Error(`piza nam not fun`);
    // }
    return selectedPizzaById;
  } else {
    throw new TypeError(
      `parameter ${pizzaIdentifier} must be string or number`
    );
  }
}

// console.log(getPizzaDetail(56));

// addNewPizza({ name: "Bean and Capsicum Pizza", price: 12 });
// addNewPizza({ name: "Quick Tomato Pizza", price: 12 });
// addNewPizza({ name: "Zucchini flower and taleggio pizza", price: 11 });

// placeOrder("Zucchini flower and taleggio pizza");
// completeOrder(1);

console.log("Menu ", menu);
// console.log("Cash in register ", cashInRegister);
// console.log("Order queue ", orderQueue);

function addToArray<T>(array: T[], item: T): T[] {
  array.push(item);
  return array;
}

addToArray(menu, {
  id: nextPizzaId++,
  name: "corn cheese pasta pizza",
  price: 19,
});
addToArray<Order>(orderQueue, {
  id: nextOrderId++,
  pizza: menu[2],
  status: "completed",
});
