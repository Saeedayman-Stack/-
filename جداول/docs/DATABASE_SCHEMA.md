# Database Schema - خبرتك (Khebratek)

## Overview
This document describes the complete database schema for the Khebratek platform.

## Tables

### 1. users
Stores all user accounts (clients, experts, admins).

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('visitor', 'client', 'expert', 'admin')),
  language VARCHAR(2) DEFAULT 'ar' CHECK (language IN ('ar', 'en')),
  email_verified BOOLEAN DEFAULT FALSE,
  phone_verified BOOLEAN DEFAULT FALSE,
  phone_verification_code VARCHAR(6),
  phone_verification_expires TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_login TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE,
  is_banned BOOLEAN DEFAULT FALSE,
  ban_reason TEXT,
  banned_at TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_role ON users(role);
```

### 2. experts
Extended profile for expert users.

```sql
CREATE TABLE experts (
  id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  headline TEXT NOT NULL,
  bio TEXT,
  about TEXT,
  years_experience INTEGER NOT NULL CHECK (years_experience >= 0),
  country VARCHAR(100) NOT NULL,
  city VARCHAR(100) NOT NULL,
  image_url VARCHAR(500),
  logo_url VARCHAR(500),
  average_rating DECIMAL(3,2) DEFAULT 0.00 CHECK (average_rating >= 0 AND average_rating <= 5),
  total_reviews INTEGER DEFAULT 0,
  total_completed_tickets INTEGER DEFAULT 0,
  phone_visibility VARCHAR(20) DEFAULT 'after_accept' CHECK (phone_visibility IN ('public', 'after_accept', 'hidden')),
  is_verified BOOLEAN DEFAULT FALSE,
  verification_documents JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_experts_country ON experts(country);
CREATE INDEX idx_experts_city ON experts(city);
CREATE INDEX idx_experts_rating ON experts(average_rating DESC);
```

### 3. expert_specialties
Links experts to their specialties (many-to-many).

```sql
CREATE TABLE expert_specialties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expert_id UUID NOT NULL REFERENCES experts(id) ON DELETE CASCADE,
  specialty_id UUID NOT NULL REFERENCES specialties(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(expert_id, specialty_id)
);

CREATE INDEX idx_expert_specialties_expert ON expert_specialties(expert_id);
CREATE INDEX idx_expert_specialties_specialty ON expert_specialties(specialty_id);
```

### 4. expert_tags
Tags for experts (3-10 tags required).

```sql
CREATE TABLE expert_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expert_id UUID NOT NULL REFERENCES experts(id) ON DELETE CASCADE,
  tag VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(expert_id, tag)
);

CREATE INDEX idx_expert_tags_expert ON expert_tags(expert_id);
CREATE INDEX idx_expert_tags_tag ON expert_tags(tag);
CREATE INDEX idx_expert_tags_tag_gin ON expert_tags USING gin(tag gin_trgm_ops); -- For full-text search
```

### 5. specialties
Main and sub-specialties hierarchy.

```sql
CREATE TABLE specialties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_ar VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  parent_id UUID REFERENCES specialties(id) ON DELETE SET NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description_ar TEXT,
  description_en TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_specialties_parent ON specialties(parent_id);
CREATE INDEX idx_specialties_slug ON specialties(slug);
```

### 6. expert_offers
Pricing offers for experts (free/paid/negotiable).

```sql
CREATE TABLE expert_offers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expert_id UUID NOT NULL REFERENCES experts(id) ON DELETE CASCADE,
  type VARCHAR(20) NOT NULL CHECK (type IN ('free', 'paid', 'negotiable')),
  price DECIMAL(10,2),
  currency VARCHAR(10) NOT NULL,
  description_ar TEXT,
  description_en TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_expert_offers_expert ON expert_offers(expert_id);
CREATE INDEX idx_expert_offers_type ON expert_offers(type);
```

### 7. tickets
Main ticket/request table.

```sql
CREATE TABLE tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_number VARCHAR(50) UNIQUE NOT NULL,
  client_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expert_id UUID NOT NULL REFERENCES experts(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  details TEXT NOT NULL,
  budget DECIMAL(10,2),
  currency VARCHAR(10),
  pricing_preference VARCHAR(20) CHECK (pricing_preference IN ('free', 'paid', 'negotiable')),
  preferred_date DATE,
  client_phone VARCHAR(20) NOT NULL,
  status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'closed', 'cancelled')),
  closed_at TIMESTAMP,
  closed_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_tickets_client ON tickets(client_id);
