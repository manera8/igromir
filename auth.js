// ==================== СИСТЕМА АККАУНТОВ ====================
let CURRENT_USER = null;
let USERS_DATABASE = [];

// Загрузка пользователей из localStorage
function loadUsers() {
    const saved = localStorage.getItem('gamerx_users');
    if (saved) {
        USERS_DATABASE = JSON.parse(saved);
    } else {
        // Демо-пользователь для теста
        USERS_DATABASE = [
            {
                id: 1,
                username: "GamerX_Legend",
                email: "demo@gamerx.com",
                password: "123456", // в реальном проекте хэшируй!
                avatar: "🔥",
                level: 5,
                xp: 1250,
                xpToNext: 500,
                joinDate: new Date().toISOString(),
                achievements: [],
                stats: {
                    comments: 47,
                    likes: 128,
                    gamesRated: 23,
                    newsRead: 156
                }
            }
        ];
        saveUsers();
    }
    
    // Проверяем авторизацию в текущей сессии
    const savedSession = localStorage.getItem('gamerx_session');
    if (savedSession) {
        const session = JSON.parse(savedSession);
        const user = USERS_DATABASE.find(u => u.id === session.userId);
        if (user && session.expires > Date.now()) {
            CURRENT_USER = user;
        }
    }
}

function saveUsers() {
    localStorage.setItem('gamerx_users', JSON.stringify(USERS_DATABASE));
}

// Регистрация
function registerUser(username, email, password) {
    // Проверки
    if (username.length < 3) {
        return { success: false, message: "Никнейм должен быть минимум 3 символа" };
    }
    if (!email.includes('@')) {
        return { success: false, message: "Введите корректный email" };
    }
    if (password.length < 4) {
        return { success: false, message: "Пароль минимум 4 символа" };
    }
    
    // Проверка на существование
    if (USERS_DATABASE.find(u => u.username === username)) {
        return { success: false, message: "Пользователь с таким ником уже существует" };
    }
    if (USERS_DATABASE.find(u => u.email === email)) {
        return { success: false, message: "Email уже зарегистрирован" };
    }
    
    // Создаём пользователя
    const newUser = {
        id: Date.now(),
        username: username,
        email: email,
        password: password, // В реальном проекте хэшируй!
        avatar: getRandomAvatar(),
        level: 1,
        xp: 0,
        xpToNext: 100,
        joinDate: new Date().toISOString(),
        achievements: [],
        stats: {
            comments: 0,
            likes: 0,
            gamesRated: 0,
            newsRead: 0
        }
    };
    
    USERS_DATABASE.push(newUser);
    saveUsers();
    
    // Автоматический вход после регистрации
    loginUser(username, password);
    
    return { success: true, message: "Регистрация успешна!" };
}

// Вход
function loginUser(username, password) {
    const user = USERS_DATABASE.find(u => u.username === username && u.password === password);
    
    if (user) {
        CURRENT_USER = user;
        // Сессия на 7 дней
        const session = {
            userId: user.id,
            expires: Date.now() + 7 * 24 * 60 * 60 * 1000
        };
        localStorage.setItem('gamerx_session', JSON.stringify(session));
        
        // Обновляем статистику входа
        updateUserAchievements(user);
        
        return { success: true, user: user };
    }
    
    return { success: false, message: "Неверный логин или пароль" };
}

// Выход
function logoutUser() {
    CURRENT_USER = null;
    localStorage.removeItem('gamerx_session');
    return { success: true };
}

// Получить аватарку
function getRandomAvatar() {
    const avatars = ["😎", "🤓", "🥷", "🦸", "🐉", "🎮", "🔥", "💀", "👾", "🤖", "😺", "🦊", "🐺", "👑", "⭐", "⚡"];
    return avatars[Math.floor(Math.random() * avatars.length)];
}

// Обновить статистику пользователя
function updateUserStats(user, type, value = 1) {
    if (!user) return;
    
    const dbUser = USERS_DATABASE.find(u => u.id === user.id);
    if (!dbUser) return;
    
    switch(type) {
        case 'comment':
            dbUser.stats.comments += value;
            addXP(dbUser, 5); // +5 XP за комментарий
            break;
        case 'like':
            dbUser.stats.likes += value;
            addXP(dbUser, 2); // +2 XP за лайк
            break;
        case 'game_rated':
            dbUser.stats.gamesRated += value;
            addXP(dbUser, 10); // +10 XP за оценку игры
            break;
        case 'news_read':
            dbUser.stats.newsRead += value;
            addXP(dbUser, 3); // +3 XP за прочтение новости
            break;
    }
    
    saveUsers();
    if (CURRENT_USER && CURRENT_USER.id === user.id) {
        CURRENT_USER = dbUser;
    }
    
    checkAchievements(dbUser);
    updateUIForUser();
}

