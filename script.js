
const weightInput = document.getElementById("weightInput");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");

const errorBox = document.getElementById("errorBox");
const resultPanel = document.getElementById("resultPanel");
const resultText = document.getElementById("convertedResult");


convertBtn.addEventListener("click", convertWeight);

function convertWeight() {
    const value = weightInput.value.trim();

    // Validation
    if (value === "") return showError("Please enter a value.");

    if (isNaN(value)) return showError("Value must be a number.");

    const num = parseFloat(value);

    if (num < 0) return showError("Weight cannot be negative.");

    if (fromUnit.value === toUnit.value)
        return showError("Units must be different.");

    hideError();

    
    let valueInKg;

    if (fromUnit.value === "kg") valueInKg = num;
    if (fromUnit.value === "g") valueInKg = num / 1000;
    if (fromUnit.value === "mg") valueInKg = num / 1000000;

    
    let finalValue;

    if (toUnit.value === "kg") finalValue = valueInKg;
    if (toUnit.value === "g") finalValue = valueInKg * 1000;
    if (toUnit.value === "mg") finalValue = valueInKg * 1000000;

    
    resultText.textContent = finalValue;
    resultPanel.style.display = "block";
}

function showError(message) {
    errorBox.style.display = "block";
    errorBox.textContent = message;
    resultPanel.style.display = "none";
}

function hideError() {
    errorBox.style.display = "none";
}
