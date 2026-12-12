export function renderUsers(users, onUserClick) {
    const usersContainer = document.getElementById("users");
    usersContainer.innerHTML = "";
    users.forEach((user) => {
        const userDiv = document.createElement("div");
        userDiv.style.border = "1px solid gray";
        userDiv.style.padding = "10px";
        userDiv.style.margin = "10px 0";
        const name = document.createElement("h3");
        name.textContent = user.name;
        name.style.cursor = "pointer";
        name.addEventListener("click", () => {
            const postsContainer = userDiv.querySelector(".posts");
            onUserClick(user, postsContainer);
        });
        const email = document.createElement("p");
        email.textContent = `Email: ${user.email}`;
        const city = document.createElement("p");
        city.textContent = `City: ${user.address.city}`;
        const postsDiv = document.createElement("div");
        postsDiv.className = "posts";
        postsDiv.hidden = true;
        userDiv.appendChild(name);
        userDiv.appendChild(email);
        userDiv.appendChild(city);
        userDiv.appendChild(postsDiv);
        usersContainer.appendChild(userDiv);
    });
}
export function renderPosts(container, posts) {
    container.innerHTML = "";
    const heading = document.createElement("h4");
    heading.textContent = "Post Titles:";
    container.appendChild(heading);
    posts.forEach((post) => {
        const postTitle = document.createElement("p");
        postTitle.textContent = post.title;
        container.appendChild(postTitle);
    });
}
