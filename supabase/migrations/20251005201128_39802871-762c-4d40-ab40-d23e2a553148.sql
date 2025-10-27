-- Fix the view to use security_invoker to respect RLS policies
DROP VIEW IF EXISTS public.public_artist_profiles;

CREATE VIEW public.public_artist_profiles
WITH (security_invoker=on)
AS
SELECT 
  p.user_id,
  p.display_name,
  p.full_name,
  p.bio,
  p.avatar_url,
  p.role
FROM public.profiles p
WHERE p.role = 'artist'::app_role;

-- Grant access to the view
GRANT SELECT ON public.public_artist_profiles TO anon, authenticated;