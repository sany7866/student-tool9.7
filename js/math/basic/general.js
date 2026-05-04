// =====================
// GENERAL SOLVER (ULTRA PRO MAX v2)
// Upgraded Scientific Arithmetic Engine
// =====================

function solveGeneral(expression) {

  try {

    // =====================
    // STEP 1: VALIDATION
    // =====================
    if (!expression || !String(expression).trim()) {
      throw new Error("Empty input");
    }

    let original = String(expression).trim();

    // =====================
    // STEP 2: CLEAN DISPLAY PREVIEW
    // =====================
    let preview = original
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/π/g, "pi");

    // =====================
    // STEP 3: CORE ENGINE FORMAT
    // =====================
    let clean = original
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/\^/g, "**")
      .replace(/π/g, "Math.PI")
      .replace(/\bpi\b/g, "Math.PI")
      .replace(/\be\b/g, "Math.E")

      // roots
      .replace(/sqrt\(/g, "Math.sqrt(")

      // logs
      .replace(/log\(/g, "Math.log10(")
      .replace(/ln\(/g, "Math.log(")

      // abs
      .replace(/abs\(/g, "Math.abs(")

      // trig in degrees
      .replace(/sin\(([^()]+)\)/g, "Math.sin(($1)*Math.PI/180)")
      .replace(/cos\(([^()]+)\)/g, "Math.cos(($1)*Math.PI/180)")
      .replace(/tan\(([^()]+)\)/g, "Math.tan(($1)*Math.PI/180)");

    // =====================
    // STEP 4: SECURITY CHECK
    // =====================
    if (/[^0-9+\-*/().,% a-zA-Z_]/.test(clean)) {
      throw new Error("Unsupported characters");
    }

    // =====================
    // STEP 5: CALCULATE
    // =====================
    let result = Function('"use strict"; return (' + clean + ')')();

    if (typeof result !== "number" || !isFinite(result)) {
      throw new Error("Math error");
    }

    // =====================
    // STEP 6: SMART ROUNDING
    // =====================
    result = parseFloat(result.toFixed(10));
    result = simplifyExpression(result);

    // =====================
    // STEP 7: STEP EXPLANATION
    // =====================
    let extraStep = "📙 Applying arithmetic operations";

    if (/[+\-*/]/.test(preview)) {
      extraStep =
        "📙 Apply BODMAS (Brackets, Orders, Division, Multiplication, Addition, Subtraction)";
    }

    if (/sqrt/.test(preview)) {
      extraStep = "📙 Apply square root";
    }

    if (/sin|cos|tan/.test(preview)) {
      extraStep = "📙 Convert degree to radians and apply trigonometric function";
    }

    if (/log|ln/.test(preview)) {
      extraStep = "📙 Apply logarithmic rules";
    }

    if (/pi|π/.test(preview)) {
      extraStep = "📙 Use value of π";
    }

    // =====================
    // FINAL OUTPUT
    // =====================
    return {
      answer: `✅ ${result}`,
      steps: [
        `📘 Given: ${original}`,
        `📗 Converted: ${preview}`,
        extraStep,
        `📕 Final Answer: ${result}`
      ]
    };

  } catch (e) {

    return {
      answer: "❌ Error",
      steps: [
        "Invalid or unsupported expression",
        "Try: 5 + 3 * 2",
        "Try: sqrt(16)",
        "Try: sin(30)",
        "Try: log(100)"
      ]
    };
  }
}