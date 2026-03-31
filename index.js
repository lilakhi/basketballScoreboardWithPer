let scoreHome = 0
let scoreGuest = 0
const home = document.getElementById("home-score-text")
const guest = document.getElementById("guest-score-text")

function plusOneHome() {
    scoreHome += 1;
    home.innerText = scoreHome;
}

function plusTwoHome() {
    scoreHome += 2;
    home.innerText = scoreHome;
}

function plusThreeHome() {
    scoreHome += 3;
    home.innerText = scoreHome;
}

function plusOneGuest() {
    scoreGuest += 1;
    guest.innerText = scoreGuest;
}

function plusTwoGuest() {
    scoreGuest += 2;
    guest.innerText = scoreGuest;
}

function plusThreeGuest() {
    scoreGuest += 3;
    guest.innerText = scoreGuest;
}
