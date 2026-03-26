/* ============================================================
   INSOLENCE — script.js
   ============================================================ */

/* ---------- NAVBAR SCROLL ---------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ---------- REVEAL ON SCROLL ---------- */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), Number(delay));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => observer.observe(el));

/* ---------- BACK TO TOP ---------- */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 600);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- PRODUCT IMAGE SWITCH ---------- */
function switchImg(thumb) {
  const main = document.getElementById('mainProductImg');
  if (!main) return;
  // Swap src
  const newSrc = thumb.src.replace('w=300', 'w=900');
  main.style.opacity = '0';
  main.style.transform = 'scale(1.03)';
  setTimeout(() => {
    main.src = newSrc;
    main.style.transition = 'opacity .4s ease, transform .5s ease';
    main.style.opacity = '1';
    main.style.transform = 'scale(1)';
  }, 250);
  document.querySelectorAll('.product-thumbs img').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

/* ---------- SIZE BUTTONS ---------- */
document.querySelectorAll('.size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.size-grid').querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

/* ---------- SWATCH BUTTONS ---------- */
document.querySelectorAll('.swatch').forEach(sw => {
  sw.addEventListener('click', () => {
    sw.closest('.swatch-grid').querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    sw.classList.add('active');
  });
});

/* ---------- ACCORDION ---------- */
document.querySelectorAll('.acc-head').forEach(btn => {
  btn.addEventListener('click', () => {
    const body = btn.nextElementSibling;
    const isOpen = body.classList.contains('open');
    // Close all
    document.querySelectorAll('.acc-body').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('.acc-head').forEach(h => h.classList.remove('open'));
    // Open clicked
    if (!isOpen) {
      body.classList.add('open');
      btn.classList.add('open');
    }
  });
});

/* ---------- SHOP FILTER ---------- */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.shop-card').forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInShop .45s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ---------- ADD TO BAG BUTTON ---------- */
const addCartBtn = document.querySelector('.btn-add-cart');
if (addCartBtn) {
  addCartBtn.addEventListener('click', () => {
    const orig = addCartBtn.textContent;
    addCartBtn.textContent = '✓ Added to Bag';
    addCartBtn.style.background = '#4a7c59';
    setTimeout(() => {
      addCartBtn.textContent = orig;
      addCartBtn.style.background = '';
    }, 2000);
  });
}

/* ---------- CART QTY ---------- */
document.querySelectorAll('.cart-qty').forEach(wrap => {
  const minus = wrap.querySelector('button:first-child');
  const plus  = wrap.querySelector('button:last-child');
  const count = wrap.querySelector('span');
  minus.addEventListener('click', () => {
    const v = parseInt(count.textContent);
    if (v > 1) count.textContent = v - 1;
  });
  plus.addEventListener('click', () => {
    count.textContent = parseInt(count.textContent) + 1;
  });
});

/* ---------- CART REMOVE ---------- */
document.querySelectorAll('.cart-remove').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.cart-item');
    item.style.transition = 'opacity .4s, transform .4s';
    item.style.opacity = '0';
    item.style.transform = 'translateX(20px)';
    setTimeout(() => item.remove(), 420);
  });
});

/* ---------- NEWSLETTER ---------- */
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  const input = newsletterForm.querySelector('input');
  const sub   = newsletterForm.querySelector('button');
  sub.addEventListener('click', () => {
    if (!input.value.includes('@')) {
      input.style.borderBottom = '1px solid #c9908a';
      return;
    }
    sub.textContent = 'Thank you ♡';
    sub.style.background = '#4a7c59';
    input.value = '';
    setTimeout(() => {
      sub.textContent = 'Subscribe';
      sub.style.background = '';
    }, 3000);
  });
}

/* ---------- SMOOTH PARALLAX HERO ---------- */
const heroImg = document.querySelector('.hero-img');
if (heroImg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroImg.style.transform = `scale(1) translateY(${y * 0.22}px)`;
    }
  }, { passive: true });
}

/* ---------- CSS FADE-IN KEYFRAME FOR FILTER ---------- */
const style = document.createElement('style');
style.textContent = `
@keyframes fadeInShop {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(style);
