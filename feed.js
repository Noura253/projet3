import { fetchJSON, getItem, formatTime } from "./utils.js";

const API = "https://hacker-news.firebaseio.com/v0";

let ids = [];
let index = 0;
const LIMIT = 20;

const feed = document.querySelector("#feed");

const loadFeed = async () => {
    ids = await fetchJSON(`${API}/newstories.json`);
    loadMore();
};

const loadMore = async () => {
    const nextIds = ids.slice(index, index + LIMIT);

    for (const id of nextIds) {
        const post = await getItem(id);

        if (post) {
            renderPost(post);
        }
    }

    index += LIMIT;
};

const renderPost = (post) => {
    const card = document.createElement("div");

    card.className = "post";

    card.innerHTML = `
        <h2>${post.title}</h2>
        <p>${post.by}</p>
        <p>${formatTime(post.time)}</p>
    `;

    feed.appendChild(card);
};

export { loadFeed, loadMore };