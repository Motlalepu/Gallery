-- Create public buckets for artwork images and music files (idempotent)
insert into storage.buckets (id, name, public)
values ('artwork-images', 'artwork-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('music-files', 'music-files', true)
on conflict (id) do nothing;

-- Clean up existing policies if re-running
drop policy if exists "Public read for artwork-images" on storage.objects;
drop policy if exists "Public read for music-files" on storage.objects;
drop policy if exists "Users can upload to their folder - artwork-images" on storage.objects;
drop policy if exists "Users can update their files - artwork-images" on storage.objects;
drop policy if exists "Users can delete their files - artwork-images" on storage.objects;
drop policy if exists "Users can upload to their folder - music-files" on storage.objects;
drop policy if exists "Users can update their files - music-files" on storage.objects;
drop policy if exists "Users can delete their files - music-files" on storage.objects;

-- Public read access for these buckets
create policy "Public read for artwork-images" on storage.objects
for select
to public
using (bucket_id = 'artwork-images');

create policy "Public read for music-files" on storage.objects
for select
to public
using (bucket_id = 'music-files');

-- Authenticated users can upload to a folder named with their user id
create policy "Users can upload to their folder - artwork-images" on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'artwork-images'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can update their files - artwork-images" on storage.objects
for update
to authenticated
using (
  bucket_id = 'artwork-images'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can delete their files - artwork-images" on storage.objects
for delete
to authenticated
using (
  bucket_id = 'artwork-images'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can upload to their folder - music-files" on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'music-files'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can update their files - music-files" on storage.objects
for update
to authenticated
using (
  bucket_id = 'music-files'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can delete their files - music-files" on storage.objects
for delete
to authenticated
using (
  bucket_id = 'music-files'
  and auth.uid()::text = (storage.foldername(name))[1]
);
