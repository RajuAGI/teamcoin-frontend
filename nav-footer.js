const BACKEND = "https://teamcoin-backend.onrender.com"; // ← यहाँ अपना Render URL डालो

const NAV_HTML = `
<nav>
  <div class="logo">🪙Team<span>Coin</span></div>
  <button class="nav-toggle" onclick="toggleNav()">☰</button>
  <ul id="navLinks">
    <li><a href="index.html">🏠 Home</a></li>
    <li><a href="dashboard.html">📊 Dashboard</a></li>
    <li><a href="team.html">👥 Team</a></li>
    <li><a href="leaderboard.html">🏆 Leaderboard</a></li>
    <li><a href="transfer.html">💸 Transfer</a></li>
    <li id="navAuthLink"><a href="login.html" class="nav-login-btn">🔐 Login</a></li>
  </ul>
</nav>
`;

const FOOTER_HTML = `
<footer>
  <p>© 2025 TeamCoin — DAO Governance Platform | सभी अधिकार सुरक्षित</p>
</footer>
`;

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("nav-placeholder");
  if (nav) nav.innerHTML = NAV_HTML;
  const footer = document.getElementById("footer-placeholder");
  if (footer) footer.innerHTML = FOOTER_HTML;

  // Active link
  const page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav ul a").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  // Auth state
  const token = localStorage.getItem("tc_token");
  const username = localStorage.getItem("tc_username");
  const authLink = document.getElementById("navAuthLink");
  if (token && username && authLink) {
    authLink.innerHTML = `
      <a href="dashboard.html" style="color:var(--gold);font-weight:700">
        👤 ${username}
      </a>
      <a href="#" onclick="logout()" style="color:var(--muted);font-size:12px;margin-left:8px">Logout</a>
    `;
  }
});

function toggleNav() {
  document.getElementById("navLinks")?.classList.toggle("active");
}

function logout() {
  localStorage.removeItem("tc_token");
  localStorage.removeItem("tc_username");
  localStorage.removeItem("tc_referral");
  window.location.href = "login.html";
}

function getToken() { return localStorage.getItem("tc_token"); }
function getUsername() { return localStorage.getItem("tc_username"); }

function requireAuth() {
  if (!getToken()) {
    window.location.href = "login.html";
    return false;
  }
  return true;
}

function showAlert(id, msg, type = "success") {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = `alert alert-${type}`;
  el.innerHTML = (type === "success" ? "✅ " : type === "error" ? "❌ " : "ℹ️ ") + msg;
  el.style.display = "flex";
  setTimeout(() => el.style.display = "none", 4000);
}

async function apiCall(endpoint, method = "GET", body = null) {
  const opts = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(getToken() ? { "Authorization": `Bearer ${getToken()}` } : {})
    }
  };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`${BACKEND}${endpoint}`, opts);
  return res.json();
}
