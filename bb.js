//variables 
let board; 
let boardWidth = 500;
let boardHeight = 500;
let context;

//player variables
let playerWidth = 80;
let playerHeight = 80;
let playerVelocityX = 15;
let playerVelocityY = 15;

let player = {
    x: boardWidth/2 - playerWidth/2,
    y: boardHeight - playerHeight - 10,
    width: playerWidth,
    height: playerHeight,
    velocityX: playerVelocityX,
}

let playerImg = new Image();
playerImg.src = "hp.png";

//ball variables
let BallWidth = 10;
let BallHeight = 10;
let BallVelocityX = 3;
let BallVelocityY = 2;


let ball = {
    x : boardWidth/2,
    y : boardHeight/2,
    width : BallWidth,
    height : BallHeight,
    velocityX : BallVelocityX,
    velocityY : BallVelocityY,
}

//blocks
let blockArray = [];
let blockWidth = 50;
let blockHeight = 10;
let blockColumns = 8;
let blockRows = 3; //add more rowd as games goes on 
let blockMaxRows = 10;//limit how many rows can be added 
let blockCount = 0;

//starting block corners 
let blockX = 15;
let blockY = 45;

//score
let score = 0;

//game over
let gameOver = false;

//onload function
window.onload = function(){
    board = document.getElementById("board");
    board.width = boardWidth;
    board.height = boardHeight;
    context = board.getContext("2d");

    //draw player
    //context.fillStyle = "#0048ffff";
    //context.fillRect(player.x, player.y, player.width, player.height);

    requestAnimationFrame(update);
    document.addEventListener("keydown", movePlayer);

    //create blocks 
    createBlocks();
}

function update(){
    requestAnimationFrame(update);
    if (gameOver){
        return;
    }
     context.clearRect(0,0, boardWidth, boardHeight);
    //player 
    //context.fillStyle = "#0048ffff";
    context.drawImage(playerImg, player.x, player.y, player.width, player.height);


    //ball
    context.fillStyle = "gold";
    ball.x += ball.velocityX;
    ball.y += ball.velocityY;
    context.fillRect(ball.x, ball.y, ball.width, ball.height);

     //bounce ball of walls 
    if(ball.y <= 0){
        //if ball hits top wall
        ball.velocityY *= -1;
    }
    else if(ball.x <= 0 || (ball.x + ball.width) >= boardWidth){
        //if ball hits left or right wall
        ball.velocityX *= -1;
    }
    else if(ball.y + ball.height >= boardHeight){
        //game over
        context.font = "20px Arial";
        context.fillText("Game Over: Press  'Space' to Restart", 80, 400);
        context.fillStyle = "white";
        gameOver = true;
    }
    //bounce ball off player
    if(TopCollision(ball, player)|| BottomCollision(ball, player)){
        ball.velocityY *= -1; //flip Y direction up or down
    }
    else if(LeftCollision(ball, player) || RightCollision(ball, player)){
        ball.velocityX *= -1;
    }

        //blocks
        context.fillStyle = "grey";
        for(let i = 0; i < blockArray.length; i++){
            let block = blockArray[i];
            if(!block.break){
                if (TopCollision(ball, block) || BottomCollision(ball, block)){
                    block.break = true;
                    ball.velocityY *= -1;
                    blockCount -= 1
                    score += 100;
                }
                else if(LeftCollision(ball, block) || RightCollision(ball, block)){
                    block.break = true;
                    ball.velocityX *= -1;
                    blockCount -= 1;
                    score += 100;
                }
                context.fillRect(block.x, block.y, block.width, block.height);
            }
        }
        //display score
        context.font = "20px Arial";
        context.fillText(score, 10, 30);

        //next level 
if (blockCount == 0){
    score += 100*blockRows*blockColumns; //bonus for clearing all blocks
    blockRows = Math.min(blockRows + 1, blockMaxRows);
    createBlocks();
}

}

//stops player from going out of bounds
function outOfBounds(xPosition){
    return (xPosition < 0 || xPosition + player.width > boardWidth);
    
}

function movePlayer(e){
    if (gameOver){
        if(e.code == "Space"){
        resetGame();
        return;
        }
    }
    if(e.code == "ArrowLeft" ){
       // player.x -= player.velocityX;
       let nextPlayerX = player.x - player.velocityX;
       if (!outOfBounds(nextPlayerX)){
        player.x = nextPlayerX;
       }
    }
    else if(e.code == "ArrowRight"){
        let nextPlayerX = player.x + player.velocityX;
        if (!outOfBounds(nextPlayerX)){
            player.x = nextPlayerX;
        }
    }

}
function detectCollision(a,b){
    return a.x < b.x + b.width &&   
         a.x + a.width > b.x &&
         a.y < b.y + b.height &&
         a.y + a.height > b.y;
}

function TopCollision(ball,block){
    return detectCollision(ball,block) &&
    (ball.y + ball.height) >= block.y;

}

function BottomCollision(ball,block){
    return detectCollision(ball,block) &&
   (block.y + block.height) >= ball.y;
}
function LeftCollision(ball,block){
    return detectCollision(ball,block) &&
   (ball.x + ball.width) >= block.x;
}

function RightCollision(ball,block){
    return detectCollision(ball,block) &&
    (block.x + block.width) >= ball.x;
}

createBlocks = () => {
    blockArray = [];
    for(let c = 0; c < blockColumns; c++){
        for(let r = 0; r < blockRows; r++){
            let block = {
                x : blockX + c * (blockWidth + 10),//c * (blockWidth + 10) spaces the blocks
                y: blockY + r * (blockHeight + 10),//r * blockY + r * (blockHeight + 10) spaces the rows
                width : blockWidth,
                height : blockHeight,
                break: false
            }
            blockArray.push(block);
       }
    }
blockCount = blockArray.length;
}

 function resetGame(){
    gameOver = false;
     player = {
    x: boardWidth/2 - playerWidth/2,
    y: boardHeight - playerHeight - 10,
    width: playerWidth,
    height: playerHeight,
    velocityX: playerVelocityX,
}
    ball = {
    x : boardWidth/2,
    y : boardHeight/2,
    width : BallWidth,
    height : BallHeight,
    velocityX : BallVelocityX,
    velocityY : BallVelocityY,
}
blockArray = [];
score = 0;
blockRows = 3;
createBlocks();


 }