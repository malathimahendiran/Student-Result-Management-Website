function calculateResult() {
  let name = document.getElementById("name").value;
  let regno = document.getElementById("regno").value;
  let mark1 = parseInt(document.getElementById("mark1").value);
  let mark2 = parseInt(document.getElementById("mark2").value);
  let mark3 = parseInt(document.getElementById("mark3").value);

  if (name === "" || regno === "" || isNaN(mark1) || isNaN(mark2) || isNaN(mark3)) {
    alert("Please fill all fields properly.");
    return;
  }

  let total = mark1 + mark2 + mark3;
  let average = total / 3;
  let grade = "";
  let status = "";

  if (mark1 < 35 || mark2 < 35 || mark3 < 35) {
    status = "Fail";
    grade = "No Grade";
  } else {
    status = "Pass";

    if (average >= 90) grade = "A+";
    else if (average >= 75) grade = "A";
    else if (average >= 60) grade = "B";
    else if (average >= 50) grade = "C";
    else grade = "D";
  }

  document.getElementById("studentName").innerText = name;
  document.getElementById("studentReg").innerText = regno;
  document.getElementById("totalMarks").innerText = total;
  document.getElementById("averageMarks").innerText = average.toFixed(2);
  document.getElementById("grade").innerText = grade;
  document.getElementById("status").innerText = status;

  document.getElementById("resultBox").style.display = "block";
}