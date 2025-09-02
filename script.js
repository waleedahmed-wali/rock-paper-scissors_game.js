// function that return random string
function getRandomElement(arr) {
  if (arr.length === 0) {
    return undefined; // Handle empty array case
  }
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
}

let choise = ["rock","paper","scissor"]; //choise is make for randow array of computer
let computerChoice = getRandomElement(choise); // function is called to take a random choise od wors or string from the array
let userTurn = String(prompt("enter rock paper or scissor")).toLowerCase(); // veriable to store the input of user
//fuction that of game that make dicsion
function rps(){
    if (computerChoice=="rock"&&userTurn=="paper") return "user win";
    else if (computerChoice=="rock"&&userTurn=="scissor") return "computer win";
    else if (computerChoice=="scissor"&&userTurn=="rock") return "user win";
    else if (computerChoice=="scissor"&&userTurn=="paper") return "computer win";
    else if (computerChoice=="paper"&&userTurn=="scissor") return "user win";
    else if (computerChoice=="paper"&&userTurn=="rock") return "computer win";
    else if (computerChoice===userTurn) return "draw";
    else return "wrong input";
}
console.log("computer Choise:",computerChoice);
console.log("player Choise:",userTurn)
console.log(rps());
alert("user choice:"+userTurn+" & "+"computer choice:"+computerChoice);
alert(rps());