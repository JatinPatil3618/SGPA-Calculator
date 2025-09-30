const calcBtn = document.getElementById('calcBtn');
const resetBtn = document.getElementById('resetBtn');
const resultEl = document.getElementById('result');

calcBtn.addEventListener('click', calculateResult);
resetBtn.addEventListener('click', resetForm);

function calculateResult() {
  resultEl.innerHTML = ''; // clear previous

  const total = parseFloat(document.getElementById("total").value);
  if (isNaN(total) || total <= 0) {
    resultEl.innerHTML = '<div class="error">Please enter a valid Total Marks value (> 0).</div>';
    return;
  }

  const marks = [];
  for (let i = 1; i <= 6; i++) {
    const raw = document.getElementById("sub" + i).value;
    const val = parseFloat(raw);
    if (raw === "" || isNaN(val)) {
      resultEl.innerHTML = '<div class="error">Please enter marks for Subject ' + i + '.</div>';
      return;
    }
    if (val < 0 || val > total) {
      resultEl.innerHTML = '<div class="error">Marks for Subject ' + i + ' must be between 0 and ' + total + '.</div>';
      return;
    }
    marks.push(val);
  }

  // Total and Percentage
  const totalMarksObtained = marks.reduce((a, b) => a + b, 0);
  const percentage = ((totalMarksObtained / (total * marks.length)) * 100).toFixed(2);

  // SGPA Calculation (each subject GPA out of 10, average them)
  const gpas = marks.map(m => (m / total) * 10);
  const sgpa = (gpas.reduce((a, b) => a + b, 0) / gpas.length).toFixed(2);

  // Student Info
  const name = document.getElementById("name").value.trim() || "Student";
  const appNo = document.getElementById("appNo").value.trim() || "-";
  const rollNo = document.getElementById("rollNo").value.trim() || "-";

  resultEl.innerHTML = `
    <div><strong>${name}</strong> (App No: ${appNo}, Roll No: ${rollNo})</div>
    <div style="margin-top:8px">Total Marks: <strong>${totalMarksObtained} / ${total * marks.length}</strong></div>
    <div>Percentage: <strong>${percentage}%</strong></div>
    <div>SGPA: <strong>${sgpa}</strong></div>
  `;
}

function resetForm() {
  document.getElementById("appNo").value = '';
  document.getElementById("rollNo").value = '';
  document.getElementById("name").value = '';
  for (let i = 1; i <= 6; i++) document.getElementById("sub" + i).value = '';
  document.getElementById("total").value = '100';
  resultEl.innerHTML = '';
}
