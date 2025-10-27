-- Drop the old public SELECT policy that exposed user_id
DROP POLICY IF EXISTS "Public can view artist profiles, authenticated users can view a" ON public.profiles;

-- Drop existing policies to recreate them with correct restrictions
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;

-- Create new restrictive SELECT policies
-- Users can only view their own profile
CREATE POLICY "Users can view own profile only"
ON public.profiles
FOR SELECT
USING (auth.uid() = user_id);

-- Admins can view all profiles (for admin panel)
CREATE POLICY "Admins view all profiles"
ON public.profiles
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));