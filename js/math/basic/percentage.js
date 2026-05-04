// =====================
// PERCENTAGE SOLVER (ULTRA PRO FINAL)
// Simple Total + Obtained Marks
// =====================

function solvePercentage() {

  const totalEl = document.getElementById("totalMarks");
  const obtainedEl = document.getElementById("obtainedMarks");

  if (!totalEl || !obtainedEl) {
    return {
      answer: "❌ Input boxes not found",
      steps: ["UI error"]
    };
  }

  let total = parseFloat(totalEl.value.trim());
  let obtained = parseFloat(obtainedEl.value.trim());

  // =====================
  // VALIDATION
  // =====================

  if (isNaN(total) || isNaN(obtained)) {
    return {
      answer: "❌ Enter valid numbers",
      steps: [
        "📘 Fill both boxes",
        "Example:",
        "Total = 500",
        "Obtained = 450"
      ]
    };
  }

  if (total <= 0) {
    return {
      answer: "❌ Total marks must be greater than 0",
      steps: ["📙 Invalid total marks"]
    };
  }

  if (obtained < 0) {
    return {
      answer: "❌ Obtained marks cannot be negative",
      steps: ["📙 Invalid obtained marks"]
    };
  }

  if (obtained > total) {
    return {
      answer: "❌ Obtained marks cannot exceed total",
      steps: ["📙 Check your values"]
    };
  }

  // =====================
  // CALCULATION
  // =====================

  let percent = ((obtained / total) * 100).toFixed(2);

  // =====================
  // RETURN RESULT
  // =====================

  return {
    answer: `✅ ${percent}%`,
    steps: [
      `📘 Total Marks = ${total}`,
      `📗 Obtained Marks = ${obtained}`,
      `📙 Formula = (Obtained ÷ Total) × 100`,
      `📕 Calculation = (${obtained} ÷ ${total}) × 100`,
      `🎯 Percentage = ${percent}%`
    ]
  };
}