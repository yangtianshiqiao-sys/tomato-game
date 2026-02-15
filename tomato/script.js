// =====================
// 要素取得
// =====================
const ruleScreen = document.getElementById("ruleScreen");
const gameScreen = document.getElementById("gameScreen");

const startBtn = document.getElementById("startBtn");
const drawBtn = document.getElementById("drawBtn");
const resetBtn = document.getElementById("resetBtn");

const cardArea = document.getElementById("cardArea");
const turnDisplay = document.getElementById("turnDisplay");

const bgm = document.getElementById("bgm");
const bgmToggle = document.getElementById("bgmToggle");
const volumeSlider = document.getElementById("volumeSlider");

const playerCountInput = document.getElementById("playerCount");

// =====================
// カード定義（画像は差し替え可）
// =====================
const cards = [
  { text: "トマト", img: "cards/tomato.png" },
  { text: "マ（魔）", img: "cards/ma.png" },
  { text: "マト", img: "cards/mato.png" },
  { text: "ト（戸）", img: "cards/to.png" }
];

// =====================
// 状態
// =====================
let fieldCards = [];
let playerCount = 2;
let turn = 1;
let bgmOn = false;

// =====================
// 初期音量
// =====================
bgm.volume = volumeSlider.value / 100;

// =====================
// ゲーム開始
// =====================
startBtn.addEventListener("click", () => {
  playerCount = Number(playerCountInput.value);
  if (playerCount < 1) playerCount = 1;

  fieldCards = [];
  turn = 1;

  cardArea.innerHTML = "";
  turnDisplay.textContent = "1番目の人";

  ruleScreen.classList.remove("active");
  gameScreen.classList.add("active");
});

// =====================
// カードを引く
// =====================
drawBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * cards.length);
  const randomCard = cards[randomIndex];

  fieldCards.push(randomCard);
  renderCards();

  // 順番更新（人数ループ）
  turn++;
  if (turn > playerCount) {
    turn = 1;
  }
  turnDisplay.textContent = `${turn}番目の人`;
});

// =====================
// リセット
// =====================
resetBtn.addEventListener("click", () => {
  fieldCards = [];
  turn = 1;
  cardArea.innerHTML = "";
  turnDisplay.textContent = "1番目の人";
});

// =====================
// カード描画（横並び）
// =====================
function renderCards() {
  cardArea.innerHTML = "";

  fieldCards.forEach((card, index) => {
    const div = document.createElement("div");
    div.className = "card";

    // 最後に追加されたカードだけアニメーション
    if (index === fieldCards.length - 1) {
      div.classList.add("new");
    }

    const img = document.createElement("img");
    img.src = card.img;
    img.alt = card.text;

    const label = document.createElement("div");
    label.className = "card-text";
    label.textContent = card.text;

    div.appendChild(img);
    div.appendChild(label);
    cardArea.appendChild(div);
  });

  // 右端へ自動スクロール
  cardArea.scrollLeft = cardArea.scrollWidth;
}


// =====================
// BGM ON / OFF
// =====================
bgmToggle.addEventListener("click", () => {
  bgmOn = !bgmOn;

  if (bgmOn) {
    bgm.play();
    bgmToggle.textContent = "BGM OFF";
  } else {
    bgm.pause();
    bgmToggle.textContent = "BGM ON";
  }
});

// =====================
// 音量調整
// =====================
volumeSlider.addEventListener("input", () => {
  bgm.volume = volumeSlider.value / 100;
});
