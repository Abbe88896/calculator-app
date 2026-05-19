const display = document.getElementById("lcd");
const keyboard = document.getElementById("keyBoard");

function appendValue(value) {

    const operators = ["+", "-", "*", "/"];

    const lastChar = display.value.slice(-1);

    // Förhindra dubbla operatorer
    if (
        operators.includes(value) &&
        operators.includes(lastChar)
    ) {
        return;
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {

    try {

        let expression = display.value;

        // Säker kontroll
        if (!expression) return;

        // Endast tillåtna tecken
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            display.value = "Error";
            return;
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        display.value = result;

    } catch {
        display.value = "Error";
    }
}

keyboard.addEventListener("click", (e) => {

    if (e.target.tagName !== "BUTTON") return;

    const value = e.target.innerText;

    switch (value) {

        case "CLEAR":
            clearDisplay();
            break;

        case "=":
            calculate();
            break;

        default:
            appendValue(value);
    }
});

// Tangentbord support
document.addEventListener("keydown", (e) => {

    const allowedKeys = [
        "0","1","2","3","4",
        "5","6","7","8","9",
        "+","-","*","/","."
    ];

    if (allowedKeys.includes(e.key)) {
        appendValue(e.key);
    }

    if (e.key === "Enter") {
        calculate();
    }

    if (e.key === "Backspace") {
        deleteLast();
    }

    if (e.key === "Escape") {
        clearDisplay();
    }
});