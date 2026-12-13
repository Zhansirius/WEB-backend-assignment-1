const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware for parsing HTML form data (req.body)
app.use(express.urlencoded({ extended: true }));

const htmlPath = path.join(__dirname, 'index.html');

// Helper function to read index.html and inject the result block
function renderPage(resultHtml = '') {
  const template = fs.readFileSync(htmlPath, 'utf-8');
  return template.replace('<!-- RESULT -->', resultHtml);
}

// Serve CSS file from the root directory
app.get('/style.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'style.css'));
});

// Route 1: Home page with the HTML form
app.get('/', (req, res) => {
  res.sendFile(htmlPath);
});

// Route 2: Calculate BMI and render the result on the web page
app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  // Server-side validation: values must be finite numbers > 0
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    const errorHtml = `<div class="result error">Invalid input! Weight and height must be positive numbers.</div>`;
    return res.status(400).send(renderPage(errorHtml));
  }

  // Formula: weight / height^2
  const bmi = weight / (height * height);
  const roundedBmi = bmi.toFixed(2);

  let category = '';
  let cssClass = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    cssClass = 'underweight';
  } else if (bmi < 25) {
    category = 'Normal weight';
    cssClass = 'normal';
  } else if (bmi < 30) {
    category = 'Overweight';
    cssClass = 'overweight';
  } else {
    category = 'Obese';
    cssClass = 'obese';
  }

  const resultHtml = `
    <div class="result ${cssClass}">
      Your BMI is ${roundedBmi} (${category})
    </div>
    <a class="back-link" href="/">Reset</a>
  `;

  res.send(renderPage(resultHtml));
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});