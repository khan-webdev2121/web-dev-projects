const firstNumberInput = document.querySelector("#frist-number");
const secondNumberInput = document.querySelector("#second-number");
const resultText = document.querySelector("#result");

const addButton = document.querySelector("#add-button");
const subtractButton = document.querySelector("#subtract-button");
const multiplybutton = document.querySelector("#multiply-button");
const divideButton = document.querySelector("#divide-button");


function getNumbers() {
    const firstNumber = Number(firstNumberInput.value);
    const secondNumber = Number(secondNumberInput.value);

    return [firstNumber,secondNumber];
}

function calculate(operation){
    const [firstNumber, secondNumber] = getNumbers();
    if (firstNumberInput.value === "" || secondNumberInput.value === ""){
        resultText.textContent = "Please Enter both Numbers.";
        return;
    }


let result;

if (operation === "add") {
    result = firstNumber + secondNumber;
} else if (operation === "subtract") {
    result = firstNumber - secondNumber;
} else if (operation === "multiply") {
    result = firstNumber * secondNumber;
} else if (operation === "divide") {
    if (secondNumber === 0) {
        resultText.textContent = "Cannot divide by Zero.";
        return;
    }

    result = firstNumber / secondNumber;
}

    resultText.textContent = `Result: ${result}`;
}
addButton.addEventListener("click" , function (){
    calculate("add");
});

subtractButton.addEventListener("click",function (){
    calculate("subtract");
});

multiplybutton.addEventListener("click" , function (){
    calculate("multiply");
});

divideButton.addEventListener("click" , function () {
    calculate("divide");
});