// JavaScript Document meer lijk fartument



//ik versta mijn eigen code maar half maar het werkt dus ik ben blij

let randomNumber = null;
let user = null;
var winners = [];
let tries = 3;

function askname(){
user = prompt("What's your name?");
if (user != null){
	alert("Hello "+ user);
}else {
	alert("Please type your name");
	askname();
}
}


function generateRandomNumber(){
	randomNumber = Math.floor((Math.random() * 10)+1);
}


function submitnumber(){
	let guessedNumber = document.getElementById("inputnumber").value;
	comparenumbers(guessedNumber);
}

function livesleft() {
    tries = tries - 1;
}

function comparenumbers(guessedNumber){
	if(guessedNumber == randomNumber){
		alert("You win! You guessed the right number");
		if (winners.length >= 3) {
			winners.shift();
		}
		winners.push(user);
		document.getElementById("winners").textContent=(winners).join(", ");
		console.log(winners);
		startGame();
	}
	else{
		livesleft();
		if (tries > 0) {
		alert("Wrong! You lose one life.");
		document.getElementById("life").textContent=("Lives: " + (tries));
	} else {
		alert("You lost :( Better luck next time!");
		startGame();
	}
}


function startGame(){
	askname();
	generateRandomNumber();
	console.log(randomNumber);
	tries = 3;
	document.getElementById("life").textContent=("Lives: " + (tries));
}

document.addEventListener("DOMContentLoaded", function(){//start on html/dom loaded
	startGame();
})
}
