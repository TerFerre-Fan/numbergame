// JavaScript Document meer lijk fartument



//ik versta mijn eigen code maar half maar het werkt dus ik ben blij

let randomNumber = null;
let user = null;
var winners = ["", "", ""];
let tries = 3;

function askname(){
user = prompt("what's your name?");
if (user != null){
	alert("hello "+ user);
} /*else if (user == ""){
	alert("please type your name");
	askname();}*/
else {
	alert("please type your name");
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
		alert("You win!");
		winners.push(user);
		winners.shift();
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
		alert("you lost :( better luck next time!");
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
