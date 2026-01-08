# User Directory Application

A modern, responsive User Directory application built using **React**,
**TypeScript**, **Vite**, and **Tailwind CSS**.

This project demonstrates clean frontend architecture, API integration,
state management, form handling with validation, and a polished UI/UX.

------------------------------------------------------------------------

## 🚀 Features

-   Fetches users from a public API
-   Displays user list with name, email, and phone
-   Real-time search by name or email
-   View detailed user information in a modal
-   Add new users (frontend-only)
-   Form validation with clear error messages
-   Persist added users using `localStorage`
-   Alphabetical sorting of users
-   Responsive design for mobile and desktop

------------------------------------------------------------------------

## 🛠 Tech Stack

-   React
-   TypeScript
-   Vite
-   Tailwind CSS (v4)

------------------------------------------------------------------------

## 🌐 API Used

-   https://jsonplaceholder.typicode.com/users

------------------------------------------------------------------------

## 📦 Setup Instructions

1.  Clone the repository

``` bash
git clone <repository-url>
cd user-directory
```

2.  Install dependencies

``` bash
npm install
```

3.  Run the development server

``` bash
npm run dev
```

The app will be available at `http://localhost:5173`.

------------------------------------------------------------------------

## 🧠 Assumptions

-   No backend persistence is required.
-   API data is treated as read-only.
-   Newly added users are stored locally using `localStorage`.

------------------------------------------------------------------------

## 📌 Notes

-   Tailwind CSS is integrated using the official Vite plugin (Tailwind
    v4).
-   The project follows clean component-based architecture.
-   Custom hooks are used for data fetching and state management.

------------------------------------------------------------------------

## ✅ Evaluation Focus Areas Covered

-   React fundamentals and hooks
-   TypeScript usage
-   API handling with loading and error states
-   Form validation and UX
-   Reusable components
-   Clean, readable code structure
