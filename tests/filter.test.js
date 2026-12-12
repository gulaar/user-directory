import test from "node:test";
import assert from "node:assert";
import { sortUsers } from "../js/filter.js";

const users = [
    {
        name: "Charlie",
        address: { city: "London" },
    },
    {
        name: "Alice",
        address: { city: "Baku" },
    },
    {
        name: "Bob",
        address: { city: "Paris" },
    },
];

test("should sort users by name A-Z", () => {
    const result = sortUsers(users, "name");

    assert.deepStrictEqual(
        result.map((user) => user.name),
        ["Alice", "Bob", "Charlie"]
    );
});

test("should sort users by city A-Z", () => {
    const result = sortUsers(users, "city");

    assert.deepStrictEqual(
        result.map((user) => user.address.city),
        ["Baku", "London", "Paris"]
    );
});

test("should not modify the original array", () => {
    const original = [...users];

    sortUsers(users, "name");

    assert.deepStrictEqual(users, original);
});

test("should return a new array", () => {
    const result = sortUsers(users, "name");

    assert.notStrictEqual(result, users);
});
