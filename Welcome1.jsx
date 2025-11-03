import React from "react";

/*function Welcome() {
  function handleClick() {
    alert('Button clicked!');
  }

  return <button onClick={handleClick}>Click Me</button>;
}

export default Welcome;*/

function Greet() {
  function sayHello(name) {
    alert('Hello ' + name);
  }

  return <button onClick={() => sayHello('Akash')}>Greet Me</button>;
}

export default Greet;