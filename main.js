import { getUsers } from "./users.js";
import { getPosts } from "./js/posts.js";
import { renderUsers, renderPosts } from "./ui.js";

let users = [];
const sortSelect = document.getElementById("sort");
const message = document.getElementById("message");
function sortUsers() {
    const sortBy = sortSelect.value;
    const sortedUsers = [...users];
    if (sortBy === "name") {
        sortedUsers.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    } else if (sortBy === "city") {
        sortedUsers.sort((a, b) =>
            a.address.city.localeCompare(b.address.city)
        );
    }

    return sortedUsers;
}

function displayUsers() {
    const sortedUsers = sortUsers();
    renderUsers(sortedUsers, handleUserClick);
}

async function handleUserClick(user, postsContainer) {
    if (postsContainer.dataset.loaded === "true") {
        postsContainer.hidden = !postsContainer.hidden;
        return;
    }
    if (postsContainer.dataset.loading === "true") {
        return;
    }
    try {
        postsContainer.hidden = false;
        postsContainer.textContent = "Loading posts...";
        postsContainer.dataset.loading = "true";
        const posts = await getPosts(user.id);
        renderPosts(postsContainer, posts);
        postsContainer.dataset.loaded = "true";
    } catch (error) {
        postsContainer.textContent = "Error loading posts: " + error.message;
    } finally {
        postsContainer.dataset.loading = "false";
    }
}
sortSelect.addEventListener("change", displayUsers);
async function init() {
    try {
        message.textContent = "Loading users...";

        users = await getUsers();

        displayUsers();

        message.textContent = "Users loaded successfully!";

    } catch (error) {
        message.textContent = "Error: " + error.message;
    }
}
init();

/*
Reflection:
ui.js should not call fetch or localStorage directly because its responsibility is only to handle the user interface.
Fetching data and storing cached data should be handled separately. This separation makes the code cleaner, easier to maintain, test, and reuse.
*/
