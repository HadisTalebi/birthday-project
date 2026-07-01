const giftBtn = document.getElementById("giftBtn");
const landing = document.getElementById("landing");
const memories = document.getElementById("memories");
const letterText = document.getElementById("letterText");
const music = document.getElementById("music");
const wishBtn = document.getElementById("wishBtn");
const finalMessage = document.getElementById("finalMessage");

let index = 0;

const letter = `
I don't know what the future has in store for us
but I hope that wherever life takes us
these memories will always bring a smile to our faces.
Thank you for being such a special part of the happiest moments in my life. 
I hope your heart always finds peace
your smile never fades
and your path is always filled with light.🤍

`;

giftBtn.addEventListener("click", () => {

music.play();

landing.style.opacity = "0";

setTimeout(() => {
landing.style.display = "none";
memories.classList.remove("hidden");
typeLetter();
}, 800);

});

function typeLetter(){
if(index < letter.length){
letterText.innerHTML += letter.charAt(index);
index++;
setTimeout(typeLetter, 40);
}
}

wishBtn.addEventListener("click", () => {
document.querySelector(".flame").style.display = "none";
finalMessage.style.opacity = "1";
});