console.log('Welcome to the 2025 Hackathon!');

let sayhiButton = document.getElementById("sayhi-button");

sayhiButton.addEventListener("click", sayusername);

function sayusername() {
  let nametextbox = document.getElementById("username");
  let users_name = nametextbox.value;
  let greeting = document.getElementById("greeting");
  greeting.innerText = "Hello, " + users_name;
}