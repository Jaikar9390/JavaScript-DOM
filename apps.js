// DOM MANIPULATION

// const title = document.getElementById("main-heading");
// title.style.color = "yellow";
// console.log(title);

// const listItems = document.querySelectorAll("li");

// for (i = 0; i < listItems.length; i++) {
//   listItems[i].style.color = "red";
// }
// console.log(listItems);

//Creating Elements
const ul = document.querySelector("ul");
const li = document.createElement("li");

//Adding Elements
li.innerText = "Jaikar";

ul.append(li);

//Modifying the text

li.classList.add("list-items");

//Removing Elements
li.classList.remove("list-items");

//contains
console.log(li.classList.contains("list-items"));
