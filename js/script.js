document.getElementById("checkBtn").addEventListener("click", evaluateGrade);

function evaluateGrade() {
  const mark = parseInt(document.getElementById("markInput").value);
  const result = document.getElementById("result");

  if (isNaN(mark) || mark < 0 || mark > 100) {
    showResult("❌ Invalid input!", "⚠️ Please enter a mark between 0–100.", "F");
    return;
  }

  let grade, message, colorClass;

  switch (true) {
    case (mark >= 80):
      grade = "A+";
      message = "🌟 Excellent! You absolutely nailed it!";
      colorClass = "Aplus";
      break;
    case (mark >= 70):
      grade = "A";
      message = "💪 Great job! Keep pushing forward!";
      colorClass = "A";
      break;
    case (mark >= 60):
      grade = "B";
      message = "👍 Good effort! You’re doing well!";
      colorClass = "B";
      break;
    case (mark >= 50):
      grade = "C";
      message = "🙂 You passed! Keep improving!";
      colorClass = "C";
      break;
    case (mark >= 40):
      grade = "D";
      message = "😐 You barely passed. Study a bit harder!";
      colorClass = "D";
      break;
    default:
      grade = "F";
      message = "😢 You failed. But failure is just the first step to success!";
      colorClass = "F";
  }

  showResult(grade, message, colorClass);
}

function showResult(grade, message, colorClass) {
  const result = document.getElementById("result");
  result.className = `result visible ${colorClass}`;
  result.innerHTML = `
    <span class="grade">${grade}</span>
    <span>${message}</span>
  `;
}
