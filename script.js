// cspell:ignore omikuji
// 定数定義
const ANIMATION_DURATION = 800; // アニメーション時間（ミリ秒）
const OMIKUJI_COUNT = 7; // おみくじの画像数（0-6）

// DOM要素の取得
const omikujiButton = document.getElementById("omikuji-button");
const img = document.querySelector(".omikuji-result-img");

// 初期画像のパスを保存
const initialImageSrc = "./images/omikuji.png";

// おみくじを引く前かどうかを判別するフラグ
let omikujiMode = true;

omikujiButton.addEventListener("click", () => {
  if (omikujiMode) {
    // 「おみくじを引く」ボタンを押したら
    img.classList.add("shaking");
    setTimeout(() => {
      const randomNumber = Math.floor(Math.random() * OMIKUJI_COUNT);
      img.src = `./images/omikuji-${randomNumber}.png`;
      img.classList.remove("shaking");
      omikujiMode = false;
      omikujiButton.textContent = "もう一度引く";
    }, ANIMATION_DURATION);
  } else {
    // 「もう一度引く」ボタンを押したら
    img.src = initialImageSrc;
    omikujiMode = true;
    omikujiButton.textContent = "おみくじを引く";
  }
});

