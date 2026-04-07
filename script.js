/* ============================================
   TalentLens AI — Application Logic
   ============================================ */

// ──────────── MOCK DATA ────────────
const SKILLS = ['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'CI/CD', 'Agile', 'Communication', 'Leadership'];

const CANDIDATES = [
  {
    id: '001', totalScore: 92, tier: 'recommended',
    scores: { technical: 95, experience: 90, education: 88, softSkills: 92 },
    skillScores: [95, 90, 88, 82, 92, 85, 70, 90, 88, 95],
    education: 'M.Sc. Computer Science — Stanford University',
    experience: [
      { role: 'Senior Full-Stack Developer', company: 'Google', period: '2021–Present' },
      { role: 'Software Engineer', company: 'Meta', period: '2018–2021' }
    ],
    skills: ['React', 'Node.js', 'Python', 'AWS', 'Docker', 'Leadership', 'Agile'],
    strengths: [
      'Exceptional technical skills across all required stack technologies',
      'Strong leadership experience managing cross-functional teams',
      'Proven track record at top-tier tech companies'
    ],
    gaps: ['Limited CI/CD pipeline experience noted', 'No explicit PostgreSQL project references'],
    justification: 'This candidate demonstrates outstanding alignment with JD requirements, scoring in the top percentile for technical proficiency and leadership. Despite minor gaps in CI/CD and specific database experience, the overall profile strongly supports a "Highly Recommended" classification.'
  },
  {
    id: '002', totalScore: 88, tier: 'recommended',
    scores: { technical: 90, experience: 85, education: 92, softSkills: 84 },
    skillScores: [92, 88, 85, 90, 78, 80, 88, 82, 80, 78],
    education: 'Ph.D. Software Engineering — MIT',
    experience: [
      { role: 'Tech Lead', company: 'Amazon', period: '2020–Present' },
      { role: 'Full-Stack Developer', company: 'Stripe', period: '2017–2020' }
    ],
    skills: ['React', 'Node.js', 'Python', 'PostgreSQL', 'CI/CD', 'Agile'],
    strengths: [
      'Advanced degree with strong research background',
      'Excellent database design and optimization skills',
      'CI/CD pipeline expertise with automated testing'
    ],
    gaps: ['AWS certifications not mentioned', 'Docker experience limited to development environments'],
    justification: 'A highly qualified candidate with exceptional academic credentials and strong industry experience. Technical depth in database and CI/CD compensates for gaps in cloud infrastructure. Recommended for immediate interview consideration.'
  },
  {
    id: '003', totalScore: 85, tier: 'recommended',
    scores: { technical: 88, experience: 82, education: 85, softSkills: 86 },
    skillScores: [88, 92, 78, 75, 88, 90, 85, 88, 92, 80],
    education: 'B.Sc. Computer Science — UC Berkeley',
    experience: [
      { role: 'Senior Developer', company: 'Netflix', period: '2019–Present' },
      { role: 'Software Engineer', company: 'Uber', period: '2016–2019' }
    ],
    skills: ['React', 'Node.js', 'AWS', 'Docker', 'CI/CD', 'Communication', 'Agile'],
    strengths: [
      'Strong Node.js and Docker expertise with microservices architecture',
      'Excellent communication and team collaboration skills',
      'Proven ability to deliver scalable solutions at high-growth companies'
    ],
    gaps: ['Python proficiency is moderate', 'PostgreSQL experience not extensively documented'],
    justification: 'This candidate brings robust DevOps and backend expertise with strong soft skills. The combination of technical depth in Node.js/Docker and excellent communication makes them an excellent cultural fit. Highly recommended.'
  },
  {
    id: '004', totalScore: 78, tier: 'kiv',
    scores: { technical: 80, experience: 75, education: 78, softSkills: 80 },
    skillScores: [82, 78, 72, 68, 75, 72, 65, 85, 82, 78],
    education: 'M.Sc. Information Systems — Georgia Tech',
    experience: [
      { role: 'Full-Stack Developer', company: 'Shopify', period: '2020–Present' },
      { role: 'Junior Developer', company: 'HubSpot', period: '2018–2020' }
    ],
    skills: ['React', 'Node.js', 'Python', 'Agile', 'Communication'],
    strengths: [
      'Good foundational skills across the full stack',
      'Strong agile methodology experience',
      'Positive team collaboration indicators'
    ],
    gaps: ['AWS and Docker experience needs strengthening', 'CI/CD automation skills underdeveloped', 'No PostgreSQL mentioned'],
    justification: 'A promising candidate with solid fundamentals but some infrastructure skill gaps. Could be a strong fit with targeted training. Recommended to keep in view for potential future consideration or a more junior role.'
  },
  {
    id: '005', totalScore: 75, tier: 'kiv',
    scores: { technical: 78, experience: 72, education: 75, softSkills: 74 },
    skillScores: [75, 80, 85, 60, 65, 55, 60, 78, 72, 70],
    education: 'B.Sc. Software Engineering — University of Michigan',
    experience: [
      { role: 'Backend Developer', company: 'Palantir', period: '2019–Present' },
      { role: 'Intern', company: 'Microsoft', period: '2018–2019' }
    ],
    skills: ['Python', 'Node.js', 'React', 'Agile', 'Communication'],
    strengths: [
      'Strong Python and backend development skills',
      'Experience with data-intensive applications',
      'Good problem-solving aptitude'
    ],
    gaps: ['Frontend React skills are moderate', 'No AWS or Docker experience documented', 'Limited CI/CD knowledge'],
    justification: 'Backend-focused developer with strong Python skills. Frontend and DevOps gaps may require additional ramp-up time. Consider for backend-heavy team compositions.'
  },
  {
    id: '006', totalScore: 72, tier: 'kiv',
    scores: { technical: 74, experience: 70, education: 72, softSkills: 72 },
    skillScores: [70, 65, 68, 78, 60, 58, 55, 75, 78, 72],
    education: 'B.Sc. Computer Engineering — Purdue University',
    experience: [
      { role: 'Software Developer', company: 'Oracle', period: '2020–Present' },
      { role: 'Associate Developer', company: 'Accenture', period: '2018–2020' }
    ],
    skills: ['PostgreSQL', 'React', 'Python', 'Agile', 'Communication'],
    strengths: [
      'Strong database management and SQL optimization',
      'Good enterprise software development experience',
      'Solid communication and presentation skills'
    ],
    gaps: ['Node.js experience is limited', 'No cloud (AWS) experience', 'Docker and CI/CD not mentioned'],
    justification: 'Database-focused developer with enterprise background. Significant gaps in modern DevOps and cloud technologies. May benefit from additional technical assessment before advancing.'
  },
  {
    id: '007', totalScore: 68, tier: 'kiv',
    scores: { technical: 70, experience: 65, education: 70, softSkills: 68 },
    skillScores: [72, 70, 60, 55, 58, 50, 48, 70, 65, 62],
    education: 'B.Sc. Mathematics & CS — University of Washington',
    experience: [
      { role: 'Developer', company: 'Zillow', period: '2021–Present' },
      { role: 'Junior Developer', company: 'T-Mobile', period: '2019–2021' }
    ],
    skills: ['React', 'Node.js', 'Python', 'Agile'],
    strengths: [
      'Good mathematical and algorithmic foundation',
      'Growing React and Node.js skills',
      'Demonstrates continuous learning trajectory'
    ],
    gaps: ['Limited cloud infrastructure knowledge', 'CI/CD pipeline experience absent', 'Soft skills need further development'],
    justification: 'A developing talent with a strong academic foundation. Current technical gaps are notable but the learning trajectory is positive. Keep in view for future openings or mentored positions.'
  },
  {
    id: '008', totalScore: 55, tier: 'rejected',
    scores: { technical: 52, experience: 58, education: 55, softSkills: 56 },
    skillScores: [50, 45, 55, 40, 35, 30, 28, 60, 55, 50],
    education: 'B.A. Information Technology — State University',
    experience: [
      { role: 'Web Developer', company: 'Local Agency', period: '2020–Present' }
    ],
    skills: ['React', 'Python', 'Agile'],
    strengths: [
      'Basic React knowledge',
      'Willingness to learn new technologies'
    ],
    gaps: ['Significant gaps across most required technical skills', 'No enterprise-level experience', 'Cloud and DevOps knowledge absent'],
    justification: 'The candidate\'s current skill set does not meet the minimum requirements for a Senior Full-Stack Developer role. Significant gaps in Node.js, databases, cloud, and DevOps would require extensive training. Not recommended at this time.'
  },
  {
    id: '009', totalScore: 48, tier: 'rejected',
    scores: { technical: 45, experience: 50, education: 48, softSkills: 52 },
    skillScores: [42, 38, 45, 35, 30, 25, 22, 55, 50, 48],
    education: 'Bootcamp Certificate — Full-Stack Development',
    experience: [
      { role: 'Junior Developer', company: 'Startup XYZ', period: '2022–Present' }
    ],
    skills: ['React', 'Python'],
    strengths: [
      'Eager learner with bootcamp foundation',
      'Basic understanding of React ecosystem'
    ],
    gaps: ['Lacks depth across all technical dimensions', 'Very limited professional experience', 'No exposure to enterprise tools and practices'],
    justification: 'While showing potential, this candidate is at an early career stage that does not align with the senior-level requirements. The skill profile is below the minimum threshold across all scoring dimensions.'
  },
  {
    id: '010', totalScore: 42, tier: 'rejected',
    scores: { technical: 40, experience: 42, education: 45, softSkills: 44 },
    skillScores: [38, 30, 42, 28, 25, 20, 18, 48, 42, 40],
    education: 'B.Sc. Electrical Engineering — Regional University',
    experience: [
      { role: 'IT Support Technician', company: 'Corp Services', period: '2021–Present' }
    ],
    skills: ['Python'],
    strengths: [
      'Engineering background provides analytical thinking',
      'Some Python scripting experience'
    ],
    gaps: ['No web development experience', 'Missing all frontend skills', 'No cloud, DevOps, or database expertise'],
    justification: 'The candidate\'s background is in IT support and electrical engineering with minimal overlap to full-stack development requirements. The skill mismatch is too significant for this senior-level position. Not recommended.'
  }
];


// ──────────── PAGE NAVIGATION ────────────
function navigateTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const page = document.getElementById(`page-${pageId}`);
  if (page) {
    page.classList.add('active');
  }

  const navItem = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (navItem) navItem.classList.add('active');

  if (pageId === 'dashboard') {
    initBarChart();
  }
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo(item.dataset.page);
  });
});


