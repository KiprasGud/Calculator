const MINUS = -10;
const PLUS = -20;
const MULT = -30;
const DIV = -40;
const CLR = -50;
const EQUAL = -60;

let displayNumber = 0;
let currentNumber = -1;
let varToSave = -1;
let operatorToSave = -1;


function addition(var1, var2) {
    display(var1 + var2);
    return var1 + var2;
}

function subtraction(var1, var2) {
    display(var1 - var2);
    return var1 - var2;
}

function multiplication(var1, var2) {
    display(var1 * var2);
    return var1 * var2;
}

function division(var1, var2) {
    display(var1 / var2);
    return Math.round((var1 / var2) * 100000) / 100;
}
//operate()
trackInput()

function operate() {
    if (varToSave === -1) {
        if (currentNumber === CLR) {
            displayNumber = 0;
            currentNumber = 1;
            varToSave = -1;
            display(displayNumber);
        } else if (currentNumber === -1) {
            display(0);
        } else if (currentNumber === PLUS) {
                varToSave = displayNumber;
                operatorToSave = PLUS;
                displayNumber = 0;
        } else if (currentNumber === MINUS) {
            varToSave = displayNumber;
            operatorToSave = MINUS;
            displayNumber = 0;
        } else if (currentNumber === MULT) {
            varToSave = displayNumber;
            operatorToSave = MULT;
            displayNumber = 0;
        } else if (currentNumber === DIV) {
            varToSave = displayNumber;
            operatorToSave = DIV;
            displayNumber = 0;
        } else if (displayNumber === 0) {
            displayNumber = currentNumber;
            currentNumber = -2;
            display(displayNumber);
        } else if (displayNumber > 0) {
            displayNumber = displayNumber * 10 + currentNumber;
            display(displayNumber);
        }
    }
    else
    {
        if (currentNumber === CLR) {
            displayNumber = 0;
            currentNumber = 1;
            varToSave = -1;
            display(displayNumber);
        } else if (currentNumber === -1) {
            display(0);
        } else if (currentNumber === PLUS) {
            varToSave = callOperation(varToSave, displayNumber, operatorToSave);
            displayNumber = 0;
            operatorToSave = PLUS;
        } else if (currentNumber === MINUS) {
            varToSave = callOperation(varToSave, displayNumber, operatorToSave);
            displayNumber = 0;
            operatorToSave = MINUS;
        } else if (currentNumber === MULT) {
            varToSave = callOperation(varToSave, displayNumber, operatorToSave);
            displayNumber = 0;
            operatorToSave = MULT;
        } else if (currentNumber === DIV) {
            varToSave = callOperation(varToSave, displayNumber, operatorToSave);
            displayNumber = 0;
            operatorToSave = DIV;
        } else if (currentNumber === EQUAL) {
            callOperation(varToSave, displayNumber, operatorToSave);
            displayNumber = 0;
            operatorToSave = -1;
            varToSave = -1;
            currentNumber = -1;
        } else if (displayNumber === 0) {
            displayNumber = currentNumber;
            currentNumber = -2;
            display(displayNumber);
        } else if (displayNumber > 0) {
            displayNumber = displayNumber * 10 + currentNumber;
            display(displayNumber);
        }
    }
}

function callOperation(var1, var2, operator) {
    if (operator === PLUS) {
        return addition(var1, var2);
    } else if (operator === MINUS) {
        return subtraction(var1, var2);
    } else if (operator === MULT) {
        return multiplication(var1, var2);
    } else if (operator === DIV && var2 !== 0) {
        return division(var1, var2);
    }
    else
    {
        return var1;
    }
}

function display(number) {
    const mainBody = document.querySelector(".calculator");
    const screen = mainBody.querySelector(".screen");
    screen.textContent = number.toString();
}

function trackInput() {
    const mainBody = document.querySelector(".calculator");
    const zero = mainBody.querySelector("#zero");
    const one = mainBody.querySelector("#one");
    const two = mainBody.querySelector("#two");
    const three = mainBody.querySelector("#three");
    const four = mainBody.querySelector("#four");
    const five = mainBody.querySelector("#five");
    const six = mainBody.querySelector("#six");
    const seven = mainBody.querySelector("#seven");
    const eight = mainBody.querySelector("#eight");
    const nine = mainBody.querySelector("#nine");
    const multiply = mainBody.querySelector("#multiplication");
    const divide = mainBody.querySelector("#division");
    const add = mainBody.querySelector("#addition");
    const sub = mainBody.querySelector("#subtraction");
    const clear = mainBody.querySelector("#clear");
    const equal = mainBody.querySelector("#equal");

    zero.addEventListener("click", function() {
        currentNumber = 0;
        operate();
    })
    one.addEventListener("click", function() {
        currentNumber = 1;
        operate();
    })
    two.addEventListener("click", function() {
        currentNumber = 2;
        operate();
    })
    three.addEventListener("click", function() {
        currentNumber = 3;
        operate();
    })
    four.addEventListener("click", function() {
        currentNumber = 4;
        operate();
    })
    five.addEventListener("click", function() {
        currentNumber = 5;
        operate();
    })
    six.addEventListener("click", function() {
        currentNumber = 6;
        operate();
    })
    seven.addEventListener("click", function() {
        currentNumber = 7;
        operate();
    })
    eight.addEventListener("click", function() {
        currentNumber = 8;
        operate();
    })
    nine.addEventListener("click", function() {
        currentNumber = 9;
        operate();
    })
    multiply.addEventListener("click", function() {
        currentNumber = MULT;
        operate();
    })
    divide.addEventListener("click", function() {
        currentNumber = DIV;
        operate();
    })
    add.addEventListener("click", function() {
        currentNumber = PLUS;
        operate();
    })
    sub.addEventListener('click', function() {
        currentNumber = MINUS;
        operate();
    })
    clear.addEventListener('click', function() {
        currentNumber =  CLR;
        operate();
    })
    equal.addEventListener('click', function() {
        currentNumber = EQUAL;
        operate();
    })
}

