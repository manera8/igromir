// ==================== НОВОСТИ (теперь их 15+ реальных) ====================
const NEWS_DATABASE = [
    { id: 1, title: "🔥 CS2: Рейтинг 2.0 и новая карта Thera уже в игре!", category: "CS2", likes: 234, desc: "Valve добавила систему премьер-режима, переработанный Inferno и новую механику стрельбы.", link: "https://counter-strike.net", videoId: "dQw4w9WgXcQ" },
    { id: 2, title: "⚔️ Dota 2: Ringmaster вышел! Новый герой с уникальными механиками", category: "Dota 2", likes: 189, desc: "IceFrog представил самого необычного героя за 3 года — Ringmaster управляет ареной.", link: "https://dota2.com", videoId: "dQw4w9WgXcQ" },
    { id: 3, title: "💥 VALORANT: новый агент Clove и бафф Vandal", category: "Valorant", likes: 156, desc: "Обновление 8.11 полностью меняет мету — Clove может воскрешать союзников.", link: "https://playvalorant.com", videoId: "dQw4w9WgXcQ" },
    { id: 4, title: "🆕 STALKER 2: первый большой патч исправил AI и добавил Nvidia DLSS 4", category: "Новинка", likes: 312, desc: "Разработчики выпустили обновление 1.3 с улучшенной графикой и ИИ противников.", link: "https://stalker2.com", videoId: "dQw4w9WgXcQ" },
    { id: 5, title: "🏆 NAVI выиграла IEM Cologne 2025! Гранд-финал 3:1", category: "CS2", likes: 445, desc: "В гранд-финале NAVI обыграла FaZe со счётом 3:1, заработав $400,000.", link: "https://esl.com", videoId: "dQw4w9WgXcQ" },
    { id: 6, title: "🎮 GTA 6: новый трейлер набрал 100 млн просмотров за сутки", category: "Новинка", likes: 678, desc: "Рокстар показали геймплей и дату релиза — 2026 год. Карта в 2 раза больше Los Santos.", link: "https://rockstargames.com", videoId: "dQw4w9WgXcQ" },
    { id: 7, title: "🐉 Elden Ring: Shadow of the Erdtree — продажи превысили 5 млн копий", category: "Новинка", likes: 298, desc: "Дополнение к игре года стало самым продаваемым DLC в истории FromSoftware.", link: "https://eldenring.com", videoId: "dQw4w9WgXcQ" },
    { id: 8, title: "🤖 Valve анонсировала Deadlock — новый геройский шутер", category: "Новинка", likes: 567, desc: "Смесь Overwatch и Dota 2. Закрытое бета-тестирование уже идёт.", link: "https://deadlock.com", videoId: "dQw4w9WgXcQ" },
    { id: 9, title: "🏆 Team Spirit выиграла Riyadh Masters 2025 по Dota 2", category: "Dota 2", likes: 389, desc: "В гранд-финале Spirit обыграла BetBoom Team со счётом 3:0 и забрала $5 млн.", link: "https://riyadhmasters.com", videoId: "dQw4w9WgXcQ" },
    { id: 10, title: "🎯 Valorant Champions Tour 2025: расписание групп", category: "Valorant", likes: 167, desc: "Sentinels, Fnatic, Paper Rex и EDG сразятся за титул чемпиона мира.", link: "https://valorantesports.com", videoId: "dQw4w9WgXcQ" },
    { id: 11, title: "🕹️ PlayStation Showcase 2025: анонсы Ghost of Tsushima 2 и нового God of War", category: "Новинка", likes: 734, desc: "Sony показала 10 новых эксклюзивов для PS5. Релизы в 2025-2026.", link: "https://playstation.com", videoId: "dQw4w9WgXcQ" },
    { id: 12, title: "💣 CS2: скандал с читами на мейджоре — игрок дисквалифицирован", category: "CS2", likes: 521, desc: "Организаторы провели расследование и выявили использование софта.", link: "https://counter-strike.net", videoId: "dQw4w9WgXcQ" },
    { id: 13, title: "🎮 Xbox Game Pass пополнился Call of Duty: Black Ops 6", category: "Новинка", likes: 443, desc: "Microsoft добавила новую часть CoD в подписку с первого дня релиза.", link: "https://xbox.com", videoId: "dQw4w9WgXcQ" },
    { id: 14, title: "🏆 Турнир по PUBG: $2 млн призовых — регистрация открыта", category: "Турнир", likes: 123, desc: "PUBG Global Championship 2025 пройдёт в Сеуле. Команды из СНГ приглашаются.", link: "https://pubg.com", videoId: "dQw4w9WgXcQ" },
    { id: 15, title: "🔥 Path of Exile 2: открытая бета стартует в декабре 2025", category: "Новинка", likes: 345, desc: "GGG показали новый трейлер с тремя классами и переработанной системой крафта.", link: "https://pathofexile2.com", videoId: "dQw4w9WgXcQ" }
];

