# API Endpoints - خبرتك (Khebratek)

## Base URL
```
/api/v1
```

## Authentication
All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## Public Endpoints

### 1. Search Experts
```
GET /experts/search
```

**Query Parameters:**
- `q` (string, optional): Search query
- `specialty` (UUID, optional): Specialty ID
- `keywords` (string, optional): Comma-separated keywords
- `country` (string, optional): Country name
- `pricing` (string, optional): 'free' | 'paid' | 'negotiable' | 'all'
- `page` (number, default: 1)
- `limit` (number, default: 20)

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "string",
      "headline": "string",
      "yearsExperience": 5,
      "country": "string",
      "city": "string",
      "tags": ["tag1", "tag2"],
      "rating": 4.8,
      "reviewsCount": 127,
      "offers": [
        {
          "type": "paid",
          "price": 500,
          "currency": "SAR"
        }
      ]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

### 2. Get Expert Profile
```
GET /experts/:id
```

**Response:**
```json
{
  "id": "uuid",
  "name": "string",
  "headline": "string",
  "bio": "string",
  "about": "string",
  "yearsExperience": 8,
  "country": "string",
  "city": "string",
  "tags": ["tag1", "tag2"],
  "rating": 4.8,
  "reviewsCount": 127,
  "offers": [...],
  "phoneVisible": false
}
```

### 3. Get Specialties
```
GET /specialties
```

**Query Parameters:**
- `parent_id` (UUID, optional): Get sub-specialties

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "nameAr": "string",
      "nameEn": "string",
      "parentId": "uuid|null",
      "slug": "string"
    }
  ]
}
```

---

## Authentication Endpoints

### 4. Register (Client)
```
POST /auth/register
```

**Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "phone": "+966501234567",
  "language": "ar"
}
```

### 5. Register (Expert)
```
POST /auth/register/expert
```

**Body:**
```json
{
  "email": "expert@example.com",
  "password": "securePassword123",
  "phone": "+966501234567",
  "name": "string",
  "headline": "string",
  "yearsExperience": 5,
  "country": "string",
  "city": "string",
  "specialtyIds": ["uuid1", "uuid2"],
  "tags": ["tag1", "tag2", "tag3"], // 3-10 tags required
  "offers": [
    {
      "type": "paid",
      "price": 500,
      "currency": "SAR",
      "descriptionAr": "string",
      "descriptionEn": "string"
    }
  ]
}
```

### 6. Login
```
POST /auth/login
```

**Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "token": "jwt_token",
  "user": {
    "id": "uuid",
    "email": "string",
    "role": "expert",
    "language": "ar"
  }
}
```

### 7. Verify Phone (OTP)
```
POST /auth/verify-phone
```

**Body:**
```json
{
  "phone": "+966501234567",
  "code": "123456"
}
```

### 8. Request Phone OTP
```
POST /auth/request-otp
```

**Body:**
```json
{
  "phone": "+966501234567"
}
```

---

## Client Endpoints

### 9. Create Ticket
```
POST /tickets
```

**Body:**
```json
{
  "expertId": "uuid",
  "subject": "string",
  "details": "string",
  "budget": 5000,
  "currency": "SAR",
  "pricingPreference": "negotiable",
  "preferredDate": "2024-02-15",
  "phone": "+966501234567"
}
```

**Response:**
```json
{
  "id": "uuid",
  "ticketNumber": "TKT-2024-001",
  "status": "open",
  "createdAt": "2024-01-15T10:00:00Z"
}
```

### 10. Get My Tickets (Client)
```
GET /tickets/my-requests
```

**Query Parameters:**
- `status` (string, optional): 'open' | 'closed' | 'all'
- `page` (number, default: 1)
- `limit` (number, default: 20)

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "ticketNumber": "string",
      "expertName": "string",
      "subject": "string",
      "status": "open",
      "createdAt": "2024-01-15T10:00:00Z",
      "lastMessageAt": "2024-01-15T11:00:00Z"
    }
  ],
  "pagination": {...}
}
```

### 11. Get Ticket Details
```
GET /tickets/:id
```

**Response:**
```json
{
  "id": "uuid",
  "ticketNumber": "string",
  "expertId": "uuid",
  "expertName": "string",
  "subject": "string",
  "details": "string",
  "status": "open",
  "messages": [
    {
      "id": "uuid",
      "senderId": "uuid",
      "senderName": "string",
      "senderRole": "client",
      "content": "string",
      "attachments": [],
      "createdAt": "2024-01-15T10:00:00Z"
    }
  ],
  "createdAt": "2024-01-15T10:00:00Z"
}
```

