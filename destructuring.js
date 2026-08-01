// array theke destructuring:

const arr = [1, 2, 3, 4, 5];

const [a, b,,,c] = arr;  //2 ta skip korte 2 ta coma use korte hoise.
// console.log(a,b,c);       



//object theke destructuring:

const student = {
            name: "Tanvir",
            age: 22,
            address: "Nalta",
            marks:{
                        math: 90,
                        english: 80,
                        bangala: 85
            }

}

            const {name,address,marks:{math:mathMarks}} = student;  //age skip korte kisui kora lagbe na just coma diye jeta chai seta use korte hbe. karon object er khettre arrray er moto position mandatory na.
            console.log(name,address,mathMarks);
