//Game Constants & variable

let inputDir={x:0,y:0}; // snake ruka rhe sirf click krne pr hi chle
const foodSound=new Audio("eat food.mp3");
const gameOver=new Audio("game over.mp3");
const moveSound=new Audio("background.mp3");
const musicSound=new Audio("turn.mp3");
let speed=5;
let score=0;
let lastPaintTime=0;
let snakeArr=[
    {x:13, y:15}
]
food={x:6, y:7}; //food array nhi h kiuki randome food generate hoga and uska record bhi nhi rkhna h

// Game function
function main(cTime){
    window.requestAnimationFrame(main)   //yha pr requestAnimstion ko call krwane pr ye bar bar chhlega jbki main logic me ek bar hi
    // console.log(cTime)   // sirf dekhne k liye frame kese generate ho rhe h
    if((cTime-lastPaintTime)/1000<1/speed){  //fpm ko controle krne k liye jo requestAnimationFrame se generate honge
        return;
    }

    lastPaintTime=cTime;
    gameEngine();

}

function isSnakeCollaps(snake){
    // if you bump into yourself
    for(let i=1; i<snakeArr.length; i++){   // jab snake khud ko kha jay
        if(snake[i].x===snake[0].x && snake[i].y===snake[0].y){
            return true;
        }
    }

    //if you bump into the wall
        if(snake[0].x>=18 || snake[0].x<=0 || snake[0].y>=18 || snake[0].y<=0){  // jab snake ka head wall se takra jay
            return true; 
        }
  
}

function gameEngine(){
//Part 1: updating the snake array & Food
if(isSnakeCollaps(snakeArr)){  //jab game over ho jay 
    gameOver.play();
    musicSound.pause();
    inputDir={x:0,y:0};
    alert("Game over. Press any key to play again!")
    snakeArr=[{x:13,y:15}];
    musicSound.play();
    score=0;
}

//if you have eaten food , increment the score and regenerate the food
if(snakeArr[0].y===food.y && snakeArr[0].x===food.x){   //food and snake ke x,y cordinates match ho jayge then means aapne food kha liya h
    snakeArr.unshift({x:snakeArr[0].x+inputDir.x, y:snakeArr[0].y +inputDir.y});
    foodSound.play();
    score += 1;
    scoreBox.innerHTML="score:"+score;
    if(score>hiscoreval){
        hiscoreval=score;
        localStorage.setItem("High Score",JSON.stringify(hiscoreval))
        hiscoreBox.innerHTML="High Score:"+ hiscoreval;
    }
    let a=2;
    let b=16;
    food={x: Math.round(a+(b-a)*Math.random()),y:Math.round(a+(b-a)*Math.random())}

}

//Moving the snake
for(let i=snakeArr.length-2; i>=0; i--){  // ye -2 isliye kiya h taki snake scond last element  se chle 
    // const element=array[i];
    snakeArr[i+1]={...snakeArr[i]};   // jo snake ka hr last element apne next element ki jgh le le
}

snakeArr[0].x += inputDir.x;
snakeArr[0].y += inputDir.y; 

//Part 2: display the snake and Food
//display the snake
board.innerHTML=""; // board k ander ki html ko khali krde  taki snake k ander or snake na bne
snakeArr.forEach((e,index)=>{
    snakeElement=document.createElement('div');
    snakeElement.style.gridRowStart=e.y;  //y hmesa row k liye use hota h 
    snakeElement.style.gridColumnStart=e.x; //x hmeasa column k liye use hota h
    if(index===0){
        snakeElement.classList.add('head') 
    }
    else{
        snakeElement.classList.add('snake')  
    }

    board.appendChild(snakeElement);
    })

    //display the food
    foodElement=document.createElement('div');
    foodElement.style.gridRowStart=food.y; 
    foodElement.style.gridColumnStart=food.x; 
    foodElement.classList.add('food')  
    board.appendChild(foodElement);

}


// Main logic start here
let hiscoreBox = document.getElementById("hiscoreBox");
let hiscore=localStorage.getItem("High Score");
if(hiscore===null){
    hiscoreval=0;
    localStorage.setItem("High Score",JSON.stringify(hiscoreval))
}
else{
    hiscoreval=JSON.parse(hiscore);
    hiscoreBox.innerHTML="High Score:"+ hiscoreval;
}




window.requestAnimationFrame(main);  // animation ko move krwane k liye yha setinterval ka use bhi ho skta tha but why:

window.addEventListener('keydown',e=>{
    inputDir={x:0,y:1} // start the game
    musicSound.play();
    switch (e.key){
        case "ArrowUp":
            console.log("ArrowUp");
            inputDir.x=0;
            inputDir.y=-1;
            break;
            
            case "ArrowDown":
                console.log("Arrowdown");
                inputDir.x=0;
                inputDir.y=1;
                break;
                
                case "ArrowLeft":
                    console.log("ArrowLeft");
                    inputDir.x=-1;
                    inputDir.y=0;
                    break;
                    
                    case "ArrowRight":
                        console.log("ArrowRight");
                        inputDir.x=1;
                        inputDir.y=0;
            break;
            default:
                break;
    }
})


let touchStartX = 0;
let touchStartY = 0;

document.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener("touchend", (e) => {

    let touchEndX = e.changedTouches[0].clientX;
    let touchEndY = e.changedTouches[0].clientY;

    let dx = touchEndX - touchStartX;
    let dy = touchEndY - touchStartY;

    musicSound.play();

    // Right Swipe
    if(Math.abs(dx) > Math.abs(dy) && dx > 30 && inputDir.x !== -1){
        inputDir = {x:1,y:0};
    }

    // Left Swipe
    else if(Math.abs(dx) > Math.abs(dy) && dx < -30 && inputDir.x !== 1){
        inputDir = {x:-1,y:0};
    }

    // Down Swipe
    else if(Math.abs(dy) > Math.abs(dx) && dy > 30 && inputDir.y !== -1){
        inputDir = {x:0,y:1};
    }

    // Up Swipe
    else if(Math.abs(dy) > Math.abs(dx) && dy < -30 && inputDir.y !== 1){
        inputDir = {x:0,y:-1};
    }

});