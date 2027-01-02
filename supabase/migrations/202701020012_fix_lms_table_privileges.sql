-- Learnify 0012: Complete LMS table privileges with RLS preserved

alter table public.categories enable row level security;
alter table public.courses enable row level security;
alter table public.course_objectives enable row level security;
alter table public.course_requirements enable row level security;
alter table public.course_sections enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.wishlists enable row level security;
alter table public.reviews enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_options enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.quiz_answers enable row level security;
alter table public.certificates enable row level security;
alter table public.notifications enable row level security;
alter table public.transactions enable row level security;

grant usage on schema public to anon, authenticated;

grant select on table public.categories to anon, authenticated;
grant select on table public.courses to anon, authenticated;
grant select on table public.course_objectives to anon, authenticated;
grant select on table public.course_requirements to anon, authenticated;
grant select on table public.course_sections to anon, authenticated;
grant select on table public.lessons to anon, authenticated;

grant select, insert, update on table public.enrollments to authenticated;
grant select, insert, update on table public.lesson_progress to authenticated;
grant select, insert, update, delete on table public.wishlists to authenticated;
grant select, insert, update, delete on table public.reviews to authenticated;

grant select on table public.quizzes to anon, authenticated;
grant select on table public.quiz_questions to anon, authenticated;
grant select on table public.quiz_options to anon, authenticated;
grant select on table public.quiz_attempts to authenticated;
grant select on table public.quiz_answers to authenticated;
grant select on table public.certificates to authenticated;
grant select, update, delete on table public.notifications to authenticated;
grant select on table public.transactions to authenticated;

-- Direct student enrollment writes remain blocked in the existing RLS migration.
-- Direct course writes remain available only through existing course RLS policies.
-- Trusted RPC functions continue to perform inserts and role-validated mutations.
