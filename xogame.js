//Row 1 Box 1
var xo = true;
var gameOver = false;


var boxx1 = document.getElementById("1");

var box1 = 1;

function R1B1() {
    if (box1 == 1 && !gameOver) {

        box1 = 2;

        if (xo) {
            boxx1.innerHTML = "X"
            xo = false
        }
        else {
            boxx1.innerHTML = "O"
            xo = true
        }
        chkres();
    }
}

//Row 1 Box 2
var boxx2 = document.getElementById("2");
//var xo=true;
var box2 = 1;

function R1B2() {
    if (box2 == 1 && !gameOver) {

        box2 = 2;

        if (xo) {
            boxx2.innerHTML = "X"
            xo = false
        }
        else {
            boxx2.innerHTML = "O"
            xo = true
        }
        chkres();
    }
}

//Row 1 Box 3
var boxx3 = document.getElementById("3");
//var xo=true;
var box3 = 1;

function R1B3() {
    if (box3 == 1 && !gameOver) {

        box3 = 2;

        if (xo) {
            boxx3.innerHTML = "X"
            xo = false
        }
        else {
            boxx3.innerHTML = "O"
            xo = true
        }
        chkres();
    }
}

//Row 2 Box 1
var boxx4 = document.getElementById("4");
//var xo=true;
var box4 = 1;

function R2B1() {
    if (box4 == 1 && !gameOver) {

        box4 = 2;

        if (xo) {
            boxx4.innerHTML = "X"
            xo = false
        }
        else {
            boxx4.innerHTML = "O"
            xo = true
        }
        chkres();
    }
}

//Row 2 Box 2
var boxx5 = document.getElementById("5");
//var xo=true;
var box5 = 1;

function R2B2() {
    if (box5 == 1 && !gameOver) {

        box5 = 2;

        if (xo) {
            boxx5.innerHTML = "X"
            xo = false
        }
        else {
            boxx5.innerHTML = "O"
            xo = true
        }
        chkres();
    }
}

//Row 2 Box 3
var boxx6 = document.getElementById("6");
//var xo=true;
var box6 = 1;

function R2B3() {
    if (box6 == 1 && !gameOver) {

        box6 = 2;

        if (xo) {
            boxx6.innerHTML = "X"
            xo = false
        }
        else {
            boxx6.innerHTML = "O"
            xo = true
        }
        chkres();
    }
}

//Row 3 Box 1
var boxx7 = document.getElementById("7");
//var xo=true;
var box7 = 1;

function R3B1() {
    if (box7 == 1 && !gameOver) {

        box7 = 2;

        if (xo) {
            boxx7.innerHTML = "X"
            xo = false
        }
        else {
            boxx7.innerHTML = "O"
            xo = true
        }
        chkres();
    }
}

//Row 3 Box 2
var boxx8 = document.getElementById("8");
//var xo=true;
var box8 = 1;

function R3B2() {
    if (box8 == 1 && !gameOver) {

        box8 = 2;

        if (xo) {
            boxx8.innerHTML = "X"
            xo = false
        }
        else {
            boxx8.innerHTML = "O"
            xo = true
        }
        chkres();
    }
}

//Row 3 Box 3
var boxx9 = document.getElementById("9");
//var xo=true;
var box9 = 1;

function R3B3() {
    if (box9 == 1 && !gameOver) {

        box9 = 2;

        if (xo) {
            boxx9.innerHTML = "X"
            xo = false
        }
        else {
            boxx9.innerHTML = "O"
            xo = true
        }
        chkres();
    }
}

//To Check Result
function chkres() {
    var result = document.getElementById("resText");

    //Possibility to X Win
    if(
        (boxx1.innerHTML ==="X" && boxx2.innerHTML ==="X" && boxx3.innerHTML =="X")||
        (boxx1.innerHTML ==="X" && boxx4.innerHTML ==="X" && boxx7.innerHTML =="X")||
        (boxx1.innerHTML ==="X" && boxx5.innerHTML ==="X" && boxx9.innerHTML =="X")||
        (boxx2.innerHTML ==="X" && boxx5.innerHTML ==="X" && boxx8.innerHTML =="X")||
        (boxx4.innerHTML ==="X" && boxx5.innerHTML ==="X" && boxx6.innerHTML =="X")||
        (boxx7.innerHTML ==="X" && boxx8.innerHTML ==="X" && boxx9.innerHTML =="X")||
        (boxx3.innerHTML ==="X" && boxx5.innerHTML ==="X" && boxx7.innerHTML =="X")||
        (boxx3.innerHTML ==="X" && boxx6.innerHTML ==="X" && boxx9.innerHTML =="X")
    )
    {
        result.value = "X Wins";
        gameOver = true;
    }

    //Possibility to O Win
    else if(
        (boxx1.innerHTML ==="O" && boxx2.innerHTML ==="O" && boxx3.innerHTML =="O")||
        (boxx1.innerHTML ==="O" && boxx4.innerHTML ==="O" && boxx7.innerHTML =="O")||
        (boxx1.innerHTML ==="O" && boxx5.innerHTML ==="O" && boxx9.innerHTML =="O")||
        (boxx2.innerHTML ==="O" && boxx5.innerHTML ==="O" && boxx8.innerHTML =="O")||
        (boxx4.innerHTML ==="O" && boxx5.innerHTML ==="O" && boxx6.innerHTML =="O")||
        (boxx7.innerHTML ==="O" && boxx8.innerHTML ==="O" && boxx9.innerHTML =="O")||
        (boxx3.innerHTML ==="O" && boxx5.innerHTML ==="O" && boxx7.innerHTML =="O")||
        (boxx3.innerHTML ==="O" && boxx6.innerHTML ==="O" && boxx9.innerHTML =="O")
    )
    {
        result.value = "O Wins";
        gameOver = true;
    }

    //Tie Condition
    else if(
        boxx1.innerHTML !== "" && boxx2.innerHTML !== "" && boxx3.innerHTML !== "" &&
        boxx4.innerHTML !== "" && boxx5.innerHTML !== "" && boxx6.innerHTML !== "" &&
        boxx7.innerHTML !== "" && boxx8.innerHTML !== "" && boxx9.innerHTML !== ""
    ){
        result.value = "Match Tie!!";
        gameOver = true;
    }
}

//Game Restart
function restart(){
    boxx1.innerHTML = "";
    boxx2.innerHTML = "";
    boxx3.innerHTML = "";
    boxx4.innerHTML = "";
    boxx5.innerHTML = "";
    boxx6.innerHTML = "";
    boxx7.innerHTML = "";
    boxx8.innerHTML = "";
    boxx9.innerHTML = "";

    document.getElementById("resText").value = "Keep Playing!";
    
    xo=true;
    gameOver = false;

    box1=1;
    box2=1;
    box3=1;
    box4=1;
    box5=1;
    box6=1;
    box7=1;
    box8=1;
    box9=1;
}