// ============================================================
// Browser Storage & Web Platform Features - beginner demo
// Open this project through localhost (see README.md).
// ============================================================

// A tiny helper to display a message inside an element.
function showMessage(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

// -------------------- 02. COOKIES --------------------
const cookieName = "classDemoCookie";

document.getElementById("setCookieBtn").addEventListener("click", function () {
  const value = document.getElementById("cookieValue").value;
  // max-age=604800 means 7 days. path=/ makes it available across this site.
  document.cookie = `${encodeURIComponent(cookieName)}=${encodeURIComponent(value)}; max-age=604800; path=/; SameSite=Lax`;
  showMessage("cookieOutput", `Cookie saved. Current cookies: ${document.cookie || "(none visible to JavaScript)"}`);
});

document.getElementById("readCookieBtn").addEventListener("click", function () {
  const cookie = document.cookie.split("; ").find((item) => item.startsWith(`${encodeURIComponent(cookieName)}=`));
  if (cookie) {
    const value = decodeURIComponent(cookie.substring(cookie.indexOf("=") + 1));
    showMessage("cookieOutput", `Found cookie value: ${value}`);
  } else {
    showMessage("cookieOutput", "Cookie not found. Click Set cookie first.");
  }
});

document.getElementById("deleteCookieBtn").addEventListener("click", function () {
  // To delete a cookie, set its age to zero using the same path.
  document.cookie = `${encodeURIComponent(cookieName)}=; max-age=0; path=/; SameSite=Lax`;
  showMessage("cookieOutput", "Demo cookie deleted.");
});

// -------------------- 03. LOCAL STORAGE --------------------
document.getElementById("saveLocalBtn").addEventListener("click", function () {
  const key = document.getElementById("localKey").value.trim();
  const value = document.getElementById("localValue").value;
  if (!key) return showMessage("localOutput", "Please enter a key before saving.");
  localStorage.setItem(key, value); // Storage values are strings.
  showMessage("localOutput", `Saved! Key: ${key} | Value: ${value}`);
});

document.getElementById("readLocalBtn").addEventListener("click", function () {
  const key = document.getElementById("localKey").value.trim();
  const value = localStorage.getItem(key);
  showMessage("localOutput", value === null ? `No item found for key: ${key}` : `Retrieved value: ${value}`);
});

document.getElementById("removeLocalBtn").addEventListener("click", function () {
  const key = document.getElementById("localKey").value.trim();
  localStorage.removeItem(key);
  showMessage("localOutput", `Removed item with key: ${key}`);
});

document.getElementById("clearLocalBtn").addEventListener("click", function () {
  // This clears all Local Storage for this website, including the task list/profile.
  const confirmed = confirm("Clear ALL Local Storage data for this demo website?");
  if (confirmed) {
    localStorage.clear();
    renderTasks();
    showMessage("localOutput", "All Local Storage data for this website has been cleared.");
  }
});

// -------------------- 04. SESSION STORAGE --------------------
document.getElementById("saveSessionBtn").addEventListener("click", function () {
  const value = document.getElementById("sessionValue").value;
  sessionStorage.setItem("classSessionMessage", value);
  showMessage("sessionOutput", `Saved in this tab: ${value}`);
});

document.getElementById("readSessionBtn").addEventListener("click", function () {
  const value = sessionStorage.getItem("classSessionMessage");
  showMessage("sessionOutput", value === null ? "No session message saved in this tab." : `Retrieved from this tab: ${value}`);
});

document.getElementById("removeSessionBtn").addEventListener("click", function () {
  sessionStorage.removeItem("classSessionMessage");
  showMessage("sessionOutput", "Session message removed from this tab.");
});

// -------------------- 05. STORE AND RETRIEVE --------------------
document.getElementById("saveProfileBtn").addEventListener("click", function () {
  const name = document.getElementById("profileName").value.trim();
  const course = document.getElementById("profileCourse").value.trim();
  if (!name || !course) return showMessage("profileOutput", "Enter both your name and course first.");
  localStorage.setItem("profileName", name);
  localStorage.setItem("profileCourse", course);
  showMessage("profileOutput", `Profile saved for ${name}. Course: ${course}.`);
});

document.getElementById("loadProfileBtn").addEventListener("click", function () {
  const name = localStorage.getItem("profileName");
  const course = localStorage.getItem("profileCourse");
  if (!name || !course) return showMessage("profileOutput", "No complete profile found. Save one first.");
  document.getElementById("profileName").value = name;
  document.getElementById("profileCourse").value = course;
  showMessage("profileOutput", `Loaded profile: ${name} is learning ${course}.`);
});

document.getElementById("deleteProfileBtn").addEventListener("click", function () {
  localStorage.removeItem("profileName");
  localStorage.removeItem("profileCourse");
  showMessage("profileOutput", "Saved profile deleted.");
});

// -------------------- 06. JSON --------------------
document.getElementById("jsonSaveBtn").addEventListener("click", function () {
  const name = document.getElementById("jsonName").value.trim();
  const age = Number(document.getElementById("jsonAge").value);
  if (!name || !Number.isFinite(age) || age < 1) return showMessage("jsonOutput", "Enter a name and a valid age.");
  const student = { name: name, age: age };
  const jsonText = JSON.stringify(student);
  localStorage.setItem("jsonStudent", jsonText);
  showMessage("jsonOutput", `JavaScript object:\n${JSON.stringify(student, null, 2)}\n\nSaved JSON text:\n${jsonText}`);
});

document.getElementById("jsonReadBtn").addEventListener("click", function () {
  const savedText = localStorage.getItem("jsonStudent");
  if (!savedText) return showMessage("jsonOutput", "No JSON data found. Click Create object and save JSON first.");
  try {
    const restoredStudent = JSON.parse(savedText);
    showMessage("jsonOutput", `Text retrieved from storage:\n${savedText}\n\nObject rebuilt using JSON.parse():\nName: ${restoredStudent.name}\nAge: ${restoredStudent.age}`);
  } catch (error) {
    showMessage("jsonOutput", `Could not read JSON: ${error.message}`);
  }
});

// -------------------- 08. BROWSER HISTORY --------------------
let historyStep = 0;
function showHistoryState() {
  const state = history.state;
  const label = state && state.demoLabel ? state.demoLabel : "Home / original page state";
  document.getElementById("historyState").textContent = `Current demo state: ${label}`;
  showMessage("historyOutput", `History length reported by browser: ${history.length}\nCurrent state: ${label}\nCurrent URL: ${location.href}`);
}

document.getElementById("pushHistoryBtn").addEventListener("click", function () {
  historyStep += 1;
  const url = new URL(location.href);
  url.searchParams.set("step", String(historyStep));
  history.pushState({ demoLabel: `Step ${historyStep}` }, "", url);
  showHistoryState();
});

document.getElementById("backHistoryBtn").addEventListener("click", function () {
  history.back();
  showMessage("historyOutput", "Back requested. The page state updates when the browser completes the navigation.");
});

document.getElementById("forwardHistoryBtn").addEventListener("click", function () {
  history.forward();
  showMessage("historyOutput", "Forward requested. The page state updates when the browser completes the navigation.");
});

window.addEventListener("popstate", function () {
  const stepFromUrl = Number(new URLSearchParams(location.search).get("step"));
  historyStep = Number.isFinite(stepFromUrl) ? stepFromUrl : 0;
  showHistoryState();
});
showHistoryState();

// -------------------- 09. LOCATION OBJECT --------------------
function renderLocation() {
  const info = [
    ["href", location.href],
    ["hostname", location.hostname],
    ["pathname", location.pathname],
    ["protocol", location.protocol],
    ["search", location.search || "(no query string)"],
    ["hash", location.hash || "(no hash)"],
  ];
  document.getElementById("locationOutput").innerHTML = info.map(([key, value]) => `<strong>${key}</strong><span>${escapeHtml(value)}</span>`).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character];
  });
}

