(function () {
  'use strict';

  var STORAGE_KEY = 'sanrio_favorites';
  var DEFAULT_FAVORITES = ['hello-kitty', 'my-melody', 'kuromi', 'cinnamoroll', 'pompompurin'];

  var TAB_PAGES = {
    home: 'home.html',
    characters: 'characters.html',
    favorites: 'favorites.html',
    profile: 'profile.html'
  };

  var CHARACTERS = {
    'hello-kitty': {
      id: 'hello-kitty',
      name: 'Hello Kitty',
      nameCn: '凯蒂猫',
      nameJp: 'ハローキティ',
      year: '1974',
      image: 'https://images.unsplash.com/photo-1574158622682-e40eeed99830?w=800&q=80',
      thumb: 'https://images.unsplash.com/photo-1574158622682-e40eeed99830?w=400&q=80',
      desc: '来自英国伦敦的白色小猫，三丽鸥最受欢迎的角色',
      intro: 'Hello Kitty 是一只来自英国伦敦郊区的白色小猫，生日是11月27日。她性格开朗、善良友好，喜欢烘焙和交朋友。左耳戴着母亲送的红色蝴蝶结，是她最标志性的装饰。',
      tags: ['温柔可爱', '1974年诞生', '英国伦敦'],
      traits: ['开朗乐观', '善良体贴', '热爱烘焙', '喜欢交朋友'],
      stats: { age: '51', height: '5', weight: '3' }
    },
    'my-melody': {
      id: 'my-melody',
      name: 'My Melody',
      nameCn: '美乐蒂',
      nameJp: 'マイメロディ',
      year: '1975',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&q=80',
      thumb: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80',
      desc: '戴着粉色兜帽的温柔小兔，住在森林里',
      intro: 'My Melody 是一只戴着粉色兜帽的白色小兔子，住在马里兰森林。她善良温柔，喜欢烤饼干，最好的朋友是 Flat。',
      tags: ['善良甜美', '1975年诞生', '马里兰森林'],
      traits: ['温柔体贴', '热爱烘焙', '善解人意', '乐观开朗'],
      stats: { age: '50', height: '4', weight: '2' }
    },
    'kuromi': {
      id: 'kuromi',
      name: 'Kuromi',
      nameCn: '库洛米',
      nameJp: 'クロミ',
      year: '2005',
      image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=800&q=80',
      thumb: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&q=80',
      desc: '黑色头巾的酷女孩，美乐蒂的好朋友',
      intro: 'Kuromi 是一个看似叛逆但内心善良的女孩，头戴黑色头巾，尾巴上系着粉色骷髅。她是 My Melody 的好朋友，喜欢写日记。',
      tags: ['酷飒个性', '2005年诞生', '马里兰森林'],
      traits: ['外表酷飒', '内心柔软', '爱写日记', '重情义'],
      stats: { age: '20', height: '4', weight: '2' }
    },
    'cinnamoroll': {
      id: 'cinnamoroll',
      name: 'Cinnamoroll',
      nameCn: '玉桂狗',
      nameJp: 'シナモロール',
      year: '2001',
      image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&q=80',
      thumb: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80',
      desc: '白色大耳小狗，能用耳朵在空中飞翔',
      intro: 'Cinnamoroll 是一只白色的大耳小狗，出生在某天的云端。他性格腼腆但善良，用大耳朵在空中飞翔，喜欢在 Cafe Cinnamon 帮忙。',
      tags: ['梦幻治愈', '2001年诞生', '云端出生'],
      traits: ['腼腆可爱', '善良友好', '乐于助人', '喜欢飞翔'],
      stats: { age: '24', height: '5', weight: '3' }
    },
    'pompompurin': {
      id: 'pompompurin',
      name: 'Pompompurin',
      nameCn: '布丁狗',
      nameJp: 'ポムポムプリン',
      year: '1996',
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&q=80',
      thumb: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80',
      desc: '金毛猎犬，喜欢喝牛奶和睡觉',
      intro: 'Pompompurin 是一只金毛猎犬，戴着棕色贝雷帽。他性格慵懒憨厚，最喜欢喝牛奶、睡觉和与朋友一起玩耍。',
      tags: ['慵懒憨厚', '1996年诞生', '日本'],
      traits: ['慵懒可爱', '憨厚老实', '爱吃爱睡', '友善温和'],
      stats: { age: '29', height: '5', weight: '4' }
    },
    'keroppi': {
      id: 'keroppi',
      name: 'Keroppi',
      nameCn: '大眼蛙',
      nameJp: 'けろけろけろっぴ',
      year: '1988',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&q=80',
      thumb: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80',
      desc: '住在 Donut Pond 的活泼青蛙',
      intro: 'Keroppi 是一只大眼睛的绿色青蛙，住在 Donut Pond。他性格开朗活泼，喜欢游泳和打棒球，是池塘里最受欢迎的角色。',
      tags: ['活泼阳光', '1988年诞生', 'Donut Pond'],
      traits: ['活泼开朗', '热爱运动', '友善热情', '团队精神'],
      stats: { age: '37', height: '4', weight: '2' }
    }
  };

  function getFavorites() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_FAVORITES));
        return DEFAULT_FAVORITES.slice();
      }
      return JSON.parse(stored);
    } catch (e) {
      return DEFAULT_FAVORITES.slice();
    }
  }

  function saveFavorites(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    updateFavoriteCount();
  }

  function isFavorite(id) {
    return getFavorites().indexOf(id) !== -1;
  }

  function toggleFavorite(id) {
    var list = getFavorites();
    var index = list.indexOf(id);
    if (index === -1) {
      list.push(id);
    } else {
      list.splice(index, 1);
    }
    saveFavorites(list);
    return list.indexOf(id) !== -1;
  }

  function updateFavoriteCount() {
    var count = getFavorites().length;
    document.querySelectorAll('[data-favorite-count]').forEach(function (el) {
      el.textContent = count;
    });
    var subtitle = document.querySelector('[data-favorites-subtitle]');
    if (subtitle) {
      subtitle.textContent = '已收藏 ' + count + ' 位角色';
    }
  }

  function setFavoriteButtonState(btn, favorited) {
    var icon = btn.querySelector('i');
    if (!icon) return;
    if (favorited) {
      icon.className = 'fas fa-heart';
      btn.classList.add('is-favorited');
      btn.classList.remove('text-gray-300');
      if (!btn.classList.contains('btn-secondary')) {
        btn.classList.add('text-pink-400');
      }
    } else {
      icon.className = 'far fa-heart';
      btn.classList.remove('is-favorited', 'text-pink-400');
      if (!btn.classList.contains('btn-secondary')) {
        btn.classList.add('text-gray-300');
      }
    }
    if (btn.classList.contains('btn-secondary')) {
      btn.innerHTML = favorited
        ? '<i class="fas fa-heart"></i> 已收藏'
        : '<i class="far fa-heart"></i> 收藏';
      if (favorited) btn.classList.add('is-favorited');
    }
  }

  function syncAllFavoriteButtons() {
    document.querySelectorAll('[data-favorite-id]').forEach(function (btn) {
      var id = btn.getAttribute('data-favorite-id');
      setFavoriteButtonState(btn, isFavorite(id));
    });
  }

  function initTabNav() {
    var currentPage = document.body.getAttribute('data-page');
    var tabBar = document.querySelector('[data-tab-nav]');
    if (!tabBar) return;

    tabBar.querySelectorAll('.tab-item').forEach(function (tab) {
      var tabKey = tab.getAttribute('data-tab');
      if (tabKey === currentPage) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }

      tab.addEventListener('click', function (e) {
        e.preventDefault();
        var href = tab.getAttribute('href');
        if (!href || tab.classList.contains('active')) return;
        window.location.href = href;
      });
    });
  }

  function handleFavoriteClick(btn) {
    var id = btn.getAttribute('data-favorite-id');
    var favorited = toggleFavorite(id);
    setFavoriteButtonState(btn, favorited);
    syncAllFavoriteButtons();

    var card = btn.closest('[data-favorite-card]');
    if (card && !favorited) {
      card.style.transition = 'opacity 0.25s, transform 0.25s';
      card.style.opacity = '0';
      card.style.transform = 'scale(0.95)';
      setTimeout(function () {
        card.remove();
        updateFavoriteCount();
        var container = document.querySelector('[data-favorites-list]');
        if (container && !container.children.length) {
          container.innerHTML = '<p class="text-center text-gray-400 text-sm py-12">还没有收藏角色<br><span class="text-pink-400 interactive-link" data-nav="characters.html">去角色页看看吧</span></p>';
        }
      }, 250);
    }
  }

  function initClickDelegation() {
    document.body.addEventListener('click', function (e) {
      var favoriteBtn = e.target.closest('[data-favorite-id]');
      if (favoriteBtn) {
        e.preventDefault();
        e.stopPropagation();
        handleFavoriteClick(favoriteBtn);
        return;
      }

      var navEl = e.target.closest('[data-nav]');
      if (navEl) {
        e.preventDefault();
        window.location.href = navEl.getAttribute('data-nav');
        return;
      }

      var charCard = e.target.closest('[data-character-id]');
      if (charCard) {
        var id = charCard.getAttribute('data-character-id');
        window.location.href = 'character-detail.html?id=' + encodeURIComponent(id);
      }
    });
  }

  function initFavoriteButtons() {
    syncAllFavoriteButtons();
  }

  function initDetailPage() {
    if (document.body.getAttribute('data-page') !== 'detail') return;

    var params = new URLSearchParams(window.location.search);
    var id = params.get('id') || 'hello-kitty';
    var char = CHARACTERS[id] || CHARACTERS['hello-kitty'];

    document.title = char.name + ' - 三丽鸥家族';

    var heroImg = document.querySelector('[data-detail="hero"]');
    var avatarImg = document.querySelector('[data-detail="avatar"]');
    if (heroImg) { heroImg.src = char.image; heroImg.alt = char.name; }
    if (avatarImg) { avatarImg.src = char.thumb; avatarImg.alt = char.name; }

    setText('[data-detail="name"]', char.name);
    setText('[data-detail="subtitle"]', char.nameCn + ' · ' + char.nameJp);

    var tagsEl = document.querySelector('[data-detail="tags"]');
    if (tagsEl) {
      tagsEl.innerHTML = char.tags.map(function (tag, i) {
        var colors = ['badge-pink', 'badge-yellow', 'badge-blue'];
        return '<span class="badge ' + colors[i % colors.length] + '">' + tag + '</span>';
      }).join('');
    }

    setText('[data-detail="age"]', char.stats.age);
    setText('[data-detail="height"]', char.stats.height);
    setText('[data-detail="weight"]', char.stats.weight);
    setText('[data-detail="intro"]', char.intro);

    var traitsEl = document.querySelector('[data-detail="traits"]');
    if (traitsEl) {
      var traitColors = ['bg-pink-50 text-pink-500', 'bg-purple-50 text-purple-500', 'bg-blue-50 text-blue-500', 'bg-yellow-50 text-yellow-600'];
      traitsEl.innerHTML = char.traits.map(function (trait, i) {
        return '<span class="px-3 py-1.5 ' + traitColors[i % traitColors.length] + ' rounded-full text-xs font-medium">' + trait + '</span>';
      }).join('');
    }

    document.querySelectorAll('[data-favorite-id]').forEach(function (btn) {
      btn.setAttribute('data-favorite-id', char.id);
    });
    syncAllFavoriteButtons();
  }

  function setText(selector, text) {
    var el = document.querySelector(selector);
    if (el) el.textContent = text;
  }

  function initBackButtons() {
    document.querySelectorAll('[data-back]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (window.history.length > 1) {
          window.history.back();
        } else {
          window.location.href = 'characters.html';
        }
      });
    });
  }

  function initSegmentedControl() {
    document.querySelectorAll('.segmented-control').forEach(function (control) {
      control.querySelectorAll('button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          control.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
        });
      });
    });
  }

  function initToggles() {
    document.querySelectorAll('.toggle').forEach(function (toggle) {
      toggle.style.cursor = 'pointer';
      toggle.addEventListener('click', function () {
        toggle.classList.toggle('off');
      });
    });
  }

  function initFavoritesPage() {
    if (document.body.getAttribute('data-page') !== 'favorites') return;
    var list = document.querySelector('[data-favorites-list]');
    if (!list) return;

    var favorites = getFavorites();
    list.innerHTML = '';

    if (!favorites.length) {
      list.innerHTML = '<p class="text-center text-gray-400 text-sm py-12">还没有收藏角色<br><span class="text-pink-400 interactive-link" data-nav="characters.html">去角色页看看吧</span></p>';
      return;
    }

    favorites.forEach(function (id) {
      var char = CHARACTERS[id];
      if (!char) return;
      var card = document.createElement('div');
      card.className = 'card flex items-center p-3 gap-4 interactive-hover';
      card.setAttribute('data-character-id', char.id);
      card.setAttribute('data-favorite-card', '');
      card.innerHTML =
        '<img src="' + char.thumb + '" alt="' + char.name + '" class="w-20 h-20 rounded-2xl object-cover avatar-hover">' +
        '<div class="flex-1">' +
          '<p class="font-semibold mb-1">' + char.name + '</p>' +
          '<p class="text-xs text-gray-400 mb-2">' + char.nameCn + ' · ' + char.year + '年诞生</p>' +
          '<p class="text-xs text-gray-500 line-clamp-1">' + char.desc + '</p>' +
        '</div>' +
        '<button class="favorite-btn text-lg" data-favorite-id="' + char.id + '" aria-label="取消收藏">' +
          '<i class="fas fa-heart"></i>' +
        '</button>';
      list.appendChild(card);
    });

    updateFavoriteCount();
  }

  function init() {
    initClickDelegation();
    initTabNav();
    initFavoriteButtons();
    initDetailPage();
    initBackButtons();
    initSegmentedControl();
    initToggles();
    initFavoritesPage();
    updateFavoriteCount();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
