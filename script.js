// Demo user (sirf practice ke liye)
const USER = { email: "demo@example.com", password: "Demo@123" };
const KEY = "loggedInUser"; // storage mein session ka naam

// getElementById ka shortcut
const $ = (id) => document.getElementById(id);

// Email ka format check
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Session hai toh dashboard, warna login form
function render() {
    const email = localStorage.getItem(KEY) || sessionStorage.getItem(KEY);
    $("loginView").hidden = Boolean(email);
    $("dashboard").hidden = !email;
    $("userEmail").textContent = email || "";
}

// Har pass hone wale rule ka 1 point
function getScore(password) {
    const rules = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/];
    return rules.filter((rule) => rule.test(password)).length;
}

// Strength bar aur text update
function updateStrength() {
    const value = $("password").value;
    const score = getScore(value);
    const names = ["Very weak", "Weak", "Fair", "Good", "Strong"];
    $("meter").value = score;
    $("strength").textContent = value ? names[score] : "";
}

// Har typing par strength check
$("password").addEventListener("input", updateStrength);

// Password Show/Hide
$("toggle").addEventListener("click", () => {
    const hiddenNow = $("password").type === "password";
    $("password").type = hiddenNow ? "text" : "password";
    $("toggle").textContent = hiddenNow ? "Hide" : "Show";
});

// Login button dabane par
$("loginForm").addEventListener("submit", (event) => {
    event.preventDefault(); // page reload rokna

    const email = $("email").value.trim().toLowerCase();
    const password = $("password").value;

    // Error messages
    $("emailError").textContent = emailRegex.test(email) ? "" : "Enter a valid email address.";
    $("passwordError").textContent = password ? "" : "Enter your password.";
    $("formError").textContent = "";

    if (!emailRegex.test(email) || !password) return;

    if (email !== USER.email || password !== USER.password) {
        $("formError").textContent = "Email or password is incorrect.";
        return;
    }

    // Remember me: browser band hone ke baad bhi login, warna sirf is tab mein
    const storage = $("remember").checked ? localStorage : sessionStorage;
    storage.setItem(KEY, email);

    $("loginForm").reset();
    updateStrength();
    render();
});

// Logout: session mitana
$("logout").addEventListener("click", () => {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
    render();
});

// Page khulte hi chalega
render();