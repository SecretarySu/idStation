// 轮播图功能
function initBannerSlider() {
    const slider = document.querySelector('.banner-slider');
    const items = document.querySelectorAll('.banner-item');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentIndex = 0;
    const totalItems = items.length;

    function updateSlider() {
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateSlider();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalItems;
        updateSlider();
    });

    // 自动轮播
    setInterval(() => {
        currentIndex = (currentIndex + 1) % totalItems;
        updateSlider();
    }, 5000);
}

// 客户评价轮播
function initTestimonialsSlider() {
    const slider = document.querySelector('.testimonials-slider');
    const items = document.querySelectorAll('.testimonial-item');
    let currentIndex = 0;
    const totalItems = items.length;

    function updateSlider() {
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    // 自动轮播
    setInterval(() => {
        currentIndex = (currentIndex + 1) % totalItems;
        updateSlider();
    }, 4000);
}

// 购物车功能
function initCartFunctionality() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    let cartCount = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            cartCount++;
            updateCartCount();
            showAddToCartMessage();
        });
    });

    function updateCartCount() {
        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            // 移除旧的计数
            const existingCount = cartIcon.querySelector('.cart-count');
            if (existingCount) {
                existingCount.remove();
            }
            
            // 添加新的计数
            const countElement = document.createElement('span');
            countElement.className = 'cart-count';
            countElement.textContent = cartCount;
            cartIcon.appendChild(countElement);
        }
    }

    function showAddToCartMessage() {
        // 创建提示消息
        const message = document.createElement('div');
        message.className = 'add-to-cart-message';
        message.textContent = '已添加到购物车';
        message.style.position = 'fixed';
        message.style.top = '20px';
        message.style.right = '20px';
        message.style.backgroundColor = '#8B4513';
        message.style.color = '#fff';
        message.style.padding = '10px 20px';
        message.style.borderRadius = '4px';
        message.style.zIndex = '10000';
        message.style.animation = 'slideIn 0.3s ease';
        
        document.body.appendChild(message);
        
        // 3秒后移除消息
        setTimeout(() => {
            message.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                message.remove();
            }, 300);
        }, 3000);
    }
}

// 导航菜单响应式处理
function initResponsiveNav() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'flex';
        }
    }

    menuToggle.addEventListener('click', () => {
        if (navMenu.style.display === 'none' || navMenu.style.display === '') {
            navMenu.style.display = 'flex';
            navMenu.classList.add('active');
        } else {
            navMenu.style.display = 'none';
            navMenu.classList.remove('active');
        }
    });

    window.addEventListener('resize', checkScreenSize);
    checkScreenSize();
}

// 订阅表单处理
function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email) {
                // 模拟订阅成功
                showSubscriptionMessage();
                emailInput.value = '';
            }
        });
    }

    function showSubscriptionMessage() {
        const message = document.createElement('div');
        message.className = 'subscription-message';
        message.textContent = '订阅成功！感谢您的关注。';
        message.style.position = 'fixed';
        message.style.top = '20px';
        message.style.right = '20px';
        message.style.backgroundColor = '#4CAF50';
        message.style.color = '#fff';
        message.style.padding = '10px 20px';
        message.style.borderRadius = '4px';
        message.style.zIndex = '10000';
        message.style.animation = 'slideIn 0.3s ease';
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                message.remove();
            }, 300);
        }, 3000);
    }
}

// 搜索功能
function initSearchFunctionality() {
    const searchBox = document.querySelector('.search-box');
    if (searchBox) {
        const input = searchBox.querySelector('input');
        const button = searchBox.querySelector('button');
        
        button.addEventListener('click', () => {
            performSearch();
        });
        
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    function performSearch() {
        const input = document.querySelector('.search-box input');
        const searchTerm = input.value.trim();
        
        if (searchTerm) {
            // 模拟搜索结果
            alert(`搜索: ${searchTerm}`);
            // 实际项目中这里会跳转到搜索结果页
        }
    }
}

// 产品卡片悬停效果
function initProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// 平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 页面加载动画
function initPageLoadAnimation() {
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
}

// 添加动画样式
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .cart-count {
            position: absolute;
            top: -10px;
            right: -10px;
            background-color: #8B4513;
            color: #fff;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            font-size: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .user-icon, .cart-icon {
            position: relative;
        }
    `;
    document.head.appendChild(style);
}

// 初始化所有功能
function initAll() {
    initBannerSlider();
    initTestimonialsSlider();
    initCartFunctionality();
    initResponsiveNav();
    initNewsletterForm();
    initSearchFunctionality();
    initProductCards();
    initSmoothScroll();
    initPageLoadAnimation();
    addAnimationStyles();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initAll);