// ──────────── NOTIFICATION DROPDOWN ────────────
const notifBell = document.getElementById('notifBell');
const notifDropdown = document.getElementById('notifDropdown');

notifBell.addEventListener('click', (e) => {
  e.stopPropagation();
  notifDropdown.classList.toggle('show');
});

document.addEventListener('click', () => {
  notifDropdown.classList.remove('show');
});


// ──────────── DASHBOARD: CANDIDATE TABLE ────────────
function getTierLabel(tier) {
  const labels = {
    recommended: '🟢 Recommended',
    kiv: '🟡 Keep In View',
    rejected: '🔴 Not Recommended'
  };
  return labels[tier] || tier;
}

function getTierClass(tier) {
  const classes = { recommended: 'tier-recommended', kiv: 'tier-kiv', rejected: 'tier-rejected' };
  return classes[tier] || '';
}

function getBarClass(score) {
  if (score >= 80) return 'high';
  if (score >= 60) return 'mid';
  return 'low';
}

function renderCandidateTable(filter = 'all') {
  const tbody = document.getElementById('candidateTableBody');
  const filtered = filter === 'all'
    ? CANDIDATES
    : CANDIDATES.filter(c => c.tier === filter);

  tbody.innerHTML = filtered.map(c => `
    <tr onclick="showCandidateDetail('${c.id}')">
      <td><span class="candidate-id">Candidate ${c.id}</span></td>
      <td><span class="score-cell">${c.totalScore}</span></td>
      <td><div class="mini-bar-cell"><div class="mini-bar"><div class="mini-bar-fill ${getBarClass(c.scores.technical)}" style="width:${c.scores.technical}%"></div></div><span class="mini-bar-val">${c.scores.technical}</span></div></td>
      <td><div class="mini-bar-cell"><div class="mini-bar"><div class="mini-bar-fill ${getBarClass(c.scores.experience)}" style="width:${c.scores.experience}%"></div></div><span class="mini-bar-val">${c.scores.experience}</span></div></td>
      <td><div class="mini-bar-cell"><div class="mini-bar"><div class="mini-bar-fill ${getBarClass(c.scores.education)}" style="width:${c.scores.education}%"></div></div><span class="mini-bar-val">${c.scores.education}</span></div></td>
      <td><div class="mini-bar-cell"><div class="mini-bar"><div class="mini-bar-fill ${getBarClass(c.scores.softSkills)}" style="width:${c.scores.softSkills}%"></div></div><span class="mini-bar-val">${c.scores.softSkills}</span></div></td>
      <td><span class="tier-badge ${getTierClass(c.tier)}">${getTierLabel(c.tier)}</span></td>
      <td><button class="action-btn" onclick="event.stopPropagation(); showCandidateDetail('${c.id}')">View</button></td>
    </tr>
  `).join('');
}

