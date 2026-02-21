const API_BASE = "http://127.0.0.1:5000";

async function sendPosEvent() {
    const response = await fetch(`${API_BASE}/pos-event`, {
        method: "POST"
    });
    return await response.json();
}

async function sendDrawerOpen() {
    const response = await fetch(`${API_BASE}/drawer-open`, {
        method: "POST"
    });
    return await response.json();
}