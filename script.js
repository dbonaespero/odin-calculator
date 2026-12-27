// Model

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

const possibleStates = [
    // what are we waiting for?
    "first-operand-only-init",
    "first-operand-continue-or-dot-or-operator", // 1st digit entered
    "first-operand-continue-or-operator", // dot entered
    "second-operand-start", // 1st number and operator entered
    "second-operand-continue-or-dot-or-result-or-next-operator",
    "second-operand-continue-or-result-or-next-operator", // dot entered
    "next-first-operand-after-result" // like first-operand-only-init,
    // but shows the result
];

const State = {};

// View

// Update

const MutateModel = {
    init() {
	State.operator = "";
	State.firstAcc = "";
	State.secondAcc = "";
	State.currentStateIndex = 0;
    },
    changeState(by) {
    },
}

// Init
MutateModel.init();
