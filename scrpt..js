
let lastScroll = 0;

window.addEventListener('scroll', () => {

    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        header.style.background = 'rgba(0,0,0,0.9)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.5)';
    } else {
        header.style.background = 'transparent';
        header.style.boxShadow = 'none';
    }

    if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
});

document.querySelectorAll('.header__link, .footer-link').forEach(link => {

    link.addEventListener('click', function (e) {

        e.preventDefault();

        const text = this.textContent.toLowerCase().trim();

        let target = null;

        if (text === 'iphone') {
            target = document.querySelector('.iphone');
        }

        if (text === 'ipad') {
            target = document.querySelector('.airpods-texnik');
        }

        if (text === 'imac') {
            target = document.querySelector('.woon-airpods');
        }

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});

const icons = document.querySelectorAll('.header-user');

icons.forEach(icon => {

    icon.style.transition = '0.3s';

    icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'scale(1.2)';
    });

    icon.addEventListener('mouseleave', () => {
        icon.style.transform = 'scale(1)';
    });

});



const cards = document.querySelectorAll('.wrapper-iphone');

cards.forEach(card => {

    card.style.transition =
        'transform 0.2s ease, box-shadow 0.3s ease';

    card.addEventListener('mousemove', (e) => {

        const rect = card.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        card.style.transform =
            `perspective(1000px)
             rotateX(${y * -10}deg)
             rotateY(${x * 10}deg)
             translateY(-10px)`;

        card.style.boxShadow =
            '0 20px 40px rgba(0,0,0,0.3)';
    });

    card.addEventListener('mouseleave', () => {

        card.style.transform =
            'perspective(1000px) rotateX(0) rotateY(0)';

        card.style.boxShadow = 'none';
    });

});

function showToast(message) {

    const toast = document.createElement('div');

    toast.innerText = message;

    toast.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: #0071e3;
        color: white;
        padding: 12px 25px;
        border-radius: 10px;
        z-index: 9999;
        transform: translateX(200%);
        transition: 0.5s;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);

    setTimeout(() => {

        toast.style.transform = 'translateX(200%)';

        setTimeout(() => {
            toast.remove();
        }, 500);

    }, 2500);
}

const buttons = document.querySelectorAll(
    '.big__button, .iphone__button'
);

buttons.forEach(btn => {

    btn.addEventListener('click', () => {

        if (confirm("Apple rasmiy saytiga o'tasizmi?")) {

            window.open(
                'https://www.apple.com',
                '_blank'
            );

        }

    });

});


const shopIcon = document.querySelector('.icon');

if (shopIcon) {

    shopIcon.addEventListener('click', () => {
        showToast("Mahsulot savatchaga qo'shildi!");
    });

}

document.querySelectorAll(
'.texnik__airpods-img, .texnik__airpods-img1'
).forEach(img => {

    img.addEventListener('click', () => {

        img.style.transition = '0.5s';

        img.style.transform =
            'scale(1.1) rotate(5deg)';

        setTimeout(() => {

            img.style.transform =
                'scale(1) rotate(0deg)';

        }, 500);

    });
});

const reveal = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = '1';
            entry.target.style.transform =
                'translateY(0)';

        }

    });

});


document.querySelectorAll(
'.texnik-text, .texnik-text1, .woon-text, .woon-text1, .wrapper-iphone'
).forEach(el => {

    el.style.opacity = '0';

    el.style.transform =
        'translateY(40px)';

    el.style.transition =
        'all 0.8s ease';

    reveal.observe(el);

});