// Управление темой
function initTheme() {
    const btn = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light');
        if (btn) btn.innerText = '🌙 Тёмная';
    } else {
        if (btn) btn.innerText = '☀️ Светлая';
    }
    
    if (btn) {
        btn.addEventListener('click', () => {
            document.body.classList.toggle('light');
            const isLight = document.body.classList.contains('light');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
            btn.innerText = isLight ? '🌙 Тёмная' : '☀️ Светлая';
        });
    }
}

// Модальное окно для видео
function initModal() {
    const modal = document.getElementById('videoModal');
    const closeBtn = document.querySelector('.close-modal');
    if (!modal) return;
    
    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = 'none';
            const iframe = document.getElementById('modalIframe');
            if (iframe) iframe.src = '';
        };
    }
    
    window.onclick = (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            const iframe = document.getElementById('modalIframe');
            if (iframe) iframe.src = '';
        }
    };
}

function openVideo(videoId) {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('modalIframe');
    if (modal && iframe && videoId) {
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        modal.style.display = 'flex';
    }
}

// Рендер новостей в контейнер — ИСПРАВЛЕННАЯ ВЕРСИЯ
function renderNewsToContainer(newsArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error('Контейнер не найден:', containerId);
        return;
    }
    
    if (!newsArray || newsArray.length === 0) {
        container.innerHTML = '<div class="card"><div class="card-content"><p style="text-align:center;">😢 Новостей пока нет, но скоро добавятся!</p></div></div>';
        return;
    }
    
    console.log('Рендерим новостей:', newsArray.length, 'в контейнер', containerId);
    
    container.innerHTML = newsArray.map(news => `
        <div class="card">
            <div class="card-content">
                <span style="color: var(--accent); font-size: 0.8rem;">🏷️ ${news.category}</span>
                <h3 style="margin: 12px 0;">${news.title}</h3>
                <p style="color: var(--text-secondary);">${news.desc}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 16px;">
                    <button class="like-btn" data-id="${news.id}">❤️ <span class="like-count">${news.likes}</span></button>
                    <div>
                        <a href="${news.link}" target="_blank" style="color: var(--accent); text-decoration: none; margin-right: 12px;">🔗 Читать</a>
                        <button class="watch-trailer" data-video="${news.videoId}" style="background: none; border: 1px solid var(--accent-2); border-radius: 20px; padding: 4px 12px; cursor: pointer;">🎬 Трейлер</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Вешаем обработчики лайков
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const newsId = parseInt(btn.dataset.id);
            const newsItem = NEWS_DATABASE.find(n => n.id === newsId);
            if (newsItem) {
                newsItem.likes++;
                const likeSpan = btn.querySelector('.like-count');
                if (likeSpan) likeSpan.innerText = newsItem.likes;
                btn.style.transform = 'scale(1.2)';
                setTimeout(() => btn.style.transform = 'scale(1)', 150);
            }
        });
    });
    
    // Вешаем трейлеры
    document.querySelectorAll('.watch-trailer').forEach(btn => {
        btn.addEventListener('click', () => {
            const videoId = btn.dataset.video;
            if (videoId) openVideo(videoId);
        });
    });
}

// Рендер игр в контейнер
function renderGamesToContainer(gamesArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = gamesArray.map(game => `
        <div class="card">
            <div class="card-img" style="background-image: linear-gradient(0deg, var(--bg-primary) 0%, transparent 70%), url('${game.img}'); background-size: cover;"></div>
            <div class="card-content">
                <h3>${game.name}</h3>
                <p style="color: var(--accent-2);">${game.genre}</p>
                <p style="margin: 8px 0;">⭐ ${game.rating} / 10</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px;">
                    <span>💰 ${game.price || 'Бесплатно'}</span>
                    <a href="${game.link}" target="_blank" class="btn-primary" style="padding: 6px 18px; text-decoration: none;">Играть →</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Горячие клавиши
function initHotkeys() {
    document.addEventListener('keydown', (e) => {
        // Игнорируем если в поле ввода
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        
        switch(e.key.toLowerCase()) {
            case 'c':
                window.location.href = 'news.html';
                break;
            case 's':
                window.location.href = 'streams.html';
                break;
            case 'g':
                window.location.href = 'games.html';
                break;
            case 't':
                window.location.href = 'tournaments.html';
                break;
            case 'h':
                window.location.href = 'index.html';
                break;
        }
    });
    
    console.log('🔥 Горячие клавиши активированы: C, S, G, T, H');
}

// Анимированный фон с частицами
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-bg', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: '#ff3366' },
                shape: { type: 'circle' },
                opacity: { value: 0.3, random: true },
                size: { value: 3, random: true },
                line_linked: { enable: true, distance: 150, color: '#ff3366', opacity: 0.2, width: 1 },
                move: { enable: true, speed: 2, direction: 'none', random: true, straight: false, out_mode: 'out' }
            },
            interactivity: {
                detect_on: 'canvas',
                events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' } }
            }
        });
    }
}

// Вызываем при загрузке (если частицы есть на странице)
if (document.getElementById('particles-bg')) {
    document.addEventListener('DOMContentLoaded', initParticles);
}
// Глобальные функции для авторизации
window.showAuthModal = function() {
    const modal = document.getElementById('authModal');
    if (modal) modal.style.display = 'flex';
}

window.closeAuthModal = function() {
    const modal = document.getElementById('authModal');
    if (modal) modal.style.display = 'none';
}

window.logout = function() {
    logoutUser();
    window.location.reload();
}

// Обновление UI при загрузке
if (typeof updateUIForUser === 'function') {
    document.addEventListener('DOMContentLoaded', updateUIForUser);
}
// Глобальная функция обновления UI для авторизации
window.updateUIForUser = function() {
    const authButtons = document.getElementById('authButtons');
    const userInfo = document.getElementById('userInfo');
    
    if (!authButtons || !userInfo) return;
    
    if (typeof CURRENT_USER !== 'undefined' && CURRENT_USER) {
        authButtons.style.display = 'none';
        userInfo.style.display = 'flex';
        
        const userAvatar = document.getElementById('userAvatar');
        const userName = document.getElementById('userName');
        const userLevel = document.getElementById('userLevel');
        const xpBarFill = document.getElementById('xpBarFill');
        
        if (userAvatar) userAvatar.innerText = CURRENT_USER.avatar;
        if (userName) userName.innerText = CURRENT_USER.username;
        if (userLevel) userLevel.innerText = `Lvl ${CURRENT_USER.level}`;
        
        if (xpBarFill && CURRENT_USER.xpToNext) {
            const xpPercent = (CURRENT_USER.xp / CURRENT_USER.xpToNext) * 100;
            xpBarFill.style.width = `${xpPercent}%`;
        }
    } else {
        authButtons.style.display = 'flex';
        userInfo.style.display = 'none';
    }
}

// Запуск при загрузке
document.addEventListener('DOMContentLoaded', () => {
    console.log('main.js загружен');
    initTheme();
    initModal();
});