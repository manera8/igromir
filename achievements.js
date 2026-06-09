// Дополнительные функции для достижений и уведомлений

// Обновление достижений при любом действии пользователя
function trackUserAction(actionType) {
    if (!CURRENT_USER) return;
    
    switch(actionType) {
        case 'comment_added':
            updateUserStats(CURRENT_USER, 'comment', 1);
            break;
        case 'like_given':
            updateUserStats(CURRENT_USER, 'like', 1);
            break;
        case 'game_rated':
            updateUserStats(CURRENT_USER, 'game_rated', 1);
            break;
        case 'news_viewed':
            updateUserStats(CURRENT_USER, 'news_read', 1);
            break;
    }
}

// Вызов этой функции при каждом действии пользователя
// Например, в comments.js при добавлении комментария:
// if (typeof trackUserAction === 'function') trackUserAction('comment_added');