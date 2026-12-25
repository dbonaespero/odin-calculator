function add(a, b) { return a+b;  }

function subtract(a, b) { return a-b;  }

function multiply(a, b) { return a*b;  }

function divide(a, b) {
    if (b === 0) {
	preventDivisionByZero();
	return null;
    }
    return a/b;
}

function operate(op, a, b) {
    let res = null;
    a = Number(a);
    b = Number(b);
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
    return (res !== null ? res.toString() : res);
}

function preventDivisionByZero() {
    globalOperator = null;
    globalFirstNum = null;
    globalSecondNum = null;
    updateViewResult(globalDivideByZeroView);
    blockDotButton();
}

function makeButtons(buttons) {
    for (let buttonSymbol of buttons) {
	let btn = document.createElement("button");
	btn.textContent = buttonSymbol;
	globalButtonsContainer.appendChild(btn);
	if (Boolean(Number(buttonSymbol)) || buttonSymbol === "0") {
	    btn.classList.add("number-button");
	}
	else if (buttonSymbol === globalBackspaceBtnText) {
	    btn.classList.add("backspace-button");
	}
	else if (buttonSymbol === globalClearBtnText) {
	    btn.classList.add("clear-button");
	}
	else if (buttonSymbol === ".") {
	    btn.classList.add("dot-button");
	}
	else if (buttonSymbol === "=") {
	    btn.classList.add("eval-button");
	}
	else {
	    btn.classList.add("op-button");
	}
    }	
}

function updateViewResult(newResult){
    globalResultViewContainer.textContent = newResult;
}

function clear(what) {
    switch(what) {
    case "all":
    case "model":
	globalFirstNum = null;
	globalSecondNum = null;
	globalOperator = null;
	if (what !== "all") { break; }
    case "view":
	updateViewResult(globalInitResultView);
	blockDotButton();
    }
}

function makeRegularView() {
    let resView =
	`${globalFirstNum !== null ? globalFirstNum : ""}` +
	`${globalOperator !== null ? globalOperator : ""}` +
	`${globalSecondNum !== null ? globalSecondNum : ""}`;
    updateViewResult(resView);
}

function handleBackspace() {
    if (globalFirstNum && globalOperator && !globalSecondNum) {
	globalOperator = null;
    }
    else if (globalFirstNum && globalSecondNum) {
	globalSecondNum = globalSecondNum.substr(
	    0, globalSecondNum.length - 1
	);
    }
    else if (globalFirstNum && globalFirstNum.length > 1) {
	globalFirstNum = globalFirstNum.substr(
	    0, globalFirstNum.length - 1
	);
    }
    else if (globalFirstNum === 0 || globalFirstNum.length === 1) {
	clear("all");
	return;
    }
    makeRegularView();
}

function hasADot(representation) {
    return representation.includes(".");
}

function accumulateNum(charStr, which) {
    let tmpStr = (
	which === "1st"
	    ? globalFirstNum === null ? "" : globalFirstNum
	    : globalSecondNum === null ? "" : globalSecondNum
    ).toString();
    tmpStr = tmpStr.concat(charStr);
    if (which === "1st") {
	globalFirstNum = tmpStr;
    } else {
	globalSecondNum = tmpStr;
    }
}

function handleNumberButtonClick(e) {
    let nextDigit = e.target.textContent;
    accumulateNum(
	nextDigit,
	globalOperator === null ? "1st" : "2nd"
    );
    if (
	!hasADot(
	    globalOperator === null
		? globalFirstNum
		: globalSecondNum
	)) {
	unlockDotButton();
    }
    makeRegularView();
}

function isItATimeToOperate() {
    // It is a time when we have both args, an operator, and
    // user pressed the operator-button or the eval-button
    // This functions can be called in button-click event handlers only
    return Boolean(
	Number.isFinite(Number(globalFirstNum)) &&
	    Number.isFinite(Number(globalSecondNum)) &&
	    globalOperator
    );
}

function handleOpClick(e) {
    let opSymbol = e.target.textContent;
    if (globalFirstNum !== null) {
	if (globalSecondNum !== null) {
	    let res = operate(globalOperator, globalFirstNum, globalSecondNum);
	    if (res !== null) {
		globalFirstNum = res;
	    } else {
		// division by zero! do not call other view mutations next
		// model already nulled
		return;
	    }
	    globalSecondNum = null;
	}
	globalOperator = opSymbol;
	makeRegularView();
    }
}

function blockDotButton() {
    globalDotButton.disabled = true;
}

function unlockDotButton() {
    globalDotButton.disabled = false;
}

function handleDotButtonClick(e) {
    let currentAccumulated = (
	globalOperator === null
	    ? globalFirstNum
	    : globalSecondNum
    );
    if (hasADot(currentAccumulated)) { return; }
    currentAccumulated = (
	currentAccumulated === globalFirstNum
	    ? "1st"
	    : "2nd"
    );
    accumulateNum(".", currentAccumulated);
    blockDotButton();
    makeRegularView();
}

function handleEvalClick(e) {
    if (isItATimeToOperate()) {
	let res = operate(globalOperator, globalFirstNum, globalSecondNum);
	if (res !== null) {
	    updateViewResult(res);
	    clear("model");
	}
	blockDotButton();
    }
}

function handleButtonsClick(event) {
    if (event.target.classList.contains("number-button")) {
	handleNumberButtonClick(event);
    }
    else if (event.target.classList.contains("clear-button")) {
	clear("all");
    }
    else if (event.target.classList.contains("op-button")) {
	handleOpClick(event);
    }
    else if (event.target.classList.contains("eval-button")) {
	handleEvalClick(event);
    }
    else if (event.target.classList.contains("dot-button")) {
	handleDotButtonClick(event);
    }
    else if (event.target.classList.contains("backspace-button")) {
	handleBackspace();
    }
}

let globalInitResultView = "0000";
let globalDivideByZeroView = "DO NOT DIVIDE BY ZERO!";

let globalFirstNum = null;
let globalSecondNum = null;
let globalOperator = null;

let globalButtonsContainer = document.querySelector(".buttons-container");
let globalResultViewContainer = document.querySelector(".result-view-container");

let globalClearBtnText = "CLEAR";
let globalBackspaceBtnText = "BACKSPACE";

let globalButtonsSymbols = [
    "1", "2", "3", "4", "5", "6", "7", "8", "9", "0",
    "+", "-", "*", "/",
    "=", ".", globalClearBtnText, globalBackspaceBtnText,
];

makeButtons(globalButtonsSymbols);
let globalDotButton = document.querySelector(".dot-button");
clear("all");
blockDotButton();
globalButtonsContainer.addEventListener("click", handleButtonsClick);
