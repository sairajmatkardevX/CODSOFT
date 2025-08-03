let currentInput = '0';
let previousInput = '';
let operation = null;
let resetScreen = false;

const display = document.getElementById('display');
const operatorButtons = document.querySelectorAll('.operator');

function updateDisplay() {
    display.textContent = currentInput;
}

function appendNumber(number) {
    if (currentInput === '0' || resetScreen) {
        currentInput = number;
        resetScreen = false;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendDecimal() {
    if (resetScreen) {
        currentInput = '0.';
        resetScreen = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operation && resetScreen) {
        operation = op;
        highlightOperator(op);
        return;
    }
    if (operation !== null) calculate();
    previousInput = currentInput;
    operation = op;
    resetScreen = true;
    highlightOperator(op);
}

function calculate() {
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    let result;

    if (operation === '/' && current === 0) {
        alert("Cannot divide by zero!");
        clearDisplay();
        return;
    }

    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = prev / current;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    operation = null;
    resetScreen = true;
    updateDisplay();
    clearOperatorHighlights();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    resetScreen = false;
    updateDisplay();
    clearOperatorHighlights();
}

function deleteLastChar() {
    if (currentInput.length === 1 || (currentInput.length === 2 && currentInput.startsWith('-'))) {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

function toggleSign() {
    if (currentInput === '0') return;
    currentInput = currentInput.startsWith('-') ? currentInput.slice(1) : '-' + currentInput;
    updateDisplay();
}

function highlightOperator(op) {
    clearOperatorHighlights();
    operatorButtons.forEach(btn => {
        if (btn.textContent === op || (op === '*' && btn.textContent === '×') || (op === '/' && btn.textContent === '÷')) {
            btn.classList.add('active-operator');
        }
    });
}

function clearOperatorHighlights() {
    operatorButtons.forEach(btn => btn.classList.remove('active-operator'));
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    else if (e.key === '.') appendDecimal();
    else if (['+', '-', '*', '/'].includes(e.key)) appendOperator(e.key);
    else if (e.key === '=' || e.key === 'Enter') calculate();
    else if (e.key === 'Escape') clearDisplay();
    else if (e.key === 'Backspace') deleteLastChar();
});
