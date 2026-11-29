console.log("Module Syntax");

var teacher = "Kyle";

export default function ask(question) {
  console.log(teacher, question);
}

// named import
import ask from "workshop.mjs";

ask("It's a default import, right?");
// Kyle It's a default import, right?

// namespace import
import * as workshop from "workshop.mjs";
// Kyle It's a namespace import, right?

workshop.ask("It's a namespace import, right?");
// Kyle It's a namespace import, right?

// named import syntax 
// namespace import syntax
// 
// Module Pattern
// set of behaviors into a cohesive unit
// hiding internal data
// exposing a minimal necessary API
// 
// Universal Module Definition
// designed to interoperate between browsers
// module loaders
// node.js environments
// 
// related behaviors, encapsulate details
// provide a clean minimal interface for other 