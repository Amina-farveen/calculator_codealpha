// ============================================
// CodeAlpha — Task 2: Calculator
// script.js
// ============================================

// ===== STATE =====
let display    = "0";
let prev       = null;
let operator   = null;
let waitNext   = false;
let expression = "";

// ===== DOM ELEMENTS =====
const resultEl     = document.getElementById("result");
const expressionEl = document.getElementById("expression");

// ===== UPDATE DISPLAY =====
function updateDisplay(val) {
  resultEl.textContent = val;
  const len = String(val).length;
  resultEl.style.fontSize = len > 9 ? "30px" : len > 6 ? "46px" : "64px";
}

function updateExpression(val) {
  expressionEl.textContent = val;
}

// ===== COMPUTE =====
function compute(a, b, op) {
  const fa = parseFloat(a);
  const fb = parseFloat(b);
  switch (op) {
    case "+": return fa + fb;
    case "−": return fa - fb;
    case "×": return fa * fb;
    case "÷": return fb !== 0 ? fa / fb : "Error";
    default:  return fb;
  }
}

// ===== HANDLE INPUT =====
function handleInput(val) {

  // Clear all
  if (val === "C") {
    display = "0"; prev = null; operator = null;
    waitNext = false; expression = "";
    updateDisplay("0");
    updateExpression("");
    return;
  }

  // Toggle sign
  if (val === "±") {
    display = String(parseFloat(display) * -1);
    updateDisplay(display);
    return;
  }

  // Percent
  if (val === "%") {
    display = String(parseFloat(display) / 100);
    updateDisplay(display);
    return;
  }

  // Operators: + − × ÷
  if (["÷", "×", "−", "+"].includes(val)) {
    if (operator && !waitNext) {
      const res = compute(prev, display, operator);
      const r   = String(parseFloat(res.toFixed(10)));
      display = r;
      prev = r;
      updateDisplay(r);
      expression = r + " " + val;
    } else {
      prev = display;
      expression = display + " " + val;
    }
    operator = val;
    waitNext = true;
    updateExpression(expression);
    return;
  }

  // Equals
  if (val === "=") {
    if (operator && prev !== null) {
      const res = compute(prev, display, operator);
      const r   = parseFloat(res.toFixed(10));
      updateExpression(prev + " " + operator + " " + display + " =");
      updateDisplay(String(r));
      display  = String(r);
      prev     = null;
      operator = null;
      waitNext = false;
    }
    return;
  }

  // Decimal point
  if (val === ".") {
    if (waitNext) {
      display  = "0.";
      waitNext = false;
      updateDisplay("0.");
      return;
    }
    if (!display.includes(".")) {
      display += ".";
      updateDisplay(display);
    }
    return;
  }

  // Digits 0-9
  if (waitNext) {
    display  = val;
    waitNext = false;
  } else {
    if (display === "0") {
      display = val;
    } else if (display.length < 12) {
      display += val;
    }
  }
  updateDisplay(display);
}

// ===== BUTTON CLICK EVENTS =====
document.querySelectorAll(".btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    handleInput(this.dataset.val);
  });
});

// ===== KEYBOARD SUPPORT (BONUS) =====
const keyMap = {
  "0": "0", "1": "1", "2": "2", "3": "3", "4": "4",
  "5": "5", "6": "6", "7": "7", "8": "8", "9": "9",
  ".": ".",
  "/": "÷",  "*": "×",  "-": "−",  "+": "+",
  "Enter": "=", "=": "=",
  "Backspace": "C", "Escape": "C",
  "%": "%"
};

document.addEventListener("keydown", function(e) {
  if (keyMap[e.key] !== undefined) {
    handleInput(keyMap[e.key]);
  }
});
