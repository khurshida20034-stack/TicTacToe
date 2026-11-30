// let Name=prompt("enter your full name: ");
// let length=Name.length;
// let userName=`@${Name}${length}`;
// alert(`your username is set to ${userName}`)

// let arr=[3,6,7,2,9];
// arr.forEach((val)=>{console.log(val*val)});
let btn=document.querySelectorAll(".btn");
let reset=document.querySelector("#reset");
let newbtn=document.querySelector("#new");
let container=document.querySelector(".msg-container");
let msg=document.querySelector("#msg")

let turn0=true;

const winPattern=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

const disablebtn=()=>{
    for(let b of btn){
        b.disabled=true;
    }
}

const enablebtn=()=>{
    for(let b of btn){
        b.disabled=false;
        b.innerText="";
    }
}

const resetGame=()=>{
    turn0=true;
    enablebtn();
    container.classList.add("hide");
}
const showWinner=(winner)=>{
    msg.innerText=`Congratulations! winner is ${winner}`;
    container.classList.remove("hide");
    disablebtn();
};
const checkWinner=()=>{
    for(let pattern of winPattern){
        let posVal1=btn[pattern[0]].innerText;
        let posVal2=btn[pattern[1]].innerText;
        let posVal3=btn[pattern[2]].innerText;
        
        if(posVal1!=""&&posVal2!=""&&posVal3!=""){
            if(posVal1===posVal2&&posVal2===posVal3){
                console.log('winner');
                showWinner(posVal1);
            }
        }
    }
};

btn.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        if (turn0){
            btn.innerText="o";
            turn0=false;
        }
        else{
            btn.innerText="X";
            turn0=true;
        }
        btn.disabled=true;
        checkWinner();
    })
    
})

newbtn.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);




