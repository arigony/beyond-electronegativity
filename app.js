const elementData = {
  Li: { chi: 0.98, group: 1, period: 2 }, Na: { chi: 0.93, group: 1, period: 3 }, K: { chi: 0.82, group: 1, period: 4 },
  Rb: { chi: 0.82, group: 1, period: 5 }, Cs: { chi: 0.79, group: 1, period: 6 }, Fr: { chi: 0.70, group: 1, period: 7 },
  Ca: { chi: 1.00, group: 2, period: 4 }, Sr: { chi: 0.95, group: 2, period: 5 }, Ba: { chi: 0.89, group: 2, period: 6 }, Ra: { chi: 0.90, group: 2, period: 7 },
  F: { chi: 3.98, group: 17, period: 2 }, Cl: { chi: 3.16, group: 17, period: 3 }, Br: { chi: 2.96, group: 17, period: 4 }, I: { chi: 2.66, group: 17, period: 5 },
  O: { chi: 3.44, group: 16, period: 2 }, S: { chi: 2.58, group: 16, period: 3 }, Se: { chi: 2.55, group: 16, period: 4 },
  Ag: { chi: 1.93, group: 11, period: 5 }, Au: { chi: 2.54, group: 11, period: 6 }
};

const molecules = [
  { name: 'CsI', atoms: ['Cs', 'I'], dipole: 11.73, type: 'CCSD(T) / experimental close', note: 'One of the highest-dipole examples. It supports the idea that heavy alkali halides can be highly polar, but the broader data show that Δχ is not the whole story.' },
  { name: 'FrI', atoms: ['Fr', 'I'], dipole: 11.63, type: 'CCSD(T)', note: 'A heavy alkali iodide predicted to be extremely polar. Useful for discussing periodic trends and the role of heavy atoms.' },
  { name: 'RbI', atoms: ['Rb', 'I'], dipole: 11.41, type: 'CCSD(T) / experimental close', note: 'Another heavy alkali halide with a very large dipole moment.' },
  { name: 'AuCs', atoms: ['Au', 'Cs'], dipole: 11.25, type: 'CCSD(T)', note: 'Counterintuitive case: Au and Cs do not have a huge Δχ compared with classic ionic examples, yet the dipole is very large.' },
  { name: 'RaSe', atoms: ['Ra', 'Se'], dipole: 11.20, type: 'CCSD(T)', note: 'A radium-containing example used to discuss how models may help screen molecules for advanced applications.' },
  { name: 'BaSe', atoms: ['Ba', 'Se'], dipole: 11.18, type: 'CCSD(T)', note: 'Large dipole moment in an alkaline-earth selenide; useful for connecting group trends with bond polarity.' },
  { name: 'CsSe', atoms: ['Cs', 'Se'], dipole: 11.00, type: 'CCSD(T)', note: 'A strong example for asking students why chalcogen-containing diatomics may also show large dipoles.' },
  { name: 'AuRb', atoms: ['Au', 'Rb'], dipole: 10.97, type: 'CCSD(T)', note: 'Another Au-alkali example that challenges the simplest electronegativity-only explanation.' },
  { name: 'RbBr', atoms: ['Rb', 'Br'], dipole: 10.86, type: 'experimental', note: 'A high-dipole heavy alkali halide.' },
  { name: 'BaS', atoms: ['Ba', 'S'], dipole: 10.89, type: 'CCSD(T) / experimental close', note: 'The high dipole moment makes this a useful comparison with halide examples.' },
  { name: 'RbSe', atoms: ['Rb', 'Se'], dipole: 10.83, type: 'CCSD(T)', note: 'Useful for showing that chalcogen examples can compete with familiar halides.' },
  { name: 'CsS', atoms: ['Cs', 'S'], dipole: 10.82, type: 'CCSD(T)', note: 'A chalcogen example that helps students move beyond a single-rule view of polarity.' },
  { name: 'CsBr', atoms: ['Cs', 'Br'], dipole: 10.82, type: 'experimental', note: 'Large dipole moment, consistent with the heavy alkali-halide trend.' },
  { name: 'SrSe', atoms: ['Sr', 'Se'], dipole: 10.65, type: 'CCSD(T)', note: 'A high-dipole alkaline-earth selenide.' },
  { name: 'SrS', atoms: ['Sr', 'S'], dipole: 10.62, type: 'CCSD(T)', note: 'A useful molecule for comparing sulfur and selenium analogs.' },
  { name: 'AuK', atoms: ['Au', 'K'], dipole: 10.30, type: 'CCSD(T)', note: 'Gold-alkali pairs are excellent discussion cases because their dipoles are unexpectedly large.' },
  { name: 'CaSe', atoms: ['Ca', 'Se'], dipole: 10.03, type: 'CCSD(T)', note: 'This example helps connect alkaline-earth metals with chalcogen chemistry.' },
  { name: 'AuFr', atoms: ['Au', 'Fr'], dipole: 9.93, type: 'CCSD(T)', note: 'An extrapolative heavy-element example, useful for discussing prediction and uncertainty.' },
  { name: 'RbS', atoms: ['Rb', 'S'], dipole: 9.82, type: 'CCSD(T)', note: 'Still very large, despite not being a classic halide example.' },
  { name: 'CsCl', atoms: ['Cs', 'Cl'], dipole: 10.89, type: 'GPR prediction', note: 'A model-predicted high-dipole example. Good for discussing the difference between measured, ab initio, and ML-predicted values.' },
  { name: 'CsF', atoms: ['Cs', 'F'], dipole: 7.88, type: 'reported example', note: 'Textbook intuition might expect CsF to dominate because of its large Δχ. Its dipole is high, but not the largest in this teaching set.' },
  { name: 'SrF', atoms: ['Sr', 'F'], dipole: 3.47, type: 'reported example', note: 'A useful comparison: a large electronegativity difference does not automatically guarantee the largest dipole moment.' },
  { name: 'AgRb', atoms: ['Ag', 'Rb'], dipole: 9.03, type: 'reported example', note: 'Strong counterexample: relatively modest Δχ, but a large dipole moment.' },
  { name: 'AgCs', atoms: ['Ag', 'Cs'], dipole: 9.75, type: 'reported example', note: 'Ag-alkali molecules can be surprisingly polar and help students question simple rules.' },
  { name: 'AgK', atoms: ['Ag', 'K'], dipole: 8.50, type: 'reported example', note: 'A useful member of the Ag-alkali trend.' },
  { name: 'AgNa', atoms: ['Ag', 'Na'], dipole: 5.98, type: 'reported example', note: 'Intermediate in the Ag-alkali series.' },
  { name: 'AgLi', atoms: ['Ag', 'Li'], dipole: 5.21, type: 'reported example', note: 'Good for comparing how the alkali atom changes the dipole moment.' },
  { name: 'AgBr', atoms: ['Ag', 'Br'], dipole: 5.62, type: 'experimental', note: 'A classic silver halide comparison point.' },
  { name: 'AgCl', atoms: ['Ag', 'Cl'], dipole: 6.08, type: 'experimental', note: 'A silver halide with a moderate-to-large dipole moment.' },
  { name: 'AgF', atoms: ['Ag', 'F'], dipole: 6.22, type: 'experimental', note: 'Despite a larger Δχ than Ag-alkali pairs, its dipole is lower than AgCs or AgRb.' }
];

