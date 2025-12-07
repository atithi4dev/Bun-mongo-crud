# Bun + MongoDB CRUD Experiment

A minimal Bun + MongoDB setup to test basic CRUD operations.

## Features

- **GET /** – Get all users  
- **GET /users/:uid** – Get user by UID  
- **POST /users** – Create a new user  
- **PUT /users/:uid** – Update user by UID  
- **DELETE /users/:uid** – Delete user by UID  

## Setup

1. Add `.env` and `mongo.env` (already attached).  
2. Run:

```bash
docker-compose up --build
```
## Notes

MongoDB authentication uses 
``` bash
authSource=admin.
```

Data persists via Docker volumes.