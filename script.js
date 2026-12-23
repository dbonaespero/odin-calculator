function add(a, b) { return a+b;  }

function subtract(a, b) { return a-b;  }

function multiply(a, b) { return a*b;  }

function divide(a, b) { return a/b;  }

function operate(op, a, b) {
    let res = null;
    switch(op) {
    case "+":
	res = add(a, b);
	break;
    case "-":
	res = subtract(a, b);
	break;
    case "*":
	res = multiply(a, b);
	break;
    case "/":
	res = divide(a, b);
	break;
    }
    return res;
}

function makeButtons(buttons) {
    for (let buttonSymbol of buttons) {
	let btn = document.createElement("button");
	btn.textContent = buttonSymbol;
	buttonsContainer.appendChild(btn);
    }	
}

function resultViewUpdate(newResult){
    resultViewContainer.textContent = newResult;
}

let initResultView = "0000";

let firstNum;
let secondNum;
let operator;

let buttonsContainer = document.querySelector(".buttons-container");
let resultViewContainer = document.querySelector(".result-view-container");

let buttonsSymbols = [
    "1", "2", "3", "4", "5", "6", "7", "8", "9", "0",
    "+", "-", "*", "/",
    "=", "CLEAR",
];
makeButtons(buttonsSymbols);
resultViewUpdate(initResultView);
