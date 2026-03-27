// ===== STATE =====
let currentUser = null;
let tweets = [];
let followState = {};
let darkMode = false;
let modalImageData = null;
let composeImageData = null;
let activeTab = 'for-you';

// ===== SEED DATA =====
const SEED_TWEETS = [
  {
    id: 'seed1',
    name: 'Elon Musk',
    handle: 'elonmusk',
    verified: true,
    avatar: 'https://i.pravatar.cc/150?img=11',
    text: 'The bird is freed 🐦',
    time: '2h',
    timestamp: Date.now() - 7200000,
    likes: 142800,
    retweets: 32100,
    replies: 18900,
    views: 4800000,
    liked: false,
    retweeted: false,
    tab: 'for-you'
  },
  {
    id: 'seed2',
    name: 'NASA',
    handle: 'NASA',
    verified: true,
    avatar: 'https://i.pravatar.cc/150?img=12',
    text: 'Stunning new images from the James Webb Space Telescope reveal galaxies never seen before 🌌✨ The universe is even more breathtaking than we imagined.\n\n#JWST #Space #Science',
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80',
    time: '3h',
    timestamp: Date.now() - 10800000,
    likes: 89300,
    retweets: 14200,
    replies: 3100,
    views: 2100000,
    liked: false,
    retweeted: false,
    tab: 'for-you'
  },
  {
    id: 'seed3',
    name: 'Tim Cook',
    handle: 'tim_cook',
    verified: true,
    avatar: 'https://i.pravatar.cc/150?img=13',
    text: 'Excited to share what we\'ve been working on. Coming soon. 🍎',
    time: '5h',
    timestamp: Date.now() - 18000000,
    likes: 67200,
    retweets: 8400,
    replies: 2200,
    views: 1800000,
    liked: false,
    retweeted: false,
    tab: 'for-you'
  },
  {
    id: 'seed4',
    name: 'Dev Tips 💻',
    handle: 'devtips',
    verified: false,
    avatar: 'https://i.pravatar.cc/150?img=14',
    text: 'Hot take: The best code is code you delete.\n\nEvery line of code is a liability. Ship less, achieve more. 🧵',
    time: '6h',
    timestamp: Date.now() - 21600000,
    likes: 15400,
    retweets: 4200,
    replies: 891,
    views: 312000,
    liked: false,
    retweeted: false,
    tab: 'for-you'
  },
  {
    id: 'seed5',
    name: 'Nature Photography',
    handle: 'nature_shots',
    verified: false,
    avatar: 'https://i.pravatar.cc/150?img=15',
    text: 'Golden hour hits different in the Drakensberg 🌄🇿🇦\n\n#SouthAfrica #NaturePhotography #GoldenHour',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    time: '8h',
    timestamp: Date.now() - 28800000,
    likes: 22100,
    retweets: 5600,
    replies: 422,
    views: 480000,
    liked: false,
    retweeted: false,
    tab: 'for-you'
  },
  {
    id: 'seed6',
    name: 'OpenAI',
    handle: 'OpenAI',
    verified: true,
    avatar: 'https://i.pravatar.cc/150?img=16',
    text: 'Introducing our latest model — smarter, faster, and more capable than ever. The future of AI is here. 🤖\n\nRead the full announcement →',
    time: '10h',
    timestamp: Date.now() - 36000000,
    likes: 44700,
    retweets: 9800,
    replies: 3300,
    views: 1200000,
    liked: false,
    retweeted: false,
    tab: 'for-you'
  },
  {
    id: 'seed7',
    name: 'Zaio Academy',
    handle: 'zaio_io',
    verified: true,
    avatar: 'https://i.pravatar.cc/150?img=17',
    text: 'Congrats to all the students who submitted their Twitter clone projects today! 🎉 The quality blew us away. Special shoutout to the dark mode toggles — chefs kiss 🤌\n\n#Zaio #LearnToCode #WebDev',
    time: '12h',
    timestamp: Date.now() - 43200000,
    likes: 1280,
    retweets: 340,
    replies: 112,
    views: 28400,
    liked: false,
    retweeted: false,
    tab: 'following'
  },
  {
    id: 'seed8',
    name: 'CSS Tricks',
    handle: 'css',
    verified: false,
    avatar: 'https://i.pravatar.cc/150?img=18',
    text: 'CSS Grid + CSS Variables + Custom Properties = the holy trinity of modern web design. Fight me. 💅',
    time: '14h',
    timestamp: Date.now() - 50400000,
    likes: 8300,
    retweets: 2100,
    replies: 540,
    views: 98000,
    liked: false,
    retweeted: false,
    tab: 'following'
  }
];

