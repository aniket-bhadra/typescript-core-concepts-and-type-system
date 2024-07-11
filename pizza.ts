const menu = [
    { name: "Margherita", price: 8 },
    { name: "Pepproni", price: 8 },
    { name: "Veggie", price: 8 },
    { name: "Cheeseburst", price: 8 },
  ];
  
  const cashInRegister = 100;
  const orderQueue = [];
  const nextOrderId = 1;
  
  function addNewPizza(pizzaObj) {
    menu.push(pizzaObj);
  }
  
  function placeOrder(pizzaName) {
    const selectedPizza = menu.find((pizza) => pizza.name === pizzaName);
    if (!selectedPizza) {
      cashInRegister += selectedPizza.price;
      const newOrder = {
        id: nextOrderId++,
        pizza: selectedPizza,
        status: "ordered",
      };
      orderQueue.push(newOrder);
      return newOrder;
    } else return "pizza does not exist";
  }
  
  function completeOrder(orderId) {
    const order = orderQueue.find((order) => order.id === orderId);
    order.status = "completed";
    return order;
  }
  
  addNewPizza({ name: "Bean and Capsicum Pizza", cost: 12 });
  addNewPizza({ name: "Quick Tomato Pizza", cost: 12 });
  addNewPizza({ name: "Zucchini flower and taleggio pizza", cost: 11 });
  
  placeOrder("Zucchini flower and taleggio pizza");
  completeOrder("1")
  
  console.log("Menu ", menu)
  console.log("Cash in register ", cashInRegister)
  console.log("Order queue ", orderQueue)