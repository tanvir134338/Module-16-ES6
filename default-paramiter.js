function greet(name = "Guest") {
    return 'Hello, ' + name + "!";
}

console.log(greet("Tanvir"));
console.log(greet());


function makeCoffee(suger= 1){
            return "Coffee is prepared with " + suger + " spoon of sugar.";
}
console.log(makeCoffee(2));
console.log(makeCoffee());