const display = document.getElementById("display");
const buttons = document.querySelectorAll("button:not(#dark-btn)");

function calculate() {
    let expression = display.value
        .replace(/×/g, "*")
        .replace(/÷/g, "/");

    return eval(expression);
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "C") {
            display.value = "";

        } else if (value === "DEL") {
            display.value = display.value.slice(0, -1);

        } else if (value === "√") {
            display.value = Math.sqrt(Number(display.value));

        } else if (value === "∛") {
            display.value = Math.cbrt(Number(display.value));

        } else if (value === "^2") {
            display.value = Math.pow(Number(display.value), 2);

        } else if (value === "%") {
            display.value = Number(display.value) / 100;

        } else if (value === "=") {
            try {
                display.value = calculate();
            } catch {
                display.value = "Error";
            }

        } else {
            display.value += value;
        }
    });
});

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    const btn = document.getElementById("dark-btn");

    if (document.body.classList.contains("dark-mode")) {
        btn.textContent = "Light Mode";
    } else {
        btn.textContent = "Dark Mode";
    }
}