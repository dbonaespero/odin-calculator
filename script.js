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

const currentGlobalState = {};

// aliases
const digit = "digit";
const operator = "operator";
const dot = "dot";
const eval = "eval";
const clear = "clear";
const backspace = "backspace";
const initDisplay = "0000";
const divisionByZeroMsg = "DO NOT DIVIDE BY ZERO!";

const states = [
    { // S0, init
	ignore: [operator, dot, eval, clear, backspace,],
	reactOn: [digit,],
	React: {
	    onDigit(item) { // only onDigit and onOperator should have an arg
		currentGlobalState.firstAcc = "";
		currentGlobalState.firstAcc =
		    currentGlobalState.firstAcc.concat(item);
		currentGlobalState.stateNumber = 1;
	    },
	},
	display() { return currentGlobalState.firstAcc;  },
    },

    { // S1, accumulating the int part of the 1st acc
	ignore: [eval,],
	reactOn: [digit, dot, operator, clear, backspace,],
	React: {
	    onDigit(item) {
		currentGlobalState.firstAcc =
		    currentGlobalState.firstAcc.concat(item);
	    },
	    onDot() {
		currentGlobalState.firstAcc =
		    currentGlobalState.firstAcc.concat(".");
		currentGlobalState.stateNumber = 2;
	    },
	    onOperator(op) {
		currentGlobalState.opAcc = op;
		currentGlobalState.stateNumber = 3;
	    },
	    onClear() {
		// currentGlobalState.opAcc = ""; // we have not it now, right?
		// currentGlobalState.secondAcc = ""; // and this one, too?
		currentGlobalState.firstAcc = initDisplay;
		currentGlobalState.stateNumber = 0;
	    },
	    onBackspace() {
		currentGlobalState.firstAcc =
		    currentGlobalState.firstAcc.slice(
			0, currentGlobalState.firstAcc.length - 1
		    );
		if (currentGlobalState.firstAcc === "") {
		    currentGlobalState.firstAcc = initDisplay;
		    currentGlobalState.stateNumber = 0;
		}
	    },
	},
	display() { return currentGlobalState.firstAcc;  },
    },

    { // S2, accumulating the floating part of the 1st accumulator
	ignore: [dot, eval,],
	reactOn: [digit, operator, clear, backspace,],
	React: {
	    onDigit(item) {
		currentGlobalState.firstAcc =
		    currentGlobalState.firstAcc.concat(item);
	    },
	    onOperator(op) {
		currentGlobalState.opAcc = op;
		currentGlobalState.stateNumber = 3;
	    },
	    onClear() {
		currentGlobalState.opAcc = "";
		currentGlobalState.secondAcc = "";
		currentGlobalState.firstAcc = initDisplay;
		currentGlobalState.stateNumber = 0;
	    },
	    onBackspace() {
		currentGlobalState.firstAcc =
		    currentGlobalState.firstAcc.slice(
			0, currentGlobalState.firstAcc.length - 1
		    );
		if (!(currentGlobalState.firstAcc.includes("."))) {
		    currentGlobalState.stateNumber = 1;
		}
	    },
	},
	display() { return currentGlobalState.firstAcc; },
    },

    { // S3, operator accumulated
	ignore: [operator, dot, eval,],
	reactOn: [digit, backspace, clear,],
	React: {
	    onDigit(item) {
		currentGlobalState.secondAcc =
		    currentGlobalState.secondAcc.concat(item);
		currentGlobalState.stateNumber = 4;
	    },
	    onBackspace() {
		currentGlobalState.opAcc = "";
		if (currentGlobalState.firstAcc.includes(".")) {
		    currentGlobalState.stateNumber = 2;
		} else {
		    currentGlobalState.stateNumber = 1;
		}
	    },
	    onClear() {
		currentGlobalState.opAcc = "";
		currentGlobalState.firstAcc = initDisplay;
		currentGlobalState.stateNumber = 0;
	    },
	},
	display() {
	    return `${currentGlobalState.firstAcc} ` +
		`${currentGlobalState.opAcc}`;
	},
    },

    { // S4, accumulating the int part of the 2nd acc
	ignore: [],
	reactOn: [digit, dot, eval, operator, clear, backspace,],
	React: {
	    onDigit(item) {
		currentGlobalState.secondAcc =
		    currentGlobalState.secondAcc.concat(item);
	    },
	    onDot() {
		currentGlobalState.secondAcc =
		    currentGlobalState.secondAcc.concat(".");
		currentGlobalState.stateNumber = 5;
	    },
	    onEval() {
		if (
		    (currentGlobalState.opAcc === "/") &&
			(Number(currentGlobalState.secondAcc) === 0
			)) {
		    currentGlobalState.firstAcc = divisionByZeroMsg;
		    currentGlobalState.opAcc = "";
		    currentGlobalState.secondAcc = "";
		    currentGlobalState.stateNumber = 6;
		} else {
		    currentGlobalState.firstAcc =
			operate(
			    currentGlobalState.opAcc,
			    Number(currentGlobalState.firstAcc),
			    Number(currentGlobalState.secondAcc)
			);
		    currentGlobalState.opAcc = "";
		    currentGlobalState.secondAcc = "";
		    currentGlobalState.stateNumber = 6;
		}
	    },
	    onOperator(op) {
		if (
		    (currentGlobalState.opAcc === "/") &&
			(Number(currentGlobalState.secondAcc) === 0
			)) {
		    currentGlobalState.firstAcc = divisionByZeroMsg;
		    currentGlobalState.opAcc = "";
		    currentGlobalState.secondAcc = "";
		    currentGlobalState.stateNumber = 6;
		} else { // continue in S3 cause 2nd op incoming
		    currentGlobalState.firstAcc =
			operate(
			    currentGlobalState.opAcc,
			    Number(currentGlobalState.firstAcc),
			    Number(currentGlobalState.secondAcc)
			);
		    currentGlobalState.opAcc = op;
		    currentGlobalState.secondAcc = "";
		    currentGlobalState.stateNumber = 3;
		}
	    },
	    onClear() {
		currentGlobalState.firstAcc = initDisplay;
		currentGlobalState.opAcc = "";
		currentGlobalState.secondAcc = "";
		currentGlobalState.stateNumber = 0;
	    },
	    onBackspace() {
		currentGlobalState.secondAcc =
		    currentGlobalState.secondAcc.slice(
			0, currentGlobalState.secondAcc.length - 1
		    );
		if (currentGlobalState.secondAcc === "") {
		    currentGlobalState.stateNumber = 3;
		}
	    },
	},
	display() {
	    return `${currentGlobalState.firstAcc} ` +
		`${currentGlobalState.opAcc} ` +
		`${currentGlobalState.secondAcc}`;
	},
    },

    { // S5, accumulating the floating part of the 2nd acc
	ignore: [dot,],
	reactOn: [digit, eval, operator, clear, backspace,],
	React: {
	    onDigit(item) {
		currentGlobalState.secondAcc =
		    currentGlobalState.secondAcc.concat(item);
	    },
	    onEval() {
		if (
		    (currentGlobalState.opAcc === "/") &&
			(Number(currentGlobalState.secondAcc) === 0
			)) {
		    currentGlobalState.firstAcc = divisionByZeroMsg;
		    currentGlobalState.opAcc = "";
		    currentGlobalState.secondAcc = "";
		    currentGlobalState.stateNumber = 6;
		} else {
		    currentGlobalState.firstAcc = operate(
			currentGlobalState.opAcc,
			Number(currentGlobalState.firstAcc),
			Number(currentGlobalState.secondAcc)
		    );
		    currentGlobalState.opAcc = "";
		    currentGlobalState.secondAcc = "";
		    currentGlobalState.stateNumber = 6;
		}
	    },
	    onOperator(op) {
		if (
		    (currentGlobalState.opAcc === "/") &&
			(Number(currentGlobalState.secondAcc) === 0
			)) {
		    currentGlobalState.firstAcc = divisionByZeroMsg;
		    currentGlobalState.opAcc = "";
		    currentGlobalState.secondAcc = "";
		    currentGlobalState.stateNumber = 6;
		} else {
		    currentGlobalState.firstAcc = operate(
			currentGlobalState.opAcc,
			Number(currentGlobalState.firstAcc),
			Number(currentGlobalState.secondAcc)
		    );
		    currentGlobalState.opAcc = op;
		    currentGlobalState.secondAcc = "";
		    currentGlobalState.stateNumber = 3;
		}
	    },
	    onClear() {
		currentGlobalState.firstAcc = initDisplay;
		currentGlobalState.opAcc = "";
		currentGlobalState.secondAcc = "";
		currentGlobalState.stateNumber = 0;
	    },
	    onBackspace() {
		currentGlobalState.secondAcc =
		    currentGlobalState.secondAcc.slice(
			0, currentGlobalState.secondAcc.length - 1
		    );
		if (!(currentGlobalState.secondAcc.includes("."))) {
		    currentGlobalState.stateNumber = 4;
		} 
	    },
	},
	display() {
	    return `${currentGlobalState.firstAcc} ` +
		`${currentGlobalState.opAcc} ` +
		`${currentGlobalState.secondAcc}`;
	},
    },

    { // S6, showing the result, which stores in firstAcc
	ignore: [dot, eval, operator, backspace,],
	reactOn: [digit, clear,],
	React: {
	    onDigit(item) { // begin new iteration
		currentGlobalState.firstAcc = item;
		currentGlobalState.opAcc = "";
		currentGlobalState.secondAcc = "";
		currentGlobalState.stateNumber = 1;
	    },
	    onClear() {
		currentGlobalState.firstAcc = initDisplay;
		currentGlobalState.opAcc = "";
		currentGlobalState.secondAcc = "";
		currentGlobalState.stateNumber = 0;
	    },
	},
	display() {
	    return currentGlobalState.firstAcc;
	},
    },
];

