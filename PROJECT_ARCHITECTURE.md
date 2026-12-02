# Project Architecture & Beginner Guide

Welcome! This document explains how this React application is structured and how each real-world pattern works.

---

## 1. Folder Structure

```text
React_learning_2026/
├── Layout.jsx                  # Main wrapper for logged-in pages (Header + Page Content + Footer)
├── src/
│   ├── main.jsx                # Entry point: wraps the app in ToastProvider & AuthProvider
│   ├── App.jsx                 # Defines all routes (public vs. protected)
│   ├── api/
│   │   └── client.js           # Centralized fetch helper with automatic JWT token refresh
│   └── components/
│       ├── auth/
│       │   ├── ProtectedRoute.jsx  # Guards private pages; redirects to /signin if not logged in
│       │   ├── SignIn.jsx          # Login form
│       │   └── SignUp.jsx          # Registration form
│       ├── common/
│       │   ├── Header.jsx          # Top navigation bar + user profile + logout button
│       │   └── Footer.jsx          # Bottom footer bar
│       ├── context/
│       │   ├── AuthProvider.jsx    # Stores logged-in user, login(), and logout() globally
│       │   └── ToastProvider.jsx   # Global notification popups (success, error, info)
│       └── pages/
│           ├── Dashboard.jsx       # Displays the logged-in user's profile details
│           ├── Explore.jsx         # Product catalog with debounced search, pagination & skeletons
│           ├── AboutUs.jsx         # User account summary page
│           ├── Contact.jsx         # Contact form pre-filled with user data
│           └── NotFound.jsx        # 404 fallback page
```

---

## 2. How Authentication & Protected Routes Work

1. **App Startup (`AuthProvider.jsx`)**:
   - When the app loads, `AuthProvider` checks `localStorage` for an `accessToken`.
   - If no token exists, it sets `loading = false` and `user = null`.
   - If a token exists, it calls `/auth/me` using `apiFetch` to verify the token and load the user's profile.
2. **Guarding Pages (`ProtectedRoute.jsx`)**:
   - While `loading` is `true`, it shows `"Checking authentication..."`.
   - Once `loading` is `false`, if `user` is `null`, it redirects to `/signin`.
   - If `user` exists, it renders the requested page inside `Layout.jsx`.
3. **Logging In (`SignIn.jsx`)**:
   - Calls `login(username, password)` from `useAuth()`.
   - Saves `accessToken` and `refreshToken` in `localStorage`, updates `user` state, shows a success toast, and navigates to `/dashboard`.

---

## 3. Centralized API Layer & Token Refresh (`src/api/client.js`)

Instead of writing `fetch("https://dummyjson.com/...")` and manually adding `Authorization: Bearer ...` in every component, we use `apiFetch(endpoint, options)`:

- **Automatic Header**: Reads `accessToken` from `localStorage` and attaches it to every request.
- **Automatic Refresh**: If the server responds with `401 Unauthorized` (token expired), `apiFetch` automatically calls `/auth/refresh` with the `refreshToken`, saves the new `accessToken`, and retries the original request—without the user noticing.

---

## 4. Global Toast Notifications (`ToastProvider.jsx`)

- `ToastProvider` wraps the entire app in `main.jsx`.
- Any component can call `const toast = useToast()` and trigger:
  - `toast.success("Saved!")`
  - `toast.error("Something went wrong")`
  - `toast.info("Removed")`
- Toasts automatically disappear after 3.5 seconds.

---

## 5. Real-World Data Fetching (`Explore.jsx`)

`Explore.jsx` demonstrates 4 common production patterns:

1. **Debounced Search**: Instead of calling the API on every single keystroke, a `300ms` timer waits until the user pauses typing before updating `debouncedSearch`.
2. **Pagination**: Sends `limit=6` and `skip=(page - 1) * 6` to fetch only 6 items at a time.
3. **Skeleton Loaders**: While `loading` is `true`, animated placeholder cards (`animate-pulse`) are shown so the layout doesn't jump.
4. **Optimistic UI**: Clicking the Bookmark icon updates `savedIds` immediately in React state and shows a toast right away.
