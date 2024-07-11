var menu = [
    { name: "Margherita", price: 8 },
    { name: "Pepproni", price: 8 },
    { name: "Veggie", price: 8 },
    { name: "Cheeseburst", price: 8 },
];
var cashInRegister = 100;
var orderQueue = [];
var nextOrderId = 1;
function addNewPizza(pizzaObj) {
    menu.push(pizzaObj);
}
function placeOrder(pizzaName) {
    var selectedPizza = menu.find(function (pizza) { return pizza.name === pizzaName; });
    if (!selectedPizza) {
        return;
    }
    cashInRegister += selectedPizza.price;
    var newOrder = {
        id: nextOrderId++,
        pizza: selectedPizza,
        status: "ordered",
    };
    orderQueue.push(newOrder);
    return newOrder;
}
function completeOrder(orderId) {
    var order = orderQueue.find(function (order) { return order.id === orderId; });
    order.status = "completed";
    return order;
}
addNewPizza({ name: "Bean and Capsicum Pizza", cost: 12 });
addNewPizza({ name: "Quick Tomato Pizza", cost: 12 });
addNewPizza({ name: "Zucchini flower and taleggio pizza", cost: 11 });
placeOrder("Zucchini flower and taleggio pizza");
completeOrder(2);
console.log("Menu ", menu);
console.log("Cash in register ", cashInRegister);
console.log("Order queue ", orderQueue);
