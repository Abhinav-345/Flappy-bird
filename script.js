
let board;
let boardwidth=360;
let boardheight=640;
let context;

let birdwidth=34;
let birdheight=24;
let birdX=boardwidth/8;
let birdY=boardheight/2;

let bird={
    x:birdX,
    y:birdY,
    width:birdwidth,
    height:birdheight

}

let pipearray=[];
let pipewidth=64;
let pipeheight=512;
let pipeX=boardwidth;
let pipeY=0;
let randompipeY;

let toppipeimg;
let bottompipeimg;
let bossimg;

let velocityX=-2;
let velocityY=0;
let gravity=0.2;

let gameover=false;
let gamewon=false;
let score=0;
let boss;

window.onload=function(){
    board=document.getElementById("board");
    board.height=boardheight;
    board.width=boardwidth;
    context=board.getContext("2d");

    birdimg=new Image();
    birdimg.src="./flappybird.png";
    birdimg.onload=function(){
        context.drawImage(birdimg,bird.x,bird.y,bird.width,bird.height);
    }

    toppipeimg=new Image();
    toppipeimg.src="./toppipe.png";

    bottompipeimg=new Image();
    bottompipeimg.src="./bottompipe.png";

    requestAnimationFrame(update);
    setInterval(placepipes,1000);
    document.addEventListener("keydown",movebird);
}

function update(){
    requestAnimationFrame(update);
    if(gameover){
        return;
    }

    context.clearRect(0,0,board.width,board.height);

    velocityY +=gravity;
    bird.y=Math.max(bird.y + velocityY,0);
    context.drawImage(birdimg,bird.x,bird.y,bird.width,bird.height);

    if(bird.y>board.height){
        gameover=true;
    }

    for(let i=0;i<pipearray.length;i++){
        let pipe=pipearray[i];
        pipe.x +=velocityX;
        context.drawImage(pipe.img,pipe.x,pipe.y,pipe.width,pipe.height);
        
        if(!pipe.passed && bird.x>pipe.x + pipe.width){
            score +=0.5;
            pipe.passed=true;
        }

        if(detectcollision(bird,pipe)){
            gameover=true;
        }
    }

    while(pipearray.length>0 && pipearray[0].x<-pipewidth){
        pipearray.shift();
    }

    context.fillstyle="white";
    context.font="45px sans-serif";
    context.fillText(score,5,45);

    if(gameover){
        context.fillText("GAME OVER",5,90);
    }
}

function placepipes(){
    if(gameover || gamewon){
        return;
    }

    randompipeY =pipeY-pipeheight/4- Math.random()*(pipeheight/2);
    let openingspace=board.height/4;

    let toppipe={
        img:toppipeimg,
        x:pipeX,
        y:randompipeY,
        width:pipewidth,
        height:pipeheight,
        passes:false
    }

    pipearray.push(toppipe);

    let bottompipe={
        img:bottompipeimg,
        x:pipeX,
        y:randompipeY + pipeheight + openingspace,
        width:pipewidth,
        height:pipeheight,
        passes:false
    }
    pipearray.push(bottompipe);
}

function movebird(e){
    if(e.code=="Space" || e.code=="ArrowUp"){
        velocityY=-5;

        if(gameover){
            bird.y=birdY;
            pipearray=[];
            score=0;
            gameover=false;
        }
    }
}

function detectcollision(a,b){
    return a.x<b.x+b.width &&
           a.x+a.width>b.x &&
           a.y<b.y+b.height &&
           a.y+a.height>b.y; 
}

