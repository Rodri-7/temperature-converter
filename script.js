const celciusInput = document.getElementById("cel");
const fahrenheitInput = document.getElementById("fah");

// Celsius to Fahrenheit
celciusInput.addEventListener("change", CelciusCalculate);
celciusInput.addEventListener("click", CelciusCalculate);

function CelciusCalculate() {   
    fahrenheitInput.value = ((9 / 5) * (celciusInput.value) + 32).toFixed(1);
}

// Fahrenheit to Celsius
fahrenheitInput.addEventListener("keyup", fahrenheitCalculate);
fahrenheitInput.addEventListener("change", fahrenheitCalculate);

function fahrenheitCalculate() {
    celciusInput.value = ((((fahrenheitInput.value) - 32) * 5) / 9).toFixed(1); 
}
