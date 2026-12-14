const text = document.querySelector('.text');
text.innerHTML =text.textContent.replace(/\S/g,"<span>$&</span>")
let goBackTime = 2;

const letters = document.querySelectorAll(".text span");
for (let i = 0; i < letters.length; i++) {
    letters[i].addEventListener('mouseover',function () {
        letters[i].classList.add('active');
        letters[i].classList.add('active'+ i);
        setTimeout(() => {
            let letter = document.querySelector('.active'+ i);
            letter.classList.remove("active");
            letter.classList.add("show");
        }, goBackTime * 1000)
    })
}

const challenges = [
    "Share this challenge with your friends",
    "balance an egg upright on the floor",
    "do a wheelie on any bike ,scooter etc etc",
    "try to steal someone's phone without them noticing",
    "do the macarena dance in public",
    "try to guess any food while blindfolded",
    "do a cover of your favorite song after chugging soda",
    "binge watch neon genesis evangelion",
    "play rock paper sciccors, loser get slapped in the face with tortilla",
    "pour water on your friends , while they're asleep",
    "challenge your friend to an arm wrestle,losers owe the winner some ice cream",
    "in 30 seconds name three poisonous animal",
    "secretly sneak pepper into your friends food",
    "try to nail a reverse bottleflip",
    "do something you think is stupid",
    "annoy your friends",
    "secretly sticks notes behind your friends without them noticing",
];

const wheelContent = document.getElementById("wheelContent");
const spinButton = document.getElementById("spinButton");
const result = document.getElementById("result");

const spinDuration= 5500;
const spinSteps = 35;
const itemHeight = 100;
let isSpinning = false;

function createWheelItem(text) {
    const item = document.createElement("div");

    item.className = "wheel-item";
    item.textContent = text;
    return item;
}

function rollAll() {
    if(isSpinning) return;

    isSpinning = true;
    spinButton.disabled = true;
    result.textContent = "Rolling...";

const randomIndex = Math.floor(
    Math.random()*challenges.length
);

const selectedChallenge = challenges[randomIndex];


const fragment = document.createDocumentFragment();

for (let i = 0; i < spinSteps; i++) {
const randomChallenge = challenges[
    Math.floor(Math.random()*challenges.length)
];  
fragment.appendChild(
createWheelItem(randomChallenge)
);
}
fragment.appendChild(
    createWheelItem(selectedChallenge)
);

wheelContent.style.transition = "none";
wheelContent.style.transform = "translateY(0)";
wheelContent.replaceChildren(fragment);
void wheelContent.offsetHeight;

requestAnimationFrame(() => {
wheelContent.style.transition = 
`transform ${spinDuration}ms cubic-bezier(.12,.72,.16,1)`;

wheelContent.style.transform =
`translateY(-${spinSteps*itemHeight}px)`;
});

let finished = false;

function finishSpin() {
    if (finished) return;

    finished = true;
    wheelContent.style.transition ="none";
    wheelContent.style.transform = "translateY(0)";
    wheelContent.replaceChildren(
    createWheelItem(selectedChallenge)
    );
result.textContent="your challenge have been selected!";
spinButton.disabled = false;
isSpinning = false;
}

wheelContent.addEventListener(
"transtionend",
function(event) {
if (event.propertyName === "transform") {
finishSpin();}
}, {once:true} 
);

setTimeout(finishSpin,spinDuration + 150);
}

const myInp = document.getElementById("myInp");
const copyBtn = document.getElementById("copyBtn");

copyBtn.onclick = function() {
myInp.select();

document.execComman("copy");
}