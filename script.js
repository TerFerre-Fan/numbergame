// JavaScript Document
let randomNumber = null;

function askname(){
let name = prompt("what's your name?");
if (name != null){
	alert("hello "+ name);
} else {
	alert("blud didn't do shi");
}


}



function generateRandomNumber(){
	randomNumber = Math.floor((Math.random() * 10)+1);
}


function submitnumber(){
	return document.getElementById("inputnumber").value;

}

function tries(){

}

function comparenumbers(){
	if(submitnumber() == randomNumber){
		alert("You win!");
	}
	else{
		alert("Wrong! You lose one life.");
		document.getElementById("life").textContent=("lives:" + (tries))
	}
}

function lose(){
	
}

function startGame(){
	askname();
	generateRandomNumber();
}

document.addEventListener("DOMContentLoaded", function(){
	startGame();
});

console.log(randomNumber());