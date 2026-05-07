

// ===== Saylani SMIT Assignment - JavaScript Basics =====
// Name: Noor
// Batch: [Apna Batch Number Likho]
// Date: 07-May-2026

console.log("===== SAYLANI JAVASCRIPT ASSIGNMENT =====");

// SECTION 1: JAVASCRIPT BASICS (Q1-5)

// Q1: JavaScript kya hoti hai? 2 lines mein explain karo.
// Ans: JavaScript ek programming language hai jo websites ko interactive banati hai.
//      Is se hum buttons, forms, aur animations chala sakte hain.

// Q2: JavaScript ka use kaha kaha hota hai? 3 examples do.
// Ans: 1. Websites: Facebook, YouTube ke buttons aur comments
//      2. Mobile Apps: React Native se banti hain jese Instagram  
//      3. Backend Servers: Node.js se jese Daraz ki website

// Q3: Browser JavaScript ko kaise run karta hai?
// Ans: Browser ke andar "JavaScript Engine" hota hai jese Chrome ka V8.
//      Ye engine code ko line by line parhta hai aur foran chala deta hai.

// Q4: JavaScript ek compiled language hai ya interpreted?
// Ans: JavaScript Interpreted language hai. Modern engines JIT Compiler bhi use karte hain.

// Q5: Ek simple "Hello World" program likho.
console.log("\nQ5 Output:");
console.log("Hello World");

// SECTION 2: INTERPRETER VS COMPILER (Q6-10)

// Q6: Interpreter kya hota hai?
// Ans: Interpreter code ko line by line parhta hai aur saath saath execute karta hai.

// Q7: Compiler kya hota hai?
// Ans: Compiler poore code ko ek saath machine language mein convert karta hai.

// Q8: JavaScript interpreter-based kyun kehlati hai?
// Ans: Kyunki browser JS ka code direct line by line run karta hai.

// Q9: Interpreter aur compiler mein 2 differences likho.
// Ans: 1. Interpreter: Line by line | Compiler: Poora ek saath
//      2. Interpreter: Slow | Compiler: Fast

// Q10: Kaunsi language compiler use karti hai?
// Ans: C++ aur Java compiler use karti hain.

// SECTION 3: VARIABLES (var, let, const) (Q11-20)

// Q11: Variable kya hota hai?
// Ans: Variable ek dabba hota hai jismein hum data store karte hain. Jese name = "Noor"

// Q12: var, let, aur const mein basic difference kya hai?
// Ans: var = purana, function scope, redeclare ho sakta hai
//      let = naya, block scope, redeclare nahi hota, update ho sakta hai
//      const = naya, block scope, na redeclare na update ho sakta

// Q13: var ka scope kya hota hai?
// Ans: var ka scope "function scope" hota hai.

// Q14: let ka scope kya hota hai?
// Ans: let ka scope "block scope" hota hai. {} ke andar tak.

// Q15: const ka use kab karte hain?
// Ans: const tab use karte hain jab value fix rakhni ho jese PI = 3.14

// Q16: Kya const variable ko reassign kar sakte hain?
// Ans: Nahi. Error aayega: TypeError: Assignment to constant variable

// Q17: Output kya hoga?
console.log("\nQ17 Output:");
var x = 10;
var x = 20;
console.log(x); // Output: 20

// Q18: Output kya hoga?
console.log("\nQ18 Output:");
let y = 10;
y = 15;
console.log(y); // Output: 15

// Q19: Error identify karo:
console.log("\nQ19 Answer:");
console.log("const z = 5; z = 10; karne se error aayega");
console.log("Error: TypeError - Assignment to constant variable");

// SECTION 4: DATA TYPES (Q21-28)

// Q21: JavaScript mein kitne types ke data types hote hain?
// Ans: JavaScript mein 8 data types hote hain. 7 Primitive + 1 Non-Primitive Object.

