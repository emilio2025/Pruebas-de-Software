const suma = (...nums) => {
   if (nums.length === 0) return 0;
   if (!nums.every(num => typeof num === 'number')) return null;
   return nums.reduce((acc, curr) => acc + curr, 0);
   }

let passedTests = 0;
let failedTests = 0;
let totalTests = 4;

//1. La función debe retornar null si algún parámetro no es numérico
console.log(
    "Test 1: La función debe retornar null si algún parámetro no es numérico"
);

let testResult1 = suma("2", 2);

if (testResult1 === null) {
    console.log("Test 1: ✅ Success");
    passedTests++;
} else {
    console.log(
        `Test 1: ❌ Failed. Received undefined but expected null`
    );
    failedTests++;
}

//2. La función debe retornar 0 sino se pasó ningún parámetro
console.log(
    "Test 2: La función debe retornar 0 sino se pasó ningún parámetro"
);

let testResult2 = suma();

if (testResult2 === 0) {
    console.log("Test 2: ✅ Success");
    passedTests++;
} else {
    console.log(
        `Test 2: ❌ Failed. Received undefined but expected 0`
    );
    failedTests++;
}

//3. La función debe poder realizar la suma correctamente
console.log(
    "Test 3: La función debe poder realizar la suma correctamente"
);

let testResult3 = suma(2, 3);

if (testResult3 === 5) {
    console.log("Test 3: ✅ Success");
    passedTests++;
} else {
    console.log(
        `Test 3: ❌ Failed. Received undefined but expected 5`
    );
    failedTests++;
}

//4. La función debe poder hacer la suma de cualquier cantidad de números
console.log(
    "Test 4: La función debe poder hacer la suma de cualquier cantidad de números"
);

let testResult4 = suma(1, 2, 3, 4, 5);

if (testResult4 === 15) {
    console.log("Test 4: ✅ Success");
    passedTests++;
} else {
    console.log(
        `Test 4: ❌ Failed. Received undefined but expected 15`
    );
    failedTests++;
}

console.log("=".repeat(60));
console.log(`✅ Passed Tests: ${passedTests}`);
console.log(`❌ Failed Tests: ${failedTests}`);
console.log(`Total Tests: ${totalTests}`);

module.exports = suma;
