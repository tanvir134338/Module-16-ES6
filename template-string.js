// let location = "Daffodil International University";
// let name = "Md Tanvir Ahsan"
// let message = `Hello, ${name}. Welcome to ${location}.`;
// console.log(message);




function admissionConfirmation(name, fee){
            let message = `Hello ${name ||"Student"}, 
                        Your admission fee is ${fee} taka.
                        Your admission is confirmed.`;
                        
            return message;
}

console.log(admissionConfirmation("Tanvir", 5000));
console.log(admissionConfirmation(undefined, 5000));