const TRENDING_DATA = [
  { category: 'Technology · Trending', tag: '#AI', count: '2.4M posts' },
  { category: 'South Africa · Trending', tag: '#LoadShedding', count: '89K posts' },
  { category: 'Sports · Trending', tag: '#WorldCup2026', count: '1.1M posts' },
  { category: 'Technology · Trending', tag: '#ChatGPT', count: '445K posts' },
  { category: 'Entertainment · Trending', tag: '#Netflix', count: '312K posts' },
  { category: 'Business · Trending', tag: '#Bitcoin', count: '780K posts' },
];

const WHO_TO_FOLLOW = [
  { name: 'Vercel', handle: 'vercel', verified: true, avatar: 'https://i.pravatar.cc/150?img=21' },
  { name: 'GitHub', handle: 'github', verified: true, avatar: 'https://i.pravatar.cc/150?img=22' },
  { name: 'CSS Weekly', handle: 'cssweekly', verified: false, avatar: 'https://i.pravatar.cc/150?img=23' },
  { name: 'React', handle: 'reactjs', verified: true, avatar: 'https://i.pravatar.cc/150?img=24' },
];

// ===== AVATAR GENERATOR =====
function generateAvatarUrl(seed) {
  return `https://i.pravatar.cc/150?u=${encodeURIComponent(seed)}`;
}

// ===== LOGIN =====
function handleLogin() {
  const user = document.getElementById('login-user').value.trim();
  const pass = document.getElementById('login-pass').value;
  const err = document.getElementById('login-error');

  if (!user) { err.textContent = 'Please enter a username.'; return; }
  if (pass !== 'twitter') { err.textContent = 'Incorrect password. Hint: "twitter"'; return; }

  err.textContent = '';
  loginUser(user);
}

function loginWithGoogle() {
  const names = ['Alex Johnson', 'Sam Smith', 'Jordan Lee', 'Taylor Brown'];
  const name = names[Math.floor(Math.random() * names.length)];
  loginUser(name.split(' ')[0].toLowerCase() + Math.floor(Math.random() * 999));
}

function quickSignup() {
  const handle = 'newuser' + Math.floor(Math.random() * 9999);
  loginUser(handle);
}

function loginUser(username) {
  currentUser = {
    name: username.charAt(0).toUpperCase() + username.slice(1),
    handle: username.toLowerCase().replace(/\s+/g, '_'),
    avatar: generateAvatarUrl(username)
  };

  // Hydrate UI
  const avatars = document.querySelectorAll('#compose-avatar, #sidebar-avatar, #modal-avatar, #mobile-avatar, #profile-avatar-big');
  avatars.forEach(a => { if(a) a.src = currentUser.avatar; });

  document.getElementById('sidebar-name').textContent = currentUser.name;
  document.getElementById('sidebar-handle').textContent = '@' + currentUser.handle;
  document.getElementById('profile-display-name').textContent = currentUser.name;
  document.getElementById('profile-at-handle').textContent = '@' + currentUser.handle;

  // Transition
  const loginPage = document.getElementById('login-page');
  loginPage.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  loginPage.style.opacity = '0';
  loginPage.style.transform = 'scale(0.97)';
  setTimeout(() => {
    loginPage.style.display = 'none';
    document.getElementById('main-app').classList.remove('hidden');
    initApp();
  }, 400);
}

// ===== INIT =====
function initApp() {
  tweets = [...SEED_TWEETS];
  renderFeed();
  renderTrending();
  renderWhoToFollow();
  renderProfileFeed();
  renderExploreTrending();
}

