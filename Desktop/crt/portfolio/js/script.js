let a1 = document.createElement("h1");
let a2 = document.createElement("div");
a1.innerText = "this is an para";
document.body.appendChild(a2);
document.body.lastElementChild.appendChild(a1);

let a3 = document.createElement("p");
a3.innerText = "this is an para";
document.body.lastElementChild.appendChild(a3);

let a4 = document.createElement("p");
a4.innerText = "this is an para";
document.body.lastElementChild.appendChild(a4);

console.log(a4);
document.body.lastElementChild.removeChild(a4);