// SECTION 1: Arrow Functions

const add = (a, b) => a + b;

const square = (x) => x * x;

const greet = () => "Hello World";

const multiply = (a, b) => {
  return a * b;
};

console.log("Arrow Functions:");
console.log(add(2, 3));
console.log(square(4));
console.log(greet());
console.log(multiply(3, 5));

// Context Example
const user = {
  name: "Zainab",
  normalFunc: function () {
    console.log("Normal:", this.name);
  },
  arrowFunc: () => {
    console.log("Arrow:", this.name); // undefined
  },
};

user.normalFunc();
user.arrowFunc();

// SECTION 2: Map & Set

// User Cache
const userCache = new Map();
userCache.set("1", { name: "Aisha" });
userCache.set("2", { name: "Tunde" });

console.log("\nUser Cache:");
console.log(userCache.get("1"));

// Word Frequency
const text = "hello world hello";
const words = text.split(" ");
const frequency = new Map();

words.forEach((word) => {
  frequency.set(word, (frequency.get(word) || 0) + 1);
});

console.log("\nWord Frequency:");
console.log(frequency);

// Phone Book
const phoneBook = new Map();
phoneBook.set("Zainab", "08012345678");
phoneBook.set("David", "08123456789");

console.log("\nPhone Book:");
console.log(phoneBook.get("Zainab"));

// Remove Duplicates
const numbers = [1, 2, 2, 3, 4, 4];
const uniqueNumbers = [...new Set(numbers)];

console.log("\nUnique Numbers:");
console.log(uniqueNumbers);

// Unique Characters
const word = "programming";
const uniqueChars = [...new Set(word)];

console.log("\nUnique Characters:");
console.log(uniqueChars);

// Set Operations
const setA = new Set([1, 2, 3]);
const setB = new Set([2, 3, 4]);

const union = new Set([...setA, ...setB]);
const intersection = new Set([...setA].filter((x) => setB.has(x)));
const difference = new Set([...setA].filter((x) => !setB.has(x)));

console.log("\nSet Operations:");
console.log("Union:", union);
console.log("Intersection:", intersection);
console.log("Difference:", difference);

// SECTION 3: Modern Syntax

const userData = {
  profile: {
    name: "Zainab",
  },
};

const name = userData.profile;