function associatedType(eventOrElem) {
    function typeOfButton(button) {
	if (button.classList.contains("digit")) {
	    return digit;
	}
	else if (button.classList.contains("dot")) {
	    return dot;
	}
	else if (button.classList.contains("eval")) {
	    return eval;
	}
	else if (button.classList.contains("operator")) {
	    return operator;
	}
	else if (button.classList.contains("clear")) {
	    return clear;
	}
	else if (button.classList.contains("backspace")) {
	    return backspace;
	}
    }

    let event;
    if (eventOrElem.target) { // is this a element or an event?
	event = eventOrElem;
    } else {
	return typeOfButton(eventOrElem);
    }

    let content;
    switch (event.type) {
    case "click":
	content = event.target.textContent;
	break;
    case "keydown":
	content = event.key;
	break;
    }
    
    if (Number.isInteger(Number(content)) && content !== " ") {
	return digit;
    }
    else if (content === ".") {
	return dot;
    }
    else if (content === "=" || content === "Enter") {
	return eval;
    }
    else if (
	content === "+" ||
	content === "-" ||
	content === "*" ||
	content === "/"
    ) {
	return operator;
    }
    else if (
	content === "CLEAR" || content === "c" || content === "C"
    ) {
	return clear;
    }
    else if (content === "BACKSPACE" || content === "Backspace") {
	return backspace;
    }
}

