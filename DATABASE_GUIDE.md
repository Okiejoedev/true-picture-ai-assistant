# 🗄️ Database Management Guide for HealthAI Assistant

## 📋 Overview

Your HealthAI Assistant uses a **PostgreSQL database** to manage all user data securely. This guide explains exactly how user data is stored and managed.

---

## 🏗️ Database Structure

### Main Tables:

#### 1. **users** Table
```sql
- id (unique identifier)
- email (user's email, unique)
- name (user's full name)
- password (hashed, never plain text)
- is_active (account status)
- last_login_at (last login time)
- created_at (account creation date)
- updated_at (last update time)
```

#### 2. **sessions** Table
```sql
- id (session identifier)
- user_id (links to users table)
- token (JWT session token)
- expires_at (when session expires)
- created_at (session start time)
```

#### 3. **conversations** Table
```sql
- id (conversation identifier)
- user_id (links to users table)
- title (conversation title)
- created_at (conversation start)
- updated_at (last message time)
```

#### 4. **messages** Table
```sql
- id (message identifier)
- conversation_id (links to conversations)
- content (message text)
- role ('user' or 'assistant')
- created_at (message time)
```

---

## 🔐 Security Features

### Password Security:
- **Never stored as plain text**
- Hashed using **bcrypt** (very secure)
- Even if database is hacked, passwords remain safe

### Data Isolation:
- Each user can **only see their own data**
- Database queries automatically filter by user_id
- No user can access another user's conversations

### Session Security:
- JWT tokens expire after 7 days
- Invalid tokens are immediately rejected
- Sessions are tracked in database

---

## 👥 Managing Individual Users

### User Registration Process:
1. User enters email, name, password
2. Password is **hashed** using bcrypt
3. User record created in `users` table
4. Session token generated
5. User automatically logged in

### User Login Process:
1. User enters email, password
2. System finds user by email
3. Password hash is **verified** against stored hash
4. If correct, new session token created
5. User logged in with valid token

### Data Privacy:
- **Complete isolation** between users
- Each query includes `WHERE user_id = current_user_id`
- No cross-user data access possible

---

## 🛠️ How to Manage Users

### Viewing Users (Database Admin):
```sql
-- See all users (no passwords shown)
SELECT id, email, name, created_at, last_login_at 
FROM users 
ORDER BY created_at DESC;

-- Count total users
SELECT COUNT(*) as total_users FROM users;

-- Find active users (logged in within 30 days)
SELECT COUNT(*) as active_users 
FROM users 
WHERE last_login_at > NOW() - INTERVAL '30 days';
```

### Managing Individual Users:
```sql
-- Find specific user
SELECT * FROM users WHERE email = 'user@example.com';

-- See user's conversations
SELECT c.id, c.title, c.created_at, COUNT(m.id) as message_count
FROM conversations c
LEFT JOIN messages m ON c.id = m.conversation_id
WHERE c.user_id = 'user-id-here'
GROUP BY c.id, c.title, c.created_at;

-- Deactivate user account
UPDATE users SET is_active = false WHERE email = 'user@example.com';

-- Delete user and all their data (CAREFUL!)
DELETE FROM users WHERE email = 'user@example.com';
```

---

## 📊 User Analytics

### Track User Engagement:
```sql
-- Most active users (by message count)
SELECT u.name, u.email, COUNT(m.id) as total_messages
FROM users u
JOIN conversations c ON u.id = c.user_id
JOIN messages m ON c.id = m.conversation_id
GROUP BY u.id, u.name, u.email
ORDER BY total_messages DESC
LIMIT 10;

-- Daily new users
SELECT DATE(created_at) as date, COUNT(*) as new_users
FROM users
GROUP BY DATE(created_at)
ORDER BY date DESC
LIMIT 30;
```

---

## 🔧 Database Configuration

### Production Database Setup:

