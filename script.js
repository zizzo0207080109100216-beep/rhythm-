activeNotes.forEach(note=>{
  if(parseInt(note.dataset.col)===col){
    const noteCenterY = parseFloat(note.style.top) + 20; // ノート中央
    if(noteCenterY >= judgeY && !hit){ // 黄色バーより下で判定
      score += 100;
      combo++;
      hit = true;
      showJudgeText("Good");
      playClickSound();
      note.remove();
      return;
    }
  }
  newActiveNotes.push(note);
});

let spawnInterval;
let lastCol = -1; // 前回の列を記録

function startGame(){
  audioCtx.resume();
  gameRunning = true;
  score=0; combo=0; misses=0;
  scoreEl.textContent="Score: 0";
  comboEl.textContent="Combo: 0";
  missesEl.textContent="Miss: 0";
  judgeText.textContent="";
  gameOverEl.style.display = "none";
  restartBtn.style.display = "none";
  activeNotes.forEach(note=>note.remove());
  activeNotes=[];
  judgeY = container.clientHeight - 80;

  // 既存のインターバルをクリアしてから開始
  if(spawnInterval) clearInterval(spawnInterval);
  if(gameLoop) clearInterval(gameLoop);

  spawnInterval = setInterval(spawnNote, 600);
  gameLoop = setInterval(moveNotes,16);
}

function spawnNote(){
  if(activeNotes.length >= 6) return;
  let col;
  do {
    col = Math.floor(Math.random()*2);
  } while(col === lastCol); // 直前と同じ列は避ける
  lastCol = col;

  const note = document.createElement("div");
  note.classList.add("note");
  note.style.left = (col===0?20:container.clientWidth/2+20) + "px";
  note.style.top = "0px";
  note.textContent = "AED";
  note.dataset.col = col;
  container.appendChild(note);
  activeNotes.push(note);
}
