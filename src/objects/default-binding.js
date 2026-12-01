console.log("Default Binding");

var teacher = "Kyle";

function ask(question) {
  console.log(this.teacher, question);
}

function askAgain(question) {
  // "use strict";
  console.log(this.teacher, question);
}

ask("What's the non-strict-mode default?");

askAgain("What's the strict-mode defaults");

// four ways of invoking a function in JavaScript
// - default binding
// - explicit binding (call/apply/bind)
// - implicit binding (with a context object)
// - constructor binding (with new keyword)
// 
// determine the value of this
// - examining the call site
// - how the function is being called
// - not by looking at the function definition itself