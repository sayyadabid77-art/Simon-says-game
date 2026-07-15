let gameSeq=[];
let userSeq=[];
let btns = ["pink","blue","orange","green"];

let start = false;
let level = 0;

let h2 = document.querySelector("h2");
let h3 = document.createElement("h3");
h2.insertAdjacentElement('beforebegin',h3);


document.addEventListener("keypress", ()=>{
    if(start==false) {
        console.log("Game Start");
        start=true
    }
    levelUp();
});

function flash(btn) {
    btn.classList.add("flash");
    setTimeout(()=>{
        btn.classList.remove("flash");
    },250)

}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;

    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`)
    gameSeq.push(randColor);
    console.log(gameSeq);

    flash(randBtn);
}

function checkAns(idx){
    if(userSeq[idx] == gameSeq[idx]) {
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp(),1000);
        }
    } else {
        h2.innerHTML=`Game Over! Your Score was ${level} <br> Press any key to Restart`;
        restart();
    } 
}

function btnPress(){
    let btn = this;
    flash(btn);

    let userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

 let allButtons = document.querySelectorAll(".btn");
    for (let btn of allButtons){
        btn.addEventListener("click",btnPress);
    }

function restart(){
    start = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}