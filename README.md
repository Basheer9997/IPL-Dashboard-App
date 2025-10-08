# IPL Dashboard

A **React.js application** that displays IPL team information, their latest matches, and recent matches. The project demonstrates **React Router**, **API integration**, **conditional rendering with loaders**, and **component-based UI design**.

---

## 🚀 Features

- **Home Route**
  - Fetches and displays a list of IPL teams from API.
  - Loader is shown while fetching data.
  - Clicking on a team card navigates to the Team Matches page.

- **Team Matches Route**
  - Dynamic route `/team-matches/:id` to show matches for a selected team.
  - Fetches recent matches data for a specific team.
  - Displays:
    - Team banner
    - Latest match details
    - List of recent matches
  - Loader is shown while fetching data.
