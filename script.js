// JavaScript Document
let randomNumber = null;
let user = null;
var winners = ["no user", "no user", "no user"];
let tries = 3;

function askname(){
user = prompt("what's your name?");
if (user != null){
	alert("hello "+ user);
} //else if (user == ""){
	//alert("please type your name");
	//askname();}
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

function livesleft(){
//tries -1;
}

function comparenumbers(guessedNumber){
	if(guessedNumber == randomNumber){
		alert("You win!");
		winners.push(user);
		winners.shift();
		console.log(winners);
		
		startGame();
	}
	else{
		alert("Wrong! You lose one life.");
		//function livesleft();
		document.getElementById("life").textContent=("Lives:" + (tries));
	}
}

function lose(){
	alert("you lost :(");
	startGame();
}

function startGame(){
	askname();
	generateRandomNumber();
	console.log(randomNumber);
}

document.addEventListener("DOMContentLoaded", function(){//start on html/dom loaded
	startGame();
})

