// 2. Write a function to calculate which can add, subtract, multiply and divide two numbers. Use switch inside function.
function calculator(n1, n2, operation) {
    switch (operation) {
        case 'add':
            return n1 + n2;
        case 'subtract':
            return n1 - n2;
        case 'multiply':
            return n1 * n2;
        case 'divide':
            return n1 / n2;
        default:
            return "Invalid operation";
    }
}

console.log(calculator(2,3,"add"))