document.querySelectorAll('.tier-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tier-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderCandidateTable(tab.dataset.tier);
  });
});

renderCandidateTable();


// ──────────── DASHBOARD: BAR CHART ────────────
let barChartInstance = null;

function initBarChart() {
  const ctx = document.getElementById('barChart');
  if (!ctx) return;

  if (barChartInstance) {
    barChartInstance.destroy();
  }

  const top5 = CANDIDATES.slice(0, 5);

  barChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: top5.map(c => `Cand. ${c.id}`),
      datasets: [{
        label: 'Total Score',
        data: top5.map(c => c.totalScore),
        backgroundColor: [
          'rgba(79, 70, 229, 0.85)',
          'rgba(99, 102, 241, 0.85)',
          'rgba(129, 140, 248, 0.85)',
          'rgba(165, 180, 252, 0.85)',
          'rgba(199, 210, 254, 0.85)'
        ],
        borderColor: [
          '#4f46e5', '#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe'
        ],
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1e1b4b',
          titleFont: { family: 'Inter', weight: '600' },
          bodyFont: { family: 'Inter' },
          padding: 12,
          cornerRadius: 8
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          grid: { color: '#f1f5f9' },
          ticks: { font: { family: 'Inter', size: 11 } }
        },
        x: {
          grid: { display: false },
          ticks: { font: { family: 'Inter', size: 11, weight: '600' } }
        }
      }
    }
  });
}

