# Recouvra+ API - Postman Tests

## BASE URL
```
http://localhost:3000
```

---

## POST Methods

### Register User
```
POST http://localhost:3000/api/auth/register
```
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "agent"
}
```

### Login User
```
POST http://localhost:3000/api/auth/login
```
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create User
```
POST http://localhost:3000/api/users
```
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "password456",
  "role": "manager"
}
```

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Create Client
```
POST http://localhost:3000/api/clients
```
```json
{
  "name": "Acme Corporation",
  "email": "contact@acme.com",
  "phone": "555-1234",
  "address": "123 Business St",
  "company": "Acme Inc"
}
```

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## GET Methods

### Get All Users
```
GET http://localhost:3000/api/users
```

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Get User by ID
```
GET http://localhost:3000/api/users/{user_id}
```

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Get All Clients
```
GET http://localhost:3000/api/clients
```

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Get Client by ID
```
GET http://localhost:3000/api/clients/{client_id}
```

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## PUT Methods

### Update User
```
PUT http://localhost:3000/api/users/{user_id}
```
```json
{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "role": "manager"
}
```

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Update Client
```
PUT http://localhost:3000/api/clients/{client_id}
```
```json
{
  "name": "Acme Corporation Updated",
  "email": "newemail@acme.com",
  "phone": "555-9999",
  "address": "456 New St",
  "company": "Acme Inc"
}
```

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## DELETE Methods

### Delete User
```
DELETE http://localhost:3000/api/users/{user_id}
```

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Delete Client
```
DELETE http://localhost:3000/api/clients/{client_id}
```

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Authentication Flow

1. Register or Login to get JWT token
2. Copy the token from response
3. Add to Headers in all protected endpoints: `Authorization: Bearer {token}`
4. Token expires in 1 hour

---

## Swagger Documentation

Access interactive API docs at:
```
GET http://localhost:3000/api/docs
```
