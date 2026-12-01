// 安逸成都 · 成都文旅宣传 页面脚本
// 保留原有：随机卡片生成渲染、购物车角标交互、卡片加入交互
// 新增：轮播图自动播放与切换逻辑
// 适配新类名：card-list、card-item、spotsGrid、foodsGrid、banner__slide、dot 等

document.addEventListener('DOMContentLoaded', () => {
    // ========== 1. 景点与美食卡片数据与渲染（保留原有随机生成逻辑） ==========
    const spotsGrid = document.getElementById('spotsGrid');
    const foodsGrid = document.getElementById('foodsGrid');

    const spotNames = [
        '宽窄巷子', '大熊猫繁殖研究基地', '锦里古街', '武侯祠博物馆',
        '人民公园', '杜甫草堂', '东郊记忆', '春熙路', '文殊院', '青羊宫'
    ];
    const spotDescs = [
        '青砖灰瓦，老成都生活的缩影',
        '国宝熊猫的家园，萌萌哒',
        '巴蜀风情与美食的聚集地',
        '三国文化圣地，历史厚重',
        '市民休闲好去处，喝茶打牌',
        '诗圣故居，竹林清幽',
        '工业遗址改造的文创园区',
        '成都购物与地标中心',
        '古刹禅意，祈福纳祥',
        '道教名宫，安静祥和'
    ];
    const spotTagsPool = ['5A景区', '网红打卡', '亲子友好', '免费开放', '历史文化'];

    const foodNames = [
        '担担面', '龙抄手', '赵先生牛肉饼', '灯影牛肉',
        '甜皮鸭', '老成都火锅', '串串香', '三大炮', '龙抄手', '藕香斋素菜'
    ];
    const foodDescs = [
        '麻辣鲜香，经典小面',
        '皮薄馅大，汤鲜肉嫩',
        '酥脆多汁，老字号',
        '薄如灯影，麻辣鲜香',
        '色泽红亮，咸甜适中',
        '红油翻滚，麻辣过瘾',
        '串串麻辣，好吃不停',
        '糯米甜点，软糯香甜',
        '传统小吃，风味独特',
        '养生素菜，清淡可口'
    ];
    const foodTagsPool = ['必点', '老字号', '微辣', '人气推荐', '地道小吃'];

    const randomPick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    // 生成卡片数据对象数组
    const generateCards = (names, descs, tagsPool, count) => {
        const cards = [];
        for (let i = 0; i < count; i++) {
            const idx = randomInt(0, names.length - 1);
            const shuffledTags = [...tagsPool].sort(() => 0.5 - Math.random());
            const tagCount = randomInt(1, 2);
            const tags = shuffledTags.slice(0, tagCount);
            cards.push({
                id: i + 1,
                name: names[idx],
                desc: descs[idx],
                tags: tags,
                image: `https://via.placeholder.com/400x260/008B74/FFFFFF?text=${encodeURIComponent(names[idx])}`,
                hot: Math.random() > 0.7
            });
        }
        return cards;
    };

    // 渲染卡片：对象数组 + 模板字符串
    const renderCards = (container, cards) => {
        container.innerHTML = cards.map((card) => {
            const tagsHtml = card.tags.map((tag) =>
                `<span class="card-item__tag">${tag}</span>`
            ).join('');
            const hotTag = card.hot
                ? `<span class="card-item__tag" style="background: var(--color-accent); color: #fff;">HOT</span>`
                : '';

            return `
                <article class="card-item">
                    <div class="card-item__img">
                        <img src="${card.image}" alt="${card.name}" loading="lazy">
                        ${hotTag}
                    </div>
                    <div class="card-item__body">
                        <h3 class="card-item__title">${card.name}</h3>
                        <p class="card-item__desc">${card.desc}</p>
                    </div>
                    <div class="card-item__footer">
                        <div class="card-item__tags">
                            ${tagsHtml}
                        </div>
                        <button class="card-item__add" aria-label="加入行程 ${card.name}">+</button>
                    </div>
                </article>
            `;
        }).join('');

        // 页面加载时卡片依次淡入上浮（由 JS 设置 animation-delay）
        const cardItems = container.querySelectorAll('.card-item');
        cardItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
        });
    };

    // 初始化：随机生成 8~12 个景点与美食并渲染
    const initCards = () => {
        const spotCount = randomInt(8, 12);
        const foodCount = randomInt(8, 12);
        const spots = generateCards(spotNames, spotDescs, spotTagsPool, spotCount);
        const foods = generateCards(foodNames, foodDescs, foodTagsPool, foodCount);
        renderCards(spotsGrid, spots);
        renderCards(foodsGrid, foods);
    };

    initCards();
}

// ========== 2. 轮播图逻辑（新增，保留轮播功能） ==========
const slides = document.querySelectorAll('.banner__slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.banner__btn--prev');
const nextBtn = document.querySelector('.banner__btn--next');
const banner = document.querySelector('.banner');

let currentSlide = 0;
const slideCount = slides.length;
let timer = null;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('banner__slide--active', i === index);
    });
    dots.forEach((dot, i) => {
        dot.classList.toggle('dot--active', i === index);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slideCount;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    showSlide(currentSlide);
}

function startAutoPlay() {
    timer = setInterval(nextSlide, 4000);
}

function stopAutoPlay() {
    if (timer) clearInterval(timer);
}

// 绑定翻页按钮事件
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoPlay();
        startAutoPlay();
    });
}
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoPlay();
        startAutoPlay();
    });
}

// 绑定指示器点击事件
dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
        currentSlide = idx;
        showSlide(currentSlide);
        stopAutoPlay();
        startAutoPlay();
    });
});

// 鼠标悬停暂停，离开恢复
banner.addEventListener('mouseenter', stopAutoPlay);
banner.addEventListener('mouseleave', startAutoPlay);

// 启动自动轮播
startAutoPlay();

// ========== 3. 购物车/收藏角标交互（保留原有交互，适配新 class） ==========
const cartBadge = document.getElementById('cartBadge');
if (cartBadge) {
    cartBadge.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        cartBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartBadge.style.transform = 'scale(1)';
        }, 200);
    });
}

// 卡片“+”按钮点击反馈（保留原有加入购物车交互逻辑，改为加入行程）
document.addEventListener('click', (e) => {
    if (e.target && e.target.classList.contains('card-item__add')) {
        const btn = e.target;
        const original = btn.textContent;
        btn.textContent = '已加入';
        btn.style.backgroundColor = '#F27C38';
        setTimeout(() => {
            btn.textContent = original;
            btn.style.backgroundColor = '';
        }, 1000);
    }
});