setTimeout(initBarChart, 100);


// ──────────── CANDIDATE DETAIL ────────────
let radarChartInstance = null;

function showCandidateDetail(candidateId) {
  const candidate = CANDIDATES.find(c => c.id === candidateId);
  if (!candidate) return;

  document.getElementById('detailTitle').textContent = `Candidate ${candidate.id} — Evaluation Report`;
  document.getElementById('detailCandidateId').textContent = `Candidate ${candidate.id}`;
  document.getElementById('detailAvatar').textContent = `C${parseInt(candidate.id)}`;
  document.getElementById('detailEducation').textContent = candidate.education;

  const tierBadge = document.getElementById('detailTierBadge');
  tierBadge.textContent = getTierLabel(candidate.tier);
  tierBadge.className = `tier-badge ${getTierClass(candidate.tier)}`;

  document.getElementById('detailExperience').innerHTML = candidate.experience
    .map(e => `<p><strong>${e.role}</strong> — ${e.company} (${e.period})</p>`).join('');

  document.getElementById('detailSkills').innerHTML = candidate.skills
    .map(s => {
      const type = ['Leadership', 'Communication', 'Agile', 'Problem Solving', 'Agile Mindset'].includes(s) ? 'tag-purple' : 'tag-blue';
      return `<span class="tag ${type}">${s}</span>`;
    }).join('');

  document.getElementById('detailStrengths').innerHTML = candidate.strengths
    .map(s => `<li>${s}</li>`).join('');

  document.getElementById('detailGaps').innerHTML = candidate.gaps
    .map(g => `<li>${g}</li>`).join('');

  document.getElementById('detailJustification').textContent = candidate.justification;

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-detail').classList.add('active');

  initRadarChart(candidate);
}

