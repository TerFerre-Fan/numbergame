// JavaScript Document
function askname(){
let name=prompt("what's your name?");

if (name !=null) {
	
}}

function numbertoguess(){
	return Math.floor((Math.random() * 10)+1);
}
console.log(numbertoguess());

function submitnumber(){
	document.getElementById("inputnumber");
}

function comparenumbers(){
	if(comparenumbers() == numbertoguess()){
		alert("You win!");
	}
	else{
		alert("Wrong! You lose one life.")
	}
}