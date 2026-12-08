# Trackspenses - Frontend

React interface of Trackspenses.

## Run

```bash
npm install
npm start
```

The app opens at http://localhost:3000. The backend address is `http://localhost:8081`
by default; set `REACT_APP_API_URL` in `.env` to change it.

`npm run build` creates the production build.

## Structure

```
src/
  App.js                 Routes
  index.js               Entry point, request settings (token, expired session)
  utils.js               Shared helpers (formatting, session, file links)
  assets/                Logo and pictures
  pages/                 One file per screen
  components/
    layouts/             Page frame, navigation, footer, landing sections, chatbot
    sidebarelements/     Panels of the user dashboard
    ui/                  Small reusable pieces (dialog, toast, states, cards)
  styles/
    theme.css            Colours, sizes and base elements
    ui.css               Buttons, cards, forms, badges, messages
    Layout.css           Navigation bar, footer, title band
    Landing.css          Home page
    StaticPages.css      About and Contact
    Auth.css             Sign in, sign up, profile editing
    Dashboard.css        User dashboard
    Admin.css            Admin dashboard
    Chatbot.css          Chatbot
```
