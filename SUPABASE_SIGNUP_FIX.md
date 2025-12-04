# Supabase Signup Fix - December 2024

## Issue Summary

Users were experiencing "Failed to fetch" errors when attempting to sign up. Investigation via Supabase MCP revealed the actual issue was a database error, not a network problem.

## Root Cause

The `create_user_profile()` trigger function was failing during user signup because:

1. **Search Path Issue**: The function is marked as `SECURITY DEFINER`, which means it runs with the privileges of the function owner, but may use a different `search_path`
2. **Unqualified Table Name**: The function used `INSERT INTO user_profiles` without the schema qualifier
3. **Result**: When the trigger fired during signup, it couldn't find the `user_profiles` table, causing a 500 error that appeared as "Failed to fetch" in the frontend

## Error Logs

From Supabase Auth logs:
```
ERROR: relation "user_profiles" does not exist (SQLSTATE 42P01)
500: Database error saving new user
```

## Solution Applied

**Migration:** `fix_create_user_profile_schema_qualifier`

**Changes:**
1. Updated function to use fully qualified table name: `public.user_profiles`
2. Added explicit `SET search_path = public, pg_temp` to the function definition
3. Ensures the function can always find the table regardless of caller's search_path

**Function Before:**
```sql
CREATE OR REPLACE FUNCTION create_user_profile()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    INSERT INTO user_profiles (id, username, display_name)  -- ❌ Unqualified
    ...
END;
$$;
```

**Function After:**
```sql
CREATE OR REPLACE FUNCTION public.create_user_profile()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp  -- ✅ Explicit search_path
AS $$
BEGIN
    INSERT INTO public.user_profiles (id, username, display_name)  -- ✅ Fully qualified
    ...
END;
$$;
```

## Verification

✅ Migration applied successfully  
✅ Function updated with correct schema qualifier  
✅ Trigger still active and enabled  
✅ Project status: ACTIVE_HEALTHY  

## Testing

After this fix, signup should work correctly:
1. User fills out signup form
2. Supabase Auth creates user in `auth.users`
3. Trigger fires `create_user_profile()`
4. Function successfully inserts into `public.user_profiles`
5. User receives success confirmation

## Related Files

- Migration: `fix_create_user_profile_schema_qualifier` (applied via MCP)
- Original migration: `meowacc/supabase/migrations/003_add_user_accounts.sql`
- Trigger: `trigger_create_user_profile` on `auth.users`

## Prevention

For future `SECURITY DEFINER` functions:
- ✅ Always use fully qualified table names (`schema.table`)
- ✅ Set explicit `search_path` in function definition
- ✅ Test functions with different user contexts

## Status

**✅ RESOLVED** - Signup functionality should now work correctly.

---

**Investigated via:** Supabase MCP  
**Date:** December 2024  
**Project:** ncfeqbpzbfvpnngpargs (meowacc)