### 12. Send Message
```
POST /tickets/:id/messages
```

**Body:**
```json
{
  "content": "string",
  "attachments": ["url1", "url2"] // Optional
}
```

### 13. Close Ticket
```
PATCH /tickets/:id/close
```

**Response:**
```json
{
  "id": "uuid",
  "status": "closed",
  "closedAt": "2024-01-15T12:00:00Z"
}
```

### 14. Submit Review
```
POST /reviews
```

**Body:**
```json
{
  "ticketId": "uuid",
  "rating": 5,
  "comment": "string" // Optional
}
```

---

## Expert Endpoints

### 15. Get My Tickets (Expert)
```
GET /tickets/my-tickets
```

**Query Parameters:**
- `status` (string, optional): 'open' | 'closed' | 'all'
- `page` (number, default: 1)
- `limit` (number, default: 20)

**Response:** Same as endpoint #10

### 16. Update Expert Profile
```
PATCH /experts/me
```

**Body:**
```json
{
  "name": "string",
  "headline": "string",
  "bio": "string",
  "about": "string",
  "yearsExperience": 8,
  "country": "string",
  "city": "string",
  "tags": ["tag1", "tag2"], // 3-10 tags
  "phoneVisibility": "after_accept" // 'public' | 'after_accept' | 'hidden'
}
```

### 17. Update Expert Offers
```
PUT /experts/me/offers
```

**Body:**
```json
{
  "offers": [
    {
      "type": "paid",
      "price": 500,
      "currency": "SAR",
      "descriptionAr": "string",
      "descriptionEn": "string"
    }
  ]
}
```

---

## Admin Endpoints

### 18. Get All Users
```
GET /admin/users
```

**Query Parameters:**
- `role` (string, optional)
- `isBanned` (boolean, optional)
- `page` (number, default: 1)
- `limit` (number, default: 20)

### 19. Ban User
```
POST /admin/users/:id/ban
```

**Body:**
```json
{
  "reason": "string"
}
```

### 20. Get All Tickets
```
GET /admin/tickets
```

### 21. Get Moderation Logs
```
GET /admin/moderation
```

### 22. Get Statistics
```
GET /admin/stats
```

**Response:**
```json
{
  "totalUsers": 1000,
  "totalExperts": 500,
  "totalTickets": 2000,
  "openTickets": 150,
  "closedTickets": 1850,
  "averageRating": 4.7,
  "totalReviews": 1800
}
```

### 23. Manage Specialties
```
POST /admin/specialties
GET /admin/specialties
PATCH /admin/specialties/:id
DELETE /admin/specialties/:id
```

---

## WebSocket Events (Real-time Chat)

### Connection
```
wss://api.khebratek.com/ws?token=<jwt_token>
```

### Events

**Client → Server:**
- `join_ticket`: Join ticket room
  ```json
  {
    "event": "join_ticket",
    "data": { "ticketId": "uuid" }
  }
  ```

- `send_message`: Send message
  ```json
  {
    "event": "send_message",
    "data": {
      "ticketId": "uuid",
      "content": "string",
      "attachments": []
    }
  }
  ```

**Server → Client:**
- `new_message`: New message received
  ```json
  {
    "event": "new_message",
    "data": {
      "id": "uuid",
      "ticketId": "uuid",
      "senderId": "uuid",
      "senderName": "string",
      "content": "string",
      "createdAt": "2024-01-15T10:00:00Z"
    }
  }
  ```

- `ticket_status_changed`: Ticket status updated
  ```json
  {
    "event": "ticket_status_changed",
    "data": {
      "ticketId": "uuid",
      "status": "closed"
    }
  }
  ```

---

## Error Responses

All errors follow this format:
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {} // Optional
  }
}
```

**Common Error Codes:**
- `UNAUTHORIZED`: Missing or invalid token
- `FORBIDDEN`: Insufficient permissions
- `NOT_FOUND`: Resource not found
- `VALIDATION_ERROR`: Invalid input data
- `DUPLICATE_ENTRY`: Resource already exists
- `PROFANITY_DETECTED`: Content contains profanity
- `RATE_LIMIT_EXCEEDED`: Too many requests

