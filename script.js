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
	State.firstNumber = null;
	State.secondNumber = null;
	State.cursor = "1st";
    },
    nextCursor() {
	switch(State.cursor) {
	case "1st":
	    State.cursor = "op";
	    break;
	case "op":
	    State.cursor = "2nd";
	    break;
	default:
	    console.log("Invariant! Error use nextCursor()!");
	    debugger;
	}
    },
    prevCursor() {
	switch(State.cursor) {
	case "op":
	    State.cursor = "1st";
	    break;
	case "2nd":
	    State.cursor = "op";
	    break;
	default:
	    console.log("Invariant! Error use prevCursor()!");
	    debugger;
	}
    },
}

// Init
MutateModel.init();
