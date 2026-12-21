"use strict"

let CustomVisible = false;

function ShowCustom() {
    if (!CustomVisible) {
        $("#CustomMenu").css("display", "block");
        CustomVisible = true;
    }
    else {
        $("#CustomMenu").css("display", "none");
        CustomVisible = false;
    }
}

$("#FirstDesc").css("display", "block");
let NowVisible = 1;

function FirstBut() {
    ShowNew(1);
}

function SecondBut() {
    ShowNew(2);
}

function ThirdBut() {
    ShowNew(3);
}

function FourthBut() {
    ShowNew(4);
}

function ShowNew(NewVisible) {
    if (NowVisible != NewVisible) {
        switch (NowVisible) {
            case 1: {
                $("#FirstDesc").css("display", "none");
                break;
            }

            case 2: {
                $("#SecondDesc").css("display", "none");
                break;
            }

            case 3: {
                $("#ThirdDesc").css("display", "none");
                break;
            }

            case 4: {
                $("#FourthDesc").css("display", "none");
                break;
            }
        }

        switch (NewVisible) {
            case 1: {
                $("#FirstDesc").css("display", "block");
                console.log("First description is now visible");
                break;
            }

            case 2: {
                $("#SecondDesc").css("display", "block");
                console.log("Second description is now visible");
                break;
            }

            case 3: {
                $("#ThirdDesc").css("display", "block");
                console.log("Third description is now visible");
                break;
            }

            case 4: {
                $("#FourthDesc").css("display", "block");
                console.log("Fourth description is now visible");
                break;
            }
        }
        NowVisible = NewVisible;
    }
    else {
        console.log("Nothing changed");
    }
}