/* ==========================================================
   商城首页 - 交互脚本
   实现轮播图自动播放 / 手动切换、小圆点同步、广告关闭
   ========================================================== */

(function () {
    const slides = document.querySelectorAll('.banner-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('bannerPrev');
    const nextBtn = document.getElementById('bannerNext');
    let currentIndex = 0;
    let timer = null;
    const slideCount = slides.length;
    const intervalTime = 4000;

    /* 切换到指定索引的轮播图 */
    function showSlide(index) {
        if (index < 0) index = slideCount - 1;
        if (index >= slideCount) index = 0;

        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        currentIndex = index;
    }

    /* 下一张 */
    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    /* 上一张 */
    function prevSlide() {
        showSlide(currentIndex - 1);
    }

    /* 自动播放 */
    function startAutoPlay() {
        timer = setInterval(nextSlide, intervalTime);
    }

    function stopAutoPlay() {
        clearInterval(timer);
    }

    /* 绑定按钮事件 */
    nextBtn.addEventListener('click', function (e) {
        e.preventDefault();
        nextSlide();
        stopAutoPlay();
        startAutoPlay();
    });

    prevBtn.addEventListener('click', function (e) {
        e.preventDefault();
        prevSlide();
        stopAutoPlay();
        startAutoPlay();
    });

    /* 绑定小圆点点击事件 */
    dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
            const idx = parseInt(this.getAttribute('data-index'), 10);
            showSlide(idx);
            stopAutoPlay();
            startAutoPlay();
        });
    });

    /* 鼠标悬停暂停，离开继续 */
    const banner = document.querySelector('.banner');
    if (banner) {
        banner.addEventListener('mouseenter', stopAutoPlay);
        banner.addEventListener('mouseleave', startAutoPlay);
    }

    /* 启动轮播 */
    startAutoPlay();

    /* ==================== 两侧悬浮广告关闭功能 ==================== */
    const closeLeft = document.getElementById('closeLeft');
    const closeRight = document.getElementById('closeRight');
    const sideAdLeft = document.querySelector('.side-ad-left');
    const sideAdRight = document.querySelector('.side-ad-right');

    if (closeLeft && sideAdLeft) {
        closeLeft.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            sideAdLeft.style.display = 'none';
        });
    }

    if (closeRight && sideAdRight) {
        closeRight.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            sideAdRight.style.display = 'none';
        });
    }
})();
