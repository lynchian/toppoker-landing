CREATE TABLE IF NOT EXISTS waitlist_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Optional: Add an index for faster lookups on email
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_email ON waitlist_entries (email);

-- Optional: Enable Row Level Security (RLS)
ALTER TABLE waitlist_entries ENABLE ROW LEVEL SECURITY;

-- Optional: Create a policy that allows anonymous users to insert data
CREATE POLICY "Allow public insert" ON waitlist_entries
  FOR INSERT WITH CHECK (true);
