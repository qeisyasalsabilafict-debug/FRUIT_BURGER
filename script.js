const gameArea =
document.getElementById("gameArea");

const scoreText =
document.getElementById("score");

const gameOverScreen =
document.getElementById("gameOver");

const knife =
document.getElementById("knifeCursor");

let score = 0;

let gameRunning = true;

// SOUND
const sliceSound = new Audio(
"https://assets.mixkit.co/active_storage/sfx/270/270-preview.mp3"
);

const bombSound = new Audio(
"https://assets.mixkit.co/active_storage/sfx/212/212-preview.mp3"
);

const winSound = new Audio(
"https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3"
);

// MUSIK
const bgMusic = new Audio(
"https://assets.mixkit.co/active_storage/sfx/209/209-preview.mp3"
);

bgMusic.loop = true;
bgMusic.volume = 0.3;

bgMusic.play();

// LIST BUAH
const fruits = [
  "🍉",
  "🍎",
  "🍊",
  "🍌",
  "🍓",
  "🍍"
];

// CURSOR PISAU
document.addEventListener("mousemove",(e)=>{

  knife.style.left =
  e.clientX + "px";

  knife.style.top =
  e.clientY + "px";

});

// SPAWN
function spawnFruit(){

  if(!gameRunning) return;

  const fruit =
  document.createElement("div");

  fruit.classList.add("fruit");

  // RANDOM BOMB
  const isBomb =
  Math.random() < 0.15;

  if(isBomb){

    fruit.textContent = "💣";

  }else{

    fruit.textContent =
    fruits[
      Math.floor(
        Math.random() * fruits.length
      )
    ];

  }

  // POSISI RANDOM
  const startX =
  Math.random() *
  (window.innerWidth - 100);

  fruit.style.left =
  startX + "px";

  fruit.style.top =
  window.innerHeight + "px";

  gameArea.appendChild(fruit);

  let posY =
  window.innerHeight;

  const speed =
  Math.random() * 7 + 8;

  // GERAK
  const move = setInterval(()=>{

    posY -= speed;

    fruit.style.top =
    posY + "px";

    // HILANG
    if(posY < -100){

      clearInterval(move);

      fruit.remove();
    }

  },20);

  // SLICE
  fruit.addEventListener("mouseenter",()=>{

    if(!gameRunning) return;

    fruit.classList.add("slice");

    // BOMB
    if(isBomb){

      bombSound.play();

      bgMusic.pause();

      gameRunning = false;

      document.querySelector(
        "#gameOver h2"
      ).textContent =
      "💀 GAME OVER";

      gameOverScreen.style.display =
      "flex";

    }else{

      sliceSound.currentTime = 0;

      sliceSound.play();

      score++;

      scoreText.textContent = score;

      // WINNER
      if(score >= 20){

        gameRunning = false;

        bgMusic.pause();

        winSound.play();

        document.querySelector(
          "#gameOver h2"
        ).textContent =
        "🏆 YOU WIN! SELAMAT YA KAMU MENANG DI HATI";

        gameOverScreen.style.display =
        "flex";
      }

    }

    clearInterval(move);

    setTimeout(()=>{

      fruit.remove();

    },400);

  });

}

// LOOP GAME
setInterval(()=>{

  if(gameRunning){

    spawnFruit();

  }

},700);