// Добавление XP и уровней
function addXP(user, amount) {
    user.xp += amount;
    
    while (user.xp >= user.xpToNext) {
        user.xp -= user.xpToNext;
        user.level++;
        user.xpToNext = Math.floor(user.xpToNext * 1.2); // Каждый следующий уровень требует больше XP
        
        // Уведомление о повышении уровня
        setTimeout(() => {
            showLevelUpNotification(user.level);
        }, 100);
    }
}

function showLevelUpNotification(level) {
    const notification = document.createElement('div');
    notification.className = 'level-up-notification';
    notification.innerHTML = `
        <div class="level-up-content">
            <span class="level-up-icon">🎉</span>
            <div>
                <strong>НОВЫЙ УРОВЕНЬ!</strong>
                <p>Ты достиг ${level} уровня! 🔥</p>
            </div>
        </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Ачивки
const ACHIEVEMENTS_LIST = [
    { id: 'first_comment', name: '🗣️ Говорун', description: 'Оставить первый комментарий', condition: (u) => u.stats.comments >= 1, reward: 50 },
    { id: 'comment_master', name: '💬 Комментатор', description: 'Оставить 50 комментариев', condition: (u) => u.stats.comments >= 50, reward: 200 },
    { id: 'like_master', name: '❤️ Лайкер', description: 'Поставить 100 лайков', condition: (u) => u.stats.likes >= 100, reward: 150 },
    { id: 'game_critic', name: '🎮 Критик', description: 'Оценить 30 игр', condition: (u) => u.stats.gamesRated >= 30, reward: 250 },
    { id: 'news_junkie', name: '📰 Ньюсмейкер', description: 'Прочитать 200 новостей', condition: (u) => u.stats.newsRead >= 200, reward: 300 },
    { id: 'level_5', name: '⭐ Энтузиаст', description: 'Достичь 5 уровня', condition: (u) => u.level >= 5, reward: 100 },
    { id: 'level_10', name: '🏆 Ветеран', description: 'Достичь 10 уровня', condition: (u) => u.level >= 10, reward: 500 },
    { id: 'level_20', name: '👑 Легенда', description: 'Достичь 20 уровня', condition: (u) => u.level >= 20, reward: 1000 }
];

function checkAchievements(user) {
    if (!user) return;
    
    const dbUser = USERS_DATABASE.find(u => u.id === user.id);
    if (!dbUser) return;
    
    let newAchievements = [];
    
    ACHIEVEMENTS_LIST.forEach(achievement => {
        if (!dbUser.achievements.includes(achievement.id) && achievement.condition(dbUser)) {
            dbUser.achievements.push(achievement.id);
            addXP(dbUser, achievement.reward);
            newAchievements.push(achievement);
            
            // Показываем уведомление
            setTimeout(() => {
                showAchievementNotification(achievement);
            }, 500);
        }
    });
    
    if (newAchievements.length > 0) {
        saveUsers();
        if (CURRENT_USER && CURRENT_USER.id === user.id) {
            CURRENT_USER = dbUser;
        }
    }
}

function showAchievementNotification(achievement) {
    const notification = document.createElement('div');
    notification.className = 'achievement-notification';
    notification.innerHTML = `
        <div class="achievement-content">
            <span class="achievement-icon">🏆</span>
            <div>
                <strong>Достижение разблокировано!</strong>
                <p>${achievement.name} — ${achievement.description}</p>
                <small>+${achievement.reward} XP</small>
            </div>
        </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

function updateUserAchievements(user) {
    if (!user) return;
    checkAchievements(user);
}

// Обновление UI (аватарка, ник в шапке)
function updateUIForUser() {
    const authButtons = document.getElementById('authButtons');
    const userInfo = document.getElementById('userInfo');
    
    if (!authButtons || !userInfo) return;
    
    if (CURRENT_USER) {
        authButtons.style.display = 'none';
        userInfo.style.display = 'flex';
        
        document.getElementById('userAvatar').innerText = CURRENT_USER.avatar;
        document.getElementById('userName').innerText = CURRENT_USER.username;
        document.getElementById('userLevel').innerText = `Lvl ${CURRENT_USER.level}`;
        
        // Обновляем XP бар
        const xpPercent = (CURRENT_USER.xp / CURRENT_USER.xpToNext) * 100;
        document.getElementById('xpBarFill').style.width = `${xpPercent}%`;
        
    } else {
        authButtons.style.display = 'flex';
        userInfo.style.display = 'none';
    }
}

// Показать модалку авторизации
function showAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) modal.style.display = 'flex';
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) modal.style.display = 'none';
}

// Инициализация
loadUsers();