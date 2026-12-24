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
	globalButtonsContainer.appendChild(btn);
	if (Boolean(Number(buttonSymbol))) {
	    btn.classList.add("number-button");
	}
	if (buttonSymbol === globalClearText) {
	    btn.classList.add("clear-button");
	}
    }	
}

function updateViewResult(newResult){
    globalResultViewContainer.textContent = newResult;
}

function clearView() {
    globalFirstNum = null;
    globalSecondNum = null;
    globalOperator = null;
    updateViewResult(globalInitResultView);
}

function handleNumberButtonClick(e) {
    let num = Number(e.target.textContent);
    if (globalFirstNum === null) {
	globalFirstNum = num;
	updateViewResult(globalFirstNum);
    } else {
	globalSecondNum = num;
	updateViewResult(`${globalFirstNum} ${globalOperator} ${globalSecondNum}`);
    }
}

function handleButtonsClick(event) {
    if (event.target.classList.contains("number-button")) {
	handleNumberButtonClick(event);
    }
    if (event.target.classList.contains("clear-button")) {
	clearView();
    }
}

let globalInitResultView = "0000";

let globalFirstNum = null;
let globalSecondNum = null;
let globalOperator = null;

let globalButtonsContainer = document.querySelector(".buttons-container");
let globalResultViewContainer = document.querySelector(".result-view-container");

let globalClearText = "CLEAR";

let globalButtonsSymbols = [
    "1", "2", "3", "4", "5", "6", "7", "8", "9", "0",
    "+", "-", "*", "/",
    "=", globalClearText,
];

makeButtons(globalButtonsSymbols);
clearView();
globalButtonsContainer.addEventListener("click", handleButtonsClick);
