# User Directory

A simple JavaScript User Directory application that fetches user information and displays their posts using the JSONPlaceholder API.

## Features

- Display users with their names, emails, and cities.
- View post titles by clicking on a user's name.
- Cache user posts using localStorage.
- Sort users alphabetically by name (A–Z).
- Sort users by city.
- Automated tests using Node.js test runner.

## Technologies Used

- HTML
- JavaScript (ES Modules)
- Fetch API
- Async/Await
- localStorage
- Node.js
- ESLint
- Prettier
- Git and GitHub
- GitHub Actions

## Project Structure

```text
user-directory/
├── index.html
├── main.js
├── ui.js
├── users.js
├── js/
│   ├── posts.js
│   └── filter.js
├── tests/
│   └── filter.test.js
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/gulaar/user-directory.git
```

Navigate to the project:

```bash
cd user-directory
```

Install dependencies:

```bash
npm install
```

## Available Commands

Start the application:

```bash
npm start
```

Run ESLint:

```bash
npm run lint
```

Format the code:

```bash
npm run format
```

Run tests:

```bash
npm test
```

## Live Demo

[View User Directory](https://gulaar.github.io/user-directory/)

## Reflection

The hardest SDLC phase for me was testing. Writing automated tests required me to think about different possible cases and check whether the sorting function behaved correctly in each situation. It was also challenging to understand how to organize tests using Node.js and integrate them into the development workflow.

This phase helped me understand the importance of testing code before deployment and making sure that new changes do not break existing functionality.
