const heightInput = document.getElementById("Height");
const weightInput = document.getElementById("Weight");
const calculateBtn = document.getElementById("btn");
const result = document.getElementById("result");
const condition = document.getElementById("condition");

calculateBtn.addEventListener("click", () => {
  const height = Number(heightInput.value);
  const weight = Number(weightInput.value);
  const bmi = weight / (height / 100) ** 2;
  result.value = bmi.toFixed(2);

  if (bmi < 18.5) {
    condition.textContent = "Under weight";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    condition.textContent = "Normal weight";
  } else if (bmi >= 25 && bmi < 29.9) {
    condition.textContent = "Overweight";
  } else {
    condition.textContent = "Obesity";
  }
});
