import { fetchJSON } from "./utils.js";

const API = "https://hacker-news.firebaseio.com/v0";

let latest = [];

const startLiveUpdates = async () => {
    latest = await fetchJSON(`${API}/newstories.json`);

    setInterval(checkUpdates, 5000);
};

const checkUpdates = async () => {
    const ids = await fetchJSON(`${API}/newstories.json`);

    if (ids[0] !== latest[0]) {
        showNotification();
        latest = ids;
    }
};

const showNotification = () => {
    const banner = document.querySelector("#live-banner");

    banner.textContent = "🔔 Nouveaux posts disponibles";
    banner.style.display = "block";
};

export { startLiveUpdates };