/* ============================================
   AI DevStudio - Portfolio Website Scripts
   Pure JS, Zero Dependencies
   ============================================ */

(function () {
  'use strict';

  // --- DOM References ---
  const navbar = document.getElementById('navbar');
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');
  const backToTop = document.getElementById('backToTop');
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  const projectModal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalBody = document.getElementById('modalBody');
  const heroParticles = document.getElementById('heroParticles');

  // --- Project Data ---
  const projects = [
    {
      title: '企业官网全栈开发',
      desc: '为一家科技公司打造的现代化品牌官网。采用响应式设计，确保在任何设备上都有出色的浏览体验。集成了 CMS 内容管理系统，让客户可以自主更新网站内容，降低维护成本。',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'MongoDB', 'CMS'],
      features: [
        '响应式自适应布局',
        '多语言国际化支持',
        'SEO 深度优化',
        'CMS 后台管理',
        'SSL 安全部署',
        '性能优化 (LCP < 2s)',
        '无障碍访问支持',
        'CDN 全球加速'
      ],
      result: '网站上线后，客户询盘量提升 40%，页面加载速度在 Google PageSpeed 评分达 95+。'
    },
    {
      title: 'AI 智能客服系统',
      desc: '基于大语言模型搭建的企业级智能客服系统。支持多轮对话、上下文理解、知识库精准检索，能自动处理 80% 以上的常见咨询问题，大幅降低人工客服压力。',
      tech: ['Python', 'LangChain', 'Claude API', 'RAG', 'Vector DB', 'FastAPI'],
      features: [
        '多轮对话上下文理解',
        '企业知识库 RAG 检索',
        '工单自动流转系统',
        '对话质量评估',
        '自动学习与优化',
        'API 接口对接',
        '数据统计分析面板',
        '7×24 小时无间断服务'
      ],
      result: '部署后客服响应时间从平均 5 分钟降至 3 秒，客户满意度提升 35%，人力成本节省 60%。'
    },
    {
      title: '电商小程序',
      desc: '微信小程序电商平台，涵盖完整的购物流程。从商品浏览、购物车管理到在线支付、订单跟踪，所有功能一应俱全。后台管理系统支持商品、订单、营销活动的全面管理。',
      tech: ['微信小程序', '云开发', 'Node.js', '微信支付', 'uni-app'],
      features: [
        '商品分类与搜索',
        '购物车与结算',
        '微信支付集成',
        '订单全流程管理',
        '优惠券与促销系统',
        '用户会员体系',
        '物流跟踪对接',
        '后台数据看板'
      ],
      result: '小程序上线首月活跃用户突破 2000+，月均 GMV 达 15 万元，复购率 28%。'
    },
    {
      title: '数据可视化看板',
      desc: '企业运营数据实时监控看板。集成多个业务数据源，通过直观的图表和仪表盘，帮助管理层快速掌握业务运营状况，辅助决策。支持自动生成日报/周报。',
      tech: ['JavaScript', 'ECharts', 'Node.js', 'MySQL', 'WebSocket', 'REST API'],
      features: [
        '多数据源实时接入',
        '自定义图表组件',
        'WebSocket 实时推送',
        '自动报告生成',
        '数据导出 (Excel/PDF)',
        '权限分级管理',
        '移动端适配',
        '历史数据对比分析'
      ],
      result: '帮助客户将数据分析效率提升 70%，管理决策响应时间缩短 50%。'
    }
  ];

  // --- Initialize ---
  function init() {
    createParticles();
    setupNavbar();
    setupScrollAnimations();
    setupCounterAnimation();
    setupProjectModal();
    setupContactForm();
    setupBackToTop();
    setupSmoothScroll();
  }

  // --- Particles ---
  function createParticles() {
    if (!heroParticles) return;
    var count = window.innerWidth < 768 ? 20 : 40;
    for (var i = 0; i < count; i++) {
      var particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      particle.style.width = particle.style.height = (Math.random() * 3 + 1) + 'px';
      var hue = Math.random() > 0.5 ? '220' : '270';
      particle.style.background = 'hsla(' + hue + ', 70%, 60%, ' + (Math.random() * 0.5 + 0.2) + ')';
      heroParticles.appendChild(particle);
    }
  }

  // --- Navbar ---
  function setupNavbar() {
    // Scroll effect
    var lastScrollY = 0;
    window.addEventListener('scroll', function () {
      var scrollY = window.pageYOffset;
      if (scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      lastScrollY = scrollY;
    }, { passive: true });

    // Mobile toggle
    if (navToggle) {
      navToggle.addEventListener('click', function () {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
      });
    }

    // Close menu on link click
    var navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // --- Scroll Animations (custom AOS) ---
  function setupScrollAnimations() {
    var elements = document.querySelectorAll('[data-aos]');
    if (!elements.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    elements.forEach(function (el, index) {
      el.style.transitionDelay = (index % 3) * 0.1 + 's';
      observer.observe(el);
    });
  }

  // --- Counter Animation ---
  function setupCounterAnimation() {
    var statNums = document.querySelectorAll('.stat-num[data-target]');
    if (!statNums.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNums.forEach(function (el) {
      observer.observe(el);
    });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    var duration = 1500;
    var start = 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutCubic
      var ease = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(ease * target);
      el.textContent = current;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  // --- Project Modal ---
  function setupProjectModal() {
    var viewBtns = document.querySelectorAll('.btn-view');
    viewBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var index = parseInt(btn.getAttribute('data-project'), 10);
        openProjectModal(index);
      });
    });

    if (modalClose) {
      modalClose.addEventListener('click', closeProjectModal);
    }

    if (projectModal) {
      projectModal.addEventListener('click', function (e) {
        if (e.target === projectModal) {
          closeProjectModal();
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeProjectModal();
      }
    });
  }

  function openProjectModal(index) {
    var project = projects[index];
    if (!project) return;

    var techHtml = project.tech.map(function (t) {
      return '<span>' + t + '</span>';
    }).join('');

    var featuresHtml = project.features.map(function (f) {
      return '<li>' + f + '</li>';
    }).join('');

    modalBody.innerHTML =
      '<h3>' + project.title + '</h3>' +
      '<p class="modal-desc">' + project.desc + '</p>' +
      '<div class="modal-section">' +
        '<h4>技术栈</h4>' +
        '<div class="modal-tech-tags">' + techHtml + '</div>' +
      '</div>' +
      '<div class="modal-section">' +
        '<h4>核心功能</h4>' +
        '<ul class="modal-features">' + featuresHtml + '</ul>' +
      '</div>' +
      '<div class="modal-section">' +
        '<h4>项目成果</h4>' +
        '<p class="modal-desc">' + project.result + '</p>' +
      '</div>';

    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // --- Contact Form ---
  function setupContactForm() {
    if (!contactForm) return;

    // Check if user just returned from successful submission
    if (window.location.search.indexOf('submitted=true') !== -1) {
      // Clean up URL
      window.history.replaceState({}, '', window.location.pathname);
      // Scroll to contact section and show toast
      setTimeout(function () {
        var contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
        showToast();
      }, 500);
    }

    // Form submits naturally via POST to FormSubmit.co
    // Add a loading state on submit button
    contactForm.addEventListener('submit', function () {
      var btn = contactForm.querySelector('button[type="submit"]');
      if (btn) {
        btn.textContent = '提交中...';
        btn.disabled = true;
      }
    });
  }

  function showToast() {
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(function () {
      toast.classList.remove('show');
    }, 3000);
  }

  // --- Back to Top ---
  function setupBackToTop() {
    if (!backToTop) return;

    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 600) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Smooth Scroll ---
  function setupSmoothScroll() {
    var links = document.querySelectorAll('a[href^="#"]');
    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (href === '#') return;
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          var offset = navbar.offsetHeight;
          var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  }

  // --- Start ---
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
