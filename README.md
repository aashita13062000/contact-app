# Contact App

A simple RESTful CRUD API to manage contacts built with **Node.js**, **Express**, **MySQL**, and **Sequelize**.

---

## Features

- Create, Read, Update, and Delete contacts.
- Validation for required fields (`firstName`, `email`).
- Phone number validation (exactly 10 digits) on creation.
- Handles unique email and phone constraints.
- Graceful error handling with proper HTTP status codes.

---

## Tech Stack

- **Node.js** - Backend runtime.
- **Express** - Web framework.
- **MySQL** - Relational database.
- **Sequelize** - ORM for database interaction.
- **dotenv** - Environment variable management.
- **nodemon** - Auto-restart server during development.

---

## Project Structure

contact-app/
│
├─ src/
│ ├─ app.js # Main entry file
│ ├─ routes/
│ │ └─ contacts.js # Contact routes
│ ├─ controllers/
│ │ └─ contactController.js
│ └─ middleware/
│ └─ errorHandler.js
│
├─ models/
│ └─ index.js # Sequelize models
│
├─ .env # Environment variables
├─ package.json
└─ README.md

yaml
Copy code

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/aashita13062000/contact-app.git
cd contact-app
Install dependencies:

bash
Copy code
npm install
Create a .env file in the root:

ini
Copy code
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=aashita@123
DB_NAME=contacts_db
DB_DIALECT=mysql
Set up your MySQL database:

sql
Copy code
CREATE DATABASE contactdb;
Run migrations (if using Sequelize migrations):

bash
Copy code
npx sequelize-cli db:migrate
Running the App
Start the server in development mode:

bash
Copy code
npm run dev
Server will run on http://localhost:3000.

API Endpoints
Healthcheck
yaml
Copy code
GET /
Response: { "ok": true }
Contacts
Create Contact
POST /contacts
Body:

json
Copy code
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "9876543210"
}
List Contacts
GET /contacts?limit=20&offset=0

Get Contact by ID
GET /contacts/:id

Update Contact (PUT)
PUT /contacts/:id
Body can include any/all fields.

Partial Update Contact (PATCH)
PATCH /contacts/:id
Body can include any fields to update.

Delete Contact
DELETE /contacts/:id

Error Handling
400 Bad Request - Validation errors (missing required fields, invalid phone, duplicate email/phone).

404 Not Found - Contact not found.

500 Internal Server Error - Unexpected errors.

Notes
Phone number validation is applied only during creation.

Email and phone uniqueness are enforced by the database.

Update (PUT/PATCH) allows modifying any field, including email/phone, but will throw error if duplicate exists.

