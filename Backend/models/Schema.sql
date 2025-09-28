-- DataBase Schema :  : 
-- Users 
CREATE TABLE institutions (
    institution_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) UNIQUE NOT NULL,
    license_key VARCHAR(255) UNIQUE NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Note: The foreign key to this table is already defined in the `users` table above.
-- insitituation help user to be hidden 
-- 1. USERS TABLE
-- Stores core user authentication and profile data.
CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    
    -- Multi-tenancy/Institutional Grouping: Links user to their organization.
    institution_id UUID REFERENCES institutions(institution_id) ON DELETE SET NULL, 
    
    is_admin BOOLEAN NOT NULL DEFAULT FALSE,
    
    -- Technical/Compliance
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE, -- Soft delete for data retention policies
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_users_email ON users (email);
CREATE INDEX idx_users_institution_id ON users (institution_id);


-- Now Anonymous:-
CREATE TABLE anonymous_profiles (
    anonymous_profile_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    -- The temporary, visible name used in chat and posts
    anonymous_username VARCHAR(50) NOT NULL,
    
    -- Constraint: Ensures one community identity per authenticated user
    UNIQUE (user_id), 
    UNIQUE (anonymous_username),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- This table is then used as the foreign key for all community tables: 
-- posts, comments, likes, and chat_messages.