function associatedValue(event) { // actual only for digits and ops
    switch (event.type) { // we dont need a break because we returns
    case "click":
	return event.target.textContent;
    case "keydown":
	return event.key;
    }
}

function updateView() {
    const display = document.querySelector(".display");
    display.textContent = states[currentGlobalState.stateNumber].
	display();
    document.querySelectorAll("button").forEach(btn => {
	if (states[currentGlobalState.stateNumber]
	    .ignore
	    .includes(associatedType(btn))) {
	    btn.disabled = true;
	}
	else if (states[currentGlobalState.stateNumber]
		 .reactOn
		 .includes(associatedType(btn))) {
	    btn.disabled = false;
	}
    });
    if (currentGlobalState.firstAcc === divisionByZeroMsg) {
	display.style.color = "red";
	display.style.backgroundColor = "black";
    } else {
	display.style.color = "black";
	display.style.backgroundColor = "white";
    }
}

function input(event) {
    if (states[currentGlobalState.stateNumber]
	.reactOn
	.includes(associatedType(event))) {
	switch(associatedType(event)) {
	case digit:
	    states[currentGlobalState.stateNumber]
		.React
		.onDigit(associatedValue(event));
	    break;
	case dot:
	    states[currentGlobalState.stateNumber].React.onDot();
	    break;
	case eval:
	    event.preventDefault();
	    states[currentGlobalState.stateNumber].React.onEval();
	    break;
	case operator:
	    event.preventDefault();
	    states[currentGlobalState.stateNumber]
		.React
		.onOperator(associatedValue(event));
	    break;
	case clear:
	    states[currentGlobalState.stateNumber].React.onClear();
	    break;
	case backspace:
	    states[currentGlobalState.stateNumber].React.onBackspace();
	    break;
	}
	updateView(); // on every non-ignored event
    }
}

const divButtons = document.querySelector(".div-buttons");
function makeButtons() {
    for (const symbol of [
	"0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
	"+", "-", "*", "/",
	"=", ".", "CLEAR", "BACKSPACE"
    ]) {
	const btn = document.createElement("button");
	btn.textContent = symbol;
	if (Boolean(Number(symbol)) || symbol === "0") {
	    btn.classList.add("digit");
	}
	else if (symbol === "BACKSPACE") {
	    btn.classList.add("backspace");
	}
	else if (symbol === "CLEAR") {
	    btn.classList.add("clear");
	}
	else if (symbol === ".") {
	    btn.classList.add("dot");
	}
	else if (symbol === "=") {
	    btn.classList.add("eval");
	}
	else {
	    btn.classList.add("operator");
	}
	divButtons.appendChild(btn);
    }
}

function main() {
    currentGlobalState.firstAcc = "0000";
    currentGlobalState.opAcc = "";
    currentGlobalState.secondAcc ="";
    currentGlobalState.stateNumber = 0;
    makeButtons();
    updateView();
    divButtons.addEventListener("click", input);
    document.addEventListener("keydown", input);
}

main();