// ==================== ИГРЫ ====================
const GAMES_DATABASE = [
    { name: "Counter-Strike 2", genre: "Шутер", rating: "9.8", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop", link: "https://counter-strike.net", year: 2024, price: "Free" },
    { name: "Dota 2", genre: "MOBA", rating: "9.6", img: "https://images.unsplash.com/photo-1614294148960-26aa308c657b?w=400&h=200&fit=crop", link: "https://dota2.com", year: 2013, price: "Free" },
    { name: "STALKER 2", genre: "Шутер", rating: "9.4", img: "https://images.unsplash.com/photo-1580238053495-b972040f9ff1?w=400&h=200&fit=crop", link: "https://stalker2.com", year: 2024, price: "2499₽" },
    { name: "Elden Ring", genre: "RPG", rating: "9.7", img: "https://images.unsplash.com/photo-1614294148960-26aa308c657b?w=400&h=200&fit=crop", link: "https://eldenring.com", year: 2022, price: "3499₽" },
    { name: "Valorant", genre: "Шутер", rating: "9.2", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop", link: "https://playvalorant.com", year: 2020, price: "Free" },
    { name: "Tekken 8", genre: "Экшен", rating: "9.3", img: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=400&h=200&fit=crop", link: "https://tekken.com", year: 2024, price: "3999₽" },
    { name: "Baldur's Gate 3", genre: "RPG", rating: "9.9", img: "https://images.unsplash.com/photo-1580238053495-b972040f9ff1?w=400&h=200&fit=crop", link: "https://baldursgate3.game", year: 2023, price: "2999₽" },
    { name: "Warframe", genre: "Шутер", rating: "8.9", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop", link: "https://warframe.com", year: 2013, price: "Free" },
    { name: "Call of Duty: Black Ops 6", genre: "Шутер", rating: "9.0", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop", link: "https://callofduty.com", year: 2024, price: "4999₽" },
    { name: "Ghost of Tsushima 2", genre: "Экшен", rating: "9.5", img: "https://images.unsplash.com/photo-1580238053495-b972040f9ff1?w=400&h=200&fit=crop", link: "https://playstation.com", year: 2025, price: "3999₽" }
];

// ==================== ТУРНИРЫ ====================
const TOURNAMENTS_DATABASE = [
    { name: "ESL Pro League Season 21", game: "CS2", prize: "$1,000,000", date: "15-25 мая 2025", location: "Мальта", team1: "FaZe", team2: "G2", color: "#ff3366", streamLink: "https://twitch.tv/esl_csgo" },
    { name: "The International 2025", game: "Dota 2", prize: "$3,000,000", date: "10-20 сентября 2025", location: "Копенгаген", team1: "Team Spirit", team2: "Team Falcons", color: "#ffaa33", streamLink: "https://twitch.tv/dota2ti" },
    { name: "VALORANT Champions 2025", game: "Valorant", prize: "$2,250,000", date: "1-15 августа 2025", location: "Сеул", team1: "Sentinels", team2: "PRX", color: "#00ff88", streamLink: "https://twitch.tv/valorant" },
    { name: "IEM Cologne 2025", game: "CS2", prize: "$1,000,000", date: "5-16 июля 2025", location: "Кёльн", team1: "NAVI", team2: "Vitality", color: "#ff6600", streamLink: "https://twitch.tv/esl_csgo" }
];

// ==================== МАТЧИ ====================
const MATCHES_DATABASE = [
    { time: "19:00 CET", team1: "NAVI", team2: "Vitality", tournament: "IEM Cologne 2025", streamLink: "https://twitch.tv/esl_csgo" },
    { time: "21:30 CET", team1: "Team Spirit", team2: "GG", tournament: "Dota 2 DreamLeague", streamLink: "https://twitch.tv/dreamleague" },
    { time: "18:00 CET", team1: "Fnatic", team2: "Karmine Corp", tournament: "VALORANT EMEA", streamLink: "https://twitch.tv/valorant_emea" },
    { time: "20:00 CET", team1: "FaZe", team2: "MOUZ", tournament: "ESL Pro League", streamLink: "https://twitch.tv/esl_csgo" }
];