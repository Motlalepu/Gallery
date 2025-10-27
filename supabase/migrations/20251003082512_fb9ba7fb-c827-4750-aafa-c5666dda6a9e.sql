-- Fix artworks RLS policies to use has_role function instead of checking profiles table
-- This prevents RLS recursion issues and follows security best practices

-- Drop the incorrect policies
DROP POLICY IF EXISTS "Artists can create their own artworks" ON public.artworks;
DROP POLICY IF EXISTS "Artists can update their own artworks" ON public.artworks;
DROP POLICY IF EXISTS "Artists can delete their own artworks" ON public.artworks;

-- Create corrected policies using has_role function
CREATE POLICY "Artists can create their own artworks"
ON public.artworks
FOR INSERT
WITH CHECK (
  auth.uid() = artist_id 
  AND public.has_role(auth.uid(), 'artist'::app_role)
);

CREATE POLICY "Artists can update their own artworks"
ON public.artworks
FOR UPDATE
USING (
  auth.uid() = artist_id 
  AND public.has_role(auth.uid(), 'artist'::app_role)
);

CREATE POLICY "Artists can delete their own artworks"
ON public.artworks
FOR DELETE
USING (
  auth.uid() = artist_id 
  AND public.has_role(auth.uid(), 'artist'::app_role)
);