// ===== FEED =====
function renderFeed() {
  const feed = document.getElementById('tweet-feed');
  const filtered = tweets.filter(t => activeTab === 'for-you' || t.tab === 'following' || t.isUserTweet);
  feed.innerHTML = filtered.map(renderTweetCard).join('');
}

function switchTab(btn, tab) {
  document.querySelectorAll('.feed-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeTab = tab;
  renderFeed();
}

function renderTweetCard(tweet) {
  const text = formatTweetText(tweet.text);
  const imgHtml = tweet.image ? `<img src="${tweet.image}" alt="tweet image" class="tweet-img" onerror="this.style.display='none'" />` : '';
  const verifiedBadge = tweet.verified ? `<span class="verified-badge"><svg viewBox="0 0 24 24" fill="#1d9bf0" width="16" height="16"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91-1.01-1-2.52-1.27-3.91-.81C14.67 2.88 13.43 2 12 2s-2.67.88-3.34 2.19c-1.39-.46-2.9-.2-3.91.81-1 1.01-1.27 2.52-.81 3.91C2.88 9.33 2 10.57 2 12s.88 2.67 2.19 3.34c-.46 1.39-.2 2.9.81 3.91 1.01 1 2.52 1.27 3.91.81C9.33 21.12 10.57 22 12 22s2.67-.88 3.34-2.19c1.39.46 2.9.2 3.91-.81 1-1.01 1.27-2.52.81-3.91 1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg></span>` : '';

  return `
    <div class="tweet-card" id="tweet-${tweet.id}">
      <img src="${tweet.avatar}" alt="${tweet.name}" class="avatar" onerror="this.src='https://i.pravatar.cc/150?u=${tweet.id}'" />
      <div class="tweet-body">
        <div class="tweet-header">
          <span class="tweet-name">${escapeHtml(tweet.name)}</span>
          ${verifiedBadge}
          <span class="tweet-handle">@${tweet.handle}</span>
          <span class="tweet-dot">·</span>
          <span class="tweet-time">${tweet.time}</span>
          <button class="tweet-more-btn" onclick="event.stopPropagation()">···</button>
        </div>
        <div class="tweet-text">${text}</div>
        ${imgHtml}
        <div class="tweet-actions">
          <button class="tweet-action reply" onclick="event.stopPropagation(); replyToTweet('${tweet.id}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>${formatCount(tweet.replies)}</span>
          </button>
          <button class="tweet-action retweet ${tweet.retweeted ? 'retweeted' : ''}" onclick="event.stopPropagation(); toggleRetweet('${tweet.id}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            <span id="rt-${tweet.id}">${formatCount(tweet.retweets)}</span>
          </button>
          <button class="tweet-action like ${tweet.liked ? 'liked' : ''}" onclick="event.stopPropagation(); toggleLike('${tweet.id}')">
            <svg viewBox="0 0 24 24" fill="${tweet.liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            <span id="like-${tweet.id}">${formatCount(tweet.likes)}</span>
          </button>
          <button class="tweet-action views" onclick="event.stopPropagation()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            <span>${formatCount(tweet.views)}</span>
          </button>
          <button class="tweet-action" onclick="event.stopPropagation(); bookmarkTweet('${tweet.id}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

function formatTweetText(text) {
  if (!text) return '';
  return escapeHtml(text)
    .replace(/(#\w+)/g, '<span class="hashtag">$1</span>')
    .replace(/(@\w+)/g, '<span class="hashtag">$1</span>')
    .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function formatCount(n) {
  if (!n && n !== 0) return '0';
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace('.0', '') + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1).replace('.0', '') + 'K';
  return n.toString();
}

// ===== INTERACTIONS =====
function toggleLike(id) {
  const tweet = tweets.find(t => t.id === id);
  if (!tweet) return;
  tweet.liked = !tweet.liked;
  tweet.likes += tweet.liked ? 1 : -1;
  const likeBtn = document.querySelector(`#tweet-${id} .tweet-action.like`);
  const likeCount = document.getElementById(`like-${id}`);
  if (likeBtn) {
    likeBtn.classList.toggle('liked', tweet.liked);
    likeBtn.querySelector('svg').setAttribute('fill', tweet.liked ? 'currentColor' : 'none');
    likeCount.textContent = formatCount(tweet.likes);
    likeBtn.style.transform = 'scale(1.3)';
    setTimeout(() => likeBtn.style.transform = '', 200);
  }
}

function toggleRetweet(id) {
  const tweet = tweets.find(t => t.id === id);
  if (!tweet) return;
  tweet.retweeted = !tweet.retweeted;
  tweet.retweets += tweet.retweeted ? 1 : -1;
  const rtBtn = document.querySelector(`#tweet-${id} .tweet-action.retweet`);
  const rtCount = document.getElementById(`rt-${id}`);
  if (rtBtn) {
    rtBtn.classList.toggle('retweeted', tweet.retweeted);
    rtCount.textContent = formatCount(tweet.retweets);
  }
  if (tweet.retweeted) showToast('Post reposted!');
}

function replyToTweet(id) {
  const tweet = tweets.find(t => t.id === id);
  if (!tweet) return;
  openTweetModal();
  setTimeout(() => {
    const input = document.getElementById('modal-input');
    if (input) {
      input.value = `@${tweet.handle} `;
      input.focus();
      updateModalCharCount(input);
    }
  }, 200);
}

function bookmarkTweet(id) {
  showToast('Added to Bookmarks!');
}

// ===== COMPOSE =====
function updateCharCount(textarea) {
  const remaining = 280 - textarea.value.length;
  const countEl = document.getElementById('char-count');
  const ringEl = document.getElementById('char-ring-fill');
  const postBtn = document.getElementById('post-btn');

  countEl.textContent = remaining;
  countEl.className = 'char-count' + (remaining < 20 ? (remaining < 0 ? ' danger' : ' warning') : '');

  const circumference = 87.96;
  const filled = ((280 - remaining) / 280) * circumference;
  const offset = circumference - filled;
  ringEl.style.strokeDashoffset = Math.max(0, offset);
  ringEl.className = 'char-ring-fill' + (remaining < 20 ? (remaining < 0 ? ' danger' : ' warning') : '');

  const hasContent = textarea.value.trim().length > 0 || composeImageData;
  postBtn.disabled = !hasContent || remaining < 0;
}

function updateModalCharCount(textarea) {
  const remaining = 280 - textarea.value.length;
  const countEl = document.getElementById('modal-char-count');
  const postBtn = document.getElementById('modal-post-btn');

  countEl.textContent = remaining;
  countEl.className = 'char-count' + (remaining < 20 ? (remaining < 0 ? ' danger' : ' warning') : '');

  const hasContent = textarea.value.trim().length > 0 || modalImageData;
  postBtn.disabled = !hasContent || remaining < 0;
}

function postTweet() {
  const input = document.getElementById('compose-input');
  const text = input.value.trim();
  if (!text && !composeImageData) return;
  if (text.length > 280) return;

  const newTweet = {
    id: 'user_' + Date.now(),
    name: currentUser.name,
    handle: currentUser.handle,
    verified: false,
    avatar: currentUser.avatar,
    text,
    image: composeImageData || null,
    time: 'now',
    timestamp: Date.now(),
    likes: 0, retweets: 0, replies: 0, views: 0,
    liked: false, retweeted: false,
    isUserTweet: true,
    tab: 'for-you'
  };

  tweets.unshift(newTweet);
  renderFeed();
  renderProfileFeed();

  input.value = '';
  composeImageData = null;
  document.getElementById('image-preview-wrap').classList.add('hidden');
  document.getElementById('post-btn').disabled = true;
  document.getElementById('char-count').textContent = '280';
  document.getElementById('char-ring-fill').style.strokeDashoffset = '87.96';

  showToast('Your post was sent! 🎉');
}

function postFromModal() {
  const input = document.getElementById('modal-input');
  const text = input.value.trim();
  if (!text && !modalImageData) return;

  const newTweet = {
    id: 'modal_' + Date.now(),
    name: currentUser.name,
    handle: currentUser.handle,
    verified: false,
    avatar: currentUser.avatar,
    text,
    image: modalImageData || null,
    time: 'now',
    timestamp: Date.now(),
    likes: 0, retweets: 0, replies: 0, views: 0,
    liked: false, retweeted: false,
    isUserTweet: true,
    tab: 'for-you'
  };

  tweets.unshift(newTweet);
  renderFeed();
  renderProfileFeed();

  closeTweetModal();
  showToast('Your post was sent! 🎉');
}

// ===== IMAGE UPLOAD =====
function triggerImageUpload() {
  document.getElementById('image-upload').click();
}
function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    composeImageData = e.target.result;
    document.getElementById('image-preview').src = e.target.result;
    document.getElementById('image-preview-wrap').classList.remove('hidden');
    document.getElementById('post-btn').disabled = false;
  };
  reader.readAsDataURL(file);
}
function removeImage() {
  composeImageData = null;
  document.getElementById('image-preview-wrap').classList.add('hidden');
  document.getElementById('image-upload').value = '';
  updateCharCount(document.getElementById('compose-input'));
}