function initRadarChart(candidate) {
  const ctx = document.getElementById('radarChart');
  if (!ctx) return;

  if (radarChartInstance) {
    radarChartInstance.destroy();
  }

  const dimensions = ['Technical', 'Experience', 'Education', 'Soft Skills'];
  const candidateData = [
    candidate.scores.technical,
    candidate.scores.experience,
    candidate.scores.education,
    candidate.scores.softSkills
  ];
  const idealBaseline = [90, 85, 80, 85];

  radarChartInstance = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: dimensions,
      datasets: [
        {
          label: `Candidate ${candidate.id}`,
          data: candidateData,
          backgroundColor: 'rgba(79, 70, 229, 0.2)',
          borderColor: '#4f46e5',
          borderWidth: 2,
          pointBackgroundColor: '#4f46e5',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5
        },
        {
          label: 'Ideal Baseline (JD)',
          data: idealBaseline,
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          borderColor: '#10b981',
          borderWidth: 2,
          borderDash: [6, 4],
          pointBackgroundColor: '#10b981',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { font: { family: 'Inter', size: 11 }, padding: 16, usePointStyle: true }
        },
        tooltip: {
          backgroundColor: '#1e1b4b',
          titleFont: { family: 'Inter', weight: '600' },
          bodyFont: { family: 'Inter' },
          padding: 12,
          cornerRadius: 8
        }
      },
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          ticks: { stepSize: 20, font: { size: 10 }, backdropColor: 'transparent' },
          grid: { color: '#e2e8f0' },
          angleLines: { color: '#e2e8f0' },
          pointLabels: { font: { family: 'Inter', size: 12, weight: '600' } }
        }
      }
    }
  });
}

document.getElementById('btnBackDashboard').addEventListener('click', () => {
  navigateTo('dashboard');
});


// ──────────── JD UPLOAD & PARSING SIMULATION ────────────
const jdUploadZone = document.getElementById('jdUploadZone');
const jdFileInput = document.getElementById('jdFileInput');
const jdProgressBox = document.getElementById('jdProgressBox');
const jdReviewPanel = document.getElementById('jdReviewPanel');

function simulateJDParsing() {
  jdUploadZone.style.display = 'none';
  jdProgressBox.style.display = 'block';

  const progressFill = document.getElementById('jdProgressFill');
  const progressText = document.getElementById('jdProgressText');

  const steps = [
    { pct: 20, text: 'AI is reading and tokenizing the document...' },
    { pct: 45, text: 'Extracting structured job information...' },
    { pct: 65, text: 'Identifying core semantic features and skills...' },
    { pct: 85, text: 'Generating scoring dimensions and weights...' },
    { pct: 100, text: 'Parsing complete! Preparing review panel...' }
  ];

  let i = 0;
  const interval = setInterval(() => {
    if (i < steps.length) {
      progressFill.style.width = steps[i].pct + '%';
      progressText.textContent = steps[i].text;
      i++;
    } else {
      clearInterval(interval);
      setTimeout(() => {
        jdProgressBox.style.display = 'none';
        jdReviewPanel.style.display = 'grid';
        showToast('JD parsed successfully! Review and adjust the scoring weights.', 'success');
      }, 400);
    }
  }, 600);
}

jdUploadZone.addEventListener('click', () => jdFileInput.click());
jdFileInput.addEventListener('change', simulateJDParsing);

jdUploadZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  jdUploadZone.classList.add('dragover');
});
jdUploadZone.addEventListener('dragleave', () => jdUploadZone.classList.remove('dragover'));
jdUploadZone.addEventListener('drop', (e) => {
  e.preventDefault();
  jdUploadZone.classList.remove('dragover');
  simulateJDParsing();
});


// ──────────── WEIGHT SLIDERS ────────────
document.querySelectorAll('.weight-range').forEach(range => {
  range.addEventListener('input', () => {
    const target = document.getElementById(range.dataset.target);
    target.textContent = range.value + '%';
    updateWeightTotal();
  });
});

function updateWeightTotal() {
  const sliders = document.querySelectorAll('.weight-range');
  let total = 0;
  sliders.forEach(s => total += parseInt(s.value));
  const el = document.getElementById('weightTotal');
  el.textContent = total + '%';
  el.className = total === 100 ? 'weight-total-val' : 'weight-total-val over';
}

