let bmiForm = document.querySelector(".bmi-form");
bmiForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector("#name").value;
  const weight = Number(form.querySelector("#weight").value);
  const height = Number(form.querySelector("#height").value);
  const heightInMeters = height / 100;
  let bmi = Number((weight / heightInMeters ** 2).toFixed(2));

  let result;

  if (bmi < 18.5) {
    result = "Thin";
  } else if (bmi > 25) {
    result = "Fat";
  } else {
    result = "Normal";
  }
  document.querySelector("#result").textContent = `Your BMI is ${bmi},
    ${name.toUpperCase()}, You are ${result}`;
});
document.querySelector("#reset").addEventListener("click", function (e) {
  bmiForm.querySelector("#name").value = "";
  bmiForm.querySelector("#weight").value = "";
  bmiForm.querySelector("#height").value = "";
  bmiForm.querySelector("#result").textContent = "";
});
// let username = prompt("What is your name?");
// console.log(`Welcome ${username} to calculate your BMI`);
// let height = Number(prompt("Enter your height in centimeters"));
// let weight = Number(prompt("Enter your weight in kilograms"));
// let heightinmeters = height / 100;
// bmi = weight / heightinmeters ** 2;
// console.log(`your BMI score is ${bmi}`);
// if (bmi < 18.5) {
//   console.log(
//     "You are Very thin. Maintain diet to gain some weight. You should be between 18.5 to 25",
//   );
// } else if ((bmi >= 18.5) & (bmi <= 25)) {
//   console.log("You are perfect. Keep it up!👍");
// } else {
//   console.log(
//     "You are overweight. Maintain diet to loose some weight. You should be between 18.5 to 25",
//   );
// }
