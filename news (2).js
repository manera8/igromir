// Этот файл уже частично дублирует функции из main.js, 
// но оставим для расширяемости. Фактически рендер новостей уже в main.js
// Здесь можно добавить сортировку новостей по дате или лайкам

function sortNewsByLikes() {
    return [...NEWS_DATABASE].sort((a,b) => b.likes - a.likes);
}

function getNewsByCategory(category) {
    return NEWS_DATABASE.filter(n => n.category === category);
}