document.getElementById('btnSaveJD').addEventListener('click', () => {
  const total = Array.from(document.querySelectorAll('.weight-range'))
    .reduce((sum, s) => sum + parseInt(s.value), 0);

  if (total !== 100) {
    showToast('Weights must sum to 100%. Currently: ' + total + '%', 'warning');
    return;
  }

  showToast('Job configuration saved! Proceed to upload candidate resumes.', 'success');
  setTimeout(() => navigateTo('candidates'), 800);
});


// ──────────── RESUME UPLOAD ────────────
const resumeUploadZone = document.getElementById('resumeUploadZone');
const resumeFileInput = document.getElementById('resumeFileInput');

resumeUploadZone.addEventListener('click', () => resumeFileInput.click());
resumeFileInput.addEventListener('change', () => {
  showToast('Resumes uploaded! AI is processing and extracting data...', 'info');
});

resumeUploadZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  resumeUploadZone.classList.add('dragover');
});
resumeUploadZone.addEventListener('dragleave', () => resumeUploadZone.classList.remove('dragover'));
resumeUploadZone.addEventListener('drop', (e) => {
  e.preventDefault();
  resumeUploadZone.classList.remove('dragover');
  showToast('Resumes uploaded! AI is processing and extracting data...', 'info');
});


// ──────────── PII MASKING TOGGLE ────────────
const piiToggle = document.getElementById('piiToggle');
const previewDefault = document.getElementById('previewDefault');
const previewComparison = document.getElementById('previewComparison');

piiToggle.addEventListener('change', () => {
  if (piiToggle.checked) {
    previewDefault.style.display = 'none';
    previewComparison.style.display = 'grid';
    previewComparison.classList.add('show');
  } else {
    previewDefault.style.display = 'block';
    previewComparison.style.display = 'none';
    previewComparison.classList.remove('show');
  }
});


// ──────────── SKILLS HEATMAP ────────────
document.getElementById('btnHeatmap').addEventListener('click', () => {
  renderHeatmap();
  document.getElementById('heatmapModal').classList.add('show');
});

document.querySelectorAll('.modal-close').forEach(btn => {
  btn.addEventListener('click', () => {
    const modalId = btn.dataset.modal;
    document.getElementById(modalId).classList.remove('show');
  });
});

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('show');
  });
});

function getHeatmapClass(score) {
  if (score >= 90) return 'hm-high';
  if (score >= 70) return 'hm-good';
  if (score >= 50) return 'hm-mid';
  if (score >= 30) return 'hm-low';
  return 'hm-none';
}

function renderHeatmap() {
  const grid = document.getElementById('heatmapGrid');
  const cols = SKILLS.length + 1;
  grid.style.gridTemplateColumns = `120px repeat(${SKILLS.length}, 1fr)`;

  let html = '<div class="heatmap-header"></div>';
  SKILLS.forEach(s => {
    html += `<div class="heatmap-header">${s}</div>`;
  });

  CANDIDATES.forEach(c => {
    html += `<div class="heatmap-row-label">Cand. ${c.id}</div>`;
    c.skillScores.forEach(score => {
      html += `<div class="heatmap-cell ${getHeatmapClass(score)}" title="${score}">${score}</div>`;
    });
  });

  grid.innerHTML = html;
}


// ──────────── TOAST NOTIFICATIONS ────────────
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const icons = {
    success: 'fa-solid fa-circle-check',
    info: 'fa-solid fa-circle-info',
    warning: 'fa-solid fa-triangle-exclamation'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="${icons[type]}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(40px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}


// ──────────── DETAIL PAGE ACTION BUTTONS ────────────
document.querySelector('.detail-action-bar .btn-success').addEventListener('click', () => {
  showToast('Interview scheduled! Calendar invitation sent.', 'success');
});

document.querySelector('.detail-action-bar .btn-warning').addEventListener('click', () => {
  showToast('Candidate moved to Keep In View tier.', 'warning');
});

document.querySelector('.detail-action-bar .btn-danger').addEventListener('click', () => {
  showToast('Candidate rejected. Decision recorded.', 'info');
});


// ──────────── INITIAL LOAD ────────────
document.addEventListener('DOMContentLoaded', () => {
  renderCandidateTable();
  setTimeout(initBarChart, 200);
});
