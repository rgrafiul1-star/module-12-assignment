// Task 2: Event Loop Demonstration

console.log("Program Started");

setTimeout(function() {
  console.log("Executing Delayed Task");
}, 2000);

console.log("Program Finished");

/*
  Explanation:
  The Event Loop works like this:
  1. "Program Started" is printed immediately (synchronous).
  2. setTimeout() is called - the callback is sent to libuv,
     which handles the 2-second timer.
  3. "Program Finished" is printed immediately (synchronous).
  4. After 2 seconds, libuv puts the callback in the Callback Queue.
  5. The Event Loop sees the Call Stack is empty, so it moves
     the callback to the Call Stack.
  6. "Executing Delayed Task" is printed.

  This shows how the Event Loop allows Node.js to handle
  asynchronous tasks without blocking the main thread.
*/