/*
  Error 1 (grade.html, Line 10): onsubmit="checkMark()" lacked "return" and preventDefault, causing result to disappear on reload.
  Error 2 (grade.html, Line 18): Script filename was "grades.js" instead of "grade.js".
  Error 3 (grade.html, Line 19): Function call was "showtable()" instead of "showTable()".
  Error 4 (grade.js, Lines 2-3): Missing "=" assignment operators in variable declarations.
  Error 5 (grade.js, Line 3): Syntax typo "mark)" instead of "mark]".
  Error 6 (grade.js, Line 4): Assignment "name = """ instead of comparison "name === """.
  Error 7 (grade.js, Line 6): Missing closing "}" for the name check if-block.
  Error 8 (grade.js, Line 7): Misspelled "isNan" instead of "isNaN".
  Error 9 (grade.js, Line 14): Condition "mark < 0 && mark > 100" is impossible; must be "mark < 0 || mark > 100".
  Error 10 (grade.js, Lines 23, 26): Missing ")" in "else if (mark >= 50" and missing "=" in "grade = "F"".
  Error 11 (grade.js, Lines 30-31): Wrong casing "getElementByID", misspelled "style.colour", and broken string concatenation.
  Error 12 (grade.js, Lines 38-42): Loop started at i = 1 (skipping A), used grades/ranges before declaration, and "innerHtml" casing typo.
*/

function checkMark() {
  const name = document.forms["gradeForm"]["name"].value.trim();
  const markRaw = document.forms["gradeForm"]["mark"].value.trim();

  // Validate name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Validate empty mark
  if (markRaw === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Validate numeric mark (reject partial strings like "72abc" via Number)
  const mark = Number(markRaw);
  if (Number.isNaN(mark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  // Validate range
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // Determine grade and color
  let grade;
  let color;
  if (mark >= 80) {
    grade = "A";
    color = "green";
  } else if (mark >= 65) {
    grade = "B";
    color = "green";
  } else if (mark >= 50) {
    grade = "C";
    color = "orange";
  } else {
    grade = "F";
    color = "red";
  }

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;
  resultEl.style.color = color;

  document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

  // Prevent form reload so output stays visible
  return false;
}

// Generate a random whole number from 0 to 100
function randomMark() {
  document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

// Render the full A, B, C, F grade table
function showTable() {
  const grades = ["A", "B", "C", "F"];
  const ranges = ["80-100", "65-79", "50-64", "0-49"];

  let tableHTML = "<table><thead><tr><th>Grade</th><th>Mark range</th></tr></thead><tbody>";
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</tbody></table>";

  document.getElementById("tableContainer").innerHTML = tableHTML;
}
