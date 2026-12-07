/* ===== EDIT YOUR TEXT HERE ===== */
const CONFIG = {
  name: "Ikra",
  from: "Saad",
  letter: "Bugün tamamen senin günün. Hayatımın en sakin, en nazik ve en neşeli parçası olduğun için teşekkür ederim. Sıradan günleri bile özel yapıyorsun ve seninle olduğum için çok şanslıyım. Umarım bu yıl kalbinin istediği her şeyi getirir. Sana söz veriyorum, her anında yanında olacağım. İyi ki doğdun, aşkım!",
  wish: "Tuttuğun bütün dilekler gerçek olsun! 🌟",
  reasons: [
    "Gülüşün bütün günümü güzelleştiriyor 😊",
    "Sevdiklerine çok içten önem veriyorsun 💞",
    "Seninle daha iyi biri olmak istiyorum 🌱",
    "Seninle konuşmak en sevdiğim şey 🗨️",
    "İçin de dışın da çok güzel 🌸",
    "Yanında kendimi evimde hissediyorum 🏡"
  ],
  gift: "Hediyen: Nereye istersen oraya gideceğimiz mükemmel bir gün sözü! 💝"
};
/* ================================ */

const $ = s => document.querySelector(s);
$('#name').textContent = CONFIG.name;
$('#from').textContent = CONFIG.from;
$('#letterText').textContent = CONFIG.letter;
$('#year').textContent = new Date().getFullYear();
document.title = `İyi ki doğdun ${CONFIG.name} 🎂`;

/* Reason cards */
CONFIG.reasons.forEach(r => {
  const c = document.createElement('button');
  c.className = 'card';
  c.innerHTML = `<div><span class="f">💗</span><span class="b">${r}</span></div>`;
  c.onclick = () => c.classList.toggle('flip');
  $('#cards').appendChild(c);
});

/* Envelope */
const env = $('#envelope');
function openEnv() {
  if (env.classList.contains('open')) return;
  env.classList.add('open');
  setTimeout(() => {
    $('#intro').classList.add('gone');
    $('#site').classList.remove('hidden');
    burst(160);
    startHearts();
    playMusic();
  }, 1900);
}
env.onclick = openEnv;
env.onkeydown = e => (e.key === 'Enter' || e.key === ' ') && openEnv();

/* Floating hearts */
function startHearts() {
  const box = $('#hearts'), icons = ['💖','💕','🌸','✨','💗'];
  setInterval(() => {
    const h = document.createElement('span');
    h.textContent = icons[Math.floor(Math.random() * icons.length)];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = 14 + Math.random() * 22 + 'px';
    h.style.animationDuration = 7 + Math.random() * 6 + 's';
    box.appendChild(h);
    setTimeout(() => h.remove(), 13000);
  }, 700);
}

/* Cake candles */
let blown = 0;
document.querySelectorAll('.candle').forEach(c => c.onclick = e => {
  e.stopPropagation();
  if (c.classList.contains('out')) return;
  c.classList.add('out');
  if (++blown === 3) { $('#wishMsg').textContent = CONFIG.wish; burst(200); }
});
$('#cakeSvg').onclick = () => document.querySelectorAll('.candle:not(.out)').forEach(c => c.dispatchEvent(new Event('click')));
document.querySelectorAll('.candle').forEach(c => c.addEventListener('click', () => {}));

/* Surprise */
$('#surprise').onclick = () => { $('#giftMsg').textContent = CONFIG.gift; burst(220); };

/* Music (optional: put music/song.mp3) */
const song = $('#song'), mb = $('#music');
function playMusic() { song.play().then(() => mb.classList.add('on')).catch(() => {}); }
mb.onclick = () => song.paused ? playMusic() : (song.pause(), mb.classList.remove('on'));

/* Confetti */
const cv = $('#confetti'), cx = cv.getContext('2d');
let parts = [], running = false;
function size() { cv.width = innerWidth; cv.height = innerHeight; }
size(); addEventListener('resize', size);
function burst(n) {
  const cols = ['#ff7aa8','#b79cff','#ffd36b','#7fd6ff','#fff'];
  for (let i = 0; i < n; i++) parts.push({
    x: innerWidth / 2, y: innerHeight / 3,
    vx: (Math.random() - .5) * 16, vy: Math.random() * -14 - 2,
    s: 5 + Math.random() * 6, r: Math.random() * 6, c: cols[i % cols.length], l: 140
  });
  if (!running) { running = true; requestAnimationFrame(tick); }
}
function tick() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .3; p.r += .2; p.l--;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r);
    cx.fillStyle = p.c; cx.globalAlpha = Math.max(p.l / 140, 0);
    cx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); cx.restore();
  });
  parts = parts.filter(p => p.l > 0);
  parts.length ? requestAnimationFrame(tick) : (running = false, cx.clearRect(0, 0, cv.width, cv.height));
}