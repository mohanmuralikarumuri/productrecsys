# Smart Shopping Web Application

Complete full-stack e-commerce project with:
- Frontend: React + Tailwind CSS
- Backend: Spring Boot + JWT Security + REST APIs
- Database: H2 (default local dev) or MySQL

## Structure
- `frontend/` - React application
- `backend/` - Spring Boot application

## Features
- Login-first flow (starts at login page)
- Registration with validation
- Home page with category sidebar (20 categories), search, filters, and sections
- Product details with recommendations
- Cart, wishlist, buy now flow
- Address and UPI-style payment flow
- Order confirmation, my orders, order tracking
- Account/profile management
- AI assistant endpoint and UI chat widget
- Secure APIs using JWT auth

## Backend Setup
1. Run backend:
   - `cd backend`
   - `mvn spring-boot:run`

Default local database mode is file-based H2, so no MySQL setup is required for login and core flows.

Optional MySQL mode:
1. Create MySQL database (or allow auto create): `smartshopping`
2. Set environment variables before running backend:
   - `SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/smartshopping?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true`
   - `SPRING_DATASOURCE_USERNAME=<your_mysql_username>`
   - `SPRING_DATASOURCE_PASSWORD=<your_mysql_password>`
   - `SPRING_DATASOURCE_DRIVER_CLASS_NAME=com.mysql.cj.jdbc.Driver`

Default seeded user:
- Username: `demo`
- Password: `Demo@123`

## Frontend Setup
1. Install dependencies:
   - `cd frontend`
   - `npm install`
2. Run app:
   - `npm run dev`
3. Open: `http://localhost:5173`

## Notes
- Product catalog is seeded with at least 20 categories and 15+ products per category.
- Image URLs use placeholder image service for consistency and easy scaling.
