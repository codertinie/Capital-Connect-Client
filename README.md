# Capital Connect Client

**Capital Connect** is a web-based aviation flight-training portal. It provides separate workspaces for students, flight instructors, and administrators to interact with flight bookings, schedules, profiles, and support features.

- **Frontend repository:** [Capital-Connect-Client](https://github.com/codertinie/Capital-Connect-Client)
- **Backend API:** [Capital-Connect-API](https://github.com/codertinie/Capital-Connect-API)
- **Production API:** https://capital-connect-api.onrender.com

> **Project status:** Portfolio/demo application. It demonstrates a flight-training management workflow and is not certified or intended to control real-world aircraft operations.

## Features

### Authentication and accounts
- Sign in using email and password.
- Register as a Student or Instructor.
- Route users to the workspace associated with their account role.
- Store the JWT and serialized user details in browser local storage for the current client session.

### Student workspace
- View the student dashboard.
- Browse flight schedules and available flight information.
- Submit flight bookings.
- Review booking and flight information.
- View and update student profile details.
- Access support and weather information.

### Instructor workspace
- View the instructor dashboard.
- Review assigned flight schedules and bookings.
- View flight information.
- Manage instructor profile information.
- Access support and weather information.

### Administrator workspace
- View the administration dashboard.
- Browse student and instructor records.
- Review bookings and flight schedules.
- Access administrative support tools.

### Shared tools
- Flight booking and schedule tables.
- Profile management.
- Weather lookup.
- Support chat interface.

Feature availability depends on the signed-in role and the backend data returned by the API.

## Technology stack

- React 18
- Create React App / React Scripts 5
- React Router 6
- Axios and Fetch API
- Material UI (MUI) and Emotion
- React Bootstrap
- Tailwind CSS and TW Elements
- Recharts and Chart.js
- React Icons
- Firebase client integration for the support/chat functionality

## Application structure

The main application entry points are:

- `src/index.js`: mounts the React application.
- `src/App.js`: declares the client-side routes.
- `src/api.js`: centralizes the production API host and fetch helpers.
- `src/components/Admin/`: administrator interface.
- `src/components/Students/`: student interface.
- `src/components/Instructor/`: instructor interface.
- `src/components/Register/`: login and registration screens.
- `src/components/Profile/`: profile controls.
- `src/components/Weather/`: weather interface.
- `src/components/ChatBox/`: support chat and admin support interface.
- `src/components/Dashboard.css`: shared dashboard styling.

## Getting started

### Prerequisites

Install:

- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/codertinie/Capital-Connect-Client.git
cd Capital-Connect-Client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the API host

The API host is currently defined directly in `src/api.js`:

```js
export const API_BASE_URL = "https://capital-connect-api.onrender.com";
```

For local end-to-end development, run the Rails API locally (for example on port `3001`) and temporarily change the value to:

```js
export const API_BASE_URL = "http://localhost:3001";
```

Restore the production API URL before creating a production build. The current frontend does not read the API host from a documented `.env` variable.

### 4. Start the development server

```bash
npm start
```

Open http://localhost:3000.

The development server reloads when source files change.

## Available scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the local React development server |
| `npm test` | Run the Create React App test runner |
| `npm run build` | Create an optimized production build in `build/` |
| `npm run eject` | Eject Create React App configuration (one-way operation; generally avoid) |

## Routes

The current route declarations are in `src/App.js`.

| Route | Screen |
| --- | --- |
| `/` | Login |
| `/signup` | Registration |
| `/admin` | Administrator portal |
| `/studentdashboard` | Student dashboard |
| `/instructordashboard` | Instructor dashboard |
| `/instructor` | Instructor page |
| `/editstudentprofile` | Student profile controls |
| `/editinstructorprofile` | Instructor profile controls |
| `/flightschedule` | Instructor schedule |
| `/bookingflight` | Student flight booking form |
| `/admindashboard` | Administrator dashboard |
| `/flightshedules` | Administrator flight schedules table |
| `/bookings` | Administrator bookings |
| `/studentid/:id` | Student record |
| `/instructorid/:id` | Instructor record |
| `/liststudents` | Student directory |
| `/listinstructors` | Instructor directory |
| `/weather` | Weather interface |
| `/bookingstable` | Student bookings |
| `/flightstable` | Student flight information |
| `/ibookingstable` | Instructor bookings |
| `/iflightstable` | Instructor flight information |
| `/support` | Support page |
| `/adminsupport` | Administrator support interface |

The `/flightshedules` path is intentionally documented as it currently appears in the router; preserve it when linking to the existing screen unless the route is deliberately renamed throughout the application.

## Authentication flow

1. The login screen sends the email and password to `POST /login`.
2. The API returns a serialized `user` and a `jwt` on successful authentication.
3. The client saves the token under `jwt` and the user object under `user` in `localStorage`.
4. The user is redirected according to the returned role:
   - `Admin` → `/admin`
   - `Instructor` → `/instructordashboard`
   - `Student` → `/studentdashboard`
5. Authenticated API requests use the `Authorization: Bearer <token>` header through `authenticatedFetch` in `src/api.js`.

The signup form offers Student and Instructor account types. Administrator account provisioning is not exposed as a normal signup option in the UI.

## API integration

The shared API helpers are exported from `src/api.js`:

- `API_BASE_URL`: deployed Rails API base URL.
- `apiFetch(path, options)`: sends a request to the API.
- `authenticatedFetch(path, options)`: sends a request and adds the JWT from local storage when available.

The API repository documents the backend endpoints, request formats, database setup, and deployment:

[Capital Connect API documentation](https://github.com/codertinie/Capital-Connect-API#readme)

## Weather and support integrations

- The weather interface uses external weather and geographic-data services.
- The support/chat interface includes Firebase client integration.

These integrations require valid provider-side configuration. Do not treat credentials embedded in browser JavaScript as private: values delivered to a browser can be inspected by users. Rotate exposed third-party credentials and move secret-dependent requests behind a backend service or restrict the credentials using provider controls.

## Deployment (Vercel)

The frontend is configured for a Create React App production build.

Recommended Vercel project settings:

- **Framework preset:** Create React App
- **Root directory:** `./`
- **Install command:** `npm install`
- **Build command:** `npm run build`
- **Output directory:** `build`

Ensure `src/api.js` points to the intended production API before deploying. The API must be reachable from the deployed frontend and allow the frontend origin through its CORS configuration.

## Troubleshooting

### Login fails
- Confirm the API is available at the URL in `src/api.js`.
- Confirm the account exists and the email/password are correct.
- Inspect the browser Network tab for the response from `POST /login`.
- Check that the API returns both `user` and `jwt`.

### Requests return “Please log in”
- Sign in again to obtain a fresh JWT.
- Confirm that the browser has a `jwt` value in local storage.
- Confirm authenticated requests include the `Authorization: Bearer <token>` header.

### Browser reports a CORS error
- Confirm the API is running and its CORS policy allows the frontend origin.
- Check the browser console and Network tab for the failing request.

### Local frontend cannot reach local API
- Confirm Rails is running on the configured port.
- Update `API_BASE_URL` in `src/api.js` to match the local API address.
- Confirm the API's CORS configuration allows `http://localhost:3000`.

## Security and usage notes

This is a demonstration application, not a production aviation operations system.

- JWTs are stored in browser local storage. Assess the XSS implications and consider a more secure session/token strategy before production use.
- The API currently has security limitations around public role assignment, JWT secret management, and role/record-level authorization. See the API README's security section.
- Weather service credentials currently exist in frontend source and must be rotated/restricted.
- The frontend's role-based redirects are a user-interface convenience, not a replacement for server-side authorization.
- Do not use this application for flight dispatch, aircraft control, pilot certification, or other safety-critical aviation decisions.

## Related project

The backend API is maintained separately:

[Capital Connect API](https://github.com/codertinie/Capital-Connect-API)
