// Система комментариев с хранением в localStorage
let COMMENTS_DATABASE = [];

// Загрузка комментариев из localStorage
function loadComments() {
    const saved = localStorage.getItem('gamerx_comments');
    if (saved) {
        COMMENTS_DATABASE = JSON.parse(saved);
    } else {
        // Демо-комментарии
        COMMENTS_DATABASE = [
            { id: 1, newsId: 1, author: "Killer228", avatar: "😈", text: "CS2 теперь имба! Новая карта топ!", likes: 12, date: new Date(Date.now() - 3600000).toISOString(), replies: [] },
            { id: 2, newsId: 1, author: "NoobMaster", avatar: "🤡", text: "А мне старый Inferno больше нравился", likes: 3, date: new Date(Date.now() - 7200000).toISOString(), replies: [] },
            { id: 3, newsId: 5, author: "Legend", avatar: "👑", text: "NAVI GOAT! Просто лучшие", likes: 45, date: new Date(Date.now() - 86400000).toISOString(), replies: [] }
        ];
        saveComments();
    }
}

function saveComments() {
    localStorage.setItem('gamerx_comments', JSON.stringify(COMMENTS_DATABASE));
}

// Получить комментарии для конкретной новости
function getCommentsForNews(newsId) {
    return COMMENTS_DATABASE.filter(c => c.newsId === newsId).sort((a,b) => new Date(b.date) - new Date(a.date));
}

// Добавить комментарий
function addComment(newsId, author, text, parentId = null) {
    if (!author.trim()) author = "Аноним";
    if (!text.trim()) return false;
    
    const newComment = {
        id: Date.now(),
        newsId: newsId,
        author: author.slice(0, 20),
        avatar: getRandomAvatar(),
        text: text.slice(0, 500),
        likes: 0,
        date: new Date().toISOString(),
        parentId: parentId,
        replies: []
    };
    
    if (parentId) {
        const parentComment = COMMENTS_DATABASE.find(c => c.id === parentId);
        if (parentComment) {
            parentComment.replies.push(newComment);
        }
    } else {
        COMMENTS_DATABASE.push(newComment);
    }
    
    saveComments();
    return true;
}

function likeComment(commentId) {
    const comment = COMMENTS_DATABASE.find(c => c.id === commentId);
    if (comment) {
        comment.likes++;
        saveComments();
        return comment.likes;
    }
    return null;
}

function getRandomAvatar() {
    const avatars = ["😎", "🤓", "🥷", "🦸", "🐉", "🎮", "🔥", "💀", "👾", "🤖", "😺", "🐧"];
    return avatars[Math.floor(Math.random() * avatars.length)];
}

// Рендер формы комментариев
function renderCommentForm(newsId, containerId, parentId = null) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const formHtml = `
        <div class="comment-form" data-parent="${parentId || ''}">
            <input type="text" class="comment-author" placeholder="Твой никнейм" maxlength="20">
            <textarea class="comment-text" placeholder="Напиши что-то охренительное..." rows="2"></textarea>
            <button class="btn-submit-comment">💬 Отправить</button>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', formHtml);
    
    const submitBtn = container.querySelector('.btn-submit-comment:last-child');
    submitBtn.addEventListener('click', () => {
        const authorInput = submitBtn.closest('.comment-form').querySelector('.comment-author');
        const textInput = submitBtn.closest('.comment-form').querySelector('.comment-text');
        const author = authorInput.value.trim() || "Аноним";
        const text = textInput.value.trim();
        
        if (text) {
            addComment(newsId, author, text, parentId);
            if (parentId) {
                renderCommentReplies(parentId, document.getElementById(`replies-${parentId}`));
            } else {
                renderCommentsForNews(newsId, `comments-container-${newsId}`);
            }
            textInput.value = '';
        }
    });
}

// Рендер всех комментариев для новости
function renderCommentsForNews(newsId, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const comments = getCommentsForNews(newsId).filter(c => !c.parentId);
    
    if (comments.length === 0) {
        container.innerHTML = '<div class="no-comments">😢 Пока нет комментариев. Будь первым!</div>';
    } else {
        container.innerHTML = comments.map(comment => renderCommentHtml(comment)).join('');
    }
    
    // Добавляем форму
    renderCommentForm(newsId, containerId);
    
    // Вешаем обработчики
    document.querySelectorAll('.like-comment').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const commentId = parseInt(btn.dataset.id);
            const newLikes = likeComment(commentId);
            if (newLikes !== null) {
                btn.querySelector('span').innerText = newLikes;
            }
        });
    });
    
    document.querySelectorAll('.reply-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const commentId = parseInt(btn.dataset.id);
            const replyFormContainer = document.getElementById(`replies-${commentId}`);
            if (replyFormContainer) {
                const existingForm = replyFormContainer.querySelector('.comment-form');
                if (!existingForm) {
                    renderCommentForm(comments[0]?.newsId || 1, `replies-${commentId}`, commentId);
                }
            }
        });
    });
}

function renderCommentHtml(comment, isReply = false) {
    const date = new Date(comment.date).toLocaleString();
    return `
        <div class="comment ${isReply ? 'comment-reply' : ''}" data-id="${comment.id}">
            <div class="comment-avatar">${comment.avatar}</div>
            <div class="comment-content">
                <div class="comment-header">
                    <span class="comment-author">${escapeHtml(comment.author)}</span>
                    <span class="comment-date">${date}</span>
                </div>
                <div class="comment-text">${escapeHtml(comment.text)}</div>
                <div class="comment-actions">
                    <button class="like-comment" data-id="${comment.id}">❤️ <span>${comment.likes}</span></button>
                    <button class="reply-btn" data-id="${comment.id}">💬 Ответить</button>
                </div>
                <div class="comment-replies" id="replies-${comment.id}">
                    ${comment.replies.map(reply => renderCommentHtml(reply, true)).join('')}
                </div>
            </div>
        </div>
    `;
}

function renderRecentComments(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const recent = [...COMMENTS_DATABASE].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0,5);
    
    container.innerHTML = recent.map(c => `
        <div class="recent-comment">
            <span class="recent-avatar">${c.avatar}</span>
            <div>
                <strong>${escapeHtml(c.author)}</strong>
                <p>${escapeHtml(c.text.slice(0, 80))}${c.text.length > 80 ? '...' : ''}</p>
                <small>к новости #${c.newsId}</small>
            </div>
        </div>
    `).join('');
}

function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// Инициализация
loadComments();