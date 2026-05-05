const BASE = '';

async function setCookie() {
    const name = document.getElementById('cookieInput').value.trim();
    if (!name) return;
    const res = await fetch(`${BASE}/api/state/cookie?name=${encodeURIComponent(name)}`, { method: 'POST' });
    const data = await res.json();
    document.getElementById('cookieResult').textContent = data.message;
}

async function getCookie() {
    const res = await fetch(`${BASE}/api/state/cookie`);
    const data = await res.json();
    document.getElementById('cookieResult').textContent =
        res.ok ? `username = ${data.username}` : data.message;
}

async function deleteCookie() {
    const res = await fetch(`${BASE}/api/state/cookie`, { method: 'DELETE' });
    const data = await res.json();
    document.getElementById('cookieResult').textContent = data.message;
}


async function setSession() {
    const value = document.getElementById('sessionInput').value.trim();
    if (!value) return;
    const res = await fetch(`${BASE}/api/state/session?value=${encodeURIComponent(value)}`, { method: 'POST' });
    const data = await res.json();
    document.getElementById('sessionResult').textContent = data.message;
}

async function getSession() {
    const res = await fetch(`${BASE}/api/state/session`);
    const data = await res.json();
    document.getElementById('sessionResult').textContent =
        res.ok ? `sessionData = ${data.sessionData}` : data.message;
}

async function clearSession() {
    const res = await fetch(`${BASE}/api/state/session`, { method: 'DELETE' });
    const data = await res.json();
    document.getElementById('sessionResult').textContent = data.message;
}


function setLocal() {
    const value = document.getElementById('localInput').value.trim();
    if (!value) return;
    localStorage.setItem('localData', value);
    document.getElementById('localResult').textContent = `сохранено: ${value}`;
}

function getLocal() {
    const value = localStorage.getItem('localData');
    document.getElementById('localResult').textContent =
        value ? `localData = ${value}` : 'Данные не найдены';
}

function clearLocal() {
    localStorage.removeItem('localData');
    document.getElementById('localResult').textContent = 'данные удалены';
}


function setSessionStor() {
    const value = document.getElementById('sessionStorInput').value.trim();
    if (!value) return;
    sessionStorage.setItem('sessionStorData', value);
    document.getElementById('sessionStorResult').textContent = `сохранено: ${value}`;
}

function getSessionStor() {
    const value = sessionStorage.getItem('sessionStorData');
    document.getElementById('sessionStorResult').textContent =
        value ? `sessionStorData = ${value}` : 'Данные не найдены';
}

function clearSessionStor() {
    sessionStorage.removeItem('sessionStorData');
    document.getElementById('sessionStorResult').textContent = 'данные удалены';
}


window.addEventListener('load', () => {
    const local = localStorage.getItem('localData');
    if (local)
        document.getElementById('localResult').textContent = `(автозагрузка) localData = ${local}`;

    const session = sessionStorage.getItem('sessionStorData');
    if (session)
        document.getElementById('sessionStorResult').textContent = `(автозагрузка) sessionStorData = ${session}`;
});