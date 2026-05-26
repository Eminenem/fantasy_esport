// База данных профессиональных игроков CS2
const PLAYERS = [
    { id: 1, name: 'zywOo', team: 'Vitality', role: 'Снайпер', rating: 1.31, img: 'https://img.championat.com/news/big/j/x/zywoo-zarabotal-30-yu-medal-mvp-za-kareru-v-counter-strike-2_1771788907144075068.jpg', logo: 'https://i.logos-download.com/113975/29603-792881efa48021c40917718566c57fdb.svg/Team_Vitality_Logo_2021.svg?dl' },
    { id: 2, name: 'donk', team: 'Spirit', role: 'Рифлер', rating: 1.35, img: 'https://img.championat.com/news/big/j/w/nam-nuzhno-chtoby-vse-privykli-k-izmeneniyam-sistemy-donk-o-krizise-spirit-v-cs-2_1763227468967318132.jpg', logo: 'https://upload.wikimedia.org/wikipedia/uk/8/85/Team_Spirit_Logotype.png' },
    { id: 3, name: 'm0NESY', team: 'G2', role: 'Снайпер', rating: 1.28, img: 'https://img.championat.com/news/big/y/j/17-letnij-ilya-m0nesy-osipov-vpervye-poluchil-nagradu-mvp-na-krupnom-turnire-po-cs-go_1661777438860532357.jpg', logo: 'https://upload.wikimedia.org/wikipedia/ru/d/d5/G2_Logo.png' },
    { id: 4, name: 'ropz', team: 'FaZe', role: 'Рифлер', rating: 1.15, img: 'https://img.championat.com/s/732x488/news/big/k/c/ropz-voshyol-v-elitnyj-klub-kibersportsmenov-cs-s-prizovymi-svyshe-2-mln_17605291041078403269.jpg', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Faze_Clan.svg/1280px-Faze_Clan.svg.png' },
    { id: 5, name: 'sh1ro', team: 'Spirit', role: 'Снайпер', rating: 1.19, img: 'https://img.championat.com/c/1200x900/news/big/y/p/prosto-konchilis-sily-sh1ro-obyasnil-proval-team-spirit-na-ewc-2025-po-cs-2_17557790792042293835.jpg', logo: 'https://upload.wikimedia.org/wikipedia/uk/8/85/Team_Spirit_Logotype.png' },
    { id: 6, name: 'electronic', team: 'Virtus.pro', role: 'Рифлер', rating: 1.10, img: 'https://img.championat.com/c/1350x759/news/big/i/d/electronic-vossoedinilsya-s-s1mple-v-sostave-bc-game-po-cs-2_17608077091566200543.jpg', logo: 'https://i.logos-download.com/114014/29833-s2560-9544a925daf1fdf1ece36a346e7d16e2.png/Virtus.pro_Logo_2019_alternative-s2560.png?dl' },
    { id: 7, name: 'jL', team: 'NAVI', role: 'Рифлер', rating: 1.12, img: 'https://img.championat.com/c/1350x759/news/big/a/e/jl-pokinul-sostav-navi-po-counter-strike-2-i-vzyal-pereryv-v-karere_1751986141342047316.jpg', logo: 'https://upload.wikimedia.org/wikipedia/ru/thumb/5/5f/NAVI_Logo.svg/1280px-NAVI_Logo.svg.png' },
    { id: 8, name: 'siuhy', team: 'MOUZ', role: 'Капитан', rating: 1.05, img: 'https://www.offstage.ru/img/5aad093b3fdb20c16d5c25bcd.jpg', logo: 'https://images.seeklogo.com/logo-png/47/2/mouz-logo-png_seeklogo-471144.png' },
    { id: 9, name: 'Apex', team: 'Vitality', role: 'Капитан', rating: 1.02, img: 'https://img.championat.com/c/900x900/news/big/s/y/apex-raskryl-imena-tryoh-igrokov-v-kotoryh-veril-bezogovorochno-v-spiske-legendy-cs-go_17527587351048065205.jpg', logo: 'https://i.logos-download.com/113975/29603-792881efa48021c40917718566c57fdb.svg/Team_Vitality_Logo_2021.svg?dl' },
    { id: 10, name: 'broky', team: 'FaZe', role: 'Снайпер', rating: 1.14, img: 'https://www.offstage.ru/img/a219f36b604d573bdb0e095e5.jpg', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Faze_Clan.svg/1280px-Faze_Clan.svg.png' }
];


// Текущее состояние собранной фэнтези-команды
let state = {
    myTeam: [
        { slotRole: 'Капитан', player: null },
        { slotRole: 'Рифлер', player: null },
        { slotRole: 'Рифлер', player: null },
        { slotRole: 'Рифлер', player: null },
        { slotRole: 'Снайпер', player: null }
    ],
    starPlayerIndex: null,
    score: 0
};

// Привязка к HTML элементам
const marketGrid = document.getElementById('market-grid');
const teamSlotsContainer = document.getElementById('team-slots');
const scoreEl = document.getElementById('score');
const teamCountEl = document.getElementById('team-count');
const calculateBtn = document.getElementById('btn-calculate');

// Точка входа в приложение
function init() {
    renderTeam();
    renderMarket();
}

// Функция подсчета лимита игроков из одного реального клуба
function getTeamCountInFantasy(teamName) {
    return state.myTeam.filter(slot => slot.player && slot.player.team === teamName).length;
}

// Рендеринг витрины доступных игроков на рынке
function renderMarket() {
    if (!marketGrid) return;
    marketGrid.innerHTML = '';

    PLAYERS.forEach(player => {
        const isBought = state.myTeam.some(slot => slot.player && slot.player.id === player.id);
        const countFromThisTeam = getTeamCountInFantasy(player.team);
        const limitReached = countFromThisTeam >= 2;

        let btnText = 'В команду';
        let disabledAttr = '';

        if (isBought) {
            btnText = 'В команде';
            disabledAttr = 'disabled';
        } else if (limitReached) {
            btnText = "Лимит " + player.team + " (max 2)";
            disabledAttr = 'disabled';
        }

        const card = document.createElement('div');
        card.className = 'player-card';
        card.innerHTML = `
    <img src="${player.img}" alt="${player.name}" class="player-card__bg-avatar" onerror="this.src='https://placehold.co{player.name}'">
    
    <div class="player-card__badge">
        <!-- НОВОЕ: Логотип перенесен внутрь плашки на задний план -->
        <img src="${player.logo}" alt="${player.team}" class="player-card__bg-logo" onerror="this.style.display='none'">

        <div class="player-card__name">${player.name}</div>
        <div class="player-card__team">
            ${player.team} 
            <span class="player-card__role-tag">${player.role}</span>
        </div>
        
        <div class="player-card__badge-rating">
            RATING 3.0 <span>${player.rating}</span>
        </div>

        <button class="btn btn--buy" ${disabledAttr} onclick="buyPlayer(${player.id})">${btnText}</button>
    </div>
`;
        marketGrid.appendChild(card);
    });
}

// Рендеринг 5 слотов вашей активной сборной
function renderTeam() {
    if (!teamSlotsContainer) return;
    teamSlotsContainer.innerHTML = '';
    let currentTeamSize = 0;

    state.myTeam.forEach((slot, index) => {
        const player = slot.player;
        const slotEl = document.createElement('div');
        slotEl.className = 'slot';
        slotEl.setAttribute('data-role', slot.slotRole);

        if (player) {
            currentTeamSize++;
            const isStar = state.starPlayerIndex === index;
            const hasRoleBonus = player.role === slot.slotRole;
            const bonusTag = hasRoleBonus ? `<span class="bonus-tag">+10% Роль</span>` : '';

            slotEl.innerHTML = `
    <div class="player-card ${isStar ? 'player-card--star' : ''}">
        ${bonusTag}
        <img src="${player.img}" alt="${player.name}" class="player-card__bg-avatar" onerror="this.src='https://placehold.co{player.name}'">
        
        <div class="player-card__badge">
            <!-- НОВОЕ: Логотип перенесен внутрь плашки на задний план -->
            <img src="${player.logo}" alt="${player.team}" class="player-card__bg-logo">

            <div class="player-card__name">
                ${player.name} ${isStar ? '⭐' : ''}
            </div>
            <div class="player-card__team">
                ${player.team} <span class="player-card__role-tag">${player.role}</span>
            </div>
            

            <div class="star-toggle-container">
                <label class="star-label">
                    <input type="radio" name="star-player" ${isStar ? 'checked' : ''} onchange="setStarPlayer(${index})"> 
                    Звездный игрок
                </label>
            </div>
            <button class="btn btn--remove" onclick="removePlayer(${index})">Убрать</button>
        </div>
    </div>
`;

        } else {
            slotEl.innerHTML = `<div class="slot__empty">Выбрать ${slot.slotRole}</div>`;
        }
        teamSlotsContainer.appendChild(slotEl);
    });

    if (teamCountEl) teamCountEl.textContent = currentTeamSize.toString();
    if (calculateBtn) {
        calculateBtn.disabled = (currentTeamSize !== 5 || state.starPlayerIndex === null);
    }
}
window.buyPlayer = function (id) {
    const player = PLAYERS.find(p => p.id === id);
    if (!player) return;

    if (getTeamCountInFantasy(player.team) >= 2) {
        alert("Нельзя брать больше 2 игроков из организации " + player.team + "!");
        return;
    }

    let targetIndex = state.myTeam.findIndex(slot => slot.slotRole === player.role && !slot.player);
    if (targetIndex === -1) {
        targetIndex = state.myTeam.findIndex(slot => !slot.player);
    }

    if (targetIndex !== -1) {
        state.myTeam[targetIndex].player = player;
        renderTeam();
        renderMarket();
    } else {
        alert('Ваша команда уже полностью укомплектована (5/5)!');
    }
};

window.removePlayer = function (index) {
    if (state.myTeam[index].player) {
        state.myTeam[index].player = null;
        if (state.starPlayerIndex === index) {
            state.starPlayerIndex = null;
        }
        renderTeam();
        renderMarket();
    }
};

window.setStarPlayer = function (index) {
    state.starPlayerIndex = index;
    renderTeam();
};

// Прогрессивный симулятор матча с кастомными весами характеристик
if (calculateBtn) {
    calculateBtn.addEventListener('click', () => {
        let totalPoints = 0;
        let logMessage = "📊 ОФИЦИАЛЬНАЯ СТАТИСТИКА ТУРА (HLTV ВЕСА):\n\n";

        state.myTeam.forEach((slot, index) => {
            const player = slot.player;
            if (!player) return;

            // Фактор личной формы игрока на карту
            const formFactor = 0.8 + (Math.random() * 0.4);
            const efficiency = player.role === slot.slotRole ? formFactor * 1.1 : formFactor;

            // Базовые переменные для генерации
            let kills = 0, deaths = 20, assists = 0, entryKills = 0;
            let flashAssists = 0, enemiesBlinded = 0;

            // Клатчи разделяем по категориям сложности
            let clutch1v1 = 0, clutch1v2 = 0, clutchExtreme = 0;

            // Настройка норм и коэффициентов под каждую роль
            let kdNorm = 1.0;       // Ожидаемый К/Д для роли
            let kdWeight = 20;      // Насколько жестко наказывается/поощряется отклонение от нормы К/Д
            let entryWeight = 4;    // Очки за энтри-фраг

            // 1. СИМУЛЯЦИЯ ХАРАКТЕРИСТИК В ЗАВИСИМОСТИ ОТ РОЛИ
            if (player.role === 'Снайпер') {
                kdNorm = 1.15; // Снайпер обязан играть с высоким К/Д
                kdWeight = 25; // Ошибка снайпера (смерть) стоит команде дороже
                entryWeight = 4;

                kills = Math.round((18 + Math.random() * 8) * efficiency);
                deaths = Math.round((12 + Math.random() * 4) / efficiency); // Умирает меньше всех
                entryKills = Math.round((2 + Math.random() * 3) * efficiency);
                assists = Math.round((1 + Math.random() * 3) * efficiency);
                flashAssists = Math.round((1 + Math.random() * 2) * efficiency);
                enemiesBlinded = Math.round((6 + Math.random() * 8) * efficiency);

                // Снайперы часто остаются в клатчах 1в1 или 1в2
                if (Math.random() > 0.7) clutch1v1 = 1;
                if (Math.random() > 0.85) clutch1v2 = 1;

            } else if (player.role === 'Рифлер') {
                kdNorm = 1.05; // Норма штурмовика
                kdWeight = 20;
                entryWeight = 5; // Повышенная награда за энтри для рифлера

                kills = Math.round((16 + Math.random() * 12) * efficiency);
                deaths = Math.round((16 + Math.random() * 5) / efficiency);
                entryKills = Math.round((1 + Math.random() * 4) * efficiency);
                assists = Math.round((3 + Math.random() * 4) * efficiency);
                flashAssists = Math.round((2 + Math.random() * 3) * efficiency);
                enemiesBlinded = Math.round((10 + Math.random() * 10) * efficiency);

                if (Math.random() > 0.75) clutch1v1 = 1;
                if (Math.random() > 0.88) clutch1v2 = 1;
                if (Math.random() > 0.97) clutchExtreme = 1; // Редкий клатч 1v3+

            } else if (player.role === 'Капитан') {
                kdNorm = 0.90; // Для IGL К/Д 0.9 — это абсолютная норма
                kdWeight = 12; // Капитана не штрафуют жестко за плохой К/Д, если он координирует
                entryWeight = 8; // Огромная награда, если капитан сам открывает раунд

                kills = Math.round((11 + Math.random() * 8) * efficiency);
                deaths = Math.round((18 + Math.random() * 3) / efficiency); // Умирает чаще, жертвуя собой
                entryKills = Math.round((1 + Math.random() * 2) * efficiency);
                assists = Math.round((5 + Math.random() * 5) * efficiency); // Много полезных ассистов
                flashAssists = Math.round((3 + Math.random() * 4) * efficiency);
                enemiesBlinded = Math.round((18 + Math.random() * 12) * efficiency); // Идеальные раскидки

                if (Math.random() > 0.85) clutch1v1 = 1;
                if (Math.random() > 0.95) clutch1v2 = 1;
            }

            // Математический расчет соотношений матча
            const kdRatio = parseFloat((kills / deaths).toFixed(2));

            // Реалистичная формула рейтинга HLTV 3.0 на основе сгенерированных ТТХ
            const calculatedRating = parseFloat((((kdRatio) * 0.65) + (entryKills * 0.08) + ((clutch1v1 + clutch1v2 * 2 + clutchExtreme * 3) * 0.1) + 0.35).toFixed(2));

            // 2. ДИФФЕРЕНЦИРОВАННЫЙ ПОДСЧЕТ ОЧКОВ ФЭНТЕЗИ
            let playerPoints = 0;

            playerPoints += kills * 2;            // Убийства: +2
            playerPoints += assists * 1;          // Ассисты: +1
            playerPoints += entryKills * entryWeight; // Динамический энтри (капитану больше всего)
            playerPoints += flashAssists * 3;     // Флеш-ассисты: +3
            playerPoints += enemiesBlinded * 0.5; // Ослепленные враги: +0.5

            // Подсчет дифференцированных клатчей
            playerPoints += clutch1v1 * 5;        // Клатч 1v1: +5
            playerPoints += clutch1v2 * 10;       // Клатч 1v2: +10
            playerPoints += clutchExtreme * 25;   // Сложный клатч (1v3 - 1v5): +25

            // Прогрессивный К/Д расчет: разница с нормой роли, умноженная на вес ценности
            const kdDiffPoints = Math.round((kdRatio - kdNorm) * kdWeight);
            playerPoints += kdDiffPoints;

            // Динамический бонус за общий перформанс (Рейтинг)
            // Каждые 0.10 выше 1.0 дают +15 очков
            if (calculatedRating > 1.0) {
                const ratingBonus = Math.floor((calculatedRating - 1.0) / 0.10) * 15;
                playerPoints += ratingBonus;
            }

            // Применяем множитель Звездного игрока (х1.5)
            if (state.starPlayerIndex === index) {
                playerPoints = Math.round(playerPoints * 1.5);
                logMessage += `⭐ [ЗВЕЗДА] `;
            }

            // Защита от ухода в отрицательные очки при полном провале
            playerPoints = Math.max(0, Math.round(playerPoints));
            totalPoints += playerPoints;

            // Сбор строки отчета по клатчам для вывода
            let clutchText = "0";
            if (clutchExtreme) clutchText = "1v3+ 🔥";
            else if (clutch1v2) clutchText = "1v2";
            else if (clutch1v1) clutchText = "1v1";

            // Запись в лог
            logMessage += `${player.name} (${slot.slotRole}): +${playerPoints} очк.\n`;
            logMessage += `   [Rating 3.0: ${calculatedRating} | K/D: ${kdRatio} (${kills}/${deaths}) (Вклад K/D: ${kdDiffPoints > 0 ? '+' : ''}${kdDiffPoints})]\n`;
            logMessage += `   [Энтри: ${entryKills} | Ассисты: ${assists} | Флеш-асс: ${flashAssists} | Ослеплено: ${enemiesBlinded} | Клатчи: ${clutchText}]\n\n`;
        });

        // Обновление общего баланса очков в шапке
        state.score += totalPoints;
        if (scoreEl) scoreEl.textContent = state.score.toString();

        alert(logMessage + "=========================\n🔥 Итого за тур набрано: +" + totalPoints + " очков!");
    });
}

// Автоисправление картинок
document.addEventListener("DOMContentLoaded", () => {
    document.body.addEventListener("error", (e) => {
        if (e.target.tagName === "IMG" && e.target.classList.contains("player-card__avatar")) {
            const name = e.target.alt || "Player";
            e.target.src = "https://placehold.co" + encodeURIComponent(name);
        }
    }, true);
});

init();

// =========================================================================
// АВТОМАТИЧЕСКАЯ ЗАГРУЗКА АКТУАЛЬНОГО ТОП-20 РЕЙТИНГА КОМАНД HLTV
// =========================================================================
// Автономный вывод бегущей строки (с бесшовным дублированием массива)
function loadHLTVTeamRankings() {
    const rankingContainer = document.getElementById('ranking-list');
    if (!rankingContainer) return;

    const localTeams = [
        { name: 'Natus Vincere', points: 986 },
        { name: 'FaZe Clan', points: 842 },
        { name: 'Team Vitality', points: 795 },
        { name: 'G2 Esports', points: 764 },
        { name: 'Team Spirit', points: 710 },
        { name: 'MOUZ', points: 645 },
        { name: 'The MongolZ', points: 492 },
        { name: 'Eternal Fire', points: 415 },
        { name: 'Virtus.pro', points: 388 },
        { name: 'Team Liquid', points: 354 },
        { name: 'Astralis', points: 310 },
        { name: 'HEROIC', points: 295 },
        { name: 'FURIA Esports', points: 260 },
        { name: 'Complexity Gaming', points: 242 },
        { name: 'MIBR', points: 198 },
        { name: '9z Team', points: 175 },
        { name: 'paiN Gaming', points: 160 },
        { name: 'SAW', points: 142 },
        { name: 'BIG', points: 135 },
        { name: 'FlyQuest', points: 110 }
    ];

    rankingContainer.innerHTML = '';

    // Функция создания HTML элемента карточки команды
    function createCard(team, idx) {
        const item = document.createElement('div');
        item.className = 'ranking-item';
        item.innerHTML = `
            <span class="ranking-item__place">#${idx + 1}</span>
            <span class="ranking-item__name">${team.name}</span>
            <span class="ranking-item__points">${team.points}</span>
        `;
        return item;
    }

    // Рендерим первый раз
    localTeams.forEach((team, index) => {
        rankingContainer.appendChild(createCard(team, index));
    });

    // Рендерим второй раз (дубль для бесшовного зацикливания CSS анимации)
    localTeams.forEach((team, index) => {
        rankingContainer.appendChild(createCard(team, index));
    });
}

// Запуск
loadHLTVTeamRankings();

