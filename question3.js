function once(callback) {
  let run = 0;

  return function () {
    if (run==0) {
      run = 1;
      callback();
    }
  };
}
function greet() {
  console.log("Hello");
}

const greetOnce = once(greet);

greetOnce(); 
greetOnce(); 
greetOnce(); 