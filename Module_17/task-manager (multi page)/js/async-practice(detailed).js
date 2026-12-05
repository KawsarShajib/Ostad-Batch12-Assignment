// ===================================================
// Task 1: Asynchronous JavaScript Practice
// Every message is printed to the page AND the console.
// ===================================================

const output = document.getElementById("output");

function log(message) {
  console.log(message);
  output.textContent += message + "\n";
}

function clearOutput() {
  output.textContent = "";
}

// ---------------------------------------------------
// 1 & 2. EXECUTION CONTEXT + EVENT LOOP
// ---------------------------------------------------
// Execution context: JS runs code inside a "context". The Global
// Execution Context is created first; each function call creates a
// new one that is pushed on the Call Stack and popped when finished.
//
// Event loop: it watches the Call Stack. When the stack is empty it
// moves waiting work into it. Order of priority:
//   1) Synchronous code (call stack)
//   2) Microtasks (Promise .then / await)
//   3) Macrotasks (setTimeout, setInterval)
function runExecutionOrder() {
  clearOutput();
  log("--- Execution Order ---");
  log("1. Start (synchronous)");

  setTimeout(() => {
    log("4. setTimeout callback (macrotask - runs last)");
  }, 0);

  Promise.resolve().then(() => {
    log("3. Promise.then (microtask - runs before setTimeout)");
  });

  log("2. End (synchronous)");
}

// ---------------------------------------------------
// 3. setTimeout() - message after 3 seconds
// ---------------------------------------------------
function runTimeout() {
  clearOutput();
  log("Waiting 3 seconds...");
  setTimeout(() => {
    log("Hello! This message appeared after 3 seconds.");
  }, 3000);
}

// ---------------------------------------------------
// 4. setInterval() - simple countdown timer
// ---------------------------------------------------
let countdownId = null;

function runCountdown() {
  clearOutput();
  if (countdownId) clearInterval(countdownId); // avoid two timers at once

  let seconds = 5;
  log("Countdown: " + seconds);

  countdownId = setInterval(() => {
    seconds--;
    if (seconds > 0) {
      log("Countdown: " + seconds);
    } else {
      log("Time's up!");
      clearInterval(countdownId); // always stop an interval
      countdownId = null;
    }
  }, 1000);
}

// ---------------------------------------------------
// 5. CALLBACK FUNCTION
// ---------------------------------------------------
// A callback is a function passed into another function
// to be called later.
function fetchUser(name, callback) {
  log("Fetching user...");
  setTimeout(() => {
    callback(name); // call the function we were given
  }, 1500);
}

function greetUser(name) {
  log("Welcome, " + name + "!");
}

function runCallback() {
  clearOutput();
  fetchUser("Kawsar", greetUser);
}

// ---------------------------------------------------
// 6. PROMISE with resolve AND reject
// ---------------------------------------------------
function checkAge(age) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (age >= 18) {
        resolve("Age " + age + ": Access granted.");
      } else {
        reject("Age " + age + ": Access denied (must be 18+).");
      }
    }, 1000);
  });
}

function runPromise() {
  clearOutput();
  log("Checking ages with Promises (.then/.catch)...");

  checkAge(20)
    .then((result) => log("Success: " + result))
    .catch((error) => log("Error: " + error));

  checkAge(15)
    .then((result) => log("Success: " + result))
    .catch((error) => log("Error: " + error));
}

// ---------------------------------------------------
// 7. ASYNC/AWAIT - same example as above, rewritten
// ---------------------------------------------------
async function checkAgeAsync(age) {
  try {
    const result = await checkAge(age); // waits for the Promise
    log("Success: " + result);
  } catch (error) {
    log("Error: " + error);
  }
}

async function runAsync() {
  clearOutput();
  log("Checking ages with async/await...");
  await checkAgeAsync(20); // one after the other
  await checkAgeAsync(15);
  log("Done.");
}

// ---------------------------------------------------
// Connect buttons
// ---------------------------------------------------
document.getElementById("btn-order").addEventListener("click", runExecutionOrder);
document.getElementById("btn-timeout").addEventListener("click", runTimeout);
document.getElementById("btn-countdown").addEventListener("click", runCountdown);
document.getElementById("btn-callback").addEventListener("click", runCallback);
document.getElementById("btn-promise").addEventListener("click", runPromise);
document.getElementById("btn-async").addEventListener("click", runAsync);
document.getElementById("btn-clear").addEventListener("click", clearOutput);