function triggerModalImageUpload() {
  document.getElementById('modal-image-upload').click();
}
function handleModalImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    modalImageData = e.target.result;
    document.getElementById('modal-image-preview').src = e.target.result;
    document.getElementById('modal-image-preview-wrap').classList.remove('hidden');
    document.getElementById('modal-post-btn').disabled = false;
  };
  reader.readAsDataURL(file);
}
function removeModalImage() {
  modalImageData = null;
  document.getElementById('modal-image-preview-wrap').classList.add('hidden');
  document.getElementById('modal-image-upload').value = '';
  updateModalCharCount(document.getElementById('modal-input'));
}

// ===== TWEET MODAL =====
function openTweetModal() {
  const modal = document.getElementById('tweet-modal');
  modal.classList.remove('hidden');
  document.getElementById('modal-avatar').src = currentUser.avatar;
  setTimeout(() => document.getElementById('modal-input').focus(), 100);
  document.body.style.overflow = 'hidden';
}

function closeTweetModal(event) {
  if (event && event.target !== document.getElementById('tweet-modal')) return;
  const modal = document.getElementById('tweet-modal');
  modal.classList.add('hidden');
  document.getElementById('modal-input').value = '';
  modalImageData = null;
  document.getElementById('modal-image-preview-wrap').classList.add('hidden');
  document.getElementById('modal-post-btn').disabled = true;
  document.getElementById('modal-char-count').textContent = '280';
  document.body.style.overflow = '';
}

