# Eventora

Eventora is a modern campus events and club management platform for discovering college activities, registering for events, joining student communities, and managing campus participation.

## Problem

Students commonly use scattered messages, notice boards, and informal groups to find events. Eventora brings event discovery, registration, club membership, organizer actions, and participation analytics into one polished demo application.

## Objectives

- Make campus events easy to discover
- Provide a clear event registration and cancellation flow
- Help students find and join campus clubs
- Give organizers a practical demo event-management interface
- Present useful participation analytics from real application state

## Main Features

- Editorial public homepage with events, categories, clubs, benefits, and calls to action
- Searchable and filterable event discovery
- Event detail views and registration availability
- Duplicate-free registration and cancellation
- Student club directory with join and leave actions
- Demo organizer event create, edit, and delete workflow
- Calculated dashboard and analytics
- Profile and theme settings
- LocalStorage persistence
- Responsive desktop, tablet, and mobile layouts

## Technology Stack

- React.js
- Vite
- JavaScript ES6+
- CSS3
- React Router
- React Context API
- Lucide React
- Browser LocalStorage

## Installation

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local URL printed by Vite, typically `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
  components/
  pages/
  context/
    EventContext.jsx
  utils/
    storage.js
    dateUtils.js
  App.jsx
  main.jsx
  index.css
public/
```

## Data Storage

Eventora stores events, registrations, club memberships, and settings in browser LocalStorage. Sample data is initialized on the first launch. The **Clear Demo Data** option restores the sample events and removes registrations and memberships after confirmation.

This is a client-side demonstration. Organizer mode is explicitly demo-only and does not provide production authentication or authorization.

## Future Scope

- Real authentication and role-based organizer access
- Backend database and API
- Event check-in and attendance tracking
- Club discussion groups
- Email or in-app notifications
- Calendar export
- Advanced reporting

## Demo Links

- Live demo placeholder: `https://example.com/eventora`
- GitHub repository placeholder: `https://github.com/your-username/eventora`
