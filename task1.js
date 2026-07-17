// Task 1: Understanding Asynchronous Execution

console.log("Start");

setTimeout(function() {
  console.log("This message appears after 2 seconds.");
}, 2000);

console.log("End");

/*
  Explanation:
  "End" is printed before the delayed message because JavaScript is
  asynchronous. When setTimeout() is called, it is sent to libuv
  to handle the timer. JavaScript does not wait for it. Instead,
  it continues to the next line and prints "End". After 2 seconds,
  the callback function is placed in the Callback Queue. The Event
  Loop then moves it to the Call Stack and executes it, printing
  "This message appears after 2 seconds."
*/