document.getElementById("changeHashBtn").addEventListener("click", function () {
  location.hash = "browser-location-demo";
  renderLocation();
});
document.getElementById("reloadBtn").addEventListener("click", function () {
  location.reload();
});
window.addEventListener("hashchange", renderLocation);
renderLocation();

// -------------------- 10. NAVIGATOR OBJECT --------------------
function renderNavigator() {
  const info = [
    ["language", navigator.language || "Not available"],
    ["languages", (navigator.languages || []).join(", ") || "Not available"],
    ["onLine", String(navigator.onLine)],
    ["cookieEnabled", String(navigator.cookieEnabled)],
    ["geolocation", navigator.geolocation ? "Available" : "Not available"],
    ["clipboard", navigator.clipboard ? "Available" : "Not available"],
    ["userAgent", navigator.userAgent || "Not available"],
  ];
  document.getElementById("navigatorOutput").innerHTML = info.map(([key, value]) => `<strong>${key}</strong><span>${escapeHtml(value)}</span>`).join("");
}
window.addEventListener("online", renderNavigator);
window.addEventListener("offline", renderNavigator);
renderNavigator();

// -------------------- 11. GEOLOCATION API --------------------
document.getElementById("getLocationBtn").addEventListener("click", function () {
  if (!navigator.geolocation) {
    return showMessage("geoOutput", "Geolocation is not supported by this browser.");
  }
  showMessage("geoOutput", "Requesting permission and checking location...");
  navigator.geolocation.getCurrentPosition(
    function (position) {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      const accuracy = Math.round(position.coords.accuracy);
      showMessage("geoOutput", `Location received!\nLatitude: ${latitude}\nLongitude: ${longitude}\nAccuracy: about ${accuracy} metres.\nOnly share location when you trust the website.`);
    },
    function (error) {
      const messages = {
        1: "Permission was denied. You can allow it in the browser's site settings.",
        2: "The device could not determine the location.",
        3: "The location request timed out. Try again.",
      };
      showMessage("geoOutput", messages[error.code] || `Location error: ${error.message}`);
    },
    { enableHighAccuracy: false, timeout: 15000, maximumAge: 30000 }
  );
});

