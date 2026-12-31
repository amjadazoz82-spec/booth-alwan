/* ==========================================================================
   بوث ألوان — Interactive Scripts
   ========================================================================== */

(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/9647889801882';

  const SERVICES_DATA = {
    photography: {
      num: '01',
      title: 'خدمات التصوير',
      accent: '#ff5e5b',
      image: './assets/photography.jpg',
      alt: 'إعداد استوديو تصوير احترافي بإضاءة دافئة وسماوية في بوث ألوان',
      desc: 'نوثّق لحظاتكم ومناسباتكم الخاصة والرسمية بعدسات احترافية وإضاءة استوديو متقنة، لنقدّم لكم صوراً تحفظ جمال الذكرى بأدق تفاصيلها.',
      highlights: [
        'تصوير المناسبات والحفلات والتخرّج',
        'جلسات تصوير شخصية وعائلية وإعلانية',
        'تنفيذ بوثات التصوير الفوري للفعاليات',
        'تعديل لوني وإخراج فني عالي الدقة'
      ]
    },
    advertising: {
      num: '02',
      title: 'الإعلان الضوئي والرقمي',
      accent: '#22c3c8',
      image: './assets/advertising.jpg',
      alt: 'لافتات إعلان ضوئي ورقمي حديثة بألوان متناغمة على واجهة داكنة',
      desc: 'نبرز حضور علامتكم التجارية بحلول إعلانية ضوئية ورقمية عصرية تجذب الأنظار وتمنح واجهتكم ومحتواكم هوية بصرية لا تُنسى.',
      highlights: [
        'تصميم وتنفيذ اللوحات الضوئية والحروف البارزة',
        'حلول العرض الرقمي والشاشات الإعلانية',
        'تصميم الهويات البصرية ومحتوى التواصل الاجتماعي',
        'تنسيق وتجهيز واجهات المحلات والأجنحة'
      ]
    },
    printing: {
      num: '03',
      title: 'خدمات الطباعة',
      accent: '#f4b942',
      image: './assets/printing.jpg',
      alt: 'مطبوعات فاخرة وعينات ألوان طباعية وكروت عمل على طاولة داكنة',
      desc: 'دقة ألوان عالية وخامات ورقية فاخرة لمختلف احتياجاتكم التجارية والشخصية، من المطبوعات اليومية حتى التصاميم الخاصة بالمناسبات.',
      highlights: [
        'طباعة الكروت الشخصية والبروشورات والفلايرات',
        'طباعة البوسترات واللوحات واللافتات بمقاسات متنوعة',
        'مطبوعات المناسبات والدعوات والتغليف المخصص',
        'ثبات ودقة عالية في تدرجات الألوان'
      ]
    },
    stationery: {
      num: '04',
      title: 'القرطاسية',
      accent: '#29bf89',
      image: './assets/stationery.jpg',
      alt: 'تشكيلة قرطاسية عصرية ودفاتر فاخرة وأقلام مرتبة بعناية',
      desc: 'نوفر تشكيلة منتقاة من القرطاسية المدرسية والمكتبية واللوازم الفنية التي تجمع بين الجودة العالية والتصميم الأنيق.',
      highlights: [
        'مستلزمات مكتبية وإدارية للشركات والمؤسسات',
        'قرطاسية مدرسية وجامعية متنوعة ومتميزة',
        'أدوات الرسم والتصميم والأشغال الفنية',
        'إمكانية تجهيز أطقم قرطاسية خاصة بالفعاليات'
      ]
    },
    gifts: {
      num: '05',
      title: 'الهدايا',
      accent: '#f27059',
      image: './assets/gifts.svg',
      alt: 'صناديق هدايا أنيقة مغلفة بأشرطة ساتان زاهية في بوث ألوان',
      desc: 'نصمم ونجهّز هدايا استثنائية وتغليفاً فاخراً يليق بمناسباتكم السعيدة، مع لمسات شخصية تضيف بهجة وألواناً لكل إهداء.',
      highlights: [
        'هدايا مخصصة وتجهيز صناديق المناسبات',
        'تغليف فاخر وتنسيق ألوان وأشرطة متناغمة',
        'بطاقات إهداء مصممة ومطبوعة حسب الطلب',
        'توزيعات وتذكارات للمناسبات والفعاليات'
      ]
    },
    events: {
      num: '06',
      title: 'تنفيذ وإدارة الندوات والفعاليات والأنشطة المختلفة',
      accent: '#45b7d1',
      image: './assets/events.jpg',
      alt: 'قاعة ندوات وفعاليات مجهزة بإضاءة معمارية وتنسيق احترافي',
      desc: 'نتولى التخطيط والتنفيذ والإدارة الكاملة للندوات والمؤتمرات والأنشطة الثقافية والمجتمعية بأعلى معايير التنظيم والتصميم البصري.',
      highlights: [
        'تخطيط وتنظيم الندوات والملتقيات والمؤتمرات',
        'تجهيز الديكور والمنصات والهوية البصرية للفعالية',
        'تنسيق الإضاءة والتصوير والتغطية الإعلامية',
        'إدارة ميدانية متكاملة من التحضير حتى الختام'
      ]
    }
  };

  /* ---------- Sticky Header Scroll State ---------- */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile Menu Toggle ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  const setMenuOpen = (open) => {
    mobileNav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    menuIconOpen.style.display = open ? 'none' : 'block';
    menuIconClose.style.display = open ? 'block' : 'none';
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('open');
    setMenuOpen(!isOpen);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  /* ---------- Reveal on Scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- Toast Notification ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (message) => {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  };

  /* ---------- Copy Phone & Address Buttons ---------- */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-copy-label') || 'النص';
      try {
        await navigator.clipboard.writeText(text);
        showToast(`تم نسخ ${label} بنجاح`);
      } catch {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
        showToast(`تم نسخ ${label} بنجاح`);
      }
    });
  });

  /* ---------- Service Quick-View Modal ---------- */
  const modal = document.getElementById('service-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalNum = document.getElementById('modal-num');
  const modalDot = document.getElementById('modal-dot');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalList = document.getElementById('modal-list');
  const modalWaBtn = document.getElementById('modal-wa-btn');
  let lastFocusedEl = null;

  const openModal = (serviceId) => {
    const data = SERVICES_DATA[serviceId];
    if (!data) return;

    lastFocusedEl = document.activeElement;
    modalImg.src = data.image;
    modalImg.alt = data.alt;
    modalNum.textContent = `خدمة ${data.num}`;
    modalDot.style.background = data.accent;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalList.style.setProperty('--modal-accent', data.accent);
    modalList.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join('');

    const waText = encodeURIComponent(`مرحباً بوث ألوان، أود الاستفسار عن خدمة: ${data.title}`);
    modalWaBtn.href = `${WA_BASE}?text=${waText}`;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  };

  document.querySelectorAll('[data-service-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openModal(trigger.getAttribute('data-service-open'));
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal.classList.contains('open')) closeModal();
      if (mobileNav.classList.contains('open')) setMenuOpen(false);
    }
  });
})();
