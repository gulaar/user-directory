const API_URL = "https://jsonplaceholder.typicode.com";
export async function getPosts(userId) {
    const cacheKey = `posts_${userId}`;
    const cachedPosts = localStorage.getItem(cacheKey);
    if (cachedPosts !== null) {
        return JSON.parse(cachedPosts);
    }
    const response = await fetch(
        `${API_URL}/posts?userId=${userId}`
    );
    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }
    const posts = await response.json();
    localStorage.setItem(cacheKey, JSON.stringify(posts));
    return posts;
}
