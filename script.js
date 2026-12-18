const REVIEW_SCHEMA_VERSION = "v18_fixed_menus_theme_video";

const games = [
  { name: "Penguin Chase", category: "Action", image: "Assets/Game images/Penguin chase game image.jpg", rating: 5, playedRank: 1, guide: "Run across snowy platforms, collect coins and time your jumps over icy gaps." },
  { name: "Race Star", category: "Racing", image: "Assets/Game images/Race Star game image.jpg", rating: 4, playedRank: 2, guide: "Follow the track, drift carefully around sharp corners, and aim for the fastest lap time." },
  { name: "Treasure Hunt", category: "Adventure", image: "Assets/Game images/Treasure hunt 1 game image.jpg", rating: 5, playedRank: 3, guide: "Explore hidden levels, collect secret keys, and find the buried ancient treasure chest." },
  { name: "Fast Rush", category: "Action", image: "Assets/Game images/Fast Rush game image.jpg", rating: 4, playedRank: 4, guide: "Sprint across floating platforms and dodge moving obstacles to reach the finish." },
  { name: "Aeroplane Race", category: "Racing", image: "Assets/Game images/Aeroplane race game image.jpg", rating: 3, playedRank: 5, guide: "Steer your aeroplane through stormy skies, dodge hazards, and beat your rivals." },
  { name: "Galaxy Run", category: "Adventure", image: "Assets/Game images/Galaxy run game image.jpg", rating: 4, playedRank: 6, guide: "Dash through deep cosmic sectors and collect glowing power crystals." },
  { name: "Coin Catcher", category: "Puzzle", image: "Assets/Game images/Coin catcher game image.jpg", rating: 4, playedRank: 7, guide: "Jump off pipes and catch falling coins to clear each retro stage." },
  { name: "Quest in Fear", category: "Roleplaying", image: "Assets/Game images/Quest in fear game image.jpg", rating: 4, playedRank: 8, guide: "Explore haunted halls, follow cryptic map clues, and solve dungeon puzzles." }
];

const categories = ["Action", "Adventure", "Racing", "Sports", "Fighting", "Roleplaying", "Simulation", "Puzzle"];

const initialReviews = [
  { id: "r1", game: "Treasure Hunt", author: "RetroSam", rating: 5, quote: "So much fun!", image: "Assets/Game images/Treasure hunt 1 game image.jpg", likes: 12, dislikes: 0, replies: [] },
  { id: "r2", game: "Coin Catcher", author: "ArcadeMaya", rating: 4, quote: "Fun but repetitive", image: "Assets/Game images/Coin catcher game image.jpg", likes: 7, dislikes: 1, replies: [] },
  { id: "r3", game: "Penguin Chase", author: "IceRunner99", rating: 5, quote: "Super crisp snow levels and tight jumps.", image: "Assets/Game images/Penguin chase game image.jpg", likes: 15, dislikes: 0, replies: [] },
  { id: "r4", game: "Quest in Fear", author: "HauntedPix", rating: 5, quote: "Great spooky retro atmosphere.", image: "Assets/Game images/Quest in fear game image.jpg", likes: 9, dislikes: 0, replies: [] },
  { id: "r5", game: "Race Star", author: "LapMaster", rating: 4, quote: "Smooth track corners and classic arcade feel.", image: "Assets/Game images/Race Star game image.jpg", likes: 6, dislikes: 0, replies: [] },
  { id: "r6", game: "Galaxy Run", author: "NovaDash", rating: 4, quote: "Fast space runs with nice gem pickups.", image: "Assets/Game images/Galaxy run game image.jpg", likes: 8, dislikes: 0, replies: [] }
];

const searchTargets = [
  { label: "Home", badge: "Page", url: "index.html", keys: "home main start hero popular spotlight" },
  { label: "Games", badge: "Page", url: "games.html", keys: "games browse play catalog categories filter sort" },
  { label: "Currently Most Played", badge: "Games", url: "games.html?sort=played", keys: "most played popular trending games" },
  { label: "Most Rated", badge: "Games", url: "games.html?sort=rated", keys: "most rated highest rated stars" },
  { label: "Community", badge: "Page", url: "community.html", keys: "community hub discuss users" },
  { label: "Account", badge: "Page", url: "account.html", keys: "account login register sign in sign up" },
  { label: "Request Games", badge: "Community", url: "community.html?open=request", keys: "request suggest viral retro game genre" },
  { label: "Write a Review", badge: "Community", url: "community.html?open=review", keys: "write review rate stars opinion" },
  { label: "Latest Reviews", badge: "Community", url: "community.html#reviews", keys: "latest reviews ratings comments" },
  { label: "FAQs", badge: "Community", url: "community.html", keys: "faq questions help how to play" },
  { label: "About Our Online Community", badge: "Community", url: "community.html?open=about", keys: "about community nomo online retro" },
  { label: "Community Guidelines", badge: "Community", url: "community.html?open=guidelines", keys: "guidelines rules safety" },
  { label: "Contact / Support", badge: "Community", url: "community.html?open=support", keys: "contact support help message" },
  { label: "Your Profile", badge: "Account", url: "account.html?panel=profile", keys: "profile player status avatar" },
  { label: "Favourites / Saved Games", badge: "Account", url: "account.html?panel=favourites", keys: "favourites favorites saved heart games" },
  { label: "Account Settings", badge: "Account", url: "account.html?panel=settings", keys: "settings accessibility dark mode light mode text size contrast" }
];

