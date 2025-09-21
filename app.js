// =============================
// PillCare App – app.js
// =============================

let reminders = [];
let missedPills = [];

/* === Core Features === */
function addReminder() {
const name = document.getElementById("medicineName").value;
const time = document.getElementById("reminderTime").value;
const day = document.getElementById("daySelect").value;
if (name && time) {
reminders.push({ name, time, day });
renderReminders();
scheduleAlarm(name, time);
} else {
alert("Please enter medicine name and time!");
}
}

function renderReminders() {
const list = document.getElementById("reminderList");
list.innerHTML = "";
reminders.forEach((item, index) => {
const li = document.createElement("li");
li.textContent = `💊 ${item.name} at ${item.time} on ${item.day}`;
const delBtn = document.createElement("button");
delBtn.textContent = "❌";
delBtn.classList.add("btn-red");
delBtn.onclick = () => deleteReminder(index);
li.appendChild(delBtn);
list.appendChild(li);
});
}

function deleteReminder(index) {
reminders.splice(index, 1);
renderReminders();
}

function scheduleAlarm(name, time) {
const now = new Date();
const [hours, minutes] = time.split(":");
const alarmTime = new Date();
alarmTime.setHours(hours, minutes, 0, 0);
if (alarmTime <= now) alarmTime.setDate(alarmTime.getDate() + 1);
const delay = alarmTime.getTime() - now.getTime();
setTimeout(() => triggerAlarm(name), delay);
}

function triggerAlarm(name) {
showBanner(name);
if (Notification.permission === "granted") {
new Notification("Pill Reminder 💊", { body: `Time to take: ${name}` });
} else if (Notification.permission !== "denied") {
Notification.requestPermission();
}
}

function measureHealth() {
const result = document.getElementById("healthResult");
result.textContent = "Measuring...";
setTimeout(() => {
const bp = Math.floor(Math.random() * 40) + 100;
const pulse = Math.floor(Math.random() * 40) + 60;
const temp = (36 + Math.random()).toFixed(1);
result.textContent = `BP: ${bp}/80, Pulse: ${pulse}, Temp: ${temp}°C`;
}, 2000);
}

function addMissedPill() {
const date = new Date().toLocaleDateString();
missedPills.push(date);
renderMissedPills();
}

function renderMissedPills() {
const list = document.getElementById("missedList");
list.innerHTML = "";
missedPills.forEach((date, index) => {
const li = document.createElement("li");
li.textContent = `❌ Missed pill on ${date}`;
const delBtn = document.createElement("button");
delBtn.textContent = "🗑️";
delBtn.classList.add("btn-red");
delBtn.onclick = () => deleteMissed(index);
li.appendChild(delBtn);
list.appendChild(li);
});
}

function deleteMissed(index) {
missedPills.splice(index, 1);
renderMissedPills();
}

/* === Notification Banner === */
const banner = document.getElementById("pillBanner");
const bannerText = document.getElementById("pillBannerText");
const takenBtn = document.getElementById("pillTakenBtn");
const missedBtn = document.getElementById("pillMissedBtn");
const missedMusic = document.getElementById("missedMusic");

function showBanner(medicine) {
bannerText.textContent = `💊 Time to take: ${medicine}`;
banner.hidden = false;
setTimeout(() => banner.classList.add("show"), 10);
}
function hideBanner() {
banner.classList.remove("show");
setTimeout(() => banner.hidden = true, 600);
}
takenBtn.onclick = () => hideBanner();
missedBtn.onclick = () => { hideBanner(); playMissingMusic(); addMissedPill(); };

function playMissingMusic() {
if (missedMusic) {
missedMusic.currentTime = 0;
missedMusic.play().catch(() => console.log("Autoplay blocked"));
}
}

/* === Motivation === */
const motivations = [
"Your health is your wealth – take care of it!",
"Every pill brings you closer to recovery 💊",
"Stay strong, you’re doing amazing 🌟",
"Healing takes time – be patient ❤️",
"One step at a time, one pill at a time ✅"
];
function showMotivation() {
const random = motivations[Math.floor(Math.random() * motivations.length)];
document.getElementById("motivationText").textContent = random;
}

/* === Share Features === */
function shareWhatsApp() {
let message = "📋 PillCare Reminders:\n";
reminders.forEach(r => {
message += `💊 ${r.name} at ${r.time} on ${r.day}\n`;
});
const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
window.open(url, "_blank");
}

function shareEmail() {
let subject = "PillCare Reminder Report";
let body = "📋 PillCare Reminders:\n";
reminders.forEach(r => {
body += `💊 ${r.name} at ${r.time} on ${r.day}\n`;
});
const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
window.location.href = mailto;
}

/* === Weekly Report (TXT for compatibility) === */
function downloadWeeklyReport() {
if (missedPills.length === 0) { alert("No missed pills to report!"); return; }
const sevenDaysAgo = new Date(Date.now() - 7*24*60*60*1000);
const weekList = missedPills.filter(d => new Date(d) >= sevenDaysAgo);
if (weekList.length === 0) { alert("No missed pills in the last 7 days."); return; }
let report = "Weekly Missed Pill Report\n\n";
weekList.forEach(d => report += `❌ Missed pill on ${d}\n`);
const blob = new Blob([report], { type: "text/plain" });
const url = URL.createObjectURL(blob);
const a = document.createElement("a");
a.href = url;
a.download = "Weekly_Missed_Pills_Report.txt";
document.body.appendChild(a);
a.click();
a.remove();
URL.revokeObjectURL(url);
}
if ('serviceWorker' in navigator) {
navigator.serviceWorker.register('sw.js')
.then(() => console.log("Service Worker Registered"))
.catch(err => console.error("SW Registration failed:", err));
}
