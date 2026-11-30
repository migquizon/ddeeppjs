console.log("Implicit and Explicit Binding");

function ask(question) {
  console.log(this.teacher, question);
}

var firstWorkshop = {
  teacher: "Kyle",
  ask: ask
};

var secondWorkshop = {
  teacher: "Suzy",
  ask: ask
};

firstWorkshop.ask("How do I share a method?"); // implicit

secondWorkshop.ask("How do I share a method?");

// ask.call - explicit
// ask.bind - new function bound to a specific context