CREATE INDEX idx_tickets_expert ON tickets(expert_id);
CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_created ON tickets(created_at DESC);
```

### 8. ticket_messages
Messages within tickets.

```sql
CREATE TABLE ticket_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  sender_role VARCHAR(20) NOT NULL CHECK (sender_role IN ('client', 'expert')),
  content TEXT NOT NULL,
  attachments JSONB, -- Array of file URLs
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_ticket_messages_ticket ON ticket_messages(ticket_id);
CREATE INDEX idx_ticket_messages_sender ON ticket_messages(sender_id);
CREATE INDEX idx_ticket_messages_created ON ticket_messages(created_at);
```

### 9. reviews
Reviews/ratings after ticket closure.

```sql
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID UNIQUE NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
  expert_id UUID NOT NULL REFERENCES experts(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  is_visible BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_reviews_expert ON reviews(expert_id);
CREATE INDEX idx_reviews_client ON reviews(client_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
```

### 10. moderation_logs
Profanity filtering and moderation actions.

```sql
CREATE TABLE moderation_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action_type VARCHAR(50) NOT NULL, -- 'warning', 'ban', 'content_flagged'
  content_type VARCHAR(50), -- 'message', 'review', 'profile'
  content_id UUID,
  reason TEXT,
  flagged_content TEXT,
  moderator_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_moderation_logs_user ON moderation_logs(user_id);
CREATE INDEX idx_moderation_logs_type ON moderation_logs(action_type);
```

### 11. admin_actions
Admin activity log.

```sql
CREATE TABLE admin_actions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action_type VARCHAR(100) NOT NULL,
  target_type VARCHAR(50), -- 'user', 'expert', 'ticket', 'specialty'
  target_id UUID,
  details JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_admin_actions_admin ON admin_actions(admin_id);
CREATE INDEX idx_admin_actions_type ON admin_actions(action_type);
```

## Triggers

### Update expert rating after review
```sql
CREATE OR REPLACE FUNCTION update_expert_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE experts
  SET 
    average_rating = (
      SELECT AVG(rating)::DECIMAL(3,2)
      FROM reviews
      WHERE expert_id = NEW.expert_id AND is_visible = TRUE
    ),
    total_reviews = (
      SELECT COUNT(*)
      FROM reviews
      WHERE expert_id = NEW.expert_id AND is_visible = TRUE
    )
  WHERE id = NEW.expert_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_expert_rating
AFTER INSERT OR UPDATE ON reviews
FOR EACH ROW
EXECUTE FUNCTION update_expert_rating();
```

### Update timestamps
```sql
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at
CREATE TRIGGER trigger_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trigger_experts_updated_at BEFORE UPDATE ON experts FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trigger_tickets_updated_at BEFORE UPDATE ON tickets FOR EACH ROW EXECUTE FUNCTION update_updated_at();
```

## Full-Text Search Setup

```sql
-- Enable pg_trgm extension for fuzzy search
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Create search index on expert tags
CREATE INDEX idx_expert_tags_search ON expert_tags USING gin(tag gin_trgm_ops);

-- Create search function
CREATE OR REPLACE FUNCTION search_experts(
  search_query TEXT,
  specialty_id UUID DEFAULT NULL,
  country VARCHAR DEFAULT NULL,
  pricing_type VARCHAR DEFAULT NULL
)
RETURNS TABLE (
  expert_id UUID,
  relevance_score REAL
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    e.id,
    ts_rank(
      to_tsvector('english', 
        COALESCE(e.name, '') || ' ' || 
        COALESCE(e.headline, '') || ' ' || 
        COALESCE(string_agg(DISTINCT et.tag, ' '), '')
      ),
      plainto_tsquery('english', search_query)
    ) as relevance_score
  FROM experts e
  LEFT JOIN expert_tags et ON e.id = et.expert_id
  WHERE 
    (search_query IS NULL OR 
     to_tsvector('english', 
       COALESCE(e.name, '') || ' ' || 
       COALESCE(e.headline, '') || ' ' || 
       COALESCE(string_agg(DISTINCT et.tag, ' '), '')
     ) @@ plainto_tsquery('english', search_query))
    AND (specialty_id IS NULL OR e.id IN (
      SELECT expert_id FROM expert_specialties WHERE specialty_id = specialty_id
    ))
    AND (country IS NULL OR e.country = country)
    AND (pricing_type IS NULL OR e.id IN (
      SELECT expert_id FROM expert_offers WHERE type = pricing_type AND is_active = TRUE
    ))
  GROUP BY e.id
  ORDER BY relevance_score DESC;
END;
$$ LANGUAGE plpgsql;
```

