let seq = [];
let userseq = [];
let btns = ["red" , "green" , "yellow" , "purple"];

let started = false;
let level = 0;
let highScore = localStorage.getItem("highScore") || 0; // saved highest score
let h2 = document.querySelector("h2");

// create a place in HTML to display high score
let scoreBoard = document.createElement("h3");
scoreBoard.innerText = `Highest Score: ${highScore}`;
document.body.appendChild(scoreBoard);

document.addEventListener("keypress" , function(){
    if(started == false){
        console.log("game is started");
        started = true;

        levelUp();
    }
})

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp(){
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random()*4);
    let randcolor = btns[randIdx];
    let randbtn = document.querySelector(`.${randcolor}`);
    // console.log(randIdx);
    // console.log(randcolor);
    // console.log(randbtn);
    seq.push(randcolor);
    console.log(seq);
    gameFlash(randbtn);

}

function checkAns(idx){
    // console.log("check curr level :" , level);
   
    if(userseq[idx] === seq[idx]){
       if(userseq.length == seq.length){
        setTimeout(levelUp , 1000);
       }
    }else{
         if (level > highScore) {
      highScore = level;
      localStorage.setItem("highScore", highScore);
    }

        h2.innerHTML = `Game Over! Your score is <b>${level}</b> <br> Press any key to start.`;
        scoreBoard.innerText = `Highest Score: ${highScore}`;
        document.querySelector("body").style.backgroundColor = "crimson";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
    }, 200)
        reset();
    }
}

function btnPress(){
  
  let btn = this;
  userFlash(btn);

  userColor = btn.getAttribute("id");
  userseq.push(userColor);

  checkAns(userseq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click" , btnPress);
}

function reset(){
    started = false;
    seq = [];
    userseq = [];
    level = 0;
}

function highestScore(){

}