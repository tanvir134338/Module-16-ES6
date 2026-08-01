let numbers = [1, 2, 3, 4, 5];


// console.log(...numbers); 

//amra kono akta array console korle array i pabo kintu amra jodi spread operator mane console er moddhe (...) babohar kori tahole amra array er element gula alada alada vabe pabo output e , array sarai.
//object er khetreo same kaj kore, jodi amra object er moddhe spread operator use kori tahole object er property gula alada alada vabe output e pabo.

let maxNumber = Math.max(...numbers); //max number ber korte hole amader (Math.max()) use korte pari.
// console.log(maxNumber);

let minNumber = Math.min(...numbers); //min number ber korte hole amader (Math.min()) use korte pari.
// console.log(minNumber);

let number2=numbers
let number3=[...numbers,500,600] //spread operator use kore amra array er copy korte pari, jeta original array ke effect korbe na.
numbers.push(3000);
// console.log(number2);
// console.log(number3);

//rest operator.
function sum(a,b,c,...restNumbers){
            let sum=0;
            for(let number of restNumbers){
                sum+=number;
            }
            return a+b+c+sum;
}
console.log(sum(10,20,30,40,50,60,70,80));