# CineBook API Documentation

Base URL: `http://localhost:4000/api`

## Authentication

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`
- `POST /auth/change-password`

## Movies

- `GET /movies`
- `GET /movies/:id`
- `POST /movies`

## Books

- `GET /books`
- `GET /books/:id`
- `POST /books`

## Reviews

- `GET /reviews`
- `POST /reviews`
- `PUT /reviews/:id`
- `DELETE /reviews/:id`

## Admin

- `GET /admin/dashboard`
- `GET /admin/users`

## Notes

- Protected routes expect `Authorization: Bearer <token>`.
- Validation errors return HTTP 400 with a structured payload.