// -------------------- 12. CLIPBOARD API --------------------
document.getElementById("copyBtn").addEventListener("click", async function () {
  const text = document.getElementById("clipboardText").value;
  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    return showMessage("clipboardOutput", "Clipboard API is not available here. Open this page through localhost or HTTPS in a supported browser.");
  }
  try {
    await navigator.clipboard.writeText(text);
    showMessage("clipboardOutput", "Copied successfully! Now paste into a text editor to see the result.");
  } catch (error) {
    showMessage("clipboardOutput", `Copy failed: ${error.message}. Check browser permissions and try again.`);
  }
});

// -------------------- 13. WEB APIs --------------------
document.getElementById("domChangeBtn").addEventListener("click", function () {
  document.getElementById("domDemoText").textContent = "The DOM API changed this text when you clicked the button!";
});

let timerInterval = null;
let seconds = 0;
document.getElementById("startTimerBtn").addEventListener("click", function () {
  if (timerInterval !== null) return; // Prevent multiple timers running together.
  timerInterval = setInterval(function () {
    seconds += 1;
    showMessage("timerValue", String(seconds));
  }, 1000);
});
document.getElementById("stopTimerBtn").addEventListener("click", function () {
  clearInterval(timerInterval);
  timerInterval = null;
});
document.getElementById("resetTimerBtn").addEventListener("click", function () {
  clearInterval(timerInterval);
  timerInterval = null;
  seconds = 0;
  showMessage("timerValue", "0");
});

document.getElementById("fetchBtn").addEventListener("click", async function () {
  showMessage("fetchOutput", "Loading sample.json...");
  try {
    const response = await fetch("sample.json");
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const data = await response.json();
    showMessage("fetchOutput", JSON.stringify(data, null, 2));
  } catch (error) {
    showMessage("fetchOutput", `Could not load sample.json: ${error.message}. Make sure you started the local server and opened the page using http://localhost.`);
  }
});

// -------------------- 14. CLIENT-SIDE PERSISTENCE --------------------
const taskStorageKey = "classDemoTasks";
function getTasks() {
  try {
    return JSON.parse(localStorage.getItem(taskStorageKey) || "[]");
  } catch (error) {
    console.error("Could not read saved tasks:", error);
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(taskStorageKey, JSON.stringify(tasks));
}

function renderTasks() {
  const tasks = getTasks();
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach(function (task, index) {
    const item = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = task;
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete task ${task}`);
    deleteButton.addEventListener("click", function () {
      const updatedTasks = getTasks();
      updatedTasks.splice(index, 1);
      saveTasks(updatedTasks);
      renderTasks();
      showMessage("taskOutput", "Task deleted and the updated list was saved.");
    });
    item.append(text, deleteButton);
    list.appendChild(item);
  });
  if (tasks.length === 0) showMessage("taskOutput", "No tasks yet. Add one above.");
}

document.getElementById("addTaskBtn").addEventListener("click", function () {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  if (!task) return showMessage("taskOutput", "Type a task before adding it.");
  const tasks = getTasks();
  tasks.push(task);
  saveTasks(tasks);
  input.value = "";
  renderTasks();
  showMessage("taskOutput", "Task added and saved in Local Storage.");
});

document.getElementById("clearTasksBtn").addEventListener("click", function () {
  localStorage.removeItem(taskStorageKey);
  renderTasks();
  showMessage("taskOutput", "All tasks deleted.");
});

// Show any previously saved tasks when the page first opens.
renderTasks();
// Testing the jason
