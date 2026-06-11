function switchTab(i) {
  document.querySelectorAll('.stat-tab').forEach(function(t, idx) { t.classList.toggle('active', idx === i); });
  document.querySelectorAll('.stat-panel').forEach(function(p, idx) { p.classList.toggle('active', idx === i); });
}

var BLUE = '#2a5298';
var BLUE_LIGHT = '#3a6bc8';
var ORANGE = '#d05a00';
var GRID = 'rgba(0,0,0,0.07)';

Chart.defaults.font.family = "'Malgun Gothic','맑은 고딕',Arial,sans-serif";
Chart.defaults.font.size = 11;

/* ① IF 차트 */
new Chart(document.getElementById('ifChart'), {
  type: 'bar',
  data: {
    labels: ['사회과학','예술체육학','복합학','인문학','농수해양학','자연과학','공학','의약학'],
    datasets: [
      { label: 'IF (2년)', data: [1.34,1.02,0.97,0.70,0.54,0.49,0.47,0.38], backgroundColor: BLUE_LIGHT, borderColor: BLUE, borderWidth: 0.5, order: 1 },
      { label: 'IF(자기인용제외)', data: [1.14,0.81,0.80,0.60,0.32,0.30,0.24,0.26], type: 'line', borderColor: ORANGE, backgroundColor: 'transparent', pointRadius: 4, pointBackgroundColor: ORANGE, borderWidth: 2, order: 0 }
    ]
  },
  options: { responsive: true, plugins: { legend: { position: 'top', labels: { boxWidth: 12 } } }, scales: { y: { beginAtZero: true, grid: { color: GRID }, ticks: { stepSize: 0.2 } }, x: { grid: { display: false } } } }
});

/* ② 등재 구분 차트 */
new Chart(document.getElementById('regChart'), {
  type: 'bar',
  data: {
    labels: ['우수등재','등재','등재후보'],
    datasets: [
      { label: '인문사회', data: [39,1909,131], backgroundColor: BLUE, borderWidth: 0 },
      { label: '과학기술', data: [28,785,46], backgroundColor: BLUE_LIGHT, borderWidth: 0 }
    ]
  },
  options: { responsive: true, plugins: { legend: { position: 'top', labels: { boxWidth: 12 } } }, scales: { x: { stacked: true, grid: { display: false } }, y: { stacked: true, grid: { color: GRID } } } }
});

/* ③ 연도별 차트 */
new Chart(document.getElementById('yearlyChart'), {
  type: 'bar',
  data: {
    labels: ['2015','2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'],
    datasets: [
      { label: '논문수', data: [110202,109630,109878,111154,112835,113572,115568,113176,113459,114363,121618], backgroundColor: BLUE_LIGHT, borderColor: BLUE, borderWidth: 0.5, yAxisID: 'y', order: 1 },
      { label: '학술지수', data: [2421,2512,2562,2622,2710,2765,2842,2889,2932,2955,null], type: 'line', borderColor: ORANGE, backgroundColor: 'transparent', pointRadius: 4, pointBackgroundColor: ORANGE, borderWidth: 2, yAxisID: 'y2', order: 0 }
    ]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'top', labels: { boxWidth: 12 } } },
    scales: {
      y: { beginAtZero: false, min: 100000, grid: { color: GRID }, title: { display: true, text: '논문수' } },
      y2: { position: 'right', min: 2000, grid: { display: false }, title: { display: true, text: '학술지수' } },
      x: { grid: { display: false } }
    }
  }
});

/* ③ 분야별 논문수 차트 */
new Chart(document.getElementById('fieldChart'), {
  type: 'bar',
  data: {
    labels: ['인문학','사회과학','자연과학','공학','의약학','농수해양','예술체육','복합학'],
    datasets: [{ label: '논문수', data: [398814,602889,192402,476735,333655,114596,147867,123378], backgroundColor: BLUE_LIGHT, borderColor: BLUE, borderWidth: 0.5 }]
  },
  options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { grid: { color: GRID } }, x: { grid: { display: false } } } }
});

/* ④ 원문공개 차트 */
new Chart(document.getElementById('openChart'), {
  type: 'bar',
  data: {
    labels: ['우수등재','등재','등재후보','기타'],
    datasets: [
      { label: '인문사회', data: [5552,538731,83764,24401], backgroundColor: BLUE, borderWidth: 0 },
      { label: '과학기술', data: [3671,253015,38816,12072], backgroundColor: BLUE_LIGHT, borderWidth: 0 }
    ]
  },
  options: { responsive: true, plugins: { legend: { position: 'top', labels: { boxWidth: 12 } } }, scales: { x: { stacked: true, grid: { display: false } }, y: { stacked: true, grid: { color: GRID } } } }
});
