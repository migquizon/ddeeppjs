console.log("ES6 class Keyword");

class Workshop {
  
  constructor(teacher) {
    this.teacher = teacher;
  }

  ask(question) {
    console.log(this.teacher, question);
  }
  
}

var deepJS = new Workshop("Kyle");
var reactJS = new Workshop("Suzy");

class AnotherWorkshop extends Workshop {
  spread(teacher) {
    console.log(this.teacher, "let's go!");
  }
}

var JSRecentParts = new AnotherWorkshop("Kyle");

JSRecentParts.spread("Are you getting better?");

class SuperWorkshop extends Workshop {
  ask(msg) {
    super.ask(msg.toUpperCase());
  }
}

var superParts = new SuperWorkshop("Migs");

superParts.ask("Are you a drummer?");

// class in JavaScript
// syntactic sugar layered on top of the prototype system
// 