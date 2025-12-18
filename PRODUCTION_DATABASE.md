# 🚀 Production Database Setup

## 📋 Quick Setup Options

Choose ONE of these options for your production database:

---

## 🥇 Option 1: Railway (Easiest for Beginners)

### Why Railway?
- ✅ **Free tier available**
- ✅ **Simple setup**
- ✅ **Automatic backups**
- ✅ **Built for developers**

### Step-by-Step Setup:

1. **Sign Up**: Go to [railway.app](https://railway.app)
   - Click "Sign up with GitHub"
   - Authorize Railway to access your GitHub

2. **Create Database**:
   - Click "New Project" → "Provision PostgreSQL"
   - Wait 1-2 minutes for database to be created
   - Click on your new database

3. **Get Connection String**:
   - Click "Connect" tab
   - Copy the **Connection URL** (looks like this):
     ```
     postgresql://postgres:password@containers-us-west-123.railway.app:7923/railway
     ```

4. **Use in Vercel**:
   - Go to your Vercel project settings
   - Add `DATABASE_URL` environment variable
   - Paste the connection string

---

## 🥈 Option 2: Supabase (Also Great)

### Why Supabase?
- ✅ **Generous free tier**
- ✅ **Built-in authentication**
- ✅ **Real-time features**
- ✅ **Easy dashboard**

### Step-by-Step Setup:

1. **Sign Up**: Go to [supabase.com](https://supabase.com)
   - Click "Start your project"
   - Sign up with GitHub

2. **Create Project**:
   - Click "New Project"
   - Choose organization
   - Set project name: `healthai-assistant`
   - Set strong database password
   - Click "Create new project"
   - Wait 1-2 minutes

3. **Get Connection String**:
   - Go to Settings → Database
   - Scroll to "Connection string"
   - Copy the **URI** (looks like this):
     ```
     postgresql://postgres:YOUR_PASSWORD@db.abcdefg.supabase.co:5432/postgres
     ```

4. **Use in Vercel**:
   - Go to your Vercel project settings
   - Add `DATABASE_URL` environment variable
   - Paste the connection string

---

## 🥉 Option 3: PlanetScale (Advanced)

### Why PlanetScale?
- ✅ **MySQL-based**
- ✅ **Branching like Git**
- ✅ **Very scalable**
- ⚠️ **Requires code changes**

### Setup (Only if you prefer MySQL):

1. **Sign Up**: Go to [planetscale.com](https://planetscale.com)
2. **Create database** and get connection string
3. **Update Prisma schema** to use `mysql` provider
4. **Update database connection code**

---

## 🔧 Database Configuration for Production

### Update Your Prisma Schema (Already Done):

```prisma
datasource db {
  provider = "postgresql"  // Changed from "sqlite"
  url      = env("DATABASE_URL")
}
```

### Environment Variables for Vercel:

Go to your Vercel project → Settings → Environment Variables and add:

| Variable | Value | Example |
|----------|-------|---------|
| `DATABASE_URL` | Your PostgreSQL URL | `postgresql://postgres:password@host:port/db` |
| `JWT_SECRET` | Random secret string | `abc123def456ghi789jkl012mno345pqr` |
| `ZAI_API_KEY` | Your Z-AI API key | `zai-xxxxxxxxxxxxx` |
| `NEXTAUTH_URL` | Your app URL | `https://healthai-assistant.vercel.app` |

---

## 🚀 Deploy with Production Database

### Final Steps:

1. **Set up your database** (Railway or Supabase)
2. **Get connection string**
3. **Add to Vercel environment variables**
4. **Redeploy your app**
5. **Test user registration**

### Verification:

After deployment, test:
- [ ] User can sign up
- [ ] User can log in
- [ ] Chat functionality works
- [ ] Data is saved in database

---

## 📊 Database Dashboard Access

### Railway Dashboard:
- Go to railway.app
- Click on your database
- View metrics, backups, and data

### Supabase Dashboard:
- Go to supabase.com
- Click on your project
- Use "Table Editor" to view data
- Check "Authentication" for users

---

## 🔍 Test Your Production Database

### Quick Test Commands:

1. **Check Connection**:
   ```bash
   # Test database connection
   bun run db:push
   ```

2. **View Data** (Local only):
   ```bash
   # Open database browser
   bun run db:studio
   ```

3. **Check Users in Production**:
   - Sign up on your live site
   - Check database dashboard to see the user

---

## 🛡️ Security Best Practices

### Database Security:
- ✅ **Never commit DATABASE_URL to Git**
- ✅ **Always use environment variables**
- ✅ **Use strong database passwords**
- ✅ **Enable SSL connections** (automatic on most platforms)

### Backup Strategy:
- ✅ **Railway**: Daily automatic backups
- ✅ **Supabase**: Point-in-time recovery
- ✅ **Manual backups**: Export data regularly

---

## 🆘 Troubleshooting

### Common Issues:

#### 1. "Database connection failed"
**Solution**: Check your DATABASE_URL is correct and database is running

#### 2. "Table doesn't exist"
**Solution**: Run `bun run db:push` to create tables in production

#### 3. "Permission denied"
**Solution**: Check database user has correct permissions

#### 4. "Too many connections"
**Solution**: Check your database plan limits

---

## 📈 Scaling Your Database

### When to Upgrade:
- **More than 1000 users**
- **Slow query performance**
- **High traffic volume**

### Upgrade Options:
- **Railway**: Upgrade to paid plan
- **Supabase**: Upgrade to Pro tier
- **Cloud providers**: AWS RDS, Google Cloud SQL

---

## 🎯 Quick Checklist

Before going live:

- [ ] Database created (Railway/Supabase)
- [ ] Connection string copied
- [ ] DATABASE_URL added to Vercel
- [ ] JWT_SECRET generated and added
- [ ] ZAI_API_KEY added
- [ ] App redeployed
- [ ] User signup tested
- [ ] Database connection verified

---

**🎉 Your production database is now ready!**

Your users can safely sign up, log in, and their data will be securely stored in your production database.