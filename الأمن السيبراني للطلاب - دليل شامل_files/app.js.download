/**
 * Cybersecurity Educational Web App - Main Application Logic
 * Handles navigation, search, progress tracking, and content loading
 */

// ========== STATE ==========
let currentSection = 'home';
let readSections = new Set(['home']);
let fontSize = 16;
let sectionsLoaded = {};

// ========== CONTENT LOADING ==========
const SECTIONS = [
    'home', 'sec1', 'sec2', 'sec3', 'sec4', 'sec5', 'sec6', 'sec7',
    'sec8', 'sec9', 'sec10', 'sec11', 'sec12', 'sec13', 'sec14',
    'levels', 'glossary'
];

async function loadSection(id) {
    if (sectionsLoaded[id]) return;
    const container = document.getElementById(id);
    if (!container) return;
    if (container.innerHTML.trim().length > 0) {
        sectionsLoaded[id] = true;
        return;
    }
    try {
        const response = await fetch(`content/${id}.html`);
        if (response.ok) {
            const html = await response.text();
            container.innerHTML = html;
            sectionsLoaded[id] = true;
        }
    } catch (e) {
        console.warn(`Could not load section: ${id}`, e);
    }
}

async function loadAllSections() {
    const promises = SECTIONS.map(id => loadSection(id));
    await Promise.all(promises);
}

// ========== NAVIGATION ==========
async function showSection(id) {
    await loadSection(id);

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    const section = document.getElementById(id);
    if (section) {
        section.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const navItem = document.querySelector(`.nav-item[data-section="${id}"]`);
    if (navItem) navItem.classList.add('active');

    currentSection = id;
    readSections.add(id);
    updateProgress();
    markRead(id);

    document.getElementById('searchResults').classList.remove('active');
    document.getElementById('searchInput').value = '';

    if (window.innerWidth <= 1024) {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('overlay').classList.remove('active');
    }
}

// ========== PROGRESS ==========
function markRead(id) {
    const navItem = document.querySelector(`.nav-item[data-section="${id}"]`);
    if (navItem) navItem.classList.add('read');
}

function updateProgress() {
    const total = document.querySelectorAll('.nav-item').length;
    const read = readSections.size;
    const pct = Math.round((read / total) * 100);
    document.getElementById('progressFill').style.width = pct + '%';
    document.getElementById('progressText').textContent = pct + '%';
}

// ========== SIDEBAR ==========
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('overlay').classList.toggle('active');
}

// ========== FONT SIZE ==========
function changeFontSize(delta) {
    fontSize = Math.max(13, Math.min(22, fontSize + delta));
    document.getElementById('mainContent').style.fontSize = fontSize + 'px';
}

// ========== SCROLL ==========
window.addEventListener('scroll', () => {
    const btn = document.getElementById('backToTop');
    if (btn) btn.style.display = window.scrollY > 400 ? 'block' : 'none';
});

// ========== SEARCH ==========
async function handleSearch(query) {
    const resultsDiv = document.getElementById('searchResults');
    const resultsList = document.getElementById('searchResultsList');
    const countEl = document.getElementById('searchCount');

    if (!query || query.length < 2) {
        resultsDiv.classList.remove('active');
        return;
    }

    await loadAllSections();

    resultsDiv.classList.add('active');
    resultsList.innerHTML = '';
    let count = 0;

    document.querySelectorAll('.section').forEach(section => {
        const text = section.textContent;
        const id = section.id;
        const navItem = document.querySelector(`.nav-item[data-section="${id}"]`);
        const sectionName = navItem ? navItem.querySelector('span').textContent : id;

        if (text.toLowerCase().includes(query.toLowerCase())) {
            const idx = text.toLowerCase().indexOf(query.toLowerCase());
            const start = Math.max(0, idx - 60);
            const end = Math.min(text.length, idx + query.length + 60);
            let snippet = text.substring(start, end);
            const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
            snippet = snippet.replace(regex, '<mark>$1</mark>');

            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.innerHTML = `<div class="section-name">${sectionName}</div><div class="match-text">...${snippet}...</div>`;
            item.onclick = () => showSection(id);
            resultsList.appendChild(item);
            count++;
        }
    });

    countEl.textContent = `\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 ${count} \u0646\u062A\u064A\u062C\u0629`;
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', async () => {
    await loadSection('home');
    updateProgress();
});
