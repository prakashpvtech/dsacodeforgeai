export function compareOutputs(expected: string, actual: string, comparatorType: string): boolean {
  if (expected === actual) return true;

  try {
    const expectedNormalized = expected.trim();
    const actualNormalized = actual.trim();

    switch (comparatorType) {
      case "array":
      case "unordered-array":
        return compareArrays(expectedNormalized, actualNormalized, comparatorType === "unordered-array");
      case "float":
        return compareFloats(expectedNormalized, actualNormalized);
      case "tree":
        try {
          return JSON.stringify(JSON.parse(expectedNormalized)) === JSON.stringify(JSON.parse(actualNormalized));
        } catch {
          return expectedNormalized.replace(/\\s+/g, "") === actualNormalized.replace(/\\s+/g, "");
        }
      case "boolean":
      case "string":
      case "integer":
      case "exact":
      default:
        // Default to normalized string comparison
        return expectedNormalized.replace(/\s+/g, "").toLowerCase() === 
               actualNormalized.replace(/\s+/g, "").toLowerCase();
    }
  } catch (e) {
    // If parsing fails, fallback to strict equality
    return expected.trim() === actual.trim();
  }
}

function compareArrays(expected: string, actual: string, unordered: boolean): boolean {
  const expArr = JSON.parse(expected);
  const actArr = JSON.parse(actual);

  if (!Array.isArray(expArr) || !Array.isArray(actArr)) {
    return false;
  }

  if (expArr.length !== actArr.length) {
    return false;
  }

  if (unordered) {
    const sortFn = (a: any, b: any) => {
      if (typeof a === "number" && typeof b === "number") return a - b;
      return JSON.stringify(a).localeCompare(JSON.stringify(b));
    };
    const expSorted = [...expArr].sort(sortFn);
    const actSorted = [...actArr].sort(sortFn);
    for (let i = 0; i < expSorted.length; i++) {
      // Stringify inner elements to handle nested arrays or objects naively
      if (JSON.stringify(expSorted[i]) !== JSON.stringify(actSorted[i])) {
        return false;
      }
    }
    return true;
  } else {
    for (let i = 0; i < expArr.length; i++) {
      if (JSON.stringify(expArr[i]) !== JSON.stringify(actArr[i])) {
        return false;
      }
    }
    return true;
  }
}

function compareFloats(expected: string, actual: string, epsilon: number = 1e-5): boolean {
  const expNum = parseFloat(expected);
  const actNum = parseFloat(actual);

  if (isNaN(expNum) || isNaN(actNum)) {
    return false;
  }

  return Math.abs(expNum - actNum) <= epsilon;
}
