//ボタンの要素を取得
const startBtn=document.getElementById("startBtn");
const stopBtn=document.getElementById("stopBtn");
const resetBtn=document.getElementById("resetBtn");

//時間を入れる変数
let hour=0;
let minute=0;
let second=0;
let millisecond=0;
let timer=null;

//スタートボタン
startBtn.addEventListener("click",()=>{
startBtn.disabled =true;
stopBtn.disabled=false;
resetBtn.disabled=false;
 //setIntervalで時間更新
timer=setInterval(() => {
 
 millisecond ++;

if (millisecond >= 10) { //1000ミリ秒で1秒  ミリ秒が10で1秒にしたい
  millisecond = 0;
  second++;
}

if (second >= 60) {
  second = 0;
  minute++;
}

if (minute >= 60) {
  minute = 0;
  hour++;
}

 document.getElementById("hour").textContent=hour;
 document.getElementById("minute").textContent=minute;
 document.getElementById("second").textContent = second;  document.getElementById("millisecond").textContent = millisecond;
},100); //100ミリ秒ごとに時間更新

});

//ストップボタン
stopBtn.addEventListener("click",()=>{
//clearIntervalでストップ
clearInterval(timer);
timer=null;
startBtn.disabled=false;
stopBtn.disabled=true;
resetBtn.disabled=false;

});

//リセットボタン
resetBtn.addEventListener("click",()=>{
//時間を0に戻す
  clearInterval(timer);
timer=null;

  hour=0;
  minute=0;
  second=0;
  millisecond=0;

  startBtn.disabled=false;
  stopBtn.disabled=true;
  resetBtn.disabled=true;

  document.getElementById("hour").textContent=hour;
 document.getElementById("minute").textContent=minute;
 document.getElementById("second").textContent = second;  document.getElementById("millisecond").textContent = millisecond;
});