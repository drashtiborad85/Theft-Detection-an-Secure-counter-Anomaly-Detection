function addLog(message) {
    const logBox = document.getElementById("pos-logs");
    const timestamp = new Date().toLocaleTimeString();

    const newLog = document.createElement("div");
    newLog.textContent = `[${timestamp}] ${message}`;

    logBox.appendChild(newLog);
    logBox.scrollTop = logBox.scrollHeight;
}

function updateDrawerStatus(isOpen, isAnomaly = false) {
    const status = document.getElementById("drawer-status");

    if (isOpen) {
        status.textContent = "OPEN";
        status.classList.remove("safe");
        status.classList.add("danger");
    } else {
        status.textContent = "CLOSED";
        status.classList.remove("danger");
        status.classList.add("safe");
    }

    if (isAnomaly) {
        addAlert("🚨 Unauthorized Drawer Access Detected!");
    }
}

function addAlert(message) {
    const alertBox = document.getElementById("alerts");
    const timestamp = new Date().toLocaleTimeString();

    const alert = document.createElement("div");
    alert.textContent = `[${timestamp}] ${message}`;
    alert.style.color = "#dc2626";

    alertBox.appendChild(alert);
    alertBox.scrollTop = alertBox.scrollHeight;
}