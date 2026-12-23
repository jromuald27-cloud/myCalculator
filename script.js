let input = "";
let firstOperand = null;
let operator = null;
let secondOperand = false;


const display = document.querySelector('.display');
const buttons = document.querySelectorAll('button');

function updateDisplay(value) {
    display.textContent = value;
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.dataset.number) {
            // Handle number button
            inputNumber(button.dataset.number);
        } else if (button.dataset.operator) {
            // Handle operator button
            handleOperator(button.dataset.operator);
        } else if (button.dataset.equals) {
            // Handle equals button
            calculate();
        } else if (button.dataset.clear) {
            // Handle clear button
            clearCalculator();
        } else if (button.dataset.decimal) {
            // Handle decimal button
            inputDecimal();
        }
    });
});


function addNum(num1, num2) {
    return num1 + num2;
}

const result = addNum(200, 60);
console.log("The result is: " + result);


function subtractNum(num1, num2) {
    return num1 - num2;
}

const result2 = subtractNum(200, 60);
console.log("The result is: " + result2);

function multiplyNum(num1, num2) {
    return num1 * num2;
}

const result3 = multiplyNum(200, 60);
console.log("The result is: " + result3);

function divideNum(num1, num2) {
    return num1 / num2;
}

const result4 = divideNum(200, 60);
console.log("The result is: " + result4);

function operate(num1, num2, operation) {
    switch (operation) {
        case '+':
            return addNum(num1, num2);
        case '-':
            return subtractNum(num1, num2);
        case '*':
            return multiplyNum(num1, num2);
        case '/':
            return divideNum(num1, num2);
        default:
            return "Invalid operation";
    }
}

const result5 = operate(200, 60, 'add');
console.log("The result is: " + result5);

const result6 = operate(200, 60, 'subtract');
console.log("The result is: " + result6);

const result7 = operate(200, 60, 'multiply');
console.log("The result is: " + result7);

const result8 = operate(200, 60, 'divide');
console.log("The result is: " + result8);

function clearCalculator() {
    input = "";
    firstOperand = null;
    operator = null;
    secondOperand = false; 
    
    updateDisplay("0");
}

function inputNumber(number) {
    if (input === "0" || input === "") {
        input = number;
    } else {
        input += number; 
    }
    
    updateDisplay(input);
}