molecules.forEach((m) => {
  const [a, b] = m.atoms;
  const ea = elementData[a];
  const eb = elementData[b];
  m.deltaChi = Math.abs(ea.chi - eb.chi);
  m.expectedScore = m.deltaChi * 3.2;
  m.surprise = m.dipole - m.expectedScore;
});

const select = document.getElementById('moleculeSelect');
const dipoleFilter = document.getElementById('dipoleFilter');
const dipoleFilterValue = document.getElementById('dipoleFilterValue');
const canvas = document.getElementById('scatterCanvas');
const ctx = canvas.getContext('2d');
let selectedIndex = 0;
let score = 0;
let round = 1;
let currentQuestion = null;
let questionLocked = false;

function format(value, digits = 2) {
  return Number(value).toFixed(digits);
}

function populateSelect() {
  select.innerHTML = '';
  molecules.forEach((m, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = `${m.name} · ${format(m.dipole, 2)} D`;
    select.appendChild(option);
  });
}

function setHero(m) {
  document.getElementById('heroAtomA').textContent = m.atoms[0];
  document.getElementById('heroAtomB').textContent = m.atoms[1];
  document.getElementById('heroMolecule').textContent = m.name;
  document.getElementById('heroDipole').textContent = `${format(m.dipole, 2)} D`;
  document.getElementById('heroDelta').textContent = format(m.deltaChi, 2);
}

