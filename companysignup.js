document.querySelector(".save-btn").addEventListener("click", function (e) {
  e.preventDefault(); // Stop form from submitting

  const form = document.querySelector(".form-box");
  const fields = form.querySelectorAll("input[type='text'], input[type='email'], input[type='url'], textarea");
  const logo = document.getElementById("logo");
  let allFilled = true;

  // Remove any red borders
  fields.forEach(field => field.style.border = "1px dashed #003366");

  // Check if any field is empty
  fields.forEach(field => {
    if (field.value.trim() === "") {
      allFilled = false;
      field.style.border = "2px solid red";
    }
  });

  // Check if logo file is selected
  if (!logo.value) {
    allFilled = false;
    logo.style.border = "2px solid red";
  }

  if (!allFilled) {
    alert("Please fill all the required fields.");
  } else {
    alert("Form submitted successfully!");
    form.submit(); // Remove this line if you don’t want real submission
  }
});