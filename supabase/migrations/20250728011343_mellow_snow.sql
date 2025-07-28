/*
  # Create ticker comments table

  1. New Tables
    - `ticker_comments`
      - `id` (uuid, primary key)
      - `ticker_symbol` (text, not null - the stock symbol like 'ATW', 'IAM')
      - `user_id` (uuid, foreign key to user_profiles)
      - `content` (text, not null - the comment content)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `ticker_comments` table
    - Add policy for authenticated users to read all comments
    - Add policy for users to create their own comments
    - Add policy for users to update/delete their own comments

  3. Indexes
    - Index on ticker_symbol for fast lookups
    - Index on user_id for user's comment history
    - Index on created_at for chronological ordering
*/

-- Create ticker_comments table
CREATE TABLE IF NOT EXISTS ticker_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticker_symbol text NOT NULL,
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  content text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  
  -- Constraints
  CONSTRAINT content_length_check CHECK (char_length(content) >= 1 AND char_length(content) <= 2000),
  CONSTRAINT ticker_symbol_format CHECK (ticker_symbol ~ '^[A-Z0-9_-]+$')
);

-- Enable RLS
ALTER TABLE ticker_comments ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Anyone can read comments"
  ON ticker_comments
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create comments"
  ON ticker_comments
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own comments"
  ON ticker_comments
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments"
  ON ticker_comments
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_ticker_comments_ticker_symbol ON ticker_comments(ticker_symbol);
CREATE INDEX IF NOT EXISTS idx_ticker_comments_user_id ON ticker_comments(user_id);
CREATE INDEX IF NOT EXISTS idx_ticker_comments_created_at ON ticker_comments(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ticker_comments_ticker_created ON ticker_comments(ticker_symbol, created_at DESC);

-- Trigger for updated_at
CREATE TRIGGER handle_ticker_comments_updated_at
  BEFORE UPDATE ON ticker_comments
  FOR EACH ROW EXECUTE FUNCTION handle_updated_at();