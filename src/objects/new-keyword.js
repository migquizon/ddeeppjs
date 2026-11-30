console.log("new keyword");

function ask(question) {
  console.log(this.teacher, question);
}

var newEmptyObject = new ask("What is 'new' doing here?");

// 1. Create a brand new empty object
// 2. Link that object to another object
// 3. Call function with this set to the new object
// 4. If function does not return an object assume return of this
// 
// 