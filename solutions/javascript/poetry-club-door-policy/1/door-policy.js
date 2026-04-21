// @ts-check
//
// ☝🏽 The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion on the web
// and supported IDEs when implementing this exercise. You don't need to
// understand types, JSDoc, or TypeScript in order to complete this JavaScript
// exercise, and can completely ignore this comment block and directive.
//
// 👋🏽 Hi again!
//
// A quick reminder about exercise stubs:
//
// 💡 You're allowed to completely clear any stub before you get started. Often
// we recommend using the stub, because they are already set-up correctly to
// work with the tests, which you can find in ./door-policy.spec.js.
//
// 💡 You don't need to write JSDoc comment blocks yourself; it is not expected
// in idiomatic JavaScript, but some companies and style-guides do enforce them.
//
// Good luck with that door policy!

/**
 * Respond with the correct character, given the line of the
 * poem, if this were said at the front door.
 *
 * @param {string} line
 * @returns {string}
 */
export function frontDoorResponse(line) {
  return line[0];
  throw new Error('Implement the frontDoorResponse function');
}

/**
 * Format the password for the front-door, given the response
 * letters.
 *
 * @param {string} word the letters you responded with before
 * @returns {string} the front door password
 */
export function frontDoorPassword(word) {
  
  let a;
    if(word.charCodeAt(0)>=65 && 90>=word.charCodeAt(0)){
  a=word.charCodeAt(0);
    }else{
      a=word.charCodeAt(0)+32;
    }
  const ch = String.fromCharCode(a) + word.slice(1).toLowerCase();
  return ch;
  throw new Error('Implement the frontDoorPassword function');
}

/**
 * Respond with the correct character, given the line of the
 * poem, if this were said at the back door.
 *
 * @param {string} line
 * @returns {string}
 */
export function backDoorResponse(line) {
  // let l=line.length;
  // let c;
  
  // for(let i=0;i<line.length;i++){
   
    
  //  let a=line[i].trim();
    
  //   let n=a.length-1;
  //   c+=""+charAt(n);
  // }
  // return c;
  const lastLetter = line[line.trim().length-1];
  console.log(lastLetter);
  return lastLetter;
  throw new Error('Implement the backDoorResponse function');
}
// console.log('Debug message');
/**
 * Format the password for the back door, given the response
 * letters.
 *
 * @param {string} word the letters you responded with before
 * @returns {string} the back door password
 */
export function backDoorPassword(word) {
  return word[0].toUpperCase() + word.slice(1) +", please"
  throw new Error('Implement the backDoorPassword function');
}
