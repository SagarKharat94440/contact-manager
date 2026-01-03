# Contact Management (MERN)

MERN contact manager with an Express/MongoDB API and a React UI for creating, listing, and deleting contacts.

## Project layout
- backend: Express API and Mongo connection in [backend/server.js](backend/server.js#L1-L21); REST endpoints in [backend/routes/contactRoutes.js](backend/routes/contactRoutes.js#L1-L34); contact schema in [backend/models/Contact.js](backend/models/Contact.js#L1-L14).
- frontend: React app consuming the API, entry in [frontend/src/App.js](frontend/src/App.js#L1-L60) with form/list components under [frontend/src/components](frontend/src/components).

## Prerequisites
- Node.js 18+ and npm
- MongoDB instance (local or hosted)

## Setup
1) Install dependencies
```bash
cd backend
npm install
cd ../frontend
npm install
```
2) Backend environment
Create backend/.env:
```bash
MONGO_URI=mongodb://localhost:27017/contacts_db
PORT=5000
```
3) Run the stack (two terminals)
```bash
cd backend
npm run dev
```
```bash
cd frontend
npm start
```
The frontend proxy points to http://localhost:5000; override with REACT_APP_API_URL if needed.

## API quick reference
Base URL: http://localhost:5000/api/contacts
- GET / : list contacts (newest first)
- POST / : create contact `{ name, email, phone, message? }`
- DELETE /:id : remove a contact by id

## Scripts
- Backend: npm run dev (nodemon), npm start (node)
- Frontend: npm start (dev server), npm run build (production bundle), npm test


