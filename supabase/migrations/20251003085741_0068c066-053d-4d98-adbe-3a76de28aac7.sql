-- Ensure profiles.user_id is unique so it can be referenced by FKs
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'profiles_user_id_unique'
  ) THEN
    ALTER TABLE public.profiles
    ADD CONSTRAINT profiles_user_id_unique UNIQUE (user_id);
  END IF;
END $$;

-- If artworks currently references profiles.id, migrate data to store auth user_id instead
-- First drop existing FK if present
ALTER TABLE public.artworks DROP CONSTRAINT IF EXISTS artworks_artist_id_fkey;

-- Data migration: if any rows used profiles.id, convert to profiles.user_id
-- This is idempotent because setting to same value does nothing when already user_id
UPDATE public.artworks a
SET artist_id = p.user_id
FROM public.profiles p
WHERE a.artist_id = p.id;

-- Recreate FK to reference profiles.user_id (not profiles.id)
ALTER TABLE public.artworks
ADD CONSTRAINT artworks_artist_id_fkey
FOREIGN KEY (artist_id) REFERENCES public.profiles(user_id) ON DELETE CASCADE;

-- Helpful index for lookups
CREATE INDEX IF NOT EXISTS idx_artworks_artist_id ON public.artworks(artist_id);
