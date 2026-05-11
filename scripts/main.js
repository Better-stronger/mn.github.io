/**
 * 个人主页交互脚本
 * 功能：导航栏滚动效果、移动端菜单、滚动渐入动画、技能条动画
 */

(function () {
  'use strict';

  // ---------- 导航栏滚动阴影效果 ----------
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // ---------- 移动端菜单切换 ----------
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // 点击链接后关闭菜单
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // ---------- 滚动渐入动画（Intersection Observer） ----------
  const fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    fadeElements.forEach(function (el) {
      fadeObserver.observe(el);
    });
  } else {
    // 降级：直接显示
    fadeElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ---------- 技能条动画 ----------
  const skillFills = document.querySelectorAll('.skill-fill');

  if ('IntersectionObserver' in window && skillFills.length > 0) {
    const skillObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const targetWidth = entry.target.getAttribute('data-width');
            entry.target.style.width = targetWidth + '%';
            skillObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    skillFills.forEach(function (fill) {
      skillObserver.observe(fill);
    });
  } else {
    // 降级：直接填充
    skillFills.forEach(function (fill) {
      var targetWidth = fill.getAttribute('data-width');
      fill.style.width = targetWidth + '%';
    });
  }

  // ---------- 平滑滚动（为不支持 scroll-behavior 的浏览器提供降级） ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---------- 导航栏当前段落高亮 ----------
  var sections = document.querySelectorAll('section[id]');
  var navLinkItems = document.querySelectorAll('.nav-links a');

  function highlightCurrentSection() {
    var scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinkItems.forEach(function (link) {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + id) {
            link.style.color = 'var(--primary)';
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightCurrentSection, { passive: true });

  // 初始化
  handleNavbarScroll();
  highlightCurrentSection();
})();