const byId = id => document.getElementById(id);
const activeCats = new Set();

function syncInitialTheme() {
  try {
    const dark = localStorage.getItem("nomo_theme") === "dark";
    const con = localStorage.getItem("nomo_contrast") === "1";
    document.body.classList.toggle("dark-mode", dark);
    document.body.classList.toggle("light-mode", !dark);
    document.body.classList.toggle("contrast", con);
    document.documentElement.dataset.nomoDark = dark ? "1" : "0";
    document.documentElement.dataset.nomoContrast = con ? "1" : "0";
  } catch (e) {}
}
syncInitialTheme();

function setupControllerImages() {
  const lightEl = byId("hero-controller-light");
  const darkEl = byId("hero-controller-dark");

  const bindCandidates = (el, candidates) => {
    if (!el || !candidates.length) return;
    let idx = 0;
    const tryNext = () => {
      idx += 1;
      if (idx < candidates.length) el.src = candidates[idx];
    };
    el.addEventListener("error", tryNext);
    el.src = candidates[0];
    if (el.complete && el.naturalWidth === 0) tryNext();
  };

  bindCandidates(lightEl, ["Assets/Illustrations/light mode controller.jpg", "light mode controller.jpg"]);
  bindCandidates(darkEl, ["Assets/Illustrations/dark mode controller.jpg", "dark mode controller.jpg"]);
}

