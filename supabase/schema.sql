-- Supabase 대시보드 > SQL Editor 에 이 내용을 붙여넣고 Run 하세요.

create table if not exists public.words (
  id bigint generated always as identity primary key,
  word text not null,
  meaning text not null,
  level text not null check (level in ('middle', 'high', 'csat')),
  example text,
  created_at timestamptz not null default now()
);

-- 과제용: 로그인 없이 누구나 읽고/쓰고/지울 수 있게 허용합니다.
alter table public.words enable row level security;

create policy "public read"   on public.words for select using (true);
create policy "public insert" on public.words for insert with check (true);
create policy "public update" on public.words for update using (true) with check (true);
create policy "public delete" on public.words for delete using (true);

-- 테스트용 예시 단어 (원하지 않으면 지워도 됩니다)
insert into public.words (word, meaning, level, example) values
  ('abandon', '버리다, 포기하다', 'csat', 'He abandoned the plan.'),
  ('borrow', '빌리다', 'middle', 'Can I borrow your pen?'),
  ('consequence', '결과', 'high', 'Every action has a consequence.');
