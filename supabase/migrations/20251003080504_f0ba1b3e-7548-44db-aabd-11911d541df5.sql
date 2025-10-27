-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Users can view all profiles" ON public.profiles;

-- Create a more secure policy that allows:
-- 1. Public access to artist profiles only (since their artwork is publicly displayed)
-- 2. Authenticated users can view all profiles (needed for app functionality)
CREATE POLICY "Public can view artist profiles, authenticated users can view all"
ON public.profiles
FOR SELECT
USING (
  role = 'artist'::app_role 
  OR auth.uid() IS NOT NULL
);