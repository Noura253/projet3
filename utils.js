const cache = new Map();

const fetchJSON = async (url) => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    return response.json();
};

const getItem = async (id) => {
    if (cache.has(id)) {
        return cache.get(id);
    }

    const item = await fetchJSON(
        `https://hacker-news.firebaseio.com/v0/item/${id}.json`
    );

    cache.set(id, item);

    return item;
};

const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleString();
};

const throttle = (callback, delay) => {
    let waiting = false;

    return (...args) => {
        if (waiting) return;

        callback(...args);
        waiting = true;

        setTimeout(() => {
            waiting = false;
        }, delay);
    };
};

const debounce = (callback, delay) => {
    let timeout;

    return (...args) => {
        clearTimeout(timeout);

        timeout = setTimeout(() => {
            callback(...args);
        }, delay);
    };
};

export { fetchJSON, getItem, formatTime, throttle, debounce };