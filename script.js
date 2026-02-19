function showSection(id) {
    document.querySelectorAll(".section").forEach(sec =>
        sec.classList.remove("active")
    );
    document.getElementById(id).classList.add("active");
}

/* LOGIN */
function loginUser() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (!user || !pass) {
        showNotification("Enter Username & Password ⚠");
        return;
    }

    document.getElementById("appNavbar").classList.remove("hidden");
    showSection("scanPage");
    showNotification("Login Successful ✅");
}

/* SMART URL CHECK */
function checkURL() {
    const url = document.getElementById("urlInput").value.trim();

    if (!url) {
        showNotification("Enter URL First ⚠");
        return;
    }

    let riskScore = 0;

    if (!url.startsWith("https://")) riskScore += 40;

    const suspiciousWords = ["login","verify","update","bank","secure"];
    suspiciousWords.forEach(word => {
        if (url.toLowerCase().includes(word)) riskScore += 15;
    });

    const dotCount = (url.match(/\./g) || []).length;
    if (dotCount > 3) riskScore += 20;

    const resultText = document.getElementById("resultText");

    if (riskScore < 30) {
        resultText.className = "safe";
        resultText.innerHTML = `✅ SAFE<br>Risk Score: ${riskScore}%`;
    } else {
        resultText.className = "danger";
        resultText.innerHTML = `⚠️ PHISHING RISK<br>Risk Score: ${riskScore}%`;
    }

    addToHistory(url);
    showSection("resultSection");
}

/* HISTORY STORAGE */
function addToHistory(url) {
    let history = JSON.parse(localStorage.getItem("scanHistory")) || [];
    history.push(url);
    localStorage.setItem("scanHistory", JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    const list = document.getElementById("historyList");
    list.innerHTML = "";
    let history = JSON.parse(localStorage.getItem("scanHistory")) || [];

    history.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}

window.onload = renderHistory;

/* DELETE HISTORY */
function deleteHistory() {
    localStorage.removeItem("scanHistory");
    renderHistory();
    showNotification("History Deleted 🗑");
}

/* LOGOUT */
function logoutUser() {
    document.getElementById("appNavbar").classList.add("hidden");
    showSection("homePage");
    showNotification("Logged Out 🚪");
}

/* NOTIFICATION */
function showNotification(message) {
    const box = document.getElementById("notification");
    box.innerHTML = message;
    box.classList.add("show");

    setTimeout(() => {
        box.classList.remove("show");
    }, 3000);
}
