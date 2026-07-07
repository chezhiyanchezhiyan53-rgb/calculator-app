// This stores whatever is on the screen
let display = document.getElementById("display");

// When you click a number or operator button
function appendToDisplay(value) {
  display.value += value;
}

// When you click C button — clears everything
function clearDisplay() {
  display.value = "";
}

// When you click ⌫ button — deletes last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// When you click = button — calculates the answer
function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}