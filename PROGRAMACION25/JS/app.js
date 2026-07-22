const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '0';
let operator = null;
let previousValue = null;
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function appendNumber(value) {
  if (currentInput === '0' || shouldResetDisplay) {
    currentInput = value;
    shouldResetDisplay = false;
  } else {
    currentInput += value;
  }
  updateDisplay();
}

function chooseOperator(nextOperator) {
  const inputValue = Number(currentInput);

  if (previousValue === null) {
    previousValue = inputValue;
  } else if (operator) {
    const result = calculate(previousValue, inputValue, operator);
    currentInput = String(result);
    previousValue = result;
  }

  operator = nextOperator;
  shouldResetDisplay = true;
  updateDisplay();
}

function calculate(a, b, op) {
  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return b === 0 ? 'Error' : a / b;
    default:
      return b;
  }
}

function calculateResult() {
  if (!operator || previousValue === null) return;

  const inputValue = Number(currentInput);
  const result = calculate(previousValue, inputValue, operator);

  currentInput = String(result);
  operator = null;
  previousValue = null;
  shouldResetDisplay = true;
  updateDisplay();
}

function clearDisplay() {
  currentInput = '0';
  operator = null;
  previousValue = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function toggleSign() {
  currentInput = String(Number(currentInput) * -1);
  updateDisplay();
}

function addDecimal() {
  if (shouldResetDisplay) {
    currentInput = '0.';
    shouldResetDisplay = false;
  } else if (!currentInput.includes('.')) {
    currentInput += '.';
  }
  updateDisplay();
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;

    if (button.classList.contains('btn-number')) {
      appendNumber(value);
      return;
    }

    if (button.classList.contains('btn-operator')) {
      chooseOperator(value);
      return;
    }

    switch (value) {
      case 'clear':
        clearDisplay();
        break;
      case 'equals':
        calculateResult();
        break;
      case 'sign':
        toggleSign();
        break;
      case 'decimal':
        addDecimal();
        break;
    }
  });
});

document.addEventListener('keydown', (event) => {
  const key = event.key;

  if (/^[0-9]$/.test(key)) {
    appendNumber(key);
    return;
  }

  if (['+', '-', '*', '/'].includes(key)) {
    chooseOperator(key);
    return;
  }

  if (key === 'Enter' || key === '=') {
    calculateResult();
    return;
  }

  if (key === '.') {
    addDecimal();
    return;
  }

  if (key === 'Backspace') {
    clearDisplay();
    return;
  }
});

updateDisplay();
