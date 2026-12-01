console.log("Arrow Functions and Lexical this");

var workshop = {
  teacher: "Kyle", // the closing
  ask(question) { // the environment
    setTimeout(() => { // call
      console.log(this.teacher, question);
    }, 100);
  }
}

workshop.ask("Is this lexical 'this'?");

// arrow function resolve to a binding in a lexically enclosing environment