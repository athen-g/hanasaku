-- ============================================================
-- Supabase Edge Function / RPC
-- Run this in Supabase SQL Editor
-- ============================================================

-- RPC to look up a partner account user_id by email
-- This is needed because auth.users.email is not accessible via client SDK
-- This function runs with SECURITY DEFINER so it can read auth.users

CREATE OR REPLACE FUNCTION public.get_partner_user_id_by_email(partner_email TEXT)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  partner_id UUID;
BEGIN
  -- Look up the user_id from profiles where account_type = 'partner'
  -- and match against auth.users email
  SELECT p.user_id INTO partner_id
  FROM public.profiles p
  INNER JOIN auth.users u ON u.id = p.user_id
  WHERE LOWER(u.email) = LOWER(partner_email)
    AND p.account_type = 'partner'
  LIMIT 1;

  RETURN partner_id;
END;
$$;

-- Grant execution to authenticated users only
REVOKE EXECUTE ON FUNCTION public.get_partner_user_id_by_email(TEXT) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.get_partner_user_id_by_email(TEXT) TO authenticated;
