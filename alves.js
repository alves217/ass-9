//  Problem 1: Sum of Distinct Elements from Two Sets
function sumOfDistinctElements(set1, set2) {
  const distinct = [];

  // Add elements from set1 not in set2
  for (let i = 0; i < set1.length; i++) {
    if (!set2.includes(set1[i])) {
      distinct.push(set1[i]);
    }
  }

  // Add elements from set2 not in set1
  for (let i = 0; i < set2.length; i++) {
    if (!set1.includes(set2[i])) {
      distinct.push(set2[i]);
    }
  }

  // Calculate the sum
  const sum = distinct.reduce((acc, val) => acc + val, 0);
  console.log("🔹 Sum of distinct elements:", sum);
}

// ⚙️ Problem 2: Dot Product and Orthogonality Check

// Procedure version (uses object to store result)
function dotProductProcedure(v1, v2, resultObj) {
  resultObj.value = 0;
  for (let i = 0; i < v1.length; i++) {
    resultObj.value += v1[i] * v2[i];
  }
}

// Function version (returns result)
function dotProductFunction(v1, v2) {
  let ps = 0;
  for (let i = 0; i < v1.length; i++) {
    ps += v1[i] * v2[i];
  }
  return ps;
}

// 🧪 Run Both Problems Together
function runCombinedOperations() {
  // Problem 1
  const set1 = [3, 1, 7, 9];
  const set2 = [2, 4, 1, 9, 3];
  sumOfDistinctElements(set1, set2);

  // Problem 2
  const vectorPairs = [
    [[1, 2, 3], [4, 5, 6]],
    [[1, 0, 0], [0, 1, 0]],
    [[2, -1], [1, 2]]
  ];

  console.log("\n🔸 Using Procedure:");
  for (const [v1, v2] of vectorPairs) {
    const result = { value: 0 };
    dotProductProcedure(v1, v2, result);
    const status = result.value === 0 ? "orthogonal" : "not orthogonal";
    console.log(`Vectors ${JSON.stringify(v1)} and ${JSON.stringify(v2)} are ${status}`);
  }

  console.log("\n🔸 Using Function:");
  for (const [v1, v2] of vectorPairs) {
    const ps = dotProductFunction(v1, v2);
    const status = ps === 0 ? "orthogonal" : "not orthogonal";
    console.log(`Vectors ${JSON.stringify(v1)} and ${JSON.stringify(v2)} are ${status}`);
  }
}

// 🚀 Execute the combined operations
runCombinedOperations();