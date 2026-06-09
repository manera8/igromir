// Система пользовательского рейтинга игр
let GAME_RATINGS = {};

function loadRatings() {
    const saved = localStorage.getItem('gamerx_ratings');
    if (saved) {
        GAME_RATINGS = JSON.parse(saved);
    } else {
        // Инициализация демо-рейтингами
        GAMES_DATABASE.forEach(game => {
            GAME_RATINGS[game.name] = {
                total: Math.floor(Math.random() * 500) + 100,
                sum: Math.floor(Math.random() * 4000) + 800,
                average: 0
            };
            GAME_RATINGS[game.name].average = (GAME_RATINGS[game.name].sum / GAME_RATINGS[game.name].total).toFixed(1);
        });
        saveRatings();
    }
    updateGamesWithRatings();
}

function saveRatings() {
    localStorage.setItem('gamerx_ratings', JSON.stringify(GAME_RATINGS));
}

function updateGamesWithRatings() {
    GAMES_DATABASE.forEach(game => {
        if (GAME_RATINGS[game.name]) {
            game.userRating = parseFloat(GAME_RATINGS[game.name].average);
            game.votesCount = GAME_RATINGS[game.name].total;
        } else {
            game.userRating = 0;
            game.votesCount = 0;
        }
    });
}

function rateGame(gameName, score) {
    if (score < 1 || score > 10) return false;
    
    if (!GAME_RATINGS[gameName]) {
        GAME_RATINGS[gameName] = { total: 0, sum: 0, average: 0 };
    }
    
    GAME_RATINGS[gameName].total++;
    GAME_RATINGS[gameName].sum += score;
    GAME_RATINGS[gameName].average = (GAME_RATINGS[gameName].sum / GAME_RATINGS[gameName].total).toFixed(1);
    
    saveRatings();
    updateGamesWithRatings();
    return true;
}

function getUserRating(gameName) {
    if (GAME_RATINGS[gameName]) {
        return {
            average: GAME_RATINGS[gameName].average,
            votes: GAME_RATINGS[gameName].total
        };
    }
    return { average: 0, votes: 0 };
}

// Добавляем звездный рейтинг в карточки игр
function renderGamesWithRating(gamesArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = gamesArray.map(game => `
        <div class="card game-card-rated">
            <div class="card-img" style="background-image: linear-gradient(0deg, var(--bg-primary) 0%, transparent 70%), url('${game.img}'); background-size: cover;"></div>
            <div class="card-content">
                <h3>${game.name}</h3>
                <p style="color: var(--accent-2);">${game.genre}</p>
                <div class="rating-stars" data-game="${game.name}">
                    ${renderStars(game.userRating || 0)}
                    <span class="rating-score">${(game.userRating || 0).toFixed(1)}</span>
                    <span class="rating-votes">(${game.votesCount || 0} голосов)</span>
                </div>
                <div class="vote-buttons">
                    ${[1,2,3,4,5,6,7,8,9,10].map(score => `
                        <button class="vote-btn" data-game="${game.name}" data-score="${score}">${score}</button>
                    `).join('')}
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px;">
                    <span>💰 ${game.price || 'Бесплатно'}</span>
                    <a href="${game.link}" target="_blank" class="btn-primary" style="padding: 6px 18px; text-decoration: none;">Играть →</a>
                </div>
            </div>
        </div>
    `).join('');
    
    // Вешаем обработчики голосования
    document.querySelectorAll('.vote-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const gameName = btn.dataset.game;
            const score = parseInt(btn.dataset.score);
            rateGame(gameName, score);
            
            // Обновляем отображение звезд
            const gameCard = btn.closest('.game-card-rated');
            const game = GAMES_DATABASE.find(g => g.name === gameName);
            if (game && gameCard) {
                const starsContainer = gameCard.querySelector('.rating-stars');
                if (starsContainer) {
                    starsContainer.innerHTML = renderStars(game.userRating) + 
                        `<span class="rating-score">${game.userRating.toFixed(1)}</span>` +
                        `<span class="rating-votes">(${game.votesCount} голосов)</span>`;
                }
            }
            
            // Анимация
            btn.style.transform = 'scale(1.2)';
            setTimeout(() => btn.style.transform = 'scale(1)', 200);
        });
    });
}

function renderStars(rating) {
    const fullStars = Math.floor(rating / 2);
    const halfStar = rating % 2 >= 1;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    return '⭐'.repeat(fullStars) + (halfStar ? '½' : '') + '☆'.repeat(emptyStars);
}

loadRatings();