
 WebAPI Menu Frontend React

This application is a React frontend that consumes the Product Backend API.

## How to run the project
- Clone the frontend repository locally
- Run-> npm install
- Run the project -> npm run dev
- The API will be at http://localhost:5173/

# Features
User registration
User login with JWT
CRUD menus (list, create, update, delete) depending on role

## Authentication and Authorization
The API has authentication and authorization. First, a user must be registered and assigned a role to access the API.
-User permissions: GetAll and GetById
-Admin permissions: GetAll, GetById, Post, Put, and Delete

## Notes
Make sure the backend is running before starting the frontend.
The backend URL should be http://localhost:5080

## Integration testing
Run-> npm run test