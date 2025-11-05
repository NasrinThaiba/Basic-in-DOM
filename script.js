const container = document.querySelector(".container");

const para = document.createElement("p");
para.textContent = "Hey I'm red!"
para.style.color = "red";
container.appendChild(para);

const head = document.createElement("h3");
head.textContent = "I'm blue h3!";
head.style.color = "blue";
container.appendChild(head);

const content = document.createElement("div");
content.setAttribute("style", "border:black; background:pink")

const contenthead = document.createElement("h1");
contenthead.textContent = "I'm in a div"
content.appendChild(contenthead);

const contentpara = document.createElement("p");
contentpara.textContent = "ME TOO!"
content.appendChild(contentpara);

container.appendChild(content);



//addEventLister

const button = document.querySelector("#btn");
button.onclick = () => alert("Hello World!");

const button1 = document.querySelector(".btn1");
button1.addEventListener("click", () => {
    alert("Hello world! Welcome!");
})


function alertfunction(){
    alert("wow! you did it! well done!")
}
const button2 = document.querySelector(".btn2");
button2.onclick = alertfunction();
button2.addEventListener("click", alertfunction);

const button3 = document.querySelector(".btn3");
button3.addEventListener("click", ()=>{
    alert("Wow! you did it again!!")
    
})

btn4.addEventListener("click", function (e) {
  console.log(e);
});

btn4.addEventListener("click", function (e) {
  console.log(e.target);
});

btn4.addEventListener("click", function (e) {
  e.target.style.background = "red";
});


//queryselecterAll

// const buttons = document.querySelectorAll("button");
// buttons.forEach((button) => {
//     button.addEventListener("click", () =>{
//         alert(button.id)
//     })
// })

// const buttons = document.querySelectorAll("button");
// buttons.forEach((button) => {
//     button.addEventListener("keyup", () =>{
//         alert(button.textContent)
//     })
// });

// const buttons = document.querySelectorAll("button");
// buttons.forEach((button) => {
//     button.addEventListener("keydown", () =>{
//         alert(button.textContent)
//     })
// });

const buttons = document.querySelectorAll("button");
buttons.forEach((button) => {
    button.addEventListener("dblclick", () =>{
        console.log(button.id)
    })
})



const button5 = document.querySelector(".btn5");
button5.addEventListener("click", () => {
  button5.textContent = "Clicked!";
});

const el = document.getElementById("demo");
  el.remove();



function handleClick() {
  console.log("Clicked for add and remove!");
}
const button6 = document.querySelector(".btn6");
button6.addEventListener("click", handleClick);

// button6.removeEventListener("click", handleClick);


