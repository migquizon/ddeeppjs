console.log("this keyword");

// function's this references the execution context
// determined entirely how the function was called

function ask(question) {
  console.log(this.teacher, question);
}

function otherClass() {
  var myContext = {
    teacher: "Suzy"
  };

  ask.call(myContext, "Why?");
}

otherClass();

// this keyword is similar to dynamic scoping
// flexible, reusable behavior based on how a function is called