function updateMolecule(index) {
  selectedIndex = (index + molecules.length) % molecules.length;
  const m = molecules[selectedIndex];
  select.value = selectedIndex;
  document.getElementById('atomA').textContent = m.atoms[0];
  document.getElementById('atomB').textContent = m.atoms[1];
  document.getElementById('moleculeName').textContent = m.name;
  document.getElementById('dipoleMoment').textContent = `${format(m.dipole, 2)} D`;
  document.getElementById('deltaChi').textContent = format(m.deltaChi, 2);
  document.getElementById('dataType').textContent = m.type;
  document.getElementById('insightBox').textContent = m.note;
  setHero(m);
  drawScatter();
}

function graphBounds() {
  return { left: 74, right: canvas.width - 34, top: 34, bottom: canvas.height - 70 };
}

function drawScatter() {
  const minDipole = Number(dipoleFilter.value);
  dipoleFilterValue.textContent = `${format(minDipole, 1)} D`;
  const filtered = molecules.filter((m) => m.dipole >= minDipole);
  const b = graphBounds();
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const xMax = 3.4;
  const yMax = 12.4;
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 1;
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = '18px Inter, sans-serif';

  for (let x = 0; x <= 3; x += 0.5) {
    const px = b.left + (x / xMax) * (b.right - b.left);
    ctx.beginPath();
    ctx.moveTo(px, b.top);
    ctx.lineTo(px, b.bottom);
    ctx.stroke();
    if (x % 1 === 0) ctx.fillText(x.toFixed(0), px - 5, b.bottom + 28);
  }
  for (let y = 0; y <= 12; y += 2) {
    const py = b.bottom - (y / yMax) * (b.bottom - b.top);
    ctx.beginPath();
    ctx.moveTo(b.left, py);
    ctx.lineTo(b.right, py);
    ctx.stroke();
    ctx.fillText(String(y), 22, py + 6);
  }

  ctx.strokeStyle = 'rgba(255, 209, 102, 0.55)';
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(b.left, b.bottom);
  ctx.lineTo(b.left + (3.2 / xMax) * (b.right - b.left), b.bottom - (10.24 / yMax) * (b.bottom - b.top));
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = 'rgba(255, 209, 102, 0.95)';
  ctx.font = '15px Inter, sans-serif';
  ctx.fillText('simple Δχ intuition line', b.left + 18, b.top + 24);

  filtered.forEach((m, index) => {
    const px = b.left + (m.deltaChi / xMax) * (b.right - b.left);
    const py = b.bottom - (m.dipole / yMax) * (b.bottom - b.top);
    const isSelected = molecules[selectedIndex].name === m.name;
    const radius = isSelected ? 10 : Math.max(5, Math.min(9, m.dipole / 1.7));
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fillStyle = isSelected ? '#ffd166' : (m.surprise > 4 ? '#a6ffcb' : '#68e1fd');
    ctx.fill();
    ctx.strokeStyle = isSelected ? '#ffffff' : 'rgba(255,255,255,.22)';
    ctx.lineWidth = isSelected ? 3 : 1;
    ctx.stroke();

    if (isSelected || index % 4 === 0 || m.surprise > 5) {
      ctx.fillStyle = 'rgba(255,255,255,.86)';
      ctx.font = isSelected ? 'bold 17px Inter, sans-serif' : '14px Inter, sans-serif';
      ctx.fillText(m.name, px + 11, py - 9);
    }
  });

  ctx.fillStyle = 'rgba(255,255,255,.86)';
  ctx.font = 'bold 18px Inter, sans-serif';
  ctx.fillText('Δχ (Pauling electronegativity difference)', b.left + 260, canvas.height - 22);

  ctx.save();
  ctx.translate(26, b.top + 280);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText('Dipole moment (Debye)', 0, 0);
  ctx.restore();
}

function nearestPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const x = (event.clientX - rect.left) * scaleX;
  const y = (event.clientY - rect.top) * scaleY;
  const b = graphBounds();
  const xMax = 3.4;
  const yMax = 12.4;
  let best = null;
  let bestDistance = Infinity;

  molecules.forEach((m, index) => {
    if (m.dipole < Number(dipoleFilter.value)) return;
    const px = b.left + (m.deltaChi / xMax) * (b.right - b.left);
    const py = b.bottom - (m.dipole / yMax) * (b.bottom - b.top);
    const d = Math.hypot(px - x, py - y);
    if (d < bestDistance) {
      bestDistance = d;
      best = index;
    }
  });
  if (best !== null && bestDistance < 34) updateMolecule(best);
}

function showCounterintuitive() {
  const surprising = molecules
    .map((m, index) => ({ ...m, index }))
    .filter((m) => m.surprise > 4)
    .sort((a, b) => b.surprise - a.surprise);
  const choice = surprising[Math.floor(Math.random() * surprising.length)];
  updateMolecule(choice.index);
}

function makeQuestion() {
  const aIndex = Math.floor(Math.random() * molecules.length);
  let bIndex = Math.floor(Math.random() * molecules.length);
  while (bIndex === aIndex || Math.abs(molecules[aIndex].dipole - molecules[bIndex].dipole) < 0.6) {
    bIndex = Math.floor(Math.random() * molecules.length);
  }
  currentQuestion = [aIndex, bIndex];
  questionLocked = false;
  const a = molecules[aIndex];
  const b = molecules[bIndex];
  document.getElementById('choiceA').innerHTML = `<strong>${a.name}</strong><span>Δχ = ${format(a.deltaChi, 2)}</span>`;
  document.getElementById('choiceB').innerHTML = `<strong>${b.name}</strong><span>Δχ = ${format(b.deltaChi, 2)}</span>`;
  const feedback = document.getElementById('feedback');
  feedback.className = 'feedback';
  feedback.textContent = 'Choose the molecule you think has the larger dipole moment.';
  document.getElementById('round').textContent = Math.min(round, 8);
  document.getElementById('score').textContent = score;
}

function answerQuestion(choice) {
  if (questionLocked || !currentQuestion) return;
  questionLocked = true;
  const pickedIndex = currentQuestion[choice];
  const otherIndex = currentQuestion[choice === 0 ? 1 : 0];
  const picked = molecules[pickedIndex];
  const other = molecules[otherIndex];
  const correct = picked.dipole > other.dipole;
  const feedback = document.getElementById('feedback');
  if (correct) {
    score += 1;
    feedback.className = 'feedback correct';
    feedback.textContent = `Correct: ${picked.name} has ${format(picked.dipole, 2)} D, compared with ${other.name} at ${format(other.dipole, 2)} D.`;
  } else {
    feedback.className = 'feedback wrong';
    feedback.textContent = `Not this time: ${other.name} has ${format(other.dipole, 2)} D, compared with ${picked.name} at ${format(picked.dipole, 2)} D.`;
  }
  document.getElementById('score').textContent = score;
  updateMolecule(pickedIndex);
}

function nextQuestion() {
  if (round >= 8 && questionLocked) {
    const feedback = document.getElementById('feedback');
    feedback.className = 'feedback correct';
    feedback.textContent = `Final score: ${score}/8. Restarting challenge mode with a new set of questions.`;
    score = 0;
    round = 1;
  } else if (questionLocked) {
    round += 1;
  }
  makeQuestion();
}

populateSelect();
updateMolecule(0);
makeQuestion();

select.addEventListener('change', (e) => updateMolecule(Number(e.target.value)));
document.getElementById('previousMolecule').addEventListener('click', () => updateMolecule(selectedIndex - 1));
document.getElementById('nextMolecule').addEventListener('click', () => updateMolecule(selectedIndex + 1));
dipoleFilter.addEventListener('input', drawScatter);
canvas.addEventListener('click', nearestPoint);
document.getElementById('surpriseButton').addEventListener('click', showCounterintuitive);
document.getElementById('choiceA').addEventListener('click', () => answerQuestion(0));
document.getElementById('choiceB').addEventListener('click', () => answerQuestion(1));
document.getElementById('nextQuestion').addEventListener('click', nextQuestion);
window.addEventListener('resize', drawScatter);
