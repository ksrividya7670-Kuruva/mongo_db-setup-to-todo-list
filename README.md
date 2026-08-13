# Integrated To-Do List App

This is a full-stack To-Do List application built with a React frontend (using Vite) and an Express.js backend.

## Setup and Run Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation
1. Clone the repository to your local machine.
2. Navigate to the project directory:
   ```bash
   cd Expressjs
   ```
3. Install the dependencies for both the frontend and backend:
   ```bash
   npm install
   ```

### Running the App Locally

You will need to start both the backend server and the frontend development server.

**Start the Backend Server:**
In one terminal window, run:
```bash
npm run server
```
The backend will run on `http://localhost:5000`.

**Start the Frontend Server:**
In another terminal window, run:
```bash
npm run dev
```
The Vite development server will start, and provide a local URL (e.g., `http://localhost:5173`) where you can view the app in your browser.

## Environment Variables and Configuration

The backend server is configured to run on port `5000` by default. You can change this by providing a `PORT` environment variable before starting the server.

Example:
```bash
PORT=8000 npm run server
```

The frontend currently expects the backend to be available at the configured backend routes (or via proxy configuration if setup in `vite.config.js`). No additional `.env` file is required for basic local setup unless you are changing default ports.

## Challenges Faced During Integration

1. **CORS (Cross-Origin Resource Sharing):** Initially, the React frontend and Express backend ran on different ports during development, leading to CORS errors when the frontend tried to fetch data. This was addressed by installing and utilizing the `cors` middleware in the Express backend (`app.use(cors())`) to allow cross-origin requests.
2. **State Management:** Keeping the frontend React state synchronized with the backend data required careful handling of asynchronous API calls (`fetch` or `axios`). Ensured that local React state is only updated upon successful responses from the API to maintain data consistency.
3. **Deployment Configuration:** Setting up the project for separate hosting environments (e.g., Render for backend and Netlify for frontend) requires ensuring the frontend uses the correct production URL for API calls instead of `localhost`. This can be managed by using environment variables (like `VITE_API_URL`) in production.