function fallbackImgDataUrl(title) {
  const safe = String(title || "Retro Game").replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220" viewBox="0 0 400 220"><rect width="400" height="220" fill="#bfeef6"/><rect x="14" y="14" width="372" height="192" rx="10" fill="#fffaf3" stroke="#24213d" stroke-width="4"/><text x="200" y="102" font-family="monospace" font-size="22" font-weight="bold" fill="#24213d" text-anchor="middle">${safe}</text><text x="200" y="134" font-family="sans-serif" font-size="14" fill="#4b435c" text-anchor="middle">NoMO Retro Arcade</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function getFavs() { return new Set(JSON.parse(localStorage.getItem("nomo_favs") || "[]")); }
function saveFavs(set) { localStorage.setItem("nomo_favs", JSON.stringify([...set])); renderAccountHoverCard(); }
function getUsers() { return JSON.parse(localStorage.getItem("nomo_users") || "[]"); }
function saveUsers(list) { localStorage.setItem("nomo_users", JSON.stringify(list)); }
function getCurrentUser() { return JSON.parse(localStorage.getItem("nomo_user") || "null"); }
function setCurrentUser(u) {
  if (u) localStorage.setItem("nomo_user", JSON.stringify(u));
  else localStorage.removeItem("nomo_user");
  renderAccountHoverCard();
}
function getProfileMeta() {
  return JSON.parse(localStorage.getItem("nomo_profile_meta") || '{"avatar":"🕹️","status":"Ready to play classics"}');
}
function saveProfileMeta(meta) {
  localStorage.setItem("nomo_profile_meta", JSON.stringify(meta));
  renderAccountHoverCard();
}

function renderAccountHoverCard() {
  const card = byId("account-hover-card");
  if (!card) return;
  const u = getCurrentUser();
  const meta = getProfileMeta();
  const charIcon = u?.avatar || meta.avatar || "🕹️";
  const nameText = u ? u.username : "Guest Player";
  const roleText = u ? "Registered Member" : "Guest Account";
  const statusText = meta.status || "Ready to play classics";
  const favCount = getFavs().size;

  card.innerHTML = `
    <div class="hover-profile-top">
      <div class="hover-char-badge">${charIcon}</div>
      <div>
        <div class="hover-profile-name">${nameText}</div>
        <div class="hover-profile-sub">${roleText} · ${favCount} saved</div>
      </div>
    </div>
    <div class="hover-status-pill">Status: ${statusText}</div>
    <div class="hover-profile-links">
      <a href="account.html?panel=profile">Profile</a>
      <a href="account.html?panel=favourites" class="secondary">Favourites</a>
    </div>
  `;
}

function getReviews() {
  if (localStorage.getItem("nomo_rev_schema") !== REVIEW_SCHEMA_VERSION) {
    localStorage.setItem("nomo_rev_schema", REVIEW_SCHEMA_VERSION);
    localStorage.setItem("nomo_reviews", JSON.stringify(initialReviews));
    return [...initialReviews];
  }
  const raw = localStorage.getItem("nomo_reviews");
  if (raw) return JSON.parse(raw);
  localStorage.setItem("nomo_reviews", JSON.stringify(initialReviews));
  return [...initialReviews];
}
function saveReviews(list) { localStorage.setItem("nomo_reviews", JSON.stringify(list)); }
function getVotes() { return JSON.parse(localStorage.getItem("nomo_rev_votes") || "{}"); }
function saveVotes(v) { localStorage.setItem("nomo_rev_votes", JSON.stringify(v)); }
function starMarkup(n) { return `<span class="rating">${"★".repeat(n)}<span class="empty">${"★".repeat(5 - n)}</span></span>`; }

function gameCard(g, i) {
  const s = getFavs().has(g.name);
  const fb = fallbackImgDataUrl(g.name);
  return `<article class="game-card">
    <button class="thumb-button" type="button" data-img="${i}">
      <img src="${g.image}" alt="${g.name}" onerror="this.onerror=null;this.src='${fb}';">
    </button>
    <div class="game-info">
      <div class="game-title-row">
        <h3 class="game-title">${g.name}</h3>
        <button class="heart ${s ? "saved" : ""}" type="button" data-fav="${i}">${s ? "♥" : "♡"}</button>
      </div>
      <div class="game-bottom">
        <button class="rating-button" type="button" data-rate="${i}">${starMarkup(g.rating)}</button>
        <button class="btn small" type="button" data-play="${i}">PLAY</button>
      </div>
    </div>
  </article>`;
}

function renderGames() {
  const pop = byId("popular-grid");
  if (pop) pop.innerHTML = games.map((g, i) => gameCard(g, i)).join("");

  const grid = byId("games-grid");
  if (!grid) return;

  const q = (byId("game-query")?.value || "").toLowerCase().trim();
  let list = games.filter(g =>
    (activeCats.size === 0 || activeCats.has(g.category)) &&
    (g.name.toLowerCase().includes(q) || g.category.toLowerCase().includes(q))
  );
  const s = byId("sort-games")?.value;
  if (s === "played") list.sort((a, b) => a.playedRank - b.playedRank);
  if (s === "rated") list.sort((a, b) => b.rating - a.rating || a.playedRank - b.playedRank);
  if (s === "az") list.sort((a, b) => a.name.localeCompare(b.name));
  if (s === "za") list.sort((a, b) => b.name.localeCompare(a.name));

  grid.innerHTML = list.map(g => gameCard(g, games.indexOf(g))).join("");
  const emp = byId("games-empty");
  if (emp) emp.hidden = list.length > 0;
}

function renderReviews() {
  const mainBox = byId("reviews-main-list");
  const extraBox = byId("more-reviews");
  if (!mainBox || !extraBox) return;

  const all = getReviews();
  const votes = getVotes();

  const makeCard = r => {
    const userVote = votes[r.id] || "";
    const gameObj = games.find(g => g.name === r.game);
    const imgSrc = gameObj?.image || r.image || "Assets/Game images/Treasure hunt 1 game image.jpg";
    const fb = fallbackImgDataUrl(r.game);
    return `
    <div class="review-card-box">
      <button class="community-review" type="button" data-review-view="${r.id}">
        <img src="${imgSrc}" alt="${r.game}" onerror="this.onerror=null;this.src='${fb}';">
        <b>${r.game}</b>
        <span class="review-by">Reviewed by ${r.author}</span>
        ${starMarkup(r.rating)}
        <small>“${r.quote}”</small>
      </button>
      <div class="review-actions-bar">
        <button type="button" class="rev-mini-btn ${userVote === "like" ? "active" : ""}" data-like="${r.id}">👍 ${r.likes}</button>
        <button type="button" class="rev-mini-btn ${userVote === "dislike" ? "active" : ""}" data-dislike="${r.id}">👎 ${r.dislikes}</button>
        <button type="button" class="rev-mini-btn" data-reply="${r.id}">💬 Reply (${r.replies.length})</button>
        <button type="button" class="rev-mini-btn" data-report="${r.id}">🚩 Report</button>
      </div>
    </div>`;
  };

  mainBox.innerHTML = all.slice(0, 2).map(makeCard).join("");
  extraBox.innerHTML = all.slice(2).map(makeCard).join("");
}

function toggleVote(reviewId, kind) {
  const list = getReviews();
  const votes = getVotes();
  const item = list.find(x => x.id === reviewId);
  if (!item) return;

  const prev = votes[reviewId];
  if (prev === kind) {
    delete votes[reviewId];
    if (kind === "like") item.likes = Math.max(0, item.likes - 1);
    else item.dislikes = Math.max(0, item.dislikes - 1);
  } else {
    if (prev === "like") item.likes = Math.max(0, item.likes - 1);
    if (prev === "dislike") item.dislikes = Math.max(0, item.dislikes - 1);
    votes[reviewId] = kind;
    if (kind === "like") item.likes += 1;
    else item.dislikes += 1;
  }

  saveReviews(list);
  saveVotes(votes);
  renderReviews();
}

function openDialog(html) {
  byId("dialog-body").innerHTML = html;
  byId("dialog-backdrop").hidden = false;
}

function closeDialog() {
  byId("dialog-backdrop").hidden = true;
  byId("dialog-body").innerHTML = "";
}

function setupSearch() {
  const input = byId("header-query");
  const box = byId("search-results");
  if (!input || !box) return;

  const update = () => {
    const q = input.value.toLowerCase().trim();
    if (!q) { box.hidden = true; return; }

    const hits = [];
    games.forEach(g => {
      if (g.name.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)) {
        hits.push({ label: `${g.name} (${g.category})`, badge: "Game", url: `games.html?q=${encodeURIComponent(g.name)}` });
      }
    });
    categories.forEach(c => {
      if (c.toLowerCase().includes(q)) {
        hits.push({ label: `${c} Category`, badge: "Genre", url: `games.html?cat=${encodeURIComponent(c)}` });
      }
    });
    searchTargets.forEach(t => {
      if (t.label.toLowerCase().includes(q) || t.keys.includes(q)) hits.push(t);
    });

    box.innerHTML = hits.length
      ? hits.slice(0, 8).map(h => `<a class="search-result-link" href="${h.url}"><span>${h.label}</span><span class="search-tag">${h.badge}</span></a>`).join("")
      : `<div class="search-result-link"><span>No matches found</span></div>`;
    box.hidden = false;
  };

  input.addEventListener("input", update);
  input.addEventListener("focus", update);
  document.addEventListener("click", e => {
    if (!e.target.closest(".header-search")) box.hidden = true;
  });
}

