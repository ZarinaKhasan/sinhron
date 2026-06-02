let currentSlide = 0;
const totalSlides = 12;

function goSlide(n) {
  const slides = document.querySelectorAll('.slide');
  slides[currentSlide].classList.remove('active');
  if (typeof n === 'number') currentSlide = n;
  else currentSlide += n;
  if (currentSlide < 0) currentSlide = 0;
  if (currentSlide >= totalSlides) currentSlide = totalSlides - 1;
  slides[currentSlide].classList.add('active');
  document.getElementById('slideCounter').textContent = (currentSlide + 1) + ' / ' + totalSlides;
  const btns = document.querySelectorAll('.nav button');
  btns.forEach(b => b.classList.remove('active-btn'));
  btns.forEach((b, i) => { if (i === currentSlide + 1) b.classList.add('active-btn'); });
}

function toggleAnswer(btn) {
  const answer = btn.nextElementSibling;
  answer.classList.toggle('show');
  btn.textContent = answer.classList.contains('show') ? 'Скрыть ответ' : 'Показать ответ';
}

function showSequence() {
  const sel = document.getElementById('seqSelect').value;
  let seq = [];
  for (let i = 1; i <= 10; i++) {
    let v;
    if (sel === '1') v = 2*i - 1;
    else if (sel === '2') v = i*i;
    else if (sel === '3') v = Math.pow(2, i);
    else if (sel === '4') v = 10 - 3*i;
    seq.push(v);
  }
  document.getElementById('seqDisplay').textContent = seq.join(', ');
}

function calcArithmetic() {
  const a1 = parseFloat(document.getElementById('arA1').value) || 0;
  const d = parseFloat(document.getElementById('arD').value) || 0;
  const n = parseInt(document.getElementById('arN').value) || 1;
  const an = a1 + d * (n - 1);
  const sn = (a1 + an) * n / 2;
  const seq = [];
  for (let i = 0; i < Math.min(n, 20); i++) seq.push(a1 + d * i);
  const seqStr = seq.length <= 10 ? seq.join(', ') : seq.slice(0, 10).join(', ') + ', …';
  document.getElementById('arResult').innerHTML =
    '<strong>aₙ</strong> = ' + an + ' &nbsp;|&nbsp; <strong>Sₙ</strong> = ' + sn +
    '<br><span style="font-size:0.9em; color:#7f8c8d;">Прогрессия: ' + seqStr + '</span>';
}

function calcGeometric() {
  const b1 = parseFloat(document.getElementById('geomB1').value) || 0;
  const q = parseFloat(document.getElementById('geomQ').value) || 0;
  const n = parseInt(document.getElementById('geomN').value) || 1;
  const bn = b1 * Math.pow(q, n - 1);
  const sn = q === 1 ? b1 * n : b1 * (Math.pow(q, n) - 1) / (q - 1);
  const seq = [];
  for (let i = 0; i < Math.min(n, 20); i++) seq.push(b1 * Math.pow(q, i));
  const seqStr = seq.length <= 10 ? seq.join(', ') : seq.slice(0, 10).join(', ') + ', …';
  document.getElementById('geomResult').innerHTML =
    '<strong>bₙ</strong> = ' + bn + ' &nbsp;|&nbsp; <strong>Sₙ</strong> = ' + sn +
    '<br><span style="font-size:0.9em; color:#7f8c8d;">Прогрессия: ' + seqStr + '</span>';
}

window.addEventListener('load', () => {
  showSequence();
  calcArithmetic();
  calcGeometric();
  goSlide(0);
});
