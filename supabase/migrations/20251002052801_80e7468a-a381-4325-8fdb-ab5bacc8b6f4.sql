-- Create storage bucket for artwork images
INSERT INTO storage.buckets (id, name, public)
VALUES ('artwork-images', 'artwork-images', true);

-- Create storage bucket for music files
INSERT INTO storage.buckets (id, name, public)
VALUES ('music-files', 'music-files', true);

-- Create artworks table
CREATE TABLE public.artworks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  artist_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL CHECK (category IN ('painting', 'crafts', 'jewelry', 'music')),
  price DECIMAL(10, 2),
  image_url TEXT,
  audio_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.artworks ENABLE ROW LEVEL SECURITY;

-- RLS Policies for artworks
CREATE POLICY "Anyone can view artworks"
ON public.artworks
FOR SELECT
USING (true);

CREATE POLICY "Artists can create their own artworks"
ON public.artworks
FOR INSERT
WITH CHECK (
  auth.uid() = artist_id AND
  EXISTS (
    SELECT 1 FROM public.profiles
    WHERE profiles.id = auth.uid() AND profiles.role = 'artist'
  )
);

CREATE POLICY "Artists can update their own artworks"
ON public.artworks
FOR UPDATE
USING (
  auth.uid() = artist_id AND
  EXISTS (
    SELECT 1 FROM public.profiles
    WHERE profiles.id = auth.uid() AND profiles.role = 'artist'
  )
);

CREATE POLICY "Artists can delete their own artworks"
ON public.artworks
FOR DELETE
USING (
  auth.uid() = artist_id AND
  EXISTS (
    SELECT 1 FROM public.profiles
    WHERE profiles.id = auth.uid() AND profiles.role = 'artist'
  )
);

-- Storage policies for artwork-images bucket
CREATE POLICY "Anyone can view artwork images"
ON storage.objects
FOR SELECT
USING (bucket_id = 'artwork-images');

CREATE POLICY "Artists can upload artwork images"
ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'artwork-images' AND
  auth.uid()::text = (storage.foldername(name))[1] AND
  EXISTS (
    SELECT 1 FROM public.profiles
    WHERE profiles.id = auth.uid() AND profiles.role = 'artist'
  )
);

CREATE POLICY "Artists can update their own artwork images"
ON storage.objects
FOR UPDATE
USING (
  bucket_id = 'artwork-images' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Artists can delete their own artwork images"
ON storage.objects
FOR DELETE
USING (
  bucket_id = 'artwork-images' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Storage policies for music-files bucket
CREATE POLICY "Anyone can view music files"
ON storage.objects
FOR SELECT
USING (bucket_id = 'music-files');

CREATE POLICY "Artists can upload music files"
ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'music-files' AND
  auth.uid()::text = (storage.foldername(name))[1] AND
  EXISTS (
    SELECT 1 FROM public.profiles
    WHERE profiles.id = auth.uid() AND profiles.role = 'artist'
  )
);

CREATE POLICY "Artists can update their own music files"
ON storage.objects
FOR UPDATE
USING (
  bucket_id = 'music-files' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Artists can delete their own music files"
ON storage.objects
FOR DELETE
USING (
  bucket_id = 'music-files' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Trigger for updated_at
CREATE TRIGGER update_artworks_updated_at
BEFORE UPDATE ON public.artworks
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();