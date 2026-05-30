# Premium Auto-Blogging SaaS Deployment Guide 🚀

This guide explains how to quickly deploy this ready-made template for a new client using Vercel and Supabase.

## 📦 Step 1: Database Setup (Supabase)
1. Go to [Supabase](https://supabase.com) and create a new project for your client.
2. Go to the **SQL Editor** inside the Supabase dashboard.
3. Copy the contents of `supabase_schema.sql` (found in this folder) and run it. This will instantly create the required `blogs`, `blog_sources`, and `bot_config` tables with proper security rules.
4. Go to **Authentication > Users** and "Create New User". This email and password will be given to your client so they can log into the `/admin` panel of their site.

## 🔗 Step 2: Environment Variables
Inside your client's Supabase project, go to **Project Settings > API**. 
Copy the following two keys:
1. **Project URL**
2. **Project API Key (anon, public)**

## 🚀 Step 3: Vercel Deployment
1. Go to [Vercel](https://vercel.com) and import this Git repository.
2. In the **Environment Variables** section during setup, add the following:
   - `NEXT_PUBLIC_SUPABASE_URL` = (Paste the Project URL)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (Paste the anon API Key)
3. Click **Deploy**.

## 🤖 Step 4: Bot Integration
Update your Python Auto-Blogging bot to point to this new client's Supabase URL and Service Role Key. The bot will automatically start generating blogs into the `blogs` table, which will instantly appear on the live Vercel site!

## 🧑‍💻 Step 5: Handover
Send the Vercel Domain (e.g., `client-site.vercel.app`) and the Admin Login credentials to your client. They can visit `client-site.vercel.app/admin` to manage their site.
