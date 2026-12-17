-- 보너스(인증) 단계: 단어 쓰기(등록/수정/삭제)는 로그인한 사용자만 허용합니다.
-- 읽기(목록/상세)는 지금처럼 누구나 가능합니다.

drop policy if exists "public insert" on public.words;
drop policy if exists "public update" on public.words;
drop policy if exists "public delete" on public.words;

create policy "auth insert" on public.words for insert to authenticated with check (true);
create policy "auth update" on public.words for update to authenticated using (true) with check (true);
create policy "auth delete" on public.words for delete to authenticated using (true);

revoke insert, update, delete on public.words from anon;
