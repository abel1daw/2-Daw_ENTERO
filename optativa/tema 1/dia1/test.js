/*function sayhello() {
    console.log("hello");
}

console.log("Starting....");

sayhello();*/
const Erdiv=document.getElementById("Erdiv");

function index() {
    let laP = document.createElement("p");
    laP.append("hola mundo");
    Erdiv.appendChild(laP);
}

index();