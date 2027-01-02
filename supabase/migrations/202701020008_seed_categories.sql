-- Learnify 0008: Initial course categories
insert into public.categories (name, slug)
values
  ('Web Development', 'web-development'),
  ('UI/UX Design', 'ui-ux-design'),
  ('Data Science', 'data-science'),
  ('Artificial Intelligence', 'artificial-intelligence'),
  ('Business', 'business'),
  ('Photography', 'photography'),
  ('Programming', 'programming'),
  ('Design', 'design'),
  ('Backend Development', 'backend-development')
on conflict do nothing;
