document.getElementById('bmiForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent form submission and page reload
  calculateBMI();
});

document.getElementById('resetBtn').addEventListener('click', resetForm);

function calculateBMI() {
  let weight = parseFloat(document.getElementById('weight').value);
  let height = parseFloat(document.getElementById('height').value);

  if (!weight || !height || weight <= 0 || height <= 0) {
    document.getElementById('bmiResult').textContent = 'Please enter valid values.';
    document.getElementById('bmiCategory').textContent = '';
    updateProgressBar(0);
    return;
  }

  if (height > 3) height = height / 100; // Convert cm to meters if needed

  let bmi = weight / (height * height);
  bmi = Math.round(bmi * 10) / 10;

  let result = `Your BMI: ${bmi}`;
  let category = '';
  let color = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    color = '#fcce46';
  } else if (bmi < 24.9) {
    category = 'Normal weight';
    color = '#6ad270';
  } else if (bmi < 29.9) {
    category = 'Overweight';
    color = '#f29e50';
  } else {
    category = 'Obesity';
    color = '#e74c3c';
  }

  document.getElementById('bmiResult').textContent = result;
  document.getElementById('bmiCategory').textContent = `Category: ${category}`;
  document.getElementById('bmiCategory').style.color = color;
  updateProgressBar(bmi);
}

function resetForm() {
  document.getElementById('bmiForm').reset();
  document.getElementById('bmiResult').textContent = '';
  document.getElementById('bmiCategory').textContent = '';
  updateProgressBar(0);
}

function updateProgressBar(bmi) {
  const minBMI = 10, maxBMI = 40;
  let percent = 0;
  if (bmi > minBMI) {
    percent = Math.min(100, ((bmi - minBMI) / (maxBMI - minBMI)) * 100);
  }
  document.getElementById('bmiBar').style.width = percent + '%';
}