// ===== DARK MODE (Manual Feature) =====
function toggleDarkMode() {
  darkMode = !darkMode;
  document.body.classList.toggle('dark-mode', darkMode);
  localStorage.setItem('dm', darkMode ? '1' : '0');
  showToast(darkMode ? '🌙 Dark mode on' : '☀️ Light mode on');
}

// Load saved preference
(function() {
  if (localStorage.getItem('dm') === '1') {
    darkMode = true;
    document.body.classList.add('dark-mode');
  }
})();

// ===== PAGES =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  const el = document.getElementById(`page-${page}`);
  if (el) { el.classList.remove('hidden'); el.classList.add('active'); }

  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const activeNav = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (activeNav) activeNav.classList.add('active');

  document.querySelectorAll('.mobile-nav-btn').forEach(b => b.classList.remove('active'));
}

// Nav item clicks
document.querySelectorAll('.nav-item[data-page]').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    showPage(item.dataset.page);
  });
});

// ===== TRENDING =====
function renderTrending() {
  const list = document.getElementById('trending-list');
  list.innerHTML = TRENDING_DATA.slice(0, 4).map(t => `
    <div class="trending-sidebar-item" onclick="searchTweetsByTag('${t.tag}')">
      <div class="t-category">${t.category}</div>
      <div class="t-tag">${t.tag}</div>
      <div class="t-count">${t.count}</div>
    </div>
  `).join('');
}

function renderExploreTrending() {
  const content = document.getElementById('explore-content');
  content.innerHTML = TRENDING_DATA.map(t => `
    <div class="trending-item" onclick="searchTweetsByTag('${t.tag}')">
      <div class="trending-label">${t.category}</div>
      <div class="trending-tag">${t.tag}</div>
      <div class="trending-count">${t.count}</div>
    </div>
  `).join('');
}

