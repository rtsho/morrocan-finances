# Fix for Missing User Profile

## Problem
Your user exists in `auth.users` but not in `user_profiles`, causing a foreign key constraint error when trying to add comments.

## Solution

Run this SQL query in your Supabase SQL Editor to create the missing profile:

```sql
-- First, check if your user exists in auth.users but not in user_profiles
SELECT 
    au.id,
    au.email,
    up.id as profile_id
FROM auth.users au
LEFT JOIN public.user_profiles up ON au.id = up.id
WHERE up.id IS NULL;

-- If the above query returns your user, run this to create their profile:
INSERT INTO public.user_profiles (id, email, display_name)
SELECT 
    id,
    email,
    COALESCE(raw_user_meta_data->>'display_name', split_part(email, '@', 1))
FROM auth.users
WHERE id NOT IN (SELECT id FROM public.user_profiles);

-- Verify the profile was created
SELECT * FROM public.user_profiles WHERE email = 'your-email@example.com';
```

## Why This Happened

The `handle_new_user` trigger that should create a profile when a user signs up likely failed because:
1. It was using `SECURITY DEFINER` which might not have had proper permissions
2. The user signed up before the migrations were run

## Prevention

We've already updated the migration to use `SECURITY INVOKER` instead of `SECURITY DEFINER`. For future deployments, make sure to:
1. Run migrations before allowing user signups
2. Test the trigger works by creating a test user after migrations

## Next Steps

After running the SQL above:
1. Try adding a comment again - it should work now
2. Consider creating a new test user to verify the trigger works for new signups