const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const cors = require('cors');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Helper function to save data to a JSON file
function saveToFile(fileName, formData, res) {
  const filePath = path.join(__dirname, fileName);
  let existingData = [];

  // If the file exists, read existing data
  if (fs.existsSync(filePath)) {
    const fileContent = fs.readFileSync(filePath);
    if (fileContent.length > 0) {
      existingData = JSON.parse(fileContent);
    }
  }

  existingData.push(formData);

  // Write back the updated data
  fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));
  res.json({ message: 'Form data saved successfully!' });
}

// POST endpoint for college registration
app.post('/register/college', (req, res) => {
  saveToFile('collegeData.json', req.body, res);
});

// POST endpoint for company registration
app.post('/register/company', (req, res) => {
  saveToFile('companyData.json', req.body, res);
});

// POST endpoint for student registration
app.post('/register/student', (req, res) => {
  saveToFile('studentData.json', req.body, res);
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
