let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScoreDisplay=document.querySelector("#user-score");
const compScoreDisplay=document.querySelector("#computer-score");
const generateCompChoice=()=>{
    const choices=["rock","paper","scissors"];
    const idx=Math.floor(Math.random()*3);
    return choices[idx];
    
}
const draw=()=>{
    console.log("game was draw");
    msg.innerText="It's a draw";
    msg.style.backgroundColor = "#081b31";
}

const  showWinner=(userWin)=>{
    if(userWin){
        userScore++;
        userScoreDisplay.innerText=userScore;
        msg.innerText = "You Win! 🎉";
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        compScoreDisplay.innerText=compScore;
        msg.innerText = "You Lose! 😢";
        msg.style.backgroundColor = "red";
    }
}

const playGame=(userChoice)=>{
    const compChoice=generateCompChoice();
    if(userChoice===compChoice){
        draw();
        return;
    }
    
        let userWin=true;
        if(userChoice==="rock"){
           userWin= compChoice==="paper"?false:true;
        }
        else if(userChoice==="paper"){
            userWin=compChoice==="scissors"?false:true;
        }
        else{
            userWin=compChoice=="rock"?false:true;
        }
    
    showWinner(userWin);
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
})