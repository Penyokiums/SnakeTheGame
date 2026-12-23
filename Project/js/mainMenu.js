"use strict";

// 1. Открытие и закрытие окна настроек
function ShowCustom() {
    $("#CustomMenu").toggle();
}

// 2. Сохранение, выбор и подсветка режима игры
let currentMode = localStorage.getItem("snakeMode") || "classic";
$(`#ButtonDiv button[data-mode="${currentMode}"]`).addClass("active");

function SetMode(newMode) {
    currentMode = newMode;
    localStorage.setItem("snakeMode", newMode);
    $("#ButtonDiv button").removeClass("active");
    $(`#ButtonDiv button[data-mode="${newMode}"]`).addClass("active");
}

// 3. Сохранение, применение и подсветка цветовой темы
const AllThemes = "theme-classic theme-fire theme-ocean theme-gold";
let currentTheme = localStorage.getItem("snakeTheme") || "theme-classic";


$("body").removeClass(AllThemes).addClass(currentTheme);
$(`#ThemeDiv button[data-theme="${currentTheme}"]`).addClass("active");

function SetTheme(newTheme) {
    if (currentTheme !== newTheme) {
        $("body").removeClass(AllThemes).addClass(newTheme);
        localStorage.setItem("snakeTheme", newTheme);
        currentTheme = newTheme;
        $("#ThemeDiv button").removeClass("active");
        $(`#ThemeDiv button[data-theme="${newTheme}"]`).addClass("active");
    }
}

let currentFruit = localStorage.getItem("snakeFruit") || "ябко.png";
$(`#FruitDiv button[data-fruit="${currentFruit}"]`).addClass("active");

function SetFruit(newFruit) {
    currentFruit = newFruit;
    localStorage.setItem("snakeFruit", newFruit);
    $("#FruitDiv button").removeClass("active");
    $(`#FruitDiv button[data-fruit="${newFruit}"]`).addClass("active");
}

// 4. Сохранение и установка размера поля
let currentSize = localStorage.getItem("snakeSize") || "20";

$("#fieldSize").val(currentSize);
$("#sizeValue").text(currentSize + "x" + currentSize);

function SetSize(newSize) {
    currentSize = newSize;
    localStorage.setItem("snakeSize", newSize);
    $("#sizeValue").text(newSize + "x" + newSize);
}


