/*
# Create enquiries table for website contact forms

1. New Tables
- `enquiries`
  - `id` (uuid, primary key, auto-generated)
  - `type` (text, not null) — either "business" or "agency"
  - `full_name` (text, not null) — submitter's name
  - `email` (text, not null) — reply address
  - `business_name` (text, null) — business/agency/studio name (agency path: required in UI)
  - `website_type` (text, null) — business path: requested website type
  - `partnership_type` (text, null) — agency path: type of partnership
  - `support_required` (text, null) — agency path: development support required
  - `budget` (text, null) — business path: estimated budget (optional)
  - `project_description` (text, not null) — project details / description
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `enquiries`.
- Grant INSERT to `anon` and `authenticated` only (the public website submits enquiries).
- No SELECT/UPDATE/DELETE policies for anon/authenticated: visitors can only write
  enquiries, never read or modify anyone's data. The studio reads enquiries through
  the service role / dashboard which bypasses RLS.
- Column-restricted INSERT grant so form users can only set the fields the form sends.

3. Notes
- Single-tenant, no sign-in screen, so policies target anon + authenticated.
- The table is write-only from the public site: insert-only by design, which is the
  correct security posture for a contact form (no enquiry data leaks publicly).
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('business', 'agency')),
  full_name text NOT NULL,
  email text NOT NULL,
  business_name text,
  website_type text,
  partnership_type text,
  support_required text,
  budget text,
  project_description text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (type, full_name, email, business_name, website_type, partnership_type, support_required, budget, project_description)
  ON enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_enquiries" ON enquiries;
CREATE POLICY "anon_insert_enquiries"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
