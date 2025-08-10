const display = document.getElementById('calc-display');
const buttons = document.querySelectorAll('.button-grid-1 button');
const expressionDisplay = document.getElementById('calc-expression');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === 'AC' || value === 'OFF') {
      display.value = '';
      expressionDisplay.style.display = 'none';
    } else if (value === '=') {
      const expression = display.value;
      expressionDisplay.textContent = expression;
      expressionDisplay.style.display = 'block';
      
      fetch('/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ expression: display.value })
      })
        .then(res => res.json())
        .then(data => {
          display.value = data.result;
        })
        .catch(() => {
          display.value = 'Error';
        });
    } else if (value === '%') {
      if (display.value) {
        const num = parseFloat(display.value);
        if (!isNaN(num)) { //
          display.value = (num / 100).toString();
        }
      }
      expressionDisplay.style.display = 'none';
    } else if (value === '√') {
      if (display.value) {
        const num = parseFloat(display.value);
        if (!isNaN(num)) {
          display.value = Math.sqrt(num).toString();
        }
      }
      expressionDisplay.style.display = 'none';
    } else {
      display.value += value;
      expressionDisplay.style.display = 'none';
    }
  });
});
