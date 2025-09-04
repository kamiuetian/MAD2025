let num = 20;
num = "20";
num = [1, 2, 3];

/* 3 keywords for variable
1- let
2- const
3- num=20*/

//data types

let a = 20;
console.log(typeof a);
let b = 20.5;
console.log(typeof b);
//undefined type
let c;
console.log(typeof c);
let d = null;
console.log(typeof d);
let e = new String("Hello");
let f = new Number(100);
console.log(typeof e);
console.log(typeof f);
var mycar = "abc";
var mycar = "xyz";
console.log("My car is" + mycar);
let test = "test";
//let test;
{
  let result = "Less than 20";
}
//console.log(result);
let arr = [1, 2, "abc", ["a", 1, 4]];
/** key:value */
console.log(arr[1]);
const obj = { name: "John", age: 30 };
const obj2 = {};
obj.name = "Doe"; //no error
//obj2 = obj; //error
console.log("obj reference is " + obj);
console.log(obj["age"]);
//Functions
function add_numbers(p1, p2) {
  let result = p1 + p2;
  return result;
}
add_numbers(5, 10);

