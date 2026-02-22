const sechand = document.querySelector('.sec-hand');
const minhand = document.querySelector('.min-hand');
const hourhand = document.querySelector('.hour-hand');

function settime(){
    const now = new Date();
    const secs = now.getSeconds();
    const sdeg = ((secs/60)*360)+90;
    sechand.style.transform = `rotate(${sdeg}deg)`;
    const min = now.getMinutes();
    const mdeg = ((min/60)*360) + ((secs/60)*6) + 90;
    minhand.style.transform  = `rotate(${mdeg}deg)`;
    const hour = now.getHours();
    const hdeg = ((hour / 12) * 360) + ((min/60)*30) + 90;
    hourhand.style.transform = `rotate(${hdeg}deg)`;



}

const container = document.querySelector('.ticks-container');
const totalHours = 12;

for(let i = 1; i <= totalHours; i++){
    const tick = document.createElement('div');
    tick.classList.add('hour-sign');
    const angle = (30*i - 90)*(Math.PI/180);
    let x = 50 + 45*Math.cos(angle);
    let y = 50 + 45*Math.sin(angle);
    tick.style.left = `${x}%`;
    tick.style.top = `${y}%`;
    container.appendChild(tick);
}
setInterval(settime, 1000);
settime();