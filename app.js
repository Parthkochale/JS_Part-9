



let smallImages = document.getElementsByClassName("oldImg");

for(let i=0;i<smallImages.length;i++){
  console.dir(smallImages[i]);
}

for(let i=0;i<smallImages.length;i++){
  console.dir(smallImages[i].src);
}

for(let i=0;i<smallImages.length;i++){
  smallImages[i].src="assets/spiderman_img.png";
  console.log(`value of image no. $[i] is changed`);
}


//Query Selector
console.dir(document.querySelector("p"));
console.dir(document.querySelector("#description"));
console.dir(document.querySelector(".oldImg"));
console.dir(document.querySelector("div a"));
console.dir(document.querySelectorAll("div a"));

//getElement
document.getElementById('#desciption');
document.getElementsByClassName('.box');
document.getElementsByTagName('p');

//Manipulating Attributes
img.getAttribute("id");

img.setAttribute("id","spiderman");

img.setAttribute("src","assets/creation_3.jpeg");

img.setAttribute("class","images");

//Manipulating Style
let heading = document.querySelector('h1');
heading.style;
heading.style.color='purple';
heading.style.backgroundColor='yellow';

let links = document.querySelectorAll(".box a");

//classlist property
let img = document.querySelector('img');
img.classList;

img.classList.add('abc');

img.classList.remove('abc');

img.classList.contains('abc');

img.classList.toggle('abc');

let h4=document.querySelector('h4');
h4.parentElement;

let box=document.querySelector('box');
box.children;
box.childElementCount;

box.children[1];
box.children[1].previousElementSibling;
box.children[1].nextElementSibling;


let img=document.querySelector('img');
img.previousElementSibling;
img.previousElementSibling.style.color="green";

//Adding elements
document.createElement('p');
let newP= document.createElement('p');
console.dir('newP');
newP.innerText="hi,I am a new p";
console.dir("newP");

let body=document.querySelector("body");
body.appendChild(newP);

let box =document.querySelector("box");

box.appendChild(newP);

let btn=document.createElement('button');

console.dir("btn");

btn.innerText="Click me!";

box.appendChild("btn");

newP.append("this is a new para");

newP.append(btn);

box.prepend(newP);

let p=document.querySelector("p");

p.insertAdjacentElement('beforebegin',btn);

p.insertAdjacentElement('afterbegin',btn);

p.insertAdjacentElement('beforeend',btn);

p.insertAdjacentElement('afterend',btn);

//Removing elements
body.removeChild(btn);

body.remove(btn);



