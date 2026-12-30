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
		currentGlobalState.opAcc =
		    currentGlobalState.oppAcc.concat(op);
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
		currentGlobalState.opAcc =
		    currentGlobalState.opAcc.concat(op);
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
];