function setExploreTab(btn, tab) {
  document.querySelectorAll('.explore-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const content = document.getElementById('explore-content');
  if (tab === 'trending') {
    renderExploreTrending();
  } else {
    const filtered = tweets.filter(t => {
      if (tab === 'sports') return t.text.toLowerCase().includes('cup') || t.text.toLowerCase().includes('sport');
      if (tab === 'entertainment') return t.name === 'NASA' || t.image;
      if (tab === 'news') return t.verified;
      return true;
    });
    content.innerHTML = filtered.map(renderTweetCard).join('');
  }
}

function searchTweets(query) {
  const content = document.getElementById('explore-content');
  if (!query.trim()) { renderExploreTrending(); return; }

  const q = query.toLowerCase();
  const results = tweets.filter(t =>
    t.text.toLowerCase().includes(q) ||
    t.name.toLowerCase().includes(q) ||
    t.handle.toLowerCase().includes(q)
  );

  content.innerHTML = `<div class="search-results-header">Results for "${escapeHtml(query)}"</div>` +
    (results.length ? results.map(renderTweetCard).join('') : '<div style="padding:40px;text-align:center;color:var(--text-2)">No results found</div>');
}

function searchTweetsByTag(tag) {
  showPage('explore');
  document.getElementById('explore-search').value = tag;
  searchTweets(tag);
}

// ===== WHO TO FOLLOW =====
function renderWhoToFollow() {
  const list = document.getElementById('who-to-follow');
  list.innerHTML = WHO_TO_FOLLOW.map((u, i) => `
    <div class="follow-item">
      <img src="${u.avatar}" alt="${u.name}" class="avatar-sm" />
      <div class="follow-info">
        <div class="follow-name">
          ${escapeHtml(u.name)}
          ${u.verified ? '<svg viewBox="0 0 24 24" fill="#1d9bf0" width="14" height="14"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91-1.01-1-2.52-1.27-3.91-.81C14.67 2.88 13.43 2 12 2s-2.67.88-3.34 2.19c-1.39-.46-2.9-.2-3.91.81-1 1.01-1.27 2.52-.81 3.91C2.88 9.33 2 10.57 2 12s.88 2.67 2.19 3.34c-.46 1.39-.2 2.9.81 3.91 1.01 1 2.52 1.27 3.91.81C9.33 21.12 10.57 22 12 22s2.67-.88 3.34-2.19c1.39.46 2.9.2 3.91-.81 1-1.01 1.27-2.52.81-3.91 1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg>' : ''}
        </div>
        <div class="follow-handle">@${u.handle}</div>
      </div>
      <button class="btn-follow" id="follow-${i}" onclick="toggleFollow(${i}, '${u.name}')">Follow</button>
    </div>
  `).join('');
  followState = {};
}

function toggleFollow(i, name) {
  followState[i] = !followState[i];
  const btn = document.getElementById(`follow-${i}`);
  btn.classList.toggle('following', followState[i]);
  btn.textContent = followState[i] ? 'Following' : 'Follow';
  if (followState[i]) showToast(`Following ${name}!`);
}

// ===== PROFILE FEED =====
function renderProfileFeed() {
  const feed = document.getElementById('profile-feed');
  const userTweets = tweets.filter(t => t.handle === currentUser?.handle || t.isUserTweet);
  feed.innerHTML = userTweets.length
    ? userTweets.map(renderTweetCard).join('')
    : '<div style="padding:40px;text-align:center;color:var(--text-2)">No posts yet. Say something! 👋</div>';
}

// ===== PROFILE MENU =====
function toggleProfileMenu() {
  showToast('Profile settings coming soon!');
}

// ===== TOAST =====
let toastTimeout;
function showToast(msg) {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== KEYBOARD =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeTweetModal();
  // n to open new tweet
  if (e.key === 'n' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    openTweetModal();
  }
});

// ===== ENTER TO POST =====
document.addEventListener('keydown', e => {
  if (e.ctrlKey && e.key === 'Enter') {
    if (document.activeElement.id === 'compose-input') postTweet();
    if (document.activeElement.id === 'modal-input') postFromModal();
  }
});