function closeAllNavDropdowns() {
  document.querySelectorAll(".nav-dd-menu").forEach(m => { m.hidden = true; });
  document.querySelectorAll(".nav-dd-btn").forEach(b => b.setAttribute("aria-expanded", "false"));
}

function setupAccountDropdown() {
  const wrap = document.querySelector(".account-hover-wrap");
  const toggle = byId("account-toggle");
  const card = byId("account-hover-card");
  if (!wrap || !toggle || !card) return;

  let pinnedByClick = false;
  let hideTimer = null;

  const positionCard = () => {
    card.classList.remove("flip-left");
    const rect = toggle.getBoundingClientRect();
    const spaceRight = window.innerWidth - rect.right;
    if (spaceRight < 285 && rect.left > 285) card.classList.add("flip-left");
  };

  const openCard = () => {
    clearTimeout(hideTimer);
    renderAccountHoverCard();
    positionCard();
    card.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
  };

  const closeCard = () => {
    pinnedByClick = false;
    card.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", e => {
    e.stopPropagation();
    closeAllNavDropdowns();
    if (pinnedByClick && !card.hidden) closeCard();
    else { pinnedByClick = true; openCard(); }
  });

  const scheduleHide = () => {
    if (pinnedByClick) return;
    hideTimer = setTimeout(() => { card.hidden = true; toggle.setAttribute("aria-expanded", "false"); }, 160);
  };

  wrap.addEventListener("mouseenter", openCard);
  wrap.addEventListener("mouseleave", scheduleHide);
  card.addEventListener("mouseenter", () => clearTimeout(hideTimer));
  card.addEventListener("mouseleave", scheduleHide);

  document.addEventListener("click", e => {
    if (!e.target.closest(".account-hover-wrap")) closeCard();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeCard();
      closeAllNavDropdowns();
      const m = byId("site-menu");
      if (m && !m.hidden) { m.hidden = true; byId("menu-toggle")?.setAttribute("aria-expanded", "false"); }
      closeDialog();
    }
  });
}

function setupNavDropdownsAndAccordion() {
  document.querySelectorAll(".nav-dd-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const menu = btn.nextElementSibling;
      if (!menu) return;
      const willOpen = menu.hidden;
      closeAllNavDropdowns();
      menu.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".nav-dd")) closeAllNavDropdowns();
  });

  document.querySelectorAll(".nav-acc-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling;
      if (!panel) return;
      const willOpen = panel.hidden;
      panel.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });
}

