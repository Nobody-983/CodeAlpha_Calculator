const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clearBtn = document.getElementById("clear");
const equalBtn = document.getElementById("equal");

let currentInput = "";

// Add numbers/operators
buttons.forEach(button => {
  button.addEventListener("click", () => {
    currentInput += button.innerText;
    display.value = currentInput;
  });
});

// Clear screen
clearBtn.addEventListener("click", () => {
  currentInput = "";
  display.value = "";
});

// Calculate result
equalBtn.addEventListener("click", () => {
  try {
    currentInput = eval(currentInput);
    display.value = currentInput;
  } catch {
    display.value = "Error";
    currentInput = "";
  }
});