#### Option 1: Railway (Recommended for Beginners)
1. **Sign up**: [railway.app](https://railway.app)
2. **Create PostgreSQL database**
3. **Get connection string** like:
   ```
   postgresql://postgres:password@containers-us-west-123.railway.app:7923/railway
   ```
4. **Set as DATABASE_URL** in Vercel

#### Option 2: Supabase (Free Tier)
1. **Sign up**: [supabase.com](https://supabase.com)
2. **Create new project**
3. **Get connection string** from Settings → Database
4. **Set as DATABASE_URL** in Vercel

#### Option 3: PlanetScale (MySQL Alternative)
1. **Sign up**: [planetscale.com](https://planetscale.com)
2. **Create database**
3. **Get connection string**
4. **Note**: Requires small code changes for MySQL

---

## 🚀 Database Migration

### From Local (SQLite) to Production (PostgreSQL):

1. **Update Prisma Schema** (already done):
   ```prisma
   datasource db {
     provider = "postgresql"  // Changed from "sqlite"
     url      = env("DATABASE_URL")
   }
   ```

2. **Deploy to Vercel** with PostgreSQL URL
3. **Prisma automatically creates tables** in production
4. **No data migration needed** (fresh start)

---

## 📈 Scaling Considerations

### When You Grow:

#### 1. **Database Performance**:
- Add indexes to frequently queried columns
- Consider read replicas for high traffic
- Monitor query performance

#### 2. **User Management**:
- Implement user roles (admin, premium, free)
- Add user profiles and preferences
- Create admin dashboard

#### 3. **Data Retention**:
- Archive old conversations
- Implement data deletion policies
- Comply with privacy regulations (GDPR, etc.)

---

## 🔍 Monitoring Your Database

### Key Metrics to Track:
- **Number of registered users**
- **Active sessions per day**
- **Messages sent per day**
- **Database storage usage**
- **Query performance**

### Tools for Monitoring:
- **Railway Dashboard**: Built-in metrics
- **Supabase Dashboard**: Usage analytics
- **Vercel Analytics**: App performance
- **Prisma Studio**: Visual database browser

---

## 🛡️ Backup and Recovery

### Automatic Backups:
- **Railway**: Daily automatic backups
- **Supabase**: Point-in-time recovery
- **PlanetScale**: Automated backups

### Manual Backup:
```sql
-- Export all data
pg_dump your_database_url > backup.sql

-- Restore from backup
psql your_database_url < backup.sql
```

---

## 📝 Best Practices

### For Security:
1. **Never share database credentials**
2. **Use environment variables** for all secrets
3. **Enable SSL connections** (most providers do this)
4. **Regular security updates**

### For Performance:
1. **Add database indexes** for common queries
2. **Use connection pooling** (handled by providers)
3. **Monitor slow queries**
4. **Optimize database schema**

### For User Privacy:
1. **Follow data protection laws** (GDPR, CCPA)
2. **Implement data deletion** when requested
3. **Be transparent about data usage**
4. **Regular security audits**

---

## 🆘 Common Database Issues

### Issue 1: "Connection refused"
**Solution**: Check DATABASE_URL is correct and database is running

### Issue 2: "Table doesn't exist"
**Solution**: Run `bun run db:push` to create tables

### Issue 3: "Permission denied"
**Solution**: Check database user has correct permissions

### Issue 4: "Too many connections"
**Solution**: Check your database plan limits

---

## 🎯 Quick Reference

### Essential Commands:
```bash
# Push database schema to production
bun run db:push

# View database in browser (local only)
bun run db:studio

# Reset database (deletes all data!)
bun run db:reset
```

### Environment Variables:
```env
DATABASE_URL="postgresql://user:pass@host:port/db"
JWT_SECRET="your-secret-key"
ZAI_API_KEY="your-api-key"
```

### User Management Checklist:
- [ ] Database connected and accessible
- [ ] Tables created successfully
- [ ] User registration working
- [ ] Login/logout functioning
- [ ] Data isolation confirmed
- [ ] Backups configured

---

This guide should help you understand exactly how your users' data is managed securely and how to scale your application as it grows! 🚀