function showMessage(){
    alert("Welcome to my first website!");
}

function toggleMenu() {

    const menu = document.getElementById("navLinks");
    const icon = document.getElementById("menuIcon");

    menu.classList.toggle("show");

    if (menu.classList.contains("show")) {
        if (icon.innerHTML.trim() === "☰") {
            icon.innerHTML = "✕";
        }
    } else {
        icon.innerHTML = "☰";
    }
}

function toggleTheme(){

    document.body.classList.toggle("dark");

    let button = document.getElementById("themeBtn");

    if(document.body.classList.contains("dark")){
        button.innerHTML = "☀";
    }else{
        button.innerHTML = "🌙";
    }
}

window.onload = function(){

    document.getElementById("welcome").innerHTML =
    "Welcome to my Portfolio!";

}
