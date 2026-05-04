// =====================
// main.js (ULTRA PRO FINAL)
// Controller Only
// =====================

// =====================
// PAGE INIT
// =====================
window.onload = () => {

  if (typeof initLimit === "function") {
    initLimit();
  }

  if (typeof initSmartInput === "function") {
    initSmartInput();
  }

};

// =====================
// MAIN SOLVER
// =====================
function runSolver() {

  const inputEl = document.getElementById("smartInput");

  if (!inputEl) {
    showErrorSafe("❌ Input box not found");
    return;
  }

  const inputRaw = inputEl.value.trim();

  if (!inputRaw) {
    showErrorSafe("Enter question!");
    return;
  }

  try {

    // Parse first
    const parsedQuestions = parseInput(inputRaw);

    if (!parsedQuestions || !parsedQuestions.length) {
      showErrorSafe("❌ Invalid question");
      return;
    }

    // detect free tool
    const firstType = parsedQuestions[0]?.type || "solver";

    // check limit after parse
    if (!checkLimit(firstType)) return;

    const finalResults = [];

    parsedQuestions.forEach(q => {

      let result = solveByType(q);

      if (result.answer && typeof simplifyExpression === "function") {
        result.answer = simplifyExpression(result.answer);
      }

      finalResults.push({
        input: q.expression,
        ...result
      });

    });

    // show
    if (typeof displayResults === "function") {
      displayResults(finalResults);
    } else if (typeof showResults === "function") {
      showResults(finalResults);
    }

    // history
    if (typeof saveHistory === "function") {
      saveHistory(
        inputRaw,
        finalResults.map(r => r.answer).join(" | ")
      );
    }

  } catch (error) {

    console.error(error);
    showErrorSafe("❌ Error solving question");

  }

}

// =====================
// SOLVER ROUTER
// =====================
function solveByType(q) {

  switch (q.type) {

    case "percentage":
      return solvePercentage(q.expression);

    case "quadratic":
      return solveQuadratic(q.expression);

    case "trigonometry":
      return solveTrig(q.expression);

    case "derivative":
      return solveDerivative(q.expression);

    case "integral":
      return solveIntegral(q.expression);

    case "linear":
      return solveLinear(q.expression);

    case "statistics":
      return solveStatistics(q.expression);

    case "vector":
      return solveVector(q.expression);

    case "grouped":
      return solveGroupedData(q.expression);

    default:
      return solveGeneral(q.expression);
  }

}