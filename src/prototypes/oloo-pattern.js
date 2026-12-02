console.log("OLOO Pattern");

// Objects Linked to Other Objects
//
//
// function Workshop(teacher) {
//   this.teacher = teacher;
// }
//
// Workshop.prototype.ask = function (question) {
//   console.log(this.teacher, question);
// }
//
// function AnotherWorkshop(teacher) {
//   Workshop.call(this, teacher);
// }
//
// AnotherWorkshop.prototype = Object.create(Workshop.prototype);
// AnotherWorkshop.prototype.speakUp = function (msg) {
//   this.ask(ms.toUpperCase());
// }
//
// var JSRecentParts = new AnotherWorkshop("Kyle");
// JSRecentParts.speakUp("Isn't this ugly?");
//

var Workshop = {
  setTeacher(teacher) {
    this.teacher = teacher;
  },
  ask(question) {
    console.log(this.teacher, question);
  }
};

var AnotherWorkshop = Object.assign(
  Object.create(workshop),
  {
    speakUp(msg) {
      this.ask(msg.toUpperCase());
    }
  }
);

var JSRecentParts = Object.create(AnotherWorkshop);
JSRecentParts.setTeacher("Kyle");
JSRecentParts.speakUp("But isn't this cleaner?");