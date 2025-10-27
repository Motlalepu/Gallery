-- Create a public view for artist profiles that only exposes safe fields
CREATE OR REPLACE VIEW public.public_artist_profiles AS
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

-- Update the profiles RLS policy to be more restrictive
-- Drop the old public SELECT policy
DROP POLICY IF EXISTS "Public can view artist profiles, authenticated users can view a" ON public.profiles;

-- Create new restrictive policies
-- Users can only view their own profile
CREATE POLICY "Users can view their own profile"
ON public.profiles
FOR SELECT
USING (auth.uid() = user_id);

-- Admins can view all profiles (if needed for admin panel)
CREATE POLICY "Admins can view all profiles"
ON public.profiles
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));