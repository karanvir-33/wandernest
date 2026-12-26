# WanderNest

WanderNest is a full-stack travel listing platform for discovering places and managing property listings. Users can browse listings, create or edit listings they own, upload images, view locations on a map, and leave reviews.

**Live Demo:** https://wandernest-j82s.onrender.com

## Key Features
- User signup, login, logout, and owner-authorized listing management
- Listing CRUD with Cloudinary image uploads and Mapbox geocoding
- Map views plus rating and comment reviews for listings
- MongoDB-backed listings, users, reviews, and sessions

## Tech Stack
- Node.js, Express, EJS, and EJS Mate
- MongoDB and Mongoose
- Passport with passport-local-mongoose
- Cloudinary and Multer
- Mapbox SDK and Mapbox GL JS
- Joi and Bootstrap

## Setup & Run
```bash
npm install
```

Create a `.env` file in the project root with these variables:

```text
MONGO_URL=<mongo-url>
SECRET=<session-secret>
CLOUD_NAME=<cloudinary-cloud-name>
CLOUD_API_KEY=<cloudinary-api-key>
CLOUD_API_SECRET=<cloudinary-api-secret>
MAP_TOKEN=<mapbox-token>
```

Start the server:

```bash
node app.js
```

## Folder Structure
```text
controllers/   Route handlers
models/        Mongoose data models
routes/        Express route definitions
views/         EJS templates and layouts
public/        Browser CSS, JavaScript, and images
init/          Database initialization data
utils/         Async wrapper and error helpers
app.js         Application entry point
cloudConfig.js Cloudinary configuration
schema.js      Joi validation schemas
```