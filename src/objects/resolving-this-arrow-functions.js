console.log("Resolving This Arrow Functions");

var workshop = {
  teacher: "Kyle",
  ask: (question) => {
    // let teacher = "Suzy";
    console.log(this.teacher, question);
  }
};

workshop.ask("What happened to 'this'?");

workshop.ask.call(workshop, "Still no 'this'?");


