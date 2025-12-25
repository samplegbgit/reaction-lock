let slider = document.getElementById("slider");
let pos = 0;
let speed = 2;
let moving = true;

function move() {
  if (!moving) return;

  pos += speed;
  if (pos >= 340 || pos <= 0) speed *= -1;

  slider.style.left = pos + "px";
  requestAnimationFrame(move);
}

move();

function unlock() {
  moving = false;

  if (pos >= 140 && pos <= 200) {
    document.getElementById("result").innerText = "✅ UNLOCKED!";
  } else {
    document.getElementById("result").innerText = "❌ FAILED!";
  }
}
