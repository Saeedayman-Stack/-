# Sitemap - خبرتك (Khebratek)

## Public Pages

### 1. Landing Page
- **URL:** `/`
- **Description:** Main homepage with hero, features, how it works, stats, and CTA
- **Access:** Public

### 2. Search Page
- **URL:** `/search`
- **Description:** Expert search with filters (specialty, keywords, country, pricing)
- **Access:** Public
- **Query Params:** `?q=query&specialty=id&country=name&pricing=type`

### 3. Expert Profile
- **URL:** `/expert/:id`
- **Description:** Detailed expert profile with bio, tags, offers, ratings
- **Access:** Public

---

## Authentication Pages

### 4. Login
- **URL:** `/login`
- **Description:** User login page
- **Access:** Public (redirects if authenticated)

### 5. Register (Client)
- **URL:** `/register`
- **Description:** Client registration
- **Access:** Public

### 6. Register (Expert)
- **URL:** `/register/expert`
- **Description:** Expert registration with extended profile
- **Access:** Public

### 7. Verify Phone
- **URL:** `/verify-phone`
- **Description:** Phone OTP verification
- **Access:** Authenticated

---

## Client Pages

### 8. My Requests
- **URL:** `/my-requests`
- **Description:** List of client's tickets/requests
- **Access:** Client role
- **Filters:** Status (open/closed), specialty, date

### 9. Create Ticket
- **URL:** `/ticket/create?expertId=:id`
- **Description:** Create new ticket/request for expert
- **Access:** Client role

### 10. Ticket Chat
- **URL:** `/ticket/:id`
- **Description:** Ticket details with chat interface
- **Access:** Client or Expert (owner of ticket)

### 11. Review Expert
- **URL:** `/ticket/:id/review`
- **Description:** Review form after ticket closure
- **Access:** Client (ticket owner)

---

## Expert Pages

### 12. My Tickets
- **URL:** `/my-tickets`
- **Description:** List of expert's tickets (only shown if expert has tickets)
- **Access:** Expert role
- **Filters:** Status (open/closed), specialty, date

### 13. Expert Dashboard
- **URL:** `/expert/dashboard`
- **Description:** Expert statistics and overview
- **Access:** Expert role

### 14. Edit Profile
- **URL:** `/expert/profile/edit`
- **Description:** Edit expert profile, tags, offers
- **Access:** Expert role

---

## Admin Pages

### 15. Admin Dashboard
- **URL:** `/admin`
- **Description:** Main admin dashboard with statistics
- **Access:** Admin role

### 16. Manage Users
- **URL:** `/admin/users`
- **Description:** User management (list, ban, unban)
- **Access:** Admin role

### 17. Manage Experts
- **URL:** `/admin/experts`
- **Description:** Expert management and verification
- **Access:** Admin role

### 18. Manage Tickets
- **URL:** `/admin/tickets`
- **Description:** All tickets monitoring
- **Access:** Admin role

### 19. Manage Specialties
- **URL:** `/admin/specialties`
- **Description:** Create, edit, delete specialties
- **Access:** Admin role

### 20. Moderation
- **URL:** `/admin/moderation`
- **Description:** Moderation logs and flagged content
- **Access:** Admin role

### 21. Statistics
- **URL:** `/admin/stats`
- **Description:** Platform statistics and analytics
- **Access:** Admin role

---

## User Flow Diagrams

### Client Flow
```
Landing Page
  ↓
Search Experts
  ↓
View Expert Profile
  ↓
Create Ticket
  ↓
Ticket Chat (Real-time)
  ↓
Close Ticket
  ↓
Review Expert
```

### Expert Flow
```
Landing Page
  ↓
Register as Expert
  ↓
Complete Profile (Tags, Offers)
  ↓
Wait for Tickets
  ↓
My Tickets (if tickets exist)
  ↓
Ticket Chat
  ↓
Ticket Closed by Client
  ↓
Receive Review
```

### Admin Flow
```
Login
  ↓
Admin Dashboard
  ↓
[Manage Users | Manage Experts | Manage Tickets | Moderation | Statistics]
```

---

## Navigation Structure

### Header (All Pages)
- Logo (links to `/`)
- Language Switcher (AR/EN)
- Search Link
- Register as Expert Link
- Login / User Menu (if authenticated)
  - My Tickets / My Requests (role-based)
  - Profile
  - Logout

### Footer (All Pages)
- About
- Terms of Service
- Privacy Policy
- Contact
- Language Switcher

---

## URL Patterns

### RESTful Patterns
- `/expert/:id` - Resource by ID
- `/ticket/:id` - Resource by ID
- `/admin/:resource` - Admin resources

### Query Parameters
- Search: `?q=query&specialty=id&country=name&pricing=type`
- Filters: `?status=open&page=1&limit=20`
- Language: `?lang=ar` (optional, uses context by default)

---

## Redirects

- `/` → Landing page (public) or Dashboard (authenticated)
- `/login` → Dashboard if already authenticated
- `/register` → Dashboard if already authenticated
- `/admin/*` → `/login` if not admin
- `/my-tickets` → `/` if expert has no tickets
- `/my-requests` → `/` if client has no tickets

---

## SEO Considerations

### Public Pages (Indexed)
- `/`
- `/search`
- `/expert/:id`

### Protected Pages (No Index)
- All authenticated pages
- Admin pages

### Meta Tags
- Title: `{Page Title} | خبرتك - Khebratek`
- Description: Page-specific description
- OG Tags for expert profiles