// Q22: Primitive data types ke naam likho.
// Ans: 1. string  2. number  3. boolean  4. null  5. undefined  6. symbol  7. bigint

// Q23: string kya hoti hai? Example do.
// Ans: String text hota hai jo quotes mein likha jata hai.
console.log("\nQ23 Output:");
let myName = "Noor";
console.log(myName); // Output: Noor

// Q24: number data type kya hai?
// Ans: Number mein saare digits aate hain jese 10, 3.14, -50
console.log("\nQ24 Output:");
let age = 20;
console.log(age); // Output: 20

// Q25: boolean kya hota hai?
// Ans: Boolean mein sirf 2 values hoti hain: true ya false
console.log("\nQ25 Output:");
let isStudent = true;
console.log(isStudent); // Output: true

// Q26: null aur undefined mein difference kya hai?
// Ans: null = Jan boojh ke khaali kiya. undefined = Value di hi nahi.
console.log("\nQ26 Output:");
let a = null;
let b;
console.log(a); // Output: null
console.log(b); // Output: undefined

// Q27: Object kya hota hai?
// Ans: Object key-value pairs ka collection hota hai.
console.log("\nQ27 Output:");
let student = { name: "Noor", rollNo: 123 };
console.log(student); // Output: { name: 'Noor', rollNo: 123 }

// Q28: Array kya hota hai? Example do.
// Ans: Array ek list hoti hai jismein multiple values store kar sakte hain.
console.log("\nQ28 Output:");
let fruits = ["Apple", "Mango", "Banana"];
console.log(fruits); // Output: [ 'Apple', 'Mango', 'Banana' ]

// SECTION 5: typeof (Q29-32)

// Q29: typeof operator kya karta hai?
// Ans: typeof operator kisi bhi variable ka data type batata hai.

// Q30: Output kya hoga? typeof "Hello"
console.log("\nQ30 Output:");
console.log(typeof "Hello"); // Output: string

// Q31: Output kya hoga? typeof 123
console.log("\nQ31 Output:");
console.log(typeof 123); // Output: number

// Q32: Output kya hoga? typeof null
console.log("\nQ32 Output:");
console.log(typeof null); // Output: object - Ye JS ki purani bug hai

// SECTION 6: TRUTHY & FALSY (Q33-37)

// Q33: Truthy value kya hoti hai?
// Ans: Truthy value wo hoti hai jo if condition mein true samjhi jaye. Jese "Noor", 10, []

// Q34: Falsy values ke naam likho (kam se kam 5).
// Ans: 1. false  2. 0  3. "" empty string  4. null  5. undefined  6. NaN

// Q35: Output kya hoga?
console.log("\nQ35 Output:");
if (0) {
  console.log("Yes");
} else {
  console.log("No"); // Output: No, kyunki 0 falsy hai
}

// Q36: Output kya hoga?
console.log("\nQ36 Output:");
if ("Hello") {
  console.log("True"); // Output: True, kyunki non-empty string truthy hai
}

// Q37: false, 0, "" — kya yeh truthy hain ya falsy?
// Ans: Ye teeno Falsy hain.
console.log("\nQ37 Output:");
console.log("false, 0, '' sab Falsy hain");

// SECTION 7: OPERATORS (Q38-42)

// Q38: Arithmetic operators ke naam likho.
// Ans: + Addition, - Subtraction, * Multiplication, / Division, % Modulus, ** Exponent

// Q39: Output kya hoga?
console.log("\nQ39 Output:");
let result1 = 5 + 3 * 2;
console.log(result1); // Output: 11, kyunki * pehle hota hai BODMAS ke hisab se

// Q40: = aur == mein difference kya hai?
// Ans: = assignment ke liye hai jese x = 5. == comparison ke liye hai, sirf value check karta hai

// Q41: === ka use kyun hota hai?
// Ans: === strict comparison hai. Value + Data Type dono check karta hai.

// Q42: Output kya hoga? 5 == "