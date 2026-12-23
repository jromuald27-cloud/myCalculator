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

function subtractNum(num1, num2) {
    return num1 - num2;
}

function multiplyNum(num1, num2) {
    return num1 * num2;
}

function divideNum(num1, num2) {
    return num1 / num2;
}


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


const result6 = operate(200, 60, 'subtract');


const result7 = operate(200, 60, 'multiply');


const result8 = operate(200, 60, 'divide');


function clearCalculator() {
    input = "";
    firstOperand = null;
    operator = null;
    secondOperand = false; 

    updateDisplay("0");
}

function inputNumber(number) {
    if (secondOperand){
        input = "";
        secondOperand = false;
    }    

    if (input === "0" || input === "") {
        input = number;
    } else {
        input += number; 
    }
    
    updateDisplay(input);
}

function inputDecimal() {

   if(input.includes(".")) {
    return;
   }

   if (input === "0" || input === "") {
        input = "0.";
    } else {
        input += "."; 
    }
    
    updateDisplay(input);
}

function handleOperator(nextOperator) {
    firstOperand = parseFloat(input);
    operator = nextOperator;
    secondOperand = true;
}

function calculate() {
    if (firstOperand === null || operator === null || input === "") {
    return;
}
       
    const secondOperand = parseFloat(input); 
const finalResult = operate(firstOperand, secondOperand, operator);
updateDisplay(finalResult);

input = String(finalResult); 
firstOperand = null;
operator = null;
secondOperand = false;
}