function updateSessionBar() {
  const bar = byId("auth-session-bar");
  if (!bar) return;
  const u = getCurrentUser();
  if (u) {
    bar.hidden = false;
    bar.innerHTML = `<span>Signed in as <b>${u.username}</b></span><button type="button" class="btn yellow small" id="logout-now">Log Out</button>`;
    byId("logout-now")?.addEventListener("click", () => { setCurrentUser(null); updateSessionBar(); });
  } else {
    bar.hidden = true;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  syncInitialTheme();
  if (byId("site-menu")) byId("site-menu").hidden = true;
  if (byId("access-panel")) byId("access-panel").hidden = true;

  setupControllerImages();

  const params = new URLSearchParams(window.location.search);
  if (params.get("cat")) activeCats.add(params.get("cat"));
  if (params.get("q") && byId("game-query")) byId("game-query").value = params.get("q");
  if (params.get("sort") && byId("sort-games")) byId("sort-games").value = params.get("sort");

  const catList = byId("category-list");
  if (catList) {
    catList.innerHTML = categories.map(c => `<button class="category-button ${activeCats.has(c) ? "selected" : ""}" type="button" data-cat="${c}">${c}</button>`).join("");
  }

  renderGames();
  renderReviews();
  setupSearch();
  setupAccountDropdown();
  setupNavDropdownsAndAccordion();
  renderAccountHoverCard();
  updateSessionBar();

  byId("popular-view-all")?.addEventListener("click", e => {
    e.preventDefault();
    window.location.href = "games.html";
  });

  byId("menu-toggle")?.addEventListener("click", function (e) {
    e.stopPropagation();
    const m = byId("site-menu");
    if (!m) return;
    closeAllNavDropdowns();
    m.hidden = !m.hidden;
    this.setAttribute("aria-expanded", String(!m.hidden));
  });

  document.addEventListener("click", e => {
    const m = byId("site-menu");
    if (m && !m.hidden && !e.target.closest("#site-menu") && !e.target.closest("#menu-toggle")) {
      m.hidden = true;
      byId("menu-toggle")?.setAttribute("aria-expanded", "false");
    }
  });

  byId("dialog-close")?.addEventListener("click", closeDialog);
  byId("dialog-backdrop")?.addEventListener("click", e => {
    if (e.target === byId("dialog-backdrop")) closeDialog();
  });

  byId("game-query")?.addEventListener("input", renderGames);
  byId("sort-games")?.addEventListener("change", renderGames);
  byId("clear-filters")?.addEventListener("click", () => {
    activeCats.clear();
    if (byId("game-query")) byId("game-query").value = "";
    document.querySelectorAll(".category-button").forEach(b => b.classList.remove("selected"));
    renderGames();
  });

  const applyTheme = dark => {
    document.body.classList.toggle("dark-mode", dark);
    document.body.classList.toggle("light-mode", !dark);
    document.documentElement.dataset.nomoDark = dark ? "1" : "0";
    localStorage.setItem("nomo_theme", dark ? "dark" : "light");
    byId("light-mode")?.classList.toggle("active", !dark);
    byId("dark-mode")?.classList.toggle("active", dark);
  };
  const isSavedDark = localStorage.getItem("nomo_theme") === "dark";
  applyTheme(isSavedDark);

  byId("light-mode")?.addEventListener("click", () => applyTheme(false));
  byId("dark-mode")?.addEventListener("click", () => applyTheme(true));
  byId("access-open")?.addEventListener("click", function () {
    const p = byId("access-panel");
    if (!p) return;
    const willOpen = p.hidden;
    p.hidden = !willOpen;
    this.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) p.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  let fSize = Number(localStorage.getItem("nomo_fsize") || 16);
  document.documentElement.style.fontSize = fSize + "px";
  const stepFont = d => {
    fSize = Math.min(21, Math.max(14, fSize + d));
    document.documentElement.style.fontSize = fSize + "px";
    localStorage.setItem("nomo_fsize", String(fSize));
  };
  byId("text-smaller")?.addEventListener("click", () => stepFont(-1));
  byId("text-larger")?.addEventListener("click", () => stepFont(1));

  const applyContrast = on => {
    document.body.classList.toggle("contrast", on);
    document.documentElement.dataset.nomoContrast = on ? "1" : "0";
    localStorage.setItem("nomo_contrast", on ? "1" : "0");
    const btn = byId("contrast-toggle");
    if (btn) { btn.textContent = on ? "On" : "Off"; btn.classList.toggle("active", on); }
  };
  if (localStorage.getItem("nomo_contrast") === "1") applyContrast(true);
  byId("contrast-toggle")?.addEventListener("click", () => applyContrast(!document.body.classList.contains("contrast")));

  byId("faq-more")?.addEventListener("click", function () {
    const box = byId("more-faqs");
    if (!box) return;
    const open = box.hidden;
    box.hidden = !open;
    this.textContent = open ? "View less" : "View more";
  });

  byId("reviews-more")?.addEventListener("click", function () {
    const box = byId("more-reviews");
    if (!box) return;
    const open = box.hidden;
    box.hidden = !open;
    this.textContent = open ? "View less" : "View more";
  });

  const tabLogin = byId("tab-login");
  const tabReg = byId("tab-register");
  const formLogin = byId("login-form");
  const formReg = byId("register-form");
  const authMsg = byId("auth-msg");

  const setMsg = (txt, type) => {
    if (!authMsg) return;
    authMsg.textContent = txt;
    authMsg.className = `auth-msg ${type}`;
    authMsg.hidden = false;
  };

  tabLogin?.addEventListener("click", () => {
    tabLogin.classList.add("active"); tabReg.classList.remove("active");
    formLogin.hidden = false; formReg.hidden = true; authMsg.hidden = true;
  });

  tabReg?.addEventListener("click", () => {
    tabReg.classList.add("active"); tabLogin.classList.remove("active");
    formLogin.hidden = true; formReg.hidden = false; authMsg.hidden = true;
  });

  formReg?.addEventListener("submit", e => {
    e.preventDefault();
    const username = byId("reg-user").value.trim();
    const email = byId("reg-email").value.trim().toLowerCase();
    const password = byId("reg-pass").value;
    const users = getUsers();

    if (users.some(u => u.username.toLowerCase() === username.toLowerCase() || u.email === email)) {
      setMsg("That username or email is already registered.", "err");
      return;
    }

    const meta = getProfileMeta();
    const newUser = { username, email, password, avatar: meta.avatar || "🕹️" };
    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser);
    updateSessionBar();
    setMsg(`Registered successfully! Welcome, ${username}.`, "ok");
    formReg.reset();
  });

  formLogin?.addEventListener("submit", e => {
    e.preventDefault();
    const who = byId("acc-user").value.trim().toLowerCase();
    const pass = byId("acc-pass").value;
    const users = getUsers();
    const match = users.find(u => u.username.toLowerCase() === who || u.email === who);

    if (!match) { setMsg("No registered account found with that username or email. Please register first!", "err"); return; }
    if (match.password !== pass) { setMsg("Wrong password. Please try again.", "err"); return; }

    setCurrentUser(match);
    updateSessionBar();
    setMsg(`Logged in as ${match.username}!`, "ok");
    formLogin.reset();
  });

  byId("forgot-pass-btn")?.addEventListener("click", e => {
    e.preventDefault();
    openDialog(`<h2>Reset Password</h2><p style="margin-top:8px;">Enter your email to receive a reset link.</p><form id="reset-form" style="margin-top:10px;"><input type="email" class="field-ctrl" required placeholder="you@example.co.uk"><button type="submit" class="btn cyan" style="margin-top:10px; width:100%;">Send Link</button></form>`);
  });

  document.addEventListener("click", e => {
    const cat = e.target.closest("[data-cat]");
    if (cat) {
      const cName = cat.dataset.cat;
      if (activeCats.has(cName)) activeCats.delete(cName);
      else activeCats.add(cName);
      document.querySelectorAll(".category-button").forEach(b => b.classList.toggle("selected", activeCats.has(b.dataset.cat)));
      renderGames();
    }

    const fav = e.target.closest("[data-fav]");
    if (fav) {
      const g = games[Number(fav.dataset.fav)];
      const favs = getFavs();
      if (favs.has(g.name)) favs.delete(g.name);
      else favs.add(g.name);
      saveFavs(favs);
      renderGames();
      if (!byId("account-detail")?.hidden && byId("account-detail")?.dataset.mode === "favourites") renderPanel("favourites");
    }

    const play = e.target.closest("[data-play]");
    if (play) {
      const g = games[Number(play.dataset.play)];
      const fb = fallbackImgDataUrl(g.name);
      openDialog(`<h2>${g.name}</h2>
        <img class="guide-art" src="${g.image}" alt="${g.name}" onerror="this.onerror=null;this.src='${fb}';">
        <button class="btn cyan" style="margin: 10px 0; width: 100%;" id="start-sim-btn">START GAME</button>
        <p id="sim-msg">${g.guide}</p>
        <div class="guide-controls">
          <b>Suggested Controls:</b>
          <p>Use <kbd>←</kbd> <kbd>→</kbd> to move, <kbd>Space</kbd> to jump or act.</p>
        </div>`);
      byId("start-sim-btn")?.addEventListener("click", () => {
        if (byId("sim-msg")) byId("sim-msg").textContent = `${g.name} is running! Use arrow keys and Spacebar.`;
      });
    }

    const rate = e.target.closest("[data-rate]");
    if (rate) {
      const g = games[Number(rate.dataset.rate)];
      openDialog(`<h2>${g.name} Reviews</h2>
        <p>${starMarkup(g.rating)}</p>
        <blockquote style="margin:10px 0;">“Classic retro challenge and nostalgic music!”</blockquote>
        <p>Community rating: ${g.rating} / 5 stars</p>`);
    }

    const img = e.target.closest("[data-img]");
    if (img) {
      const g = games[Number(img.dataset.img)];
      const fb = fallbackImgDataUrl(g.name);
      openDialog(`<h2>${g.name}</h2>
        <img class="dialog-image" src="${g.image}" alt="${g.name}" onerror="this.onerror=null;this.src='${fb}';">
        <p>${g.category} · ${g.rating} / 5 Stars</p>`);
    }

    const revView = e.target.closest("[data-review-view]");
    if (revView) {
      const r = getReviews().find(x => x.id === revView.dataset.reviewView);
      if (r) {
        const fb = fallbackImgDataUrl(r.game);
        openDialog(`<h2>${r.game}</h2>
          <img class="dialog-image" src="${r.image}" alt="${r.game}" onerror="this.onerror=null;this.src='${fb}';">
          <p><b>Reviewed by:</b> ${r.author}</p>
          <p style="margin:6px 0;">${starMarkup(r.rating)}</p>
          <blockquote style="margin:8px 0;">“${r.quote}”</blockquote>
          <div class="guide-controls"><b>Replies (${r.replies.length}):</b>${r.replies.length ? r.replies.map(x => `<p style="margin-top:4px;">• ${x}</p>`).join("") : `<p style="margin-top:4px;">No replies yet.</p>`}</div>`);
      }
    }

    const likeBtn = e.target.closest("[data-like]");
    if (likeBtn) toggleVote(likeBtn.dataset.like, "like");
    const dislikeBtn = e.target.closest("[data-dislike]");
    if (dislikeBtn) toggleVote(dislikeBtn.dataset.dislike, "dislike");

    const replyBtn = e.target.closest("[data-reply]");
    if (replyBtn) {
      const id = replyBtn.dataset.reply;
      const u = getCurrentUser();
      openDialog(`<h2>Reply to Review</h2>
        <form id="reply-form" data-rev-id="${id}">
          <label class="field-lbl">Your Name</label>
          <input id="rep-name" class="field-ctrl" value="${u ? u.username : "Guest"}" required>
          <label class="field-lbl">Reply</label>
          <textarea id="rep-body" class="field-ctrl" style="min-height:75px;" required placeholder="Write a reply..."></textarea>
          <button class="btn cyan" type="submit" style="margin-top:10px; width:100%;">Post Reply</button>
        </form>`);
    }

    const reportBtn = e.target.closest("[data-report]");
    if (reportBtn) {
      openDialog(`<h2>Report Review</h2>
        <form id="report-form" style="margin-top:10px;">
          <label class="field-lbl">Reason</label>
          <select class="field-ctrl">
            <option>Spam or off-topic</option>
            <option>Unhelpful or rude comment</option>
            <option>Other issue</option>
          </select>
          <button class="btn yellow" type="submit" style="margin-top:12px; width:100%;">Submit Report</button>
        </form>`);
    }

    const diag = e.target.closest("[data-dialog]");
    if (diag) {
      const t = diag.dataset.dialog;
      if (t === "request") {
        openDialog(`<h2>Request Games</h2>
          <div class="request-two-col">
            <form id="req-viral-form" class="request-col-box">
              <b>Viral Retro Game</b>
              <label class="field-lbl">Game Title</label>
              <input class="field-ctrl" required placeholder="e.g. Sonic, Tetris...">
              <label class="field-lbl">From where? (Which game / console / version)</label>
              <input class="field-ctrl" required placeholder="e.g. 1991 Mega Drive, Arcade...">
              <button class="btn cyan small" type="submit" style="margin-top:10px; width:100%;">Request Game</button>
            </form>
            <form id="req-genre-form" class="request-col-box">
              <b>Request a Genre</b>
              <label class="field-lbl">Genre / Style</label>
              <input class="field-ctrl" required placeholder="e.g. Sports, Fighting...">
              <label class="field-lbl">Describe what you want</label>
              <textarea class="field-ctrl" style="min-height:85px;" required placeholder="Describe the genre or retro style..."></textarea>
              <button class="btn purple small" type="submit" style="margin-top:10px; width:100%;">Request Genre</button>
            </form>
          </div>`);
      } else if (t === "review") {
        const u = getCurrentUser();
        openDialog(`<h2>Write a Review</h2>
          <form id="new-review-form">
            <label class="field-lbl">Game Title</label>
            <select id="rev-game" class="field-ctrl">
              ${games.map(g => `<option value="${g.name}">${g.name}</option>`).join("")}
            </select>
            <label class="field-lbl">Rating (Out of 5)</label>
            <div class="star-row">
              <button type="button" class="star-choice" data-pick-star="1">1 ★</button>
              <button type="button" class="star-choice" data-pick-star="2">2 ★</button>
              <button type="button" class="star-choice" data-pick-star="3">3 ★</button>
              <button type="button" class="star-choice" data-pick-star="4">4 ★</button>
              <button type="button" class="star-choice active" data-pick-star="5">5 ★</button>
            </div>
            <input type="hidden" id="rev-rating-val" value="5">
            <label class="field-lbl">Post As</label>
            <select id="rev-mode" class="field-ctrl">
              <option value="name">Username / Name</option>
              <option value="guest">Guest</option>
            </select>
            <div id="rev-name-wrap" style="margin-top:6px;">
              <input id="rev-author" class="field-ctrl" value="${u ? u.username : ""}" placeholder="Enter your name or username...">
            </div>
            <label class="field-lbl">Share Your Thoughts</label>
            <textarea id="rev-quote" class="field-ctrl" style="min-height:80px;" required placeholder="Share your thoughts..."></textarea>
            <button class="btn cyan" type="submit" style="margin-top:12px; width:100%;">Submit Review</button>
          </form>`);
        byId("rev-mode")?.addEventListener("change", function () {
          const wrap = byId("rev-name-wrap");
          if (wrap) wrap.hidden = this.value === "guest";
        });
      } else if (t === "question") {
        openDialog(`<h2>Request a Question</h2><p style="margin-top:8px;">Ask a question you'd like added to our NoMO FAQs.</p><form id="question-form" style="margin-top:10px;"><label class="field-lbl">Your Question</label><input class="field-ctrl" required placeholder="Type your question here..."><button class="btn cyan" type="submit" style="margin-top:12px; width:100%;">Submit Question</button></form>`);
      } else if (t === "about") {
        openDialog(`<h2>About Our Online Community</h2><p style="margin-top:8px;">Welcome to the <b>NoMO Online Community</b>—a welcoming space for retro gaming fans to explore classic games, post honest star reviews, reply to other players, and request retro titles or genres for the hub.</p>`);
      } else if (t === "guidelines") {
        openDialog(`<h2>Community Guidelines</h2><p style="margin-top:8px;">Keep reviews respectful, honest, and free from spam or personal details.</p>`);
      } else if (t === "support") {
        openDialog(`<h2>Contact / Support</h2><form id="support-form" style="margin-top:10px;"><label class="field-lbl">Your Email</label><input type="email" class="field-ctrl" required placeholder="you@example.co.uk"><label class="field-lbl">Message</label><textarea class="field-ctrl" style="min-height:80px;" required placeholder="How can we help?"></textarea><button class="btn cyan" type="submit" style="margin-top:12px; width:100%;">Send Message</button></form>`);
      } else if (t === "resources") {
        openDialog(`<h2>Online Retro Gaming Websites</h2><div class="archive-links"><a class="archive-link" href="https://www.retrogames.cc/" target="_blank" rel="noopener noreferrer"><span>RetroGames.cc — Online Retro Games</span><span>Open ↗</span></a><a class="archive-link" href="https://playclassic.games/" target="_blank" rel="noopener noreferrer"><span>PlayClassic.games — Classic Games in Browser</span><span>Open ↗</span></a><a class="archive-link" href="https://retroonline.net/" target="_blank" rel="noopener noreferrer"><span>Retro Online — Browser Retro Gaming</span><span>Open ↗</span></a></div>`);
      } else if (t === "privacy") {
        openDialog(`<h2>Privacy Policy</h2><p style="margin-top:8px;">NoMO stores your favourites, profile details, and display settings locally in your browser.</p>`);
      } else if (t === "terms") {
        openDialog(`<h2>Terms and Conditions</h2><p style="margin-top:8px;">Use NoMO respectfully and enjoy classic games for personal entertainment.</p>`);
      } else if (t === "legal") {
        openDialog(`<h2>Legal Information</h2><p style="margin-top:8px;">© NoMO (Replay the Classics), UK.</p>`);
      }
    }

    const pickStar = e.target.closest("[data-pick-star]");
    if (pickStar) {
      const val = Number(pickStar.dataset.pickStar);
      if (byId("rev-rating-val")) byId("rev-rating-val").value = String(val);
      document.querySelectorAll("[data-pick-star]").forEach(b => b.classList.toggle("active", Number(b.dataset.pickStar) <= val));
    }

    const acc = e.target.closest("[data-account-panel]");
    if (acc) renderPanel(acc.dataset.accountPanel);

    const avBtn = e.target.closest("[data-av]");
    if (avBtn) {
      const chosen = avBtn.dataset.av;
      if (byId("av-now")) byId("av-now").textContent = chosen;
      document.querySelectorAll("[data-av]").forEach(b => b.classList.toggle("active", b.dataset.av === chosen));
      const meta = getProfileMeta();
      meta.avatar = chosen;
      saveProfileMeta(meta);
      const u = getCurrentUser();
      if (u) { u.avatar = chosen; setCurrentUser(u); saveUsers(getUsers().map(x => x.email === u.email ? u : x)); }
    }

    if (e.target.id === "save-status-btn") {
      const statusInput = byId("profile-status-input");
      if (statusInput) {
        const meta = getProfileMeta();
        meta.status = statusInput.value.trim() || "Ready to play classics";
        saveProfileMeta(meta);
        renderPanel("profile");
      }
    }

    if (e.target.id === "set-light") { applyTheme(false); renderPanel("settings"); }
    if (e.target.id === "set-dark") { applyTheme(true); renderPanel("settings"); }
    if (e.target.id === "set-sm") stepFont(-1);
    if (e.target.id === "set-lg") stepFont(1);
    if (e.target.id === "set-con") { applyContrast(!document.body.classList.contains("contrast")); renderPanel("settings"); }
  });

  function renderPanel(mode) {
    const p = byId("account-detail");
    if (!p) return;
    p.hidden = false;
    p.dataset.mode = mode;

    const u = getCurrentUser();
    const favs = getFavs();
    const meta = getProfileMeta();
    const activeChar = u?.avatar || meta.avatar || "🕹️";
    const characters = ["🕹️", "👾", "🐧", "🚀", "🐱", "⭐"];

    if (mode === "profile") {
      p.innerHTML = `<h2>Your Profile</h2><div class="profile-box"><div><div class="avatar-circle" id="av-now">${activeChar}</div><div class="avatar-choices">${characters.map(ch => `<button type="button" class="${ch === activeChar ? "active" : ""}" data-av="${ch}">${ch}</button>`).join("")}</div></div><div style="flex:1; min-width:240px;"><p><b>Player Name:</b> ${u ? u.username : "Guest Player"}</p><p style="margin-top:6px;"><b>Current Vibe / Status:</b> ${meta.status || "Ready to play classics"}</p><p style="margin-top:6px;"><b>Saved Games:</b> ${favs.size}</p><label class="field-lbl" for="profile-status-input">Update Status</label><div style="display:flex; gap:8px; flex-wrap:wrap;"><input id="profile-status-input" class="field-ctrl" style="max-width:280px;" value="${meta.status || ""}"><button type="button" class="btn cyan small" id="save-status-btn">Save Status</button></div></div></div>`;
    } else if (mode === "favourites") {
      const saved = games.filter(g => favs.has(g.name));
      p.innerHTML = `<h2>Favourites / Saved Games</h2>${saved.length ? `<div class="game-grid" style="margin-top:14px;">${saved.map(g => gameCard(g, games.indexOf(g))).join("")}</div>` : `<p style="margin-top:8px;">No games saved yet.</p>`}`;
    } else {
      const dark = document.body.classList.contains("dark-mode");
      const con = document.body.classList.contains("contrast");
      p.innerHTML = `<h2>Account Settings</h2><div style="max-width:460px; margin-top:12px;"><div class="setting-row"><span>Appearance</span><span><button type="button" class="access-btn ${!dark ? "active" : ""}" id="set-light">Light</button> <button type="button" class="access-btn ${dark ? "active" : ""}" id="set-dark">Dark</button></span></div><div class="setting-row"><span>Text size</span><span><button type="button" class="access-btn" id="set-sm">A−</button> <button type="button" class="access-btn" id="set-lg">A+</button></span></div><div class="setting-row"><span>High contrast</span><button type="button" class="access-btn ${con ? "active" : ""}" id="set-con">${con ? "On" : "Off"}</button></div></div>`;
    }
  }

  if (params.get("open")) document.querySelector(`[data-dialog="${params.get("open")}"]`)?.click();
  if (params.get("panel") && byId("account-detail")) renderPanel(params.get("panel"));

  document.addEventListener("submit", e => {
    if (e.target.id === "new-review-form") {
      e.preventDefault();
      const gameName = byId("rev-game").value;
      const rating = Number(byId("rev-rating-val").value || 5);
      const isGuest = byId("rev-mode")?.value === "guest";
      const author = isGuest ? "Guest" : ((byId("rev-author")?.value || "").trim() || "Guest");
      const quote = byId("rev-quote").value.trim();
      const gObj = games.find(x => x.name === gameName) || games[0];
      const list = getReviews();
      list.unshift({ id: "r-" + Date.now(), game: gameName, author, rating, quote, image: gObj.image, likes: 0, dislikes: 0, replies: [] });
      saveReviews(list);
      renderReviews();
      openDialog(`<h2>Review Posted!</h2><p style="margin-top:8px;">Thanks <b>${author}</b>! Your review for <b>${gameName}</b> is now live.</p>`);
    } else if (e.target.id === "reply-form") {
      e.preventDefault();
      const id = e.target.dataset.revId;
      const who = byId("rep-name").value.trim() || "Guest";
      const txt = byId("rep-body").value.trim();
      const list = getReviews();
      const target = list.find(x => x.id === id);
      if (target && txt) { target.replies.push(`${who}: ${txt}`); saveReviews(list); renderReviews(); }
      closeDialog();
    } else if (["req-viral-form", "req-genre-form", "question-form", "support-form", "report-form", "reset-form"].includes(e.target.id)) {
      e.preventDefault();
      openDialog(`<h2>Sent!</h2><p style="margin-top:8px;">Your submission has been received.</p>`);
    }
  });
});