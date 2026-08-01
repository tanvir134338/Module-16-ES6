//Traditional function
function greet(name){
            return `Hello ${name}, Good Evening!`;
}

console.log(greet("Tanvir"));


//arrow function

const sayGreet= (name)=>{
            return `Hello ${name}, Good Evening!`;
}

console.log(sayGreet("Tanvir"));

const sayGreet2= name => `Hello ${name}, Good Evening!`; //shorthand arrow function, jodi function er moddhe sudhu ekta parameter thake tahole amra parameter er age parenthesis use korte hobe na.
console.log(sayGreet2("Tanvir"));

const sum=(a,b)=>{
            const sum=a+b;
            const multiply =sum*3;
            return multiply;
}
console.log(sum(10,20));

const sum2=(a,b)=> (a+b)*5  //uporer tar i shorthand.

console.log(sum2(10,30));



//this niye janar jonno traditional function er upor ekta example

const student={
            name:"Tanvir",
            age:22,
            greet:function(){
                        return `Name: ${this.name}, Age: ${this.age}`;}
            }

            console.log(student.greet());  //traditional function e this er value student object ke refer kore. kintu arrow function e seta kaj kore na. karon arrow function er this er value always parent scope ke refer kore.