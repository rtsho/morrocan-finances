# Changelog

## 2025-07-28

### Fixed
- **Comment Insertion Error**: Fixed a bug that prevented users from adding comments.
  - **Root Cause**: A foreign key constraint violation (`ticker_comments_user_id_fkey`) occurred because a user's profile was missing from the `public.user_profiles` table, even though the user existed in `auth.users`.
  - **Solution**:
    1.  **Database Trigger Fix**: The `handle_new_user` function in the Supabase migration `20250728011334_stark_cell.sql` was updated from `SECURITY DEFINER` to `SECURITY INVOKER`. This ensures the trigger has the correct permissions to create a user profile when a new user signs up.
    2.  **Manual Profile Creation**: Provided a SQL script to manually create profiles for existing users who were affected by this issue.

### Added
- **Optimistic UI Update for Comments**: Implemented an optimistic UI update in the `DiscussModal` component.
  - **Improvement**: When a user submits a new comment, it now appears in the comment list immediately, without needing to wait for a full refresh.
  - **Implementation**: The `handleSubmit` function in `frontend/src/components/DiscussModal.tsx` was updated to add the new comment to the local state immediately after a successful submission.

### Changed
- **Ticker Symbol Sanitization**: Initially, it was thought that the ticker symbol was causing a `check constraint "ticker_symbol_format"` error. A sanitization step was proposed but ultimately was not the root cause of the main issue. The foreign key constraint was the actual problem.
- for more details see [FIX_USER_PROFILE.md](FIX_USER_PROFILE.md)