# Trackspenses API

Base address: `http://localhost:8081/api` (the port comes from `PORT` in `.env`).

## General rules

- **Authentication**: routes marked 🔒 need the header `Authorization: Bearer <token>`, where the
  token comes from `POST /login`. Tokens expire (1 day by default, `JWT_EXPIRES_IN`).
  A missing, invalid or expired token returns `401`.
- **Admin routes** (🛡️) also need an account with the `admin` role, otherwise `403`.
- **Answers** are JSON with a `message` field. Common status codes: `200` success, `400` invalid
  input, `404` not found, `500` server error.
- Password hashes are never returned.

## Scripts

| Command | Effect |
|---|---|
| `npm start` | Starts the server |
| `npm run seed` | Creates (or rebuilds) the demo account with two months of expenses |

---

## Users

### `POST /signup`
Creates an account. Body: `name`, `email`, `password` (at least 6 characters).
Emails are stored in lowercase. Other fields (such as `role` or `balance`) are ignored.
Returns `user`. `400` if the input is invalid or the email is already used.

### `POST /login`
Body: `email`, `password`. Returns `token` and `user` (`id`, `name`, `email`, `balance`).
`404` if the account does not exist, `401` for a wrong password.

### 🔒 `GET /users/me`
Returns the signed-in `user`.

### 🔒 `PUT /users/me`
Body (all optional): `name`, and `oldPassword` + `newPassword` together (new password at least
6 characters). Returns the updated `user`. `400` if the current password is wrong.

### 🔒 `DELETE /users`
Deletes the signed-in account and its expenses, reports and requests.

### 🔒 `PUT /users/updateBalance`
Body: `operation`, a number added to the balance (negative to remove money).
`400` if it is not a number.

### 🔒 `POST /users/request`
Sends a request to the administrators. Multipart form data: `title`, `description` and an
optional `file` (PNG, JPEG or PDF, 10 MB maximum). Returns `request`.
`400` if a field is missing or the file type is not allowed.

### 🔒 `GET /users/request`
Returns the signed-in user's `requests` (empty array when there are none). Each request has a
`status`: `pending`, `in-progress` or `resolved`, and the admin `response`.

Uploaded files are served at `/uploads/<userId>/<YYYY-MM-DD>/<fileName>`.

---

## Expenses

### 🔒 `GET /expenses`
Returns `expenses` and `categories` (totals and percentages per category).
Query (optional): `from` and `to` dates (`YYYY-MM-DD`, both days included). Without them, the
current month is returned. `400` for an invalid date.

### 🔒 `POST /expenses`
Body: `category`, `amount` (positive number), optional `description` and `date` (`YYYY-MM-DD`,
today by default). The amount is removed from the balance and the monthly report is updated.

### 🔒 `DELETE /expenses`
Body: `id` of the expense. Only the owner can delete it; the amount is returned to the balance.
`404` if it does not exist or belongs to another user, `400` for an invalid id.

### 🔒 `GET /expenses/reports`
Returns `reports`: one per month, with `month`, `totalSpent` and `categories`
(`amount` and `percentage` of each category). Empty array when there are none.

### 🔒 `GET /expenses/analytics`
Calculates facts from the expenses of the current and previous month, then gives advice based on
fixed rules (no external service). Both months are compared over the same number of days.
"Savings" and "Investment" are not counted as spending.

- Without expenses: only `message` (`"Add expenses to see your analytics."`).
- Otherwise:
  - `analytics`: `period`, `count`, `spent`, `previousSpent`, `change`, `changePercent`,
    `dailyAverage`, `upcoming`, `projected`, `remaining`, `balance`, `runwayDays`, `setAside`,
    `largest` and `categories`. A value that cannot be calculated is `null`.
  - `advice`: list of `{ level, title, text, fact }`, where `level` is `warning`, `tip`, `good`
    or `info`.

The rules and their thresholds are in `services/createAdvice.js`.

---

## Chatbot

### 🔒 `POST /chat`
Body: `message` (text, 500 characters maximum). Returns the answer as plain text.
Needs Ollama running; the model is set by `OLLAMA_MODEL`. `400` for an invalid message,
`500` if the model is unavailable.

---

## Administration

### 🛡️ `GET /admin/users`
Returns all `users`.

### 🛡️ `GET /admin/users/:id`
Returns one user as `User`. `404` if not found.

### 🛡️ `PUT /admin/users/add/:id`
Gives the admin role to a user. `400` if the user is already an admin.

### 🛡️ `PUT /admin/users/remove/:id`
Removes the admin role. `400` if the user is not an admin, or when admins try to remove their own
role.

### 🛡️ `GET /admin/requests`
Returns all `requests`.

### 🛡️ `PUT /admin/requests/:id`
Body: `adminResponse` (reply text) and/or `status` (`in-progress` or `resolved`).
A reply alone sets the status to `in-progress`; `status: "resolved"` closes the request.
Returns the updated `request` (message "Request marked as resolved." when closing it). `400` if neither is given or the status is invalid, `404` if the
request does not exist.
