# Trackspenses

**Trackspenses** is a personal expense tracker built as an academic project. Users record their
expenses, follow their balance, read monthly reports and get advice calculated from their own
spending. A chatbot answers general money questions.

![Trackspenses home page](docs/screenshots/home.png)

## Screenshots

The screenshots use the demo account created by `npm run seed` (made-up data).

| Dashboard | Expenses by category |
|---|---|
| ![Dashboard with balance, add-expense form and this month's expenses](docs/screenshots/dashboard.png) | ![Category totals with the expense list](docs/screenshots/by-category.png) |
| **Analytics** | **Monthly reports** |
| ![Calculated facts, advice and category comparison](docs/screenshots/analytics.png) | ![Monthly totals with category bars](docs/screenshots/monthly-reports.png) |
| **Administration** | **Chatbot** |
| ![Admin dashboard with users and requests](docs/screenshots/admin.png) | ![Chatbot answering a budgeting question](docs/screenshots/chatbot.png) |

## Features

- **Expense tracking**: add and delete expenses by category, with the balance updated automatically.
- **Expenses by category**: totals and lists per category, month by month.
- **Monthly reports**: spending per month and the share of each category.
- **Analytics**: facts calculated from your expenses (fair month-to-month comparison, projected
  month total, how long the balance lasts) and advice based on fixed, transparent rules.
- **Chatbot**: general financial advice from a local AI model (Ollama), for signed-in users.
- **Requests**: users contact the administrators, with an optional attachment, and see the replies.
- **Administration**: manage user roles, reply to requests and mark them resolved.

### Future features

- Custom budget creation (shown as "Coming soon" on the home page).
- Email notifications (code prepared in `backend/services/`, not used yet).
- A chatbot that answers questions about the user's own data.

## Technologies

- **Frontend**: React (Create React App), React Router, Axios
- **Backend**: Node.js, Express, Mongoose, JWT authentication
- **Database**: MongoDB
- **Chatbot**: Python script calling a local Ollama model

## Setup

### Requirements

- Node.js 18 or later
- MongoDB (local or MongoDB Atlas)
- For the chatbot: Python 3 with `pip install ollama`, and [Ollama](https://ollama.com) with a
  model pulled (for example `ollama pull qwen2.5:3b-instruct`)

### 1. Backend

Create `backend/.env`:

```env
PORT=8081
URL=mongodb://localhost:27017/trackspenses
JWT_SECRET=<a long random string>
CLIENT_URL=http://localhost:3000
# Optional
JWT_EXPIRES_IN=1d
OLLAMA_MODEL=qwen2.5:3b-instruct
```

Then:

```bash
cd backend
npm install
npm start
```

### 2. Frontend

The frontend calls `http://localhost:8081` by default. To use another address, create
`frontend/.env` with `REACT_APP_API_URL=<backend address>`.

```bash
cd frontend
npm install
npm start
```

The application opens at http://localhost:3000.

### 3. Chatbot

Start Ollama (`ollama serve` or the Ollama app) before using the chatbot.

### Demo account

`npm run seed` (in `backend`) creates a demo account with two months of realistic expenses.
Its login is at the top of `backend/seedDemoUser.js`. Running it again rebuilds only that account.

### Administrator

New accounts are regular users. To create the first administrator, set the `role` of a user to
`admin` in the `User` collection (for example with MongoDB Compass), then sign in again.

## Project structure

```
backend/
  index.js            Server, chatbot route
  Controllers/        Request handling (users, expenses, admin)
  Routes/             API routes
  models/             MongoDB models
  middleware/         Authentication, roles, uploads
  services/           Reports, analytics and advice rules
  Python/chatbot.py   Chatbot (Ollama)
  seedDemoUser.js     Demo data
frontend/
  src/pages/          One file per screen
  src/components/     Layout, dashboard panels, reusable pieces
  src/styles/         Theme and styles per area
```

The API is documented in [backend/README.md](backend/README.md) and the frontend structure in
[frontend/README.md](frontend/README.md).
