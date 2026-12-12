export function sortUsers(users, sortBy) {
    const sortedUsers = [...users];
    if (sortBy === "name") {
        sortedUsers.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "city") {
        sortedUsers.sort((a, b) =>
            a.address.city.localeCompare(b.address.city)
        );
    }
    return sortedUsers;
}
