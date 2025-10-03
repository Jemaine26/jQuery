// Auto-update footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Section scroll animation
const sections = document.querySelectorAll("section");
const options = { threshold: 0.2 };

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate__fadeInUp"); 
      observer.unobserve(entry.target); 
    }
  });
}, options);

sections.forEach(section => {
  section.classList.add("animate__animated");
  observer.observe(section);
});

document.body.style.overflow = "hidden";

// Create fullscreen greeting overlay
const overlay = document.createElement("div");
overlay.id = "greetingOverlay";
overlay.style.position = "fixed";
overlay.style.top = "0";
overlay.style.left = "0";
overlay.style.width = "100%";
overlay.style.height = "100%";
overlay.style.backgroundColor = "rgba(255,255,255,0.95)";
overlay.style.display = "flex";
overlay.style.justifyContent = "center";
overlay.style.alignItems = "center";
overlay.style.flexDirection = "column";
overlay.style.zIndex = "9999";
overlay.style.textAlign = "center";
overlay.style.padding = "20px";

// Get current date, time, and motivational quote
const now = new Date();
const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const quotes = {
  Sunday: "🌼 'Let today be full of sunshine and smiles.'",
  Monday: "🌟 'A new week, a new chance to shine.'",
  Tuesday: "💡 'Believe in yourself and take that next step.'",
  Wednesday: "✨ 'Midweek magic: keep going, you’re doing great.'",
  Thursday: "🔥 'Every day is a new chance to shine brighter than yesterday.'",
  Friday: "🎶 'Smile often, dream big, and let your heart guide you'",
  Saturday: "🌈 'Adventure and laughter make the perfect Saturday.'"
};

const dayName = days[now.getDay()];
const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const dateString = now.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

// Insert greeting message into overlay
overlay.innerHTML = `
  <div class="greeting-content">
    <h1 class="fw-bold" id="welcomeMessage">👋 Hello! It's me, Guest</h1>
    <h3 class="mb-4">It's nice to meet you — welcome to my portfolio!</h3>
    <p><strong>${dateString}</strong> — ${timeString}</p>
    <h4 class="mt-4"><em>📖 Today’s Quote:</em></h4>
    <p class="fs-5">${quotes[dayName]}</p>
    <button class="btn btn-lg btn-outline-dark mt-4" id="closeGreeting">Enter Portfolio</button>
  </div>
`;

document.body.appendChild(overlay);

// Close greeting overlay and re-enable scroll
const closeBtn = document.getElementById("closeGreeting");
if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    overlay.remove();
    document.body.style.overflow = "auto"; 
  });
}

// Run only on index.html
if (window.location.pathname.includes("index.html") || window.location.pathname === "/") {
  let currentUser = localStorage.getItem("loggedInUser");
  if (!currentUser) {
    window.location.href = "login.html";
  } else {
    // Navbar
    let navBrand = document.querySelector(".navbar-brand");
    if (navBrand) {
      navBrand.textContent = "Welcome, " + currentUser;
    }
    // About section
    let welcomeMsg = document.getElementById("welcomeMessage");
    if (welcomeMsg) {
      welcomeMsg.textContent = "👋 Hello! " + currentUser;
    }
  }
}

// Logout function (can be called from button)
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}

