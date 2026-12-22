# JobTrack – Job Application Management System

JobTrack helps job seekers organize and track their job applications in one place.

## Features
- Dashboard with application statistics.
- Add, view, edit, and delete job applications.
- Track Applied, Interview, Selected, and Rejected statuses.
- Search and filter applications.
- Store application data in MongoDB.

## Technologies
- Frontend: React.js, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Tools: VS Code, Git, GitHub

## Architecture
React frontend communicates with the Express backend using REST APIs. Express processes requests and Mongoose manages data in MongoDB.

## Project Structure
- client/: React frontend
- server/: Express backend
- Dashboard.jsx: Dashboard component

## Installation

1. Clone the repository: `git clone https://github.com/Tejaswini-789/JobTrack.git`
2. Enter the project: `cd JobTrack`
3. Install backend dependencies: `cd server && npm install`
4. Create `server/.env` with `MONGODB_URI=your_mongodb_connection_string`
5. Start backend: `node server.js`
6. Open another terminal and run `cd client && npm install && npm run dev`.
7. Open the local URL provided by Vite.

Backend runs on port 5000.

## API Endpoints
- GET /api/jobs – Retrieve applications
- POST /api/jobs – Add an application
- PUT /api/jobs/:id – Update an application
- DELETE /api/jobs/:id – Delete an application

## Testing
Manually verified adding, editing, deleting, viewing applications, dashboard statistics, and frontend-backend communication.

## Screenshots
Screenshots of the dashboard and application forms can be added here.
![Screenshot 1](screenshots/Screenshot%20from%202026-12-22%2011-20-11.png)

![Screenshot 2](screenshots/Screenshot%20from%202026-12-22%2011-20-16.png)

![Screenshot 3](screenshots/Screenshot%20from%202026-12-22%2011-20-21.png)
## AI Development Experience
Document the AI tools used, tasks performed, and results independently verified.

## Future Enhancements
- User authentication
- Application reminders
- Reports and visualizations
- Cloud deployment

## Author
Tejaswini Baddela

GitHub: https://github.com/Tejaswini-789
