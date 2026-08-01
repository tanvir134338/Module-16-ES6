//object methods: keys, values, entries, delete, seal, freeze

const user = {
    name: 'John',
    age: 30,
    email: 'john@example.com'
};

const keys =Object.keys(user); //object er key gula array akare return kore
const values = Object.values(user); //object er value gula array akare return kore
// console.log(keys.length, values); //output: ['name', 'age', 'email']

const entries = Object.entries(user); //object er key-value pair gula array akare return kore
// console.log(entries);


delete user.age; //object er kono property delete korte use kora hoy
// console.log(user);
delete user.email; //object er kono property delete korte use kora hoy
// console.log(user);


const bankAccount = {
    accountNumber: '123456789',
    balance: 1000,}

Object.seal(bankAccount); //object er kono property add or delete kora jabe na but existing property update kora jabe.
delete bankAccount.balance; //object er kono property delete kora jabe na
bankAccount.balance = 2000; //existing property update kora jabe
console.log(bankAccount);


const birthCertificate = {
    name: 'John Doe',
    dateOfBirth: '1990-01-01',
    placeOfBirth: 'New York'
};

Object.freeze(birthCertificate); //object er kono property add, delete or update kora jabe na
birthCertificate.name = 'Tanvir'; //this will not change the value
console.log(birthCertificate);


//optional chaining: ?. operator use kore object er property access kora jabe jodi property exist kore, na thakle undefined return korbe.
const person = {
    name: 'John',
    age: 30,
    address: {
        street: '123 Main St',
        city: 'New York'
    }
};
