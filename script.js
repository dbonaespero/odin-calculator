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

const State = {};

// View

// Update
const MutateModel = {
    init() {
	State.operator = null;
	State.firstAcc = null;
	State.secondAcc = null;
	State.currentStateIndex = 0;
    },
    nextState() {
    },
    prevState() {
    },
}

// Init
MutateModel.init();
